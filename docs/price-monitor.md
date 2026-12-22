# TKS Price Monitor

## Purpose and boundary

The Price Monitor tracks changing prices on Autohome configuration pages. It is separate from the technical catalog audit and never writes to `frontend/public/catalog/vehicles.csv`.

- Coverage comes from the current catalog CSV and its `source_url` values.
- Crawl unit: one request per unique Autohome URL, not one request per catalog row.
- Schedule: weekly, Monday 02:30 UTC from `main`; manual `workflow_dispatch` is also available on the default branch.
- Evidence: only a clearly labelled Autohome manufacturer/official price row is accepted.
- First successful observation creates a baseline. Later changes create events with old/new page-level price snapshots, timestamp, URL and linked catalog rows.
- A page-level change is a review signal only; it does not automatically identify the exact English-named trim.
- Missing values, blocked pages and parser ambiguity are errors, never zero prices.
- The monitor never edits the catalog.

## Storage

- `data/price-monitor/state.json` — latest successful snapshot and last check/error status per URL.
- `data/price-monitor/changes.jsonl` — append-only price-change events.
- GitHub Actions job summary — per-run report.

The first successful run is a baseline, not a price-change alert. On access blocks, robots.txt denial, changed page structure or missing labelled price rows, the URL is reported as an error and the previous successful snapshot is retained.

## Request discipline

The script uses an identifying User-Agent, HTTPS only, a 1.2-second delay, bounded retries and a 25-second timeout. HTTP 403/429 stops further requests in that run. It does not use CAPTCHA solving, proxy rotation, stealth browsing or other access-control bypasses. robots.txt is checked before crawling.

## Chat catalog-audit policy

Chat-based catalog checks cover only vehicle identity and stable or infrequently changing technical/configuration data:

- brand, model, generation and trim/modification names;
- model year and listing-date identity;
- powertrain and engine/fuel labels;
- engine and electric-motor outputs, system power and 30-minute power;
- electric range and other technical characteristics;
- LiDAR presence/model;
- whether the Autohome source URL contains the corresponding trim/configuration table.

Routine chat audits do **not** re-check or reconcile prices. Price changes belong to this module. If a technical audit incidentally exposes a price discrepancy, note it for the Price Monitor/manual review; do not restart price validation inside the technical audit.

## GitHub Actions schedule and operational status

The workflow is now present on `main`, the repository default branch. Its weekly schedule (Monday 02:30 UTC) and manual dispatch are enabled. The live Autohome extraction has **not yet been smoke-tested**. The first run should be treated as a baseline only where extraction succeeds; blocked or unparseable pages remain explicit errors. Do not treat the monitor as fully operational until a manual smoke test confirms extraction from live pages.

## Acceptance criteria

1. Parser unit tests pass.
2. A manual smoke test on a few URLs confirms extraction from live Autohome pages.
3. A full run parses source pages without bypassing access controls.
4. State and events are committed on the working branch.
5. A second unchanged run reports no price changes.
6. A controlled fixture/change test emits an event while leaving `vehicles.csv` untouched.
