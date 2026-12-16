-- TKS PostgreSQL baseline schema
-- Target: PostgreSQL 16+
-- This is a reviewed DDL baseline, not a production migration.
-- Apply only after environment/security/legal review.
BEGIN;

CREATE EXTENSION IF NOT EXISTS citext;

CREATE TYPE record_status AS ENUM ('verified','deprecated');
CREATE TYPE powertrain_type AS ENUM ('ICE','HEV','PHEV','BEV','EREV');
CREATE TYPE hybrid_topology AS ENUM ('none','parallel','series','power_split','unknown');
CREATE TYPE mapping_status AS ENUM ('verified','requires_review','rejected');
CREATE TYPE normative_version_status AS ENUM ('draft','verified','source_verified','pending','adopted_not_effective','recommended_clarification','not_applicable','superseded');
CREATE TYPE verification_status AS ENUM ('verified','source_verified','pending','draft','adopted_not_effective','recommended_clarification','not_applicable','superseded');
CREATE TYPE calculation_status AS ENUM ('completed','requires_review');
CREATE TYPE vehicle_condition AS ENUM ('new','used');
CREATE TYPE price_origin AS ENUM ('market_offer','user_entered');
CREATE TYPE electric_power_basis AS ENUM ('manufacturer_total_peak','maximum_motor_times_0_45','source_aggregate','unknown');
CREATE TYPE publication_state AS ENUM ('draft','published');
CREATE TYPE calculation_version_state AS ENUM ('building','sealed');
CREATE TYPE price_type AS ENUM ('dealer','msrp','listing','user_input','other');
CREATE TYPE catalog_import_status AS ENUM ('running','completed','partial','failed');
CREATE TYPE catalog_candidate_status AS ENUM ('pending','matched','imported','rejected');
CREATE TYPE catalog_price_status AS ENUM ('active','expired','withdrawn','rejected');
CREATE TYPE audit_severity AS ENUM ('info','warning','error','critical');

CREATE TABLE countries (
  id SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code VARCHAR(8) NOT NULL UNIQUE,
  iso2 CHAR(2),
  name VARCHAR(100) NOT NULL,
  is_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT countries_code_nonempty CHECK (length(trim(code)) > 0)
);

CREATE TABLE currencies (
  code CHAR(3) PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  cb_nominal_units INTEGER NOT NULL DEFAULT 1,
  CONSTRAINT currency_code_format CHECK (code ~ '^[A-Z]{3}$'),
  CONSTRAINT currency_nominal_positive CHECK (cb_nominal_units > 0),
  CONSTRAINT currency_code_nominal_uq UNIQUE(code,cb_nominal_units)
);
INSERT INTO currencies(code,name,cb_nominal_units) VALUES
 ('CNY','Chinese yuan',1),('EUR','Euro',1),('USD','US dollar',1),
 ('JPY','Japanese yen',100),('KRW','South Korean won',100),
 ('GBP','Pound sterling',1),('CHF','Swiss franc',1),('CAD','Canadian dollar',1),
 ('AUD','Australian dollar',1),('RUB','Russian ruble',1);

