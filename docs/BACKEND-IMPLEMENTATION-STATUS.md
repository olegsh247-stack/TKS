# TKS Backend — implementation and audit status

**Date:** 09.12.2026  
**Stage:** backend skeleton (TypeScript + Fastify + PostgreSQL)  
**Status:** backend source typecheck, unit tests and build passed in GitHub Actions.  
**Scope:** application/API foundation only. No calculator engine, production database, secrets, identity provider or deployment.

## 1. Technology decisions

| Layer | Decision |
|---|---|
| Runtime | Node.js 22+ |
| Language | TypeScript, strict compiler options |
| HTTP | Fastify 5 |
| Database driver | node-postgres (`pg`) |
| Authentication | JWT verification with `jose` and remote JWKS |
| Database | PostgreSQL 16+, existing TKS schema/security baseline |
| Architecture | Modular monolith |

## 2. Files added

- `backend/package.json` — scripts and dependencies.
- `backend/tsconfig.json` — strict TypeScript configuration.
- `backend/.env.example` — environment variable names only; no credentials.
- `backend/src/config.ts` — runtime configuration validation.
- `backend/src/db.ts` — connection pool, transaction wrapper, capability-role switch and verified subject binding.
- `backend/src/auth.ts` — JWT signature/issuer/audience/expiry verification against JWKS.
- `backend/src/cursor.ts` — opaque keyset pagination cursor.
- `backend/src/routes.ts` — liveness, readiness, current-account and own-history endpoints.
- `backend/src/app.ts` — Fastify construction, request decoration and safe error handling.
- `backend/src/server.ts` — process entrypoint and graceful shutdown.
- `backend/tests/cursor.test.ts` — cursor unit tests.
- `backend/README.md` — local setup, trust boundary and deferred work.
- `.github/workflows/backend-ci.yml` — typecheck, unit test and build workflow.

## 3. API surface

| Method | Path | Authentication | Purpose |
|---|---|---|---|
| GET | `/health/live` | none | Process liveness |
| GET | `/health/ready` | none | PostgreSQL reachability |
| GET | `/v1/me` | Bearer JWT | Current active TKS account |
| GET | `/v1/calculations` | Bearer JWT | Own calculation history, keyset pagination |

History query accepts `limit` from 1 to 100 and an opaque cursor. SQL uses a parameterized tuple comparison on `(created_at, id)`; owner visibility is enforced by RLS, not by a client-supplied user ID.

## 4. Authentication and RLS sequence

For user-scoped DB work:
1. Verify the Bearer JWT signature using the configured JWKS endpoint.
2. Verify issuer, audience, expiry and non-empty subject.
3. Start a PostgreSQL transaction.
4. `SET LOCAL ROLE tks_runtime`.
5. Set `request.jwt.claim.sub` transaction-locally from the verified JWT subject.
6. Resolve the active local account with `tks_current_user_id()`.
7. Execute owner-scoped SQL and commit; rollback on any error.

The database login must be a dedicated non-owner role that is a member of `tks_runtime`, without superuser or `BYPASSRLS`. The client never receives DB credentials. No admin route is exposed in this stage.

## 5. Security review notes

- JWT subject is taken only from the cryptographically verified token.
- No request parameter controls `user_id`, role or record ownership.
- RLS context is transaction-local and connection-pooled state is reset at transaction end.
- Authorization and cookie headers are redacted from application logs.
- SQL parameters are bound; dynamic SQL fragment is limited to the server-authored optional cursor predicate.
- Error responses do not expose database error messages or stack traces.
- Readiness checks database reachability only; it does not claim the full schema/security migration is installed.
- JWT key rotation/revocation behavior depends on the external identity provider and still requires integration tests.
- API rate limiting, CORS policy, admin access audit instrumentation and operational metrics are not implemented yet.

## 6. Not implemented (must not be treated as complete)

- Calculation creation/recalculation endpoints.
- Idempotency replay/conflict service logic.
- Canonical JSON serialization, JSON Schema runtime validation, snapshot parity and SHA-256 sealing.
- Vehicle catalog read/write services and admin verification UI.
- Drom/Autohome/Yiche/Che168 adapters or any web scraping.
- Central Bank FX adapter and normative registry loader.
- Customs calculation engine, tariff routing, M1/N1 logic and rounding.
- Admin API, access-to-other-user-history audit events, 2FA.
- Integration tests against a real test PostgreSQL/JWKS identity provider.
- Performance/EXPLAIN, concurrency and backup/restore tests.
- Production database migration, secret provisioning, deployment or publication.

## 7. Verification evidence

Backend CI workflow: `.github/workflows/backend-ci.yml`.

**GitHub Actions Run 48364067430 — success**  
Tested source commit: `a3299a05506125462bbbc3065511e03b64d83b5e`  
https://github.com/olegsh247-stack/TKS/actions/runs/48364067430

All steps passed:
- npm dependency installation;
- TypeScript typecheck;
- Vitest unit tests;
- TypeScript build.

The current branch HEAD is later (`ed5c6439c3302d89b2b8d6cb1270dcf8f346c826`). A Git comparison confirms the three commits after the tested source commit modify documentation only (`README.md`, this status report and `docs/FINAL-IMPLEMENTATION-PLAN.md`); backend source and workflow were unchanged. The backend source at current HEAD is therefore identical to the tested source commit.

## 8. Safe next steps

1. Confirm CI typecheck/test/build.
2. Add integration tests against disposable PostgreSQL with the existing schema and RLS security baseline.
3. Add provider-specific identity integration and test JWT rotation/invalid-token cases.
4. Implement canonical snapshot validator/hash service and idempotency service with concurrency tests.
5. Implement calculation engine only from the current TKS normative and calculation contracts.
6. Do not apply production migrations or deploy without separate explicit approval.
