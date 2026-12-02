import type { ReferencePowertrain } from "./types";
import { classifyCustomsAge } from "./customsAge";
import { evaluatePersonalUseEligibility, type PersonalUseEligibilityInput, type PersonalUseEligibilityResult } from "./recyclingFeeEligibility";

export type VehicleAgeBand = "up_to_3_years" | "over_3_years";
export type RecyclingFeeCalculationType = "personal_reduced" | "standard";

export type RecyclingFeeInput = {
  rules: RecyclingFeeRules;
  powertrain: ReferencePowertrain;
  p30PowerKw: number | null;
  p30PeakPowerKw?: number | null;
  p30Source: string;
  engineDisplacementCc: number | null;
  icePowerKw: number | null;
  manufactureYear: number;
  manufactureMonth: number | null;
  manufactureDay?: number | null;
  paymentDate: string;
  calculationSubmissionDate: string;
  erevSerialConfirmed: boolean;
  personalUseEligibility: PersonalUseEligibilityInput;
};

export type RecyclingFeeResult =
  | {
      status: "calculated";
      amountRub: number;
      coefficient: number;
      ageBand: VehicleAgeBand;
      calculationType: RecyclingFeeCalculationType;
      personalUseEligibility: PersonalUseEligibilityResult;
      postPaymentAlienationRuleApplies: boolean;
      powertrain: ReferencePowertrain;
      powerBasis: string;
      calculatedPowerKw: number;
      p30Estimated: boolean;
      p30Source: string;
      engineDisplacementCc: number | null;
      baseRateRub: number;
      legalBasis: string;
      note: string;
      appliedRuleSet?: import("./ruleSets").AppliedRuleSetMetadata;
    }
  | {
      status: "blocked";
      reason: string;
    };

export type CoefficientBracket = {
  maxPowerKw: number | null;
  upTo3Years: number;
  over3Years: number;
};

export type RecyclingFeeRules = {
  baseRateRub: number;
  personalEvMaxPowerKw: number;
  personalIceHybridMaxPowerKw: number;
  personalMaxDisplacementCc: number;
  personalReducedCoefficients: { upTo3Years: number; over3Years: number };
  evErevBrackets: CoefficientBracket[];
  iceHybridBrackets: Array<{ maxCc: number | null; powerBrackets: CoefficientBracket[] }>;
  legalBasis: string;
};

function getAgeBand(
  manufactureYear: number,
  manufactureMonth: number | null,
  manufactureDay: number | null | undefined,
  paymentDate: string,
): VehicleAgeBand | { blocked: string } {
  const classification = classifyCustomsAge(
    manufactureYear,
    manufactureMonth,
    paymentDate,
    manufactureDay,
  );
  if (classification.status === "blocked") return { blocked: classification.reason };
  return classification.category === "up_to_3_years" ? "up_to_3_years" : "over_3_years";
}

function normalizePowerKw(value: number): number {
  return Math.round(value * 100) / 100;
}

function getPowerBracket(
  brackets: readonly CoefficientBracket[],
  powerKw: number,
): CoefficientBracket | undefined {
  return brackets.find((bracket) => bracket.maxPowerKw === null || powerKw <= bracket.maxPowerKw);
}

