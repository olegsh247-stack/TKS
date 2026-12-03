import { validateImportRuleSetPayload } from "./ruleSets";
import { createHash } from "node:crypto";

export type RulesetPackageEntry = {
  jurisdiction: string;
  ruleCode: string;
  powertrainType: string;
  effectiveFrom: string;
  effectiveTo: string | null;
  status: string;
  legalSourceName: string;
  legalSourceUrl: string;
  sourceCheckedAt: string;
  rules: Record<string, unknown>;
};

export type RulesetPackage = {
  schemaVersion: number;
  packageId: string;
  controlDate: string;
  sourceCheckedAt: string;
  status: string;
  productionLoadAllowed: boolean;
  rulesets: RulesetPackageEntry[];
};

export type PackagePreflight = {
  packageId: string;
  checksum: string;
  controlDate: string;
  rulesetCount: number;
  rulesets: Array<{
    jurisdiction: string;
    ruleCode: string;
    powertrainType: string;
    effectiveFrom: string;
    effectiveTo: string | null;
    rowStatus: "draft";
  }>;
};

const POWERTRAINS = new Set(["BEV", "EREV", "PHEV", "HEV", "ICE", "ALL"]);
const RULE_CODES = new Set(["CUSTOMS_PERSONAL_IMPORT", "RECYCLING_FEE_PERSONAL"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + "T12:00:00Z");
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function requiredText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function assertEntry(entry: unknown, index: number): asserts entry is RulesetPackageEntry {
  if (!isRecord(entry) || !isRecord(entry.rules)) throw new Error(`rulesets[${index}] must contain a rules object.`);
  if (!requiredText(entry.jurisdiction) || !RULE_CODES.has(String(entry.ruleCode)) ||
      !POWERTRAINS.has(String(entry.powertrainType))) {
    throw new Error(`rulesets[${index}] has an unsupported jurisdiction, ruleCode or powertrainType.`);
  }
  if (!isDate(entry.effectiveFrom) || (entry.effectiveTo !== null && !isDate(entry.effectiveTo)) ||
      (entry.effectiveTo !== null && entry.effectiveTo < entry.effectiveFrom)) {
    throw new Error(`rulesets[${index}] has an invalid effective date range.`);
  }
  validateImportRuleSetPayload(String(entry.ruleCode), entry.rules);
  if (entry.status !== "draft" || !requiredText(entry.legalSourceName) ||
      typeof entry.legalSourceUrl !== "string" || !entry.legalSourceUrl.startsWith("https://") ||
      !isDate(entry.sourceCheckedAt)) {
    throw new Error(`rulesets[${index}] must be draft and have dated HTTPS legal provenance.`);
  }
}

export function preflightRulesetPackage(input: unknown): PackagePreflight {
  if (!isRecord(input) || !Array.isArray(input.rulesets)) throw new Error("Ruleset package must be an object with rulesets[].");
  if (input.schemaVersion !== 1) throw new Error("Unsupported ruleset package schemaVersion.");
  if (!requiredText(input.packageId)) throw new Error("Ruleset package packageId is required.");
  if (!isDate(input.controlDate)) throw new Error("Ruleset package controlDate is invalid.");
  if (!isDate(input.sourceCheckedAt)) throw new Error("Ruleset package sourceCheckedAt is invalid.");
  if (input.status !== "candidate") throw new Error("Ruleset package status must remain candidate.");
  if (input.productionLoadAllowed !== false) throw new Error("Candidate package must set productionLoadAllowed=false.");
  if (input.rulesets.length === 0) throw new Error("Ruleset package must contain at least one ruleset.");

  const entries = input.rulesets;
  const keys = new Set<string>();
  for (let index = 0; index < entries.length; index += 1) {
    const entry = entries[index];
    assertEntry(entry, index);
    const key = [entry.jurisdiction, entry.ruleCode, entry.powertrainType, entry.effectiveFrom].join("|");
    if (keys.has(key)) throw new Error(`Duplicate ruleset identity: ${key}`);
    keys.add(key);
  }

  for (let i = 0; i < entries.length; i += 1) {
    const left = entries[i] as RulesetPackageEntry;
    for (let j = i + 1; j < entries.length; j += 1) {
      const right = entries[j] as RulesetPackageEntry;
      if (left.jurisdiction !== right.jurisdiction || left.ruleCode !== right.ruleCode ||
          left.powertrainType !== right.powertrainType) continue;
      const leftEnd = left.effectiveTo ?? "9999-12-31";
      const rightEnd = right.effectiveTo ?? "9999-12-31";
      if (left.effectiveFrom <= rightEnd && right.effectiveFrom <= leftEnd) {
        throw new Error(`Overlapping effective periods for ${left.ruleCode}/${left.powertrainType}.`);
      }
    }
  }

  const checksum = createHash("sha256").update(JSON.stringify(input), "utf8").digest("hex");
  return {
    packageId: input.packageId as string,
    checksum,
    controlDate: input.controlDate as string,
    rulesetCount: entries.length,
    rulesets: entries.map((entry) => {
      const item = entry as RulesetPackageEntry;
      return {
        jurisdiction: item.jurisdiction,
        ruleCode: item.ruleCode,
        powertrainType: item.powertrainType,
        effectiveFrom: item.effectiveFrom,
        effectiveTo: item.effectiveTo,
        rowStatus: "draft" as const,
      };
    }),
  };
}
