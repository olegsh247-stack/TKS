import { query } from "./database";
import type { ReferencePowertrain } from "./types";

export type AppliedRuleSetMetadata = {
  id: number; ruleCode: string; effectiveFrom: string; effectiveTo: string | null;
  legalSourceName: string; legalSourceUrl: string; sourceCheckedAt: string;
};

export type VerifiedImportRuleSet<T> = {
  id: number;
  jurisdiction: string;
  ruleCode: string;
  powertrainType: ReferencePowertrain | "ALL";
  effectiveFrom: string;
  effectiveTo: string | null;
  legalSourceName: string;
  legalSourceUrl: string;
  sourceCheckedAt: string;
  rules: T;
};

type RuleSetRow = {
  id: string | number;
  jurisdiction: string;
  rule_code: string;
  powertrain_type: ReferencePowertrain | "ALL";
  effective_from: string;
  effective_to: string | null;
  legal_source_name: string;
  legal_source_url: string;
  source_checked_at: string;
  rules: unknown;
};


function record(value: unknown): value is Record<string, unknown> { return value !== null && typeof value === "object" && !Array.isArray(value); }
function positive(value: unknown): boolean { return typeof value === "number" && Number.isFinite(value) && value > 0; }
function nonNegative(value: unknown): boolean { return typeof value === "number" && Number.isFinite(value) && value >= 0; }
function limit(value: unknown): boolean { return value === null || value === Number.POSITIVE_INFINITY || positive(value); }
function brackets(value: unknown, limitKey: string, amountKeys: string[]): boolean {
  if (!Array.isArray(value) || value.length === 0) return false;
  let previous = 0;
  for (let index = 0; index < value.length; index += 1) {
    const item = value[index];
    if (!record(item) || !limit(item[limitKey]) ||
        (item[limitKey] === null ? index !== value.length - 1 : (item[limitKey] as number) <= previous) ||
        !amountKeys.every((key) => nonNegative(item[key]))) return false;
    if (item[limitKey] !== null) previous = item[limitKey] as number;
  }
  const last = value[value.length - 1];
  if (!record(last) || (last[limitKey] !== null && last[limitKey] !== Number.POSITIVE_INFINITY)) return false;
  return true;
}
function orderedLimitObjects(value: unknown, key: string): boolean {
  if (!Array.isArray(value) || value.length === 0) return false;
  let previous = 0;
  for (let index = 0; index < value.length; index += 1) {
    const item = value[index];
    if (!record(item) || !limit(item[key]) ||
        (item[key] === null ? index !== value.length - 1 : (item[key] as number) <= previous)) return false;
    if (item[key] !== null) previous = item[key] as number;
  }
  const last = value[value.length - 1];
  if (!record(last) || (last[key] !== null && last[key] !== Number.POSITIVE_INFINITY)) return false;
  return true;
}

function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T12:00:00Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validatePayload(code: string, value: unknown): void {
  if (!record(value)) throw new Error(`Verified rule set ${code} has invalid rules payload.`);
  if (code === "CUSTOMS_PERSONAL_IMPORT") {
    const fee = brackets(value.customsFee, "maxRub", ["amountRub"]);
    const under3 = brackets(value.under3Rates, "maxEur", ["percentage", "minimumEurPerCc"]) &&
      (value.under3Rates as Record<string, unknown>[]).every(x => (x.percentage as number) <= 1);
    const displacement = record(value.displacementRates) &&
      brackets(value.displacementRates.over_3_to_5_years, "maxCc", ["eurPerCc"]) &&
      brackets(value.displacementRates.over_5_years, "maxCc", ["eurPerCc"]);
    const excise = record(value.exciseRates) && Object.entries(value.exciseRates).length > 0 &&
      Object.entries(value.exciseRates).every(([year, rows]) => /^20\d{2}$/.test(year) && brackets(rows, "maxKw", ["rubPerHp"]));
    if (!fee || !under3 || !displacement || !excise || !nonNegative(value.electricDutyRate) ||
        (value.electricDutyRate as number) > 1 || !nonNegative(value.electricVatRate) ||
        (value.electricVatRate as number) > 1 || !Array.isArray(value.legalBasis) ||
        !value.legalBasis.length || !value.legalBasis.every(x => typeof x === "string" && x.trim())) {
      throw new Error("Verified customs ruleset failed structural validation.");
    }
  } else if (code === "RECYCLING_FEE_PERSONAL") {
    const power = (x: unknown) => brackets(x, "maxPowerKw", ["upTo3Years", "over3Years"]);
    const ice = orderedLimitObjects(value.iceHybridBrackets, "maxCc") &&
      (value.iceHybridBrackets as Record<string, unknown>[]).every(x => power(x.powerBrackets));
    if (!positive(value.baseRateRub) || !positive(value.personalEvMaxPowerKw) ||
        !positive(value.personalIceHybridMaxPowerKw) || !positive(value.personalMaxDisplacementCc) ||
        !record(value.personalReducedCoefficients) || !nonNegative(value.personalReducedCoefficients.upTo3Years) ||
        !nonNegative(value.personalReducedCoefficients.over3Years) || !power(value.evErevBrackets) || !ice ||
        typeof value.legalBasis !== "string" || !value.legalBasis.trim()) {
      throw new Error("Verified recycling-fee ruleset failed structural validation.");
    }
  } else throw new Error(`No validator registered for ruleset ${code}; calculation blocked.`);
}

