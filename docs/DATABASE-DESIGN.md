# TKS — детальная физическая модель PostgreSQL

**Версия:** 2.0  
**Статус:** подготовлено для аудита; не production migration.  
**Цель:** зафиксировать конкретные таблицы, типы, ключи, ограничения, индексы и транзакционные контракты до разработки приложения.

Полный DDL находится в `database/schema.sql`, ER-модель — в `docs/ER-DIAGRAM.md`. Этот документ объясняет решения и ограничения схемы.

## 1. Общие решения

- Целевая СУБД: PostgreSQL 16+.
- Идентификаторы справочника: BIGINT identity; расчёты и версии: UUID.
- Денежные величины: NUMERIC; запрещены FLOAT/REAL/DOUBLE PRECISION.
- Время событий: TIMESTAMPTZ; даты нормативного действия: DATE.
- Структурированные снимки и доказательства: JSONB с версионированием формата и валидацией приложением.
- Внешние запросы выполняются до открытия транзакции.
- Все FK используют ON DELETE RESTRICT, кроме actor в аудите; физическое удаление справочника и истории запрещено.
- Кандидаты, поисковая выдача, цены и объявления не имеют постоянных таблиц.

## 2. Таблицы постоянного справочника

| Таблица | PK | Основные поля | Ключевые ограничения |
|---|---|---|---|
| countries | SMALLINT identity | code, iso2, name, is_enabled | code UNIQUE |
| brands | BIGINT identity | name, normalized_name, country_of_origin_id | normalized_name + origin UNIQUE |
| vehicle_models | BIGINT identity | brand_id, name, normalized_name | FK brand; brand + normalized_name UNIQUE |
| vehicle_generations | BIGINT identity | model_id, generation/body code, market_country_id, production years | FK model/market; период валиден |
| vehicle_modifications | BIGINT identity | generation_id, canonical/normalized name, model_year, powertrain, drivetrain, status | FK generation; уникальная каноническая идентичность; только verified/deprecated |
| vehicle_technical_profiles | BIGINT identity | modification_id, profile_version, ICE/electric specs, topology, source, verification | UNIQUE(modification_id, profile_version); partial UNIQUE current profile |
| source_systems | SMALLINT identity | code, name, base_url, is_enabled | code UNIQUE |
| source_vehicle_mappings | BIGINT identity | modification_id, source_system_id, external ID, market, URL, match evidence/status | UNIQUE(source, external ID, market); verified requires verifier + timestamp |

Технический профиль версионируется. Исправление характеристик создаёт новую версию профиля; старые расчёты не читают текущий профиль, потому что копируют характеристики в свой снимок.

В первой версии кандидаты модификаций хранятся только в краткоживущем слое. Постоянная запись создаётся администратором после проверки. Нельзя использовать совпадение названия как единственное доказательство.

## 3. Нормативный контур

| Таблица | Назначение | Ограничения |
|---|---|---|
| normative_versions | Набор норм с control_date, valid_from/to, registry path, status, content hash | version_code UNIQUE; valid_to >= valid_from; опубликованная версия имеет hash |
| normative_rules | Отдельная ставка/условие/коэффициент/порог с юридическим основанием | UNIQUE(version, rule_code); typed value; период валиден |
| vehicle_tks_classifications | Классификация модификации по версии норм и версии алгоритма | UNIQUE(modification, normative version, algorithm version) |

Нормативный набор сначала загружается как draft, проверяется и только затем публикуется. Опубликованные версии не редактируются. Новая редакция — новая запись normative_versions и набор правил. В JSONB `conditions` допустимы только документированные схемы условий; валидатор обязан проверять их до публикации.

Статусы `PENDING`, `DRAFT`, `ADOPTED_NOT_EFFECTIVE` и иные состояния должны сохраняться точно; enum в DDL задаёт технические значения, а маппинг канонических статусов из реестра выполняется без потери семантики.

## 4. Пользователи, расчёты и snapshots

| Таблица | Назначение | Неизменяемость |
|---|---|---|
| users | Учётная запись и auth provider | редактируема через сервис аккаунтов |
| calculations | Корень одного расчётного объекта, владелец, рынок, статус, idempotency key | минимальные изменяемые поля статуса/latest version; статус только completed/requires_review |
| calculation_versions | Неизменяемая версия входов и результата, algorithm version, hash | INSERT-only |
| calculation_sources | Полные необходимые данные источника цены на дату расчёта | INSERT-only |
| calculation_payments | Снимки начислений, баз, ставок, правовых оснований и статусов | INSERT-only |
| exchange_rate_snapshots | Курс, единица котировки, дата и источник ЦБ | INSERT-only |
| calculation_expenses | Логистика, СВХ, брокер и другие расходы отдельными строками | INSERT-only |
| audit_events | Ошибки, доступ к истории, админ-действия и события безопасности | INSERT-only для runtime |

