# TKS — калькулятор таможенных платежей

Самостоятельный модуль расчёта таможенных платежей и утилизационного сбора при ввозе автомобилей физическими лицами для личного пользования.

Модуль не является частью сайта или продукта EV-GARAGE. В этом репозитории размещаются только код, данные, документация, Skills и промты калькулятора.

В итоговом отчёте отдельно показываются редактируемая цена автомобиля, фиксированная логистика по Китаю (13 000 CNY), таможенные платежи, утилизационный сбор и общая сумма. Средняя цена Che168 используется только при наличии минимум трёх сопоставимых объявлений за последние 14 дней; иначе применяется ручной ввод.

## Проверка

`npm install` — установка инструментов разработки.

`npm run typecheck` — проверка типов.

`npm test` — запуск модульных тестов.

GitHub Actions выполняет обе проверки при push в `main` и рабочие ветки `feature/**`.


## Рабочий порядок ассистента и подтверждение мощности

Перед каждым запросом `asd` ассистент заново открывает актуальные версии
`skills/tks-calculator/SKILL.md`, `docs/vehicle-identification.md` и
`prompts/calculator-system-prompt.md`, затем проверяет применимые нормативные
правила. До поиска автомобиля он сверяет уже известные данные диалога и ранее
согласованные решения. Регрессионные тесты проверяют, что это требование и
критические правила идентификации сохранены во всех инструкциях.

**Граница исполнения:** наличие этих файлов в GitHub само по себе не загружает
их в контекст ассистента. Для обязательного выполнения предварительного этапа
Skill и системный промт должны быть подключены к фактическому рабочему
окружению ассистента. Если файлы текущей ветки недоступны, сценарий
идентификации нельзя продолжать так, будто инструкции прочитаны.

Для мощности электропривода используй агрегатное поле Drom
`Электродвигатель — Мощность, кВт` как общую пиковую мощность тяговых
электродвигателей. Не складывай повторно мощности переднего и заднего
электромоторов, если Drom уже показывает общую мощность. Документированная
P30 имеет приоритет; если её нет, согласованная оценка равна суммарной пиковой
мощности электродвигателей × 0,45. Для каждой оценки сохраняй источник и
явно помечай её как оценочную. Код расчёта и тесты применяют это правило для
мощности утильсбора и акциза BEV/EREV.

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
