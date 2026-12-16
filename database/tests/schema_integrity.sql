-- TKS schema integrity regression tests.
-- Run after database/schema.sql on an empty PostgreSQL 16+ database.
\set ON_ERROR_STOP on
BEGIN;

DO $$
DECLARE
  c_ru SMALLINT;
  c_cn SMALLINT;
  u1 BIGINT;
  u2 BIGINT;
  nv BIGINT;
  calc UUID;
  ver UUID;
  rejected BOOLEAN;
  source_id SMALLINT;
  brand_id BIGINT;
  model_id BIGINT;
  generation_id BIGINT;
  modification_id BIGINT;
  import_run UUID;
BEGIN
  INSERT INTO countries(code,iso2,name) VALUES ('RU','RU','Russia'),('CN','CN','China');
  SELECT id INTO c_ru FROM countries WHERE code='RU';
  SELECT id INTO c_cn FROM countries WHERE code='CN';

  INSERT INTO users(email,auth_provider,password_hash) VALUES
    ('schema-test-1@example.invalid','external',NULL) RETURNING id INTO u1;
  INSERT INTO users(email,auth_provider,password_hash) VALUES
    ('schema-test-2@example.invalid','external',NULL) RETURNING id INTO u2;

  -- Catalog source ingestion is staged before a vehicle is accepted.
  INSERT INTO source_systems(code,name,base_url)
  VALUES ('autohome','Autohome','https://www.autohome.com.cn')
  RETURNING id INTO source_id;
  INSERT INTO brands(name,normalized_name,country_of_origin_id)
  VALUES ('Test Brand','test brand',c_cn) RETURNING id INTO brand_id;
  INSERT INTO vehicle_models(brand_id,name,normalized_name)
  VALUES (brand_id,'Test Model','test model') RETURNING id INTO model_id;
  INSERT INTO vehicle_generations(model_id,generation_code,body_code,market_country_id,production_start_year)
  VALUES (model_id,'test-gen','SUV',c_cn,2026) RETURNING id INTO generation_id;
  INSERT INTO vehicle_modifications(
    generation_id,canonical_name,normalized_name,model_year,powertrain,status,verified_at,verified_by
  ) VALUES (
    generation_id,'Test Trim','test trim',2026,'BEV','verified',now(),u1
  ) RETURNING id INTO modification_id;

  INSERT INTO catalog_import_runs(source_system_id,run_type,source_market)
  VALUES (source_id,'discovery','CN') RETURNING id INTO import_run;
  INSERT INTO catalog_import_candidates(
    import_run_id,source_system_id,external_vehicle_id,source_market,source_url,
    raw_payload,normalized_payload,match_confidence
  ) VALUES (
    import_run,source_id,'autohome-test-1','CN','https://www.autohome.com.cn/test',
    '{"name":"Test Trim"}'::jsonb,'{"brand":"Test Brand","model":"Test Model"}'::jsonb,0.98
  );

  -- Dealer price and MSRP are separate observations with source provenance.
  INSERT INTO catalog_price_observations(
    modification_id,source_system_id,price_type,amount,currency_code,
    seller_name,seller_city,source_offer_id,source_url
  ) VALUES (
    modification_id,source_id,'dealer',123000,'CNY',
    'Test Dealer','Shanghai','offer-1','https://www.autohome.com.cn/offer/1'
  );
  INSERT INTO catalog_price_observations(
    modification_id,source_system_id,price_type,amount,currency_code,source_url
  ) VALUES (
    modification_id,source_id,'msrp',139800,'CNY','https://www.autohome.com.cn/model/test'
  );
  INSERT INTO catalog_price_observations(
    modification_id,price_type,amount,currency_code,is_manual_override,is_locked
  ) VALUES (modification_id,'user_input',120000,'CNY',TRUE,TRUE);

  rejected := FALSE;
  BEGIN
    INSERT INTO catalog_price_observations(
      modification_id,source_system_id,price_type,amount,currency_code,source_url
    ) VALUES (modification_id,source_id,'user_input',100000,'CNY','https://example.invalid');
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'manual price without override marker was accepted'; END IF;

  rejected := FALSE;
  BEGIN
    INSERT INTO catalog_import_candidates(
      import_run_id,source_system_id,external_vehicle_id,source_market,source_url,
      raw_payload,candidate_status
    ) VALUES (
      import_run,source_id,'autohome-test-2','CN','https://www.autohome.com.cn/test/2',
      '{}'::jsonb,'matched'
    );
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'matched candidate without reviewer evidence was accepted'; END IF;

  INSERT INTO normative_versions(version_code,valid_from,control_date,source_registry_path,status)
  VALUES ('test-normative-v1',DATE '2026-01-01',DATE '2026-01-01','tests/fixture.md','verified')
  RETURNING id INTO nv;

  INSERT INTO normative_rules(
    normative_version_id,rule_code,vehicle_category,conditions,value_type,numeric_value,
    unit,legal_source,legal_reference,verification,valid_from
  ) VALUES (nv,'test-rule','M1','{}'::jsonb,'number',1,'RUB','test source','test reference','verified',DATE '2026-01-01');

  UPDATE normative_versions SET publication_state='published',
    content_sha256=repeat('b',64),published_at=now() WHERE id=nv;

  INSERT INTO calculations(user_id,country_id,status,idempotency_key,request_fingerprint)
  VALUES (u1,c_ru,'requires_review','create-1',repeat('1',64))
  RETURNING id INTO calc;

  INSERT INTO calculation_versions(
    calculation_id,version_no,algorithm_version,normative_version_id,
    idempotency_key,request_fingerprint,brand_name,model_name,modification_name,
    vehicle_market_country_id,model_year,price_amount,price_currency_code,price_rub,
    tks_total_rub,full_estimated_total_rub,snapshot
  ) VALUES (
    calc,1,'test-1',nv,'recalc-1',repeat('2',64),'Test Brand','Test Model','Test Trim',
    c_cn,2026,10000,'CNY',123000,130000,140000,'{}'::jsonb
  ) RETURNING id INTO ver;

  INSERT INTO calculation_sources(
    calculation_version_id,source_code,vehicle_modification_snapshot,price_amount,currency_code,
    vehicle_condition,price_origin,price_type,verified_at,verification_method,verification
  ) VALUES (
    ver,'manual', '{}'::jsonb,10000,'CNY','new','user_entered','user_input',
    now(),'explicit_user_input','pending'
  );

  INSERT INTO calculation_payments(
    calculation_version_id,payment_code,amount,rate_snapshot,legal_basis_snapshot,verification
  ) VALUES (ver,'customs-test',7000,'{}'::jsonb,'{}'::jsonb,'pending');

  -- Exchange-rate nominal must match the currency registry (JPY=100, CNY=1).
  rejected := FALSE;
  BEGIN
    INSERT INTO exchange_rate_snapshots(
      calculation_version_id,currency_code,source_rate_value,quoted_units,rate_to_rub,
      rate_date,retrieved_at,source_url
    ) VALUES (ver,'JPY',0.08,1,0.08,DATE '2026-01-01',now(),'https://example.invalid/rates');
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'wrong exchange-rate nominal was accepted'; END IF;

  INSERT INTO exchange_rate_snapshots(
    calculation_version_id,currency_code,source_rate_value,quoted_units,rate_to_rub,
    rate_date,retrieved_at,source_url
  ) VALUES (ver,'CNY',12.3,1,12.3,DATE '2026-01-01',now(),'https://example.invalid/cny');
  -- A version with unverified source/payment data cannot be sealed as completed.
  rejected := FALSE;
  BEGIN
    UPDATE calculation_versions
       SET state='sealed',status='completed',snapshot_sha256=repeat('a',64),sealed_at=now()
     WHERE id=ver;
  EXCEPTION WHEN OTHERS THEN
    rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'completed version with pending inputs was accepted'; END IF;

  -- The same version may be sealed as requires_review.
  UPDATE calculation_versions
     SET state='sealed',status='requires_review',snapshot_sha256=repeat('a',64),sealed_at=now()
   WHERE id=ver;

  -- Late inserts, row mutation, and TRUNCATE are blocked after sealing.
  rejected := FALSE;
  BEGIN
    INSERT INTO calculation_payments(calculation_version_id,payment_code,amount,rate_snapshot,legal_basis_snapshot,verification)
    VALUES (ver,'late-payment',999,'{}'::jsonb,'{}'::jsonb,'verified');
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'late payment insert was accepted'; END IF;

  rejected := FALSE;
  BEGIN
    UPDATE calculation_payments SET amount=999 WHERE calculation_version_id=ver;
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'payment UPDATE was accepted'; END IF;

  rejected := FALSE;
  BEGIN
    EXECUTE 'TRUNCATE calculation_payments';
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'payment TRUNCATE was accepted'; END IF;

  -- Root ownership and idempotency identity cannot be reassigned.
  rejected := FALSE;
  BEGIN
    UPDATE calculations SET user_id=u2 WHERE id=calc;
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'calculation owner reassignment was accepted'; END IF;

  -- Root status cannot diverge from its latest sealed version.
  rejected := FALSE;
  BEGIN
    UPDATE calculations SET status='completed' WHERE id=calc;
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'root status diverged from latest version'; END IF;

  -- A recalculation must link to the immediately previous sealed version.
  INSERT INTO calculation_versions(
    calculation_id,version_no,previous_version_id,algorithm_version,normative_version_id,
    idempotency_key,request_fingerprint,brand_name,model_name,modification_name,
    vehicle_market_country_id,model_year,price_amount,price_currency_code,price_rub,
    tks_total_rub,full_estimated_total_rub,snapshot
  ) VALUES (
    calc,2,ver,'test-2',nv,'recalc-2',repeat('3',64),'Test Brand','Test Model','Test Trim',
    c_cn,2026,10000,'CNY',123000,130000,140000,'{}'::jsonb
  );

  rejected := FALSE;
  BEGIN
    INSERT INTO calculation_versions(
      calculation_id,version_no,previous_version_id,algorithm_version,normative_version_id,
      idempotency_key,request_fingerprint,brand_name,model_name,modification_name,
      vehicle_market_country_id,model_year,price_amount,price_currency_code,price_rub,
      tks_total_rub,full_estimated_total_rub,snapshot
    ) VALUES (
      calc,2,ver,'test-duplicate',nv,'recalc-2',repeat('4',64),'Test Brand','Test Model','Test Trim',
      c_cn,2026,10000,'CNY',123000,130000,140000,'{}'::jsonb
    );
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'duplicate recalculation idempotency key was accepted'; END IF;

  -- Audit events are append-only and cannot be truncated.
  INSERT INTO audit_events(actor_user_id,event_type,severity) VALUES (u1,'schema_test','info');
  rejected := FALSE;
  BEGIN
    UPDATE audit_events SET event_type='tampered' WHERE event_type='schema_test';
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'audit UPDATE was accepted'; END IF;

  rejected := FALSE;
  BEGIN
    EXECUTE 'TRUNCATE audit_events';
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'audit TRUNCATE was accepted'; END IF;

  -- Published normative versions and rules cannot be changed.
  rejected := FALSE;
  BEGIN
    UPDATE normative_versions SET control_date=DATE '2026-01-02' WHERE id=nv;
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'published normative version UPDATE was accepted'; END IF;

  rejected := FALSE;
  BEGIN
    UPDATE normative_rules SET numeric_value=2 WHERE normative_version_id=nv;
  EXCEPTION WHEN OTHERS THEN rejected := TRUE;
  END;
  IF NOT rejected THEN RAISE EXCEPTION 'published normative rule UPDATE was accepted'; END IF;

END;
$$;

ROLLBACK;