Корень calculations — одна машина/одна расчётная карточка. Повторный расчёт той же карточки создаёт calculation_versions.version_no + 1. Массовый запрос состоит из независимых корней/транзакций, допускает частичный успех.

`calculation_sources` намеренно не содержит FK на внешний оффер: такого постоянного объекта в системе нет. Цена, валюта, состояние автомобиля, тип цены, продавец/регион, URL, observed_at, verified_at и минимальный набор исходных данных копируются в снимок.

Снимок должен содержать:
- исходную идентификацию и выбранную модификацию;
- технические параметры, включая единицы и происхождение;
- цену, валюту, состояние авто, тип цены и подтверждение;
- курс валюты с нормализованной котировкой;
- идентификаторы/копии нормативных правил, статусы, редакции и правовые ссылки;
- все начисления, расходы и оба итога;
- версию алгоритма, версию формата снимка и контрольную сумму.

## 5. Точность и округление

DDL использует NUMERIC(20,4) для входных цен, NUMERIC(20,2) для сумм в RUB и NUMERIC(20,10) для курсов. Эти scale являются базовыми техническими пределами, а не заменой юридически корректной политики округления.

До миграции приложение обязано утвердить:
1. внутреннюю точность промежуточных вычислений;
2. округление каждой отдельной составляющей;
3. момент округления итогов;
4. режим округления Decimal;
5. правила нормализации курсов ЦБ, включая котировки за 100 JPY и 1000 KRW.

Тесты должны покрывать граничные значения и повторяемость результата. SQL не должен самостоятельно выполнять финансовую арифметику вместо расчётного ядра.

## 6. Индексы

DDL включает индексы:
- история: user_id + created_at DESC; country + created_at; status + created_at;
- версии: calculation_id + version_no DESC;
- каталог: brand/model normalized name, model/market, generation/year/status;
- источники: source + external id + market (UNIQUE), modification_id;
- нормативы: valid period/status, version/category/powertrain/status, GIN conditions;
- снимки: calculation_version_id;
- аудит: created_at, entity + time, actor + time.

Индексы сверх этого добавляются только по EXPLAIN (ANALYZE, BUFFERS) реальных запросов. История — cursor/keyset pagination, не бесконтрольный OFFSET.

## 7. Целостность и безопасность

- Snapshot-таблицы защищены триггерами UPDATE/DELETE и runtime DB-role без этих привилегий.
- Роль миграции отделена от runtime; runtime не владеет таблицами и не может отключать триггеры.
- Контрольная сумма SHA-256 считается приложением от канонического JSON с фиксированным порядком ключей, форматом чисел и UTF-8.
- Уникальность (calculation_id, version_no) защищает от дублирующихся версий.
- Idempotency key уникален в пределах пользователя; повтор с тем же ключом и тем же request_fingerprint возвращает прежний результат, с иным fingerprint — конфликт.
- RLS/серверная авторизация обязательны до production. RLS — дополнительный уровень, а не замена проверки владельца в сервисе.
- В DDL CITEXT используется для email; расширение создаётся до таблицы users.
- Удаление пользователя с историей запрещено FK RESTRICT; политика деактивации/анонимизации должна быть утверждена отдельно.
- 2FA и сессии вынесены в отдельный механизм identity; секреты не помещаются в audit metadata.

## 8. Транзакционные сценарии

### T1. Создание расчёта (один автомобиль)
1. Получить источник/цену/курс/нормативы вне транзакции.
2. Проверить свежесть цены и идентификацию.
3. Рассчитать чистой функцией на Decimal.
4. Начать транзакцию; зарезервировать idempotency key.
5. Создать calculations.
6. Создать calculation_versions (version_no=1).
7. Вставить все calculation_sources, payments, FX и expenses.
8. Проверить полноту обязательных снимков; вычислить snapshot hash.
9. Обновить root status/latest_version_no в рамках той же транзакции.
10. COMMIT. Только после COMMIT возвращать сохранённый результат.

При ошибке — ROLLBACK; после rollback отдельной транзакцией записать audit_events. Ошибочная запись calculations не создаётся.

### T2. Повтор расчёта существующей карточки
1. Получить блокировку корня SELECT ... FOR UPDATE.
2. Проверить права владельца и идемпотентность.
3. Создать следующую версию с previous_version_id.
4. Вставить полный комплект snapshot rows.
5. Обновить latest_version_no и статус корня.
6. COMMIT. Предыдущие версии не меняются.

