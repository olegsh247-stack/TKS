import { getVerifiedImportRuleSet, type VerifiedImportRuleSet } from "./ruleSets";
import type { ReferencePowertrain } from "./types";
import type { CustomsDutyRules } from "./customsDuty";
import type { RecyclingFeeRules } from "./recyclingFee";

export async function loadCustomsDutyRules(input: { powertrain: ReferencePowertrain; calculationDate: string }): Promise<VerifiedImportRuleSet<CustomsDutyRules>> {
  return getVerifiedImportRuleSet<CustomsDutyRules>({
    ruleCode: "CUSTOMS_PERSONAL_IMPORT", powertrain: input.powertrain, calculationDate: input.calculationDate,
  });
}

export async function loadRecyclingFeeRules(input: { powertrain: ReferencePowertrain; calculationDate: string }): Promise<VerifiedImportRuleSet<RecyclingFeeRules>> {
  return getVerifiedImportRuleSet<RecyclingFeeRules>({
    ruleCode: "RECYCLING_FEE_PERSONAL", powertrain: input.powertrain, calculationDate: input.calculationDate,
  });
}
