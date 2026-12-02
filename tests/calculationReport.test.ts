import assert from "node:assert/strict";
import test from "node:test";
import { buildImportCostReport } from "../src/lib/import-calculator/calculationReport.ts";
import { calculatePersonalUseRecyclingFee } from "../src/lib/import-calculator/recyclingFee.ts";
import { recyclingRules } from "./fixtures/calculatorRules.ts";
import { eligiblePersonalUse } from "./fixtures/personalUseEligibility.ts";

test("final report retains documented P30 and its source without estimating it", () => {
  const recyclingFee = calculatePersonalUseRecyclingFee({
    rules: recyclingRules,
    powertrain: "BEV",
    p30PowerKw: 54,
    p30Source: "ЭПТС",
    engineDisplacementCc: null,
    icePowerKw: null,
    manufactureYear: 2024,
    manufactureMonth: 1,
    manufactureDay: 10,
    paymentDate: "2026-11-30",
    calculationSubmissionDate: "2026-11-30",
    erevSerialConfirmed: false,
    personalUseEligibility: eligiblePersonalUse,
  });
  assert.equal(recyclingFee.status, "calculated");
  const report = buildImportCostReport({
    vehiclePriceCny: null,
    rates: null,
    customs: null,
    recyclingFee,
  });
  assert.equal(report.recyclingFeeBreakdown?.status, "calculated");
  if (report.recyclingFeeBreakdown?.status === "calculated") {
    assert.equal(report.recyclingFeeBreakdown.p30Estimated, false);
    assert.equal(report.recyclingFeeBreakdown.p30Source, "ЭПТС");
  }
});
