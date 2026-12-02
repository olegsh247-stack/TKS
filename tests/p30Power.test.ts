import assert from "node:assert/strict";
import test from "node:test";
import { resolveP30Power } from "../src/lib/import-calculator/p30Power.ts";

test("documented P30 takes priority over aggregate peak motor power", () => {
  assert.deepEqual(resolveP30Power({
    documentedP30Kw: 62.4,
    aggregatePeakMotorPowerKw: 174,
    source: "ЭПТС",
  }), {
    powerKw: 62.4,
    estimated: false,
    source: "ЭПТС",
    basis: "Документированная суммарная максимальная 30-минутная мощность тяговых электродвигателей (P30)",
  });
});

test("missing documented P30 is estimated from aggregate peak power × 0.45", () => {
  const result = resolveP30Power({
    documentedP30Kw: null,
    aggregatePeakMotorPowerKw: 174,
    source: "Drom: Электродвигатель — мощность 174 кВт",
  });
  assert.equal(result?.powerKw, 78.3);
  assert.equal(result?.estimated, true);
  assert.match(result?.source ?? "", /Drom/);
});

test("front and rear motor powers are not inferred or summed by the resolver", () => {
  const result = resolveP30Power({
    documentedP30Kw: null,
    aggregatePeakMotorPowerKw: 174,
    source: "Drom aggregate field",
  });
  assert.equal(result?.powerKw, 78.3);
});

test("missing power or its source remains blocked", () => {
  assert.equal(resolveP30Power({
    documentedP30Kw: null,
    aggregatePeakMotorPowerKw: null,
    source: "Drom",
  }), null);
  assert.equal(resolveP30Power({
    documentedP30Kw: null,
    aggregatePeakMotorPowerKw: 174,
    source: "",
  }), null);
});
