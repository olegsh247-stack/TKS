import assert from "node:assert/strict";
import test from "node:test";
import { buildImportCostReport } from "../src/lib/import-calculator/calculationReport.ts";
import { calculatePersonalUseRecyclingFee } from "../src/lib/import-calculator/recyclingFee.ts";
import { recyclingRules } from "./fixtures/calculatorRules.ts";

test("final report retains the estimated P30 marker and its source", () => {
  const recyclingFee = calculatePersonalUseRecyclingFee({
    rules: recyclingRules,
    powertrain: "BEV",
    p30PowerKw: null,
    p30PeakPowerKw: 120,
    p30Source: "Каталог производителя",
    engineDisplacementCc: null,
    icePowerKw: null,
    manufactureYear: 2024,
    manufactureMonth: 1,
    manufactureDay: 10,
    paymentDate: "2026-11-30",
    erevSerialConfirmed: false,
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
    assert.equal(report.recyclingFeeBreakdown.p30Estimated, true);
    assert.equal(report.recyclingFeeBreakdown.p30Source, "Каталог производителя");
  }
});
