-- TKS runtime security baseline for PostgreSQL 16+.
-- Apply after database/schema.sql, as a trusted migration/database owner.
-- This is NOT a production migration. Provision login credentials outside the repository.
BEGIN;

-- Stable identity bridge: auth_subject must come from a trusted authentication provider.
ALTER TABLE users ADD COLUMN IF NOT EXISTS auth_subject TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS users_auth_subject_uq
  ON users(auth_subject) WHERE auth_subject IS NOT NULL;

-- Non-login capability roles. Environment-specific LOGIN roles are granted membership
-- by the DBA; application credentials must never own tables or have BYPASSRLS.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='tks_runtime') THEN
    CREATE ROLE tks_runtime NOLOGIN NOINHERIT NOBYPASSRLS;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='tks_admin_runtime') THEN
    CREATE ROLE tks_admin_runtime NOLOGIN NOINHERIT NOBYPASSRLS;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='tks_migrator') THEN
    CREATE ROLE tks_migrator NOLOGIN NOINHERIT NOBYPASSRLS;
  END IF;
END $$;

-- Request identity is supplied by the trusted API/authentication gateway as a
-- transaction-local verified JWT subject. Never expose raw SQL credentials to clients.
CREATE OR REPLACE FUNCTION tks_current_user_id() RETURNS BIGINT
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
  SELECT u.id
  FROM public.users AS u
  WHERE u.auth_subject = NULLIF(current_setting('request.jwt.claim.sub', true), '')
    AND u.is_active = TRUE
  LIMIT 1
$$;

CREATE OR REPLACE FUNCTION tks_is_admin_user() RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.users AS u
    WHERE u.auth_subject = NULLIF(current_setting('request.jwt.claim.sub', true), '')
      AND u.is_active = TRUE
      AND u.role_code IN ('admin','superadmin')
  )
$$;

REVOKE ALL ON FUNCTION tks_current_user_id() FROM PUBLIC;
REVOKE ALL ON FUNCTION tks_is_admin_user() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION tks_current_user_id() TO tks_runtime, tks_admin_runtime;
GRANT EXECUTE ON FUNCTION tks_is_admin_user() TO tks_runtime, tks_admin_runtime;

-- Remove ambient public access. Runtime receives only the capabilities listed below.
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM PUBLIC;
REVOKE CREATE ON SCHEMA public FROM PUBLIC;
GRANT USAGE ON SCHEMA public TO tks_runtime, tks_admin_runtime;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO tks_runtime, tks_admin_runtime;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO tks_runtime, tks_admin_runtime;

-- The service may create and advance calculation snapshots, but may not mutate
-- child snapshots, user identities, catalogues, or published normative data.
GRANT INSERT ON calculations, calculation_versions, calculation_sources,
  calculation_payments, exchange_rate_snapshots, calculation_expenses, audit_events
  TO tks_runtime, tks_admin_runtime;
GRANT UPDATE(status, latest_version_no) ON calculations TO tks_runtime, tks_admin_runtime;
GRANT UPDATE(state, status, snapshot_sha256, sealed_at)
  ON calculation_versions TO tks_runtime, tks_admin_runtime;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON users, brands, vehicle_models,
  vehicle_generations, vehicle_modifications, vehicle_technical_profiles,
  source_systems, source_system_countries, source_vehicle_mappings,
  vehicle_tks_classifications, normative_versions, normative_rules, currencies,
  countries, user_roles
  FROM tks_runtime, tks_admin_runtime;
REVOKE UPDATE, DELETE, TRUNCATE ON calculation_sources, calculation_payments,
  exchange_rate_snapshots, calculation_expenses, audit_events
  FROM tks_runtime, tks_admin_runtime;
REVOKE DELETE, TRUNCATE ON calculations, calculation_versions
  FROM tks_runtime, tks_admin_runtime;

