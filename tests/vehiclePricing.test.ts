import assert from "node:assert/strict";
import test from "node:test";
import { resolveVehiclePrice } from "../src/lib/import-calculator/vehiclePricing.ts";

const observations = [
  { sourceUrl: "https://www.che168.com/dealer/123615/58789528.html?offertype=110", observedAt: "2026-12-01T10:00:00.000Z", modelYear: 2022, modificationKey: "sDrive20Li", priceCny: 139800, mileageKm: 45000 },
  { sourceUrl: "https://www.che168.com/dealer/611572/60349552.html?offertype=110", observedAt: "2026-12-01T10:00:00.000Z", modelYear: 2022, modificationKey: "sDrive20Li", priceCny: 153800, mileageKm: 25000 },
  { sourceUrl: "https://www.che168.com/dealer/611572/60377176.html?offertype=110", observedAt: "2026-12-01T10:00:00.000Z", modelYear: 2022, modificationKey: "sDrive20Li", priceCny: 142000, mileageKm: 25000 },
];

test("Che168 average uses exact model year and engine modification and stays editable", () => {
  const result = resolveVehiclePrice({ modelYear: 2022, modificationKey: "sDrive20Li", observations, asOfDate: "2026-12-01T23:59:59.000Z" });
  assert.equal(result.status, "estimated");
  if (result.status === "estimated") {
    assert.equal(result.amountCny, 145200);
    assert.equal(result.observationsCount, 3);
    assert.equal(result.editable, true);
    assert.equal(result.sourceUrls.length, 3);
  }
});

test("insufficient comparable listings require manual CNY input", () => {
  const result = resolveVehiclePrice({ modelYear: 2022, modificationKey: "sDrive20Li", observations: observations.slice(0, 2), asOfDate: "2026-12-01T23:59:59.000Z" });
  assert.equal(result.status, "manual_required");
  assert.equal(result.amountCny, null);
  assert.equal(result.editable, true);
});

test("manual price overrides market estimate and remains editable", () => {
  const result = resolveVehiclePrice({ modelYear: 2022, modificationKey: "sDrive20Li", observations, manualPriceCny: 104800, asOfDate: "2026-12-01T23:59:59.000Z" });
  assert.equal(result.status, "manual");
  if (result.status === "manual") assert.equal(result.amountCny, 104800);
});
