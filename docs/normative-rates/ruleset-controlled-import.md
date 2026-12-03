# Controlled import of legal rulesets

**Applies to:** `data/rulesets/*.json` and PostgreSQL `import_rule_sets`  
**Current package:** `ru-personal-import-2026-12-01`  
**Current state:** candidate package; no production loading is authorized.

## Non-negotiable states

1. A JSON package in Git is a review artifact, not a database seed.
2. Imported rows start as `draft`. Import must never set `verified`.
3. A ruleset may become `verified` only after a separate human legal review, source/date
   validation, arithmetic review, and explicit approval.
4. No automatic fallback to hard-coded rates or fixture values is permitted.
5. No production database write, migration, seed, or deployment is part of this procedure.

## Stage A — static preflight (read-only)

For every ruleset in the package, verify:

- unique `packageId` and unique (jurisdiction, ruleCode, powertrainType, effectiveFrom);
- supported `schemaVersion` and a registered validator for `ruleCode`;
- `status = candidate` at package level and `status = draft` for every ruleset;
- `productionLoadAllowed = false`;
- valid jurisdiction, powertrain, date range, HTTPS legal source, and source-check date;
- complete, strictly ascending brackets with exactly one open-ended final bracket;
- no overlaps between active verified date ranges for the same jurisdiction/rule/powertrain;
- expected row counts and arithmetic boundary cases for every table;
- source package checksum recorded in the review log.

Any failure aborts preflight. Do not repair a legal rate by guessing; return it to normative
research.

## Stage B — database dry-run (read-only)

The importer must expose a dry-run mode that:

- reads and validates the package without writing;
- checks the target schema and required columns;
- reports existing matching rows and effective-date conflicts;
- reports the exact rows that would be inserted or updated;
- confirms every proposed row would be written as `draft`;
- emits a deterministic package checksum and a machine-readable report.

Dry-run must not open a write transaction or issue INSERT, UPDATE, DELETE, or DDL.

## Stage C — controlled draft import (not production-authorized)

Only after explicit approval for the target environment:

- import in one transaction;
- use a unique package identifier/checksum to prevent duplicate imports;
- write only `draft` rows;
- persist the source URL, source checked date, effective dates, package identifier,
  checksum, and reviewer/import metadata;
- reject any attempt to overwrite a `verified` row;
- rollback the entire transaction on any validation or persistence error;
- return inserted row IDs and a reconciliation report.

This stage must first be tested against a disposable non-production database. No live database
connection is configured or used by the current TKS task.

## Stage D — independent verification and promotion

Promotion is a separate operation and must not be bundled into import:

- compare each stored JSON payload with the reviewed source package;
- independently recalculate boundary examples and sample vehicles;
- verify source URLs and the effective date range;
- confirm no overlapping verified rulesets can apply;
- record reviewer identity, approval timestamp, package checksum, and review notes;
- promote only the explicitly approved ruleset rows from `draft` to `verified`.

The application already selects only unique, date-effective `verified` rulesets and fails
closed on missing, overlapping, or malformed data. Preserve this behavior.

## Current implementation boundary

Implemented in the working branch:

- deterministic candidate-package preflight, including full tariff payload validation through the same validator used by the production ruleset reader;
- read-only database dry-run, including required-column checks, package/checksum reconciliation, and effective-period conflict detection;
- migration `0006_ruleset_package_import_audit.sql` for package/checksum provenance;
- transactional draft importer `importRulesetPackageAsDraft`, with advisory locks, overlap rejection, idempotency checks, and draft-only inserts;
- automated tests for preflight, dry-run, transactional behavior, rollback signaling, and idempotency.

The importer requires a caller-supplied transaction runner that binds all queries to one PostgreSQL transaction. The repository currently has only an injected query executor; no concrete transaction adapter is configured. The migration has not been executed against any database. No package has been imported, and no ruleset has been promoted to `verified`.

Do not describe the candidate JSON as loaded, verified, or production-ready until the migration and importer have been separately reviewed and tested against a disposable non-production database, followed by independent legal approval.