-- Row-level security for user-owned data.
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE calculations ENABLE ROW LEVEL SECURITY;
ALTER TABLE calculation_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE calculation_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE calculation_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE exchange_rate_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE calculation_expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY users_self_or_admin_read ON users
  FOR SELECT TO tks_runtime, tks_admin_runtime
  USING (id = tks_current_user_id() OR tks_is_admin_user());

CREATE POLICY calculations_owner_read ON calculations
  FOR SELECT TO tks_runtime, tks_admin_runtime
  USING (user_id = tks_current_user_id());
CREATE POLICY calculations_admin_read ON calculations
  FOR SELECT TO tks_admin_runtime
  USING (tks_is_admin_user());
CREATE POLICY calculations_owner_insert ON calculations
  FOR INSERT TO tks_runtime, tks_admin_runtime
  WITH CHECK (user_id = tks_current_user_id());
CREATE POLICY calculations_owner_update ON calculations
  FOR UPDATE TO tks_runtime, tks_admin_runtime
  USING (user_id = tks_current_user_id())
  WITH CHECK (user_id = tks_current_user_id());

CREATE POLICY calculation_versions_owner_read ON calculation_versions
  FOR SELECT TO tks_runtime, tks_admin_runtime
  USING (EXISTS (
    SELECT 1 FROM calculations c
    WHERE c.id = calculation_versions.calculation_id
      AND c.user_id = tks_current_user_id()
  ));
CREATE POLICY calculation_versions_admin_read ON calculation_versions
  FOR SELECT TO tks_admin_runtime
  USING (tks_is_admin_user());
CREATE POLICY calculation_versions_owner_insert ON calculation_versions
  FOR INSERT TO tks_runtime, tks_admin_runtime
  WITH CHECK (
    (created_by IS NULL OR created_by = tks_current_user_id())
    AND EXISTS (
      SELECT 1 FROM calculations c
      WHERE c.id = calculation_versions.calculation_id
        AND c.user_id = tks_current_user_id()
    )
  );
CREATE POLICY calculation_versions_owner_update ON calculation_versions
  FOR UPDATE TO tks_runtime, tks_admin_runtime
  USING (EXISTS (
    SELECT 1 FROM calculations c
    WHERE c.id = calculation_versions.calculation_id
      AND c.user_id = tks_current_user_id()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM calculations c
    WHERE c.id = calculation_versions.calculation_id
      AND c.user_id = tks_current_user_id()
  ));

-- Child rows inherit access only through their parent calculation version.
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'calculation_sources','calculation_payments',
    'exchange_rate_snapshots','calculation_expenses'
  ] LOOP
    EXECUTE format(
      'CREATE POLICY %I ON %I FOR SELECT TO tks_runtime, tks_admin_runtime USING (
        EXISTS (
          SELECT 1 FROM public.calculation_versions v
          JOIN public.calculations c ON c.id=v.calculation_id
          WHERE v.id=%I.calculation_version_id
            AND (c.user_id=tks_current_user_id() OR (pg_has_role(current_user, ''tks_admin_runtime'', ''member'') AND tks_is_admin_user()))
        )
      )', t || '_owner_or_admin_read', t, t
    );
    EXECUTE format(
      'CREATE POLICY %I ON %I FOR INSERT TO tks_runtime, tks_admin_runtime WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.calculation_versions v
          JOIN public.calculations c ON c.id=v.calculation_id
          WHERE v.id=%I.calculation_version_id
            AND c.user_id=tks_current_user_id()
            AND v.state=''building''
        )
      )', t || '_owner_insert', t, t
    );
  END LOOP;
END $$;

CREATE POLICY audit_events_owner_insert ON audit_events
  FOR INSERT TO tks_runtime, tks_admin_runtime
  WITH CHECK (actor_user_id IS NULL OR actor_user_id = tks_current_user_id());
CREATE POLICY audit_events_admin_read ON audit_events
  FOR SELECT TO tks_admin_runtime
  USING (tks_is_admin_user());

-- Default privileges for future tables created by the migration owner are deliberately
-- NOT granted. Every new table must receive an explicit review and grant/policy.

COMMIT;
