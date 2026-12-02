import { calculatePersonalImportCustoms, type CustomsPaymentResult } from "./customsDuty";
import { calculatePersonalUseRecyclingFee, type RecyclingFeeResult } from "./recyclingFee";
import { loadCustomsDutyRules, loadRecyclingFeeRules } from "./calculatorRules";
import type { ReferencePowertrain } from "./types";
import type { AppliedRuleSetMetadata } from "./ruleSets";

export type AuditedCalculation<T> = T extends { status: "calculated" }
  ? T & { appliedRuleSet: AppliedRuleSetMetadata } : T;

export async function calculateCustomsWithVerifiedRules(input: {
  powertrain: ReferencePowertrain; declarationDate: string;
  ageCategory: Parameters<typeof calculatePersonalImportCustoms>[0]["ageCategory"];
  customsValueRub: number; eurRubRate: number; engineDisplacementCc: number | null;
  p30PowerKw: number | null; p30PeakPowerKw?: number | null; p30Source: string; erevSerialConfirmed: boolean;
}): Promise<AuditedCalculation<CustomsPaymentResult>> {
  try {
    const set = await loadCustomsDutyRules({ powertrain: input.powertrain, calculationDate: input.declarationDate });
    const result = calculatePersonalImportCustoms({ ...input, rules: set.rules });
    if (result.status !== "calculated") return result as AuditedCalculation<CustomsPaymentResult>;
    return { ...result, appliedRuleSet: { id: set.id, ruleCode: set.ruleCode, effectiveFrom: set.effectiveFrom,
      effectiveTo: set.effectiveTo, legalSourceName: set.legalSourceName, legalSourceUrl: set.legalSourceUrl, sourceCheckedAt: set.sourceCheckedAt } };
  } catch (error) {
    return { status: "blocked", reason: error instanceof Error ? error.message : "Не удалось загрузить проверенные таможенные правила." } as AuditedCalculation<CustomsPaymentResult>;
  }
}

export async function calculateRecyclingFeeWithVerifiedRules(input: {
  powertrain: ReferencePowertrain; paymentDate: string; calculationSubmissionDate: string; manufactureYear: number; manufactureMonth: number | null;
  manufactureDay?: number | null; p30PowerKw: number | null; p30PeakPowerKw?: number | null; p30Source: string;
  engineDisplacementCc: number | null; icePowerKw: number | null; erevSerialConfirmed: boolean;
  personalUseEligibility: import("./recyclingFeeEligibility").PersonalUseEligibilityInput;
}): Promise<AuditedCalculation<RecyclingFeeResult>> {
  try {
    const set = await loadRecyclingFeeRules({ powertrain: input.powertrain, calculationDate: input.paymentDate });
    const result = calculatePersonalUseRecyclingFee({ ...input, rules: set.rules });
    if (result.status !== "calculated") return result as AuditedCalculation<RecyclingFeeResult>;
    return { ...result, appliedRuleSet: { id: set.id, ruleCode: set.ruleCode, effectiveFrom: set.effectiveFrom,
      effectiveTo: set.effectiveTo, legalSourceName: set.legalSourceName, legalSourceUrl: set.legalSourceUrl, sourceCheckedAt: set.sourceCheckedAt } };
  } catch (error) {
    return { status: "blocked", reason: error instanceof Error ? error.message : "Не удалось загрузить проверенные правила утилизационного сбора." } as AuditedCalculation<RecyclingFeeResult>;
  }
}
