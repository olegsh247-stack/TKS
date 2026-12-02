import assert from "node:assert/strict";
import test from "node:test";
import {
  evaluatePersonalUseEligibility,
  type PersonalUseEligibilityInput,
} from "../src/lib/import-calculator/recyclingFeeEligibility.ts";
import { eligiblePersonalUse } from "./fixtures/personalUseEligibility.ts";

const base: PersonalUseEligibilityInput = eligiblePersonalUse;

test("reduced personal-use eligibility requires every cumulative condition", () => {
  const result = evaluatePersonalUseEligibility(base, "2026-11-30");
  assert.equal(result.status, "eligible");
  if (result.status === "eligible") {
    assert.equal(result.alternativeGround, "unified_customs_payment");
    assert.equal(result.registrationDeadline, "2027-01-01");
    assert.equal(result.repeatVehicleOverride, false);
    assert.equal(result.postPaymentAlienationRuleInScope, true);
  }
});

test("current acquisition and TPO require their own evidence references", () => {
  const missingAcquisition = evaluatePersonalUseEligibility({
    ...base,
    acquisitionEvidence: [],
  }, "2026-11-30");
  const missingTpo = evaluatePersonalUseEligibility({
    ...base,
    currentTpoReference: "",
  }, "2026-11-30");
  assert.equal(missingAcquisition.status, "unverified");
  assert.equal(missingTpo.status, "unverified");
});

test("confirmed facts without document references do not establish eligibility", () => {
  const result = evaluatePersonalUseEligibility({
    ...base,
    payerEvidence: [],
  }, "2026-11-30");
  assert.equal(result.status, "unverified");
});

test("a future planned registration date is not treated as completed registration", () => {
  const result = evaluatePersonalUseEligibility({
    ...base,
    registrationDate: "2026-12-15",
  }, "2026-11-30");
  assert.equal(result.status, "unverified");
});

test("unknown payer identity does not establish eligibility", () => {
  const result = evaluatePersonalUseEligibility({ ...base, payerIsAcquirer: "unknown" }, "2026-11-30");
  assert.equal(result.status, "unverified");
});

test("confirmed payer mismatch makes the reduced coefficient unavailable", () => {
  const result = evaluatePersonalUseEligibility({ ...base, payerIsAcquirer: "not_confirmed" }, "2026-11-30");
  assert.equal(result.status, "ineligible");
});

test("missing personal-use declaration does not establish eligibility", () => {
  const result = evaluatePersonalUseEligibility({ ...base, personalUseDeclared: "unknown" }, "2026-11-30");
  assert.equal(result.status, "unverified");
});

test("registration exactly on the 12-month deadline is accepted", () => {
  const result = evaluatePersonalUseEligibility({
    ...base,
    acquisitionDate: "2025-02-28",
    tpoDate: "2025-02-28",
    registrationDate: "2026-02-28",
  }, "2026-03-01");
  assert.equal(result.status, "eligible");
});

test("pending registration does not establish reduced eligibility", () => {
  const result = evaluatePersonalUseEligibility({
    ...base,
    registrationDate: null,
  }, "2026-11-30");
  assert.equal(result.status, "unverified");
});

test("registration after the 12-month deadline is rejected", () => {
  const result = evaluatePersonalUseEligibility({
    ...base,
    acquisitionDate: "2025-02-28",
    tpoDate: "2025-02-28",
    registrationDate: "2026-03-01",
  }, "2026-03-01");
  assert.equal(result.status, "ineligible");
});

test("first auction ground requires a complete history with no previous personal vehicle", () => {
  const auction: PersonalUseEligibilityInput = {
    ...base,
    acquisitionType: "federal_auction",
    acquisitionDate: "2026-01-01",
    alternativeGround: { type: "first_auction_purchase" },
  };
  assert.equal(evaluatePersonalUseEligibility(auction, "2026-11-30").status, "eligible");
  assert.equal(evaluatePersonalUseEligibility({ ...auction, history: { complete: false, evidence: [], previousVehicles: [] } }, "2026-11-30").status, "unverified");
  assert.equal(evaluatePersonalUseEligibility({
    ...auction,
    history: { complete: true, evidence: [{ documentType: "history_check", reference: "test-history" }], previousVehicles: [{ acquisitionType: "import", tpoDate: "2024-01-01", tpoReference: "test-prior-tpo" }] },
  }, "2026-11-30").status, "ineligible");
});

test("repeat auction ground requires at least 12 months from the previous TPO", () => {
  const repeat: PersonalUseEligibilityInput = {
    ...base,
    acquisitionType: "federal_auction",
    acquisitionDate: "2026-01-01",
    alternativeGround: { type: "repeat_auction_purchase" },
    history: {
      complete: true,
      evidence: [{ documentType: "history_check", reference: "test-history" }],
      previousVehicles: [{ acquisitionType: "import", tpoDate: "2025-01-01", tpoReference: "test-prior-tpo" }],
    },
  };
  assert.equal(evaluatePersonalUseEligibility(repeat, "2026-11-30").status, "eligible");
  const tooEarly = evaluatePersonalUseEligibility({
    ...repeat,
    acquisitionDate: "2025-12-31",
    tpoDate: "2026-01-01",
  }, "2026-11-30");
  assert.equal(tooEarly.status, "standard_override");
});

