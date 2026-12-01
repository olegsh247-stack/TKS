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

test("China logistics is excluded from customs value and remains a separate report item", () => {
  const result = calculateCustomsValue({ vehiclePriceCny: 100_000, rates });
  assert.equal(result.status, "calculated");
  if (result.status === "calculated") {
    assert.equal(result.customsValueRub, 1_150_000);
    assert.equal(result.vehiclePriceRub, 1_150_000);
    assert.equal(result.chinaLogisticsIncluded, false);
    assert.equal(result.chinaLogisticsRub, 149_500);
    assert.deepEqual(result.componentsCny, { vehicle: 100_000, chinaLogistics: 0 });
  }
});

test("invalid vehicle price blocks customs valuation", () => {
  const result = calculateCustomsValue({ vehiclePriceCny: 0, rates });
  assert.equal(result.status, "blocked");
});
