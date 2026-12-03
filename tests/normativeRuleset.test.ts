import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { configureTksDatabase, resetTksDatabase } from "../src/lib/import-calculator/database.ts";
import { getVerifiedImportRuleSet } from "../src/lib/import-calculator/ruleSets.ts";
import { calculatePersonalImportCustoms, type CustomsDutyRules } from "../src/lib/import-calculator/customsDuty.ts";
import { calculatePersonalUseRecyclingFee, type RecyclingFeeRules } from "../src/lib/import-calculator/recyclingFee.ts";
import { eligiblePersonalUse } from "./fixtures/personalUseEligibility.ts";

const bundle = JSON.parse(readFileSync(new URL("../data/rulesets/ru-personal-import-2026-12-01.json", import.meta.url), "utf8")) as {
  schemaVersion: number;
  packageId: string;
  controlDate: string;
  sourceCheckedAt: string;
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


test("candidate package passes static metadata and bracket preflight without being promoted", () => {
  const validDate = (value: string) =>
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(new Date(`${value}T00:00:00Z`).getTime()) &&
    new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;

  assert.equal(bundle.schemaVersion, 1);
  assert.equal(typeof bundle.packageId, "string");
  assert.ok(bundle.packageId.trim());
  assert.ok(validDate(bundle.controlDate));
  assert.ok(validDate(bundle.sourceCheckedAt));
  assert.equal(bundle.status, "candidate");
  assert.equal(bundle.productionLoadAllowed, false);

  const keys = bundle.rulesets.map((item) =>
    [item.jurisdiction, item.ruleCode, item.powertrainType, item.effectiveFrom].join("|"),
  );
  assert.equal(new Set(keys).size, keys.length, "ruleset identity tuple must be unique");

  for (const item of bundle.rulesets) {
    assert.equal(item.jurisdiction, "RU");
    assert.equal(item.powertrainType, "ALL");
    assert.equal(item.status, "draft");
    assert.ok(validDate(item.effectiveFrom));
    assert.ok(validDate(item.effectiveTo));
    assert.ok(item.effectiveTo >= item.effectiveFrom);
    assert.ok(validDate(item.sourceCheckedAt));
    assert.ok(item.legalSourceName.trim());
    assert.match(item.legalSourceUrl, /^https:\/\//);
  }

  const assertBrackets = (
    rows: Array<Record<string, unknown>>,
    limitKey: string,
    amountKeys: string[],
  ) => {
    assert.ok(rows.length > 0);
    let previous = 0;
    rows.forEach((row, index) => {
      const ceiling = row[limitKey];
      if (index === rows.length - 1) {
        assert.equal(ceiling, null, `${limitKey}: final bracket must be open-ended`);
      } else {
        assert.equal(typeof ceiling, "number");
        assert.ok((ceiling as number) > previous, `${limitKey}: ceilings must be strictly ascending`);
        previous = ceiling as number;
      }
      for (const key of amountKeys) {
        assert.equal(typeof row[key], "number");
        assert.ok(Number.isFinite(row[key]));
        assert.ok((row[key] as number) >= 0);
      }
    });
  };

  const customsPayload = customs as unknown as Record<string, unknown>;
  assertBrackets(customsPayload.customsFee as Array<Record<string, unknown>>, "maxRub", ["amountRub"]);
  assertBrackets(customsPayload.under3Rates as Array<Record<string, unknown>>, "maxEur", ["percentage", "minimumEurPerCc"]);
  const displacement = customsPayload.displacementRates as Record<string, Array<Record<string, unknown>>>;
  assertBrackets(displacement.over_3_to_5_years, "maxCc", ["eurPerCc"]);
  assertBrackets(displacement.over_5_years, "maxCc", ["eurPerCc"]);
  const excise = customsPayload.exciseRates as Record<string, Array<Record<string, unknown>>>;
  for (const rows of Object.values(excise)) assertBrackets(rows, "maxKw", ["rubPerHp"]);

  assertBrackets(recycling.evErevBrackets as unknown as Array<Record<string, unknown>>, "maxPowerKw", ["upTo3Years", "over3Years"]);
  for (const group of recycling.iceHybridBrackets) {
    assertBrackets(group.powerBrackets as unknown as Array<Record<string, unknown>>, "maxPowerKw", ["upTo3Years", "over3Years"]);
  }
  assert.equal(recycling.iceHybridBrackets.at(-1)?.maxCc, null);
});

test("general M1 CSV and candidate JSON contain the same 66 coefficient pairs", () => {
  const csv = readFileSync(new URL("../docs/normative-rates/utilization-m1-2026-general.csv", import.meta.url), "utf8")
    .trim()
    .split(/\r?\n/);
  const rows = csv.slice(1).map((line) => line.split(","));
  const expected = [
    ...recycling.evErevBrackets.map((row) => [row.upTo3Years, row.over3Years]),
    ...recycling.iceHybridBrackets.flatMap((group) =>
      group.powerBrackets.map((row) => [row.upTo3Years, row.over3Years]),
    ),
  ];

  assert.equal(rows.length, 66);
  assert.equal(expected.length, 66);
  rows.forEach((row, index) => {
    assert.equal(row.length, 7, `CSV row ${index + 2} must have seven columns`);
    assert.equal(Number(row[3]), expected[index]?.[0], `new coefficient mismatch on CSV row ${index + 2}`);
    assert.equal(Number(row[4]), expected[index]?.[1], `over-3-years coefficient mismatch on CSV row ${index + 2}`);
    assert.equal(Number(row[5]), 20_000, `base rate mismatch on CSV row ${index + 2}`);
  });
});


test("2026 import customs-fee tariff matches the amended legal schedule at every boundary", () => {
  const expected = [
    { maxRub: 200_000, amountRub: 1_231 },
    { maxRub: 450_000, amountRub: 2_462 },
    { maxRub: 1_200_000, amountRub: 4_924 },
    { maxRub: 2_700_000, amountRub: 13_541 },
    { maxRub: 4_200_000, amountRub: 18_465 },
    { maxRub: 5_500_000, amountRub: 21_344 },
    { maxRub: 10_000_000, amountRub: 49_240 },
    { maxRub: null, amountRub: 73_860 },
  ];
  assert.deepEqual(customs.customsFee, expected);

  const calculateFee = (customsValueRub: number) => calculatePersonalImportCustoms({
    rules: customs, powertrain: "ICE", ageCategory: "over_3_to_5_years",
    customsValueRub, eurRubRate: 100, engineDisplacementCc: 3_501,
    p30PowerKw: null, p30Source: "ЭПТС", erevSerialConfirmed: false, declarationDate: "2026-12-01",
  });

  for (let index = 0; index < expected.length; index += 1) {
    const bracket = expected[index]!;
    const value = bracket.maxRub ?? 10_000_001;
    const result = calculateFee(value);
    assert.equal(result.status, "calculated");
    if (result.status === "calculated") assert.equal(result.customsFeeRub, bracket.amountRub);

    if (bracket.maxRub !== null && index + 1 < expected.length) {
      const next = calculateFee(bracket.maxRub + 1);
      assert.equal(next.status, "calculated");
      if (next.status === "calculated") assert.equal(next.customsFeeRub, expected[index + 1]!.amountRub);
    }
  }
});


test("production loader fails closed when the candidate package has no verified database row", async () => {
  configureTksDatabase(async <Row>(sql: string) => {
    assert.match(sql, /AND status = 'verified'/);
    return { rows: [] as Row[] };
  });
  try {
    await assert.rejects(
      getVerifiedImportRuleSet({
        ruleCode: "CUSTOMS_PERSONAL_IMPORT", powertrain: "ICE", calculationDate: "2026-12-01",
      }),
      /No verified CUSTOMS_PERSONAL_IMPORT ruleset/,
    );
  } finally {
    resetTksDatabase();
  }
});
