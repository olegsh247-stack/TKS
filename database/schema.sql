-- TKS PostgreSQL baseline schema
-- Target: PostgreSQL 16+
-- This is a reviewed DDL baseline, not a production migration.
-- Apply only after environment/security/legal review.
BEGIN;

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS citext;

CREATE TYPE record_status AS ENUM ('verified','deprecated');
CREATE TYPE powertrain_type AS ENUM ('ICE','HEV','PHEV','BEV','EREV');
CREATE TYPE hybrid_topology AS ENUM ('none','parallel','series','power_split','unknown');
CREATE TYPE mapping_status AS ENUM ('verified','requires_review','rejected');
CREATE TYPE normative_version_status AS ENUM ('draft','verified','source_verified','pending','adopted_not_effective','recommended_clarification','not_applicable','superseded');
CREATE TYPE verification_status AS ENUM ('verified','source_verified','pending','draft','adopted_not_effective','recommended_clarification','not_applicable','superseded');
CREATE TYPE calculation_status AS ENUM ('completed','requires_review');
CREATE TYPE vehicle_condition AS ENUM ('new','used','user_entered');
CREATE TYPE price_type AS ENUM ('dealer','msrp','listing','user_input','other');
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
  electric_power_basis VARCHAR(24) NOT NULL DEFAULT 'unknown',
  battery_capacity_kwh NUMERIC(10,3),
  hybrid_topology hybrid_topology NOT NULL DEFAULT 'unknown',
  drive_type VARCHAR(40),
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
    (battery_capacity_kwh IS NULL OR battery_capacity_kwh >= 0)
  ),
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

CREATE TABLE normative_versions (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  version_code VARCHAR(100) NOT NULL UNIQUE,
  valid_from DATE NOT NULL,
  valid_to DATE,
  control_date DATE NOT NULL,
  source_registry_path TEXT NOT NULL,
  status normative_version_status NOT NULL DEFAULT 'draft',
  content_sha256 CHAR(64),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT normative_period_valid CHECK (valid_to IS NULL OR valid_to >= valid_from),
  CONSTRAINT normative_published_hash CHECK (status NOT IN ('verified','source_verified') OR content_sha256 IS NOT NULL)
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

CREATE TABLE users (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email CITEXT NOT NULL UNIQUE,
  password_hash TEXT,
  auth_provider VARCHAR(40) NOT NULL DEFAULT 'local',
  role_code VARCHAR(30) NOT NULL DEFAULT 'user',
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
  CONSTRAINT calculations_idempotency_uq UNIQUE(user_id,idempotency_key)
);
CREATE INDEX calculations_user_created_idx ON calculations(user_id,created_at DESC,id DESC);
CREATE INDEX calculations_country_created_idx ON calculations(country_id,created_at DESC);
CREATE INDEX calculations_status_created_idx ON calculations(status,created_at DESC);

CREATE TABLE calculation_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  calculation_id UUID NOT NULL REFERENCES calculations(id) ON DELETE RESTRICT,
  version_no INTEGER NOT NULL,
  previous_version_id UUID REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  algorithm_version VARCHAR(40) NOT NULL,
  normative_version_id BIGINT REFERENCES normative_versions(id) ON DELETE RESTRICT,
  snapshot_schema_version SMALLINT NOT NULL DEFAULT 1,
  input_snapshot JSONB NOT NULL,
  result_snapshot JSONB NOT NULL,
  snapshot_sha256 CHAR(64) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_by BIGINT REFERENCES users(id) ON DELETE RESTRICT,
  CONSTRAINT calculation_version_positive CHECK (version_no > 0),
  CONSTRAINT calculation_version_hash CHECK (snapshot_sha256 ~ '^[0-9a-f]{64}$'),
  CONSTRAINT calculation_version_number_uq UNIQUE(calculation_id,version_no),
  CONSTRAINT calculation_version_id_owner_uq UNIQUE(id,calculation_id)
);
CREATE INDEX calculation_versions_latest_idx ON calculation_versions(calculation_id,version_no DESC);