CREATE TABLE brands (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  normalized_name VARCHAR(180) NOT NULL,
  country_of_origin_id SMALLINT REFERENCES countries(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT brands_name_nonempty CHECK (length(trim(name)) > 0),
  CONSTRAINT brands_normalized_nonempty CHECK (length(trim(normalized_name)) > 0),
  CONSTRAINT brands_name_origin_uq UNIQUE NULLS NOT DISTINCT (normalized_name,country_of_origin_id)
);

CREATE TABLE vehicle_models (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  brand_id BIGINT NOT NULL REFERENCES brands(id) ON DELETE RESTRICT,
  name VARCHAR(180) NOT NULL,
  normalized_name VARCHAR(200) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT vehicle_models_name_nonempty CHECK (length(trim(name)) > 0),
  CONSTRAINT vehicle_models_brand_name_uq UNIQUE (brand_id,normalized_name)
);
CREATE INDEX vehicle_models_normalized_idx ON vehicle_models(normalized_name);

CREATE TABLE vehicle_generations (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  model_id BIGINT NOT NULL REFERENCES vehicle_models(id) ON DELETE RESTRICT,
  generation_code VARCHAR(100),
  body_code VARCHAR(100),
  market_country_id SMALLINT NOT NULL REFERENCES countries(id) ON DELETE RESTRICT,
  production_start_year SMALLINT,
  production_end_year SMALLINT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT generation_years_valid CHECK (
    production_start_year IS NULL OR production_start_year BETWEEN 1886 AND 2200
  ),
  CONSTRAINT generation_period_valid CHECK (
    production_end_year IS NULL OR production_start_year IS NULL OR production_end_year >= production_start_year
  ),
  CONSTRAINT generation_identity_uq UNIQUE NULLS NOT DISTINCT (model_id,market_country_id,generation_code,body_code)
);
CREATE INDEX vehicle_generations_model_market_idx ON vehicle_generations(model_id,market_country_id);

CREATE TABLE vehicle_modifications (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  generation_id BIGINT NOT NULL REFERENCES vehicle_generations(id) ON DELETE RESTRICT,
  canonical_name VARCHAR(240) NOT NULL,
  normalized_name VARCHAR(260) NOT NULL,
  model_year SMALLINT,
  powertrain powertrain_type NOT NULL,
  drivetrain VARCHAR(40),
  status record_status NOT NULL DEFAULT 'verified',
  verified_at TIMESTAMPTZ NOT NULL,
  verified_by BIGINT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT modification_year_valid CHECK (model_year IS NULL OR model_year BETWEEN 1886 AND 2200),
  CONSTRAINT modification_verified_actor CHECK (verified_by IS NOT NULL OR status = 'deprecated'),
  CONSTRAINT modification_identity_uq UNIQUE NULLS NOT DISTINCT (generation_id,normalized_name,model_year)
);
CREATE INDEX vehicle_modifications_lookup_idx ON vehicle_modifications(generation_id,model_year,status);
CREATE INDEX vehicle_modifications_powertrain_idx ON vehicle_modifications(powertrain);

CREATE TABLE vehicle_technical_profiles (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  modification_id BIGINT NOT NULL REFERENCES vehicle_modifications(id) ON DELETE RESTRICT,
  profile_version INTEGER NOT NULL,
  is_current BOOLEAN NOT NULL DEFAULT TRUE,
  ice_displacement_cc INTEGER,
  ice_power_kw NUMERIC(10,3),
  ice_power_ps NUMERIC(10,3),
  electric_peak_power_kw NUMERIC(10,3),
  electric_peak_power_ps NUMERIC(10,3),
  total_system_power_kw NUMERIC(10,3),
  total_system_power_ps NUMERIC(10,3),
  electric_power_basis electric_power_basis NOT NULL DEFAULT 'unknown',
  battery_capacity_kwh NUMERIC(10,3),
  hybrid_topology hybrid_topology NOT NULL DEFAULT 'unknown',
  technical_data_source VARCHAR(80) NOT NULL,
  source_url TEXT,
  source_observed_at TIMESTAMPTZ,
  verified_at TIMESTAMPTZ NOT NULL,
  verified_by BIGINT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT profile_version_positive CHECK (profile_version > 0),
  CONSTRAINT profile_displacement_nonnegative CHECK (ice_displacement_cc IS NULL OR ice_displacement_cc >= 0),
  CONSTRAINT profile_power_nonnegative CHECK (
    (ice_power_kw IS NULL OR ice_power_kw >= 0) AND
    (ice_power_ps IS NULL OR ice_power_ps >= 0) AND
    (electric_peak_power_kw IS NULL OR electric_peak_power_kw >= 0) AND
    (electric_peak_power_ps IS NULL OR electric_peak_power_ps >= 0) AND
    (total_system_power_kw IS NULL OR total_system_power_kw >= 0) AND
    (total_system_power_ps IS NULL OR total_system_power_ps >= 0) AND
    (battery_capacity_kwh IS NULL OR battery_capacity_kwh >= 0)
  ),
  CONSTRAINT profile_ice_power_units_consistent CHECK (ice_power_kw IS NULL OR ice_power_ps IS NULL OR abs(ice_power_kw - ice_power_ps * 0.73549875) <= greatest(1.0, ice_power_kw * 0.02)),
  CONSTRAINT profile_electric_power_units_consistent CHECK (electric_peak_power_kw IS NULL OR electric_peak_power_ps IS NULL OR abs(electric_peak_power_kw - electric_peak_power_ps * 0.73549875) <= greatest(1.0, electric_peak_power_kw * 0.02)),
  CONSTRAINT profile_system_power_units_consistent CHECK (total_system_power_kw IS NULL OR total_system_power_ps IS NULL OR abs(total_system_power_kw - total_system_power_ps * 0.73549875) <= greatest(1.0, total_system_power_kw * 0.02)),
  CONSTRAINT profile_mod_version_uq UNIQUE (modification_id,profile_version)
);
CREATE UNIQUE INDEX vehicle_technical_profiles_one_current_uq
  ON vehicle_technical_profiles(modification_id) WHERE is_current;
CREATE INDEX vehicle_technical_profiles_current_idx
  ON vehicle_technical_profiles(modification_id,is_current);

CREATE TABLE source_systems (
  id SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code VARCHAR(40) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  base_url TEXT,
  is_enabled BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE source_system_countries (
  source_system_id SMALLINT NOT NULL REFERENCES source_systems(id) ON DELETE RESTRICT,
  country_id SMALLINT NOT NULL REFERENCES countries(id) ON DELETE RESTRICT,
  is_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  PRIMARY KEY(source_system_id,country_id)
);

CREATE TABLE source_vehicle_mappings (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  modification_id BIGINT NOT NULL REFERENCES vehicle_modifications(id) ON DELETE RESTRICT,
  source_system_id SMALLINT NOT NULL REFERENCES source_systems(id) ON DELETE RESTRICT,
  source_vehicle_id VARCHAR(180) NOT NULL,
  source_version_name VARCHAR(240),
  source_market VARCHAR(80) NOT NULL,
  source_url TEXT NOT NULL,
  match_status mapping_status NOT NULL,
  match_method VARCHAR(60) NOT NULL,
  match_evidence JSONB NOT NULL DEFAULT '{}'::jsonb,
  verified_at TIMESTAMPTZ,
  verified_by BIGINT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT mapping_verified_evidence CHECK (
    match_status <> 'verified' OR (verified_at IS NOT NULL AND verified_by IS NOT NULL)
  ),
  CONSTRAINT source_external_identity_uq UNIQUE (source_system_id,source_vehicle_id,source_market)
);
CREATE INDEX source_mappings_modification_idx ON source_vehicle_mappings(modification_id);
CREATE INDEX source_mappings_status_idx ON source_vehicle_mappings(match_status,source_system_id);

-- Catalog ingestion is staged and auditable; candidates are not published as verified vehicles.
CREATE TABLE catalog_import_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_system_id SMALLINT REFERENCES source_systems(id) ON DELETE RESTRICT,
  run_type VARCHAR(40) NOT NULL,
  source_market VARCHAR(80),
  status catalog_import_status NOT NULL DEFAULT 'running',
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at TIMESTAMPTZ,
  records_seen INTEGER NOT NULL DEFAULT 0,
  records_created INTEGER NOT NULL DEFAULT 0,
  records_updated INTEGER NOT NULL DEFAULT 0,
  records_skipped INTEGER NOT NULL DEFAULT 0,
  records_needing_review INTEGER NOT NULL DEFAULT 0,
  error_summary TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  CONSTRAINT catalog_import_run_type_nonempty CHECK (length(trim(run_type)) > 0),
  CONSTRAINT catalog_import_run_counts_nonnegative CHECK (
    records_seen >= 0 AND records_created >= 0 AND records_updated >= 0
    AND records_skipped >= 0 AND records_needing_review >= 0
  ),
  CONSTRAINT catalog_import_run_finished_shape CHECK (
    (status = 'running' AND finished_at IS NULL) OR
    (status <> 'running' AND finished_at IS NOT NULL)
  )
);
CREATE INDEX catalog_import_runs_source_started_idx
  ON catalog_import_runs(source_system_id,started_at DESC);

CREATE TABLE catalog_import_candidates (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  import_run_id UUID NOT NULL REFERENCES catalog_import_runs(id) ON DELETE RESTRICT,
  source_system_id SMALLINT NOT NULL REFERENCES source_systems(id) ON DELETE RESTRICT,
  external_vehicle_id VARCHAR(180) NOT NULL,
  source_market VARCHAR(80) NOT NULL,
  source_url TEXT NOT NULL,
  source_version_name VARCHAR(240),
  raw_payload JSONB NOT NULL,
  normalized_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  match_confidence NUMERIC(5,4),
  candidate_status catalog_candidate_status NOT NULL DEFAULT 'pending',
  matched_modification_id BIGINT REFERENCES vehicle_modifications(id) ON DELETE RESTRICT,
  review_note TEXT,
  reviewed_at TIMESTAMPTZ,
  reviewed_by BIGINT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT catalog_candidate_confidence CHECK (
    match_confidence IS NULL OR match_confidence BETWEEN 0 AND 1
  ),
  CONSTRAINT catalog_candidate_review_shape CHECK (
    candidate_status NOT IN ('matched','imported','rejected')
    OR (reviewed_at IS NOT NULL AND reviewed_by IS NOT NULL)
  ),
  CONSTRAINT catalog_candidate_import_shape CHECK (
    candidate_status <> 'imported' OR matched_modification_id IS NOT NULL
  ),
  CONSTRAINT catalog_candidate_external_identity_uq
    UNIQUE(import_run_id,source_system_id,external_vehicle_id,source_market)
);
CREATE INDEX catalog_candidates_review_idx
  ON catalog_import_candidates(candidate_status,created_at);
CREATE INDEX catalog_candidates_modification_idx
  ON catalog_import_candidates(matched_modification_id)
  WHERE matched_modification_id IS NOT NULL;

-- Price observations are append-only history; dealer offers and MSRP remain distinct.
CREATE TABLE catalog_price_observations (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  modification_id BIGINT NOT NULL REFERENCES vehicle_modifications(id) ON DELETE RESTRICT,
  source_system_id SMALLINT REFERENCES source_systems(id) ON DELETE RESTRICT,
  price_type price_type NOT NULL,
  amount NUMERIC(20,4) NOT NULL,
  currency_code CHAR(3) NOT NULL REFERENCES currencies(code) ON DELETE RESTRICT,
  seller_name VARCHAR(240),
  seller_city VARCHAR(160),
  source_offer_id VARCHAR(180),
  source_url TEXT,
  observed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  valid_until TIMESTAMPTZ,
  status catalog_price_status NOT NULL DEFAULT 'active',
  is_manual_override BOOLEAN NOT NULL DEFAULT FALSE,
  is_locked BOOLEAN NOT NULL DEFAULT FALSE,
  source_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  source_payload_sha256 CHAR(64),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT catalog_price_amount_positive CHECK (amount > 0),
  CONSTRAINT catalog_price_validity CHECK (valid_until IS NULL OR valid_until >= observed_at),
  CONSTRAINT catalog_price_manual_shape CHECK (
    (price_type = 'user_input' AND is_manual_override AND source_system_id IS NULL)
    OR
    (price_type <> 'user_input' AND NOT is_manual_override AND source_system_id IS NOT NULL AND source_url IS NOT NULL)
  ),
  CONSTRAINT catalog_price_lock_shape CHECK (NOT is_locked OR is_manual_override),
  CONSTRAINT catalog_price_hash_shape CHECK (
    source_payload_sha256 IS NULL OR source_payload_sha256 ~ '^[0-9a-f]{64}
CREATE TABLE normative_versions (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  version_code VARCHAR(100) NOT NULL UNIQUE,
  valid_from DATE NOT NULL,
  valid_to DATE,
  control_date DATE NOT NULL,
  source_registry_path TEXT NOT NULL,
  status normative_version_status NOT NULL DEFAULT 'draft',
  publication_state publication_state NOT NULL DEFAULT 'draft',
  content_sha256 CHAR(64),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT normative_period_valid CHECK (valid_to IS NULL OR valid_to >= valid_from),
  CONSTRAINT normative_published_hash CHECK (publication_state <> 'published' OR (content_sha256 ~ '^[0-9a-f]{64}$' AND published_at IS NOT NULL))
);
CREATE INDEX normative_versions_effective_idx ON normative_versions(valid_from,valid_to,status);

CREATE TABLE normative_rules (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  normative_version_id BIGINT NOT NULL REFERENCES normative_versions(id) ON DELETE RESTRICT,
  rule_code VARCHAR(120) NOT NULL,
  vehicle_category VARCHAR(16) NOT NULL,
  powertrain powertrain_type,
  conditions JSONB NOT NULL,
  value_type VARCHAR(40) NOT NULL,
  numeric_value NUMERIC(20,8),
  text_value TEXT,
  unit VARCHAR(40) NOT NULL,
  legal_source TEXT NOT NULL,
  legal_reference TEXT NOT NULL,
  verification verification_status NOT NULL,
  valid_from DATE NOT NULL,
  valid_to DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT rule_period_valid CHECK (valid_to IS NULL OR valid_to >= valid_from),
  CONSTRAINT rule_value_shape CHECK (
    (numeric_value IS NOT NULL)::int + (text_value IS NOT NULL)::int = 1
  ),
  CONSTRAINT normative_rule_code_uq UNIQUE (normative_version_id,rule_code)
);
CREATE INDEX normative_rules_lookup_idx ON normative_rules(normative_version_id,vehicle_category,powertrain,verification);
CREATE INDEX normative_rules_conditions_gin_idx ON normative_rules USING GIN(conditions);

CREATE TABLE vehicle_tks_classifications (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  modification_id BIGINT NOT NULL REFERENCES vehicle_modifications(id) ON DELETE RESTRICT,
  normative_version_id BIGINT NOT NULL REFERENCES normative_versions(id) ON DELETE RESTRICT,
  classification_code VARCHAR(80) NOT NULL,
  classification_payload JSONB NOT NULL,
  status verification_status NOT NULL,
  evaluated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  algorithm_version VARCHAR(40) NOT NULL,
  CONSTRAINT classification_identity_uq UNIQUE(modification_id,normative_version_id,algorithm_version)
);
CREATE INDEX vehicle_classification_lookup_idx
  ON vehicle_tks_classifications(modification_id,normative_version_id);

CREATE TABLE user_roles (
  role_code VARCHAR(30) PRIMARY KEY,
  role_name VARCHAR(80) NOT NULL
);
INSERT INTO user_roles(role_code,role_name) VALUES
 ('user','Пользователь'),('admin','Администратор'),('superadmin','Суперадминистратор');

CREATE TABLE users (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email CITEXT NOT NULL UNIQUE,
  password_hash TEXT,
  auth_provider VARCHAR(40) NOT NULL DEFAULT 'local',
  role_code VARCHAR(30) NOT NULL DEFAULT 'user' REFERENCES user_roles(role_code) ON DELETE RESTRICT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT users_auth_method_valid CHECK (
    (auth_provider = 'local' AND password_hash IS NOT NULL) OR
    (auth_provider <> 'local' AND password_hash IS NULL)
  )
);

ALTER TABLE vehicle_modifications
  ADD CONSTRAINT vehicle_modifications_verified_by_fk
  FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE RESTRICT;
ALTER TABLE vehicle_technical_profiles
  ADD CONSTRAINT technical_profiles_verified_by_fk
  FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE RESTRICT;
ALTER TABLE source_vehicle_mappings
  ADD CONSTRAINT source_mappings_verified_by_fk
  FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE RESTRICT;
ALTER TABLE catalog_import_candidates
  ADD CONSTRAINT catalog_candidates_reviewed_by_fk
  FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE RESTRICT;

CREATE TABLE calculations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  country_id SMALLINT NOT NULL REFERENCES countries(id) ON DELETE RESTRICT,
  status calculation_status NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  latest_version_no INTEGER NOT NULL DEFAULT 1,
  idempotency_key VARCHAR(160) NOT NULL,
  request_fingerprint CHAR(64) NOT NULL,
  CONSTRAINT calculation_latest_version_positive CHECK (latest_version_no > 0),
  CONSTRAINT calculations_fingerprint_valid CHECK (request_fingerprint ~ '^[0-9a-f]{64}$'),
  CONSTRAINT calculations_idempotency_uq UNIQUE(user_id,idempotency_key)
);
CREATE INDEX calculations_user_created_idx ON calculations(user_id,created_at DESC,id DESC);
CREATE INDEX calculations_country_created_idx ON calculations(country_id,created_at DESC);
CREATE INDEX calculations_status_created_idx ON calculations(status,created_at DESC);

CREATE TABLE calculation_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  calculation_id UUID NOT NULL REFERENCES calculations(id) ON DELETE RESTRICT,
  version_no INTEGER NOT NULL,
  previous_version_id UUID,
  algorithm_version VARCHAR(40) NOT NULL,
  normative_version_id BIGINT NOT NULL REFERENCES normative_versions(id) ON DELETE RESTRICT,
  snapshot_schema_version SMALLINT NOT NULL DEFAULT 1,
  state calculation_version_state NOT NULL DEFAULT 'building',
  status calculation_status NOT NULL DEFAULT 'requires_review',
  idempotency_key VARCHAR(160) NOT NULL,
  request_fingerprint CHAR(64) NOT NULL,
  brand_name VARCHAR(160) NOT NULL,
  model_name VARCHAR(180) NOT NULL,
  modification_name VARCHAR(240) NOT NULL,
  vehicle_market_country_id SMALLINT NOT NULL REFERENCES countries(id) ON DELETE RESTRICT,
  model_year SMALLINT NOT NULL,
  price_amount NUMERIC(20,4) NOT NULL,
  price_currency_code CHAR(3) NOT NULL REFERENCES currencies(code) ON DELETE RESTRICT,
  price_rub NUMERIC(20,2) NOT NULL,
  tks_total_rub NUMERIC(20,2) NOT NULL,
  full_estimated_total_rub NUMERIC(20,2) NOT NULL,
  snapshot JSONB NOT NULL,
  snapshot_sha256 CHAR(64),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  sealed_at TIMESTAMPTZ,
  created_by BIGINT REFERENCES users(id) ON DELETE RESTRICT,
  CONSTRAINT calculation_version_positive CHECK (version_no > 0),
  CONSTRAINT calculation_version_hash CHECK (
    (state = 'building' AND snapshot_sha256 IS NULL AND sealed_at IS NULL) OR
    (state = 'sealed' AND snapshot_sha256 ~ '^[0-9a-f]{64}$' AND sealed_at IS NOT NULL)
  ),
  CONSTRAINT calculation_version_fingerprint CHECK (request_fingerprint ~ '^[0-9a-f]{64}$'),
  CONSTRAINT calculation_version_year CHECK (model_year BETWEEN 1886 AND 2200),
  CONSTRAINT calculation_version_amounts CHECK (price_amount > 0 AND price_rub > 0 AND tks_total_rub >= price_rub AND full_estimated_total_rub >= tks_total_rub),
  CONSTRAINT calculation_version_number_uq UNIQUE(calculation_id,version_no),
  CONSTRAINT calculation_version_id_owner_uq UNIQUE(id,calculation_id),
  CONSTRAINT calculation_version_idempotency_uq UNIQUE(calculation_id,idempotency_key),
  CONSTRAINT calculation_version_previous_fk FOREIGN KEY(previous_version_id,calculation_id)
    REFERENCES calculation_versions(id,calculation_id) ON DELETE RESTRICT,
  CONSTRAINT calculation_version_prev_shape CHECK (
    (version_no = 1 AND previous_version_id IS NULL) OR
    (version_no > 1 AND previous_version_id IS NOT NULL)
  )
);
CREATE INDEX calculation_versions_latest_idx ON calculation_versions(calculation_id,version_no DESC);
CREATE INDEX calculation_versions_history_brand_idx ON calculation_versions(lower(brand_name),created_at DESC);
CREATE INDEX calculation_versions_history_model_idx ON calculation_versions(lower(model_name),created_at DESC);
CREATE INDEX calculation_versions_history_market_idx ON calculation_versions(vehicle_market_country_id,created_at DESC);
CREATE INDEX calculation_versions_history_status_idx ON calculation_versions(status,created_at DESC);

CREATE TABLE calculation_sources (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  calculation_version_id UUID NOT NULL REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  source_code VARCHAR(40) NOT NULL,
  source_url TEXT,
  source_record_id VARCHAR(180),
  vehicle_modification_snapshot JSONB NOT NULL,
  price_amount NUMERIC(20,4) NOT NULL,
  currency_code CHAR(3) NOT NULL REFERENCES currencies(code) ON DELETE RESTRICT,
  vehicle_condition vehicle_condition NOT NULL,
  price_origin price_origin NOT NULL,
  price_type price_type NOT NULL,
  seller_name VARCHAR(240),
  region VARCHAR(160),
  observed_at TIMESTAMPTZ,
  verified_at TIMESTAMPTZ NOT NULL,
  verification_method VARCHAR(80) NOT NULL,
  verification verification_status NOT NULL DEFAULT 'pending',
  source_data_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  CONSTRAINT calculation_source_price_positive CHECK (price_amount > 0)
);
CREATE INDEX calculation_sources_version_idx ON calculation_sources(calculation_version_id);

CREATE TABLE calculation_payments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  calculation_version_id UUID NOT NULL REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  payment_code VARCHAR(80) NOT NULL,
  amount NUMERIC(20,2) NOT NULL,
  currency_code CHAR(3) NOT NULL DEFAULT 'RUB' REFERENCES currencies(code) ON DELETE RESTRICT,
  calculation_base NUMERIC(20,4),
  rate_snapshot JSONB NOT NULL,
  legal_basis_snapshot JSONB NOT NULL,
  rounding_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  verification verification_status NOT NULL,
  details_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  CONSTRAINT payment_amount_nonnegative CHECK (amount >= 0)
);
CREATE INDEX calculation_payments_version_idx ON calculation_payments(calculation_version_id);