export function calculatePersonalUseRecyclingFee(
  input: RecyclingFeeInput,
): RecyclingFeeResult {
  const personalUseEligibility = evaluatePersonalUseEligibility(input.personalUseEligibility, input.calculationSubmissionDate);
  if (personalUseEligibility.status === "unverified") {
    return { status: "blocked", reason: personalUseEligibility.reason };
  }

  if (input.powertrain === "EREV" && !input.erevSerialConfirmed) {
    return {
      status: "blocked",
      reason:
        "Для EREV нужно подтвердить по технической документации, что ДВС работает только как генератор и не имеет механической связи с трансмиссией.",
    };
  }

  const paymentDateParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(input.paymentDate);
  const paymentDate = new Date(`${input.paymentDate}T12:00:00`);
  if (
    !paymentDateParts ||
    Number.isNaN(paymentDate.getTime()) ||
    paymentDate.getFullYear() !== Number(paymentDateParts[1]) ||
    paymentDate.getMonth() + 1 !== Number(paymentDateParts[2]) ||
    paymentDate.getDate() !== Number(paymentDateParts[3])
  ) {
    return { status: "blocked", reason: "Укажи корректную дату расчёта утильсбора." };
  }

  const ageClassification = getAgeBand(
    input.manufactureYear,
    input.manufactureMonth,
    input.manufactureDay,
    input.paymentDate,
  );
  if (typeof ageClassification === "object") {
    return { status: "blocked", reason: ageClassification.blocked };
  }
  const ageBand = ageClassification;

  if (!input.rules || !Number.isFinite(input.rules.baseRateRub) || input.rules.baseRateRub <= 0 ||
      !input.rules.legalBasis.trim() ||
      !Number.isFinite(input.rules.personalEvMaxPowerKw) || input.rules.personalEvMaxPowerKw <= 0 ||
      !Number.isFinite(input.rules.personalIceHybridMaxPowerKw) || input.rules.personalIceHybridMaxPowerKw <= 0 ||
      !Number.isFinite(input.rules.personalMaxDisplacementCc) || input.rules.personalMaxDisplacementCc <= 0 || !input.rules.personalReducedCoefficients ||
      !Number.isFinite(input.rules.personalReducedCoefficients.upTo3Years) ||
      !Number.isFinite(input.rules.personalReducedCoefficients.over3Years) ||
      !input.rules.evErevBrackets.length || !input.rules.iceHybridBrackets.length) {
    return { status: "blocked", reason: "Нет полного проверенного набора правил утилизационного сбора на выбранную дату." };
  }

  const isElectric = input.powertrain === "BEV" || input.powertrain === "EREV";
  let calculatedPowerKw: number;
  let powerBasis: string;
  let p30Estimated = false;
  let engineDisplacementCc: number | null = null;

  if (isElectric) {
    p30Estimated = false;
    const resolvedP30PowerKw = input.p30PowerKw;
    if (!input.p30Source.trim()) {
      return {
        status: "blocked",
        reason: "Укажи документальный источник максимальной 30-минутной мощности (ОТТС, СБКТС, ЭПТС или иной допустимый документ).",
      };
    }
    if (!Number.isFinite(resolvedP30PowerKw) || (resolvedP30PowerKw ?? 0) <= 0) {
      return {
        status: "blocked",
        reason: "Нужна документально подтверждённая максимальная 30-минутная мощность тяговых электродвигателей. Пиковая мощность её не заменяет.",
      };
    }
    calculatedPowerKw = normalizePowerKw(resolvedP30PowerKw as number);
    powerBasis = p30Estimated ? "Оценочная P30: пиковая мощность тягового электродвигателя × 0,45" : "Суммарная максимальная 30-минутная мощность тяговых электродвигателей (P30)";
  } else {
    if (!Number.isFinite(input.engineDisplacementCc) || (input.engineDisplacementCc ?? 0) <= 0) {
      return {
        status: "blocked",
        reason: "Для ДВС и гибридов укажи документально подтверждённый рабочий объём двигателя в см³.",
      };
    }
    if (!Number.isFinite(input.icePowerKw) || (input.icePowerKw ?? 0) <= 0) {
      return {
        status: "blocked",
        reason: "Для ДВС и гибридов нужна документально подтверждённая мощность ДВС в кВт.",
      };
    }
    if (!input.p30Source.trim()) {
      return {
        status: "blocked",
        reason: "Укажи источник документа, подтверждающего объём и мощность двигателя, а для гибрида — также P30.",
      };
    }

    engineDisplacementCc = input.engineDisplacementCc as number;
    const icePower = normalizePowerKw(input.icePowerKw as number);
    if (input.powertrain === "ICE") {
      calculatedPowerKw = icePower;
      powerBasis = "Мощность двигателя внутреннего сгорания";
    } else {
      p30Estimated = false;
      const hybridP30 = input.p30PowerKw;
      if (!Number.isFinite(hybridP30) || (hybridP30 ?? 0) <= 0) {
        return {
          status: "blocked",
          reason: "Для HEV/PHEV укажи документально подтверждённую суммарную максимальную 30-минутную мощность тяговых электродвигателей (P30).",
        };
      }
      calculatedPowerKw = normalizePowerKw(icePower + normalizePowerKw(hybridP30 as number));
      powerBasis = p30Estimated
        ? "Мощность ДВС + оценочная P30 (пиковая мощность тягового электродвигателя × 0,45)"
        : "Мощность ДВС + суммарная максимальная 30-минутная мощность тяговых электродвигателей";
    }
  }

  const personalPowerLimit = isElectric
    ? input.rules.personalEvMaxPowerKw
    : input.rules.personalIceHybridMaxPowerKw;
  const personalDisplacementLimitApplies = !isElectric;
  const eligibleForReducedPersonalFee =
    personalUseEligibility.status === "eligible" &&
    calculatedPowerKw <= personalPowerLimit &&
    (!personalDisplacementLimitApplies ||
      (engineDisplacementCc !== null && engineDisplacementCc <= input.rules.personalMaxDisplacementCc));

  let coefficientBracket: CoefficientBracket | undefined;
  let calculationType: RecyclingFeeCalculationType;

  if (eligibleForReducedPersonalFee) {
    coefficientBracket = {
      maxPowerKw: personalPowerLimit,
      ...input.rules.personalReducedCoefficients,
    };
    calculationType = "personal_reduced";
  } else if (isElectric) {
    coefficientBracket = getPowerBracket(input.rules.evErevBrackets, calculatedPowerKw);
    calculationType = "standard";
  } else {
    const displacementBracket = input.rules.iceHybridBrackets.find(
      (bracket) => (bracket.maxCc === null || (engineDisplacementCc as number) <= bracket.maxCc),
    );
    coefficientBracket = displacementBracket
      ? getPowerBracket(displacementBracket.powerBrackets, calculatedPowerKw)
      : undefined;
    calculationType = "standard";
  }

  if (!coefficientBracket) {
    return {
      status: "blocked",
      reason: "Не удалось подобрать коэффициент по документально подтверждённым объёму и мощности двигателя.",
    };
  }

  const coefficient =
    ageBand === "up_to_3_years"
      ? coefficientBracket.upTo3Years
      : coefficientBracket.over3Years;

  return {
    status: "calculated",
    amountRub: Math.round(input.rules.baseRateRub * coefficient),
    coefficient,
    ageBand,
    calculationType,
    personalUseEligibility,
    postPaymentAlienationRuleApplies: calculationType === "personal_reduced" && input.personalUseEligibility.acquisitionType === "import",
    powertrain: input.powertrain,
    powerBasis,
    calculatedPowerKw,
    p30Estimated,
    p30Source: input.p30Source,
    engineDisplacementCc,
    baseRateRub: input.rules.baseRateRub,
    legalBasis: input.rules.legalBasis,
    note: calculationType === "personal_reduced"
      ? "Применён пониженный коэффициент: условия сноски 7 подтверждены, ограничение повторного автомобиля по сноске 6 не сработало, технические пределы соблюдены."
      : personalUseEligibility.status === "eligible"
        ? "Право на личный коэффициент подтверждено, но технический предел мощности и/или объёма не соблюдён. Применён общий коэффициент проверенной таблицы."
        : `Пониженный коэффициент не применяется: ${personalUseEligibility.reason} Применён общий коэффициент проверенной таблицы.`,
  };
}
