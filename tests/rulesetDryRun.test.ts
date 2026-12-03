import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { dryRunRulesetImport } from "../src/lib/import-calculator/rulesetDryRun.ts";
import type { TksQueryExecutor } from "../src/lib/import-calculator/database.ts";
import { preflightRulesetPackage } from "../src/lib/import-calculator/rulesetPackage.ts";

const packageUrl = new URL("../data/rulesets/ru-personal-import-2026-12-01.json", import.meta.url);
const rulesetColumns = [
  "id", "jurisdiction", "rule_code", "powertrain_type", "effective_from",
  "effective_to", "legal_source_name", "legal_source_url", "source_checked_at",
  "rules", "status", "package_import_id",
];
const packageColumns = [
  "id", "package_id", "package_checksum", "control_date", "source_checked_at",
  "ruleset_count", "package_payload", "status", "imported_by", "imported_at",
];
const fullSchema = [
  ...rulesetColumns.map((column_name) => ({ table_name: "import_rule_sets", column_name })),
  ...packageColumns.map((column_name) => ({ table_name: "import_rule_set_packages", column_name })),
];

async function loadPackage(): Promise<unknown> {
  return JSON.parse(await readFile(packageUrl, "utf8"));
}

test("database dry-run confirms readiness without performing writes", async () => {
  const packageInput = await loadPackage();
  const statements: string[] = [];
  const executor: TksQueryExecutor = async <Row>(sql: string) => {
    statements.push(sql);
    if (sql.includes("information_schema.columns")) return { rows: fullSchema as Row[] };
    if (sql.includes("FROM import_rule_set_packages")) return { rows: [] };
    if (sql.includes("FROM import_rule_sets")) return { rows: [] };
    throw new Error("Unexpected SQL in dry-run test.");
  };

  const report = await dryRunRulesetImport(packageInput, executor);
  assert.equal(report.mode, "dry-run");
  assert.equal(report.writesPerformed, false);
  assert.equal(report.schemaReady, true);
  assert.equal(report.auditSchemaReady, true);
  assert.equal(report.proposedRows.length, 2);
  assert.equal(report.alreadyImported, false);
  assert.equal(report.importReady, true);
  assert.deepEqual(report.blockers, []);
  assert.ok(statements.every((sql) => /^\s*SELECT\b/i.test(sql)));
  assert.ok(statements.every((sql) => !/\b(INSERT|UPDATE|DELETE|CREATE|ALTER|DROP)\b/i.test(sql)));
});

test("database dry-run reports missing audit migration and does not query package rows", async () => {
  const packageInput = await loadPackage();
  let calls = 0;
  const executor: TksQueryExecutor = async <Row>(sql: string) => {
    calls += 1;
    if (sql.includes("information_schema.columns")) {
      return { rows: rulesetColumns.map((column_name) => ({ table_name: "import_rule_sets", column_name })) as Row[] };
    }
    throw new Error("Dry-run must stop when the audit schema is missing.");
  };
  const report = await dryRunRulesetImport(packageInput, executor);
  assert.equal(calls, 1);
  assert.equal(report.schemaReady, true);
  assert.equal(report.auditSchemaReady, false);
  assert.ok(report.auditSchemaMissingColumns.includes("package_checksum"));
  assert.equal(report.proposedRows.length, 0);
  assert.equal(report.importReady, false);
});

test("database dry-run blocks overlapping verified rows", async () => {
  const packageInput = await loadPackage();
  const executor: TksQueryExecutor = async <Row>(sql: string) => {
    if (sql.includes("information_schema.columns")) return { rows: fullSchema as Row[] };
    if (sql.includes("FROM import_rule_set_packages")) return { rows: [] };
    if (sql.includes("FROM import_rule_sets")) {
      return { rows: [{
        id: 12, jurisdiction: "RU", rule_code: "CUSTOMS_PERSONAL_IMPORT",
        powertrain_type: "ALL", effective_from: "2026-01-01",
        effective_to: "2026-12-31", status: "verified",
      } as Row] };
    }
    throw new Error("Unexpected SQL in conflict dry-run test.");
  };
  const report = await dryRunRulesetImport(packageInput, executor);
  assert.equal(report.proposedRows.length, 2);
  assert.ok(report.proposedRows.every((row) => row.conflictRows.length === 1));
  assert.ok(report.proposedRows.every((row) => row.blockedByVerifiedConflict));
  assert.equal(report.importReady, false);
  assert.ok(report.blockers.some((item) => item.includes("overlap")));
});

test("database dry-run recognizes an already imported matching package", async () => {
  const packageInput = await loadPackage();
  const checksum = preflightRulesetPackage(packageInput).checksum;
  const executor: TksQueryExecutor = async <Row>(sql: string) => {
    if (sql.includes("information_schema.columns")) return { rows: fullSchema as Row[] };
    if (sql.includes("FROM import_rule_set_packages")) {
      return { rows: [{ id: 44, package_id: "ru-personal-import-2026-12-01", package_checksum: checksum, status: "imported_draft" } as Row] };
    }
    if (sql.includes("SELECT id FROM import_rule_sets")) return { rows: [{ id: 10 }, { id: 11 }] as Row[] };
    throw new Error("Unexpected SQL in idempotency dry-run test.");
  };
  const report = await dryRunRulesetImport(packageInput, executor);
  assert.equal(report.alreadyImported, true);
  assert.equal(report.importReady, true);
  assert.equal(report.proposedRows.length, 0);
});
