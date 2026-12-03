import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const skill = readFileSync(new URL("../skills/tks-calculator/SKILL.md", import.meta.url), "utf8");
const workflow = readFileSync(new URL("../docs/vehicle-identification.md", import.meta.url), "utf8");
const prompt = readFileSync(new URL("../prompts/calculator-system-prompt.md", import.meta.url), "utf8");

test("all assistant instruction sources require fresh preflight before asd processing", () => {
  for (const [name, content] of [["Skill", skill], ["workflow", workflow], ["system prompt", prompt]] as const) {
    assert.match(content, /до любого ответа|перед обработкой каждого нового (сообщения|запроса)/i, `${name}: missing preflight instruction`);
    assert.match(content, /SKILL\.md/);
    assert.match(content, /vehicle-identification\.md/);
    assert.match(content, /calculator-system-prompt\.md/);
  }
});

test("vehicle workflow excludes irrelevant trim selection and repeat questions", () => {
  assert.match(workflow, /Не показывать заводские комплектации/);
  assert.match(workflow, /Не запрашивать повторно сведения/);
  assert.match(workflow, /Не спрашивать «новый или с пробегом»/);
  assert.match(workflow, /не включай в цену автомобиля или таможенную стоимость/i);
});

test("Drom aggregate electric motor power is not summed again by axle", () => {
  for (const [name, content] of [["Skill", skill], ["workflow", workflow], ["system prompt", prompt]] as const) {
    assert.match(content, /не складывай повторно|не складывай отдельно|без повторного сложения/i, name);
  }
});

test("all assistant instruction sources retain the agreed P30 fallback", () => {
  for (const [name, content] of [["Skill", skill], ["system prompt", prompt]] as const) {
    assert.match(content, /0,45/, name);
    assert.match(content, /суммарн.*пиков/i, name);
  }
});


test("TKS instructions define a standalone calculator and consistent response cards", () => {
  assert.doesNotMatch(skill, /Правила Даши/i);
  assert.doesNotMatch(prompt, /Даша|Dasha/i);
  for (const [name, content] of [["Skill", skill], ["system prompt", prompt]] as const) {
    for (const section of ["Автомобиль", "Цена автомобиля", "Курс ЦБ РФ", "Таможенные платежи", "Утилизационный сбор", "Логистика по Китаю", "Итог"]) {
      assert.ok(content.includes(section), `${name}: missing response card ${section}`);
    }
    assert.match(content, /Расчёт не завершён/);
  }
});
