# TKS API — backend skeleton

**Stack:** Node.js 22+, TypeScript, Fastify 5, PostgreSQL 16+, `pg`, `jose`.

This is the first executable API layer. It deliberately does not implement vehicle discovery, price sourcing, customs calculations, normative interpretation, or calculation creation. Those must be connected to a separately tested calculation engine and source adapters; this API must not invent or approximate them.

## Implemented routes

- `GET /health/live` — process liveness.
- `GET /health/ready` — PostgreSQL reachability.
- `GET /v1/me` — authenticated TKS account identity.
- `GET /v1/calculations?limit=25&cursor=...` — owner-scoped history with keyset pagination; PostgreSQL RLS is applied in the request transaction.

## Authentication and database trust boundary

- Every `/v1/*` route requires a Bearer JWT.
- JWT signature, issuer, audience, expiry and subject are verified with a remote JWKS using `jose`.
- Only the verified JWT `sub` is passed into `withUserContext`.
- Each user-scoped database operation opens a transaction, executes `SET LOCAL ROLE tks_runtime`, sets `request.jwt.claim.sub` transaction-locally, then resolves the active account through `tks_current_user_id()`.
- No user ID, role, or ownership value is accepted from request input.
- Database login credentials must be a dedicated non-owner login role granted membership in `tks_runtime`; do not use a superuser, table owner, or a role with `BYPASSRLS`.
- The API must not be exposed directly to a browser that can reach PostgreSQL. JWT validation and the database session context are server-side responsibilities.

## Prerequisites

1. PostgreSQL 16+ with `database/schema.sql` and `database/security.sql` applied in a disposable development/test database.
2. A dedicated login role provisioned by the database administrator and granted membership in `tks_runtime`. The API explicitly switches to the capability role inside each transaction.
3. An identity provider that issues JWTs with a stable `sub`, configured issuer/audience and a JWKS endpoint.
4. A corresponding active row in `users` with matching `auth_subject` and a non-local `auth_provider`.

No production database or identity provider has been provisioned by this change.

## Local development

```bash
cd backend
cp .env.example .env
# Set DATABASE_URL and AUTH_* to disposable development services.
npm install
npm run typecheck
npm test
npm run dev
```

Do not commit `.env` or credentials.

## Deliberately deferred

- Calculation creation/recalculation endpoints.
- Calculation engine, source adapters, normative loader and exchange-rate provider.
- Idempotency replay/conflict behavior and canonical snapshot parity/hash.
- Admin routes and access-event instrumentation.
- Production migrations, infrastructure, secrets, deployment and monitoring.
