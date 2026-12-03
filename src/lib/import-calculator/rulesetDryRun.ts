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

type ExistingPackage = {
  id: number | string;
  package_id: string;
  package_checksum: string;
  status: "imported_draft";
};

type SchemaColumn = { table_name: string; column_name: string };

const REQUIRED_RULESET_COLUMNS = [
  "id", "jurisdiction", "rule_code", "powertrain_type", "effective_from",
  "effective_to", "legal_source_name", "legal_source_url", "source_checked_at",
  "rules", "status", "package_import_id",
];
const REQUIRED_PACKAGE_COLUMNS = [
  "id", "package_id", "package_checksum", "control_date", "source_checked_at",
  "ruleset_count", "package_payload", "status", "imported_by", "imported_at",
];

export type RulesetDryRunReport = PackagePreflight & {
  mode: "dry-run";
  writesPerformed: false;
  schemaReady: boolean;
  schemaMissingColumns: string[];
  auditSchemaReady: boolean;
  auditSchemaMissingColumns: string[];
  alreadyImported: boolean;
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

/** Read-only database preflight. This function issues SELECT statements only. */
export async function dryRunRulesetImport(
  packageInput: unknown,
  execute: TksQueryExecutor,
): Promise<RulesetDryRunReport> {
  const packageCheck = preflightRulesetPackage(packageInput);
  const schemaResult = await execute<SchemaColumn>(
    `SELECT table_name, column_name
     FROM information_schema.columns
     WHERE table_schema = current_schema()
       AND table_name IN ('import_rule_sets', 'import_rule_set_packages')`,
  );
  const rulesetColumns = new Set(schemaResult.rows
    .filter((row) => row.table_name === "import_rule_sets")
    .map((row) => row.column_name));
  const packageColumns = new Set(schemaResult.rows
    .filter((row) => row.table_name === "import_rule_set_packages")
    .map((row) => row.column_name));
  const schemaMissingColumns = REQUIRED_RULESET_COLUMNS.filter((column) => !rulesetColumns.has(column));
  const auditSchemaMissingColumns = REQUIRED_PACKAGE_COLUMNS.filter((column) => !packageColumns.has(column));
  const schemaReady = schemaMissingColumns.length === 0;
  const auditSchemaReady = auditSchemaMissingColumns.length === 0;
  const packageData = packageInput as RulesetPackage;
  const proposedRows: RulesetDryRunReport["proposedRows"] = [];
  const blockers: string[] = [];
  let alreadyImported = false;

  if (!schemaReady) blockers.push(`import_rule_sets is missing columns: ${schemaMissingColumns.join(", ")}.`);
  if (!auditSchemaReady) blockers.push(`import_rule_set_packages is missing columns: ${auditSchemaMissingColumns.join(", ")}.`);

  if (schemaReady && auditSchemaReady) {
    const packageResult = await execute<ExistingPackage>(
      `SELECT id, package_id, package_checksum, status
       FROM import_rule_set_packages
       WHERE package_id = $1 OR package_checksum = $2`,
      [packageCheck.packageId, packageCheck.checksum],
    );
    if (packageResult.rows.length > 0) {
      const existing = packageResult.rows[0];
      if (packageResult.rows.length !== 1 || existing.package_id !== packageCheck.packageId ||
          existing.package_checksum !== packageCheck.checksum ||
          existing.status !== "imported_draft") {
        blockers.push("Package ID or checksum already exists with different content or state.");
      } else {
        const ledgerId = Number(existing.id);
        const storedRows = await execute<{ id: number | string }>(
          "SELECT id FROM import_rule_sets WHERE package_import_id = $1 ORDER BY id",
          [ledgerId],
        );
        alreadyImported = storedRows.rows.length === packageCheck.rulesetCount;
        if (!alreadyImported) blockers.push("Existing package ledger does not reconcile to its ruleset rows.");
      }
    } else {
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
      if (proposedRows.some((row) => row.conflictRows.length > 0)) {
        blockers.push("Existing rulesets overlap one or more proposed effective periods; reconcile before import.");
      }
    }
  }

  return {
    ...packageCheck,
    mode: "dry-run",
    writesPerformed: false,
    schemaReady,
    schemaMissingColumns,
    auditSchemaReady,
    auditSchemaMissingColumns,
    alreadyImported,
    proposedRows,
    importReady: schemaReady && auditSchemaReady && (alreadyImported || proposedRows.every((row) => row.conflictRows.length === 0)),
    blockers,
  };
}
