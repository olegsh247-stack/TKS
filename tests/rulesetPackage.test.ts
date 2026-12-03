import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { preflightRulesetPackage } from "../src/lib/import-calculator/rulesetPackage.ts";

const packageUrl = new URL("../data/rulesets/ru-personal-import-2026-12-01.json", import.meta.url);

test("candidate tariff package passes deterministic read-only preflight", async () => {
  const source = await readFile(packageUrl, "utf8");
  const parsed: unknown = JSON.parse(source);
  const result = preflightRulesetPackage(parsed);
  assert.equal(result.packageId, "ru-personal-import-2026-12-01");
  assert.equal(result.rulesetCount, 2);
  assert.match(result.checksum, /^[a-f0-9]{64}$/);
  assert.ok(result.rulesets.every((row) => row.rowStatus === "draft"));
  assert.deepEqual(
    result.rulesets.map((row) => row.ruleCode).sort(),
    ["CUSTOMS_PERSONAL_IMPORT", "RECYCLING_FEE_PERSONAL"],
  );
});

test("package checksum is deterministic for identical input", async () => {
  const parsed: unknown = JSON.parse(await readFile(packageUrl, "utf8"));
  assert.equal(
    preflightRulesetPackage(parsed).checksum,
    preflightRulesetPackage(parsed).checksum,
  );
});

test("preflight rejects any attempt to mark a candidate package production-loadable", async () => {
  const parsed = JSON.parse(await readFile(packageUrl, "utf8")) as Record<string, unknown>;
  parsed.productionLoadAllowed = true;
  assert.throws(() => preflightRulesetPackage(parsed), /productionLoadAllowed=false/i);
});

test("preflight rejects a verified row inside a candidate package", async () => {
  const parsed = JSON.parse(await readFile(packageUrl, "utf8")) as {
    rulesets: Array<Record<string, unknown>>;
  };
  parsed.rulesets[0].status = "verified";
  assert.throws(() => preflightRulesetPackage(parsed), /must be draft/i);
});

test("preflight rejects overlapping periods in the same ruleset scope", async () => {
  const parsed = JSON.parse(await readFile(packageUrl, "utf8")) as {
    rulesets: Array<Record<string, unknown>>;
  };
  parsed.rulesets.push({
    ...parsed.rulesets[0],
    effectiveFrom: "2026-06-01",
    effectiveTo: "2026-12-31",
  });
  assert.throws(() => preflightRulesetPackage(parsed), /Overlapping effective periods/i);
});

test("preflight rejects duplicate ruleset identities", async () => {
  const parsed = JSON.parse(await readFile(packageUrl, "utf8")) as {
    rulesets: Array<Record<string, unknown>>;
  };
  parsed.rulesets.push({ ...parsed.rulesets[0] });
  assert.throws(() => preflightRulesetPackage(parsed), /Duplicate ruleset identity/i);
});
