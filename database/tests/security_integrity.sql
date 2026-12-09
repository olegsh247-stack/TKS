-- Runtime RLS and privilege regression tests.
-- Run after database/schema.sql and database/security.sql as a database owner.
\set ON_ERROR_STOP on
BEGIN;

DO $$
DECLARE ru SMALLINT; cn SMALLINT; u1 BIGINT; u2 BIGINT; ua BIGINT;
  calc1 UUID; calc2 UUID; nv BIGINT; ver1 UUID; ver2 UUID;
BEGIN
  INSERT INTO countries(code,iso2,name) VALUES ('RU','RU','Russia'),('CN','CN','China');
  SELECT id INTO ru FROM countries WHERE code='RU';
  SELECT id INTO cn FROM countries WHERE code='CN';
  INSERT INTO users(email,auth_provider,password_hash,auth_subject)
    VALUES ('rls-u1@example.invalid','external',NULL,'subject-user-1') RETURNING id INTO u1;
  INSERT INTO users(email,auth_provider,password_hash,auth_subject)
    VALUES ('rls-u2@example.invalid','external',NULL,'subject-user-2') RETURNING id INTO u2;
  INSERT INTO users(email,auth_provider,password_hash,role_code,auth_subject)
    VALUES ('rls-admin@example.invalid','external',NULL,'admin','subject-admin') RETURNING id INTO ua;
  INSERT INTO normative_versions(version_code,valid_from,control_date,source_registry_path,status)
    VALUES ('rls-test-v1',DATE '2026-01-01',DATE '2026-01-01','tests/rls.md','verified')
    RETURNING id INTO nv;
  INSERT INTO normative_rules(normative_version_id,rule_code,vehicle_category,conditions,value_type,numeric_value,unit,legal_source,legal_reference,verification,valid_from)
    VALUES (nv,'rls-test','M1','{}'::jsonb,'number',1,'RUB','test','test','verified',DATE '2026-01-01');
  UPDATE normative_versions SET publication_state='published',content_sha256=repeat('c',64),published_at=now() WHERE id=nv;
  INSERT INTO calculations(user_id,country_id,status,idempotency_key,request_fingerprint)
    VALUES (u1,ru,'requires_review','rls-calc-1',repeat('1',64)) RETURNING id INTO calc1;
  INSERT INTO calculations(user_id,country_id,status,idempotency_key,request_fingerprint)
    VALUES (u2,ru,'requires_review','rls-calc-2',repeat('2',64)) RETURNING id INTO calc2;
  INSERT INTO calculation_versions(calculation_id,version_no,algorithm_version,normative_version_id,idempotency_key,request_fingerprint,
    brand_name,model_name,modification_name,vehicle_market_country_id,model_year,price_amount,price_currency_code,price_rub,
    tks_total_rub,full_estimated_total_rub,snapshot)
  VALUES (calc1,1,'test',nv,'v1',repeat('3',64),'Brand','Model','Trim',cn,2026,10000,'CNY',120000,130000,140000,'{}'::jsonb)
  RETURNING id INTO ver1;
  INSERT INTO calculation_versions(calculation_id,version_no,algorithm_version,normative_version_id,idempotency_key,request_fingerprint,
    brand_name,model_name,modification_name,vehicle_market_country_id,model_year,price_amount,price_currency_code,price_rub,
    tks_total_rub,full_estimated_total_rub,snapshot)
  VALUES (calc2,1,'test',nv,'v1',repeat('4',64),'Brand','Model','Trim',cn,2026,10000,'CNY',120000,130000,140000,'{}'::jsonb)
  RETURNING id INTO ver2;
  INSERT INTO calculation_payments(calculation_version_id,payment_code,amount,rate_snapshot,legal_basis_snapshot,verification)
    VALUES (ver1,'customs',1000,'{}'::jsonb,'{}'::jsonb,'verified'),
           (ver2,'customs',1000,'{}'::jsonb,'{}'::jsonb,'verified');
  PERFORM set_config('tks.test.user2_id',u2::text,true);
  PERFORM set_config('tks.test.admin_id',ua::text,true);
END $$;

SELECT set_config('request.jwt.claim.sub','subject-user-1',true);
SET LOCAL ROLE tks_runtime;
DO $$
DECLARE n INTEGER; rejected BOOLEAN := FALSE; foreign_id BIGINT;
BEGIN
  SELECT count(*) INTO n FROM calculations;
  IF n <> 1 THEN RAISE EXCEPTION 'user isolation failed for calculations: %',n; END IF;
  SELECT count(*) INTO n FROM calculation_versions;
  IF n <> 1 THEN RAISE EXCEPTION 'user isolation failed for versions: %',n; END IF;
  SELECT count(*) INTO n FROM calculation_payments;
  IF n <> 1 THEN RAISE EXCEPTION 'user isolation failed for child rows: %',n; END IF;
  SELECT count(*) INTO n FROM audit_events;
  IF n <> 0 THEN RAISE EXCEPTION 'runtime user unexpectedly read audit events'; END IF;
  foreign_id := current_setting('tks.test.user2_id')::BIGINT;
  BEGIN
    INSERT INTO calculations(user_id,country_id,status,idempotency_key,request_fingerprint)
      SELECT foreign_id,id,'requires_review','forbidden-insert',repeat('5',64) FROM countries WHERE code='RU';
  EXCEPTION WHEN insufficient_privilege THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'runtime user inserted a calculation for another owner'; END IF;
END $$;

RESET ROLE;
SELECT set_config('request.jwt.claim.sub','subject-admin',true);
SET LOCAL ROLE tks_admin_runtime;
DO $$
DECLARE n INTEGER; admin_id BIGINT;
BEGIN
  SELECT count(*) INTO n FROM calculations;
  IF n <> 2 THEN RAISE EXCEPTION 'admin history visibility failed: %',n; END IF;
  SELECT count(*) INTO n FROM calculation_versions;
  IF n <> 2 THEN RAISE EXCEPTION 'admin version visibility failed: %',n; END IF;
  admin_id := current_setting('tks.test.admin_id')::BIGINT;
  INSERT INTO audit_events(actor_user_id,event_type,severity) VALUES (admin_id,'rls_test','info');
  SELECT count(*) INTO n FROM audit_events WHERE event_type='rls_test';
  IF n <> 1 THEN RAISE EXCEPTION 'admin audit visibility failed'; END IF;
END $$;

RESET ROLE;
UPDATE users SET is_active=FALSE WHERE auth_subject='subject-user-1';
SELECT set_config('request.jwt.claim.sub','subject-user-1',true);
SET LOCAL ROLE tks_runtime;
DO $$
DECLARE n INTEGER;
BEGIN
  SELECT count(*) INTO n FROM calculations;
  IF n <> 0 THEN RAISE EXCEPTION 'inactive user retained history access'; END IF;
END $$;

ROLLBACK;
