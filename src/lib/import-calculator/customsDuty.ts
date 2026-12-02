import type { CustomsAgeCategory } from "./customsAge";
import type { ReferencePowertrain } from "./types";
import { resolveP30Power } from "./p30Power";

export type CustomsPaymentMethod = "unified_rate" | "aggregate";

export type CustomsPaymentResult =
  | {
      status: "calculated";
      method: CustomsPaymentMethod;
      methodLabel: string;
      customsValueRub: number;
      customsValueEur: number;
      unifiedPaymentEur: number | null;
      unifiedPaymentRub: number | null;
      customsDutyRub: number;
      exciseRub: number;
      vatRub: number;
      vatRate: number;
      customsFeeRub: number;
      totalCustomsRub: number;
      excisePowerKw: number | null;
      p30Estimated: boolean;
      p30Source: string | null;
      exciseRateRubPerHp: number | null;
      warnings: string[];
      legalBasis: string[];
      appliedRuleSet?: import("./ruleSets").AppliedRuleSetMetadata;
    }
  | { status: "blocked"; reason: string };

export type CustomsDutyRules = {
  customsFee: Array<{ maxRub: number | null; amountRub: number }>;
  under3Rates: Array<{ maxEur: number | null; percentage: number; minimumEurPerCc: number }>;
  displacementRates: {
    over_3_to_5_years: Array<{ maxCc: number | null; eurPerCc: number }>;
    over_5_years: Array<{ maxCc: number | null; eurPerCc: number }>;
  };
  exciseRates: Record<number, Array<{ maxKw: number | null; rubPerHp: number }>>;
  electricDutyRate: number;
  electricVatRate: number;
  legalBasis: string[];
};

type CustomsPaymentInput = {
  rules: CustomsDutyRules;
  powertrain: ReferencePowertrain;
  ageCategory: CustomsAgeCategory;
  customsValueRub: number;
  eurRubRate: number;
  engineDisplacementCc: number | null;
  p30PowerKw: number | null;
  p30PeakPowerKw?: number | null;
  p30Source: string;
  erevSerialConfirmed: boolean;
  declarationDate: string;
};


function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function getCustomsFee(customsValueRub: number, brackets: CustomsDutyRules["customsFee"]): number | null {
  return brackets.find((bracket) => bracket.maxRub === null || customsValueRub <= bracket.maxRub)?.amountRub ?? null;
}

function getExcise(
  powerKw: number,
  year: number,
  ratesByYear: CustomsDutyRules["exciseRates"],
): { amountRub: number; rateRubPerHp: number } | null {
  const brackets = ratesByYear[year];
  if (!brackets) return null;
  const bracket = brackets.find((item) => item.maxKw === null || powerKw <= item.maxKw);
  if (!bracket) return null;
  const amountRub = bracket.rubPerHp === 0
    ? 0
    : Math.round((powerKw / 0.75) * bracket.rubPerHp);
  return { amountRub, rateRubPerHp: bracket.rubPerHp };
}

function getUnifiedPaymentEur(
  ageCategory: CustomsAgeCategory,
  customsValueEur: number,
  displacementCc: number,
  rules: CustomsDutyRules,
): number | null {
  if (ageCategory === "up_to_3_years") {
    const bracket = rules.under3Rates.find((item) => item.maxEur === null || customsValueEur <= item.maxEur);
    if (!bracket) return null;
    return Math.max(
      customsValueEur * bracket.percentage,
      displacementCc * bracket.minimumEurPerCc,
    );
  }

  const ageRates = rules.displacementRates[ageCategory];
  const bracket = ageRates.find((item) => item.maxCc === null || displacementCc <= item.maxCc);
  return bracket ? displacementCc * bracket.eurPerCc : null;
}