CREATE TABLE exchange_rate_snapshots (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  calculation_version_id UUID NOT NULL REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  currency_code CHAR(3) NOT NULL,
  source_rate_value NUMERIC(20,10) NOT NULL,
  quoted_units INTEGER NOT NULL,
  rate_to_rub NUMERIC(20,10) NOT NULL,
  rate_date DATE NOT NULL,
  retrieved_at TIMESTAMPTZ NOT NULL,
  source_url TEXT NOT NULL,
  source_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  CONSTRAINT exchange_rate_positive CHECK (rate_to_rub > 0 AND source_rate_value > 0),
  CONSTRAINT exchange_rate_units_positive CHECK (quoted_units > 0),
  CONSTRAINT exchange_rate_nominal_fk FOREIGN KEY(currency_code,quoted_units) REFERENCES currencies(code,cb_nominal_units) ON DELETE RESTRICT,
  CONSTRAINT exchange_rate_normalized_value CHECK (rate_to_rub = round(source_rate_value / quoted_units,10)),
  CONSTRAINT exchange_rate_currency_uq UNIQUE(calculation_version_id,currency_code)
);
CREATE INDEX exchange_rates_version_idx ON exchange_rate_snapshots(calculation_version_id);

CREATE TABLE calculation_expenses (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  calculation_version_id UUID NOT NULL REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  expense_code VARCHAR(80) NOT NULL,
  amount NUMERIC(20,2) NOT NULL,
  currency_code CHAR(3) NOT NULL REFERENCES currencies(code) ON DELETE RESTRICT,
  amount_rub NUMERIC(20,2) NOT NULL,
  assumption_note TEXT,
  CONSTRAINT expense_amount_nonnegative CHECK (amount >= 0 AND amount_rub >= 0)
);
CREATE INDEX calculation_expenses_version_idx ON calculation_expenses(calculation_version_id);

