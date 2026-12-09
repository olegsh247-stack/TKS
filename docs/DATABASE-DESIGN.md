# TKS — проектирование базы данных

**Статус:** логическая и физическая модель для аудита  
**СУБД:** PostgreSQL  
**Принцип:** постоянный справочник + неизменяемая история; никаких постоянных таблиц рыночных цен.

## 1. Границы хранения

### Постоянно храним

1. Проверенный справочник автомобилей.
2. Сопоставления внешних версий с каноническими модификациями.
3. Версии нормативных правил и классификационные результаты.
4. Пользователей, роли и аудит.
5. Успешно сохранённые расчёты и их неизменяемые снимки.

### Не храним постоянно

- результаты поисковой выдачи;
- поисковые сессии;
- объявления и дилерские предложения;
- историю рыночных цен;
- промежуточные кандидаты модификаций до проверки.

Цены живут в памяти запроса или кратком временном кеше для дедупликации. При расчёте актуальные данные источника проверяются повторно.

## 2. Сущности справочника

### `countries`

- `id` — PK;
- `code` — ISO-код/внутренний код рынка, UNIQUE;
- `name`;
- `is_enabled`.

### `brands`

- `id` — PK;
- `name`;
- `normalized_name`;
- `country_of_origin_id` — FK, nullable;
- `created_at`, `updated_at`.

Индекс UNIQUE по нормализованному имени с учётом страны/контекста, если это требуется для одноимённых марок.

### `vehicle_models`

- `id` — PK;
- `brand_id` — FK;
- `name`;
- `normalized_name`;
- `created_at`, `updated_at`.

Индексы: `(brand_id, normalized_name)`.

### `vehicle_generations`

- `id` — PK;
- `model_id` — FK;
- `generation_code` / кузов;
- `market_country_id` — FK;
- `production_start_year`, `production_end_year` (nullable);
- `created_at`, `updated_at`.

Не объединять поколения только по совпадению коммерческого названия.

### `vehicle_modifications`

- `id` — PK;
- `generation_id` — FK;
- `canonical_name`;
- `model_year` (nullable, если версия охватывает несколько лет);
- `powertrain_type` — ICE/HEV/PHEV/BEV/EREV и расширяемый enum/reference;
- `drivetrain`;
- `status` — только `verified` или `deprecated` в постоянном каталоге;
- `verified_at`, `verified_by`;
- `created_at`, `updated_at`.

### `vehicle_technical_profiles`

- `id` — PK;
- `modification_id` — FK, UNIQUE либо версионированная связь;
- `ice_displacement_cc`;
- `ice_power_kw`, `ice_power_ps`;
- `electric_peak_power_kw`;
- `electric_power_basis` — source-reported / derived / unknown;
- `battery_capacity_kwh` (nullable);
- `hybrid_topology` — parallel / series / power-split / none / unknown;
- `drive_type`;
- `technical_data_source`;
- `source_url`;
- `verified_at`;
- `profile_version`.

Если технические данные меняются или исправляются, создаётся новая версия профиля или новая запись аудируемого изменения; нельзя незаметно переписывать профиль, использованный в старом расчёте.

### `source_vehicle_mappings`

Соответствие канонической модификации внешней версии:

- `id` — PK;
- `modification_id` — FK;
- `source_code` — AUT0HOME/CHE168/иное;
- `source_vehicle_id`;
- `source_version_name`;
- `source_market`;
- `source_url`;
- `match_status` — verified / requires_review / rejected;
- `match_method`;
- `match_evidence_json`;
- `verified_at`, `verified_by`;
- `created_at`.

UNIQUE (`source_code`, `source_vehicle_id`, `source_market`). Индексы по `modification_id`, `source_code` и `match_status`. Запрещено подтверждать соответствие только по названию.

Кандидатные соответствия до проверки находятся во временном кеше/слое, а не в постоянной таблице.

## 3. Нормативные данные и классификация

### `normative_versions`

- `id` — PK;
- `version_code` — UNIQUE;
- `valid_from`, `valid_to`;
- `control_date`;
- `source_registry_path`;
- `status`;
- `created_at`.

### `normative_rules`

