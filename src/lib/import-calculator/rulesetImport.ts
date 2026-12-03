import type { TksQueryExecutor } from "./database";
import { preflightRulesetPackage, type RulesetPackage } from "./rulesetPackage";

export type TksTransactionRunner = <Result>(
  work: (execute: TksQueryExecutor) => Promise<Result>,
) => Promise<Result>;

type PackageLedgerRow = {
  id: number | string;
  package_id: string;
  package_checksum: string;
  status: "imported_draft";
};

type ExistingRuleSetRow = {
  id: number | string;
  status: "draft" | "verified" | "superseded";
};

type InsertedRuleSetRow = { id: number | string };

export type DraftImportResult = {
  packageId: string;
  checksum: string;
  packageImportId: number;
  rulesetIds: number[];
  importedCount: number;
  idempotent: boolean;
  status: "imported_draft";
};

/**
 * Imports a candidate package as draft rows inside a caller-provided PostgreSQL
 * transaction. The runner must bind every query to one connection and rollback
 * on rejection. This module never promotes a row to verified.
 */
export async function importRulesetPackageAsDraft(
  packageInput: unknown,
  importedBy: string,
  withTransaction: TksTransactionRunner,
): Promise<DraftImportResult> {
  if (!importedBy.trim()) throw new Error("A non-empty importer identity is required.");
  const preflight = preflightRulesetPackage(packageInput);
  const packageData = packageInput as RulesetPackage;

  return withTransaction(async (execute) => {
    await execute("SELECT pg_advisory_xact_lock(hashtext($1))", [`package:${preflight.packageId}`]);
    const existingPackage = await execute<PackageLedgerRow>(
      `SELECT id, package_id, package_checksum, status
       FROM import_rule_set_packages
       WHERE package_id = $1 OR package_checksum = $2
       FOR UPDATE`,
      [preflight.packageId, preflight.checksum],
    );

    if (existingPackage.rows.length > 0) {
      const existing = existingPackage.rows[0];
      if (existingPackage.rows.length !== 1 ||
          existing.package_id !== preflight.packageId ||
          existing.package_checksum !== preflight.checksum ||
          existing.status !== "imported_draft") {
        throw new Error("Package ID or checksum already exists with different content or state.");
      }
      const ledgerId = Number(existing.id);
      const storedRows = await execute<InsertedRuleSetRow>(
        `SELECT id FROM import_rule_sets
         WHERE package_import_id = $1
         ORDER BY id`,
        [ledgerId],
      );
      if (storedRows.rows.length !== preflight.rulesetCount) {
        throw new Error("Existing package audit record does not reconcile to its ruleset rows.");
      }
      return {
        packageId: preflight.packageId,
        checksum: preflight.checksum,
        packageImportId: ledgerId,
        rulesetIds: storedRows.rows.map((row) => Number(row.id)),
        importedCount: storedRows.rows.length,
        idempotent: true,
        status: "imported_draft",
      };
    }

    // Acquire all scope locks in a stable order to avoid deadlocks between packages
    // whose ruleset entries happen to be listed in different orders.
    const lockKeys = [...new Set(packageData.rulesets.map((entry) =>
      [entry.jurisdiction, entry.ruleCode, entry.powertrainType].join("|"),
    ))].sort();
    for (const lockKey of lockKeys) {
      await execute("SELECT pg_advisory_xact_lock(hashtext($1))", [`ruleset:${lockKey}`]);
    }

    for (const entry of packageData.rulesets) {
      const conflicts = await execute<ExistingRuleSetRow>(
        `SELECT id, status
         FROM import_rule_sets
         WHERE jurisdiction = $1
           AND rule_code = $2
           AND powertrain_type = $3
           AND effective_from <= COALESCE($4::date, '9999-12-31'::date)
           AND COALESCE(effective_to, '9999-12-31'::date) >= $5::date
         FOR UPDATE`,
        [entry.jurisdiction, entry.ruleCode, entry.powertrainType, entry.effectiveTo, entry.effectiveFrom],
      );
      if (conflicts.rows.length > 0) {
        throw new Error(
          `Import blocked by ${conflicts.rows.length} existing overlapping ${entry.ruleCode}/${entry.powertrainType} ruleset row(s).`,
        );
      }
    }

    const ledger = await execute<{ id: number | string }>(
      `INSERT INTO import_rule_set_packages
        (package_id, package_checksum, control_date, source_checked_at,
         ruleset_count, package_payload, status, imported_by)
       VALUES ($1, $2, $3::date, $4::date, $5, $6::jsonb, 'imported_draft', $7)
       RETURNING id`,
      [
        preflight.packageId,
        preflight.checksum,
        packageData.controlDate,
        packageData.sourceCheckedAt,
        preflight.rulesetCount,
        JSON.stringify(packageData),
        importedBy.trim(),
      ],
    );
    if (ledger.rows.length !== 1) throw new Error("Package audit insert did not return exactly one ID.");
    const packageImportId = Number(ledger.rows[0].id);
    if (!Number.isSafeInteger(packageImportId) || packageImportId <= 0) {
      throw new Error("Package audit insert returned an invalid ID.");
    }

    const rulesetIds: number[] = [];
    for (const entry of packageData.rulesets) {
      const inserted = await execute<InsertedRuleSetRow>(
        `INSERT INTO import_rule_sets
          (jurisdiction, rule_code, powertrain_type, effective_from, effective_to,
           legal_source_name, legal_source_url, source_checked_at, rules, status,
           package_import_id)
         VALUES ($1, $2, $3, $4::date, $5::date, $6, $7, $8::date, $9::jsonb,
                 'draft', $10)
         RETURNING id`,
        [
          entry.jurisdiction,
          entry.ruleCode,
          entry.powertrainType,
          entry.effectiveFrom,
          entry.effectiveTo,
          entry.legalSourceName,
          entry.legalSourceUrl,
          entry.sourceCheckedAt,
          JSON.stringify(entry.rules),
          packageImportId,
        ],
      );
      if (inserted.rows.length !== 1) throw new Error("Ruleset insert did not return exactly one ID.");
      const id = Number(inserted.rows[0].id);
      if (!Number.isSafeInteger(id) || id <= 0) throw new Error("Ruleset insert returned an invalid ID.");
      rulesetIds.push(id);
    }

    if (rulesetIds.length !== preflight.rulesetCount) {
      throw new Error("Imported ruleset count does not match the validated package.");
    }
    return {
      packageId: preflight.packageId,
      checksum: preflight.checksum,
      packageImportId,
      rulesetIds,
      importedCount: rulesetIds.length,
      idempotent: false,
      status: "imported_draft",
    };
  });
}
