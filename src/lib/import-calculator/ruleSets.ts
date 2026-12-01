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

function parseRules<T>(value: unknown, ruleCode: string): T {
  const parsed = typeof value === "string" ? JSON.parse(value) as unknown : value;
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`Verified rule set ${ruleCode} has an invalid rules payload.`);
  }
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
    `SELECT id, jurisdiction, rule_code, powertrain_type, effective_from,
            effective_to, legal_source_name, legal_source_url, source_checked_at, rules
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
