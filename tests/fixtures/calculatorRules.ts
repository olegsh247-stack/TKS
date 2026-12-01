import type { CustomsDutyRules } from "../../src/lib/import-calculator/customsDuty";
import type { RecyclingFeeRules } from "../../src/lib/import-calculator/recyclingFee";

export const customsRules: CustomsDutyRules = {
  customsFee: [
    { maxRub: 200_000, amountRub: 1_231 }, { maxRub: 450_000, amountRub: 2_462 },
    { maxRub: 1_200_000, amountRub: 4_924 }, { maxRub: 2_700_000, amountRub: 13_541 },
    { maxRub: Number.POSITIVE_INFINITY, amountRub: 73_860 },
  ],
  under3Rates: [
    { maxEur: 8_500, percentage: 0.54, minimumEurPerCc: 2.5 },
    { maxEur: 16_700, percentage: 0.48, minimumEurPerCc: 3.5 },
    { maxEur: 42_300, percentage: 0.48, minimumEurPerCc: 5.5 },
    { maxEur: 84_500, percentage: 0.48, minimumEurPerCc: 7.5 },
    { maxEur: 169_000, percentage: 0.48, minimumEurPerCc: 15 },
    { maxEur: Number.POSITIVE_INFINITY, percentage: 0.48, minimumEurPerCc: 20 },
  ],
  displacementRates: {
    over_3_to_5_years: [{ maxCc: 1_800, eurPerCc: 2.5 }, { maxCc: Number.POSITIVE_INFINITY, eurPerCc: 3.6 }],
    over_5_years: [{ maxCc: 1_800, eurPerCc: 3.5 }, { maxCc: Number.POSITIVE_INFINITY, eurPerCc: 5.7 }],
  },
  exciseRates: {
    2026: [{ maxKw: 67.5, rubPerHp: 0 }, { maxKw: 112.5, rubPerHp: 64 }, { maxKw: Number.POSITIVE_INFINITY, rubPerHp: 613 }],
    2027: [{ maxKw: 67.5, rubPerHp: 0 }, { maxKw: 112.5, rubPerHp: 67 }, { maxKw: Number.POSITIVE_INFINITY, rubPerHp: 638 }],
    2028: [{ maxKw: 67.5, rubPerHp: 0 }, { maxKw: 112.5, rubPerHp: 70 }, { maxKw: Number.POSITIVE_INFINITY, rubPerHp: 664 }],
  },
  electricDutyRate: 0.15,
  electricVatRate: 0.22,
  legalBasis: ["Test-only legal basis fixture"],
};

export const recyclingRules: RecyclingFeeRules = {
  baseRateRub: 20_000,
  personalEvMaxPowerKw: 58.84,
  personalIceHybridMaxPowerKw: 117.68,
  personalMaxDisplacementCc: 3_000,
  personalReducedCoefficients: { upTo3Years: 0.17, over3Years: 0.26 },
  evErevBrackets: [
    { maxPowerKw: 58.84, upTo3Years: 0.17, over3Years: 0.26 },
    { maxPowerKw: Number.POSITIVE_INFINITY, upTo3Years: 65.88, over3Years: 95.64 },
  ],
  iceHybridBrackets: [
    { maxCc: 2_000, powerBrackets: [
      { maxPowerKw: 117.68, upTo3Years: 40.04, over3Years: 70.44 },
      { maxPowerKw: Number.POSITIVE_INFINITY, upTo3Years: 45, over3Years: 45 },
    ] },
    { maxCc: 3_500, powerBrackets: [
      { maxPowerKw: 117.68, upTo3Years: 112.52, over3Years: 170.36 },
      { maxPowerKw: Number.POSITIVE_INFINITY, upTo3Years: 129.2, over3Years: 197.81 },
    ] },
    { maxCc: Number.POSITIVE_INFINITY, powerBrackets: [
      { maxPowerKw: 117.68, upTo3Years: 129.2, over3Years: 197.81 },
      { maxPowerKw: Number.POSITIVE_INFINITY, upTo3Years: 229.08, over3Years: 344.28 },
    ] },
  ],
  legalBasis: "Test-only legal basis fixture",
};