### T3. Пакетный расчёт
Каждый автомобиль — отдельная транзакция. Ошибка одной позиции не откатывает другие. Общий ответ показывает успехи и ошибки; ошибки коррелируются через correlation_id и пишутся в audit_events.

### T4. Публикация нормативной версии
Загрузить draft и rules, валидировать даты, источники, уникальные коды, обязательные ставки и контрольную сумму. В короткой транзакции перевести версию в опубликованный статус. После публикации запретить UPDATE/DELETE правил этой версии; исправление только новой версией.

### T5. Верификация модификации
Администратор сверяет поколение, рынок, двигатель, объём, мощности, топологию гибрида и привод. В одной транзакции создаёт/подтверждает modification, technical profile и source mappings; каждое действие фиксируется в audit_events. Неоднозначные mappings остаются requires_review.

### T6. Просмотр истории
Запрос всегда содержит owner_id из серверного auth context. Админский просмотр чужой истории — отдельная авторизованная ветка с обязательным audit event. Cursor pagination использует пару (created_at,id).

## 9. Предпусковые замечания к DDL

DDL — baseline, не миграция. Перед применением:
- подтвердить версию PostgreSQL и права на extensions;
- сверить все поля с реальными payload нормативного реестра;
- формализовать JSON Schema для conditions и snapshots;
- согласовать финансовое округление;
- добавить RLS policies, runtime/migration roles и grants;
- обеспечить immutable trigger для normative_versions/rules после публикации;
- проверить, что enum нормативных статусов полностью покрывает канонические статусы TKS;
- проверить DDL в чистой тестовой БД и прогнать rollback/restore tests.



## 10. Исправления по результатам аудита

### 10.1 Источник истины и снимок
Канонический источник для исторического воспроизведения — calculation_versions.input_snapshot + result_snapshot с версионированной JSON Schema. Дочерние таблицы — нормализованные представления для запросов и аудита. Сервис перед запечатыванием обязан сверить их с JSON; несовпадение отклоняет транзакцию. Хеш считается приложением от канонического JSON с фиксированными правилами сериализации.

### 10.2 Состояние версии
Версия создаётся в состоянии building. Дочерние строки разрешены только в этом состоянии. При завершении сервис проверяет полноту и согласованность снимка, устанавливает SHA-256 и выполняет единственный переход в sealed. После seal запрещены INSERT/UPDATE/DELETE/TRUNCATE дочерних строк и UPDATE/DELETE версии. Идентичность корня (владелец, страна ввоза, ключи) неизменяема.

### 10.3 История
Версия содержит denormalized immutable projection: brand_name, model_name, modification_name, vehicle_market_country_id, model_year, price_amount, price_currency_code, price_rub, tks_total_rub и full_estimated_total_rub. Это поисковая проекция, а не независимый источник расчётной истины.

### 10.4 Пересчёт и нормативы
Для повторного расчёта используются отдельные idempotency_key и request_fingerprint на уровне версии. Предыдущая версия связывается составным FK (previous_version_id, calculation_id); последовательность проверяется по version_no. Нормативная версия обязательна. Публикация нормативов отделена от статуса проверки: опубликованные версии и правила неизменяемы.

### 10.5 Валюта, цена, роли и мощность
- Валюты проверяются по currencies; rate_to_rub — нормализованный RUB за 1 единицу, source_rate_value и quoted_units сохраняют исходную котировку ЦБ.
- vehicle_condition — только new/used; price_origin — market_offer/user_entered.
- users.role_code ссылается на user_roles.
- Технический профиль содержит мощности электропривода и системы в PS и kW; electric_power_basis — ENUM; дублирующее drive_type удалено.
- Расходы не имеют переключателей включения в таможенную базу или Итог TKS.

### 10.6 Остаточные требования безопасности
DDL baseline не создаёт runtime roles и RLS policies, так как их безопасная конфигурация зависит от auth/session слоя. Это блокирующее требование до production. Табличные триггеры не заменяют GRANT/REVOKE: runtime роль должна быть не-владельцем таблиц и не иметь TRUNCATE, ALTER, DISABLE TRIGGER или обхода RLS.


### 10.7 Округление в физической модели
Для каждого начисления набор параметров округления хранится в calculation_payments.rounding_snapshot и дублируется в каноническом JSON snapshot: идентификатор и версия правила, режим, scale, этап, значение до и после округления, правовое основание и статус проверки. Пустой объект допускается только в незапечатанной сборке; перед seal приложение обязано проверить его полноту.
