# TKS Catalog — Database-first migration

**Status:** approved target architecture; implementation in progress  
**Working branch:** `feature/catalog-database-first`

## 1. Target architecture

PostgreSQL is the canonical source of truth for the vehicle catalog. The GitHub repository stores application code, schema/migrations, source adapters, import/export code, tests, and operational documentation. The website reads catalog data through the TKS backend API. Excel is an export format generated on demand from the database; it is not the primary data-entry system.

```text
Autohome / approved sources
          |
          v
Discovery + extraction + normalization
          |
          v
Candidate staging + duplicate / confidence checks
          |
          v
PostgreSQL — canonical catalog + provenance + price history
          |
          +------> TKS website / search / filters
          |
          +------> On-demand Excel export (approved workbook format)
```

## 2. Existing implementation audit

At base commit `e305761f1c8bb341b1715fabf0b4b66d46ec8b85`:

- `database/schema.sql` already defines core catalog entities: countries, brands, vehicle models, generations, modifications, technical profiles, source systems, source-market availability, and source-to-vehicle mappings.
- The existing schema does **not** yet define a complete catalog price-observation/history model or an ingestion-run/candidate-review workflow.
- `backend/` is a Fastify/PostgreSQL skeleton. It currently exposes health, current-account, and calculation-history endpoints. It has no catalog read/write API, importer, price updater, or Excel export endpoint.
- `frontend/src/App.tsx` currently downloads and parses `Catalog/All_Cars_Chat_Summary.xlsx` in the browser. The calculation search form is still a placeholder and does not call the backend.
- The repository's existing backend/schema CI validates the skeleton and SQL baseline, but does not prove that a production TKS database or identity provider exists.
- The only Neon project visible in the connected account is named `Crypto`. It is not assumed to belong to TKS and must not be repurposed or modified.

## 3. Data model requirements

Extend the existing catalog model rather than introducing a parallel catalog:

- Stable internal IDs for brand, model, generation, and modification.
- Source mappings with external IDs/URLs, market, mapping status, confidence, and last verification.
- Technical profiles with explicit units, powertrain classification, body type, and field-level provenance where practical.
- Price observations as append-only history: modification, source, price type (dealer/MSRP/listing/manual), amount, currency, seller/dealer, city/region, exact URL, observed time, validity/status, and source evidence/hash.
- Import runs: source, start/end, status, counts, and error summary.
- Candidate/review records for ambiguous matches and newly discovered modifications. Uncertain records must not silently become verified catalog entries.
- Manual overrides must be protected from automatic refresh unless explicitly released.

Dealer price and manufacturer MSRP are separate optional price types. Missing prices remain NULL/absent, never zero. Do not combine unlike offers into a single average. Any summary price must record its method and sample count.

## 4. Import and refresh behavior

1. One-time legacy import: inspect the actual workbook sheets, headers, rows, and source sheet; map by header names and preserve every supported field and source link. Do not alter the original workbook during import.
2. Validate and deduplicate by stable source identifiers and normalized vehicle identity. Preserve unresolved rows in review rather than discarding them.
3. Autohome price refresh runs weekly after the source adapter is validated. Capture dealer offers and MSRP separately, with source URL and observed time. A failed or ambiguous match must not overwrite a confirmed prior observation.
4. Keep source adapters isolated. Respect source access rules; do not bypass authentication, bot controls, or other access restrictions.
5. Provide idempotent batch imports, retries, checkpoints, and a run report so a large catalog can be loaded incrementally.

## 5. Website and Excel behavior

- Catalog pages, quick search, filters, and vehicle selection read from backend API endpoints backed by PostgreSQL.
- Preserve the source workbook's agreed column names/order in the export template. Export all rows or a selected subset, and include source/price metadata only in the agreed columns/sheets.
- Export is read-only with respect to the database. Generating an Excel file never writes changes back to the catalog.
- Keep the current Excel-based catalog available until the database import has been reconciled and the API-driven site passes parity checks. Do not switch the public site to an empty/incomplete database.

## 6. Delivery sequence

### Phase A — schema and data contracts
- Add price-observation, import-run, and candidate-review structures.
- Add constraints and indexes for idempotency, exact source references, active observations, and efficient catalog filtering.
- Add schema regression tests and document the migration path.

### Phase B — import pipeline
- Inspect and map the actual workbook.
- Build a repeatable, dry-run-first workbook importer.
- Add source adapter interfaces and a tested Autohome adapter; initially keep automatic writes disabled until matching quality is demonstrated.

### Phase C — backend API and export
- Add paginated catalog endpoints, modification detail, source/price history, and admin review endpoints with explicit authorization.
- Add on-demand Excel export from database records using the agreed template.
- Add integration tests against disposable PostgreSQL.

### Phase D — frontend migration
- Replace browser-side workbook parsing with backend API calls.
- Add the export button and loading/error feedback.
- Preserve catalog ordering and display rules.
- Keep the legacy source as fallback until verified cutover.

### Phase E — deployment and scheduled refresh
- Provision a dedicated TKS database and secrets only after the target environment is confirmed.
- Configure weekly refresh, monitoring, and failure notifications.
- Run reconciliation and end-to-end tests before switching the live site.

## 7. Safety and acceptance criteria

- No changes to the legacy workbook as part of import.
- No use of the unrelated Neon project `Crypto`.
- No production database writes, secret changes, public deployment, or live-site cutover without explicit approval.
- A successful migration must reconcile source row counts, unique modification counts, field values, and source links; unexplained losses block cutover.
- Excel export must be reproducible, follow the agreed workbook format, and not mutate database state.
- Catalog search and pagination must work without loading the full catalog into the browser.
