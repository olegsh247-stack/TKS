# TKS — калькулятор таможенных платежей

Самостоятельный модуль расчёта таможенных платежей и утилизационного сбора при ввозе автомобилей физическими лицами для личного пользования.

Модуль не является частью сайта или продукта EV-GARAGE. В этом репозитории размещаются только код, данные, документация, Skills и промты калькулятора.

В итоговом отчёте отдельно показываются редактируемая цена автомобиля, фиксированная логистика по Китаю (13 000 CNY), таможенные платежи, утилизационный сбор и общая сумма. Средняя цена Che168 используется только при наличии минимум трёх сопоставимых объявлений за последние 14 дней; иначе применяется ручной ввод.

## Проверка

`npm install` — установка инструментов разработки.

`npm run typecheck` — проверка типов.

`npm test` — запуск модульных тестов.

GitHub Actions выполняет обе проверки при push в `main` и рабочие ветки `feature/**`.


## Assistant workflow and power evidence

Every `asd` request must begin by reopening the current-branch versions of
`skills/tks-calculator/SKILL.md`, `docs/vehicle-identification.md` and
`prompts/calculator-system-prompt.md`, then checking the applicable normative
rules. The assistant must reconcile already-known dialogue inputs before any
vehicle search. The regression suite checks that these preflight requirements
and the critical identification rules remain present in all instruction sources.

For electric power, use Drom's aggregate field `Электродвигатель — Мощность, кВт`
as the total traction-motor peak power. Never add front and rear motor ratings
again when Drom already reports the aggregate. Documented P30 takes priority;
when absent, the agreed estimate is aggregate peak traction-motor power × 0.45.
Every estimate must retain its source and be explicitly labelled as estimated.
The calculation code and tests implement this fallback for recycling-fee power
and BEV/EREV customs excise power.

## Production calculation gate

Production customs and recycling calculations require a unique, date-effective, structurally
validated `verified` ruleset loaded from the database. `tests/fixtures/calculatorRules.ts`
contains arithmetic fixtures only, not legal rates, and must never be seeded into production.
No production calculation is available until legal sources, effective dates, complete brackets
and coefficients have been reviewed and entered as verified rulesets. Missing, overlapping,
unsupported or malformed rulesets block calculation.

## Candidate legal ruleset package

The date-effective candidate package for the personal-import rules as of 2026-12-01 is
`data/rulesets/ru-personal-import-2026-12-01.json`. It contains separate customs and M1
recycling-fee rulesets with 2026 effective dates and source provenance. The package and both
embedded rulesets remain `candidate` / `draft`; this file is not a database seed and must not
be loaded or promoted to `verified` automatically. The JSON representation uses `null` for
an unbounded upper bracket, as required for PostgreSQL JSONB compatibility.