- `id` — PK;
- `normative_version_id` — FK;
- `rule_code`;
- `vehicle_category`;
- `powertrain_type`;
- `conditions_json` — строго валидируемые диапазоны и условия;
- `rate_value` / `coefficient_value` / иные типизированные значения;
- `unit`;
- `legal_source`, `legal_reference`;
- `verification_status`;
- `valid_from`, `valid_to`.

Значения и типы полей следует нормализовать по фактическим видам ставок; не складывать разнородные тарифы в одну неинтерпретируемую колонку.

### `vehicle_tks_classifications`

- `id` — PK;
- `modification_id` — FK;
- `normative_version_id` — FK;
- `classification_code`;
- `classification_payload`;
- `status`;
- `evaluated_at`;
- `algorithm_version`.

UNIQUE (`modification_id`, `normative_version_id`, `algorithm_version`). Классификация в каталоге — текущий справочный результат. В расчёте всегда сохраняется собственный снимок классификации и нормативной версии.

## 4. Пользователи и история

### `users`

- `id` — PK;
- `email` или логин — UNIQUE;
- `password_hash` (только если используется локальная аутентификация);
- `role`;
- `is_active`;
- `created_at`, `updated_at`.

2FA-секреты, recovery-коды и сессии должны храниться отдельно с соответствующей защитой; секреты нельзя логировать.

### `calculations`

Корневая сущность расчёта:

- `id` — PK;
- `user_id` — FK;
- `country_id` — FK;
- `status` — только `completed` или `requires_review`;
- `created_at`;
- `latest_version_no`;
- `idempotency_key`;
- `request_fingerprint`.

UNIQUE (`user_id`, `idempotency_key`). Не создавать запись для неуспешного расчёта.

### `calculation_versions`

- `id` — PK;
- `calculation_id` — FK;
- `version_no`;
- `previous_version_id` — FK, nullable;
- `algorithm_version`;
- `normative_version_id` — FK для навигации, но не вместо снимка;
- `input_snapshot` — JSONB канонизированных входов;
- `result_snapshot` — JSONB полного результата;
- `snapshot_sha256`;
- `created_at`;
- `created_by`.

UNIQUE (`calculation_id`, `version_no`). Снимок самодостаточен: ссылки на изменяемый справочник не используются для восстановления значений расчёта.

### `calculation_sources`

Это копия использованных источников на момент расчёта, а не FK к временной таблице предложений.

- `id` — PK;
- `calculation_version_id` — FK;
- `source_code`;
- `source_url`;
- `source_record_id` (nullable);
- `vehicle_modification_snapshot`;
- `price_amount`;
- `currency_code`;
- `vehicle_condition` — new / used / user_entered;
- `price_type` — dealer / MSRP / listing / user_input / other;
- `seller_name`, `region` (nullable);
- `observed_at`;
- `verified_at`;
- `verification_method`;
- `source_data_snapshot` — только необходимые для проверки поля.

Не сохранять полные страницы/объявления без правового основания и необходимости. В снимок копировать только сведения, нужные для объяснения цены и воспроизведения расчёта.

### `calculation_payments`

- `id` — PK;
- `calculation_version_id` — FK;
- `payment_code`;
- `amount` — NUMERIC с согласованной точностью;
- `currency_code`;
- `calculation_base`;
- `rate_snapshot`;
- `legal_basis_snapshot`;
- `verification_status`;
- `details_snapshot`.

### `exchange_rate_snapshots`

- `id` — PK;
- `calculation_version_id` — FK;
- `currency_code`;
- `rate_to_rub` — NUMERIC;
- `quoted_units`;
- `rate_date`;
- `retrieved_at`;
- `source_url`;
- `source_payload` — минимально необходимая часть ответа ЦБ.

### `calculation_expenses`

- `id` — PK;
- `calculation_version_id` — FK;
- `expense_code`;
- `amount` — NUMERIC;
- `currency_code`;
- `amount_rub` — NUMERIC;
- `is_in_customs_base` — boolean;
- `included_in_tks_total` — boolean;
- `assumption_note`.

Дополнительные расходы не смешиваются с таможенными начислениями и не влияют на «Итог TKS», если правилами проекта они определены как расходы полного ориентировочного итога.

