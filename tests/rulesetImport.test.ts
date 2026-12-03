import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { importRulesetPackageAsDraft, type TksTransactionRunner } from "../src/lib/import-calculator/rulesetImport.ts";
import { preflightRulesetPackage } from "../src/lib/import-calculator/rulesetPackage.ts";
import type { TksQueryExecutor } from "../src/lib/import-calculator/database.ts";

const packageUrl = new URL("../data/rulesets/ru-personal-import-2026-12-01.json", import.meta.url);

async function loadPackage(): Promise<unknown> {
  return JSON.parse(await readFile(packageUrl, "utf8"));
}

function transactionFor(execute: TksQueryExecutor, state: { committed: boolean; rolledBack: boolean }): TksTransactionRunner {
  return async <Result>(work: (executor: TksQueryExecutor) => Promise<Result>) => {
    try {
      const result = await work(execute);
      state.committed = true;
      return result;
    } catch (error) {
      state.rolledBack = true;
      throw error;
    }
  };
}

test("draft import writes one package ledger and only draft ruleset rows in one transaction", async () => {
  const statements: string[] = [];
  let nextRuleId = 100;
  const execute: TksQueryExecutor = async <Row>(sql: string) => {
    statements.push(sql);
    if (sql.includes("FROM import_rule_set_packages")) return { rows: [] };
    if (sql.includes("SELECT pg_advisory_xact_lock")) return { rows: [] };
    if (sql.includes("SELECT id, status")) return { rows: [] };
    if (sql.includes("INSERT INTO import_rule_set_packages")) return { rows: [{ id: 88 } as Row] };
    if (sql.includes("INSERT INTO import_rule_sets")) return { rows: [{ id: nextRuleId++ } as Row] };
    throw new Error("Unexpected SQL in draft import test.");
  };
  const state = { committed: false, rolledBack: false };
  const result = await importRulesetPackageAsDraft(await loadPackage(), "reviewer@example.test", transactionFor(execute, state));

  assert.equal(state.committed, true);
  assert.equal(state.rolledBack, false);
  assert.equal(result.status, "imported_draft");
  assert.equal(result.idempotent, false);
  assert.equal(result.packageImportId, 88);
  assert.equal(result.importedCount, 2);
  assert.deepEqual(result.rulesetIds, [100, 101]);
  const advisoryLocks = statements.filter((sql) => sql.includes("pg_advisory_xact_lock"));
  assert.equal(advisoryLocks.length, 3);
  assert.ok(statements[0].includes("pg_advisory_xact_lock"));
  assert.equal(statements.filter(sql => sql.includes("INSERT INTO import_rule_set_packages")).length, 1);
  assert.equal(statements.filter(sql => sql.includes("INSERT INTO import_rule_sets")).length, 2);
  assert.ok(statements.every(sql => !/\\bUPDATE\\b|\\bDELETE\\b/i.test(sql)));
  assert.ok(statements.filter(sql => sql.includes("INSERT INTO import_rule_sets")).every(sql => sql.includes("'draft'")));
  assert.ok(statements.every(sql => !sql.includes("'verified'")));
});

test("same package and checksum are idempotent and do not write duplicate rows", async () => {
  const input = await loadPackage();
  const checksum = preflightRulesetPackage(input).checksum;
  const statements: string[] = [];
  const execute: TksQueryExecutor = async <Row>(sql: string) => {
    statements.push(sql);
    if (sql.includes("SELECT pg_advisory_xact_lock")) return { rows: [] };
    if (sql.includes("FROM import_rule_set_packages")) {
      return { rows: [{ id: 88, package_id: "ru-personal-import-2026-12-01", package_checksum: checksum, status: "imported_draft" } as Row] };
    }
    if (sql.includes("SELECT id FROM import_rule_sets")) return { rows: [{ id: 100 }, { id: 101 }] as Row[] };
    throw new Error("Idempotent import must not execute further SQL.");
  };
  const state = { committed: false, rolledBack: false };
  const result = await importRulesetPackageAsDraft(input, "reviewer@example.test", transactionFor(execute, state));
  assert.equal(result.idempotent, true);
  assert.equal(result.importedCount, 2);
  assert.equal(state.committed, true);
  assert.equal(statements.length, 3);
});

test("any overlapping ruleset blocks the entire draft import", async () => {
  const statements: string[] = [];
  const execute: TksQueryExecutor = async <Row>(sql: string) => {
    statements.push(sql);
    if (sql.includes("FROM import_rule_set_packages")) return { rows: [] };
    if (sql.includes("SELECT pg_advisory_xact_lock")) return { rows: [] };
    if (sql.includes("SELECT id, status")) return { rows: [{ id: 5, status: "verified" } as Row] };
    throw new Error("No insert should occur after a conflict.");
  };
  const state = { committed: false, rolledBack: false };
  await assert.rejects(
    importRulesetPackageAsDraft(await loadPackage(), "reviewer@example.test", transactionFor(execute, state)),
    /overlapping/i,
  );
  assert.equal(state.committed, false);
  assert.equal(state.rolledBack, true);
  assert.ok(statements.every(sql => !sql.startsWith("INSERT")));
});

test("invalid tariff bracket data is rejected before opening a transaction", async () => {
  const input = await loadPackage() as {
    rulesets: Array<{ rules: Record<string, unknown> }>;
  };
  const customs = input.rulesets.find((entry) => "under3Rates" in entry.rules);
  assert.ok(customs);
  (customs.rules.under3Rates as Array<Record<string, unknown>>)[0].percentage = 2;
  let transactionOpened = false;
  const runner: TksTransactionRunner = async <Result>() => {
    transactionOpened = true;
    throw new Error("Transaction should not open for invalid package.");
  };
  await assert.rejects(importRulesetPackageAsDraft(input, "reviewer@example.test", runner), /structural validation/i);
  assert.equal(transactionOpened, false);
});

test("blank importer identity is rejected", async () => {
  let transactionOpened = false;
  const runner: TksTransactionRunner = async <Result>() => {
    transactionOpened = true;
    throw new Error("Transaction should not open.");
  };
  await assert.rejects(importRulesetPackageAsDraft(await loadPackage(), "  ", runner), /identity is required/i);
  assert.equal(transactionOpened, false);
});

test("same checksum under a different package ID is rejected", async () => {
  const input = await loadPackage();
  const checksum = preflightRulesetPackage(input).checksum;
  const state = { committed: false, rolledBack: false };
  const execute: TksQueryExecutor = async <Row>(sql: string) => {
    if (sql.includes("SELECT pg_advisory_xact_lock")) return { rows: [] };
    if (sql.includes("FROM import_rule_set_packages")) {
      return { rows: [{ id: 88, package_id: "different-package-id", package_checksum: checksum, status: "imported_draft" } as Row] };
    }
    throw new Error("Package identity mismatch must stop before any other query.");
  };
  await assert.rejects(
    importRulesetPackageAsDraft(input, "reviewer@example.test", transactionFor(execute, state)),
    /different content or state/i,
  );
  assert.equal(state.committed, false);
  assert.equal(state.rolledBack, true);
});
