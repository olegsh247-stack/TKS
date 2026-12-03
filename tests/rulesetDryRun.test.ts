import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { dryRunRulesetImport } from "../src/lib/import-calculator/rulesetDryRun.ts";
import type { TksQueryExecutor } from "../src/lib/import-calculator/database.ts";

const packageUrl = new URL("../data/rulesets/ru-personal-import-2026-12-01.json", import.meta.url);

test("database dry-run is SELECT-only and reports the exact draft rows", async () => {
  const packageInput: unknown = JSON.parse(await readFile(packageUrl, "utf8"));
  const statements: string[] = [];
  const executor: TksQueryExecutor = async <Row>(sql: string) => {
    statements.push(sql);
    if (sql.includes("information_schema.columns")) {
      return { rows: [
        "id", "jurisdiction", "rule_code", "powertrain_type", "effective_from",
        "effective_to", "legal_source_name", "legal_source_url", "source_checked_at",
        "rules", "status",
      ].map((column_name) => ({ column_name }) as Row) };
    }
    return { rows: [] };
  };

  const report = await dryRunRulesetImport(packageInput, executor);
  assert.equal(report.mode, "dry-run");
  assert.equal(report.writesPerformed, false);
  assert.equal(report.schemaReady, true);
  assert.equal(report.proposedRows.length, 2);
  assert.ok(report.proposedRows.every((row) => row.status === "draft"));
  assert.equal(report.importReady, false);
  assert.ok(report.blockers.some((item) => item.includes("package/checksum audit schema")));
  assert.ok(statements.every((sql) => /^\\s*SELECT\\b/i.test(sql)));
  assert.ok(statements.every((sql) => !/\\b(INSERT|UPDATE|DELETE|CREATE|ALTER|DROP)\\b/i.test(sql)));
});

test("database dry-run reports missing schema columns and skips ruleset lookup", async () => {
  const packageInput: unknown = JSON.parse(await readFile(packageUrl, "utf8"));
  let calls = 0;
  const executor: TksQueryExecutor = async <Row>() => {
    calls += 1;
    return { rows: [{ column_name: "id" } as Row] };
  };
  const report = await dryRunRulesetImport(packageInput, executor);
  assert.equal(calls, 1);
  assert.equal(report.schemaReady, false);
  assert.ok(report.schemaMissingColumns.includes("rules"));
  assert.equal(report.proposedRows.length, 0);
  assert.equal(report.importReady, false);
});

test("database dry-run blocks overlapping verified rows", async () => {
  const packageInput: unknown = JSON.parse(await readFile(packageUrl, "utf8"));
  const executor: TksQueryExecutor = async <Row>(sql: string) => {
    if (sql.includes("information_schema.columns")) {
      return { rows: [
        "id", "jurisdiction", "rule_code", "powertrain_type", "effective_from",
        "effective_to", "legal_source_name", "legal_source_url", "source_checked_at",
        "rules", "status",
      ].map((column_name) => ({ column_name }) as Row) };
    }
    return { rows: [{
      id: 12, jurisdiction: "RU", rule_code: "CUSTOMS_PERSONAL_IMPORT",
      powertrain_type: "ALL", effective_from: "2026-01-01",
      effective_to: "2026-12-31", status: "verified",
    } as Row] };
  };
  const report = await dryRunRulesetImport(packageInput, executor);
  assert.equal(report.proposedRows.length, 2);
  assert.ok(report.proposedRows.every((row) => row.conflictRows.length === 1));
  assert.ok(report.proposedRows.every((row) => row.blockedByVerifiedConflict));
  assert.equal(report.importReady, false);
});
