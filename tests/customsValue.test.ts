import assert from "node:assert/strict";
import test from "node:test";
import { calculateCustomsValue } from "../src/lib/import-calculator/customsValue.ts";
import type { CurrencyRates } from "../src/lib/import-calculator/types.ts";

const rates: CurrencyRates = {
  rateDate: "2026-11-30", fetchedAt: "2026-12-01T10:00:00.000Z", source: "CBR",
  requestedDate: "2026-11-30", isEstimate: false,
  rates: {
    CNY: { nominal: 1, value: 11.5, rubPerUnit: 11.5 },
    USD: { nominal: 1, value: 80, rubPerUnit: 80 },
    EUR: { nominal: 1, value: 90, rubPerUnit: 90 },
  },
};

test("China transport to EAEU arrival is added to customs value but remains a separate report line", () => {
  const result = calculateCustomsValue({ vehiclePriceCny: 100_000, chinaLogisticsTreatment: "to_eaeu_arrival", rates });
  assert.equal(result.status, "calculated");
  if (result.status === "calculated") {
    assert.equal(result.customsValueRub, 1_299_500);
    assert.equal(result.vehiclePriceRub, 1_150_000);
    assert.equal(result.chinaLogisticsIncluded, true);
  }
});

test("China logistics after EAEU arrival is excluded from customs value", () => {
  const result = calculateCustomsValue({ vehiclePriceCny: 100_000, chinaLogisticsTreatment: "after_eaeu_arrival", rates });
  assert.equal(result.status, "calculated");
  if (result.status === "calculated") assert.equal(result.customsValueRub, 1_150_000);
});

test("unknown China logistics route blocks customs valuation instead of guessing", () => {
  const result = calculateCustomsValue({ vehiclePriceCny: 100_000, chinaLogisticsTreatment: "unknown", rates });
  assert.equal(result.status, "blocked");
});