CREATE TABLE calculation_sources (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  calculation_version_id UUID NOT NULL REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  source_code VARCHAR(40) NOT NULL,
  source_url TEXT,
  source_record_id VARCHAR(180),
  vehicle_modification_snapshot JSONB NOT NULL,
  price_amount NUMERIC(20,4) NOT NULL,
  currency_code CHAR(3) NOT NULL,
  vehicle_condition vehicle_condition NOT NULL,
  price_type price_type NOT NULL,
  seller_name VARCHAR(240),
  region VARCHAR(160),
  observed_at TIMESTAMPTZ,
  verified_at TIMESTAMPTZ NOT NULL,
  verification_method VARCHAR(80) NOT NULL,
  source_data_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  CONSTRAINT calculation_source_price_positive CHECK (price_amount > 0)
);
CREATE INDEX calculation_sources_version_idx ON calculation_sources(calculation_version_id);

CREATE TABLE calculation_payments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  calculation_version_id UUID NOT NULL REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  payment_code VARCHAR(80) NOT NULL,
  amount NUMERIC(20,2) NOT NULL,
  currency_code CHAR(3) NOT NULL DEFAULT 'RUB',
  calculation_base NUMERIC(20,4),
  rate_snapshot JSONB NOT NULL,
  legal_basis_snapshot JSONB NOT NULL,
  verification verification_status NOT NULL,
  details_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  CONSTRAINT payment_amount_nonnegative CHECK (amount >= 0)
);
CREATE INDEX calculation_payments_version_idx ON calculation_payments(calculation_version_id);

CREATE TABLE exchange_rate_snapshots (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  calculation_version_id UUID NOT NULL REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  currency_code CHAR(3) NOT NULL,
  rate_to_rub NUMERIC(20,10) NOT NULL,
  quoted_units INTEGER NOT NULL DEFAULT 1,
  rate_date DATE NOT NULL,
  retrieved_at TIMESTAMPTZ NOT NULL,
  source_url TEXT NOT NULL,
  source_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  CONSTRAINT exchange_rate_positive CHECK (rate_to_rub > 0),
  CONSTRAINT exchange_rate_units_positive CHECK (quoted_units > 0),
  CONSTRAINT exchange_rate_currency_uq UNIQUE(calculation_version_id,currency_code)
);
CREATE INDEX exchange_rates_version_idx ON exchange_rate_snapshots(calculation_version_id);

CREATE TABLE calculation_expenses (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  calculation_version_id UUID NOT NULL REFERENCES calculation_versions(id) ON DELETE RESTRICT,
  expense_code VARCHAR(80) NOT NULL,
  amount NUMERIC(20,2) NOT NULL,
  currency_code CHAR(3) NOT NULL,
  amount_rub NUMERIC(20,2) NOT NULL,
  is_in_customs_base BOOLEAN NOT NULL DEFAULT FALSE,
  included_in_tks_total BOOLEAN NOT NULL DEFAULT FALSE,
  assumption_note TEXT,
  CONSTRAINT expense_amount_nonnegative CHECK (amount >= 0 AND amount_rub >= 0)
);
CREATE INDEX calculation_expenses_version_idx ON calculation_expenses(calculation_version_id);

CREATE TABLE audit_events (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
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

-- Case-insensitive email uniqueness uses CITEXT, installed before users.

-- Runtime role grants are environment-specific and intentionally not created here.
-- RLS policies must be added together with the actual auth/session implementation.
-- Snapshot immutability trigger and function:
CREATE OR REPLACE FUNCTION reject_snapshot_mutation() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'immutable calculation snapshot: % is forbidden', TG_OP
    USING ERRCODE = '55000';
END;
$$;

CREATE TRIGGER calculation_versions_immutable
  BEFORE UPDATE OR DELETE ON calculation_versions
  FOR EACH ROW EXECUTE FUNCTION reject_snapshot_mutation();
CREATE TRIGGER calculation_sources_immutable
  BEFORE UPDATE OR DELETE ON calculation_sources
  FOR EACH ROW EXECUTE FUNCTION reject_snapshot_mutation();
CREATE TRIGGER calculation_payments_immutable
  BEFORE UPDATE OR DELETE ON calculation_payments
  FOR EACH ROW EXECUTE FUNCTION reject_snapshot_mutation();
CREATE TRIGGER exchange_rate_snapshots_immutable
  BEFORE UPDATE OR DELETE ON exchange_rate_snapshots
  FOR EACH ROW EXECUTE FUNCTION reject_snapshot_mutation();
CREATE TRIGGER calculation_expenses_immutable
  BEFORE UPDATE OR DELETE ON calculation_expenses
  FOR EACH ROW EXECUTE FUNCTION reject_snapshot_mutation();

COMMIT;
