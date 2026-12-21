# Vehicle catalog data source

The single canonical catalog source for the TKS website is:

- `frontend/public/catalog/vehicles.csv`

The website page «Каталог» reads this file directly. Update vehicle records in this CSV; do not maintain a parallel Excel or JSON catalog.

## Data rules

- One row represents one vehicle modification.
- Keep the documented column order and field names in the CSV header.
- Preserve direct Autohome configuration/series links in `source_url`.
- Use `verification_status` to distinguish verified records from records requiring review.
- Use an em dash only for values that are not applicable or are not available in the source; do not invent technical values.
- Keep brand/model/modification keys unique.

## Website behavior

The frontend loads `frontend/public/catalog/vehicles.csv` at runtime. Search, filtering, sorting, and vehicle cards are generated from the current CSV contents.

The website must be rebuilt and published after changes to the frontend code. CSV-only changes are served as a static asset after the repository's site publication workflow runs.
