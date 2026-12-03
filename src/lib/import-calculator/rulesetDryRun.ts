import type { TksQueryExecutor } from "./database";
import type { PackagePreflight, RulesetPackage } from "./rulesetPackage";
import { preflightRulesetPackage } from "./rulesetPackage";

type ExistingRuleSet = {
  id: number | string;
  jurisdiction: string;
  rule_code: string;
  powertrain_type: string;
  effective_from: string;
  effective_to: string | null;
  status: "draft" | "verified" | "superseded";
};

const REQUIRED_COLUMNS = [
  "id", "jurisdiction", "rule_code", "powertrain_type", "effective_from",
  "effective_to", "legal_source_name", "legal_source_url", "source_checked_at",
  "rules", "status",
];

export type RulesetDryRunReport = PackagePreflight & {
  mode: "dry-run";
  writesPerformed: false;
  schemaReady: boolean;
  schemaMissingColumns: string[];
  proposedRows: Array<{
    jurisdiction: string;
    ruleCode: string;
    powertrainType: string;
    effectiveFrom: string;
    effectiveTo: string | null;
    status: "draft";
    conflictRows: ExistingRuleSet[];
    blockedByVerifiedConflict: boolean;
  }>;
  importReady: boolean;
  blockers: string[];
};

/**
 * Read-only database preflight. This function issues SELECT statements only.
 * It never starts a write transaction and never inserts, updates or deletes.
 */
export async function dryRunRulesetImport(
  packageInput: unknown,
  execute: TksQueryExecutor,
): Promise<RulesetDryRunReport> {
  const packageCheck = preflightRulesetPackage(packageInput);
  const schemaResult = await execute<{ column_name: string }>(
    `SELECT column_name
     FROM information_schema.columns
     WHERE table_schema = current_schema()
       AND table_name = 'import_rule_sets'`,
  );
  const present = new Set(schemaResult.rows.map((row) => row.column_name));
  const schemaMissingColumns = REQUIRED_COLUMNS.filter((column) => !present.has(column));
  const schemaReady = schemaMissingColumns.length === 0;
  const packageData = packageInput as RulesetPackage;
  const proposedRows: RulesetDryRunReport["proposedRows"] = [];

  if (schemaReady) {
    for (const entry of packageData.rulesets) {
      const result = await execute<ExistingRuleSet>(
        `SELECT id, jurisdiction, rule_code, powertrain_type, effective_from::text,
                effective_to::text, status
         FROM import_rule_sets
         WHERE jurisdiction = $1
           AND rule_code = $2
           AND powertrain_type = $3
           AND effective_from <= COALESCE($4::date, '9999-12-31'::date)
           AND COALESCE(effective_to, '9999-12-31'::date) >= $5::date
         ORDER BY effective_from, id`,
        [entry.jurisdiction, entry.ruleCode, entry.powertrainType, entry.effectiveTo, entry.effectiveFrom],
      );
      proposedRows.push({
        jurisdiction: entry.jurisdiction,
        ruleCode: entry.ruleCode,
        powertrainType: entry.powertrainType,
        effectiveFrom: entry.effectiveFrom,
        effectiveTo: entry.effectiveTo,
        status: "draft",
        conflictRows: result.rows,
        blockedByVerifiedConflict: result.rows.some((row) => row.status === "verified"),
      });
    }
  }

  const blockers: string[] = [];
  if (!schemaReady) blockers.push(`Target table is missing columns: ${schemaMissingColumns.join(", ")}.`);
  if (proposedRows.some((row) => row.conflictRows.length > 0)) {
    blockers.push("Existing rulesets overlap one or more proposed effective periods; reconcile before import.");
  }
  // The current schema has no package/checksum import ledger. Do not claim idempotent
  // controlled import is ready until a migration adds that ledger and provenance fields.
  blockers.push("Controlled draft import is not enabled: package/checksum audit schema is not installed.");

  return {
    ...packageCheck,
    mode: "dry-run",
    writesPerformed: false,
    schemaReady,
    schemaMissingColumns,
    proposedRows,
    importReady: false,
    blockers,
  };
}