export function calculatePersonalImportCustoms(
  input: CustomsPaymentInput,
): CustomsPaymentResult {
  const date = /^\d{4}-\d{2}-\d{2}$/.test(input.declarationDate)
    ? new Date(`${input.declarationDate}T12:00:00`)
    : null;
  if (!date || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input.declarationDate) {
    return { status: "blocked", reason: "Укажи корректную дату таможенного оформления." };
  }

  const declarationYear = date.getFullYear();
  if (!Number.isFinite(input.customsValueRub) || input.customsValueRub <= 0) {
    return { status: "blocked", reason: "Укажи положительную цену автомобиля по договору или инвойсу." };
  }
  if (!Number.isFinite(input.eurRubRate) || input.eurRubRate <= 0) {
    return { status: "blocked", reason: "Не удалось получить официальный курс евро ЦБ для даты оформления." };
  }

  if (!input.rules || !Array.isArray(input.rules.legalBasis) || !input.rules.legalBasis.length ||
      !Number.isFinite(input.rules.electricDutyRate) || input.rules.electricDutyRate < 0 || input.rules.electricDutyRate > 1 ||
      !Number.isFinite(input.rules.electricVatRate) || input.rules.electricVatRate < 0 || input.rules.electricVatRate > 1 ||
      !Array.isArray(input.rules.customsFee) || !input.rules.customsFee.length ||
      !Array.isArray(input.rules.under3Rates) || !input.rules.under3Rates.length) {
    return { status: "blocked", reason: "Набор таможенных правил неполный или не прошёл проверку." };
  }
  const customsValueEur = input.customsValueRub / input.eurRubRate;
  const customsFeeRub = getCustomsFee(input.customsValueRub, input.rules.customsFee);
  if (customsFeeRub === null) return { status: "blocked", reason: "Для даты оформления нет подходящей подтверждённой ставки таможенного сбора." };
  const warnings: string[] = [];
  let p30Estimated = false;

  if (input.powertrain === "BEV" || input.powertrain === "EREV") {
    if (input.powertrain === "EREV" && !input.erevSerialConfirmed) {
      return {
        status: "blocked",
        reason: "Для EREV нужно подтвердить по техдокументации, что ДВС работает только как генератор и не имеет механической связи с трансмиссией.",
      };
    }
    const p30 = resolveP30Power({
      documentedP30Kw: input.p30PowerKw,
      aggregatePeakMotorPowerKw: input.p30PeakPowerKw ?? null,
      source: input.p30Source,
    });
    if (!p30) {
      return {
        status: "blocked",
        reason: "Для совокупного платежа BEV/EREV нужна документированная P30 либо подтверждённая суммарная пиковая мощность электропривода и источник для оценки P30.",
      };
    }
    p30Estimated = p30.estimated;
    if (p30Estimated) warnings.push("P30 оценена как 45% от документированной суммарной пиковой мощности тяговых электродвигателей.");

    const excise = getExcise(p30.powerKw, declarationYear, input.rules.exciseRates);
    if (!excise) {
      return {
        status: "blocked",
        reason: `Ставка акциза на ${declarationYear} год пока не подтверждена в калькуляторе.`,
      };
    }

    const customsDutyRub = roundMoney(input.customsValueRub * input.rules.electricDutyRate);
    const vatRate = input.rules.electricVatRate;
    const vatRub = Math.round((input.customsValueRub + customsDutyRub + excise.amountRub) * vatRate);
    const totalCustomsRub = roundMoney(customsDutyRub + excise.amountRub + vatRub + customsFeeRub);

    return {
      status: "calculated",
      method: "aggregate",
      methodLabel: "Совокупный таможенный платёж (электромобиль)",
      customsValueRub: input.customsValueRub,
      customsValueEur,
      unifiedPaymentEur: null,
      unifiedPaymentRub: null,
      customsDutyRub,
      exciseRub: excise.amountRub,
      vatRub,
      vatRate,
      customsFeeRub,
      totalCustomsRub,
      excisePowerKw: p30.powerKw,
      p30Estimated,
      p30Source: p30.source,
      exciseRateRubPerHp: excise.rateRubPerHp,
      warnings,
      legalBasis: input.rules.legalBasis,
    };
  }

  if (
    input.engineDisplacementCc === null ||
    !Number.isInteger(input.engineDisplacementCc) ||
    input.engineDisplacementCc <= 0
  ) {
    return {
      status: "blocked",
      reason: "Для единой ставки ДВС/HEV/PHEV нужен подтверждённый рабочий объём двигателя в см³.",
    };
  }

  const unifiedPaymentEur = getUnifiedPaymentEur(
    input.ageCategory,
    customsValueEur,
    input.engineDisplacementCc,
    input.rules,
  );
  if (unifiedPaymentEur === null) return { status: "blocked", reason: "В проверенном наборе правил нет подходящего диапазона стоимости или объёма двигателя." };
  const unifiedPaymentRub = roundMoney(unifiedPaymentEur * input.eurRubRate);
  const totalCustomsRub = roundMoney(unifiedPaymentRub + customsFeeRub);

  return {
    status: "calculated",
    method: "unified_rate",
    methodLabel: "Единая ставка ЕАЭС для личного ввоза",
    customsValueRub: input.customsValueRub,
    customsValueEur,
    unifiedPaymentEur,
    unifiedPaymentRub,
    customsDutyRub: 0,
    exciseRub: 0,
    vatRub: 0,
    vatRate: 0,
    customsFeeRub,
    totalCustomsRub,
    excisePowerKw: null,
    p30Estimated: false,
    p30Source: null,
    exciseRateRubPerHp: null,
    warnings,
    legalBasis: input.rules.legalBasis,
  };
}