CREATE TABLE audit_events (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_user_id BIGINT REFERENCES users(id) ON DELETE RESTRICT,
  event_type VARCHAR(100) NOT NULL,
  entity_type VARCHAR(80),
  entity_id VARCHAR(180),
  correlation_id UUID,
  severity audit_severity NOT NULL DEFAULT 'info',
  error_code VARCHAR(100),
  message_safe TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX audit_events_created_idx ON audit_events(created_at DESC);
CREATE INDEX audit_events_entity_idx ON audit_events(entity_type,entity_id,created_at DESC);
CREATE INDEX audit_events_actor_idx ON audit_events(actor_user_id,created_at DESC);
CREATE INDEX audit_events_severity_idx ON audit_events(severity,created_at DESC);
CREATE INDEX audit_events_correlation_idx ON audit_events(correlation_id,created_at DESC) WHERE correlation_id IS NOT NULL;

-- Case-insensitive email uniqueness uses CITEXT, installed before users.

-- Runtime role grants are environment-specific and intentionally not created here.
-- RLS policies must be added together with the actual auth/session implementation.
-- Controlled immutable lifecycle for calculation snapshots.
CREATE OR REPLACE FUNCTION guard_calculation_root_identity() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    RAISE EXCEPTION 'calculation root cannot be deleted' USING ERRCODE='55000';
  END IF;
  IF NEW.id IS DISTINCT FROM OLD.id
     OR NEW.user_id IS DISTINCT FROM OLD.user_id
     OR NEW.country_id IS DISTINCT FROM OLD.country_id
     OR NEW.idempotency_key IS DISTINCT FROM OLD.idempotency_key
     OR NEW.request_fingerprint IS DISTINCT FROM OLD.request_fingerprint
     OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'calculation identity and owner are immutable' USING ERRCODE='55000';
  END IF;
  IF NEW.latest_version_no IS DISTINCT FROM OLD.latest_version_no
     OR NEW.status IS DISTINCT FROM OLD.status THEN
    IF NOT EXISTS (
      SELECT 1 FROM calculation_versions v
       WHERE v.calculation_id = NEW.id
         AND v.version_no = NEW.latest_version_no
         AND v.state = 'sealed'
         AND v.status = NEW.status
    ) THEN
      RAISE EXCEPTION 'calculation root status/latest version must match a sealed version' USING ERRCODE='23514';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER calculations_identity_immutable
  BEFORE UPDATE OR DELETE ON calculations FOR EACH ROW
  EXECUTE FUNCTION guard_calculation_root_identity();

CREATE OR REPLACE FUNCTION guard_calculation_version_lifecycle() RETURNS trigger
LANGUAGE plpgsql AS $$
DECLARE has_unverified BOOLEAN; prev_no INTEGER; norm_status normative_version_status; norm_publication publication_state;
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.state <> 'building' THEN RAISE EXCEPTION 'calculation version must be created in building state' USING ERRCODE='23514'; END IF;
    IF NEW.version_no = 1 AND NEW.previous_version_id IS NOT NULL THEN
      RAISE EXCEPTION 'first version cannot have a predecessor' USING ERRCODE='23514';
    ELSIF NEW.version_no > 1 THEN
      SELECT version_no INTO prev_no FROM calculation_versions WHERE id=NEW.previous_version_id AND calculation_id=NEW.calculation_id AND state='sealed';
      IF prev_no IS DISTINCT FROM NEW.version_no - 1 THEN RAISE EXCEPTION 'previous_version_id must reference immediately preceding sealed version of same calculation' USING ERRCODE='23514'; END IF;
    END IF;
    RETURN NEW;
  END IF;
  IF TG_OP = 'DELETE' THEN RAISE EXCEPTION 'calculation versions cannot be deleted' USING ERRCODE='55000'; END IF;
  IF OLD.state = 'sealed' THEN RAISE EXCEPTION 'sealed calculation version is immutable' USING ERRCODE='55000'; END IF;
  IF NEW.state <> 'sealed' OR (to_jsonb(NEW) - ARRAY['state','snapshot_sha256','sealed_at']) IS DISTINCT FROM (to_jsonb(OLD) - ARRAY['state','snapshot_sha256','sealed_at']) THEN
    RAISE EXCEPTION 'only building -> sealed transition is allowed' USING ERRCODE='55000';
  END IF;
  IF NEW.snapshot_sha256 IS NULL OR NEW.snapshot_sha256 !~ '^[0-9a-f]{64}$' OR NEW.sealed_at IS NULL THEN
    RAISE EXCEPTION 'sealed version requires canonical SHA-256 and sealed_at' USING ERRCODE='23514';
  END IF;
  SELECT status,publication_state INTO norm_status,norm_publication FROM normative_versions WHERE id=NEW.normative_version_id;
  IF norm_publication IS DISTINCT FROM 'published' THEN RAISE EXCEPTION 'calculation requires a published normative version' USING ERRCODE='23514'; END IF;
  IF NOT EXISTS (SELECT 1 FROM calculation_sources WHERE calculation_version_id=NEW.id) THEN RAISE EXCEPTION 'calculation version requires a price/source snapshot' USING ERRCODE='23514'; END IF;
  IF NOT EXISTS (SELECT 1 FROM calculation_payments WHERE calculation_version_id=NEW.id) THEN RAISE EXCEPTION 'calculation version requires payment rows' USING ERRCODE='23514'; END IF;
  IF NEW.price_currency_code <> 'RUB' AND NOT EXISTS (SELECT 1 FROM exchange_rate_snapshots WHERE calculation_version_id=NEW.id AND currency_code=NEW.price_currency_code) THEN
    RAISE EXCEPTION 'calculation version requires the price currency FX snapshot' USING ERRCODE='23514';
  END IF;
  SELECT EXISTS (
    SELECT 1 FROM calculation_payments p WHERE p.calculation_version_id=NEW.id AND p.verification <> 'verified'
    UNION ALL SELECT 1 FROM calculation_sources src WHERE src.calculation_version_id=NEW.id AND src.verification <> 'verified'
    UNION ALL SELECT 1 WHERE norm_status <> 'verified'
  ) INTO has_unverified;
  IF has_unverified AND NEW.status='completed' THEN RAISE EXCEPTION 'completed version cannot contain unverified source/payment/normative records; use requires_review' USING ERRCODE='23514'; END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER calculation_versions_lifecycle
  BEFORE INSERT OR UPDATE OR DELETE ON calculation_versions FOR EACH ROW
  EXECUTE FUNCTION guard_calculation_version_lifecycle();

CREATE OR REPLACE FUNCTION guard_snapshot_child_write() RETURNS trigger
LANGUAGE plpgsql AS $$
DECLARE parent_state calculation_version_state;
BEGIN
  IF TG_OP <> 'INSERT' THEN
    RAISE EXCEPTION 'calculation snapshot child rows are append-only' USING ERRCODE='55000';
  END IF;
  SELECT state INTO parent_state FROM calculation_versions WHERE id = NEW.calculation_version_id FOR UPDATE;
  IF parent_state IS DISTINCT FROM 'building' THEN
    RAISE EXCEPTION 'snapshot children can only be inserted while version is building' USING ERRCODE='55000';
  END IF;
  RETURN NEW;
END;
$$;
CREATE OR REPLACE FUNCTION reject_snapshot_truncate() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'TRUNCATE is forbidden for immutable history tables' USING ERRCODE='55000';
END;
$$;

CREATE TRIGGER calculations_no_truncate BEFORE TRUNCATE ON calculations FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();

CREATE TRIGGER calculation_sources_write_guard
  BEFORE INSERT OR UPDATE OR DELETE ON calculation_sources FOR EACH ROW EXECUTE FUNCTION guard_snapshot_child_write();
CREATE TRIGGER calculation_payments_write_guard
  BEFORE INSERT OR UPDATE OR DELETE ON calculation_payments FOR EACH ROW EXECUTE FUNCTION guard_snapshot_child_write();
CREATE TRIGGER exchange_rates_write_guard
  BEFORE INSERT OR UPDATE OR DELETE ON exchange_rate_snapshots FOR EACH ROW EXECUTE FUNCTION guard_snapshot_child_write();
CREATE TRIGGER calculation_expenses_write_guard
  BEFORE INSERT OR UPDATE OR DELETE ON calculation_expenses FOR EACH ROW EXECUTE FUNCTION guard_snapshot_child_write();

CREATE TRIGGER calculation_sources_no_truncate BEFORE TRUNCATE ON calculation_sources FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();
CREATE TRIGGER calculation_payments_no_truncate BEFORE TRUNCATE ON calculation_payments FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();
CREATE TRIGGER exchange_rates_no_truncate BEFORE TRUNCATE ON exchange_rate_snapshots FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();
CREATE TRIGGER calculation_expenses_no_truncate BEFORE TRUNCATE ON calculation_expenses FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();
CREATE TRIGGER calculation_versions_no_truncate BEFORE TRUNCATE ON calculation_versions FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();

-- Published normative versions and their rules are immutable.
CREATE OR REPLACE FUNCTION guard_normative_version_write() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.publication_state <> 'draft' THEN
      RAISE EXCEPTION 'normative version must be created as draft' USING ERRCODE='23514';
    END IF;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD.publication_state = 'published' THEN
      RAISE EXCEPTION 'published normative version is immutable' USING ERRCODE='55000';
    END IF;
    RETURN OLD;
  END IF;
  IF OLD.publication_state = 'published' THEN
    RAISE EXCEPTION 'published normative version is immutable; create a new version' USING ERRCODE='55000';
  END IF;
  IF NEW.publication_state = 'published'
     AND (NEW.content_sha256 IS NULL OR NEW.content_sha256 !~ '^[0-9a-f]{64}$' OR NEW.published_at IS NULL) THEN
    RAISE EXCEPTION 'publishing requires content hash and timestamp' USING ERRCODE='23514';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER normative_versions_write_guard
  BEFORE INSERT OR UPDATE OR DELETE ON normative_versions FOR EACH ROW EXECUTE FUNCTION guard_normative_version_write();
CREATE TRIGGER normative_versions_no_truncate BEFORE TRUNCATE ON normative_versions FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();

CREATE OR REPLACE FUNCTION guard_normative_rule_write() RETURNS trigger
LANGUAGE plpgsql AS $$
DECLARE v_state publication_state; v_id BIGINT;
BEGIN
  v_id := CASE WHEN TG_OP = 'DELETE' THEN OLD.normative_version_id ELSE NEW.normative_version_id END;
  SELECT publication_state INTO v_state FROM normative_versions WHERE id = v_id FOR UPDATE;
  IF v_state IS DISTINCT FROM 'draft' THEN
    RAISE EXCEPTION 'normative rules can only be changed in draft versions' USING ERRCODE='55000';
  END IF;
  IF TG_OP = 'UPDATE' AND OLD.normative_version_id IS DISTINCT FROM NEW.normative_version_id THEN
    SELECT publication_state INTO v_state FROM normative_versions WHERE id = OLD.normative_version_id FOR UPDATE;
    IF v_state IS DISTINCT FROM 'draft' THEN
      RAISE EXCEPTION 'rules cannot be moved out of a published normative version' USING ERRCODE='55000';
    END IF;
  END IF;
  IF TG_OP = 'DELETE' THEN RETURN OLD; ELSE RETURN NEW; END IF;
END;
$$;
CREATE TRIGGER normative_rules_write_guard
  BEFORE INSERT OR UPDATE OR DELETE ON normative_rules FOR EACH ROW EXECUTE FUNCTION guard_normative_rule_write();
CREATE TRIGGER normative_rules_no_truncate BEFORE TRUNCATE ON normative_rules FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();

-- Audit log is append-only, including protection against TRUNCATE.
CREATE OR REPLACE FUNCTION reject_audit_mutation() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'audit_events is append-only' USING ERRCODE='55000';
END;
$$;
CREATE TRIGGER audit_events_no_update_delete
  BEFORE UPDATE OR DELETE ON audit_events FOR EACH ROW EXECUTE FUNCTION reject_audit_mutation();
CREATE TRIGGER audit_events_no_truncate
  BEFORE TRUNCATE ON audit_events FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();

COMMIT;

  )
);
CREATE INDEX catalog_prices_mod_type_recent_idx
  ON catalog_price_observations(modification_id,price_type,observed_at DESC);
