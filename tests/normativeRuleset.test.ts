import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { configureTksDatabase, resetTksDatabase } from "../src/lib/import-calculator/database.ts";
import { getVerifiedImportRuleSet } from "../src/lib/import-calculator/ruleSets.ts";
import { calculatePersonalImportCustoms, type CustomsDutyRules } from "../src/lib/import-calculator/customsDuty.ts";
import { calculatePersonalUseRecyclingFee, type RecyclingFeeRules } from "../src/lib/import-calculator/recyclingFee.ts";
import { eligiblePersonalUse } from "./fixtures/personalUseEligibility.ts";

const bundle = JSON.parse(readFileSync(new URL("../data/rulesets/ru-personal-import-2026-12-01.json", import.meta.url), "utf8")) as {
  status: string;
  productionLoadAllowed: boolean;
  rulesets: Array<{
    jurisdiction: string; ruleCode: string; powertrainType: "ALL"; effectiveFrom: string; effectiveTo: string;
    status: string; legalSourceName: string; legalSourceUrl: string; sourceCheckedAt: string; rules: unknown;
  }>;
};
const customs = bundle.rulesets.find((item) => item.ruleCode === "CUSTOMS_PERSONAL_IMPORT")!.rules as CustomsDutyRules;
const recycling = bundle.rulesets.find((item) => item.ruleCode === "RECYCLING_FEE_PERSONAL")!.rules as RecyclingFeeRules;

test("dated legal package is candidate-only and not enabled for production loading", () => {
  assert.equal(bundle.status, "candidate");
  assert.equal(bundle.productionLoadAllowed, false);
  assert.equal(bundle.rulesets.length, 2);
  for (const item of bundle.rulesets) {
    assert.equal(item.status, "draft");
    assert.equal(item.jurisdiction, "RU");
    assert.equal(item.effectiveFrom, "2026-01-01");
    assert.equal(item.effectiveTo, "2026-12-31");
    assert.match(item.legalSourceUrl, /^https:\/\//);
    assert.equal(item.sourceCheckedAt, "2026-12-02");
  }
});

test("both candidate rulesets pass the same structural validator used by production reads", async () => {
  for (const [index, item] of bundle.rulesets.entries()) {
    configureTksDatabase(async <Row>() => ({ rows: [{
      id: index + 1, jurisdiction: item.jurisdiction, rule_code: item.ruleCode, powertrain_type: "ALL",
      effective_from: item.effectiveFrom, effective_to: item.effectiveTo,
      legal_source_name: item.legalSourceName, legal_source_url: item.legalSourceUrl,
      source_checked_at: item.sourceCheckedAt, rules: item.rules,
    } as Row] }));
    try {
      const loaded = await getVerifiedImportRuleSet({
        ruleCode: item.ruleCode, powertrain: "ICE", calculationDate: "2026-12-01",
      });
      assert.equal(loaded.ruleCode, item.ruleCode);
    } finally {
      resetTksDatabase();
    }
  }
});

test("customs ruleset supports all eight fee bands and JSON null as the open-ended ceiling", () => {
  assert.equal(customs.customsFee.length, 8);
  assert.equal(customs.customsFee.at(-1)?.maxRub, null);
  const result = calculatePersonalImportCustoms({
    rules: customs, powertrain: "ICE", ageCategory: "over_3_to_5_years",
    customsValueRub: 10_000_001, eurRubRate: 100, engineDisplacementCc: 3_501,
    p30PowerKw: null, p30Source: "ЭПТС", erevSerialConfirmed: false, declarationDate: "2026-12-01",
  });
  assert.equal(result.status, "calculated");
  if (result.status === "calculated") {
    assert.equal(result.customsFeeRub, 73_860);
    assert.equal(result.unifiedPaymentEur, 12_603.6);
  }
});

test("recycling ruleset carries all 66 M1 rows and supports open-ended EV, displacement and power bands", () => {
  assert.equal(recycling.evErevBrackets.length, 9);
  assert.equal(recycling.iceHybridBrackets.length, 5);
  assert.equal(recycling.evErevBrackets.length + recycling.iceHybridBrackets.reduce((sum, item) => sum + item.powerBrackets.length, 0), 66);
  assert.equal(recycling.evErevBrackets.at(-1)?.maxPowerKw, null);
  assert.equal(recycling.iceHybridBrackets.at(-1)?.powerBrackets.at(-1)?.maxPowerKw, null);
  assert.equal(recycling.iceHybridBrackets.at(-1)?.maxCc, null);
  const ev = calculatePersonalUseRecyclingFee({
    rules: recycling, powertrain: "BEV", p30PowerKw: 250, p30Source: "ЭПТС",
    engineDisplacementCc: null, icePowerKw: null, manufactureYear: 2026,
    manufactureMonth: 1, manufactureDay: 1, paymentDate: "2026-12-01", calculationSubmissionDate: "2026-12-01", erevSerialConfirmed: false, personalUseEligibility: eligiblePersonalUse,
  });
  assert.equal(ev.status, "calculated");
  if (ev.status === "calculated") assert.equal(ev.coefficient, 182.4);

  const ice = calculatePersonalUseRecyclingFee({
    rules: recycling, powertrain: "ICE", p30PowerKw: null, p30Source: "ЭПТС",
    engineDisplacementCc: 5_000, icePowerKw: 400, manufactureYear: 2026,
    manufactureMonth: 1, manufactureDay: 1, paymentDate: "2026-12-01", calculationSubmissionDate: "2026-12-01", erevSerialConfirmed: false, personalUseEligibility: eligiblePersonalUse,
  });
  assert.equal(ice.status, "calculated");
  if (ice.status === "calculated") assert.equal(ice.coefficient, 229.08);
});
