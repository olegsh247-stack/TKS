# TKS — калькулятор таможенных платежей

Самостоятельный модуль расчёта таможенных платежей и утилизационного сбора при ввозе автомобилей физическими лицами для личного пользования.

Модуль не является частью сайта или продукта EV-GARAGE. В этом репозитории размещаются только код, данные, документация, Skills и промты калькулятора.

В итоговом отчёте отдельно показываются редактируемая цена автомобиля, фиксированная логистика по Китаю (13 000 CNY), таможенные платежи, утилизационный сбор и общая сумма. Средняя цена Che168 используется только при наличии минимум трёх сопоставимых объявлений за последние 14 дней; иначе применяется ручной ввод.

## Проверка

`npm install` — установка инструментов разработки.

`npm run typecheck` — проверка типов.

`npm test` — запуск модульных тестов.

GitHub Actions выполняет обе проверки при push в `main` и рабочие ветки `feature/**`.


## Production calculation gate

Production customs and recycling calculations require a unique, date-effective, structurally
validated `verified` ruleset loaded from the database. `tests/fixtures/calculatorRules.ts`
contains arithmetic fixtures only, not legal rates, and must never be seeded into production.
No production calculation is available until legal sources, effective dates, complete brackets
and coefficients have been reviewed and entered as verified rulesets. Missing, overlapping,
unsupported or malformed rulesets block calculation.