CREATE INDEX catalog_prices_active_lookup_idx
  ON catalog_price_observations(modification_id,price_type,observed_at DESC)
  WHERE status = 'active';
CREATE UNIQUE INDEX catalog_prices_source_offer_observation_uq
  ON catalog_price_observations(source_system_id,source_offer_id,observed_at)
  WHERE source_system_id IS NOT NULL AND source_offer_id IS NOT NULL;
CREATE INDEX catalog_prices_manual_lock_idx
  ON catalog_price_observations(modification_id,price_type)
  WHERE is_locked = TRUE;

CREATE TABLE normative_versions (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  version_code VARCHAR(100) NOT NULL UNIQUE,
  valid_from DATE NOT NULL,
  valid_to DATE,
  control_date DATE NOT NULL,
  source_registry_path TEXT NOT NULL,
  status normative_version_status NOT NULL DEFAULT 'draft',
  publication_state publication_state NOT NULL DEFAULT 'draft',
  content_sha256 CHAR(64),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT normative_period_valid CHECK (valid_to IS NULL OR valid_to >= valid_from),
  CONSTRAINT normative_published_hash CHECK (publication_state <> 'published' OR (content_sha256 ~ '^[0-9a-f]{64}$' AND published_at IS NOT NULL))
);
CREATE INDEX normative_versions_effective_idx ON normative_versions(valid_from,valid_to,status);

