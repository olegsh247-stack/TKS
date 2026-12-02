import type { PersonalUseEligibilityInput } from "../../src/lib/import-calculator/recyclingFeeEligibility";

export const eligiblePersonalUse: PersonalUseEligibilityInput = {
  acquisitionType: "import",
  acquisitionDate: "2026-01-01",
  acquisitionEvidence: [{ documentType: "import_record", reference: "fixture-import-record" }],
  tpoDate: "2026-01-01",
  currentTpoReference: "fixture-current-tpo",
  registrationDate: "2026-01-02",
  payerIsAcquirer: "confirmed",
  payerEvidence: [{ documentType: "import_declaration", reference: "fixture-import-declaration" }],
  personalUseDeclared: "confirmed",
  personalUseDeclarationEvidence: [{ documentType: "recycling_fee_calculation", reference: "fixture-calculation" }],
  registrationEvidence: [{ documentType: "vehicle_registration_record", reference: "fixture-registration" }],
  alternativeEvidence: [{ documentType: "customs_payment_document", reference: "fixture-customs-payment" }],
  alternativeGround: {
    type: "unified_customs_payment",
    customsPaymentMethod: "unified_rates",
      paymentConfirmed: "confirmed",
    releaseAuthority: "russian_customs",
    releaseDate: null,
  },
  history: {
    complete: true,
    evidence: [{ documentType: "vehicle_history_check", reference: "fixture-history" }],
    previousVehicles: [],
  },
};
