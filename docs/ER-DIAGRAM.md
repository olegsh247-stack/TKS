# TKS — полная ER-модель

**Статус:** проект для аудита, не миграция.  
**СУБД:** PostgreSQL 16+ (базовый целевой вариант).  
**Граница:** постоянный справочник + версии нормативов + неизменяемая история расчётов. Поисковая выдача, кандидаты и рыночные цены не имеют постоянных таблиц.

## 1. Полная ER-диаграмма

```mermaid
erDiagram
  COUNTRIES ||--o{ BRANDS : origin
  COUNTRIES ||--o{ VEHICLE_GENERATIONS : market
  BRANDS ||--o{ VEHICLE_MODELS : owns
  VEHICLE_MODELS ||--o{ VEHICLE_GENERATIONS : has
  VEHICLE_GENERATIONS ||--o{ VEHICLE_MODIFICATIONS : has
  VEHICLE_MODIFICATIONS ||--o{ VEHICLE_TECHNICAL_PROFILES : profile
  SOURCE_SYSTEMS ||--o{ SOURCE_VEHICLE_MAPPINGS : identifies
  VEHICLE_MODIFICATIONS ||--o{ SOURCE_VEHICLE_MAPPINGS : mapped_to
  NORMATIVE_VERSIONS ||--o{ NORMATIVE_RULES : contains
  NORMATIVE_VERSIONS ||--o{ VEHICLE_TKS_CLASSIFICATIONS : classifies
  VEHICLE_MODIFICATIONS ||--o{ VEHICLE_TKS_CLASSIFICATIONS : receives
  USERS ||--o{ CALCULATIONS : owns
  COUNTRIES ||--o{ CALCULATIONS : import_market
  CALCULATIONS ||--o{ CALCULATION_VERSIONS : versions
  CALCULATION_VERSIONS ||--o{ CALCULATION_SOURCES : source_snapshot
  CALCULATION_VERSIONS ||--o{ CALCULATION_PAYMENTS : charges
  CALCULATION_VERSIONS ||--o{ EXCHANGE_RATE_SNAPSHOTS : fx
  CALCULATION_VERSIONS ||--o{ CALCULATION_EXPENSES : expenses
  USERS ||--o{ AUDIT_EVENTS : actor
  NORMATIVE_VERSIONS ||--o{ CALCULATION_VERSIONS : rule_version_ref
```

## 2. Кардинальности и смысл

| Связь | Кардинальность | Правило |
|---|---|---|
| Марка → модели | 1:N | Модель принадлежит одной марке |
| Модель → поколения | 1:N | Поколение относится к модели и рынку |
| Поколение → модификации | 1:N | Каноническая модификация — отдельная версия силовой установки/комплектации, влияющая на расчёт |
| Модификация → техпрофили | 1:N | Профиль версионируется; одновременно только один текущий профиль |
| Источник → mapping | 1:N | Внешний ID уникален в пределах источника и рынка |
| Модификация → mapping | 1:N | Несколько источников могут ссылаться на одну каноническую версию |
| Нормативная версия → правила | 1:N | Правила неизменяемы внутри опубликованной версии |
| Модификация + нормативная версия → классификация | 1:N по алгоритму | Уникальна комбинация модификации, версии правил и версии классификатора |
| Пользователь → расчёты | 1:N | Владелец фиксируется при создании |
| Расчёт → версии | 1:N | Пересчёт добавляет новую версию, не меняет старую |
| Версия расчёта → снимки | 1:N | Источники, платежи, курсы и расходы копируются в снимок |

## 3. Контуры данных

### Постоянный каталог
`countries`, `brands`, `vehicle_models`, `vehicle_generations`, `vehicle_modifications`, `vehicle_technical_profiles`, `source_systems`, `source_vehicle_mappings`.

В каталог попадают только проверенные модификации и проверенные сопоставления. Кандидат до подтверждения остаётся в памяти/TTL-кеше и после очистки может быть найден повторно.

### Нормативный контур
`normative_versions`, `normative_rules`, `vehicle_tks_classifications`. Публикация версии нормативов атомарна: версия и все её правила сначала загружаются как draft, затем проходят валидацию и переводятся в опубликованный статус. Опубликованные версии не редактируются; исправление — новая версия.

### История
`users`, `calculations`, `calculation_versions`, `calculation_sources`, `calculation_payments`, `exchange_rate_snapshots`, `calculation_expenses`, `audit_events`.

Все финансовые и технические данные, необходимые для воспроизведения результата, копируются в snapshot. Ссылки на текущие значения справочника или внешние страницы не являются единственным источником данных для старого расчёта.

## 4. Что намеренно отсутствует

Не создавать постоянные таблицы `search_sessions`, `search_results`, `price_offers`, `price_observations`, `price_history`, `vehicle_candidates`. Они противоречат утверждённой модели хранения. Временная выдача и цены существуют только в памяти запроса/TTL-кеше; цена перепроверяется перед расчётом.

## 5. Важные ограничения

- Для новых и подержанных предложений разные выборки и разные средние; агрегировать вместе запрещено.
- В `calculations.status` разрешены только `completed` и `requires_review`.
- Ошибка не создаёт строку расчёта; ошибка пишется в `audit_events`.
- Внешний источник в `calculation_sources` копируется как snapshot, не FK к изменяемому предложению.
- Денежные значения — `NUMERIC`, не FLOAT/REAL/DOUBLE PRECISION.
- История пользователя выбирается только с обязательным фильтром владельца на сервере; RLS — дополнительный барьер.
- Snapshot-таблицы защищены от UPDATE/DELETE runtime-ролью и триггерами.
- Для каждой версии расчёта — уникальный номер в рамках корневого расчёта и SHA-256 канонического содержимого.
- Нормативная версия в расчёте — ссылка для навигации; воспроизводимость обеспечивает полный снимок применённых ставок и оснований.