CREATE TABLE normative_rules (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  normative_version_id BIGINT NOT NULL REFERENCES normative_versions(id) ON DELETE RESTRICT,
  rule_code VARCHAR(120) NOT NULL,
  vehicle_category VARCHAR(16) NOT NULL,
  powertrain powertrain_type,
  conditions JSONB NOT NULL,
  value_type VARCHAR(40) NOT NULL,
  numeric_value NUMERIC(20,8),
  text_value TEXT,
  unit VARCHAR(40) NOT NULL,
  legal_source TEXT NOT NULL,
  legal_reference TEXT NOT NULL,
  verification verification_status NOT NULL,
  valid_from DATE NOT NULL,
  valid_to DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT rule_period_valid CHECK (valid_to IS NULL OR valid_to >= valid_from),
  CONSTRAINT rule_value_shape CHECK (
    (numeric_value IS NOT NULL)::int + (text_value IS NOT NULL)::int = 1
  ),
  CONSTRAINT normative_rule_code_uq UNIQUE (normative_version_id,rule_code)
);
CREATE INDEX normative_rules_lookup_idx ON normative_rules(normative_version_id,vehicle_category,powertrain,verification);
CREATE INDEX normative_rules_conditions_gin_idx ON normative_rules USING GIN(conditions);

CREATE TABLE vehicle_tks_classifications (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  modification_id BIGINT NOT NULL REFERENCES vehicle_modifications(id) ON DELETE RESTRICT,
  normative_version_id BIGINT NOT NULL REFERENCES normative_versions(id) ON DELETE RESTRICT,
  classification_code VARCHAR(80) NOT NULL,
  classification_payload JSONB NOT NULL,
  status verification_status NOT NULL,
  evaluated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  algorithm_version VARCHAR(40) NOT NULL,
  CONSTRAINT classification_identity_uq UNIQUE(modification_id,normative_version_id,algorithm_version)
);
CREATE INDEX vehicle_classification_lookup_idx
  ON vehicle_tks_classifications(modification_id,normative_version_id);

CREATE TABLE user_roles (
  role_code VARCHAR(30) PRIMARY KEY,
  role_name VARCHAR(80) NOT NULL
);
INSERT INTO user_roles(role_code,role_name) VALUES
 ('user','Пользователь'),('admin','Администратор'),('superadmin','Суперадминистратор');

CREATE TABLE users (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email CITEXT NOT NULL UNIQUE,
  password_hash TEXT,
  auth_provider VARCHAR(40) NOT NULL DEFAULT 'local',
  role_code VARCHAR(30) NOT NULL DEFAULT 'user' REFERENCES user_roles(role_code) ON DELETE RESTRICT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT users_auth_method_valid CHECK (
    (auth_provider = 'local' AND password_hash IS NOT NULL) OR
    (auth_provider <> 'local' AND password_hash IS NULL)
  )
);

ALTER TABLE vehicle_modifications
  ADD CONSTRAINT vehicle_modifications_verified_by_fk
  FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE RESTRICT;
ALTER TABLE vehicle_technical_profiles
  ADD CONSTRAINT technical_profiles_verified_by_fk
  FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE RESTRICT;
ALTER TABLE source_vehicle_mappings
  ADD CONSTRAINT source_mappings_verified_by_fk
  FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE RESTRICT;

CREATE TABLE calculations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  country_id SMALLINT NOT NULL REFERENCES countries(id) ON DELETE RESTRICT,
  status calculation_status NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  latest_version_no INTEGER NOT NULL DEFAULT 1,
  idempotency_key VARCHAR(160) NOT NULL,
  request_fingerprint CHAR(64) NOT NULL,
  CONSTRAINT calculation_latest_version_positive CHECK (latest_version_no > 0),
  CONSTRAINT calculations_fingerprint_valid CHECK (request_fingerprint ~ '^[0-9a-f]{64}$'),
  CONSTRAINT calculations_idempotency_uq UNIQUE(user_id,idempotency_key)
);
CREATE INDEX calculations_user_created_idx ON calculations(user_id,created_at DESC,id DESC);
CREATE INDEX calculations_country_created_idx ON calculations(country_id,created_at DESC);
CREATE INDEX calculations_status_created_idx ON calculations(status,created_at DESC);

CREATE TABLE calculation_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  calculation_id UUID NOT NULL REFERENCES calculations(id) ON DELETE RESTRICT,
  version_no INTEGER NOT NULL,
  previous_version_id UUID,
  algorithm_version VARCHAR(40) NOT NULL,
  normative_version_id BIGINT NOT NULL REFERENCES normative_versions(id) ON DELETE RESTRICT,
  snapshot_schema_version SMALLINT NOT NULL DEFAULT 1,
  state calculation_version_state NOT NULL DEFAULT 'building',
  status calculation_status NOT NULL DEFAULT 'requires_review',
  idempotency_key VARCHAR(160) NOT NULL,
  request_fingerprint CHAR(64) NOT NULL,
  brand_name VARCHAR(160) NOT NULL,
  model_name VARCHAR(180) NOT NULL,
  modification_name VARCHAR(240) NOT NULL,
  vehicle_market_country_id SMALLINT NOT NULL REFERENCES countries(id) ON DELETE RESTRICT,
  model_year SMALLINT NOT NULL,
  price_amount NUMERIC(20,4) NOT NULL,
  price_currency_code CHAR(3) NOT NULL REFERENCES currencies(code) ON DELETE RESTRICT,
  price_rub NUMERIC(20,2) NOT NULL,
  tks_total_rub NUMERIC(20,2) NOT NULL,
  full_estimated_total_rub NUMERIC(20,2) NOT NULL,
  snapshot JSONB NOT NULL,
  snapshot_sha256 CHAR(64),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  sealed_at TIMESTAMPTZ,
  created_by BIGINT REFERENCES users(id) ON DELETE RESTRICT,
  CONSTRAINT calculation_version_positive CHECK (version_no > 0),
  CONSTRAINT calculation_version_hash CHECK (
    (state = 'building' AND snapshot_sha256 IS NULL AND sealed_at IS NULL) OR
    (state = 'sealed' AND snapshot_sha256 ~ '^[0-9a-f]{64}$' AND sealed_at IS NOT NULL)
  ),
  CONSTRAINT calculation_version_fingerprint CHECK (request_fingerprint ~ '^[0-9a-f]{64}$'),
  CONSTRAINT calculation_version_year CHECK (model_year BETWEEN 1886 AND 2200),
  CONSTRAINT calculation_version_amounts CHECK (price_amount > 0 AND price_rub > 0 AND tks_total_rub >= price_rub AND full_estimated_total_rub >= tks_total_rub),
  CONSTRAINT calculation_version_number_uq UNIQUE(calculation_id,version_no),
  CONSTRAINT calculation_version_id_owner_uq UNIQUE(id,calculation_id),
  CONSTRAINT calculation_version_idempotency_uq UNIQUE(calculation_id,idempotency_key),
  CONSTRAINT calculation_version_previous_fk FOREIGN KEY(previous_version_id,calculation_id)
    REFERENCES calculation_versions(id,calculation_id) ON DELETE RESTRICT,
  CONSTRAINT calculation_version_prev_shape CHECK (
    (version_no = 1 AND previous_version_id IS NULL) OR
    (version_no > 1 AND previous_version_id IS NOT NULL)
  )
);
CREATE INDEX calculation_versions_latest_idx ON calculation_versions(calculation_id,version_no DESC);
CREATE INDEX calculation_versions_history_brand_idx ON calculation_versions(lower(brand_name),created_at DESC);
CREATE INDEX calculation_versions_history_model_idx ON calculation_versions(lower(model_name),created_at DESC);
CREATE INDEX calculation_versions_history_market_idx ON calculation_versions(vehicle_market_country_id,created_at DESC);
CREATE INDEX calculation_versions_history_status_idx ON calculation_versions(status,created_at DESC);

