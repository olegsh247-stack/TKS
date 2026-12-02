import assert from "node:assert/strict";
import test from "node:test";
import { configureTksDatabase, resetTksDatabase, type TksQueryExecutor } from "../src/lib/import-calculator/database.ts";
import { getVerifiedImportRuleSet } from "../src/lib/import-calculator/ruleSets.ts";
import { customsRules, recyclingRules } from "./fixtures/calculatorRules.ts";
import type { CustomsDutyRules } from "../src/lib/import-calculator/customsDuty.ts";

test("loads a date-effective verified rule set and preserves its legal provenance", async () => {
  const row = {
    id: 7, jurisdiction: "RU", rule_code: "CUSTOMS_PERSONAL_IMPORT", powertrain_type: "ICE",
    effective_from: "2026-01-01", effective_to: null, legal_source_name: "Official act",
    legal_source_url: "https://example.test/law", source_checked_at: "2026-11-30", rules: customsRules,
  };
  let capturedSql = "";
  const executor: TksQueryExecutor = async <Row>(sql: string) => {
    capturedSql = sql;
    return { rows: [row as Row] };
  };
  configureTksDatabase(executor);
  try {
    const result = await getVerifiedImportRuleSet<CustomsDutyRules>({
      ruleCode: "CUSTOMS_PERSONAL_IMPORT", powertrain: "ICE", calculationDate: "2026-11-30",
    });
    assert.equal(result.id, 7);
    assert.equal(result.rules.customsFee.length > 0, true);
    assert.equal(result.legalSourceUrl, "https://example.test/law");
    assert.equal(result.effectiveFrom, "2026-01-01");
    assert.match(capturedSql, /SELECT id, jurisdiction, rule_code, powertrain_type, effective_from, effective_to,/);
    assert.match(capturedSql, /legal_source_name, legal_source_url, source_checked_at, rules/);
    assert.doesNotMatch(capturedSql, /!row\\.|legalUrlIsHttps/);
  } finally {
    resetTksDatabase();
  }
});

test("missing database adapter fails closed instead of using code constants", async () => {
  resetTksDatabase();
  await assert.rejects(() => getVerifiedImportRuleSet({
    ruleCode: "CUSTOMS_PERSONAL_IMPORT", powertrain: "ICE", calculationDate: "2026-11-30",
  }), /database adapter is not configured/i);
});

test("verified customs rules with malformed brackets are rejected", async () => {
  const row = { id: 8, jurisdiction: "RU", rule_code: "CUSTOMS_PERSONAL_IMPORT", powertrain_type: "ICE",
    effective_from: "2026-01-01", effective_to: null, legal_source_name: "Official act",
    legal_source_url: "https://example.test/law", source_checked_at: "2026-11-30",
    rules: { customsFee: [{ maxRub: 100, amountRub: -1 }] } };
  configureTksDatabase(async <Row>() => ({ rows: [row as Row] }));
  try {
    await assert.rejects(() => getVerifiedImportRuleSet({ ruleCode: "CUSTOMS_PERSONAL_IMPORT",
      powertrain: "ICE", calculationDate: "2026-11-30" }), /structural validation/i);
  } finally { resetTksDatabase(); }
});

test("verified recycling rules with out-of-order displacement intervals are rejected", async () => {
  const row = { id: 9, jurisdiction: "RU", rule_code: "RECYCLING_FEE_PERSONAL", powertrain_type: "ICE",
    effective_from: "2026-01-01", effective_to: null, legal_source_name: "Official act",
    legal_source_url: "https://example.test/law", source_checked_at: "2026-11-30",
    rules: { ...recyclingRules, iceHybridBrackets: [...recyclingRules.iceHybridBrackets].reverse() } };
  configureTksDatabase(async <Row>() => ({ rows: [row as Row] }));
  try {
    await assert.rejects(() => getVerifiedImportRuleSet({ ruleCode: "RECYCLING_FEE_PERSONAL",
      powertrain: "ICE", calculationDate: "2026-11-30" }), /structural validation/i);
  } finally { resetTksDatabase(); }
});

test("absence of production legal rulesets blocks calculation instead of using test fixtures", async () => {
  configureTksDatabase(async <Row>() => ({ rows: [] as Row[] }));
  try {
    await assert.rejects(() => getVerifiedImportRuleSet({
      ruleCode: "CUSTOMS_PERSONAL_IMPORT", powertrain: "ICE", calculationDate: "2026-11-30",
    }), /No verified CUSTOMS_PERSONAL_IMPORT ruleset/i);
  } finally { resetTksDatabase(); }
});

test("verified customs rules reject a final finite bracket that leaves values uncovered", async () => {
  const incompleteRules = {
    ...customsRules,
    customsFee: customsRules.customsFee.map((item, index, all) =>
      index === all.length - 1 ? { ...item, maxRub: 10_000_000 } : item),
  };
  const row = { id: 10, jurisdiction: "RU", rule_code: "CUSTOMS_PERSONAL_IMPORT", powertrain_type: "ICE",
    effective_from: "2026-01-01", effective_to: "2026-12-31", legal_source_name: "Official act",
    legal_source_url: "https://example.test/law", source_checked_at: "2026-12-02", rules: incompleteRules };
  configureTksDatabase(async <Row>() => ({ rows: [row as Row] }));
  try {
    await assert.rejects(() => getVerifiedImportRuleSet({
      ruleCode: "CUSTOMS_PERSONAL_IMPORT", powertrain: "ICE", calculationDate: "2026-12-01",
    }), /structural validation/i);
  } finally {
    resetTksDatabase();
  }
});