export function validateImportRuleSetPayload(ruleCode: string, value: unknown): void {
  validatePayload(ruleCode, value);
}

function parseRules<T>(value: unknown, ruleCode: string): T {
  const parsed = typeof value === "string" ? JSON.parse(value) as unknown : value;
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`Verified rule set ${ruleCode} has an invalid rules payload.`);
  }
  validatePayload(ruleCode, parsed);
  return parsed as T;
}

/**
 * Returns exactly one legally verified ruleset effective on the calculation date.
 * Missing, overlapping or malformed rulesets fail closed; there is no code fallback.
 */
export async function getVerifiedImportRuleSet<T>(input: {
  ruleCode: string;
  powertrain: ReferencePowertrain;
  calculationDate: string;
  jurisdiction?: string;
}): Promise<VerifiedImportRuleSet<T>> {
  const result = await query<RuleSetRow>(
    `SELECT id, jurisdiction, rule_code, powertrain_type, effective_from, effective_to,
      legal_source_name, legal_source_url, source_checked_at, rules
     FROM import_rule_sets
     WHERE jurisdiction = $1
       AND rule_code = $2
       AND (
         powertrain_type = $3
         OR (
           powertrain_type = 'ALL'
           AND NOT EXISTS (
             SELECT 1 FROM import_rule_sets specific
             WHERE specific.jurisdiction = $1
               AND specific.rule_code = $2
               AND specific.powertrain_type = $3
               AND specific.status = 'verified'
               AND specific.effective_from <= $4::date
               AND (specific.effective_to IS NULL OR specific.effective_to >= $4::date)
           )
         )
       )
       AND status = 'verified'
       AND effective_from <= $4::date
       AND (effective_to IS NULL OR effective_to >= $4::date)
     ORDER BY CASE WHEN powertrain_type = $3 THEN 0 ELSE 1 END
     LIMIT 2`,
    [input.jurisdiction ?? "RU", input.ruleCode, input.powertrain, input.calculationDate],
  );
  if (result.rows.length !== 1) {
    throw new Error(result.rows.length === 0
      ? `No verified ${input.ruleCode} ruleset is effective on ${input.calculationDate} for ${input.powertrain}.`
      : `Overlapping verified ${input.ruleCode} rulesets apply on ${input.calculationDate} for ${input.powertrain}.`);
  }
  const row = result.rows[0];
  let legalUrlIsHttps = false;
  try { legalUrlIsHttps = new URL(row.legal_source_url).protocol === "https:"; } catch { /* invalid legal URL */ }
  if (!Number.isInteger(Number(row.id)) || Number(row.id) <= 0 || row.jurisdiction !== (input.jurisdiction ?? "RU") ||
      row.rule_code !== input.ruleCode || (row.powertrain_type !== input.powertrain && row.powertrain_type !== "ALL") ||
      !validDate(row.effective_from) ||
      (row.effective_to !== null && !validDate(row.effective_to)) ||
      !row.legal_source_name?.trim() || !legalUrlIsHttps ||
      !/^\d{4}-\d{2}-\d{2}/.test(row.source_checked_at ?? "") ||
      (row.effective_to !== null && row.effective_to < row.effective_from)) {
    throw new Error(`Verified rule set ${input.ruleCode} has invalid legal metadata or effective dates.`);
  }
  return {
    id: Number(row.id),
    jurisdiction: row.jurisdiction,
    ruleCode: row.rule_code,
    powertrainType: row.powertrain_type,
    effectiveFrom: row.effective_from,
    effectiveTo: row.effective_to,
    legalSourceName: row.legal_source_name,
    legalSourceUrl: row.legal_source_url,
    sourceCheckedAt: row.source_checked_at,
    rules: parseRules<T>(row.rules, row.rule_code),
  };
}