CREATE TABLE calculation_sources (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  calculation_version_id UUID NOT NULL REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  source_code VARCHAR(40) NOT NULL,
  source_url TEXT,
  source_record_id VARCHAR(180),
  vehicle_modification_snapshot JSONB NOT NULL,
  price_amount NUMERIC(20,4) NOT NULL,
  currency_code CHAR(3) NOT NULL REFERENCES currencies(code) ON DELETE RESTRICT,
  vehicle_condition vehicle_condition NOT NULL,
  price_origin price_origin NOT NULL,
  price_type price_type NOT NULL,
  seller_name VARCHAR(240),
  region VARCHAR(160),
  observed_at TIMESTAMPTZ,
  verified_at TIMESTAMPTZ NOT NULL,
  verification_method VARCHAR(80) NOT NULL,
  verification verification_status NOT NULL DEFAULT 'pending',
  source_data_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  CONSTRAINT calculation_source_price_positive CHECK (price_amount > 0)
);
CREATE INDEX calculation_sources_version_idx ON calculation_sources(calculation_version_id);

CREATE TABLE calculation_payments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  calculation_version_id UUID NOT NULL REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  payment_code VARCHAR(80) NOT NULL,
  amount NUMERIC(20,2) NOT NULL,
  currency_code CHAR(3) NOT NULL DEFAULT 'RUB' REFERENCES currencies(code) ON DELETE RESTRICT,
  calculation_base NUMERIC(20,4),
  rate_snapshot JSONB NOT NULL,
  legal_basis_snapshot JSONB NOT NULL,
  rounding_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  verification verification_status NOT NULL,
  details_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  CONSTRAINT payment_amount_nonnegative CHECK (amount >= 0)
);
CREATE INDEX calculation_payments_version_idx ON calculation_payments(calculation_version_id);

CREATE TABLE exchange_rate_snapshots (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  calculation_version_id UUID NOT NULL REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  currency_code CHAR(3) NOT NULL,
  source_rate_value NUMERIC(20,10) NOT NULL,
  quoted_units INTEGER NOT NULL,
  rate_to_rub NUMERIC(20,10) NOT NULL,
  rate_date DATE NOT NULL,
  retrieved_at TIMESTAMPTZ NOT NULL,
  source_url TEXT NOT NULL,
  source_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  CONSTRAINT exchange_rate_positive CHECK (rate_to_rub > 0 AND source_rate_value > 0),
  CONSTRAINT exchange_rate_units_positive CHECK (quoted_units > 0),
  CONSTRAINT exchange_rate_nominal_fk FOREIGN KEY(currency_code,quoted_units) REFERENCES currencies(code,cb_nominal_units) ON DELETE RESTRICT,
  CONSTRAINT exchange_rate_normalized_value CHECK (rate_to_rub = round(source_rate_value / quoted_units,10)),
  CONSTRAINT exchange_rate_currency_uq UNIQUE(calculation_version_id,currency_code)
);
CREATE INDEX exchange_rates_version_idx ON exchange_rate_snapshots(calculation_version_id);

CREATE TABLE calculation_expenses (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  calculation_version_id UUID NOT NULL REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  expense_code VARCHAR(80) NOT NULL,
  amount NUMERIC(20,2) NOT NULL,
  currency_code CHAR(3) NOT NULL REFERENCES currencies(code) ON DELETE RESTRICT,
  amount_rub NUMERIC(20,2) NOT NULL,
  assumption_note TEXT,
  CONSTRAINT expense_amount_nonnegative CHECK (amount >= 0 AND amount_rub >= 0)
);
CREATE INDEX calculation_expenses_version_idx ON calculation_expenses(calculation_version_id);