test("unified customs-payment alternative requires confirmed payment", () => {
  const unknownPayment = evaluatePersonalUseEligibility({
    ...base,
    alternativeGround: {
      type: "unified_customs_payment",
      customsPaymentMethod: "unified_rates",
      paymentConfirmed: "unknown",
      releaseAuthority: "russian_customs",
      releaseDate: null,
    },
  }, "2026-11-30");
  const unpaid = evaluatePersonalUseEligibility({
    ...base,
    alternativeGround: {
      type: "unified_customs_payment",
      customsPaymentMethod: "unified_rates",
      paymentConfirmed: "not_confirmed",
      releaseAuthority: "russian_customs",
      releaseDate: null,
    },
  }, "2026-11-30");
  assert.equal(unknownPayment.status, "unverified");
  assert.equal(unpaid.status, "ineligible");
});

test("foreign EAEU release requires a full 12-month waiting period", () => {
  const foreignRelease: PersonalUseEligibilityInput = {
    ...base,
    alternativeGround: {
      type: "unified_customs_payment",
      customsPaymentMethod: "aggregate_payment",
      paymentConfirmed: "confirmed",
      releaseAuthority: "foreign_customs",
      releaseDate: "2025-12-01",
    },
  };
  assert.equal(evaluatePersonalUseEligibility(foreignRelease, "2026-11-30").status, "ineligible");
  assert.equal(evaluatePersonalUseEligibility(foreignRelease, "2026-12-01").status, "eligible");
});

test("permanent-resettlement exemption is a distinct alternative ground", () => {
  const resettlement: PersonalUseEligibilityInput = {
    ...base,
    alternativeGround: { type: "permanent_resettlement_exemption", exemptionConfirmed: "confirmed" },
  };
  assert.equal(evaluatePersonalUseEligibility(resettlement, "2026-11-30").status, "eligible");
  assert.equal(evaluatePersonalUseEligibility({
    ...resettlement,
    alternativeGround: { type: "permanent_resettlement_exemption", exemptionConfirmed: "unknown" },
  }, "2026-11-30").status, "unverified");
});

test("State Programme family-member ground is independently confirmed", () => {
  const family: PersonalUseEligibilityInput = {
    ...base,
    alternativeGround: { type: "state_program_family_member", familyStatusConfirmed: "confirmed" },
  };
  assert.equal(evaluatePersonalUseEligibility(family, "2026-11-30").status, "eligible");
});

test("note 6 repeat-vehicle restriction overrides otherwise eligible conditions", () => {
  const result = evaluatePersonalUseEligibility({
    ...base,
    acquisitionDate: "2026-05-31",
    tpoDate: "2026-06-02",
    registrationDate: "2026-06-03",
    history: {
      complete: true,
      evidence: [{ documentType: "history_check", reference: "test-history" }],
      previousVehicles: [{ acquisitionType: "import", tpoDate: "2025-06-01", tpoReference: "test-prior-tpo" }],
    },
  }, "2026-06-03");
  assert.equal(result.status, "standard_override");
  if (result.status === "standard_override") assert.equal(result.repeatVehicleOverride, true);
});

test("note 6 override is evaluated even when the selected first-auction ground also fails", () => {
  const result = evaluatePersonalUseEligibility({
    ...base,
    acquisitionType: "federal_auction",
    acquisitionDate: "2026-10-01",
    tpoDate: "2026-11-30",
    registrationDate: "2026-12-01",
    alternativeGround: { type: "first_auction_purchase" },
    history: {
      complete: true,
      evidence: [{ documentType: "history_check", reference: "test-history" }],
      previousVehicles: [{ acquisitionType: "import", tpoDate: "2026-06-01", tpoReference: "test-prior-tpo" }],
    },
  }, "2026-12-01");
  assert.equal(result.status, "standard_override");
});

test("note 6 does not override when the current vehicle is acquired on the 12-month anniversary", () => {
  const result = evaluatePersonalUseEligibility({
    ...base,
    acquisitionDate: "2026-06-01",
    tpoDate: "2026-11-30",
    registrationDate: "2026-12-01",
    history: {
      complete: true,
      evidence: [{ documentType: "history_check", reference: "test-history" }],
      previousVehicles: [{ acquisitionType: "import", tpoDate: "2025-06-01", tpoReference: "test-prior-tpo" }],
    },
  }, "2026-12-01");
  assert.equal(result.status, "eligible");
});

test("incomplete previous-vehicle history blocks reduced eligibility", () => {
  const result = evaluatePersonalUseEligibility({
    ...base,
    history: { complete: false, evidence: [], previousVehicles: [] },
  }, "2026-11-30");
  assert.equal(result.status, "unverified");
});

test("early-alienation obligation is reported only for an imported vehicle", () => {
  const imported = evaluatePersonalUseEligibility(base, "2026-11-30");
  assert.equal(imported.postPaymentAlienationRuleInScope, true);
  const auction = evaluatePersonalUseEligibility({
    ...base,
    acquisitionType: "federal_auction",
    alternativeGround: { type: "first_auction_purchase" },
  }, "2026-11-30");
  assert.equal(auction.postPaymentAlienationRuleInScope, false);
});
