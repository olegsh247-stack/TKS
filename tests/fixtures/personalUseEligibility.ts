import type { PersonalUseEligibilityInput } from "../../src/lib/import-calculator/recyclingFeeEligibility";

export const eligiblePersonalUse: PersonalUseEligibilityInput = {
  acquisitionType: "import",
  acquisitionDate: "2026-01-01",
  tpoDate: "2026-01-01",
  registrationDate: "2026-01-02",
  payerIsAcquirer: "confirmed",
  personalUseDeclared: "confirmed",
  alternativeGround: {
    type: "unified_customs_payment",
    customsPaymentMethod: "unified_rates",
    releaseAuthority: "russian_customs",
    releaseDate: null,
  },
  history: {
    complete: true,
    previousVehicles: [],
  },
};