CREATE TABLE audit_events (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_user_id BIGINT REFERENCES users(id) ON DELETE RESTRICT,
  event_type VARCHAR(100) NOT NULL,
  entity_type VARCHAR(80),
  entity_id VARCHAR(180),
  correlation_id UUID,
  severity audit_severity NOT NULL DEFAULT 'info',
  error_code VARCHAR(100),
  message_safe TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX audit_events_created_idx ON audit_events(created_at DESC);
CREATE INDEX audit_events_entity_idx ON audit_events(entity_type,entity_id,created_at DESC);
CREATE INDEX audit_events_actor_idx ON audit_events(actor_user_id,created_at DESC);
CREATE INDEX audit_events_severity_idx ON audit_events(severity,created_at DESC);
CREATE INDEX audit_events_correlation_idx ON audit_events(correlation_id,created_at DESC) WHERE correlation_id IS NOT NULL;

-- Case-insensitive email uniqueness uses CITEXT, installed before users.

-- Runtime role grants are environment-specific and intentionally not created here.
-- RLS policies must be added together with the actual auth/session implementation.
-- Controlled immutable lifecycle for calculation snapshots.
CREATE OR REPLACE FUNCTION guard_calculation_root_identity() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    RAISE EXCEPTION 'calculation root cannot be deleted' USING ERRCODE='55000';
  END IF;
  IF NEW.id IS DISTINCT FROM OLD.id
     OR NEW.user_id IS DISTINCT FROM OLD.user_id
     OR NEW.country_id IS DISTINCT FROM OLD.country_id
     OR NEW.idempotency_key IS DISTINCT FROM OLD.idempotency_key
     OR NEW.request_fingerprint IS DISTINCT FROM OLD.request_fingerprint
     OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'calculation identity and owner are immutable' USING ERRCODE='55000';
  END IF;
  IF NEW.latest_version_no IS DISTINCT FROM OLD.latest_version_no
     OR NEW.status IS DISTINCT FROM OLD.status THEN
    IF NOT EXISTS (
      SELECT 1 FROM calculation_versions v
       WHERE v.calculation_id = NEW.id
         AND v.version_no = NEW.latest_version_no
         AND v.state = 'sealed'
         AND v.status = NEW.status
    ) THEN
      RAISE EXCEPTION 'calculation root status/latest version must match a sealed version' USING ERRCODE='23514';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER calculations_identity_immutable
  BEFORE UPDATE OR DELETE ON calculations FOR EACH ROW
  EXECUTE FUNCTION guard_calculation_root_identity();

CREATE OR REPLACE FUNCTION guard_calculation_version_lifecycle() RETURNS trigger
LANGUAGE plpgsql AS $$
DECLARE has_unverified BOOLEAN; prev_no INTEGER; norm_status normative_version_status; norm_publication publication_state;
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.state <> 'building' THEN RAISE EXCEPTION 'calculation version must be created in building state' USING ERRCODE='23514'; END IF;
    IF NEW.version_no = 1 AND NEW.previous_version_id IS NOT NULL THEN
      RAISE EXCEPTION 'first version cannot have a predecessor' USING ERRCODE='23514';
    ELSIF NEW.version_no > 1 THEN
      SELECT version_no INTO prev_no FROM calculation_versions WHERE id=NEW.previous_version_id AND calculation_id=NEW.calculation_id AND state='sealed';
      IF prev_no IS DISTINCT FROM NEW.version_no - 1 THEN RAISE EXCEPTION 'previous_version_id must reference immediately preceding sealed version of same calculation' USING ERRCODE='23514'; END IF;
    END IF;
    RETURN NEW;
  END IF;
  IF TG_OP = 'DELETE' THEN RAISE EXCEPTION 'calculation versions cannot be deleted' USING ERRCODE='55000'; END IF;
  IF OLD.state = 'sealed' THEN RAISE EXCEPTION 'sealed calculation version is immutable' USING ERRCODE='55000'; END IF;
  IF NEW.state <> 'sealed' OR (to_jsonb(NEW) - ARRAY['state','snapshot_sha256','sealed_at']) IS DISTINCT FROM (to_jsonb(OLD) - ARRAY['state','snapshot_sha256','sealed_at']) THEN
    RAISE EXCEPTION 'only building -> sealed transition is allowed' USING ERRCODE='55000';
  END IF;
  IF NEW.snapshot_sha256 IS NULL OR NEW.snapshot_sha256 !~ '^[0-9a-f]{64}$' OR NEW.sealed_at IS NULL THEN
    RAISE EXCEPTION 'sealed version requires canonical SHA-256 and sealed_at' USING ERRCODE='23514';
  END IF;
  SELECT status,publication_state INTO norm_status,norm_publication FROM normative_versions WHERE id=NEW.normative_version_id;
  IF norm_publication IS DISTINCT FROM 'published' THEN RAISE EXCEPTION 'calculation requires a published normative version' USING ERRCODE='23514'; END IF;
  IF NOT EXISTS (SELECT 1 FROM calculation_sources WHERE calculation_version_id=NEW.id) THEN RAISE EXCEPTION 'calculation version requires a price/source snapshot' USING ERRCODE='23514'; END IF;
  IF NOT EXISTS (SELECT 1 FROM calculation_payments WHERE calculation_version_id=NEW.id) THEN RAISE EXCEPTION 'calculation version requires payment rows' USING ERRCODE='23514'; END IF;
  IF NEW.price_currency_code <> 'RUB' AND NOT EXISTS (SELECT 1 FROM exchange_rate_snapshots WHERE calculation_version_id=NEW.id AND currency_code=NEW.price_currency_code) THEN
    RAISE EXCEPTION 'calculation version requires the price currency FX snapshot' USING ERRCODE='23514';
  END IF;
  SELECT EXISTS (
    SELECT 1 FROM calculation_payments p WHERE p.calculation_version_id=NEW.id AND p.verification <> 'verified'
    UNION ALL SELECT 1 FROM calculation_sources src WHERE src.calculation_version_id=NEW.id AND src.verification <> 'verified'
    UNION ALL SELECT 1 WHERE norm_status <> 'verified'
  ) INTO has_unverified;
  IF has_unverified AND NEW.status='completed' THEN RAISE EXCEPTION 'completed version cannot contain unverified source/payment/normative records; use requires_review' USING ERRCODE='23514'; END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER calculation_versions_lifecycle
  BEFORE INSERT OR UPDATE OR DELETE ON calculation_versions FOR EACH ROW
  EXECUTE FUNCTION guard_calculation_version_lifecycle();

CREATE OR REPLACE FUNCTION guard_snapshot_child_write() RETURNS trigger
LANGUAGE plpgsql AS $$
DECLARE parent_state calculation_version_state;
BEGIN
  IF TG_OP <> 'INSERT' THEN
    RAISE EXCEPTION 'calculation snapshot child rows are append-only' USING ERRCODE='55000';
  END IF;
  SELECT state INTO parent_state FROM calculation_versions WHERE id = NEW.calculation_version_id FOR UPDATE;
  IF parent_state IS DISTINCT FROM 'building' THEN
    RAISE EXCEPTION 'snapshot children can only be inserted while version is building' USING ERRCODE='55000';
  END IF;
  RETURN NEW;
END;
$$;
CREATE OR REPLACE FUNCTION reject_snapshot_truncate() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'TRUNCATE is forbidden for immutable history tables' USING ERRCODE='55000';
END;
$$;

CREATE TRIGGER calculations_no_truncate BEFORE TRUNCATE ON calculations FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();

CREATE TRIGGER calculation_sources_write_guard
  BEFORE INSERT OR UPDATE OR DELETE ON calculation_sources FOR EACH ROW EXECUTE FUNCTION guard_snapshot_child_write();
CREATE TRIGGER calculation_payments_write_guard
  BEFORE INSERT OR UPDATE OR DELETE ON calculation_payments FOR EACH ROW EXECUTE FUNCTION guard_snapshot_child_write();
CREATE TRIGGER exchange_rates_write_guard
  BEFORE INSERT OR UPDATE OR DELETE ON exchange_rate_snapshots FOR EACH ROW EXECUTE FUNCTION guard_snapshot_child_write();
CREATE TRIGGER calculation_expenses_write_guard
  BEFORE INSERT OR UPDATE OR DELETE ON calculation_expenses FOR EACH ROW EXECUTE FUNCTION guard_snapshot_child_write();

CREATE TRIGGER calculation_sources_no_truncate BEFORE TRUNCATE ON calculation_sources FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();
CREATE TRIGGER calculation_payments_no_truncate BEFORE TRUNCATE ON calculation_payments FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();
CREATE TRIGGER exchange_rates_no_truncate BEFORE TRUNCATE ON exchange_rate_snapshots FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();
CREATE TRIGGER calculation_expenses_no_truncate BEFORE TRUNCATE ON calculation_expenses FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();
CREATE TRIGGER calculation_versions_no_truncate BEFORE TRUNCATE ON calculation_versions FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();

-- Published normative versions and their rules are immutable.
CREATE OR REPLACE FUNCTION guard_normative_version_write() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.publication_state <> 'draft' THEN
      RAISE EXCEPTION 'normative version must be created as draft' USING ERRCODE='23514';
    END IF;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD.publication_state = 'published' THEN
      RAISE EXCEPTION 'published normative version is immutable' USING ERRCODE='55000';
    END IF;
    RETURN OLD;
  END IF;
  IF OLD.publication_state = 'published' THEN
    RAISE EXCEPTION 'published normative version is immutable; create a new version' USING ERRCODE='55000';
  END IF;
  IF NEW.publication_state = 'published'
     AND (NEW.content_sha256 IS NULL OR NEW.content_sha256 !~ '^[0-9a-f]{64}$' OR NEW.published_at IS NULL) THEN
    RAISE EXCEPTION 'publishing requires content hash and timestamp' USING ERRCODE='23514';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER normative_versions_write_guard
  BEFORE INSERT OR UPDATE OR DELETE ON normative_versions FOR EACH ROW EXECUTE FUNCTION guard_normative_version_write();
CREATE TRIGGER normative_versions_no_truncate BEFORE TRUNCATE ON normative_versions FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();

CREATE OR REPLACE FUNCTION guard_normative_rule_write() RETURNS trigger
LANGUAGE plpgsql AS $$
DECLARE v_state publication_state; v_id BIGINT;
BEGIN
  v_id := CASE WHEN TG_OP = 'DELETE' THEN OLD.normative_version_id ELSE NEW.normative_version_id END;
  SELECT publication_state INTO v_state FROM normative_versions WHERE id = v_id FOR UPDATE;
  IF v_state IS DISTINCT FROM 'draft' THEN
    RAISE EXCEPTION 'normative rules can only be changed in draft versions' USING ERRCODE='55000';
  END IF;
  IF TG_OP = 'UPDATE' AND OLD.normative_version_id IS DISTINCT FROM NEW.normative_version_id THEN
    SELECT publication_state INTO v_state FROM normative_versions WHERE id = OLD.normative_version_id FOR UPDATE;
    IF v_state IS DISTINCT FROM 'draft' THEN
      RAISE EXCEPTION 'rules cannot be moved out of a published normative version' USING ERRCODE='55000';
    END IF;
  END IF;
  IF TG_OP = 'DELETE' THEN RETURN OLD; ELSE RETURN NEW; END IF;
END;
$$;
CREATE TRIGGER normative_rules_write_guard
  BEFORE INSERT OR UPDATE OR DELETE ON normative_rules FOR EACH ROW EXECUTE FUNCTION guard_normative_rule_write();
CREATE TRIGGER normative_rules_no_truncate BEFORE TRUNCATE ON normative_rules FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();

-- Audit log is append-only, including protection against TRUNCATE.
CREATE OR REPLACE FUNCTION reject_audit_mutation() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'audit_events is append-only' USING ERRCODE='55000';
END;
$$;
CREATE TRIGGER audit_events_no_update_delete
  BEFORE UPDATE OR DELETE ON audit_events FOR EACH ROW EXECUTE FUNCTION reject_audit_mutation();
CREATE TRIGGER audit_events_no_truncate
  BEFORE TRUNCATE ON audit_events FOR EACH STATEMENT EXECUTE FUNCTION reject_snapshot_truncate();

COMMIT;