### `audit_events`

- `id` — PK;
- `actor_user_id` — FK, nullable для системного события;
- `event_type`;
- `entity_type`, `entity_id`;
- `correlation_id`;
- `severity`;
- `error_code`, `message_safe`;
- `metadata` — без секретов и избыточных персональных данных;
- `created_at`.

Ошибки поиска, источников, расчёта и сохранения фиксируются здесь. Запись `calculations` со статусом `error` не создаётся.

## 5. Неизменяемость снимков

Для `calculation_versions`, `calculation_sources`, `calculation_payments`, `exchange_rate_snapshots` и `calculation_expenses`:

1. Приложение использует роль БД без UPDATE/DELETE на сохранённые снимки.
2. Отдельная привилегированная роль миграции не используется приложением в runtime.
3. Триггеры БД отклоняют UPDATE/DELETE, кроме контролируемой процедуры обслуживания с отдельным аудитом, если такая процедура вообще потребуется.
4. Исправление оформляется новой версией расчёта.
5. SHA-256 считается от канонического представления снимка; алгоритм канонизации и версия формата фиксируются.
6. UNIQUE (`calculation_id`, `version_no`) исключает повтор номера версии.

Контрольная сумма обнаруживает изменение данных, но сама по себе не заменяет разграничение прав и резервное копирование.

## 6. Индексы и быстродействие

Обязательные индексы:

- `calculations(user_id, created_at DESC)`;
- `calculations(country_id, created_at DESC)`;
- `calculations(status, created_at DESC)`;
- `calculation_versions(calculation_id, version_no DESC)`;
- `vehicle_models(brand_id, normalized_name)`;
- `vehicle_generations(model_id, market_country_id)`;
- `vehicle_modifications(generation_id, model_year, status)`;
- `source_vehicle_mappings(source_code, source_vehicle_id, source_market)`;
- `vehicle_tks_classifications(modification_id, normative_version_id)`.

Дополнительные индексы добавлять по реальным запросам и EXPLAIN ANALYZE, а не «на всякий случай».

История всегда пагинируется (keyset/cursor pagination предпочтительнее OFFSET на больших объёмах). Запросы пользователя ограничиваются его `user_id`; административные выборки требуют отдельной серверной роли/проверки.

Общий кеш не используется для пользовательской истории.

## 7. Транзакционные сценарии

### Один расчёт

1. Получить и проверить исходные данные вне транзакции.
2. Рассчитать результат чистой функцией.
3. Начать транзакцию.
4. Проверить/зарезервировать idempotency key.
5. Создать `calculations` и первую `calculation_versions` либо новую версию существующего расчёта.
6. Записать все связанные снимки источников, платежей, курса и расходов.
7. Вычислить и записать контрольную сумму.
8. Зафиксировать транзакцию.
9. Только после COMMIT сообщить об успешном сохранении.

При любой ошибке до COMMIT вся транзакция откатывается, а причина записывается отдельным событием аудита после rollback.

### Пакет расчётов

Каждый автомобиль обрабатывается отдельной транзакцией. Ошибка одной карточки не отменяет сохранение остальных. В сводке явно указываются успешно сохранённые и неуспешные элементы.

## 8. Временный кеш

Кеш не является частью постоянной реляционной схемы. Если для дедупликации потребуется Redis, он подключается как необязательная инфраструктура, а не как обязательный источник данных.

Очистка кеша:
- не удаляет строки справочника;
- не удаляет расчёты;
- не влияет на контрольные суммы;
- не должна требовать миграции БД;
- вызывает повторное получение внешних данных при следующем запросе.

## 9. Требования перед физической миграцией

До написания миграций необходимо отдельно согласовать:

- точные типы денежных полей и scale;
- структуру JSONB снимков и canonical JSON;
- enum/reference tables для стран, типов силовой установки и статусов;
- стратегию удаления/деактивации пользователей с историей;
- политику хранения персональных данных и сроки хранения;
- RLS или эквивалентную серверную модель доступа;
- триггеры неизменяемости и отдельную роль миграций;
- фактические запросы и планы индексов.

Этот документ — проект схемы, не готовая SQL-миграция.
