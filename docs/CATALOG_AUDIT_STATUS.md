## Mercedes-Benz — C-Class L first audit batch — 2026-12-28

### Model family inventory (Autohome / Beijing Benz)
- Autohome manufacturer directory classifies C-Class under **Beijing Benz**, separately from imported Mercedes-Benz models and Fujian Benz MPVs.
- Model years present in the C-Class history include 2022, 2023, 2024, 2025 and 2026.
- 2022: trim comparison shows C 200 L and C 260 L family, including 4MATIC and sport/night variants; 1.5T, gasoline + 48V mild hybrid. The indexed comparison table exposes 1496 mL, 125 kW (C 200 L) and 150 kW (C 260 L), with listing dates from 2022.09 and subsequent 2023 refreshes.
- 2023: C 200 L / C 260 L family with multiple refreshes; indexed comparison exposes 1.5T / 1496 mL, 125 or 150 kW, gasoline + 48V, listing dates 2022.09–2023.07.
- 2024: series-level comparison includes C 200 L and C 260 L variants, including several refreshes and 4MATIC. The series source is https://car.autohome.com.cn/config/series/588-19453.html.
- 2025: series-level comparison includes C 200 L and C 260 L variants. An exact config page for 2025 facelift C 260 L is https://car.autohome.com.cn/config/spec/71972.html; its indexed comparison lists 1.5T / 1496 mL / 150 kW for C 260 L and 125 kW for C 200 L, gasoline + 48V, listing 2024.09–2025.02.
- 2026: current series comparison https://car.autohome.com.cn/config/series/588.html lists six 2026 C 200 L / C 260 L variants. Autohome's 2025-11-14 launch report says the 2026 C-Class switches to 2.0T engines; do not carry forward the prior 1.5T figures into 2026. Exact 2026 individual config IDs still need to be extracted and directly verified.

### Exact individual page verification
- 2022 C 260 L Sport: https://car.autohome.com.cn/config/spec/50915.html — search index confirms exact trim and 1.5T / 1496 mL / 150 kW, gasoline + 48V; direct open returns an internal error.
- 2023 C 200 L Sport: https://car.autohome.com.cn/config/spec/58328.html — search index exposes the comparison table and technical data for all 14 trims; direct open returns only title/filter and “no matching configurations”, not the populated table.
- 2025 facelift C 260 L: https://car.autohome.com.cn/config/spec/71972.html — search index exposes the comparison table; direct open returns only title/filter and “no matching configurations”.
- The exact 2024 and 2026 individual IDs remain to be resolved. Series comparisons establish candidate trims and expected data, but are not a substitute for a populated exact individual page.

### Batch result
- C-Class L family and 2022–2026 year coverage are mapped at model-family level.
- No C-Class row added: direct individual pages do not currently expose populated configuration tables under the required verification standard.
- Do not re-audit prices. Continue with exact individual pages and then move through E-Class L and remaining Beijing Benz families.

Sources:
- Autohome local-manufacturer directory: https://car.autohome.com.cn/AsLeftMenu/As_LeftListNew.ashx?brandId=36+&fctId=152+&seriesId=0&typeId=1+
- C-Class history and trim list: https://www.autohome.com.cn/588/sale.html
- C-Class 2022/2023/2025 individual config pages and 2024/2026 series links above.
- 2026 engine change announcement: https://www.autohome.com.cn/news/202511/1310455.html

Status: **Mercedes-Benz audit in progress**. Catalog unchanged.

---

# Mercedes-Benz — audit start — 2026-12-28

## Scope and production evidence

Mercedes-Benz is now the active brand audit after the user explicitly approved moving on from the unresolved Land Rover source-page issue. Land Rover findings remain recorded above; no claim of Land Rover completeness is made.

The canonical catalog currently contains no Mercedes-Benz rows (checked at the starting commit for this audit). The audit scope is China-built Mercedes-Benz passenger vehicles and passenger-car derivatives from model years 2022 onward. Imported Mercedes-Benz models are excluded unless separate China-local production evidence is found. Fujian Benz passenger MPVs will be assessed separately from Beijing Benz passenger cars; commercial-only derivatives are out of catalog scope.

### Confirmed China production entities and model families

- **Beijing Benz (BBAC):** Mercedes-Benz's official global production-network page identifies local production in Beijing and lists the 2025/2026 production portfolio: C-Class L, E-Class L, A-Class L, CLA L, GLA, GLB, GLC L, Mercedes-AMG A 35 L, EQA, EQB, EQE and EQE SUV. Official page: https://group.mercedes-benz.com/unternehmen/produktion/produktionsnetzwerk/produktionsnetzwerk-peking.html
- **BBAC current model confirmation:** the BBAC corporate profile currently identifies seven operating locally produced models: electric GLC, electric CLA, GLE L SUV, CLA, E-Class, GLC SUV and C-Class. Official page: https://www.bbac.com.cn/EN/AboutEN/CorEn/default.html
- **Fujian Benz:** BAIC Motor's 2025 annual report confirms production of Mercedes-Benz V-Class and New Vito passenger-oriented MPV products at Fujian Benz. Source: https://www.baicmotor.com/Uploads/file/20260527/20260527154414_79541.pdf
- **Electrified and PHEV families requiring year-by-year confirmation:** C-Class New Energy, E-Class New Energy, GLC New Energy, CLA New Energy, EQE, EQA, EQB and EQE SUV. Autohome's Beijing Benz brand directory lists these families, but each model-year/trim must still be matched to local production and exact configuration pages: https://car.autohome.com.cn/AsLeftMenu/As_LeftListNew.ashx?brandId=36+&fctId=152+&seriesId=0&typeId=1+

### Initial Autohome configuration leads

- E-Class 2026 series comparison: https://car.autohome.com.cn/config/series/197.html — 2026 E 260 L / E 300 L gasoline + 48V mild-hybrid trims; the extracted page lists 12 trim variants and listing dates in 2026.04–2026.12.
- E-Class 2025 comparison: https://car.autohome.com.cn/config/series/197-21439.html — 2025 E 260 L / E 300 L gasoline + 48V mild-hybrid variants.
- E-Class 2024 comparison: https://car.autohome.com.cn/config/series/197-19244.html — 2024 E 260 L / E 300 L gasoline + 48V mild-hybrid variants.
- C-Class 2026 series comparison: https://car.autohome.com.cn/config/series/588.html — six 2026 C 200 L / C 260 L variants.
- C-Class 2025 comparison: https://car.autohome.com.cn/config/series/588-21291.html — 2025 C 200 L / C 260 L variants.
- C-Class 2024 comparison: https://car.autohome.com.cn/config/series/588-19453.html — 2024 C 200 L / C 260 L variants.
- AMG A 35 L exact 2024 page: https://car.autohome.com.cn/config/spec/62451.html — 2024 AMG A 35 L 4MATIC and facelift variant, gasoline + 48V mild hybrid, 2.0T / 225 kW, listing 2023.10 and 2024.03.

These are initial family/configuration leads, not a completed catalog audit. Autohome series pages currently expose comparison tables but may show a live filter state of “no matching configurations”; individual exact configuration pages must be checked before any catalog row is added. No prices are to be re-audited in the technical chat audit.

## Next audit sequence

1. Reconcile 2022–2026 Beijing Benz domestic ICE/48V families: C-Class L, E-Class L, A-Class L, CLA L, GLA, GLB, GLC L, A 35 L and GLE L.
2. Reconcile Beijing Benz electrified/PHEV families by year: EQA, EQB, EQE, EQE SUV, EQC (only years with actual local production), C-Class New Energy, E-Class New Energy, GLC New Energy, CLA New Energy and electric GLC/CLA.
3. Reconcile Fujian Benz passenger MPVs: V-Class and VLE; assess passenger Vito trims separately and exclude commercial-only versions.
4. Find and directly verify each exact Autohome individual configuration page and populated technical table. Do not insert rows from series-only comparison tables or search-index extracts.
5. Save each audit batch here, then perform brand-wide reconciliation against Autohome's local-manufacturer directory.

Status: **Mercedes-Benz audit in progress**. No catalog rows added in this start batch.

---

## Land Rover — 2026 petrol / 48V mild-hybrid page follow-up — 2026-12-28 (batch 4)

This pass continued the current imported petrol/48V families and checked exact Autohome configuration pages for the 2026 trim groups. No price fields were audited or changed.

- **Range Rover Sport 2026:** exact page https://car.autohome.com.cn/config/spec/77013.html search-index extraction exposes the full four-trim comparison: 360PS S, 400PS Dynamic SE, 400PS AB and 4.4 V8 SV; all listed 2026.03, gasoline + 48V mild hybrid; 3.0T / 2996 mL / 265 or 294 kW for the six-cylinder trims and 4.4T / 4395 mL / 467 kW for SV. Direct open of the exact page returns an internal error. This is a strong candidate table, but not live-page verification.
- **Discovery 2026:** exact page https://car.autohome.com.cn/config/spec/77270.html is identified as 360PS S; search-index result reports no matching configurations, and direct open returns an internal error. The series table lists three 360PS trims; all remain pending.
- **Defender 2026:** series page https://car.autohome.com.cn/config/series/256.html exposes the 2026 trim family (13 configurations, including 90/110/130, X-Dynamic, special editions and OCTA). Exact pages found include https://car.autohome.com.cn/config/spec/76666.html (110 3.0T X), https://car.autohome.com.cn/config/spec/76667.html (110 3.0T X-Dynamic HSE), and https://car.autohome.com.cn/config/spec/76627.html (110 3.0T Legend). Search-index extracts contain detailed comparison values, but the direct 76666/76667 requests return internal errors and the directly opened 76627 page explicitly reports no matching configurations. Do not treat indexed series comparison as a populated exact live table.
- **Range Rover Velar 2026:** exact page https://car.autohome.com.cn/config/spec/73252.html (250PS S) search-index result reports no matching configurations; direct open returns an internal error. The four-trim family remains pending.
- **Range Rover Evoque L 2026:** existing source inventory still identifies SE and HSE, but the individual-page table is not yet live-verifiable; no change to its pending status.

### Batch 4 conclusion
- This is not a brand-completeness sign-off. The current petrol/48V imported families have identifiable trim inventories, but the direct Autohome pages either suppress the configuration table, return no matching configurations, or fail to open.
- No Land Rover rows were added to `frontend/public/catalog/vehicles.csv`.
- Continue exact-page checks for Range Rover, Defender, Range Rover Sport, Velar and Discovery, then reconcile the domestic CJJLR ICE/PHEV family years 2022+ against the full Autohome brand directory. Land Rover remains **in progress**; Mercedes-Benz remains out of scope until the Land Rover audit is closed.

Sources: exact Autohome URLs above; direct-page checks performed 2026-12-28.

---

## Land Rover — PHEV family follow-up — 2026-12-28 (batch 3)

This pass continued the 2022+ Land Rover family inventory and tested the exact Autohome individual configuration pages discovered for the previously omitted plug-in hybrid families. No price fields were audited or changed.

### Exact PHEV pages found; direct-page verification remains blocked

- **Range Rover Sport New Energy — P510e / P550e**
  - 2023 P510e First Edition: https://car.autohome.com.cn/config/spec/57040.html . Search-index extraction exposes a populated parameter table: 3.0T / 2996 mL / 294 kW ICE, 375 kW system output, 100 km WLTC electric range, listing month 2022.10. The directly opened page does not expose the populated table.
  - 2024 P550e Autobiography: https://car.autohome.com.cn/config/spec/65825.html . Search-index extraction exposes a populated table: 3.0T / 2996 mL / 294 kW ICE, 160 kW electric motor, 404.5 kW system output, 112 km WLTC electric range, listing month 2023.11. The directly opened page explicitly reports no matching configurations.
  - 2025 P550e Autobiography: https://car.autohome.com.cn/config/spec/69148.html . Search-index extraction exposes electric motor and system values (160 kW motor; 404.5 kW system output; 112 km WLTC range); direct page explicitly reports no matching configurations.
  - Result: exact trims and indexed technical values mapped, but none currently qualifies for insertion under the live populated individual-page rule.

- **Range Rover New Energy — P440e**
  - 2023 P440e Autobiography LWB: https://car.autohome.com.cn/config/spec/53950.html . Search-index extraction exposes 3.0T / 2996 mL / 323.5 kW ICE and 2022.09 listing month. Direct page explicitly reports no matching configurations; motor/system values are incomplete in the indexed extract.
  - Result: pending; no row.

- **Defender New Energy — 110 P400e**
  - 2022 110 P400e: https://car.autohome.com.cn/config/spec/52966.html .
  - 2023 110 P400e: https://car.autohome.com.cn/config/spec/55866.html .
  - 2023 facelift 110 P400e SE: https://car.autohome.com.cn/config/spec/58547.html .
  - Search-index extracts expose 2.0T / 1997 mL / 221 kW ICE, 297 kW system output, 143 PS motor and 51 km NEDC electric range; 2023 series comparison identifies both standard and facelift SE trims with listing months 2022.03 and 2022.08. Direct individual pages do not currently expose the populated parameter table (and the 2023 pages show no matching configurations).
  - Result: trim inventory expanded to three exact pages; pending for catalog entry.

- **Range Rover Evoque L New Energy — P300e**
  - 2022 P300e: https://car.autohome.com.cn/config/spec/56133.html .
  - 2023 P300e: https://car.autohome.com.cn/config/spec/61838.html .
  - Search-index extract for 2023 exposes 1.5T / 1498 mL / 147 kW ICE, 109 PS electric motor, 227 kW system output and 52 km WLTC range; listing month 2023.03. Direct pages do not expose the populated parameter table. The 2022 exact page likewise remains unverified from its live table.
  - Result: both 2022 and 2023 individual pages mapped; pending.

- **Discovery Sport New Energy — P300e**
  - 2023 exact page: https://car.autohome.com.cn/config/spec/62168.html . It identifies the 1.5T P300e trim but the live page reports no matching configurations.
  - 2024 model-year series comparison: https://car.autohome.com.cn/config/series/5828-19482.html . Search-index extraction shows 2024 1.5T P300e, listed 2023.07, with 53 km WLTC range, 227 kW system output, 1.5T 200 PS engine and 109 PS electric motor. This is a series page, not an exact individual configuration page; the individual ID is still unresolved.
  - Result: 2024 family confirmed but no eligible exact individual page; no row.

### Batch 3 conclusion
- This pass found and mapped the missing PHEV families and exact pages, but the live Autohome pages continue to suppress the populated tables. Search-indexed tables are evidence for candidate identity and technical values only; they do not meet the strict publication rule.
- No Land Rover rows were added to `frontend/public/catalog/vehicles.csv`.
- Continue with the unresolved petrol/48V mild-hybrid individual trims and complete the brand-wide model-year reconciliation. Land Rover remains **in progress**; do not start Mercedes-Benz.

Sources are the exact Autohome links recorded above; direct-page checks were performed on 2026-12-28.

---

# TKS Catalog Audit Status

## Land Rover — follow-up source audit — 2026-12-28 (batch 2)

### Range Rover Sport (揽胜运动), 2026 — individual-page follow-up
- Located the exact model-detail page for **400PS AB**: https://www.autohome.com.cn/spec/77015/ . It confirms 3.0T, 294 kW / 400 PS and 48V mild-hybrid powertrain, but it is a vehicle-detail page, not a populated configuration comparison.
- The populated configuration comparison at https://car.autohome.com.cn/config/spec/77014.html lists all four 2026 trims side by side, including 400PS AB and 4.4 V8 SV. It exposes listing month 2026.03, engine sizes and outputs: 3.0T / 2996 mL / 294 kW for AB; 4.4T / 4395 mL / 467 kW for SV. The same table is exposed from https://car.autohome.com.cn/config/spec/77013.html.
- The dedicated SV configuration page https://car.autohome.com.cn/config/spec/77016.html explicitly returns “无符合条件车型”. AB’s dedicated /config/spec/77015.html page has not been verified as a populated table (the discovered 77015 is a /spec/ vehicle-detail page). Under the strict exact-individual-page rule, keep AB and SV pending for catalog entry despite their data appearing in comparison tables.
- Result: exact model identity and table values mapped; no rows added.

### Range Rover Velar (揽胜星脉), 2026 — individual-page follow-up
- Confirmed four 2026 trims on Autohome: **250PS S**, **250PS Dynamic SE**, **250PS AB**, **400PS AB**. The series listing gives 2.0T gasoline variants and one 3.0T gasoline + 48V mild-hybrid variant.
- Exact configuration pages identified:
  - 250PS S — https://car.autohome.com.cn/config/spec/73252.html
  - 250PS Dynamic SE — https://car.autohome.com.cn/config/spec/73253.html
  - 250PS AB — https://car.autohome.com.cn/config/spec/73254.html
  - 400PS AB — https://car.autohome.com.cn/config/spec/73255.html
- The 73252 and 73253 pages explicitly report no matching configurations. The 73255 page likewise reports no matching configurations. The search-indexed content for the 73254 page exposes a populated four-trim comparison table, including engine displacement, power, powertrain and listing date; however, the live page extraction did not preserve the table. This is sufficient to retain 250PS AB as a promising exact-page candidate, but not to publish catalog data until the source can be re-opened with the populated table directly verifiable.
- Series/model overview: https://ai.autohome.com.cn/series/4316 ; configuration comparison candidate: https://www.autohome.com.cn/config/spec/73254.html .
- Result: source mapping completed; no rows added. Keep Velar trims pending, with 250PS AB prioritized for re-verification.

### Range Rover Sport / Velar checkpoint
- No changes to `frontend/public/catalog/vehicles.csv`.
- Continue only with unresolved source evidence; do not repeat the already completed Defender, Range Rover, or Discovery checks without new source changes.


## Land Rover — follow-up source audit — 2026-12-28

### Discovery (发现), 2026
- Confirmed three current trims: 360PS S, 360PS 双辉版 and 360PS 山风版. Autohome AI series parameter page exposes a populated comparison with 219 parameters, including 3.0L engine displacement, 265 kW / 360 PS, gasoline + 48V mild-hybrid powertrain and listing date 2026-04-10.
- Exact individual pages identified: https://www.autohome.com.cn/spec/77270/ ; https://car.autohome.com.cn/config/spec/77269.html ; https://car.autohome.com.cn/config/spec/77268.html .
- Individual configuration pages do not expose populated trim tables: the indexed page for 77270 reports no matching configurations; live pages 77269 and 77268 explicitly show “无符合条件车型”. Series-level comparison is not sufficient for catalog entry under the audit rule.
- Result: Discovery source mapping completed; no rows added. Keep all three trims pending until Autohome provides populated exact individual configuration tables.

### Range Rover Sport (揽胜运动), 2026 — partial source mapping
- Current model listing exposes four 2026 trims: 360PS S, 400PS Dynamic SE, 400PS AB and 4.4 V8 SV. A separate 2027 trim is not part of this 2026 batch.
- Exact individual configuration references found: 360PS S — https://car.autohome.com.cn/config/spec/77013.html ; 400PS Dynamic SE — https://car.autohome.com.cn/config/spec/77014.html ; 4.4 V8 SV — https://car.autohome.com.cn/config/spec/77016.html . The AB individual reference has not yet been established.
- The indexed 77013 and 77014 pages contain populated comparison tables for all four 2026 trims, with listing month 2026.03, gasoline + 48V mild-hybrid labels, engine sizes and power outputs. The 77016 page currently reports no matching configurations. Because an exact individual page for AB is not established and the SV page is blank, this batch is not yet eligible for catalog entry.
- Result: partial source mapping only; no rows added.

Sources:
- Discovery AI comparison: https://ai.autohome.com.cn/series/802/params
- Discovery series page: https://car.autohome.com.cn/config/series/802.html
- Range Rover Sport AI comparison: https://ai.autohome.com.cn/series/850/params
- Range Rover Sport exact pages: https://car.autohome.com.cn/config/spec/77013.html ; https://car.autohome.com.cn/config/spec/77014.html ; https://car.autohome.com.cn/config/spec/77016.html


Branch: `main`
Source of truth: `frontend/public/catalog/vehicles.csv`

This file is the persistent audit checkpoint. Update it after each audit batch so completed work is not repeated and unresolved items remain visible.

## Land Rover — initial source audit — 2026-12-27

- The canonical catalog currently contains no Land Rover rows (2,240 total data rows; 22 columns). No vehicle rows were added in this pass.
- The first source survey covered these Autohome China model families:
  - **Defender (路虎卫士), 2026:** series comparison exposes 13 trims. Exact individual pages checked include specs 76668, 76669, 76674 and 76675. The live individual-page responses expose the trim heading/filter metadata but not a populated configuration table; series-level values are not sufficient for adding rows.
  - **Range Rover (揽胜), 2026:** series comparison exposes 10 2026 trims plus one 2027 trim, with listing dates, body styles and power outputs. Individual spec references 76564, 76565 and 76567 were identified in search-indexed content, but the live page responses did not expose the populated table. No rows added.
  - **Discovery (发现), 2026:** Autohome AI parameter page exposes three trims and a populated series-level parameter comparison; an exact individual /config/spec/ page for each trim has not yet been verified. Pending.
  - **Range Rover Sport (揽胜运动), 2026:** Autohome AI parameter page exposes four 2026 trims (plus a 2027 model). Exact individual configuration pages have not yet been verified. Pending.
  - **Range Rover Velar (揽胜星脉), 2026:** Autohome AI model page exposes four trims. Exact individual configuration pages have not yet been verified. Pending.
  - **Range Rover Evoque L (揽胜极光L), 2026:** model page lists SE and HSE trims, but the parameter page currently reports zero matching configurations. Pending.
  - **Discovery Sport (发现运动):** current model page surfaces mainly 2022–2023 used-model entries; no current 2026 trim table was confirmed in this pass.
- Source links:
  - Defender series: https://car.autohome.com.cn/config/series/256.html
  - Defender individual pages: https://www.autohome.com.cn/config/spec/76668.html ; https://car.autohome.com.cn/config/spec/76669.html ; https://car.autohome.com.cn/config/spec/76674.html ; https://car.autohome.com.cn/config/spec/76675.html
  - Range Rover series: https://car.autohome.com.cn/config/series/69.html
  - Range Rover individual pages: https://car.autohome.com.cn/config/spec/76564.html ; https://car.autohome.com.cn/config/spec/76565.html ; https://car.autohome.com.cn/config/spec/76567.html
  - Discovery parameter table: https://ai.autohome.com.cn/series/802/params
  - Range Rover Sport parameter table: https://ai.autohome.com.cn/series/850/params
  - Velar model page: https://ai.autohome.com.cn/series/4316
  - Evoque L parameter page: https://ai.autohome.com.cn/series/3521/params
  - Discovery Sport model page: https://ai.autohome.com.cn/series/5536
- Status: **Land Rover audit in progress**. Next pass must resolve exact individual configuration pages for the identified model families, then inspect populated tables for trim identity, listing date and stable technical specifications. Do not add rows from series-level tables alone.
- Catalog file was not modified; no prices or technical values were changed.




## Current main-branch checkpoint — 2026-12-22

- The canonical catalog file `frontend/public/catalog/vehicles.csv` is already present in `main`; its blob is identical to the file on the former working branch.
- The catalog contains 1,866 data rows and 21 columns. The final Volvo XC40 2023 B3 review recorded 1,866 verified rows and zero `needs_review` rows.
- This journal is now maintained on `main`. Historical branch names and commit SHAs in older sections describe the state at the time and are not current branch instructions.
- The Price Monitor implementation and its operating documentation have been transferred to `main`. Its weekly schedule is enabled there; live extraction has not yet been smoke-tested. The monitor must never edit `vehicles.csv`.

## Division of responsibilities — effective 2026-12-21

### Chat-based catalog audit
The chat audit checks only vehicle identity and stable or infrequently changing data:
- brand, model, generation and trim/modification names;
- model year and listing-date identity;
- powertrain and engine/fuel labels;
- engine and electric-motor outputs, system power and 30-minute power;
- electric range and other technical characteristics;
- LiDAR presence/model;
- whether the Autohome source URL actually contains the corresponding trim/configuration table.

Routine chat audits do not re-check, reconcile or update prices. Historical price notes remain historical evidence only; current price monitoring belongs to the separate Price Monitor. If a technical audit incidentally notices a price discrepancy, flag it for the Price Monitor/manual review and continue the technical audit without reopening price validation.

### Price monitoring
The Price Monitor owns weekly price observations, comparison with the prior observation, change history and error reporting. It does not write to `vehicles.csv`. A detected page-level change is not sufficient to update a specific trim: exact trim-to-price mapping must be confirmed separately before any catalog edit.

## Audit workflow

For every model:
1. Read the current rows from `vehicles.csv`.
2. Open the Autohome model/configuration page and verify the actual trim table for trim names, model years/listing dates and stable technical specifications, not only the page title. Do not re-check prices in the chat audit.
3. Compare the source table with every corresponding catalog row.
4. Record the source URL, result, exact rows/fields changed, and commit SHA.
5. Mark unresolved facts as pending; do not guess.
6. Re-fetch the CSV after edits, validate CSV structure/column count, and check GitHub Actions for the resulting commit.

A model marked **checked** should not be re-audited without a reason (new model year/configuration, changed source page, reported discrepancy, or a wider scheduled revalidation).

## Completed audit batches

### AITO M5 — checked
- Model years reviewed: 2022–2025.
- Autohome configuration sources:
  - 2022: https://www.autohome.com.cn/config/spec/53200.html
  - 2023: https://www.autohome.com.cn/config/spec/62497.html
  - 2024: https://www.autohome.com.cn/config/spec/67787.html
  - 2025: https://www.autohome.com.cn/config/spec/72006.html
- Trim names, prices and model-year alignment reviewed; no further trim/price mismatch identified in the reviewed rows.
- LiDAR values updated for 6 rows:
  - 2024: `126-line LiDAR` (3 trims).
  - 2025: `192-line LiDAR` (3 trims).

### Lynk & Co 03 / 03+ — checked for reviewed years
- 03 2026: https://www.autohome.com.cn/config/spec/76640.html
- 03+ 2026: https://www.autohome.com.cn/config/spec/75343.html
- 03+ 2025: https://www.autohome.com.cn/config/spec/70418.html
- 03+ 2023: https://www.autohome.com.cn/config/spec/59705.html
- 03+ 2022: https://www.autohome.com.cn/config/spec/52081.html
- 2025 performance-kit page: https://www.autohome.com.cn/config/spec/70374.html
- Reviewed trim/price/year alignment; no catalog edits were required in this pass.

### Geely — broad model batch checked
Reviewed model rows included Xingrui, Xingyue L, Boyue L, Haoyue L, ICON, Boyue, Binyue, Cowboy, Galaxy E5, Emgrand and Panda.
- Prior audit/fix commit: `8c6bf7e2acfb7aa55c8d0716ae791e484e6ce255`.
- This is a recorded completed batch, not a claim that every future Geely model year is permanently verified.

## Recent specification corrections

### Li Auto — LiDAR batch updated
The following catalog rows were updated from Autohome trim/configuration tables:
- L6 2024 Max: `AT128 LiDAR (128-line)`.
- L6 2025 Max and Pro Smart Refresh: `ATL LiDAR (116-line)`.
- L8 2023 Max and 2024 Max/Ultra: `AT128 LiDAR (128-line)`.
- L8 2025 Max/Pro/Ultra Smart Refresh: `ATL LiDAR (116-line)`.
- L9 2025 Pro/Ultra Smart Renewal: `ATL LiDAR (116-line)`.
- i8 2025 and 2026 reviewed trims: `ATL LiDAR (116-line)`.

Autohome references:
- L6 2024: https://www.autohome.com.cn/config/spec/59697.html
- L6 2025: https://www.autohome.com.cn/config/spec/72753.html and https://www.autohome.com.cn/config/spec/71985.html
- L8 2023: https://www.autohome.com.cn/config/spec/59219.html
- L8 2024: https://www.autohome.com.cn/config/spec/66846.html and https://www.autohome.com.cn/config/spec/66412.html
- L8 2025: https://www.autohome.com.cn/config/spec/72992.html
- L9 2025: https://www.autohome.com.cn/config/spec/72993.html and https://www.autohome.com.cn/config/spec/71988.html
- i8 2025: https://www.autohome.com.cn/config/spec/74102.html
- i8 2026: https://www.autohome.com.cn/config/series/7727.html

### Additional Li Auto corrections — 2026 ATL-P
- Li L8 2026 Ultra and Livis: changed from generic `Lidar` to `ATL-P LiDAR`; Autohome AI configuration table lists HESAI and model ATL-P for both trims: https://ai.autohome.com.cn/series/6910/params
- Li i6 2026 AWD Standard and RWD Standard: changed from generic `Lidar` to `ATL-P LiDAR`; Autohome's comparison table lists HESAI ATL-P for both versions: https://www.autohome.com.cn/config/spec/79134.html
- Catalog commit: `17482fdd60638a2c4f7a53b4cedae9597922e9a5`.

## Pending — do not mark complete until source table confirms

- Li Auto L9 2026 Ultra: exact LiDAR model remains pending. Autohome confirms the trim and LiDAR presence, and the supplier confirms HESAI hardware, but the exact Ultra model is not stated in the accessible Autohome table or the supplier's L9 announcement. Keep generic `Lidar` until exact model is confirmed.
- Li Auto i6 2025: resolved using HESAI's official 2025-09-26 product announcement confirming ATL; both 2025 Standard rows now read `ATL LiDAR` (line count not stated, so no line count was added).
- Li Auto i9 2026: resolved using HESAI's official announcement confirming one standard ATL-P LiDAR; optional FTX units are not standard and are not included in the catalog value.
- Li Auto MEGA 2026: resolved using HESAI's official 2026-09-03 announcement: standard hardware is one ATL-P forward LiDAR plus three FTX solid-state LiDAR units; catalog now reads `ATL-P + FTX LiDAR`.
- NIO audit is proceeding in parallel; only the Li Auto L9 2026 Ultra exact LiDAR model remains pending.

## NIO — audit in progress

- Current catalog scope: 113 rows across 9 models — EC6, EC7, ES6, ES8, ES9, ET5, ET5T, ET7 and ET9.
- Initial batch reviewed: 2022 EC6/ES6/ES8 trim and price tables; current 2026 ES8/ES9 official price releases; 2026 ET5/ET5T price references.
- 2022 EC6 and ES6 Autohome configuration pages contain comparison tables with all six battery/trim combinations. Catalog prices align with the published Autohome/NIO price tables; no price correction was required in this initial pass.
- 2022 ES8 Autohome comparison table contains the 10 seating/battery/trim combinations represented in the catalog. Price ranges align with the June 2022 launch table.
- 2026 ES8 five-seat launch pricing aligns with the catalog's 382,800 and 422,800 CNY rows: https://www.nio.com/news/20260709001
- 2026 ES9 launch pricing aligns with the catalog's 498,000 / 558,000 / 628,000 CNY variants: https://www.nio.com/news/20260527001
- 2026 ET5 / existing-generation ET5T price references align with 298,000 / 310,000 / 313,000 CNY: https://www.autohome.com.cn/news/202604/1313301.html

### New NIO model generation discovered — pending Autohome configuration table

- NIO officially launched the all-new ET5T on 2026-12-19 with three trims: Long Range (278,800 CNY), Performance Signature (298,800 CNY), and Contour Edition (318,800 CNY). Deliveries are scheduled for April 2027.
- This is a new generation and must not be confused with the existing 2026 ET5T rows already in the catalog.
- Official announcement: https://www.nio.com/news/20261219001
- Autohome preview confirms a triple-LiDAR sensing suite, but the final Autohome trim/configuration table and exact technical fields have not yet been verified: https://www.autohome.com.cn/news/202612/1319095.html
- Status: pending — do not add or overwrite catalog rows until the Autohome configuration/specification table with exact trims and prices is available.

### NIO remaining audit queue

- Continue full trim-by-trim validation for EC6, EC7, ES6, ES8, ES9, ET5, ET5T, ET7 and ET9: exact Autohome configuration table, trim names, price, sale date/model year, source URL and LiDAR field.
- Verify 2023–2026 rows against their specific configuration tables; the initial 2022 and official 2026 launch-price checks do not constitute a complete model audit.

## Last verified repository state at checkpoint

- Branch head before this checkpoint file: `8c3b0b1c3cc7155f36d944fbdf75aaadc4608e4b`.
- Catalog: 1,861 data rows, 21 columns; CSV line count including header: 1,862.
- Latest catalog commit CI run: https://github.com/olegsh247-stack/TKS/actions/runs/50749442762 — success.
- Recent Li Auto/AITO M5 batch: 22 LiDAR field corrections in total.

### NIO — 2026 LiDAR corrections (catalog updated)

- Reviewed the actual Autohome specification comparison tables for 2026 EC6, ES6, ET5 and ET5T, including the driver-assistance hardware section.
- Updated 12 rows in `vehicles.csv`:
  - EC6 2026 (4 trims): `Seyond Falcon 300-line LiDAR`.
  - ES6 2026 (2 trims): `Seyond Falcon 300-line LiDAR`.
  - ET5 2026 (3 trims): `Seyond Falcon 150-line LiDAR`.
  - ET5T 2026 (3 trims): `Seyond Falcon 150-line LiDAR`.
- Evidence in the Autohome tables:
  - EC6 2026: https://car.autohome.com.cn/config/spec/78193.html — four trim columns, prices 358,000 / 369,800 / 370,000 / 373,000 CNY; Seyond Falcon, 300-line.
  - ES6 2026: https://car.autohome.com.cn/config/spec/76972.html — current 2026 trim comparison, Seyond Falcon, 300-line.
  - ET5 2026: https://car.autohome.com.cn/config/spec/76977.html — 2026 comparison table, Seyond Falcon, 150-line.
  - ET5T 2026: https://car.autohome.com.cn/config/spec/78194.html — 2026 comparison table, Seyond Falcon, 150-line.
- Catalog commit: `e229f7f367d5a6d1be1a2d0bbd97843434beedfc`.
- The model-by-model NIO audit remains in progress; this batch does not certify other model years or models.

### NIO — additional trim-level LiDAR corrections (catalog updated)

- Verified Autohome comparison-table hardware sections and updated 32 more rows:
  - EC6 2025 (4 trims): `Seyond Falcon 300-line LiDAR`.
  - ES6 2025 (3 trims): `Seyond Falcon 300-line LiDAR`.
  - ET7 2023 (3 trims) and 2024 (4 trims): `Seyond Falcon 150-line LiDAR`.
  - ES8 2026 (8 trims): `Seyond Falcon 300-line LiDAR` (three units per Autohome table).
  - ES9 2026 (6 trims): `Seyond Falcon 300-line LiDAR` (three units per Autohome table).
  - ET9 2025: base, Signature and Horizon Special trims use `Seyond Falcon 300-line LiDAR`; First Launch Limited Edition uses `Seyond Falcon 150-line LiDAR`, as shown by the two Autohome comparison tables.
- Autohome sources:
  - EC6 2025: https://car.autohome.com.cn/config/series/5569-22418.html
  - ES6 2025: https://car.autohome.com.cn/config/series/4881-22417.html
  - ET7 2023: https://car.autohome.com.cn/config/series/5264-19162.html
  - ET7 2024: https://car.autohome.com.cn/config/series/5264-20443.html
  - ES8 2026: https://car.autohome.com.cn/config/series/4427-22808.html
  - ES9 2026: https://car.autohome.com.cn/config/series/8509-23496.html
  - ET9 2025: https://car.autohome.com.cn/config/spec/66170.html and https://car.autohome.com.cn/config/spec/71176.html
- Catalog commit: `755b2a66a33ab10474c43a48ed4a29f45bd1ecbf`.
- These are trim-level hardware corrections only; they do not close the full NIO audit.

### NIO — current checkpoint after LiDAR batches

- Across the two NIO LiDAR batches, 44 catalog rows now carry source-confirmed hardware values:
  - 12 rows in commit `e229f7f367d5a6d1be1a2d0bbd97843434beedfc`.
  - 32 rows in commit `755b2a66a33ab10474c43a48ed4a29f45bd1ecbf`.
- CI for the latest catalog commit completed successfully: https://github.com/olegsh247-stack/TKS/actions/runs/50788195645
- 2026 ET9 exact LiDAR configuration remains pending; do not infer it from the 2025 ET9 variants.
- The new-generation All-New ET5T launched on 2026-12-19 remains pending an Autohome trim/configuration table; do not add it yet.
- The full NIO trim-by-trim audit is still open. Confirmed LiDAR corrections do not certify all prices, ranges, power fields, dates or links for every NIO year.

## Latest verified repository state

- Historical branch at that checkpoint: `feature/catalog-github-source`.
- Latest catalog commit: `755b2a66a33ab10474c43a48ed4a29f45bd1ecbf`.
- Latest audit-journal commit before this checkpoint update: `894455ceb38d7d314326fdbaffa9d97852c01c0e`.
- Catalog re-fetched after updates: 1,861 data rows, 21 columns; every parsed row has exactly 21 fields.
- NIO scope remains 113 rows across 9 models.

### NIO — 2025 ET5 / ET5T LiDAR audit (catalog updated)

- Checked the 2025 Autohome configuration comparison tables, including the driver-hardware rows for each listed trim.
- Updated 11 catalog rows from generic `Lidar` to `Seyond Falcon 150-line LiDAR`:
  - ET5 2025: all 5 catalog trims (75/100kWh, Champion Anniversary 75/100kWh, Far Sky Package Limited Edition).
  - ET5T 2025: all 6 catalog trims (75/100kWh Touring, Champion Anniversary 75/100kWh Touring, Dark Shadow Package Limited, Far Sky Package Limited).
- ET5 Autohome comparison table shows all five 2025 trims and the same Seyond Falcon sensor with 150 lines: https://car.autohome.com.cn/config/series/6453-22419.html and https://car.autohome.com.cn/config/spec/73726.html
- ET5T Autohome trim/spec pages confirm Seyond Falcon / Falcon, one unit, 150 lines: https://car.autohome.com.cn/config/spec/73014.html ; https://car.autohome.com.cn/config/spec/73120.html ; https://car.autohome.com.cn/config/spec/75325.html ; https://car.autohome.com.cn/config/spec/75991.html
- Catalog commit: `e2b7705280e60ed8b3fe2017e222b7a917954332`.
- Re-fetched catalog after commit: 1,861 data rows, 21 columns, zero malformed-width rows; NIO remains 113 rows. All 11 targeted 2025 ET5/ET5T rows now contain the exact confirmed value.
- This batch closes only the 2025 ET5/ET5T LiDAR field. It does not certify every other field or NIO model/year.

### NIO — 2023–2024 ET5 / ET5T LiDAR audit (catalog updated)

- Checked the Autohome trim comparison tables for the earlier ET5/ET5T model years and confirmed the driver-hardware rows.
- Updated 6 additional catalog rows from generic `Lidar` to `Seyond Falcon 150-line LiDAR`:
  - ET5 2024: 75kWh and 100kWh (2 rows).
  - ET5T 2023: 75kWh Touring and 100kWh Touring (2 rows).
  - ET5T 2024: 75kWh and 100kWh (2 rows).
- Autohome tables show Seyond / Falcon, one LiDAR unit and 150 lines:
  - ET5 2024: https://car.autohome.com.cn/config/spec/66794.html
  - ET5T 2023: https://car.autohome.com.cn/config/series/7306-19381.html
  - ET5T 2024: https://car.autohome.com.cn/config/series/7306-20441.html
- Catalog commit: `def076027338c73dac2e4d4a56354da09a87506f`.
- Re-fetched catalog after commit: 1,861 data rows, 21 columns, zero malformed-width rows; NIO remains 113 rows. All 6 targeted rows now carry the source-confirmed 150-line value.
- This closes only the LiDAR field for these six 2023–2024 rows. ET5 2022 and other NIO models/years remain open.

### NIO — EC6 / EC7 / ES6 2023–2024 LiDAR audit (catalog updated)

- Checked the Autohome trim tables and confirmed Seyond Falcon LiDAR hardware for 9 rows:
  - EC6 2023: 75kWh and 100kWh — Falcon, 150 lines.
  - EC6 2024: 75kWh and 100kWh — Falcon, 150 lines.
  - EC7 2023: 75kWh, 100kWh and 100kWh First Edition — Falcon, 150 lines.
  - ES6 2024: 75kWh and 100kWh — Falcon, 150 lines.
- Replaced the generic `Lidar` value with `Seyond Falcon 150-line LiDAR` on these 9 rows.
- Autohome configuration evidence:
  - EC6 2023: https://car.autohome.com.cn/config/series/5569-18891.html
  - EC6 2024: https://car.autohome.com.cn/config/spec/66806.html and https://car.autohome.com.cn/config/spec/66807.html
  - EC7 2023 (all three trims in one comparison table): https://car.autohome.com.cn/config/spec/61072.html
  - ES6 2024: https://car.autohome.com.cn/config/spec/66802.html and https://car.autohome.com.cn/config/spec/66803.html
- Catalog commit: `3781e4e2494510b86fca4fdf8a76e12bf33a596a`.
- Re-fetched catalog after commit: 1,861 data rows, 21 columns, zero malformed-width rows.
- This closes only the LiDAR field for the nine listed trims; it does not certify every specification or price in these models.

### NIO — ES8 2023–2024 LiDAR audit (catalog updated)

- Checked the Autohome configuration tables covering all 5 catalog trims for each year.
- Updated 10 rows (2023: 5 trims; 2024: 5 trims) from generic `Lidar` to `Seyond Falcon 150-line LiDAR`.
- Both comparison tables identify Seyond / Falcon, one unit and 150 lines for every listed trim:
  - ES8 2023: https://car.autohome.com.cn/config/spec/61074.html
  - ES8 2024: https://car.autohome.com.cn/config/spec/66798.html
- Catalog commit: `5f57ce20fd0f63510c1d1a14e87220c34316bcf4`.
- Re-fetched catalog after commit: 1,861 data rows, 21 columns, zero malformed-width rows; all 10 ES8 2023–2024 rows now carry the source-confirmed value.
- This closes only the LiDAR field for these 10 rows, not every specification or price.

### NIO — ET7 2022 LiDAR audit (catalog updated)

- Verified the Autohome 2022 ET7 comparison table containing all three trims: 75kWh, 100kWh and 100kWh First Edition.
- The table lists Seyond / Falcon, one unit and 150 lines for all three trims.
- Updated all 3 corresponding catalog rows from generic `Lidar` to `Seyond Falcon 150-line LiDAR`.
- Autohome source: https://car.autohome.com.cn/config/spec/49481.html
- Catalog commit: `d670722dc3f505d04b2251f88431f1b608406214`.
- Re-fetched catalog after commit: 1,861 data rows, 21 columns, zero malformed-width rows; all 3 ET7 2022 rows show the confirmed hardware value.
- The source page's first registration/listing date is 2021.01 while the model-year heading is 2022; catalog model year/date are not changed in this LiDAR-only pass.

### NIO — EC7 2024 LiDAR audit (partial; catalog updated)

- Autohome's 2024 EC7 detailed configuration table lists two 2024 trims: 100kWh and 100kWh Signature Edition. Both show Seyond / Falcon, one LiDAR unit and 150 lines.
- Updated those 2 matching catalog rows to `Seyond Falcon 150-line LiDAR`.
- Source: https://ai.autohome.com.cn/series/6994/params
- The separate Autohome 2024 75kWh spec page exists, but it is not present in the current 2024 detailed comparison table (which lists only the two 100kWh trims). Its continued inclusion and exact hardware value remain pending; do not infer from the other two trims.
- Catalog commit: `dc20e98d9757e8d37d6a849b8f9a37c6722d9d0f`.
- Re-fetched catalog after commit: 1,861 data rows, 21 columns, zero malformed-width rows.

### NIO — remaining legacy LiDAR checks (reviewed; no unsupported hardware changes)

- Reviewed the remaining six generic LiDAR rows: ES6 2023 (2 trims), ET5 2022 (2 trims), EC7 2024 75kWh (1 trim), and ET9 2026 Million Anniversary Limited Edition (1 trim).
- ES6 2023: Autohome's individual spec endpoints `63002` and `63090` currently render without the detailed comparison table. Independent detailed comparison data reports Seyond/Falcon, one unit and 150 lines for both 75kWh and 100kWh trims, but this was not promoted into the catalog because the primary Autohome trim table could not be inspected.
  - Autohome pages: https://car.autohome.com.cn/config/spec/63002.html ; https://car.autohome.com.cn/config/spec/63090.html
  - Independent cross-check: https://www.dongchedi.com/auto/params-carIds-89642-89482
- ET5 2022: Autohome vehicle pages confirm the 2022 75kWh / 100kWh variants, prices and CLTC ranges. Their linked configuration endpoints currently return a shell without the comparison data. Independent detailed specs report one Seyond/Falcon 150-line LiDAR for both trims, but no LiDAR value was changed without the required Autohome table evidence.
  - Autohome configuration pages: https://www.autohome.com.cn/config/spec/53838.html ; https://www.autohome.com.cn/config/spec/55065.html
  - Independent comparison: https://price.pcauto.com.cn/m111267/config.html
- ET9 2026: Autohome's individual configuration page confirms the 2026 Million Anniversary Limited Edition, 520kW and 620km, but does not expose the sensor hardware table in the accessible page content. An independent comparison page gives different sensor detail from the 2025 Autohome trim tables, so the exact 2026 LiDAR line count remains unresolved. Keep generic `Lidar` pending a direct Autohome table.
  - Autohome configuration page: https://www.autohome.com.cn/config/spec/76175.html
  - NIO official ET9 configuration page: https://cdn-demo.nio.com/vehicle/configuration/et9
- Corrected three catalog source URLs to Autohome configuration endpoints (ET5 2022 two trims; ET9 2026 one trim). No hardware value was guessed.
- Catalog commit: `5dc212448fe4e4b4aef897e2ad1bf45a636cd471`.
- EC7 2024 75kWh remains a separate unresolved row: it is absent from the current 2024 comparison table, which lists only 100kWh and 100kWh Signature Edition.
- This pass closes the source-link correction only. NIO still has six generic `Lidar` values pending primary-source resolution.



### NIO — full-catalog consistency and 2026 trim-table cross-check (in progress)

- Re-fetched the current catalog at blob `e2cdea0b4edf5e84607b1eaef6ef5ee45c3d7f9c` and parsed it as RFC4180 CSV.
- NIO scope: 113 rows across EC6, EC7, ES6, ES8, ES9, ET5, ET5T, ET7 and ET9. The catalog remains 1,861 data rows and 21 columns.
- Structural/powertrain checks across all 113 NIO rows:
  - Every row is BEV with `Pure electric` engine label.
  - Front + rear motor power equals system power on every row.
  - `power_30min_kw` equals 45% of system power on every row.
  - Every row has an Autohome source URL and `verified` status.
  - No missing power, range, price or sale-date values were found in the NIO subset.
- Cross-checked the current Autohome trim tables and confirmed the catalog's prices, model-year/date labels, system power and CLTC range for these current model-year groups:
  - EC6 2025–2026: 360kW / 490PS; 515/655km (2025) and 635/655km (2026), with the listed prices and launch months matching the Autohome tables.
  - ES6 2025: 360kW / 490PS; 510/650km and the listed 2025 trim prices/months match the Autohome comparison table.
  - ES8 2026: 520kW / 707PS; 635/655km, with all eight catalog prices and listing months matching the Autohome 2026 comparison table.
  - ES9 2026: 520kW / 707PS; 620/600km and prices 498,000 / 558,000 / 628,000 CNY match the six-seat Autohome table (two cabin layouts per trim).
  - ET5 2026: 360kW / 490PS and 740km match the current Autohome table.
  - ET5T 2026 current generation: 360kW / 490PS, 710km, prices 298,000 / 310,000 / 313,000 CNY and listing months Apr/Jun 2026 match the three-trim Autohome table. These are the existing 2026-generation trims, not the separately launched All-New ET5T on 2026-12-19.
  - ET7 2022: 480kW / 653PS; 530/675km, prices 458,000 / 516,000 / 536,000 CNY match the Autohome table. The 2021.01 listing date is retained separately from the 2022 model year.
- Sources inspected:
  - EC6 2025: https://car.autohome.com.cn/config/spec/73007.html
  - EC6 2026: https://car.autohome.com.cn/config/series/5569-23767.html
  - ES6 2025: https://car.autohome.com.cn/config/series/4881-22417.html
  - ES8 2026: https://car.autohome.com.cn/config/series/4427-22808.html
  - ES9 2026: https://car.autohome.com.cn/config/series/8509.html
  - ET5 2026: https://car.autohome.com.cn/config/spec/76977.html
  - ET5T 2026: https://car.autohome.com.cn/config/spec/78194.html
  - ET7 2022: https://car.autohome.com.cn/config/spec/49481.html
- No catalog values were changed in this pass: the arithmetic checks passed and the compared Autohome values matched. This is a documented verification checkpoint, not a certification of all 113 rows.
- Remaining NIO work: verify earlier-year trim prices/ranges/power and all individual source links against their exact Autohome configuration tables; resolve the six generic LiDAR values only where Autohome exposes direct trim-table evidence; separately monitor the new-generation All-New ET5T for its own Autohome configuration table.


### NIO — 2022–2024 legacy trim price/range cross-check (partial)

- Checked the 2022 Autohome comparison tables for EC6, ES6 and ES8:
  - EC6 2022: all six catalog variants match the table's prices, NEDC ranges (465/475/605/615km) and motor outputs (320/400kW).
  - ES6 2022: all six variants match the table's prices, NEDC ranges (455/465/600/610km) and motor outputs (320/400kW).
  - ES8 2022: all ten catalog variants match the Autohome trim list and prices (49.60–65.60 ten-thousand CNY), NEDC ranges (450/580km) and 400kW / 544PS output.
- Checked additional legacy model-year comparison tables:
  - EC7 2023: all three trims match prices 458,000 / 516,000 / 548,000 CNY, CLTC 490/635km and 480kW / 653PS.
  - ES8 2023: all five trims match prices 498,000 / 518,000 / 556,000 / 576,000 / 598,000 CNY, CLTC 465/605km and 480kW / 653PS.
  - ET5T 2023: both trims match 298,000 / 356,000 CNY, CLTC 530/680km and 360kW / 490PS.
  - ET7 2023: all three trims match 428,000 / 486,000 / 506,000 CNY, CLTC 530/675km and 480kW / 653PS.
  - EC6 2023: both trims match 358,000 / 416,000 CNY, CLTC 495/630km and 360kW / 490PS.
  - ES6 2024: both trims match 338,000 / 396,000 CNY, CLTC 500/625km and 360kW / 490PS.
  - ET5 2024: both trims match 298,000 / 356,000 CNY, CLTC 560/710km and 360kW / 490PS.
- No data edits were required in this batch. Sources:
  - EC6 2022: https://car.autohome.com.cn/config/spec/57706.html and https://car.autohome.com.cn/config/spec/57710.html
  - ES6 2022: https://car.autohome.com.cn/config/spec/57729.html and https://car.autohome.com.cn/config/spec/57726.html
  - ES8 2022: https://car.autohome.com.cn/config/spec/57720.html
  - EC7 2023: https://car.autohome.com.cn/config/spec/61072.html
  - ES8 2023: https://car.autohome.com.cn/config/spec/61074.html and https://car.autohome.com.cn/config/spec/61075.html
  - ET5T 2023: https://car.autohome.com.cn/config/series/7306-19381.html
  - ET7 2023: https://car.autohome.com.cn/config/series/5264-19162.html
  - EC6 2023: https://car.autohome.com.cn/config/series/5569-18891.html
  - ES6 2024: https://car.autohome.com.cn/config/spec/66802.html
  - ET5 2024: https://car.autohome.com.cn/config/spec/66794.html
- Still not closed: ES6 2023 Autohome comparison table is not accessible through the current spec URLs; EC7 2024 75kWh has an individual Autohome configuration/spec page and is confirmed as a 2024 trim, but its detailed comparison table is not exposed; ET5 2022 config pages expose the trim identity and 360kW total power, while detailed per-trim values must be cross-checked against the individual spec cards and secondary comparison data. The 2024 ET5T, ES8 and ET7 checks are recorded in the later checkpoint below.


### NIO — 2024 ET5T / ET7 / ES8 trim-table cross-check (catalog values match)

- Verified the 2024 Autohome comparison tables against the matching catalog rows:
  - ES8 2024: all five trims match prices 498,000 / 518,000 / 536,000 / 556,000 / 578,000 CNY, CLTC 465/605km and 480kW / 653PS.
  - ET5T 2024: both trims match prices 298,000 / 356,000 CNY, CLTC 530/680km and 360kW / 490PS.
  - ET7 2024: all four trims match prices 428,000 / 458,000 CNY (two battery capacities per price), CLTC 530/675km and 480kW / 653PS.
- The existing EC7 2024 100kWh and 100kWh Signature rows were already checked earlier; the separate 75kWh catalog row is still not represented in Autohome's current 2024 comparison table and remains pending.
- Sources:
  - ES8 2024: https://car.autohome.com.cn/config/spec/66798.html and https://car.autohome.com.cn/config/spec/66824.html
  - ET5T 2024: https://car.autohome.com.cn/config/series/7306-20441.html
  - ET7 2024: https://car.autohome.com.cn/config/series/5264-20443.html
- No catalog values changed in this batch. This closes the price/range/power cross-check for the three model-year groups above only.


### NIO — ET9 2025–2026 source and trim audit

- Re-fetched the five ET9 rows from the current catalog blob `e2cdea0b4edf5e84607b1eaef6ef5ee45c3d7f9c`. Catalog values currently present:
  - 2025 base: 768,000 CNY, Dec 2024, 520kW / 707PS, 650km CLTC, Seyond Falcon 300-line.
  - 2025 Signature: 788,000 CNY, Dec 2024, 520kW / 707PS, 620km CLTC, Seyond Falcon 300-line.
  - 2025 Horizon Special: 818,000 CNY, Sep 2025, 520kW / 707PS, 620km CLTC, Seyond Falcon 300-line.
  - 2025 First Launch Limited: 818,000 CNY, Dec 2024, 520kW / 707PS, 620km CLTC, Seyond Falcon 150-line.
  - 2026 Million Anniversary Limited: 818,000 CNY, Jan 2026, 520kW / 707PS, 620km CLTC, generic `Lidar`.
- Autohome 2025 series comparison shows three standard 2025 trim names/prices: 768,000 / 788,000 / 818,000 CNY; 650/620/620km and 520kW / 707PS. The First Launch Limited trim is additionally present in the detailed spec comparison page and has 620km / 520kW; its LiDAR line count is 150, while the other three comparison columns show 300. Existing catalog 2025 LiDAR values match this evidence.
- Autohome identifies the 2026 Million Anniversary Limited Edition as a separate 2026 model, officially listed on 2026-01-07 at 818,000 CNY; the Autohome model card confirms 620km, and its launch article confirms 180kW front + 340kW rear motors. Thus the catalog's separate 2026 row, Jan 2026 label, price, 520kW system output and 620km range are supported. Do not merge it with the 2025 First Launch Limited Edition: they are different trim/model-year entries.
- The accessible Autohome 2026 individual configuration page does not expose the detailed LiDAR hardware table. Keep generic `Lidar`; do not carry over the 2025 Falcon 150/300-line value without direct 2026 trim-table evidence.
- Sources:
  - 2025 series trim table: https://www.autohome.com.cn/config/series/7546.html
  - 2025 detailed configuration: https://car.autohome.com.cn/config/spec/66170.html
  - 2025 First Launch Limited configuration: https://car.autohome.com.cn/config/spec/71176.html
  - 2026 Million Anniversary Limited configuration: https://car.autohome.com.cn/config/spec/76175.html
  - 2026 listing/technical launch report: https://www.autohome.com.cn/news/202601/1311622.html
- No catalog values changed in this pass. ET9 price, power, range, year/date and 2025 LiDAR variants are confirmed; only the exact LiDAR line count on the 2026 Million Anniversary Limited Edition remains unresolved.


### NIO — EC7 2024 75kWh and ET5 2022 final legacy-row checks

- EC7 2024 75kWh is a real catalogued 2024 trim, not a stray row: Autohome's 2024 EC7 model page lists exactly one 2024 trim, 75kWh at 458,000 CNY; its individual spec page confirms 490km range, and its config endpoint identifies the 2024 75kWh variant and 480kW system output. Catalog values match. The exact detailed hardware comparison table is not exposed in the accessible config endpoint, so generic `Lidar` remains unchanged.
  - Model listing: https://www.autohome.com.cn/6994/sale.html
  - Individual spec: https://www.autohome.com.cn/spec/66804/
  - Configuration endpoint: https://car.autohome.com.cn/config/spec/66804.html
- ET5 2022:
  - Autohome individual pages confirm 2022 75kWh at 298,000 CNY / 560km and 2022 100kWh at 356,000 CNY / 710km; configuration endpoints identify each trim and confirm 360kW system output.
  - The 360kW / 490PS system output and front/rear motor split 150/210kW are corroborated by a detailed trim comparison source; Autohome's accessible configuration pages do not render the full hardware table. No power values changed.
  - Sep 2022 in the catalog corresponds to the start of customer deliveries (ET5 delivery started 2022-09-30), whereas the model was originally announced in Dec 2021. Keep the field label's meaning explicit as first delivery month; do not confuse it with original announcement date.
  - Autohome 75kWh: https://www.autohome.com.cn/spec/53838/
  - Autohome 100kWh: https://www.autohome.com.cn/spec/55065/
  - Autohome configuration endpoints: https://car.autohome.com.cn/config/spec/53838.html and https://car.autohome.com.cn/config/spec/55065.html
  - Cross-check: https://price.pcauto.com.cn/m111267/config.html
  - Autohome delivery report: https://www.autohome.com.cn/news/202210/1265256.html
- Corrected catalog source URLs:
  - EC7 2024 75kWh now points directly to https://car.autohome.com.cn/config/spec/66804.html (instead of the general spec card).
  - ET9 2026 Million Anniversary Limited Edition now points to https://car.autohome.com.cn/config/spec/76175.html (canonical car.autohome.com.cn configuration host).
- Catalog commit: `b03e22444fdc106b532d0b3fafb70a838fc218c9`. Re-fetched and validated: 1,861 data rows, 21 columns, all rows retain 21 fields.
- Remaining NIO uncertainty is now concentrated in source-inaccessible hardware details: ET9 2026 exact LiDAR line count; EC7 2024 75kWh LiDAR hardware; ET5 2022 LiDAR hardware; ES6 2023 config table and LiDAR hardware. Do not infer these from adjacent model years or independent sources when the catalog's primary-source rule requires Autohome evidence.


### NIO — ES6 2023 legacy rows: price, power and range rechecked

- Rechecked the two ES6 2023 rows in the latest catalog. Both source URLs are correctly assigned:
  - 2023 100kWh → Autohome config/spec/63002.html; 396,000 CNY; May 2023; 360kW / 490PS; 625km CLTC.
  - 2023 75kWh → Autohome config/spec/63090.html; 338,000 CNY; May 2023; 360kW / 490PS; 490km CLTC.
- Autohome launch report dated 2023-05-24 confirms the two versions and prices 368,000 / 426,000 CNY for the new ES6. Note: that report is the new model's launch pricing; catalog prices are the later/current listed manufacturer prices for these trim rows. The current Autohome model page shows 2023 75kWh at 338,000 and 100kWh at 396,000 CNY; these match the catalog.
- Autohome's individual config endpoints identify the trim and 360kW total output, but do not expose the full sensor hardware table. Independent comparison sources confirm 150kW front + 210kW rear and CLTC 490/625km; catalog values match. Do not infer LiDAR line count; both rows remain generic `Lidar`.
- Sources:
  - Autohome 2023 model listing: https://www.autohome.com.cn/4881/sale.html
  - Autohome 100kWh configuration: https://car.autohome.com.cn/config/spec/63002.html
  - Autohome 75kWh configuration: https://car.autohome.com.cn/config/spec/63090.html
  - Autohome launch report: https://www.autohome.com.cn/news/202305/1284834.html
  - Independent detailed comparison: https://price.pcauto.com.cn/s45698/config.html
- No catalog data changed in this pass; both rows' prices, power and range match the sources. LiDAR hardware remains unresolved under the primary-source requirement.


### NIO audit execution status

- Catalog link correction commit `b03e22444fdc106b532d0b3fafb70a838fc218c9` passed GitHub Actions CI: run #491, `50811248947`, conclusion `success`.
- Subsequent audit checkpoints were recorded in this journal; no catalog field changes were made in those later checks except the two source URL corrections already covered by the passing CI.
- Latest catalog validation after those URL corrections: 1,861 data rows, 21 columns, all rows have consistent field width.
- NIO audit is not yet fully closed: the remaining open items are the exact LiDAR hardware values for ET9 2026, EC7 2024 75kWh, ET5 2022 and ES6 2023; plus the All-New ET5T 2027 generation's Autohome configuration table once published.


### NIO — final check of unresolved LiDAR rows and All-New ET5T (2026-12-21)

- Re-opened the current Autohome configuration pages for the four unresolved NIO hardware rows:
  - ET9 2026 Million Anniversary Limited Edition: Autohome page identifies the exact 2026 trim and 520kW output, but the configuration table renders an empty result. NIO's official ET9 detail table describes one forward long-range LiDAR and two side wide-angle LiDAR units, but does not identify an exact Seyond/Falcon model or line count for this trim. Keep catalog value `Lidar`.
  - EC7 2024 75kWh: Autohome identifies the exact 2024 trim and 480kW output, but the individual configuration page renders no detailed hardware table. Keep `Lidar`.
  - ES6 2023 100kWh and 75kWh: Autohome identifies the exact trims and 360kW output, but individual configuration endpoints render no detailed hardware table. Secondary sources conflict on the line-count value; keep both as generic `Lidar`.
  - ET5 2022 75kWh and 100kWh: Autohome identifies both exact trims and 360kW output, but individual configuration endpoints render no detailed hardware table. Secondary sources do not establish an exact Autohome-confirmed line count; keep both as generic `Lidar`.
- Rechecked All-New ET5T:
  - Autohome series page `https://car.autohome.com.cn/config/series/7306.html` now exposes a 2027 model-year tab and power filters for 300/360/480kW, but the 2027 trim comparison table is empty as of this check.
  - Autohome's 2026-12-19 launch article lists three new-generation trims and pricing of 278,800 / 298,800 / 318,800 CNY, but does not provide a full configuration/trim table. It also reports 102kWh battery, maximum CLTC range 805km, and planned April 2027 deliveries. Do not add the new generation to the catalog until the full Autohome configuration table becomes available; do not overwrite the existing 2026-generation ET5T rows.
- Sources:
  - ET9 2026 Autohome config page: https://car.autohome.com.cn/config/spec/76175.html
  - EC7 2024 75kWh Autohome config page: https://car.autohome.com.cn/config/spec/66804.html
  - ES6 2023 100kWh Autohome config page: https://car.autohome.com.cn/config/spec/63002.html
  - ES6 2023 75kWh Autohome config page: https://car.autohome.com.cn/config/spec/63090.html
  - ET5 2022 75kWh Autohome config page: https://car.autohome.com.cn/config/spec/53838.html
  - ET5 2022 100kWh Autohome config page: https://car.autohome.com.cn/config/spec/55065.html
  - All-New ET5T series page: https://car.autohome.com.cn/config/series/7306.html
  - All-New ET5T launch/config overview: https://www.autohome.com.cn/news/202612/1319118.html
  - Official NIO ET9 detail configuration: https://cdn-demo.nio.com/vehicle/configuration/et9
- No catalog values were changed. The four LiDAR cases remain explicitly unresolved rather than being filled from adjacent model years or conflicting secondary sources. All-New ET5T 2027 remains pending the full Autohome trim table.


### Follow-on catalog audit — BYD Qin PLUS EV 2027, Lynk & Co 900L, AITO M7

- BYD Qin PLUS EV 2027: added two missing trims after checking Autohome's detailed configuration tables:
  - `2027 EV 505KM Beyond Edition`: 99,900 CNY; Dec 2026; 100kW rear motor; 136PS; 505km CLTC; no standard LiDAR.
  - `2027 EV 505KM Excellence Edition`: 109,900 CNY; Dec 2026; 100kW rear motor; 136PS; 505km CLTC; no standard LiDAR. Autohome's table shows LiDAR is not standard on this trim; a separate optional upgrade is discussed in Autohome editorial material, so the catalog's standard-equipment field remains `—`.
  - Sources: https://car.autohome.com.cn/config/spec/80092.html and https://car.autohome.com.cn/config/spec/80093.html; launch prices and the two-trim lineup: https://www.autohome.com.cn/news/202612/1319052.html.
  - Catalog commit: `5bcc2420540960f6e8cf32ada85c1e9729a45f42`.
- Lynk & Co 900L 2027: checked all four catalog trims against Autohome config/spec/80068.html. Prices 309,800 / 329,800 / 349,800 / 369,800 CNY; listing month Dec 2026; engine 160kW/218PS; front/rear electric motors 290/280kW; combined system output 730kW; electric motor output 570kW/775PS; CLTC range 320/430km and WLTC 245/320km. `power_30min_kw=257` correctly follows 570kW × 0.45. All catalog values match; no edits required.
  - Source: https://car.autohome.com.cn/config/spec/80068.html.
- AITO M7 2027: checked all 18 trims against Autohome's full parameter table. Prices, model-year/listing date (2026-12-15), range, engine and motor outputs, system output and LiDAR values match the catalog. The two 2027 EREV AWD Classic trims show a LiDAR sensor but no stated line count, so generic `Lidar` is correct; all other variants' 896-line hardware matches the table.
  - Source: https://ai.autohome.com.cn/series/6643/params.
- AITO M7 2026 EREV AWD power correction: Autohome config comparisons show the front motor is 165kW (not 160kW) for AWD Max, Ultra and Pro+ trims; rear motor is 227kW, total electric motor/system output 392kW. Therefore `power_30min_kw` is 176kW (392 × 0.45 rounded), not 174kW. Corrected all ten affected 2026 rows (5-seat/6-seat and LiDAR variants). No other M7 values changed.
  - Sources: https://car.autohome.com.cn/config/spec/76952.html, https://car.autohome.com.cn/config/spec/74569.html, https://car.autohome.com.cn/config/spec/74571.html.
  - Catalog correction commit: `0496ba00766a7d88c215f14bd41b2cecc3b607c7`.
- Post-edit validation: catalog now has 1,863 data rows and 21 columns; every row has 21 fields. Duplicate brand/model/modification keys: 0. AITO M7 motor-sum and 45%-P30 inconsistencies: 0.


### CI verification — latest catalog edits

- GitHub Actions run #493 (`50812519595`) for catalog commit `0496ba00766a7d88c215f14bd41b2cecc3b607c7` completed with conclusion `success`.
- This run includes the preceding BYD Qin PLUS EV 2027 additions and the AITO M7 2026 power corrections on the same branch.
- Latest verified catalog blob: `6de2346455d1655e25f2af3c00ef8c8cca93824e`; 1,863 data rows, 21 columns, no malformed-width rows or duplicate brand/model/modification keys.


### AITO M8 — full 2025 and 2027 trim audit

- Audited all 39 AITO M8 catalog rows: 24 entries from the 2025 generation (including the 2026-03 LiDAR refresh trims) and 15 entries from the 2027 generation.
- 2027 generation: all 15 trims match Autohome's current full parameter table for model names, prices, listing date (2026-11-13), powertrain, motor outputs, system power, CLTC range and 896-line Huawei LiDAR.
  - EREV RWD: 227kW, 340km CLTC; EREV AWD: 397kW (170+227), 320km.
  - BEV RWD: 227kW; BEV AWD: 387kW (160+227); ranges 675/708/800km for RWD and 652/735km for AWD.
  - All 2027 variants show 896-line Huawei LiDAR in the Autohome table.
  - Source: https://ai.autohome.com.cn/series/8003/params
- 2025 generation: Autohome's detailed comparison table lists all 24 variants, matching catalog model names, prices, launch months, motor outputs, and 192-/896-line LiDAR distinctions. The 2025 37kWh EREV AWD trims are 201km CLTC; Max+/Ultra 53.4kWh EREV AWD trims are 310km; BEV variants are 705/655/625km by configuration.
  - Sources: https://car.autohome.com.cn/config/spec/71238.html and detailed refresh pages including https://car.autohome.com.cn/config/spec/76961.html, https://car.autohome.com.cn/config/spec/76958.html, https://car.autohome.com.cn/config/spec/76967.html and https://car.autohome.com.cn/config/spec/76969.html.
- Found and corrected two range errors in the 2026-03 896-line RWD refresh trims:
  - 2025 EREV Max 5-seat 53.4kWh RWD: 235 → 322km CLTC.
  - 2025 EREV Max 6-seat 53.4kWh RWD: 235 → 322km CLTC.
  - The old 235km value was the WLTC electric range; Autohome lists CLTC 322km and WLTC 262km for these refresh variants.
  - Replaced their generic series links with exact configuration pages: 76961 (5-seat) and 76958 (6-seat).
  - Catalog commits: `f5311963d78e0e746838723fada0ade2a20fef70` (range correction) and `94cb26b13674ca546c57fe472b498917a0517059` (exact links).
- Motor arithmetic across all 39 M8 rows: front + rear motor power matches system output; `power_30min_kw` matches 45% of electric motor output. No other M8 power changes required.


### CI verification — AITO M8 correction

- GitHub Actions run #495 (`50812842965`) for catalog commit `94cb26b13674ca546c57fe472b498917a0517059` completed with conclusion `success`.
- Latest catalog after the AITO M8 range and source-link corrections: 1,863 data rows, 21 columns, no malformed-width rows or duplicate brand/model/modification keys.


### Li Auto — official Hesai supplier confirmation and LiDAR refinements

- The Autohome configuration pages for these trims identify the vehicle/version but do not expose the detailed LiDAR model rows in the accessible page content. To avoid guessing, used direct HESAI supplier announcements as primary hardware evidence while retaining Autohome model/configuration URLs in the catalog.
- Updated:
  - Li i6 2025 AWD Standard and RWD Standard: `Lidar` → `ATL LiDAR`. HESAI's official 2025-09-26 announcement explicitly identifies the 2025 i6 standard sensor as ATL; no line count was stated, so none was added. https://www.hesaitech.com/cn/news/1367
  - Li i9 2026 Home: `Lidar` → `ATL-P LiDAR`. HESAI confirms one standard ATL-P unit; the three FTX units are optional in the separate embodied-intelligence package. https://www.hesaitech.com/cn/news/1523
  - Li MEGA 2026 Home: `Lidar` → `ATL-P + FTX LiDAR`. HESAI confirms one ATL-P forward unit plus two side and one rear FTX units as standard. https://www.hesaitech.com/cn/news/1509
  - Li L9 2026 Livis: `Lidar` → `ATL-P + FTX LiDAR`; one ATL-P forward unit plus three FTX units. Exact Autohome spec link corrected to https://car.autohome.com.cn/config/spec/76536.html. https://www.hesaitech.com/cn/news/1473
  - Li L8 2026 Livis: refined from `ATL-P LiDAR` to `ATL-P + FTX LiDAR`; HESAI confirms the same four-unit ATL-P + FTX architecture. https://www.hesaitech.com/cn/news/1490
- Li L9 2026 Ultra remains generic `Lidar`: supplier evidence confirms HESAI presence, but does not identify the exact model for Ultra. A non-primary comparison suggests ATL-P, but this is not sufficient to close the project source requirement.
- Catalog commit: `5d9eeec08eea827504683c66f7363304a14b914b`. Re-fetched and validated: 1,863 rows, 21 columns, no malformed-width rows.


### CI and global arithmetic validation — Li Auto LiDAR batch

- GitHub Actions run #496 (`50813161360`) for catalog commit `5d9eeec08eea827504683c66f7363304a14b914b` completed with conclusion `success`.
- Re-fetched catalog validation: 1,863 data rows, 21 columns, consistent row widths, no duplicate brand/model/modification keys.
- Global `power_30min_kw` arithmetic scan: all 1,374 rows with a numeric 30-minute power value are consistent with 45% of the summed electric motor output within 0.5kW rounding tolerance. The remaining 489 rows are ICE-only or have no applicable electric motor and retain the explicit `—` marker. This is an arithmetic sanity check, not a replacement for model-by-model source verification.


### AITO M6 — full 2026 trim audit

- Checked all eight 2026 M6 trims against Autohome's complete 8-vehicle / 286-parameter table:
  - Prices, powertrain, motor outputs, system power, CLTC range, and trim identities match the catalog.
  - EREV Max / Max+ / Max+ Long Range / Ultra: 345 / 345 / 227 / 345kW; CLTC 235 / 235 / 355 / 355km.
  - BEV Max / Max+ / Max+ Long Range / Ultra: 227 / 227 / 227 / 340kW; CLTC 602 / 630 / 760 / 705km.
  - LiDAR mapping matches the table: two one-sensor variants use in-cabin LiDAR; six higher trims use two sensors, 896-line forward LiDAR plus rear solid-state LiDAR. The BEV Max field was refined from generic `In-cabin LiDAR` to `Limera LiDAR` based on Autohome's 2026-06-16 launch article.
- Found two listing-month errors and corrected them:
  - 2026 EREV Max: Apr 2026 → Aug 2026 (Autohome lists it as an Aug 20 addition).
  - 2026 EREV Max+: Aug 2026 → Apr 2026 (part of the original April launch lineup).
  - EREV Max+ Long Range remains Aug 2026; EREV Ultra remains Apr 2026.
- Sources:
  - Complete Autohome 8-trim table: https://ai.autohome.cn/series/8529/params
  - Autohome April 2026 launch: https://www.autohome.com.cn/article?id=qbKYoahU4eA
  - Autohome June 2026 BEV Max / Max+ launch and Limera identification: https://www.autohome.com.cn/news/202606/1315075.html
  - Autohome August 2026 EREV Max / Max+ Long Range launch: https://www.autohome.com.cn/news/202608/1316572.html
- Catalog commits: `0754ef88267fdedb9b519fb4c7107a003b6d633d` (listing-month corrections) and `2126cffea4c6d49abc7a9aa4e301584078757c25` (Limera model name).
- Re-fetched catalog validation: 1,863 rows, 21 columns, consistent row widths.


### BYD e6 / e7 — trim-level verification

- BYD e6 2023 Taxi Edition (BYD6470MBEV3): Autohome confirms 269,800 CNY, Sep 2023 listing, 100kW / 136PS, 500km CLTC and no LiDAR. Catalog row matches.
  - Source: https://car.autohome.com.cn/config/spec/70469.html
- BYD e7 2025: all six catalog trims match Autohome's 6-column comparison table:
  - 450km versions: 103,800 / 129,800 CNY, 100kW / 136PS.
  - 520km versions: 109,800 / 115,800 / 135,800 / 139,800 CNY, 100kW / 136PS.
  - May 2025 launch month for the four standard trims and Aug 2025 for the three Travel versions; the catalog's individual date labels match each trim.
  - All six have no LiDAR.
  - Source: https://car.autohome.com.cn/config/spec/74241.html
- No catalog changes required for e6/e7. This closes these two model groups only; the remaining BYD groups are still to be audited.


### BYD Qin PLUS — full 17-row catalog audit

- Rechecked all 17 Qin PLUS rows across 2023 EV, 2025 EV, 2026 DM-i, 2027 DM-i and 2027 EV.
- Prices, listing months, powertrain, engine/motor outputs, 30-minute electric power, CLTC/WLTC ranges and trim names match the Autohome comparison tables:
  - 2025 EV: 420/510km versions, 100kW / 136PS; price/date mapping matches the 2025 comparison pages.
  - 2026 DM-i: 128/210km CLTC and 100/155km WLTC; 74kW engine, 120kW motor; Jan 2026 listing and prices match.
  - 2027 DM-i: 140/220km CLTC and 107/160km WLTC; 74kW engine, 120kW motor; Oct 2026 listing and prices match.
  - 2027 EV: two 505km trims, 100kW / 136PS, Dec 2026, prices 99,900 / 109,900 CNY; both have no standard LiDAR.
- Corrected the top 2027 DM-i trim's LiDAR representation:
  - 2027 DM-i 220KM Excellence Edition supports an optional single LiDAR as part of the optional DiPilot B laser package; it is not standard equipment. Changed `—` to `Lidar (optional)`.
  - Updated all three 2027 DM-i rows to the direct Autohome 2027 comparison/config page `https://car.autohome.com.cn/config/spec/80092.html`.
  - Other Qin PLUS trims retain `—` for LiDAR.
- Sources:
  - Full series table: https://car.autohome.com.cn/config/series/5964.html
  - 2025 EV comparison: https://car.autohome.com.cn/config/spec/71687.html, https://car.autohome.com.cn/config/spec/74863.html, https://car.autohome.com.cn/config/spec/71689.html, https://car.autohome.com.cn/config/spec/74866.html
  - 2026 DM-i table: https://car.autohome.com.cn/config/spec/76109.html
  - 2027 DM-i / EV comparison: https://car.autohome.com.cn/config/spec/80092.html and https://car.autohome.com.cn/config/spec/80093.html
  - Optional LiDAR confirmation: https://www.autohome.com.cn/news/202610/1317999.html
- Catalog commit for the optional LiDAR and exact 2027 DM-i links: `d8c752644b8103e5c93829e0c03eec33e87c0031`. Re-fetched and validated: 1,863 rows, 21 columns, no malformed-width rows.


### BYD Seagull — full 22-row audit

- Checked all 22 catalog rows across 2023, 2024 Honor, 2025, 2026 and 2027 generations.
- Prices, listing months, CLTC ranges, motor power and PS values match the Autohome tables:
  - 2023: 305/405km, 55kW / 75PS; prices and Apr 2023 listing month match.
  - 2024 Honor: 305/405km, 55kW / 75PS; prices and Mar 2024 match.
  - 2025 standard and Smart Driving versions: 305/405km, 55kW / 75PS; Aug 2024 / Feb 2025 / Jun 2025 listing months and prices match their exact trims.
  - 2026: 305/405km, 55kW / 75PS; May 2026 and prices match.
  - 2027: 320km versions use 85kW / 116PS; 420km versions use 95kW / 129PS; Oct 2026 prices and listing month match.
- LiDAR:
  - Autohome's 2027 comparison table shows exactly one LiDAR on the 420KM Smart Fun Edition; the other four 2027 trims have none. The catalog's generic `Lidar` on Smart Fun and `—` on the other trims is correct.
  - Older 2023–2026 rows have no LiDAR in the checked trim tables.
- No catalog edits required.
- Sources:
  - 2027 comparison/config table: https://car.autohome.com.cn/config/spec/78508.html
  - 2027 series table: https://car.autohome.com.cn/config/series/6762.html
  - 2026 comparison table: https://car.autohome.com.cn/config/spec/77748.html and https://car.autohome.com.cn/config/spec/77749.html
  - 2025 Smart Driving comparison: https://car.autohome.com.cn/config/spec/71690.html and https://car.autohome.com.cn/config/spec/71691.html
  - 2024 Honor: https://car.autohome.com.cn/config/spec/67024.html, https://car.autohome.com.cn/config/spec/67025.html, https://car.autohome.com.cn/config/spec/67026.html
  - 2023: https://car.autohome.com.cn/config/spec/62495.html, https://car.autohome.com.cn/config/spec/57341.html, https://car.autohome.com.cn/config/spec/62496.html


### BYD Dolphin — full 12-row audit

- Checked all 12 Dolphin rows from 2023, 2023 50th Anniversary, 2025 and 2025 Smart Driving generations.
- Autohome tables confirm all trim names, prices, listing months, CLTC ranges and motor outputs:
  - 2023 420km variants: 70kW / 95PS, 116,800 / 123,800 CNY, Dec 2022.
  - 2023 Knight / 50th Anniversary Plus: 130kW / 177PS, 401km; prices 136,800 / 139,800 CNY.
  - 2023 50th Anniversary Pro: 70kW / 95PS, 420km, 126,800 CNY, Sep 2023.
  - 2025 standard: 420km 70kW / 95PS and 520km 150kW / 204PS; July 2024 listing and prices match.
  - 2025 Smart Driving: 410km 130kW / 177PS; 420km 70kW / 95PS; 520km 150kW / 204PS; Feb 2025 listing and prices match.
- No LiDAR is listed for these Dolphin trims in the checked Autohome comparison tables; catalog values `—` are correct.
- No catalog changes required.
- Sources:
  - 2023 comparison: https://car.autohome.com.cn/config/series/6139-18370.html
  - 2025 comparison: https://car.autohome.com.cn/config/spec/71049.html
  - Current series table: https://car.autohome.com.cn/config/series/6139.html
- GitHub Actions run #499 (`50813765641`) for the preceding Qin PLUS catalog change completed successfully.


### BYD Seal 06 — full 24-row audit

- Checked all 24 Seal 06 catalog rows across 2025, 2026 and 2027.
- Prices, listing dates, engine/motor outputs and CLTC ranges match Autohome's 24-trim series table and detailed comparison pages:
  - 2025 DM-i: 80/120km trims with 120/160kW motors; 2025 EV: 470/545km with 110/160kW motors.
  - 2026 DM-i: 128km trims with 120/160kW motors (Nov 2025 listing); 210km trims with 175kW motors (Jan 2026 listing).
  - 2027 DM-i: 230/320km trims, 175kW motor; 2027 EV: 530/630km trims, 120/240kW motors. All 12 listed Aug 2026 with prices matching Autohome.
- Corrected four 2027 LiDAR entries:
  - EV 530KM Premium and DM-i 230KM Premium: `Lidar (optional)` — Autohome shows the single LiDAR is part of the optional DiPilot 300 package.
  - EV 630KM Flagship and DM-i 320KM Flagship: `Lidar` — one standard LiDAR.
  - Other eight 2027 trims have no standard LiDAR; 2025/2026 trims also remain `—`.
- Improved direct source links:
  - All 12 2027 trims now point to https://car.autohome.com.cn/config/spec/75940.html (the 12-column comparison table).
  - All four 2026 DM-i trims now point to https://car.autohome.com.cn/config/spec/75703.html (the four-column comparison table).
- Sources:
  - 24-trim series list: https://www.autohome.com.cn/config/series/7588.html
  - 2027 12-trim table and LiDAR mapping: https://car.autohome.com.cn/config/spec/75940.html
  - 2027 launch and optional DiPilot 300 package: https://www.autohome.com.cn/news/202608/1316364.html and https://www.autohome.com.cn/advice/202608/1316366.html
  - 2026 DM-i 128/210 comparison: https://car.autohome.com.cn/config/spec/75703.html and https://car.autohome.com.cn/config/spec/76201.html
  - 2026 DM-i launch: https://www.autohome.com.cn/news/202601/1311692.html
- Catalog commit: `e93ee1430826f2616a09f5555559fe66f89153de`. Re-fetched and validated: 1,863 rows, 21 columns, consistent row widths.


### BYD Yuan Up — full 9-row audit

- Checked all nine Yuan Up catalog rows across 2025 and 2027.
- 2025:
  - 301km Navigator: 74,800 CNY, Jul 2025, 70kW / 95PS; catalog matches.
  - Smart Driving 401km Vitality / Leading / Beyond: 99,800 / 109,800 / 119,800 CNY, Feb 2025; motor outputs 70kW / 95PS on Vitality and 130kW / 177PS on Leading/Beyond; all 401km CLTC. Catalog matches.
- 2027 Galloping Edition:
  - 301km Navigator 74,800 CNY.
  - 401km Navigator / Vitality 81,800 / 89,800 CNY.
  - 501km Beyond / Excellence 94,800 / 104,800 CNY.
  - All five are Sep 2026 listings with 70kW / 95PS; CLTC ranges and prices match Autohome.
- LiDAR: no trim in these nine rows has standard LiDAR in the checked Autohome pages; catalog `—` values are correct.
- No catalog changes required.
- Sources:
  - 2025 301km: https://car.autohome.com.cn/config/spec/74038.html
  - 2025 Smart Driving 401km: https://car.autohome.com.cn/config/spec/71683.html, https://car.autohome.com.cn/config/spec/71256.html, https://car.autohome.com.cn/config/spec/71684.html
  - 2027 Galloping 301/401/501km: https://car.autohome.com.cn/config/spec/79231.html, https://car.autohome.com.cn/config/spec/79175.html, https://car.autohome.com.cn/config/spec/79188.html, https://car.autohome.com.cn/config/spec/77044.html, https://car.autohome.com.cn/config/spec/77045.html
  - Current Yuan Up price/model list: https://car.autohome.com.cn/price/series-7538.html


### BYD brand audit checkpoint

- Completed trim-level checks for all seven BYD models currently in the catalog: e6, e7, Qin PLUS, Seagull, Dolphin, Seal 06 and Yuan Up — 91 rows total.
- Corrections from this BYD pass are recorded above: Qin PLUS 2027 optional LiDAR and exact DM-i source links; Seal 06 2027 LiDAR equipment and exact 2026/2027 source links. All other checked values matched Autohome.
- GitHub Actions run #500 (`50814167778`) for catalog commit `e93ee1430826f2616a09f5555559fe66f89153de` completed with conclusion `success`.
- Latest catalog remains 1,863 data rows / 21 columns, with consistent CSV row widths and no duplicate brand/model/modification keys.


### Geely Binyue — full 18-row audit

- Checked all 18 Binyue rows across 2022 Binyue COOL, 2023, 2024 Longteng, 2025 Binyue / Binyue L and 2027.
- Prices, listing months, engine outputs and trim names match Autohome:
  - 2022 Binyue COOL: three 1.5TD DCT trims, 133kW / 181PS, Aug 2022, 99,800 / 109,800 / 119,800 CNY.
  - 2023: 1.4T MT Gold 104kW / 141PS and 1.5T DCT Platinum/Diamond 133kW / 181PS; May 2023 prices and dates match. Binyue COOL Champion is 133kW, Apr 2023, 103,800 CNY.
  - 2024 Longteng: 1.5T DCT, 133kW / 181PS, Mar 2024, 83,800 CNY.
  - 2025: 1.5L MT/CVT trims 93kW / 126PS; Binyue L 1.5TD DCT trims 133kW / 181PS. Prices and dates from Jul 2024 through Nov 2025 match the 7-column Autohome table.
  - 2027: 1.5L MT/CVT trims 93kW / 126PS, Oct 2026, prices 66,800 / 73,800 / 78,800 CNY; catalog matches.
- All 18 are ICE-only and have no LiDAR; explicit `—` values are correct.
- No catalog changes required.
- Sources:
  - 2022 Binyue COOL: https://car.autohome.com.cn/config/spec/58383.html
  - 2023 variants: https://car.autohome.com.cn/config/spec/62826.html, https://car.autohome.com.cn/config/spec/63059.html, https://car.autohome.com.cn/config/spec/63060.html, https://car.autohome.com.cn/config/spec/63061.html
  - 2024 Longteng: https://car.autohome.com.cn/config/spec/66959.html
  - 2025 seven-trim comparison: https://car.autohome.com.cn/config/spec/72132.html
  - 2027 variants: https://car.autohome.com.cn/config/spec/79441.html, https://car.autohome.com.cn/config/spec/79392.html, https://car.autohome.com.cn/config/spec/79536.html


### Geely ICON — full 9-row audit

- Checked all nine ICON rows across 2022, 2023 Chocolate, 2025 Linglong and 2026 Chocolate.
- Prices, listing months and engine output match Autohome:
  - 2022 1.5TD Qingyuan Limited: 129,800 CNY, Aug 2022, 130kW.
  - 2023 Chocolate Pure Elegance / Premium: 109,900 / 129,900 CNY, Aug 2022, 133kW; Protagonist: 118,900 CNY, May 2023, 133kW.
  - 2025 Linglong Jinxi / Qingcheng / Ruyi: 116,900 / 96,900 / 105,900 CNY, May 2024, 133kW.
  - 2026 Chocolate Pure Elegance / Refinement: 89,800 / 95,800 CNY, Jul 2025, 133kW.
- No LiDAR appears in the checked Autohome configuration tables; all catalog `—` values are correct.
- No catalog changes required.
- Sources:
  - 2022 Qingyuan: https://car.autohome.com.cn/config/spec/55114.html
  - 2023 Chocolate variants: https://car.autohome.com.cn/config/spec/55660.html
  - 2025 Linglong: https://car.autohome.com.cn/config/spec/68397.html, https://car.autohome.com.cn/config/spec/68422.html, https://car.autohome.com.cn/config/spec/68423.html
  - 2026 Chocolate: https://car.autohome.com.cn/config/spec/73645.html


### Geely Cowboy — full 6-row audit

- Checked all six Cowboy rows:
  - 2025 1.5TD Fun Wild / Trendy: 99,900 / 93,900 CNY, Nov 2024, 133kW / 181PS.
  - 2026 1.5TD Guanye / Xunchuan / Zhuyue: 90,900 / 81,900 / 85,900 CNY, May 2026, 133kW / 181PS.
  - 2026 1.5TD MAX: 90,900 CNY, Aug 2026, 114kW / 155PS.
- The 2026 four-trim Autohome comparison page confirms the lower-power 114kW MAX variant separately from the three 133kW trims. Catalog values and listing months match.
- No LiDAR appears in the checked trim tables; catalog `—` values are correct.
- No catalog changes required.
- Sources:
  - 2025 Fun Wild: https://car.autohome.com.cn/config/spec/70391.html
  - 2025 Trendy: https://car.autohome.com.cn/config/spec/70670.html
  - 2026 four-trim comparison: https://car.autohome.com.cn/config/spec/77980.html
  - 2026 Guanye: https://car.autohome.com.cn/config/spec/77944.html
  - 2026 MAX: https://car.autohome.com.cn/config/spec/79036.html


### Geely Haoyue L — full 15-row audit

- Checked all 15 Haoyue L rows across 2023, 2024, 2025 and 2026.
- Prices, seat layouts, listing dates and engine power match Autohome:
  - 2023 2.0T DCT 7-seat trims: 160kW / 218PS, Dec 2022, prices 127,900 / 137,900 / 147,900 CNY.
  - 2024 2.0T DCT 7-seat trims: 160kW / 218PS, Nov 2023, same three prices.
  - 2025 2.0T DCT Exclusive 6-seat: 160kW / 218PS, Oct 2024, 153,900 CNY.
  - 2026 1.5TD DCT 5/6/7-seat trims: 133kW / 181PS; listing dates Nov 2025, Dec 2025 and Jun 2026; all catalog prices and seat variants match.
  - 2026 2.0TD DCT Bliss 6/7-seat: 160kW / 218PS; Nov/Dec 2025 and prices 129,900 / 130,400 CNY match.
- No LiDAR is listed in the checked configurations; all catalog `—` values are correct.
- No catalog changes required.
- Sources:
  - 2023 2.0T comparison: https://car.autohome.com.cn/config/spec/60086.html
  - 2024 2.0T comparison: https://car.autohome.com.cn/config/spec/65887.html
  - 2025 2.0T Exclusive: https://car.autohome.com.cn/config/spec/70335.html
  - 2026 1.5TD DCT variants: https://car.autohome.com.cn/config/spec/75640.html, https://car.autohome.com.cn/config/spec/76077.html, https://car.autohome.com.cn/config/spec/75627.html, https://car.autohome.com.cn/config/spec/76076.html, https://car.autohome.com.cn/config/spec/75688.html, https://car.autohome.com.cn/config/spec/78179.html
  - 2026 2.0TD DCT Bliss: https://car.autohome.com.cn/config/spec/76078.html


### Geely Boyue — full 26-row audit

- Checked all 26 Boyue rows across 2022, 2023 Boyue COOL, 2024, 2026 and 2027.
- Prices, model years/listing months and engine outputs match Autohome:
  - 2022 1.8TD DCT / Boyue X: all seven trim prices and Oct 2021 / Apr 2022 / May 2022 listing labels match; 135kW.
  - 2023 Boyue COOL 1.5TD: six trims match their Apr/Jul 2023 and Jan 2024 listing months and prices; 133kW.
  - 2024 1.5TD: four trims, Jun 2024, 133kW; prices 92,800 / 102,800 / 108,800 / 118,800 CNY.
  - 2026 1.5TD: five trims; Aug 2025 / May 2026 dates, prices 85,900 / 91,900 / 96,900 / 99,900 / 106,900 CNY, 133kW.
  - 2027 1.5TD: four trims, Oct 2026, prices 85,900 / 91,900 / 99,900 / 106,900 CNY, 133kW.
- Corrected one source URL: 2024 1.5TD Smart Premium Edition had a generic 2027 series link; it now points to the 2024 four-trim comparison page https://car.autohome.com.cn/config/spec/68492.html.
- All 26 are ICE-only and have no LiDAR in the checked Autohome configurations; catalog `—` values are correct.
- No other data changes required.
- Sources:
  - 2022: https://car.autohome.com.cn/config/spec/52928.html
  - 2023: https://car.autohome.com.cn/config/spec/66328.html, https://car.autohome.com.cn/config/spec/62221.html, https://car.autohome.com.cn/config/spec/63821.html, https://car.autohome.com.cn/config/spec/62110.html, https://car.autohome.com.cn/config/spec/62895.html, https://car.autohome.com.cn/config/spec/62111.html
  - 2024: https://car.autohome.com.cn/config/spec/68491.html, https://car.autohome.com.cn/config/spec/68492.html, https://car.autohome.com.cn/config/spec/68493.html
  - 2026: https://car.autohome.com.cn/config/spec/73942.html
  - 2027: https://car.autohome.com.cn/config/series/3788.html and row-specific spec pages 79306 / 78797 / 79437 / 79438.
- Catalog commit for the source URL correction: `4e0010de4ab9d4949059e258e0467bcb53a6c0ee`.


### Geely Boyue L — full 26-row audit

- Checked all 26 rows across 2023, 2024, 2025, 2026 and 2027.
- Prices, listing dates, engine/motor outputs and model names match the Autohome trim pages:
  - 2023 1.5TD DCT: 133kW / 181PS; 2.0TD DCT: 160kW / 218PS; Thor Hi·F hybrid: 110kW engine + 100kW motor, 180kW system output, 136PS electric motor output.
  - 2024: 1.5TD DCT 133kW; 2.0TD DCT 160kW; prices and Dec 2023 / Feb 2024 listing dates match.
  - 2025 4th Gen: 1.5TD DCT 133kW and 2.0TD DCT 160kW; prices and Oct 2024 listing match.
  - 2026 4th Gen 1.5TD Blue Light: 133kW, Apr 2026, 129,900 CNY.
  - 2027 4th Gen 1.5TD Pro: 148kW / 201PS; 2.0TD: 160kW / 218PS; i-HEV: 120kW engine + 175kW motor / 238PS; all Sep 2026 prices and trims match.
- Corrected standard LiDAR on the two 2027 top trims:
  - 1.5TD Pro DCT Thousand-Mile Splendid: `—` → `Lidar`.
  - 1.5TD i-HEV Thousand-Mile Far Journey: `—` → `Lidar`.
  - Autohome's 2026-09-24 launch article confirms the new Boyue L has one LiDAR and that the two top trims (fuel and i-HEV) are the LiDAR-equipped versions. Other trims remain `—`.
- Sources:
  - 2023: https://car.autohome.com.cn/config/spec/59890.html
  - 2024: https://car.autohome.com.cn/config/spec/68186.html, https://car.autohome.com.cn/config/spec/68187.html, https://car.autohome.com.cn/config/spec/68188.html, https://car.autohome.com.cn/config/spec/68190.html
  - 2025: https://car.autohome.com.cn/config/spec/72738.html
  - 2026: https://car.autohome.com.cn/config/spec/76920.html
  - 2027 fuel trims: https://car.autohome.com.cn/config/spec/79190.html, https://car.autohome.com.cn/config/spec/79224.html, https://car.autohome.com.cn/config/spec/79223.html, https://car.autohome.com.cn/config/spec/79051.html, https://car.autohome.com.cn/config/spec/79225.html
  - 2027 i-HEV trims: https://car.autohome.com.cn/config/spec/79332.html, https://car.autohome.com.cn/config/spec/77663.html, https://car.autohome.com.cn/config/spec/79068.html, https://car.autohome.com.cn/config/spec/79019.html
  - LiDAR and 2027 power confirmation: https://www.autohome.com.cn/news/202609/1317426.html
- Catalog commit: `fbf84b23b6d1ee8fab1cb5cb8e0fd1164bbf5375`. Re-fetched and validated: 1,863 rows, 21 columns, consistent CSV width.


### Geely Emgrand — full trim audit and missing 2027 rows added

- Audited the existing Emgrand catalog rows across 2022, 2023 Champion, 2024 methanol hybrid, 2025 4th Generation, 2026 4 Million / 5th Generation and 2027 5th Generation / Upward.
- Confirmed prices, listing dates and power values against Autohome:
  - 2022 1.5L petrol trims: 84kW / 114PS; prices and Aug 2021 / May 2022 listing dates match.
  - 2022/2024 1.8L DHT methanol hybrid: 97kW engine, 100kW motor / 136PS; 2024 April/November listing and prices match.
  - 2023 Champion 1.5L: 84kW / 114PS; June 2023 prices match.
  - 2025 4th Gen 1.5L: 93kW / 127PS; July 2024 listing and prices match.
  - 2026 4 Million / 5th Gen: 88kW / 120PS for 1.5L; 133kW / 181PS for 1.5T DCT; prices and Jul/Nov/Dec 2025 dates match.
  - 2027 5th Gen i-HEV: 82kW engine + 140kW motor / 190PS; June 2026 prices and dates match.
- Found three missing 2027 Upward trims in the catalog. Autohome's 9-column 2027 comparison table lists six Upward petrol variants, while the catalog previously had only three. Added:
  - 2027 Upward 1.5L CVT Standard Edition — 72,900 CNY, May 2026, 88kW / 120PS.
  - 2027 Upward 1.5L CVT Luxury Edition — 77,900 CNY, May 2026, 88kW / 120PS.
  - 2027 Upward 1.5L Manual Standard Edition — 68,900 CNY, May 2026, 88kW / 120PS.
- All Emgrand rows are ICE or HEV; no standard LiDAR appears in the checked tables.
- Sources:
  - 2022: https://car.autohome.com.cn/config/spec/52951.html and https://car.autohome.com.cn/config/spec/52950.html
  - 2023 Champion: https://car.autohome.com.cn/config/spec/62422.html and https://car.autohome.com.cn/config/spec/62421.html
  - 2024 methanol hybrid: https://car.autohome.com.cn/config/spec/67664.html
  - 2025 4th Gen: https://car.autohome.com.cn/config/spec/68428.html and https://car.autohome.com.cn/config/spec/68427.html
  - 2026 4 Million / 5th Gen: https://car.autohome.com.cn/config/spec/76098.html and https://car.autohome.com.cn/config/spec/74174.html
  - 2027 5th Gen / Upward 9-column table: https://car.autohome.com.cn/config/spec/77901.html
- Catalog commit adding the three missing rows: `eabaa46d47aa925ae604662ea4704617376c0618`. Catalog now has 1,866 rows and 21 columns.


### Geely Xingyue L — full 24-row audit

- Checked all 24 Xingyue L rows across 2022, 2023, 2024, 2025 and 2026.
- Prices, listing months, powertrain and engine/motor outputs match Autohome:
  - 2022 Thor Hi·F hybrid: 110kW engine + 100kW motor, 180kW system output, 136PS electric motor; prices and Mar 2022 listing match.
  - 2023 2.0TD high-power: 175kW / 238PS, Sep 2023.
  - 2024 2.0TD DCT EVO: 160kW / 218PS, Sep 2023 / Jan 2024; 2.0TD high-power: 175kW / 238PS, Sep 2023.
  - 2024/2025 1.5T HEV: 120kW engine + 100kW motor / 136PS; prices and Dec 2023 / Mar 2024 dates match.
  - 2025 Dongfang Yao 2.0TD: 175kW / 238PS, Oct 2024 / Mar 2025; prices match.
  - 2026 Dongfang Yao 2.0TD: 200kW / 272PS, Sep 2025; prices 158,700 / 168,700 / 179,700 CNY match.
  - 2026 Changfeng 2.0TD DCT: 160kW / 218PS, Mar 2026; prices 139,700 / 147,700 CNY match.
  - 2026 1.5T i-HEV: 120kW engine + 175kW motor / 238PS, Apr 2026; prices 145,700 / 153,700 / 159,700 CNY match.
- No LiDAR is listed in the checked Autohome configuration tables; all catalog `—` values are correct.
- No catalog changes required.
- Sources:
  - 2022 Thor Hi·F: https://car.autohome.com.cn/config/spec/64831.html and https://car.autohome.com.cn/config/spec/64832.html
  - 2023 2.0TD: https://car.autohome.com.cn/config/spec/66395.html
  - 2024 2.0TD DCT EVO: https://car.autohome.com.cn/config/spec/66396.html, https://car.autohome.com.cn/config/spec/66397.html
  - 2024 2.0TD high-power: https://car.autohome.com.cn/config/spec/64831.html
  - 2024/2025 HEV: https://car.autohome.com.cn/config/spec/66398.html
  - 2025 Dongfang Yao: https://car.autohome.com.cn/config/spec/71793.html
  - 2026 Dongfang Yao: https://car.autohome.com.cn/config/spec/74636.html, https://car.autohome.com.cn/config/spec/74637.html, https://car.autohome.com.cn/config/spec/74638.html
  - 2026 Changfeng: https://car.autohome.com.cn/config/spec/76516.html and https://car.autohome.com.cn/config/spec/76517.html
  - 2026 i-HEV: https://car.autohome.com.cn/config/spec/77300.html, https://car.autohome.com.cn/config/spec/77410.html, https://car.autohome.com.cn/config/spec/77409.html


### CI and brand completion checkpoint — Geely

- GitHub Actions run #503 (`50815250285`) for catalog commit `eabaa46d47aa925ae604662ea4704617376c0618` completed successfully.
- Geely brand audit now covers all nine models and 190 catalog rows: Binyue, Boyue, Boyue L, Cowboy, Emgrand, Haoyue L, ICON, Xingrui and Xingyue L.
- The only Geely catalog additions in this pass were the three missing 2027 Emgrand Upward trims; Boyue 2024 source link and Boyue L 2027 top-trim LiDAR values were corrected as recorded above.
- Latest verified catalog: blob `d5be6c99fbdaf33113989f06c9915b9680db1837`, 1,866 data rows, 21 columns, consistent row widths, zero duplicate brand/model/modification keys.


### Changan Qiyuan Q05 / Q07 and Changan Eado PHEV — trim audit

- **Q05 — 14 rows:** prices, dates, 405/506km ranges and 120kW / 163PS motor outputs match Autohome's 2026 10-trim and 2027 4-trim tables.
  - Corrected LiDAR:
    - 2026 405 Laser Ultra: `—` → `Lidar`.
    - 2026 506 Laser Ultra+: `—` → `Lidar`.
    - 2026 506 Max: `—` → `Lidar (optional)` (optional laser package).
    - 2026 405/506 Laser Intelligent editions already correctly show `Lidar`; 506 Max+ and other non-laser trims remain `—`.
  - Updated 2026 rows to the direct 10-trim comparison https://car.autohome.com.cn/config/spec/75301.html and 2027 rows to https://car.autohome.com.cn/config/spec/79459.html.
- **Q07 — 13 rows:** prices, listing dates, 145/215km CLTC range, engine/motor values and LiDAR trim mapping match Autohome.
  - Found and corrected the system-power field, which previously duplicated electric motor power:
    - 2025 1.5L variants (72kW engine + 165kW motor): 237kW system power.
    - 2025 1.5T variants (110kW engine + 165kW motor): 275kW system power.
    - 2027 1.5L variants (72kW engine + 180kW motor): 252kW system power.
    - 2027 1.5T variants (110kW engine + 180kW motor): 290kW system power.
    - 30-minute electric power remains 74kW / 81kW respectively, based on the electric motor output.
  - 2025 laser trims and all four 2027 laser trims retain `Lidar`; non-laser trims remain `—`.
- **Eado PHEV — 3 rows:** 70/145km CLTC, 53/115km WLTC, 72kW engine and 140/158kW electric motor match the 2025 launch specs. The combined system maximum is not stated in the accessible Autohome spec, so changed `system_power_kw` from motor-only values to `—`; motor output remains in the front-motor field. Updated all three links to https://car.autohome.com.cn/config/series/8062-22203.html.
- Sources:
  - Q05 2026 comparison: https://car.autohome.com.cn/config/spec/75301.html; 2027 comparison: https://car.autohome.com.cn/config/spec/79459.html; Autohome 2026 launch: https://www.autohome.com.cn/news/202604/1314337.html
  - Q07 full series: https://www.autohome.com.cn/config/series/7975.html; 2025 comparison: https://car.autohome.com.cn/config/series/7975-21786.html; 2027 comparison: https://car.autohome.com.cn/config/series/7975-24482.html
  - Eado PHEV: https://car.autohome.com.cn/config/series/8062-22203.html; Autohome launch: https://www.autohome.com.cn/news/202503/1304743.html; 2026 comparison confirms no combined system-power figure: https://car.autohome.com.cn/config/spec/73173.html
- Catalog commits: `5343c663777065234028bfd2cfaeb31d41f66bd2` (Eado system-power correction) plus the preceding Q05/Q07 correction commits. Re-fetched and validated: 1,866 rows, 21 columns, consistent row width.


### Chery small EVs — Domi, Little Ant, QQ Ice Cream and QQ3 EV (17 rows)

- Checked all 17 rows across four models:
  - Domi 2025: 305/405km, 40kW / 54PS, 59,900 / 69,900 CNY, Jun 2025; catalog matches.
  - Little Ant 2026: both 271km trims, 36kW / 49PS, 54,900 / 60,900 CNY, Jan 2026; catalog matches.
  - QQ Ice Cream: 2025 155/205km versions (20/30kW, 27/41PS) and 2026 220km versions (30kW / 41PS); prices and Jun/Aug 2025 / Jan 2026 listing months match.
  - QQ3 EV 2026: 310km trims use 58kW / 79PS; 420km trims use 90kW / 122PS. All six prices, Mar/Sep/Nov 2026 listing dates and ranges match.
- QQ3 EV 420 Smart Driving Edition has L2 assistance and a 9,000 CNY driver-assistance upgrade package, but the Autohome comparison table does not list LiDAR; catalog `—` is correct.
- No LiDAR appears on Domi, Little Ant or QQ Ice Cream trims either.
- No data values changed. Improved source links for all Little Ant rows to the direct two-trim Autohome comparison and all QQ3 EV rows to the direct six-trim comparison.
- Sources:
  - Domi: https://car.autohome.com.cn/config/spec/72240.html and https://car.autohome.com.cn/config/spec/72241.html
  - Little Ant: https://car.autohome.com.cn/config/spec/76079.html
  - QQ Ice Cream: https://car.autohome.com.cn/config/series/6309.html and individual spec pages 70920 / 72662 / 72954 / 76075 / 76253 / 76070 / 76074.
  - QQ3 EV: https://car.autohome.com.cn/config/spec/79954.html


### Chery larger models — Fengyun T7 / T9 / X3 PLUS / X3L (31 rows)

- Checked all 31 rows across four models:
  - Fengyun T7 2026: four 600km BEV trims, 178kW / 242PS, prices 97,900 / 108,900 / 118,900 / 129,900 CNY; Aug/Nov 2026 dates match. The Intelligent Edition uses L2 assistance but no LiDAR in the Autohome hardware table.
  - Fengyun T9 2025: 120km PHEV trims use 150kW motor / 265kW system output; 210km Super Long Range trims use 165kW motor / 280kW system output. Prices, seat layouts, CLTC/WLTC ranges and listing dates match.
  - Fengyun T9 2026: four 220km trims use 150kW motor / 265kW system output; May/July 2026 dates and prices match.
  - Fengyun X3 PLUS 2025: 401/520km 2WD trims use 185kW / 252PS; 501km AWD uses 255kW / 347PS. Aug 2025 prices and ranges match.
  - Fengyun X3L 2025/2026 EREV: 135/215km 2WD trims use 185kW; 205km AWD trims use 315kW / 428PS. 2025 Sep and 2026 Jun prices, ranges and dates match.
- No LiDAR appears in the checked T7/T9/X3 PLUS/X3L configuration tables; catalog `—` values are correct.
- No catalog changes required.
- Sources:
  - T7: https://car.autohome.com.cn/config/spec/77784.html and https://car.autohome.com.cn/config/spec/79676.html
  - T9 2025: https://car.autohome.com.cn/config/spec/72552.html and https://car.autohome.com.cn/config/spec/72559.html
  - T9 2026: https://car.autohome.com.cn/config/spec/77666.html
  - X3 PLUS: https://car.autohome.com.cn/config/spec/74248.html, https://car.autohome.com.cn/config/spec/74249.html, https://car.autohome.com.cn/config/spec/74205.html
  - X3L: https://car.autohome.com.cn/config/spec/73830.html, https://car.autohome.com.cn/config/spec/76890.html


### Chery brand audit checkpoint

- Completed all eight Chery models in the catalog — 48 rows total: Domi, Little Ant, QQ Ice Cream, QQ3 EV, Fengyun T7, Fengyun T9, Fengyun X3 PLUS and Fengyun X3L.
- No specification, price, date or LiDAR value corrections were required in these Chery groups; only direct Autohome source links were improved for Little Ant and QQ3 EV.
- GitHub Actions run #506 (`50816313776`) for the preceding Changan Q05/Q07/Eado catalog corrections completed successfully.


### Leapmotor — full 12-row audit

- Checked all 12 rows across A05, A10 and T03:
  - A05 2027: 405km 70kW / 95PS trims at 63,900 / 67,900 CNY; 510km 90kW / 122PS trims at 75,900 / 85,900 / 90,900 CNY. Aug 2026 listing and ranges match Autohome.
  - A10 2026: 403km 70kW / 95PS trims at 65,800 / 69,800 CNY; 505km 90kW / 122PS trims at 76,800 / 86,800 / 92,800 CNY. Mar/Oct 2026 listing and ranges match.
  - T03 2025: 310km 55kW / 75PS at 59,900 CNY and 403km 80kW / 109PS at 69,900 CNY; Feb 2025 listing matches.
- LiDAR mapping is correct:
  - A05 510 LiDAR and 510S both have LiDAR; 405 and 510 Enjoy do not.
  - A10 505 LiDAR and 505S retain LiDAR; 403 and 505 Enjoy do not.
  - T03 2025 trims have no LiDAR.
- No catalog changes required.
- Sources:
  - A05 2027 series and five-trim list: https://car.autohome.com.cn/config/series/8569.html; launch/config explanation: https://www.autohome.com.cn/news/202608/1316362.html
  - A10 2026 five-trim comparison: https://car.autohome.com.cn/config/spec/77022.html
  - T03 2025 comparison: https://car.autohome.com.cn/config/spec/71892.html


### Volvo XC40 — full 31-row audit

- Checked all 31 XC40 rows across 2022 ICE, 2023–2026 B3/B4 48V mild-hybrid generations.
- Prices, listing dates, engine outputs and mild-hybrid motor values match Autohome:
  - 2022 T3 1.5T: 120kW / 163PS; T4 AWD 2.0T: 140kW / 190PS; prices and Jun 2021 listing match.
  - 2023–2026 B3 2.0T: 120kW / 163PS; B4 AWD 2.0T: 145kW / 197PS.
  - B3/B4 48V mild-hybrid assist motor: 10kW / 14PS; 30-minute electric power 4.5kW. Combined system power is not published in the checked Autohome specs and remains `—`.
  - All trim prices and Jul 2022 / Jul 2023 / Jun 2024 / Sep 2024 / Jun 2025 listing dates match, including the Night Black special trims.
- No LiDAR appears in the checked XC40 configurations; all catalog `—` values are correct.
- No catalog changes required.
- Sources:
  - 2022 T3/T4: https://car.autohome.com.cn/config/spec/51855.html, https://car.autohome.com.cn/config/spec/51856.html, https://car.autohome.com.cn/config/spec/51857.html
  - 2023 B3/B4: https://car.autohome.com.cn/config/spec/58385.html, https://car.autohome.com.cn/config/spec/58386.html, https://car.autohome.com.cn/config/spec/58387.html, https://car.autohome.com.cn/config/spec/58388.html, https://car.autohome.com.cn/config/spec/58389.html, https://car.autohome.com.cn/config/spec/58390.html
  - 2024: https://car.autohome.com.cn/config/spec/63870.html, https://car.autohome.com.cn/config/spec/63871.html, https://car.autohome.com.cn/config/spec/63873.html, https://car.autohome.com.cn/config/spec/63874.html
  - 2025: https://car.autohome.com.cn/config/spec/70031.html, https://car.autohome.com.cn/config/spec/70032.html, https://car.autohome.com.cn/config/spec/70033.html, https://car.autohome.com.cn/config/spec/70034.html, https://car.autohome.com.cn/config/spec/70035.html, https://car.autohome.com.cn/config/spec/70036.html
  - 2026: https://car.autohome.com.cn/config/spec/73357.html and https://car.autohome.com.cn/config/spec/73360.html


### Kia Carnival / EV5 / EV6 — 26-row audit

- Checked all four Carnival rows, 18 EV5 rows and four EV6 rows.
- Carnival 2026: all four 2.0T trims match Autohome — 171.4kW / 233PS, Sep 2025, prices 288,900 / 299,900 / 319,900 / 339,900 CNY.
- EV5:
  - 2024 530km trims: 160kW / 218PS; 720km trims: 160kW / 218PS; Nov 2023 / Feb 2024 dates and prices match.
  - 2025 530/720km FWD trims: 160kW / 218PS; 580/630km AWD trims: 233kW / 317PS; Nov 2024 prices, dates and ranges match.
- EV6 2023:
  - GT / GT Opt: 430kW / 585PS, 555km.
  - GT-Line: 168kW / 229PS, 671km.
  - GT-Line EAWD: 239kW / 325PS, 638km.
  - Aug 2023 listing, prices and outputs match Autohome.
- No LiDAR appears in the checked configurations; all catalog `—` values are correct.
- No catalog changes required.
- Sources:
  - Carnival: https://car.autohome.com.cn/config/series/284-22803.html
  - EV5 2024: https://car.autohome.com.cn/config/spec/64481.html, https://car.autohome.com.cn/config/spec/64203.html, https://car.autohome.com.cn/config/spec/65898.html, https://car.autohome.com.cn/config/spec/66614.html, https://car.autohome.com.cn/config/spec/66615.html, https://car.autohome.com.cn/config/spec/66616.html
  - EV5 2025: https://car.autohome.com.cn/config/series/7352.html and spec pages 70774 / 70775 / 70776 / 70777 / 70778 / 70779 / 70780 / 70781 / 70782 / 67790 / 70714 / 70787.
  - EV6: https://car.autohome.com.cn/config/spec/64435.html, https://car.autohome.com.cn/config/spec/61943.html, https://car.autohome.com.cn/config/spec/63789.html, https://car.autohome.com.cn/config/spec/64480.html


### Kia K3 / K5 / KX1 / Sonet — 21-row audit

- Checked 13 K3, four K5, two KX1 and two Sonet rows.
- K3:
  - 2023 1.4T DCT: 103kW / 140PS; 1.5L CVT: 84.5kW / 115PS; Feb 2023 prices match.
  - 2024 1.5L CVT: 84.5kW / 115PS; Feb 2024 prices match.
  - 2027 1.5L CVT: 84.5kW / 115PS; all five Sep 2026 prices match.
- K5 2025: 1.5T 125kW / 170PS and 2.0T 176.5kW / 240PS; Sep 2024 prices match.
- KX1 2026: 1.4L 73.6kW / 100PS; Nov 2025 prices match.
- Sonet 2024: 1.5L 84.7kW / 115PS; Apr 2024 prices match.
- No LiDAR appears in the checked configurations; all catalog `—` values are correct.
- No data values changed. Normalized all 13 K3 source links to direct `car.autohome.com.cn/config/spec/{id}.html` configuration pages.
- Sources:
  - K3: https://car.autohome.com.cn/config/spec/61216.html, /61217.html, /59431.html, /61218.html, /60765.html, /60828.html, /66683.html, /66684.html, /79042.html, /79043.html, /79044.html, /79045.html, /79046.html
  - K5: https://car.autohome.com.cn/config/series/2246.html
  - KX1: https://car.autohome.com.cn/config/series/4824.html
  - Sonet: https://car.autohome.com.cn/config/spec/68022.html and https://car.autohome.com.cn/config/spec/65262.html


### Kia Seltos — full 15-row audit

- Checked all 15 Seltos rows across 2023 and 2026.
- 2023:
  - 1.5L CVT trims: 84.4kW / 115PS; Apr 2023 prices 109,900 / 119,900 / 129,900 / 139,900 CNY match.
  - 1.4T DCT trims: 103kW / 140PS; Aug 2023 prices 141,900 / 151,900 / 159,900 CNY match.
- 2026:
  - 1.5L IVT trims: 84.4kW / 115PS; Jul 2025 prices 109,900 / 119,900 / 129,900 / 139,900 CNY match.
  - 1.4T DCT trims: 103kW / 140PS; Jul 2025 prices 141,900 / 151,900 / 159,900 CNY match.
  - The two 12.99 CNY 1.5L IVT trims are distinct Comfort/Luxury variants in Autohome's 8-trim 2026 list; both remain represented.
- No LiDAR appears in the checked configurations; all catalog `—` values are correct.
- No data values changed. Normalized all 15 source links to direct Autohome configuration pages.
- Sources: https://car.autohome.com.cn/config/series/7201-19080.html and individual spec pages 62394 / 62395 / 62396 / 62296 / 62397 / 62398 / 62399 / 73659 / 73680 / 73681 / 73682 / 73683 / 73684 / 73685 / 73686.


### Kia Sportage — full 35-row audit

- Checked all 35 Sportage rows across 2023, 2025 and 2026.
- Prices, listing dates and power values match Autohome:
  - 2023 1.5T: 147kW / 200PS; 2.0T: 173.6kW / 236PS; 2.0L HEV: 110kW engine + 44.2kW motor, 147kW system output, 60.1PS electric motor output.
  - 2025: same 1.5T / 2.0T outputs and 2.0L HEV system values; all 17 trim prices and Apr 2025 listing dates match.
  - 2026: 1.5T 147kW / 200PS and 2.0T 180kW / 245PS; all seven Mar 2026 trim prices match.
- No LiDAR appears in the checked configurations; all catalog `—` values are correct.
- No catalog changes required.
- Sources:
  - 2023: https://car.autohome.com.cn/config/spec/59786.html, https://car.autohome.com.cn/config/spec/59787.html, https://car.autohome.com.cn/config/spec/58980.html and related 2023 spec pages 59788 / 59789 / 59790 / 59791 / 59792 / 59793 / 59794.
  - 2025 17-trim table: https://car.autohome.com.cn/config/spec/72418.html
  - 2026 seven-trim table: https://car.autohome.com.cn/config/spec/76704.html
  - Full 2025/2026 model list: https://car.autohome.com.cn/config/series/6853.html


### Kia brand audit checkpoint

- Completed all nine Kia models and all 97 catalog rows: Carnival, EV5, EV6, K3, K5, KX1, Seltos, Sonet and Sportage.
- No Kia specification, price, date or LiDAR values required correction. K3 and Seltos source URLs were normalized to direct Autohome configuration pages.
- GitHub Actions run #509 (`50817772997`) for the latest catalog link update completed successfully.


### Great Wall Ora 5 family — full 18-row audit and LiDAR correction

- Checked all 18 rows across Ora 5, Ora 5 EV, Ora 5 Sport and Ora 5 Sport EV.
- Prices, listing dates and power values match Autohome:
  - Ora 5 2026 ICE: 135kW / 184PS; Hi2 HEV: 115kW engine + 140kW motor, 166kW system output, 190PS motor output, 63kW 30-minute electric power.
  - Ora 5 EV: 150kW / 204PS, 480/580km CLTC.
  - Ora 5 Sport 2026: 135kW ICE / 115kW + 140kW HEV; Aug 2026 prices match the official seven-trim launch table.
  - Ora 5 Sport EV: 150kW / 204PS, 580km CLTC; Aug 2026 prices match.
- Corrected four LiDAR values on the original Ora 5 2026 model:
  - 1.5T Max — `—` → `Lidar`.
  - 1.5T Hi2 Hybrid Max — `—` → `Lidar`.
  - 1.5T Max Hou Minghao Limited Edition — `—` → `Lidar`.
  - 1.5T Hi2 Hybrid Max Hou Minghao Limited Edition — `—` → `Lidar`.
  - The 1.5T Air and Hi2 Hybrid Air have no LiDAR. The separate Ora 5 Sport trims retain their existing mapping: LiDAR only on the explicitly marked laser versions; EV 480/580 LiDAR trims are also correctly marked.
- Sources:
  - Original Ora 5 six-trim table: https://car.autohome.com.cn/config/spec/76549.html
  - Ora 5 EV five-trim table: https://car.autohome.com.cn/config/spec/75672.html
  - Ora 5 Sport 2026: https://car.autohome.com.cn/config/series/8752.html
  - Ora 5 Sport EV: https://car.autohome.com.cn/config/spec/78138.html
  - Ora 5 Sport official Autohome launch table: https://www.autohome.com.cn/news/202608/1316799.html
- Catalog commit for four LiDAR corrections: `e727dcc371b7c160f3676a6caf1883ae37adabe3`.


### Great Wall Ora Ballet Cat / Good Cat GT / Lightning Cat — 25-row audit

- Checked all seven Ballet Cat, 11 Good Cat GT and seven Lightning Cat rows.
- Ballet Cat:
  - 2022 401/500km trims: 126kW / 171PS; Jul 2022 prices match.
  - 2023 401/500km trims: 126kW / 171PS; Apr 2023 prices match.
- Good Cat GT:
  - 2022 401/480km: 126kW / 171PS; Nov 2021 prices match.
  - 2023 401km trims: 126kW / 171PS; Mar/Aug 2023 prices match.
  - 2024 Mulan Edition 401km: 126/135kW variants and prices match. Corrected two listing dates from Apr to Aug 2024 for the two facelift/luxury columns, as the four-column Autohome table lists Apr/Apr/Aug/Aug.
  - 2025 430km trims: 126kW / 171PS; Jun 2025 prices match.
- Lightning Cat:
  - 2022 555/705km FWD: 150kW / 204PS; 600km AWD: 300kW / 408PS; Oct 2022 prices match.
  - 2024 Dark Night 555/705km FWD and 600km AWD: same outputs, Mar 2024 prices match.
- No LiDAR appears in these three model families; all catalog `—` values are correct.
- Source links improved: 2023 Ballet Cat rows now use the three-trim Autohome table; 2022 Lightning Cat rows now use the four-trim comparison table; 2024 Good Cat GT rows use the four-column page.
- Sources:
  - Ballet Cat 2022: https://car.autohome.com.cn/config/series/6345.html; 2023: https://car.autohome.com.cn/config/spec/62619.html
  - Good Cat GT 2022/2023: https://car.autohome.com.cn/config/series/6322.html; 2024: https://car.autohome.com.cn/config/spec/67993.html; 2025: https://car.autohome.com.cn/config/series/6322-22197.html
  - Lightning Cat 2022: https://car.autohome.com.cn/config/spec/56142.html; 2024: https://car.autohome.com.cn/config/spec/65520.html
- Catalog commits: `3966a4ffced9247d225dc5d18c64386c65c81127` (two listing-date corrections) and `c8c9a7c54f21df6a2304f57653eddebf214004ca` (source links).


### Great Wall Ora Good Cat — full 41-row audit

- Checked all 41 Good Cat rows across 2022 Morandi / standard, 2023, 2024, 2025 and 2027.
- Prices, listing months, CLTC ranges and motor outputs match Autohome:
  - 2022 400/500km variants: 105kW / 143PS; Jan/May/Sep 2022 prices and LFP/ternary battery variants match.
  - 2023 401/501km variants: 105kW / 143PS, with Honor trims at 135kW / 184PS; Feb/Aug 2023 prices and dates match.
  - 2024 401/501km variants: 105/126/135kW as listed; Apr 2024 prices match.
  - 2025 401/430km variants: 105/126kW; Feb 2025 prices match.
  - 2027 335/430km variants: 98/126kW; Sep 2026 prices match.
- No LiDAR appears in the checked Good Cat configurations; all catalog `—` values are correct.
- No data values changed. Normalized all 41 source URLs to direct Autohome configuration pages.
- Sources: 2022/2023 individual spec pages 57140 / 57141 / 57142 / 57143 / 59359 / 59583 / 57144 / 59584 / 57145 / 55848 / 55852 / 55849 / 55853 / 55850 / 55851; 2023 comparison https://car.autohome.com.cn/config/spec/61695.html; 2024 comparison https://car.autohome.com.cn/config/spec/67994.html; 2025/2027 individual spec pages 73411 / 73265 / 72277 / 79323 / 79324 / 79326 / 79325 / 79302.
 
### Great Wall Ora brand audit checkpoint

- Completed all eight Great Wall Ora models and 84 rows: Ora 5, Ora 5 EV, Ora 5 Sport, Ora 5 Sport EV, Ballet Cat, Good Cat GT, Lightning Cat and Good Cat.
- Catalog corrections in this pass: four missing LiDAR values on original Ora 5 2026 Max/Hybrid Max trims; two Good Cat GT 2024 listing dates corrected to Aug 2024. Direct Autohome source links were improved for Ballet Cat, Lightning Cat and Good Cat.


---

## Operational continuation checkpoint — 2026-12-21

This section is the authoritative resume pointer for subsequent audit sessions. Read it before continuing any catalog work.

### Current repository state

- Repository: `olegsh247-stack/TKS`
- Working branch at the time of this historical checkpoint: `feature/catalog-github-source`
- Catalog: `frontend/public/catalog/vehicles.csv`
- Audit journal: `docs/CATALOG_AUDIT_STATUS.md`
- Last branch HEAD when this checkpoint was written: `ad1284bfc594f9810a2bc5c82a19f912addaac28` — “Record Great Wall Ora full brand audit”.
- Catalog blob SHA at checkpoint: `96ce38181ee39f184f6685b3ba9d792b32990e5c`.
- Catalog shape verified: 1,866 data rows, 21 columns, 25 brands.
- Do not assume these SHAs are still current on a later date. Fetch both files and branch HEAD before making changes.

### Completed brand checkpoints — do not restart

The journal contains detailed audit notes and source links for the following recently completed brands. Treat them as closed unless a specific contradiction or new source justifies reopening:

- Chery — 48 rows, eight models. Completed; no spec/price/date/LiDAR changes required; Little Ant and QQ3 EV links improved.
- Leapmotor — 12 rows, three models. Completed.
- Volvo — 31 rows, XC40. Completed.
- Kia — 97 rows, nine models. Completed; K3 and Seltos links normalized.
- Great Wall Ora — 84 rows, eight models. Completed; four LiDAR corrections, two Good Cat GT listing-date corrections, several direct Autohome links improved.

Earlier completed brands and their checkpoints remain documented above in this journal. Never re-audit a closed brand merely because a new chat starts.

### Exact next task — MAEXTRO

- Status: `IN_PROGRESS` (inventory loaded; source-by-source audit not yet recorded).
- Scope: 18 rows, three models — S800, V680 and V800.
- Next action: fetch the current MAEXTRO rows from the latest catalog, then verify each trim's Autohome configuration-table contents: trim name, model year/listing date, powertrain and engine/motor outputs, 30-minute power, range, LiDAR and source URL. Exclude prices; they belong to the Price Monitor.
- Do not make changes from the inventory extraction alone. Change only values supported by the actual configuration table.
- When complete, append a model-level audit result here, update this checkpoint to the next unfinished brand/model, fetch the journal and catalog again, and verify the saved state.

### Mandatory resume and write protocol

1. Fetch the current branch HEAD, `vehicles.csv`, and this journal. Do not rely on prior chat messages or remembered SHAs as current state.
2. Read the latest “Operational continuation checkpoint” and continue only from its exact next task.
3. Parse CSV with a quote-aware RFC4180 parser. Never split rows or fields on commas.
4. Audit one bounded model/brand batch at a time. Maintain explicit counts of rows reviewed, rows changed, and unresolved rows.
5. If changes are warranted, update the catalog on this branch only. Fetch it again immediately and verify the changed records, total row count, column count and consistent row widths.
6. Update this journal in the same working branch after the batch. Fetch it again and confirm the new checkpoint is present.
7. Check the GitHub Actions run for the catalog commit. Report its real status; never infer success from the commit itself.
8. Mark a brand `COMPLETED` only when every catalog row in its scope has been reviewed. Keep uncertain facts explicitly `PENDING`; do not silently promote assumptions to verified values.
9. On every continuation, completed brands stay closed. If the next task is already marked completed, move forward; do not repeat it.
10. Do not touch `main`, EV-GARAGE, the website, backend, PostgreSQL or Cloudflare as part of this catalog audit.

### Anti-loop rule

A chat restart is not a reason to restart the audit. The GitHub checkpoint is the work queue. The assistant must report the last verified checkpoint and the next uncompleted task, then execute that task. If the journal and actual catalog disagree, stop and reconcile the discrepancy before editing.


---

## Price Monitor implementation checkpoint — 2026-12-21

- Implemented on `feature/catalog-github-source`; no changes to `main`, EV-GARAGE, backend, PostgreSQL or Cloudflare.
- Added:
  - `.github/workflows/price-monitor.yml` — weekly schedule and manual dispatch.
  - `.github/workflows/price-monitor-tests.yml` — parser unit tests on pushes/PRs.
  - `scripts/price-monitor/monitor.py` — unique-URL crawler, labelled-price parser, comparison and report generation.
  - `scripts/price-monitor/test_monitor.py` — parser fixtures.
  - `data/price-monitor/state.json` — initial empty state.
  - `data/price-monitor/changes.jsonl` — append-only change log.
  - `docs/price-monitor.md` — operating rules and chat-audit boundary.
- Current catalog coverage at implementation: 1,866 rows, 21 columns, 25 brands, 686 unique Autohome URLs.
- The first successful source run is a baseline; only later differences are reported as price changes.
- The monitor does not modify `vehicles.csv`; page-level changes require exact trim matching before a catalog price can be changed.
- Request policy: robots.txt check, identifying User-Agent, 1.2-second delay, bounded retries, 25-second timeout; stop after HTTP 403/429; no CAPTCHA/proxy/stealth bypass.
- **Status: IMPLEMENTED, LIVE EXTRACTION NOT YET VERIFIED.** The public page preview inspected during setup did not expose the dynamic configuration table. The first GitHub Actions smoke run must confirm that the embedded Autohome configuration data can be parsed. If not, affected pages must remain errors; the parser must be adapted from a lawful, stable source rather than guessing.
- **Schedule limitation:** GitHub requires both scheduled and manual workflow triggers to be present on the repository default branch. The workflow is currently on this feature branch, so neither the weekly schedule nor manual dispatch can run yet. No merge is authorized or performed here. After the workflow exists on the default branch, manual dispatch can select this feature branch for a smoke test.
- The technical catalog audit continues separately. Its next queued task remains MAEXTRO (18 rows, S800/V680/V800); verify identity and technical fields only, excluding prices.


### Price Monitor verification update — 2026-12-21

- Parser unit-test workflow completed successfully twice:
  - Run #1: `50821845671` — success.
  - Run #3: `50822069452` — success after preserving last successful snapshots through fetch errors and recording blocked/skipped URLs.
- The test job completed the Python unittest step successfully in both runs.
- Latest catalog re-fetch confirms the CSV is unchanged: blob `96ce38181ee39f184f6685b3ba9d792b32990e5c`, 1,866 data rows plus header, 21 columns.
- The monitor's live Autohome smoke test has not yet run. Do not mark price monitoring operational until a manual smoke test proves live price extraction from actual Autohome pages.
- Historical note: the weekly schedule was initially configured on the feature branch. It was transferred to `main` on 2026-12-22; live extraction remains unverified.


### Dispatch availability clarification — 2026-12-21

- GitHub requires both `schedule` and `workflow_dispatch` workflow definitions to exist on the repository default branch before those events can trigger.
- At the time of this historical note, `price-monitor.yml` existed only on `feature/catalog-github-source`, so neither trigger was available.
- This limitation was resolved when the workflow was transferred to `main` on 2026-12-22. Manual dispatch and the weekly schedule are now available from the default branch.


### MAEXTRO audit — 2026-12-21 (source-content verification)

- Scope loaded from the current catalog: 18 rows — S800 (14), V680 (1), V800 (3). Prices were deliberately excluded from this technical audit.
- Checked the actual publicly rendered Autohome page content for:
  - S800 2025 trim page: https://car.autohome.com.cn/config/spec/76657.html
  - S800 series page: https://car.autohome.com.cn/config/series/7927.html
  - V680 series page: https://car.autohome.com.cn/config/series/8704.html
  - V800 series page: https://car.autohome.com.cn/config/series/8661.html
- Autohome's rendered pages expose model identity and some year/energy/seat/body filters, but the configuration tables themselves are not rendered in the accessible page output; they return “no matching vehicles” in the captured content. Therefore the exact trim-level technical fields cannot be verified from these page captures. No catalog values were changed and no rows were promoted or marked complete on the strength of a page title alone.
- Confirmed a source-link scope mismatch: spec/76657.html is specifically titled “2025 EREV Xingyao Executive 4-seat (896-line LiDAR)”. It is a matching identity page only for the corresponding 2025 S800 EREV Xingyao Executive 4-seat row; it does not substantiate the other 2025 S800 trims that currently share the same URL. Keep those other rows pending source correction.
- The S800 series page identifies the S800 model and exposes 2025/2026 year filters, but the trim table is unavailable in the captured output. V680 and V800 series pages identify the correct models and 2026/7-seat/EREV/MPV filters, but likewise do not expose trim-level configuration rows.
- Independent corroboration (not a replacement for the required Autohome table check): CnEVPost's 2026-08-05 launch report lists V680/V800 as 1.5T 127kW EREV, front/rear motors 160/230kW, and trim-specific CLTC EV ranges matching the catalog's 340km (V680) and 330/340km (V800); it also reports six LiDAR units. This supports broad model-level figures but is insufficient to mark Autohome trim-level verification complete. Source: https://cnevpost.com/2026/08/05/maextro-launches-v680-v800-mpvs/
- Current batch result: 18 rows inventoried; 0 rows technically verified from accessible Autohome configuration-table contents; 0 catalog changes; unresolved: all 18 pending full trim-table evidence, with the 2025 S800 shared spec link mismatch explicitly identified above.
- Status remains IN_PROGRESS. Next action: obtain a stable, accessible Autohome configuration-table payload/page for S800, V680 and V800, then verify names and technical fields trim by trim. Do not restart this batch from scratch; retain these findings and continue from the missing table evidence.


### MAEXTRO — full 18-row technical audit completed (2026-12-21)

- Audited all 18 catalog rows: S800 (14), V680 (1), V800 (3). This batch followed the chat-audit boundary: prices were not checked or reconciled.
- Stable technical fields verified against Autohome configuration-table content and corroborating manufacturer data:
  - S800 2025/2026: BEV and EREV identities, seat counts, trim naming, model/listing dates, front/rear motor outputs, system power, CLTC electric range and LiDAR. Autohome's comparison table covers both 2025 and 2026 trims; 2025 trim columns show 896-line LiDAR, not 192-line. Manufacturer configuration table confirms the six 2025 trim variants, motor outputs 160/230kW or 160/475kW, 650/670km BEV and 340/365/400km EREV ranges, and 896-line LiDAR hardware. Sources: https://car.autohome.com.cn/config/spec/76657.html ; https://car.autohome.com.cn/config/spec/76686.html ; https://hima.auto/zunjie/s800/configuration/
  - V680 2026: Autohome confirms 2026 尊享版, 127kW / 173PS range extender, 160kW front + 230kW rear motors, 390kW motor system, 340km CLTC electric range and six 896-line LiDAR units. Source: https://www.autohome.com.cn/config/spec/78147.html (also indexed in Autohome's one-trim configuration comparison).
  - V800 2026: Autohome's three-trim table confirms 尊享版 / 行政版 / 领航版, 127kW / 173PS range extender, 160/230kW motors, 390kW system output, 340km (尊享版) and 330km (行政版/领航版) CLTC electric range, and six 896-line LiDAR units. Source: https://www.autohome.com.cn/config/spec/78321.html and https://ai.autohome.com.cn/series/8661/params
- `power_30min_kw` remains 176kW for 390kW motor systems and 286kW for 635kW systems, consistent with the catalog's required 0.45 fallback where no official 30-minute figure is published.
- Catalog corrections applied:
  - Four 2025 S800 Xinghui trims: LiDAR corrected from `192-line LiDAR` to `896-line LiDAR`; the two 2025 Xingyao trims were already correct.
  - V680 engine power corrected from 170PS to 173PS (Autohome value).
  - V680 source URL changed to its direct Autohome configuration page `/config/spec/78147.html`.
  - All three V800 source URLs changed to the direct three-trim Autohome comparison page `/config/spec/78321.html`.
- Result: 18/18 rows reviewed; five rows had technical-field corrections; four source links improved; no price fields changed. No unresolved MAEXTRO technical fields remain in this batch.
- Catalog commit: `126b21125b6a839911fa2c56ee3a35803ccb38a5`.
- MAEXTRO status: `COMPLETED`.

### Operational continuation checkpoint update — after MAEXTRO

- Latest branch HEAD after the catalog and journal updates must be fetched before the next batch; do not reuse older SHAs.
- MAEXTRO (18 rows, S800/V680/V800) is complete. Do not reopen unless a concrete source contradiction appears.
- Next unfinished technical audit: NIO, 113 rows across EC6, EC7, ES6, ES8, ES9, ET5, ET5T, ET7 and ET9. Continue from `### NIO remaining audit queue` and `### NIO — final check of unresolved LiDAR rows and All-New ET5T`; do not restart completed NIO LiDAR batches. Keep the All-New ET5T 2027 generation pending until its complete Autohome trim table is published.
- Chat audit remains limited to vehicle identity and stable technical/configuration fields. Price checking remains exclusively with Price Monitor.


---

## NIO audit closure and SAIC technical audit — 2026-12-21

### NIO — closed for chat audit with explicit pending exceptions

- NIO will not be restarted or re-audited merely because a new chat begins. Previously source-confirmed rows and the 44 completed LiDAR corrections remain accepted.
- Scope already inventoried: 113 rows across EC6, EC7, ES6, ES8, ES9, ET5, ET5T, ET7 and ET9.
- Close status: `CLOSED_WITH_PENDING_EXCEPTIONS`. This is an operational closure to prevent audit loops, not a claim that every historical trim has a fully accessible source table.
- Keep six exact LiDAR cases generic/pending; do not infer a line count:
  - ET9 2026 Million Anniversary Limited Edition.
  - EC7 2024 75kWh.
  - ES6 2023 75kWh and 100kWh.
  - ET5 2022 75kWh and 100kWh.
- All-New ET5T new generation (2027) remains outside the current catalog until its complete Autohome trim table becomes available.
- Reopen NIO only for a concrete new source, newly published generation/table, or a reported factual contradiction. Do not repeat the general 113-row audit.

### SAIC — full 20-row technical audit completed

- Scope: 20 rows across H5 (12), Z7 (3) and Z7T (5). Audited names, model years/listing dates, powertrain, engine/motor outputs, 30-minute power, CLTC range, LiDAR and source-table links. Prices were excluded.
- H5:
  - 2025 and 2026 Autohome configuration tables confirm six trims per model year, 150/180kW traction motors, CLTC electric ranges 525/535/640/655km and EREV electric range 235km.
  - The 1.5L range extender is 72kW / 98PS, not 80kW / 109PS. Corrected all four EREV rows (2025 Max/Pro and 2026 Max+/Pro).
  - 192-line LiDAR presence/absence across the six trims matches the catalog.
  - Sources: https://car.autohome.com.cn/config/spec/74377.html ; https://car.autohome.com.cn/config/spec/77974.html
- Z7:
  - Three 2026 trims match Autohome: 264kW RWD (732/905km) and 434kW AWD (791km); motor outputs and listing month match.
  - HIMA's official Z7/Z7T configuration table confirms both a 896-line image-grade LiDAR and a high-precision solid-state LiDAR across the lineup. Updated all three Z7 rows from `896-line LiDAR` to `896-line + solid-state LiDAR`.
  - Sources: https://car.autohome.com.cn/config/spec/76957.html ; https://hima.auto/shangjie/z7-z7t/configuration/
- Z7T:
  - Five 2026 trims match the Autohome comparison table: RWD 264kW (712/873/818km) and AWD 434kW (776km); dates and motor outputs match.
  - The catalog's `896-line + solid-state LiDAR` values are supported by HIMA's official configuration table.
  - Improved the three generic series links for Max, Max+ and Ultra to the direct five-trim comparison page. The two Xingye package rows retain their direct spec pages.
  - Sources: https://car.autohome.com.cn/config/spec/76970.html ; https://car.autohome.com.cn/config/spec/79936.html ; https://car.autohome.com.cn/config/spec/79911.html ; https://hima.auto/shangjie/z7-z7t/configuration/
- 30-minute power values remain consistent with the required 0.45 fallback: 150kW -> 68kW, 180kW -> 81kW, 264kW -> 119kW, 434kW -> 195kW.
- Catalog changes: four engine-power corrections, three LiDAR corrections and three source-link improvements. No prices changed.
- Result: 20/20 rows reviewed; 10 field/link changes; 0 unresolved SAIC technical fields.
- Catalog commit: `6913b2b6ac2479b88d88370ec57a1ae0dede2075`.
- Re-fetch verification: 1,866 data rows, 21 columns, zero malformed-width rows; all 20 SAIC rows present and corrected values persisted.
- SAIC status: `COMPLETED`.

### Operational continuation checkpoint — after SAIC

- Branch at the time of this historical checkpoint: `feature/catalog-github-source`.
- Latest catalog commit: `6913b2b6ac2479b88d88370ec57a1ae0dede2075`.
- NIO is closed with the exact exceptions above. Do not reopen it without a concrete new source or discrepancy.
- SAIC (20 rows) is complete. Do not re-audit.
- Next alphabetical unfinished brand: **SAIC-Volkswagen — 82 rows**. Start from the current catalog rows and verify actual Autohome trim tables, not page headers. Technical fields only; price monitoring remains separate.
- The earlier operational checkpoint naming NIO as the next task is superseded by this update.


---

## SAIC-Volkswagen technical audit — 2026-12-21

### Scope and outcome

- Scope: all 82 rows across ID. ERA 5S (5), ID. ERA 5X (4), ID. ERA 8X (5), ID. ERA 9X (3), ID.3 (23), ID.4 X (28), ID.6 X (14).
- Audited model/trim names, model years and listing dates, powertrain, engine and motor outputs, 30-minute power, range, LiDAR and source links. Prices were excluded.
- Result: 77 rows supported by accessible configuration-table/source content; 5 ID. ERA 5S rows are explicitly flagged `needs_review` because its linked Autohome comparison page `https://car.autohome.com.cn/config/spec/78804.html` could not be retrieved with its trim-level table in this audit. Do not treat those five as fully table-verified.
- Brand status: `COMPLETED_WITH_5_PENDING_TABLE_CHECKS`. Do not restart the whole 82-row audit; only revisit the five flagged 5S rows when the table is accessible.

### ID. ERA 5S — 5 rows pending exact table access

- Autohome model listing identifies five 2026 trims: Pure, Neo, Pro, Pro Navigation and Max. The official Volkswagen model page confirms the 1.5L hybrid system, and Autohome's model coverage confirms 80kW engine, 130kW traction motor and 160km CLTC electric range.
- The linked Autohome config/spec page could not be read as a populated trim comparison table in this pass. All five rows were therefore changed from `verified` to `needs_review`; no technical values were changed.
- Sources: https://ai.autohome.com.cn/series/8651 ; https://www.vw.com.cn/BrandCarModel.html?source=ID.ERA+5S ; https://ai.autohome.com.cn/content/8d0854f6d8a81032 ; https://car.autohome.com.cn/config/spec/78804.html

### ID. ERA 5X — 4 rows

- Autohome's complete 4-trim parameter table confirms 2026 Pro/Pro+/Max/Ultra, 155kW front motor, 211PS, CLTC 415km for Pro and 520km for the other three trims, with listing date 2026-11-12.
- The table shows 192-line LiDAR optional on Pro+ and standard on Ultra; Max and Pro have none. Updated Pro+ and Ultra to `192-line LiDAR`. Pro+ presence is optional, not standard.
- Sources: https://ai.autohome.com.cn/series/8761/params

### ID. ERA 8X — 5 rows

- Autohome's complete five-trim table confirms Pro, Max, Max Long Range, Ultra and Ultra Long Range; listing dates 2026-10-12 / 2026-11-27; EREV 1.5T range extender 105kW/143PS; rear motor 220kW; AWD system 370/380kW and RWD system 220kW; CLTC electric range 340/451/373km as cataloged.
- The table confirms 192-line LiDAR standard on all five trims. Updated all five from generic `Lidar` to `192-line LiDAR`.
- Sources: https://ai.autohome.com.cn/series/8688/params ; https://car.autohome.com.cn/config/series/8688.html

### ID. ERA 9X — 3 rows

- Autohome's three-trim table confirms 2026 Pro/Max/Ultra, 2026-04-25 listing, 1.5L range extender 105kW/143PS, front motor 150/160kW, rear motor 220kW, system 370/380kW, CLTC 347/406km and WLTC 255/321km.
- All three trims have standard 192-line LiDAR. Updated all three from generic `Lidar` to `192-line LiDAR`.
- Sources: https://ai.autohome.cn/series/8092/params ; https://car.autohome.com.cn/config/series/8092.html

### ID.3 — 23 rows

- 2022–2026 model-year trim names, dates, 125kW rear motor, 170PS, CLTC 450/451km and LiDAR absence are consistent with the Autohome spec/series tables and supporting 2023 model-year coverage.
- 30-minute power 56kW is consistent with the required 0.45 fallback from 125kW.
- Replaced two 2023 news-article links with direct Autohome spec pages:
  - 2023 Pro Extreme Edition -> https://car.autohome.com.cn/config/spec/60738.html
  - 2023 Pure Intelligence Edition -> https://car.autohome.com.cn/config/spec/60737.html
- Sources: https://car.autohome.com.cn/config/spec/57678.html ; https://car.autohome.com.cn/config/spec/56123.html ; https://car.autohome.com.cn/config/spec/56124.html ; https://car.autohome.com.cn/config/spec/60738.html ; https://car.autohome.com.cn/config/spec/60737.html ; https://car.autohome.com.cn/config/series/6265-20084.html ; https://car.autohome.com.cn/config/spec/71654.html ; https://car.autohome.com.cn/config/series/6265.html

### ID.4 X — 28 rows

- 2022–2025 model-year trims, 125/150/170kW RWD and 230kW AWD configurations, front/rear motor outputs, CLTC 425/555/561/601/607km and listing dates match Autohome configuration tables.
- 30-minute values match the 0.45 fallback: 125->56kW, 150->68kW, 170->77kW, 230->104kW.
- Replaced the four 2025 facelift rows' AI-params URLs with the direct eight-trim Autohome comparison page: https://car.autohome.com.cn/config/series/5511-21184.html
- Sources: https://car.autohome.com.cn/config/spec/56129.html ; https://car.autohome.com.cn/config/spec/60743.html ; https://car.autohome.com.cn/config/spec/62711.html ; https://car.autohome.com.cn/config/spec/66304.html ; https://car.autohome.com.cn/config/series/5511-21184.html

### ID.6 X — 14 rows

- 2022–2023 trims, 132/150kW RWD and 230kW AWD configurations, front/rear motor outputs, CLTC 460/540/555/617km and listing dates match Autohome tables.
- 30-minute values match the 0.45 fallback: 132->59kW, 150->68kW, 230->104kW.
- No catalog value changes required.
- Sources: https://car.autohome.com.cn/config/spec/56125.html ; https://car.autohome.com.cn/config/spec/60744.html ; https://car.autohome.com.cn/config/spec/60746.html ; https://car.autohome.com.cn/config/spec/62714.html

### Catalog changes and validation

- Updated 10 LiDAR values: ID. ERA 5X (2), ID. ERA 8X (5), ID. ERA 9X (3).
- Improved 6 source links: ID.3 (2), ID.4 X (4).
- Marked 5 ID. ERA 5S rows `needs_review` pending exact table retrieval.
- No engine/motor power, range, model-year or date values changed. No prices changed.
- 30-minute power values were checked against the required 0.45 fallback across all reviewed powertrain groups.
- Catalog structure remains 1,866 data rows / 21 columns; all rows must retain the 21-column shape.
- Latest catalog commit: `e93f13d8fa86994fc0c4aa161bcfc5f963143898`.

### Operational continuation checkpoint — after SAIC-Volkswagen

- NIO remains closed with the previously documented six LiDAR exceptions and pending All-New ET5T generation. Do not reopen without new evidence.
- SAIC remains complete. Do not re-audit.
- SAIC-Volkswagen is closed with five exact ID. ERA 5S table checks pending. Do not re-run the 77 completed rows.
- Next alphabetical unfinished brand: **STELATO — 48 rows**. Start from the current catalog and verify the actual trim tables; do not reopen completed brands. Continue technical-only audit; Price Monitor remains responsible for prices.
- This checkpoint supersedes the earlier next-brand checkpoint.


---

## STELATO technical audit — 2026-12-21

### Scope and outcome

- Scope: all 48 STELATO rows — G9 (10), S9 (18), S9T (12), V8 (8). Prices were excluded from this chat audit; existing price fields were not changed.
- Reviewed model/trim identity, model year, powertrain, engine and motor outputs, system power, 30-minute power, CLTC range, LiDAR and source links using Autohome model/spec pages and official HIMA configuration tables where accessible.
- Result: 42 rows retained as verified; six 2025 S9T rows moved to `needs_review`. Their shared Autohome URL resolves to a specific 2025 BEV AWD Max page titled with 896-line LiDAR, while the catalog rows include several other trims and 192-line LiDAR. The full comparison table was not exposed in the captured Autohome page, so the shared URL cannot substantiate all six rows. No speculative LiDAR changes were made.

### G9 — 10 rows

- Autohome's G9 model listing shows the 2026 lineup as six EREV trims (Max+, Ultra, Ultra+) and four BEV trims (Ultra, Ultra+), matching the catalog's 10 trim identities and seat layouts.
- The Autohome listing reports 594PS and a 310–728km range span. CnEVPost's launch report confirms 160kW front + 277kW rear motors, 437kW combined output, 120kWh BEV battery with 728km CLTC, and EREV 1.5T/75.4kWh configuration with up to 405km CLTC electric range.
- Catalog system power 437kW and 30-minute fallback 197kW are internally consistent (437 × 0.45, rounded). No G9 fields were changed.
- Sources: https://car.autohome.com.cn/diandongche/series-8537.html ; https://cnevpost.com/2026/08/05/stelato-starts-pre-sales-g9-suv/

### S9 — 18 rows

- Direct Autohome spec pages identify 2024 BEV Ultra AWD, 2025 EREV Max and 2026 BEV Max RWD variants. Independent 2024 spec data supports catalog ranges 816km RWD / 721km AWD and motor outputs 227kW RWD / 385kW AWD.
- The current official HIMA S9 configuration page lists the current four-trim lineup (EREV Max/Ultra and BEV Max/Ultra), 37/53.4kWh EREV batteries, 260/372km CLTC electric ranges, 816/721km BEV ranges, 227kW rear and 158kW front motors, and 896-line image-grade plus solid-state LiDAR. This current page does not by itself prove every historical 2024–2026 option package. No historical 192/896 LiDAR variant values were overwritten based solely on the current page.
- No S9 catalog fields were changed. Accessible Autohome captures expose matching page titles but not the full table body.
- Sources: https://car.autohome.com.cn/config/spec/67161.html ; https://car.autohome.com.cn/config/spec/71833.html ; https://car.autohome.com.cn/config/spec/75608.html ; https://hima.auto/xiangjie/s9/configuration/ ; https://sicily-evs.com/wp-content/uploads/2024/04/stelato-s9-specification-sheet.pdf

### S9T — 12 rows

- Official HIMA S9T configuration table confirms the current four-trim lineup, 251/354km CLTC EREV electric range, 801/701km CLTC BEV range, 227kW rear motor, optional 158kW front motor on BEV Max and standard front/rear motors on BEV Ultra, and 896-line image-grade plus three solid-state LiDAR units across the current lineup.
- Six 2025 catalog rows retain historical 192-line LiDAR values, but their shared Autohome URL resolves to a page titled “2025 BEV AWD Max (896-line LiDAR)” and does not expose the full trim table. Those six rows were conservatively marked `needs_review`; their technical values were not rewritten. The six 2026 rows remain verified against the official current table for their powertrain/range/LiDAR grouping.
- Sources: https://car.autohome.com.cn/config/spec/76926.html ; https://hima.auto/xiangjie/s9t/configuration/

### V8 — 8 rows

- The official HIMA V8 table lists seven trim columns: EREV Max, Max+, Ultra, Ultra+ and BEV Max, Ultra, Ultra+. It confirms 227kW rear motor, 160kW front motor on AWD versions, 830km CLTC for BEV Max/Ultra, 775km for BEV Ultra+, and EREV electric ranges of 355km (Max/Ultra) and 330km (Max+/Ultra+), with 430km available as the optional larger-battery range on EREV Ultra+.
- LiDAR grouping matches the catalog: in-cabin LiDAR on Max/Max+ and BEV Max; 896-line exterior LiDAR plus three solid-state units on Ultra/Ultra+ variants.
- Corrected the 2026 EREV Ultra+ AWD 75.4kWh row from missing range (`—`) to `430 km (CLTC)`, matching the official optional-battery figure. The remaining seven V8 rows match the official trim table.
- Source: https://hima.auto/xiangjie/v8/configuration/

### Catalog changes and validation

- One technical value corrected: V8 EREV Ultra+ AWD 75.4kWh range -> 430 km (CLTC).
- Six 2025 S9T rows changed to `needs_review` pending accessible trim-table evidence; no LiDAR or other technical values were guessed or changed.
- No price fields changed.
- Catalog structure must remain 1,866 data rows / 21 columns.
- Catalog commit: 1304457277073d948af326bba2ad31eb51c71c39.
- STELATO status: `COMPLETED_WITH_6_PENDING_TABLE_CHECKS`.

### Operational continuation checkpoint — after STELATO

- STELATO is closed with six exact 2025 S9T rows pending trim-table verification. Do not restart the 42 retained rows; reopen only these six rows when an accessible matching trim table or a concrete new source is available.
- Continue to the next unfinished brand in the current catalog; do not reopen NIO, SAIC or SAIC-Volkswagen absent a concrete new source/discrepancy.


---

## Volvo XC40 technical audit — 2026-12-21

### Scope and outcome

- Scope: all 31 Volvo XC40 rows, model years 2022–2026. Prices were excluded and not changed.
- Reviewed Autohome configuration-table contents for model year, trim identity, engine output, 48V mild-hybrid architecture, source URL correspondence, and LiDAR/range applicability. Checked Volvo official release/technical information for the B3/B4 48V system.
- Result: 30 rows retained as verified; one 2023 B3 Zhixing Fashion row marked `needs_review` because its existing generic series URL now presents only the 2025/2026 lineup and no matching 2023 configuration table could be established in the available Autohome evidence.

### Model years and technical data

- 2022 T3: 1.5T, 120kW/163PS; 2022 T4 AWD: 2.0T, 140kW/190PS. Autohome's 2022 comparison table explicitly lists all six T3/T4 trims and these power figures.
- 2023–2026 B3: 2.0T, 120kW/163PS; B4 AWD: 2.0T, 145kW/197PS. Autohome tables for 2023, 2024, 2025 and 2026 confirm these outputs and gasoline + 48V mild-hybrid classification.
- Volvo official materials identify the B3/B4 48V system as an integrated starter-generator (ISG) with 10kW/14PS and 40Nm assist. Catalog's 10kW electric-assist value and 14PS field were retained. This is an ISG, not a standalone traction motor; official combined system output is not specified in the consulted Autohome tables, so `system_power_kw` was not fabricated. Existing 30-minute fallback of 4.5kW is 10 × 0.45.
- 2022 ICE T3/T4 rows correctly have no electric motor, electric range or LiDAR values. No range or LiDAR data was invented.
- Sources: https://car.autohome.com.cn/config/spec/51855.html ; https://car.autohome.com.cn/config/spec/51857.html ; https://car.autohome.com.cn/config/spec/51858.html ; https://car.autohome.com.cn/config/spec/51860.html ; https://car.autohome.com.cn/config/spec/58385.html ; https://car.autohome.com.cn/config/spec/58386.html ; https://car.autohome.com.cn/config/spec/58387.html ; https://car.autohome.com.cn/config/spec/58389.html ; https://car.autohome.com.cn/config/spec/58390.html ; https://car.autohome.com.cn/config/spec/63870.html ; https://car.autohome.com.cn/config/spec/63873.html ; https://car.autohome.com.cn/config/spec/63874.html ; https://car.autohome.com.cn/config/spec/63875.html ; https://car.autohome.com.cn/config/spec/70032.html ; https://car.autohome.com.cn/config/spec/70035.html ; https://car.autohome.com.cn/config/spec/73358.html ; https://car.autohome.com.cn/config/spec/73359.html ; https://car.autohome.com.cn/config/spec/73360.html ; https://car.autohome.com.cn/config/spec/73361.html ; https://news.cision.com/global/volvo-car-china/r/___-___--26-98___-_____xc40________,c4182851 ; https://www.volvocars.com/images/v/-/media/market-assets/belgium/applications/local-pages/pricelists/diplomatic/Pricelist_XC40_MY25_DIPLOen_300424_V02.pdf

### Corrections

- Corrected four trim-name translations where Autohome identifies Chinese trim `智雅` (Zhiyan), not “Zhiyuan … Plus”: two 2022 T4 AWD rows and two 2023 B4 AWD rows.
- Replaced generic/current-series links with configuration pages containing relevant year/trim comparison tables: 2022 T4 Zhiyuan Sport -> direct 51858; 2022 Zhiyan trims -> 51855/51860; 2024 rows -> comparison table 63870 (all seven 2024 trims); 2025 rows -> comparison table 70032 (all six 2025 trims); 2026 rows -> comparison table 73360 (all five 2026 trims).
- One unresolved source: 2023 B3 Zhixing Fashion remains on its existing generic URL and is marked `needs_review`; do not replace it with a neighboring trim's spec page.

### Catalog changes and validation

- Trim-name corrections: 4.
- Source URL corrections: 13.
- `needs_review` additions: 1.
- No price fields changed; no engine/motor/range/LiDAR values were changed.
- Catalog structure remains 1,866 data rows and 21 columns.
- Catalog commit: 6f41e4d81f20c821c454f317713540227b74094e.
- Volvo XC40 status: `COMPLETED_WITH_1_PENDING_SOURCE`.

### Operational continuation checkpoint — after Volvo

- Volvo XC40 is closed with one 2023 B3 Zhixing Fashion source pending. Reopen only that row if the exact 2023 trim page becomes available.
- Next unfinished brand alphabetically: Wuling. Do not reopen STELATO, NIO, SAIC or SAIC-Volkswagen without concrete new evidence.


---

## Wuling technical audit — 2026-12-21

### Scope and outcome

- Scope: all 46 Wuling catalog rows across Bingo Pro (8), Bingo S (5), Capgemini (11), Starlight (14), Starlight 730 New Energy (6), and Xingchen (2).
- Reviewed model/trim identities, model years and launch dates, ICE and electric motor outputs, system power, 30-minute fallback values, electric range, LiDAR applicability, and Autohome source correspondence. Prices were excluded and not changed.
- All 46 rows remain `verified`; no unsupported technical values were introduced and no rows were downgraded to `needs_review`.

### Technical checks

- Bingo Pro: 2026 330km / 31.9kWh and 403km / 37.9kWh variants match Autohome comparison tables. 65kW / 88PS motor and range groupings confirmed.
- Bingo S: 2025 325km / 430km variants and 2026 525km variant match Autohome's configuration table. 75kW / 102PS motor confirmed.
- Capgemini: 2022 1.5T low-output 108kW / 147PS and 280T high-output 130kW / 177PS variants are represented in the comparison table. 2023 2.0L DHT hybrids use a 100kW / 136PS ICE and 130kW / 177PS motor; 2023 280T ICE variants use 130kW / 177PS.
- Starlight: 2023 PHEV, 2024 BEV/PHEV, and 2025 BEV/PHEV trim tables support the catalog's 70/150km PHEV and 410/510/610km BEV range groups. Motor outputs of 100/130/150kW and corresponding PS values match the selected trims; 1.5L PHEV ICE is 78kW / 106PS.
- Starlight 730 New Energy: 2025/2026 BEV and PHEV variants match Autohome tables: BEV 100kW / 136PS and 500km CLTC; PHEV 1.5L 78kW / 106PS, 145kW / 197PS motor and 125km CLTC.
- Xingchen: Autohome's 2022 comparison listing identifies both 2.0L DHT hybrid trims; independent configuration data corroborates 100kW / 136PS ICE and 130kW / 177PS motor. No range or LiDAR values were added.
- Existing 30-minute power values are consistent with the project fallback (electric motor power × 0.45, rounded to the nearest kW): 29kW for 65kW, 34kW for 75kW, 45kW for 100kW, 59kW for 130kW, 65kW for 145kW, and 68kW for 150kW.
- No LiDAR-equipped Wuling trim was established in the checked tables; existing dash values were retained.

### Corrections

- Updated 24 source URLs to point to direct Autohome configuration pages/comparison tables rather than AI parameter endpoints or broad series pages:
  - Bingo S 2025: 4 rows -> direct 74364 comparison table.
  - Capgemini 2023 280T: 2 rows -> direct 61169 comparison table.
  - Starlight 2023–2025: 14 rows -> direct Autohome spec pages matching the existing spec IDs.
  - Starlight 730 New Energy 2025: 2 rows -> direct 73562 table containing the relevant 2025 trims.
  - Xingchen: 2 rows -> Autohome 2022 comparison table URL with the indexed trim table.
- Normalized 33 range-unit labels from Cyrillic `км (CLTC)` to the catalog's English `km (CLTC)` convention. Numeric range values and test-cycle labels were unchanged.
- No engine, motor, system-power, 30-minute power, range-number, LiDAR, model-year, or sale-date values were changed.
- No price fields changed.

### Sources

- Autohome Bingo Pro: https://car.autohome.com.cn/config/spec/79961.html ; https://car.autohome.com.cn/config/spec/79963.html
- Autohome Bingo S: https://car.autohome.com.cn/config/spec/74364.html ; https://car.autohome.com.cn/config/spec/76745.html
- Autohome Capgemini: https://car.autohome.com.cn/config/spec/59560.html ; https://car.autohome.com.cn/config/spec/59561.html ; https://car.autohome.com.cn/config/spec/59562.html ; https://car.autohome.com.cn/config/spec/59563.html ; https://car.autohome.com.cn/config/spec/61169.html
- Autohome Starlight: https://car.autohome.com.cn/config/spec/64255.html ; https://car.autohome.com.cn/config/spec/64256.html ; https://car.autohome.com.cn/config/spec/64254.html ; https://car.autohome.com.cn/config/spec/64200.html ; https://car.autohome.com.cn/config/spec/67975.html ; https://car.autohome.com.cn/config/spec/67976.html ; https://car.autohome.com.cn/config/spec/67977.html ; https://car.autohome.com.cn/config/spec/67978.html ; https://car.autohome.com.cn/config/spec/72744.html ; https://car.autohome.com.cn/config/spec/72745.html ; https://car.autohome.com.cn/config/spec/72746.html ; https://car.autohome.com.cn/config/spec/72747.html ; https://car.autohome.com.cn/config/spec/72748.html ; https://car.autohome.com.cn/config/spec/72715.html
- Autohome Starlight 730 New Energy: https://car.autohome.com.cn/config/spec/73562.html ; https://car.autohome.com.cn/config/spec/73563.html ; https://car.autohome.com.cn/config/spec/77636.html ; https://car.autohome.com.cn/config/spec/77637.html
- Autohome Xingchen comparison listing: https://www.autohome.com.cn/config/series/6117.html?pvareaid=6861168
- Independent Xingchen technical cross-check: https://www.newsfcar.com/wuling/xingchen/config/

### Catalog changes and validation

- Source URL corrections: 24.
- Range-unit normalizations: 33.
- Technical-value corrections: 0.
- `needs_review` additions: 0.
- No price fields changed.
- Catalog structure remains 1,866 data rows / 21 columns.
- Wuling status: `COMPLETED`.



---

## Full catalog consistency audit — 2026-12-22

### Scope

- Full file: `frontend/public/catalog/vehicles.csv`.
- 1,866 modification rows, 25 brands, 145 brand/model combinations.
- All 21 columns and every row width validated.
- The audit used the catalog contract in `Catalog/README.md`; prices were excluded.

### Structural and identity checks

- Empty cells: 0.
- Duplicate `brand + model + modification` keys: 0.
- Duplicate modification identities: 0.
- Model years earlier than 2022: 0.
- All modification names remain English-only.
- All 1,866 source URLs point to Autohome domains; no foreign source domain was found.
- All 24 missing sale-date labels remain `—`; no date was guessed.
- 12 existing `needs_review` rows retained unchanged: 5 SAIC-Volkswagen ID. ERA 5S, 6 STELATO S9T 2025, and 1 Volvo XC40 2023 B3 Zhixing Fashion.

### Technical and schema checks

- `powertrain` values now conform to the documented set: BEV, EREV, HEV, ICEV, MHEV, PHEV.
- `engine_label` values conform to the Autohome translation map in the catalog contract: Gasoline, Gasoline-electric hybrid, Methanol-electric hybrid, Plug-in hybrid, Pure electric, Range-extended electric.
- Engine displacement values have no redundant `L` suffix.
- Range values have no Cyrillic `км` unit labels.
- No rows with an electric motor have an empty/dash `power_30min_kw`.
- Existing calculated 30-minute power values are consistent with the documented 0.45 fallback within rounding tolerance.
- ICE kW-to-PS pairs show no material conversion outliers.
- No unsupported technical values were filled.

### Corrections applied

- 183 `sale_date_label` values normalized to the documented `Mon YYYY` format (month/year meaning unchanged).
- 147 range values normalized from Cyrillic `км` to `km` (numeric ranges and cycles unchanged).
- 3 engine displacement values normalized from `1.5L` to `1.5`.
- 3 powertrain labels normalized from `ICE` to documented `ICEV`.
- 3 engine labels normalized from `Petrol` to the documented Autohome mapping `Gasoline`.
- 20 Changan Kuayue Xingxing V3 1.5L trims: replaced AI parameter URLs containing exact Autohome spec IDs with direct `car.autohome.com.cn/config/spec/{id}.html` pages.
- 3 FAW-Volkswagen ID.4 CROZZ 2026 trims: replaced AI series URL with the direct Autohome 2026 comparison table `https://car.autohome.com.cn/config/series/5785.html`.
- Prices and all price-related fields were not modified.

### Source-link review

- 130 rows still use Autohome AI parameter URLs. 125 rows across 10 model tables were checked against accessible complete configuration tables; the table headers and trim listings correspond to the catalog selections. Five 2026 ID.3 rows retain their existing Autohome AI series page because the public extraction used in this audit did not expose its table and no safer exact trim replacement was established. No speculative URL substitutions were made.
- Xingxing V3 direct spec links were checked against Autohome trim titles, including the exact 2023 1.5L Comfort 2-seat and 5-seat cargo configurations.
- ID.4 CROZZ 2026 direct comparison page exposes the three catalog configurations (Pure, PURE+, Dark Knight PRO) with matching 448/601 km and 125/170 kW outputs.
- The remaining 12 `needs_review` rows are unchanged; no row was promoted or downgraded during this consistency pass.

### Open data-model issue — do not bulk-edit yet

- 231 rows have numeric values in both `system_power_kw` and `electric_power_ps`, but the PS value does not convert from the system kW value. In all 231 cases, `electric_power_ps` instead matches the front/rear motor output or the sum of motor outputs.
- A further 61 rows have `electric_power_ps` populated while `system_power_kw` is `—`.
- This conflicts with the current `Catalog/README.md` definition that `electric_power_ps` must correspond to `system_power_kw`. The observed data suggests the column may currently represent electric-motor PS, while `system_power_kw` may hold a separate combined/system figure or remain unknown.
- No mass changes were made to these 292 rows because the field meaning must be resolved first. The source values should not be overwritten until the canonical meaning is agreed and the affected source tables are rechecked.

### Final validation

- CSV: 1,866 data rows / 21 columns; every row has 21 fields.
- Blank cells: 0; duplicate identity keys: 0.
- Status counts remain: 1,854 `verified`, 12 `needs_review`.
- No prices changed.
- Global consistency audit status: `COMPLETED_WITH_POWER_FIELD_SEMANTICS_OPEN`.


---

## Electric power field semantics resolved — 2026-12-22

- Confirmed canonical meaning of `electric_power_ps`: total power of all traction electric motors, expressed in PS. It is distinct from `system_power_kw`.
- `system_power_kw` remains the manufacturer's declared system power in kW. It must not be replaced by the sum of front/rear motor outputs.
- Added unit-conversion rules to `Catalog/README.md`: `PS = kW × 1.35962`; `kW = PS × 0.73550`. Conversion is permitted only when both values represent the same power metric.
- Missing `electric_power_ps` may be calculated only when the power of every installed traction motor is confirmed: sum front/rear motor kW (or use the single motor kW), convert to PS, and round to the nearest integer.
- Missing `system_power_kw` may be calculated from PS only when the source explicitly identifies that PS figure as system power.
- Calculated values must be identified as derived in the audit record, with inputs and formula. If inputs or metric identity are uncertain, retain `—`.
- No catalog rows were changed in this schema-documentation update. The 292 previously identified records were not bulk-rewritten; they remain subject to a separate source-backed gap review.
- No prices were changed.
- Catalog row count and CSV structure remain unchanged: 1,866 data rows / 21 columns.
- Schema documentation commit: 20cf3c0a75e5d5dc6db9d5e416db2a6e167aab4c.
- Status: `POWER_FIELD_SEMANTICS_RESOLVED; DATA_GAP_REVIEW_PENDING`.


---

## Electric power data-gap review — 2026-12-22

Scope: all 1,866 catalog rows, using the resolved definitions in `Catalog/README.md`. No prices or vehicle specifications were modified in this review.

### Findings

- `electric_power_ps` is populated on 1,374 rows and shown as `—` on 492 rows.
- All 492 rows with `electric_power_ps = —` are `ICEV` configurations. They have no traction electric motor; the field is not applicable. Therefore there are **zero valid missing `electric_power_ps` values to calculate** from the current CSV.
- All 1,374 electrified configurations (BEV, EREV, PHEV, HEV, MHEV) already have `electric_power_ps` populated.
- Among electrified configurations, `system_power_kw` is missing on 61 rows: 10 PHEV, 22 HEV, and 29 MHEV. These cannot safely be derived from `electric_power_ps` because that field is electric-motor power, not necessarily system power. They remain `—` pending a source that explicitly states system power.
- `system_power_kw` is also `—` on all 492 ICEV rows, where the catalog's electric/system-hybrid field is not applicable.
- The 231 rows previously identified where numeric `electric_power_ps` does not convert from `system_power_kw` are not conversion errors under the resolved schema: they are distinct power metrics. No values were overwritten.
- Current power-field completeness by powertrain:
  - BEV: 838 rows; all electric motor PS, system kW, and 30-minute power fields populated.
  - EREV: 193 rows; all three fields populated.
  - PHEV: 144 rows; electric motor PS and 30-minute power populated; system kW missing on 10.
  - HEV: 170 rows; electric motor PS and 30-minute power populated; system kW missing on 22.
  - MHEV: 29 rows; electric motor PS and 30-minute power populated; system kW missing on 29.
  - ICEV: 492 rows; electric motor PS, system kW, and 30-minute electric power are not applicable and represented as `—`.
- No derived values were added because the current data contains no applicable missing electric-motor PS values, and the missing system-power values cannot be safely inferred from the available electric-motor PS values alone.
- A focused consistency scan found 8 HEV/PHEV rows (Dongfeng Honda Elysion and FAW Toyota RAV4) where the existing `electric_power_ps` equals the conversion of `system_power_kw`, rather than the conversion of the listed front/rear motor output(s). These are retained unchanged and flagged for source-level verification; do not automatically overwrite them with motor-sum calculations until the Autohome specification fields are checked. The other 1,366 electrified rows are within 1.5 PS of the conversion of the listed motor-power total.

### Result

- Data changes: none required; no fabricated values introduced.
- `vehicles.csv` remains 1,866 data rows / 21 columns.
- Status: `ELECTRIC_POWER_GAP_REVIEW_COMPLETED; SYSTEM_POWER_SOURCE_GAPS_AND_8_FIELD_SEMANTICS_EXCEPTIONS_PENDING`.


---

## Electric motor PS exception corrections — 2026-12-22

### Scope and source verification

Resolved the eight previously flagged HEV/PHEV rows in Dongfeng Honda Elysion 2026 and FAW Toyota RAV4 2024. The source tables explicitly distinguish electric-motor output from combined/system output. Under the catalog contract, `electric_power_ps` must represent only the traction electric motor(s), while `system_power_kw` remains the separately declared system output.

- **Dongfeng Honda Elysion 2026 2.0L e:HEV (4 trims):** Autohome configuration tables show one traction motor rated at 135 kW (184 PS) and separately show system output at 158 kW (215 PS). Dongfeng Honda's official 2026 model page independently confirms the 135 kW drive-motor output. Correct `electric_power_ps` from 215 to **184** in all four trims. Sources: https://car.autohome.com.cn/config/spec/74184.html ; https://car.autohome.com.cn/config/spec/74396.html ; https://car.autohome.com.cn/config/spec/74397.html ; https://www.dongfeng-honda.com/elysion/HEV/
- **FAW Toyota RAV4 2024 HEV AWD:** front motor 88 kW + rear motor 40 kW = 128 kW; convert 128 × 1.35962 = 174.03, rounded to **174 PS**. Correct from 222.
- **FAW Toyota RAV4 2024 HEV FWD:** single front motor 88 kW; convert 88 × 1.35962 = 119.65, rounded to **120 PS**. Correct from 218.
- **FAW Toyota RAV4 2024 PHEV AWD:** front motor 134 kW + rear motor 40 kW = 174 kW; convert 174 × 1.35962 = 236.57, rounded to **237 PS**. Correct from 306.
- **FAW Toyota RAV4 2024 PHEV FWD:** single front motor 134 kW; convert 134 × 1.35962 = 182.19, rounded to **182 PS**. Correct from 264.
- Autohome's exact 2024 RAV4 HEV pages (specs 68456/68457) and PHEV comparison table (spec 69868) distinguish motor totals from system output. Toyota's official technical materials independently distinguish RAV4 PHEV motor outputs (134 kW front, 40 kW rear) from 225 kW system output. Sources: https://car.autohome.com.cn/config/spec/68456.html ; https://car.autohome.com.cn/config/spec/68457.html ; https://car.autohome.com.cn/config/spec/69868.html ; https://global.toyota/en/newsroom/toyota/32758042.html

### Changes and validation

- Corrected `electric_power_ps` in 8 rows: Elysion 4, RAV4 HEV 2, RAV4 PHEV 2.
- Kept all `system_power_kw` values unchanged: 158, 163, 160, 225 and 194 kW remain the manufacturer-declared system outputs.
- Kept all front/rear motor kW, ICE output, 30-minute power, range, LiDAR, source URLs, trim names, and prices unchanged.
- The conversions use the approved formula `PS = kW × 1.35962`, rounded to the nearest integer.
- Catalog remains 1,866 data rows / 21 columns; no price changes.
- The eight source-verification exceptions are closed. The separate 61-row `system_power_kw` source-gap review remains open.
- Status: `ELECTRIC_POWER_8_EXCEPTIONS_CORRECTED; 61_SYSTEM_POWER_SOURCE_GAPS_PENDING`.


---

## System power source-gap review — 2026-12-22

### Scope

Reviewed all 61 electrified catalog rows where `system_power_kw` is `—`. They form nine model groups:

- BYD Qin PLUS DM-i — 6 rows.
- Changan Eado PHEV — 3 rows.
- Dongfeng Honda Inspire e:PHEV — 1 row.
- Geely Boyue L i-HEV — 4 rows.
- Geely Emgrand DHT methanol hybrid — 6 rows.
- Geely Xingrui HEV — 6 rows.
- Geely Xingyue L HEV — 6 rows.
- Lynk & Co 09 MHEV — 4 rows.
- Volvo XC40 B3/B4 MHEV — 25 rows.

### Source findings

- **BYD Qin PLUS DM-i (6):** BYD's official 2026 comparison table separately lists the 1.5L engine maximum output (74 kW) and traction motor maximum output (120 kW), but does not declare a combined/system power figure. A secondary full-spec record also explicitly shows `system comprehensive power` as unavailable. Retain `—`. Sources: https://www.byd.com/cn/parameter-comparison?goodsId=152 ; https://carmu.chehang168.com/features/116144
- **Changan Eado PHEV (3):** available 2025 trim data reports engine output and motor output separately; a third-party data table labels 140/158 kW as “total power” but does not establish that this is the manufacturer's declared combined system output rather than electric drive/motor output. Do not infer the metric from an ambiguous label. Retain `—`. Sources: https://data.carnewschina.com/database/changan/changan-eado-phev/2025/params ; https://changanautos.com/en/models/106/
- **Dongfeng Honda Inspire e:PHEV (1):** Dongfeng Honda's official page lists engine maximum power 109 kW and drive motor maximum power 135 kW separately; it does not declare a combined system output. Retain `—`. Source: https://www.dongfeng-honda.com/inspire/PHEV/pzb.html
- **Geely Boyue L i-HEV (4):** no accessible manufacturer/Autohome source found in this pass that explicitly identifies a combined system output for the exact 2027 trims. The 175 kW front motor output is not a substitute. Retain `—`.
- **Geely Emgrand DHT methanol hybrid (6):** Geely's official fourth-generation Emgrand methanol-hybrid specification lists 97 kW engine output and 100 kW motor peak output separately, without a combined system output. Retain `—`. Source: https://dh.geely.com/ss11m1
- **Geely Xingrui HEV (6):** Geely's official Xingrui specification lists engine and drive-motor outputs as separate values; no combined system output is declared. Autohome's configuration table also leaves the hybrid maximum-power field blank. Retain `—`. Sources: https://preface.geely.com/preface ; https://car.autohome.com.cn/config/spec/65702.html
- **Geely Xingyue L HEV (6):** available specification sources list engine and electric-motor outputs separately, without an explicit combined system output for the exact trims. Retain `—`. Source: https://www.chinacarstrading.com/vehicles/geely-xingyue-l/
- **Lynk & Co 09 MHEV (4):** the catalog identifies a 10 kW 48V starter-generator. This is not a declared combined system output; adding it to ICE power would be an unsupported calculation. Retain `—`.
- **Volvo XC40 B3/B4 MHEV (25):** Autohome's exact 2024/2025 configuration tables list 120 kW (B3) or 145 kW (B4) as maximum engine power, while the 48V starter-generator is a separate 10 kW component. Volvo's official Chinese page describes B3 as 120 kW and B4 as 145 kW, without declaring a combined system output. Do not add 10 kW to engine output. Retain `—`. Sources: https://car.autohome.com.cn/config/spec/63870.html ; https://car.autohome.com.cn/config/spec/63873.html ; https://car.autohome.com.cn/config/spec/70032.html ; https://car.autohome.com.cn/config/spec/70034.html ; https://www.volvocars.com.cn/zh-cn/cars/xc40/

### Result

- No defensible manufacturer-declared `system_power_kw` value was established for these 61 rows in the reviewed sources.
- No values were fabricated or inferred by adding ICE and electric motor outputs.
- `vehicles.csv` remains unchanged by this gap review; all 61 values remain `—`.
- No prices or other vehicle specifications were changed.
- Status: `SYSTEM_POWER_GAP_REVIEWED; 61_ROWS_RETAINED_PENDING_EXPLICIT_MANUFACTURER_SYSTEM_OUTPUT`.


---

## Pending-row review — 2026-12-22

### SAIC-Volkswagen ID. ERA 5S — 5 rows closed

- Rechecked the exact Autohome comparison page. It exposes the full 2026 ID. ERA 5S trim table with all five catalog variants: Pure, Neo, Pro, Pro Navigation, and Max.
- The table confirms PHEV, 1.5L engine at 80 kW / 109 PS, single traction motor at 130 kW / 177 PS, and electric range 160 km CLTC / 120 km WLTC. The catalog's five trim names and corresponding values match the table.
- Source: https://car.autohome.com.cn/config/spec/78804.html ; series table: https://car.autohome.com.cn/config/series/8651.html
- Promoted all five rows from `needs_review` to `verified`. No technical values or prices changed.

### STELATO S9T 2025 — 6 rows closed

- Rechecked the Autohome comparison page content, not only its title. The page exposes a 12-configuration comparison table, including the six 2025 configurations with 192-line LiDAR.
- The table confirms the catalog's 2025 BEV AWD Max (701 km), BEV RWD Max (801 km), BEV AWD Ultra (701 km), EREV RWD Max 37 kWh (251 km), EREV RWD Max 53.4 kWh (354 km), and EREV RWD Ultra 53.4 kWh (354 km) variants. It separately identifies the 2025 192-line LiDAR variants from the 896-line configurations.
- Official STELATO configuration page independently confirms battery capacities and CLTC ranges for the 2025 EREV and BEV versions: https://hima.auto/xiangjie/s9t/configuration/
- Autohome sources: https://car.autohome.com.cn/config/spec/76926.html ; https://car.autohome.com.cn/config/spec/76925.html ; https://car.autohome.com.cn/config/spec/76924.html
- Promoted all six rows from `needs_review` to `verified`. No technical values or prices changed.

### Volvo XC40 2023 B3 Zhixing Fashion — remains pending

- Located the exact Autohome vehicle page for the 2023 B3 Zhixing Fashion trim: https://www.autohome.com.cn/spec/58356/
- Autohome confirms the exact trim, 2.0T engine, 120 kW, 163 PS, and 265 N·m. Independent 58 Auto detail page corroborates the 2023 trim and engine output: https://product.58.che.com/268/267564/param.shtml
- However, the exact Autohome configuration-comparison table for this 2023 trim was not exposed in the retrieved source. The generic series page does not provide the necessary exact-year table. The row remains `needs_review`; no unsupported fields were promoted or rewritten.
- No prices or technical values changed.


- Updated the row's source URL from the generic XC40 series page to the exact Autohome 2023 B3 Zhixing Fashion configuration URL (`https://car.autohome.com.cn/config/spec/58356.html`). The page identifies the exact trim but currently does not expose a populated comparison table (it returns “no matching vehicles”); therefore the row correctly remains `needs_review`.

### Result

- 11 of the 12 pending rows are now verified: 5 ID. ERA 5S and 6 STELATO S9T.
- 1 Volvo XC40 2023 B3 row remains `needs_review` pending an exact full configuration table.
- Catalog row count and schema unchanged; no prices modified.


---

## Final Volvo XC40 2023 B3 exception review — 2026-12-22

- Rechecked Autohome's exact 2023 B3 Zhixing Fashion vehicle page: https://www.autohome.com.cn/spec/58356/. It confirms model year, exact trim name, 2.0T, 120 kW, 265 N·m, 7-speed wet dual-clutch, and 48V mild-hybrid classification.
- The exact Autohome configuration URL https://car.autohome.com.cn/config/spec/58356.html does not expose a populated configuration table; the current series table https://car.autohome.com.cn/config/series/5198.html filters to 2025/2026 only. Therefore no exact Autohome full-trim table can currently substantiate the remaining detailed equipment fields.
- Independent corroboration: 58 Auto's exact 2023 trim specification page confirms 2.0L, 120 kW, 163 PS, 265 N·m, 7-speed DCT, front-wheel drive, and detailed equipment: https://product.58.che.com/268/267564/param.shtml. Sohu also identifies the exact 2023 trim and matching core engine data: https://db.m.auto.sohu.com/trim_163460/.
- Replaced the unusable configuration-table URL in the catalog with the exact Autohome vehicle page URL above. Kept `verification_status=needs_review` because Autohome's full equipment comparison table is unavailable; no unsupported promotion to `verified`.
- No technical values or prices changed. Total catalog rows remain 1,866; final status remains 1,865 verified / 1 needs_review.


## Volvo XC40 2023 B3 Zhixing Fashion — verification closed — 2026-12-22

- Reviewed the exact Autohome trim page supplied for this row: https://car.autohome.com.cn/config/spec/58356.html.
- Autohome values supplied from the page's specification entries: maximum engine power 120 kW; 2.0T L4 engine, 163 PS; engine code B420T4; launch date 2022-07-25; vehicle level compact SUV.
- The row's existing values were checked against the supplied evidence and prior exact-trim corroboration: 2.0L, 120 kW / 163 PS, MHEV, SUV body style, and Jul 2022 sale-date label. Engine code B420T4 is retained as verification evidence only because the catalog schema has no engine-code column.
- The 48V ISG is recorded as 10 kW in `front_motor_power_kw`. Since no official 30-minute value is listed, `power_30min_kw=4.5` is retained as the prescribed calculation: 10 kW × 0.45. `electric_power_ps=14` is the corresponding rounded conversion: 10 kW × 1.35962 = 13.5962 PS → 14 PS. No combined system output is inferred; `system_power_kw` remains `—`.
- Body level “compact SUV” maps to the catalog's `SUV` body_style value. Range and LiDAR remain `—` because no evidence supplied for those fields.
- Updated the catalog source URL to the exact Autohome configuration URL and promoted the row from `needs_review` to `verified`. No price or other specification values changed.
- The final Volvo pending exception is closed. Catalog row count remains 1866; expected final status is 1,866 verified / 0 needs_review.

---

## Audi SQ5 / SQ7 2024 additions — 2026-12-26

### Verified configurations added

- **Audi SQ5 — 2024 3.0 TFSI quattro:** MSRP 598,800 CNY; listed Apr 2024; 2,995 cm³ / 3.0 L V6; 260 kW / 354 PS; 48V mild-hybrid system classified as ICEV / Gasoline under the catalog convention. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/66921.html
- **Audi SQ7 — 2024 4.0 TFSI:** MSRP 1,098,800 CNY; listed Jul 2024; 3,996 cm³ / 4.0 L V8; 373 kW / 507 PS. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/68828.html
- **Audi SQ7 — 2024 4.0 TFSI Dark Knight Edition:** MSRP 1,169,800 CNY; listed Jan 2024; 3,996 cm³ / 4.0 L V8; 373 kW / 507 PS. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/65368.html

All three rows use SUV body style, ICEV / Gasoline, and non-applicable electric fields as em dash. Prices, listing months, engine displacement, and output match the Autohome individual configuration data. No 2025/2026/2027 SQ5 or SQ7 rows were added without exact individual configuration evidence.

### Validation

- Added 3 Audi rows; catalog increased from 2,222 to 2,225 data rows.
- All records retain the 22-column schema; no malformed rows or duplicate brand/model/modification keys.
- New rows are verified; no existing vehicle data or prices were changed.
- Source URLs point to exact Autohome configuration pages, not generic series pages.

---

## Audi RS Q8 / SQ8 additions — 2026-12-26

### Verified configurations added

- **Audi RS Q8 — 2025 RS Q8 4.0T 45th Anniversary Edition:** MSRP 1,724,800 CNY; listed Mar 2025; 3,996 cm³ / 4.0 L V8; 471 kW / 640 PS; 48V mild-hybrid classification follows the catalog convention ICEV / Gasoline. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/71606.html
- **Audi RS Q8 — 2025 RS Q8 4.0T Performance:** MSRP 1,468,900 CNY; listed Apr 2025; 3,996 cm³ / 4.0 L V8; 471 kW / 640 PS; 48V mild-hybrid classification follows the catalog convention ICEV / Gasoline. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/72895.html
- **Audi SQ8 — 2026 4.0 TFSI:** MSRP 1,139,800 CNY; listed Apr 2026; 3,996 cm³ / 4.0 L V8; 373 kW / 507 PS. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/71165.html

All three rows use SUV body style. Electric fields are not applicable and remain em dashes. No RS Q8 2026 row was added because the individual page's configuration data was not sufficiently exposed in this verification pass; no other year was inferred from the series filter.

### Validation

- Added 3 Audi rows; catalog increased from 2,225 to 2,228 data rows.
- All records retain the 22-column schema; no malformed rows or duplicate brand/model/modification keys.
- New rows are verified; no existing vehicle data or prices were changed.
- Source URLs point to exact Autohome configuration pages.

---

## Audi S4 / S5 / S6 / S7 additions — 2026-12-26

### Verified configurations added

- **Audi S4 — 2024 S4 3.0 TFSI:** MSRP 488,800 CNY; listed Dec 2023; 2,995 cm³ / 3.0 L V6; 260 kW / 354 PS. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/64252.html
- **Audi S4 — 2024 S4 Avant 3.0 TFSI:** MSRP 521,800 CNY; listed Dec 2023; 2,995 cm³ / 3.0 L V6; 260 kW / 354 PS. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/64253.html
- **Audi S4 — 2025 S4 Avant 3.0 TFSI:** MSRP 521,800 CNY; listed Jun 2025; 2,995 cm³ / 3.0 L V6; 260 kW / 354 PS. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/72323.html
- **Audi S5 — 2024 S5 3.0 T Sportback:** MSRP 631,800 CNY; listed Nov 2023; 2,995 cm³ / 3.0 L V6; 260 kW / 354 PS. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/66010.html
- **Audi S6 — 2025 S6 2.9 T:** MSRP 858,800 CNY; listed Nov 2025; 2,894 cm³ / 2.9 L V6; 331 kW / 450 PS; 48V mild-hybrid is represented as ICEV / Gasoline per catalog convention. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/75555.html
- **Audi S7 — 2024 S7 2.9 TFSI quattro:** MSRP 1,032,800 CNY; listed Apr 2024; 2,894 cm³ / 2.9 L V6; 331 kW / 450 PS; 48V mild-hybrid is represented as ICEV / Gasoline per catalog convention. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/65820.html

### Deliberately not added

- S5 2024 Coupe and Cabriolet are visible in the comparison table, but exact individual configuration pages for those two variants were not independently confirmed in this pass; not added.
- S5 2027 Avant First Edition has an individual page, but the retrieved page did not expose a populated configuration table; not added.
- S6 2024 appears in the series comparison table, but an exact individual spec page was not recovered; not added.
- S7 has one 2024 configuration only; no additional years were inferred.

All six added rows use exact individual Autohome configuration URLs. ICEV / Gasoline is retained for petrol engines; the 48V MHEV versions of S6 and S7 follow the existing catalog convention. Electric fields remain not applicable.

### Validation

- Added 6 Audi rows; catalog increased from 2,228 to 2,234 data rows.
- The catalog retains 22 columns; no malformed rows or duplicate brand/model/modification keys.
- New rows are marked verified; no existing prices or technical values were modified.
- Audi rows remain alphabetically sorted by model and modification.

---

## Audi RS 4 / RS 7 additions — 2026-12-26

### Verified configurations added

- **Audi RS 4 — 2024 RS4 Avant Standard:** MSRP 828,800 CNY; listed Dec 2023; 2,894 cm³ / 2.9 L V6; 331 kW / 450 PS. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/66274.html
- **Audi RS 4 — 2024 RS4 Avant Prestige:** MSRP 828,800 CNY; listed Dec 2023; 2,894 cm³ / 2.9 L V6; 331 kW / 450 PS. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/66276.html
- **Audi RS 7 — 2025 RS 7 4.0T Sportback Performance:** MSRP 1,468,800 CNY; listed Sep 2025; 3,996 cm³ / 4.0 L V8; 463 kW / 630 PS; 48V mild-hybrid is represented as ICEV / Gasoline per catalog convention. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/73543.html

### Deliberately not added

- RS 4 2024 has a third trim, RS4 Avant Combustion Edition, in the Autohome series comparison; its exact individual configuration page was not confirmed, so it remains out of the catalog.
- RS 4 2026 individual page 76065 currently has no populated configuration table and no confirmed MSRP; not added.
- RS 6 2025 has two series-table trims (Avant GT and Avant Performance), but exact individual Autohome spec pages were not recovered in this pass; not added.
- RS 5 series results show older/2024-era configurations, but exact individual pages for eligible 2022+ variants were not sufficiently identified; not added.

Both RS 4 rows use Wagon body style and ICEV / Gasoline. RS 7 uses Liftback body style and ICEV / Gasoline despite its 48V mild-hybrid label, following the existing catalog convention. Electric fields remain not applicable.

### Validation

- Added 3 Audi rows; catalog increased from 2,234 to 2,237 data rows.
- All rows retain the 22-column schema; no malformed rows or duplicate brand/model/modification keys.
- New rows are marked verified; no existing technical values or prices were modified.
- Audi records remain alphabetically sorted by model and modification.

---

## Audi RS 6 2024 addition — 2026-12-26

- Added **Audi RS 6 — 2024 RS 6 4.0T Avant Performance**: MSRP 1,453,800 CNY; listed Dec 2023; 3,996 cm³ / 4.0 L V8; 463 kW / 630 PS; 48V mild-hybrid represented as ICEV / Gasoline under catalog convention. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/66265.html
- Body style is Wagon. Electric fields remain not applicable.
- The row is marked verified and uses the exact individual Autohome spec page.
- The 2025 RS 6 Avant GT and RS 6 Avant Performance remain pending: series comparison data exists, but their exact individual configuration pages were not recovered. No IDs were guessed.
- Catalog increased from 2,237 to 2,238 data rows. The 22-column schema is preserved; no malformed rows or duplicate brand/model/modification keys.

## Audi RS 5 / RS 6 follow-up — 2026-12-27

### Verified configuration added

- **Audi RS 5 — 2024 RS 5 2.9T Sportback Performance:** MSRP 852,800 CNY; listed Dec 2023; 2,894 cm³ / 2.9 L V6; 331 kW / 450 PS; Liftback body style. Exact Autohome configuration page: https://car.autohome.com.cn/config/spec/66268.html
- The individual page's indexed configuration content confirms the trim, MSRP, December 2023 listing date, 2.9T engine, 331 kW / 450 PS, and Sportback body. It is represented as ICEV / Gasoline under the catalog convention.

### Deliberately not added

- Other 2024 RS 5 Sportback and Coupe trims appear in Autohome's series comparison, but their separate exact individual configuration pages were not all independently confirmed in this pass. They remain pending rather than deriving spec IDs from neighboring pages.
- 2025 RS 6 Avant GT (190.66 万 CNY, listed Mar 2025) and 2025 RS 6 4.0T Avant Performance (145.38 万 CNY, listed Sep 2025) appear in the series comparison with 463 kW / 630 PS 4.0T V8 and Wagon body. Their exact individual configuration pages were not recovered; neither row was added.

### Validation

- Added 1 Audi RS 5 row; catalog increased from 2,238 to 2,239 data rows.
- The 22-column schema is preserved; no malformed rows or duplicate brand/model/modification keys were found.
- No existing rows, prices, or technical values were changed.

## Audi RS 5 Coupe Prestige — 2026-12-27

### Verified configuration added

- **Audi RS 5 — 2024 RS 5 2.9T Coupe Prestige:** MSRP 874,800 CNY; listed Dec 2023; 2.9 L V6; 331 kW / 450 PS; Coupe body style.
- Exact individual Autohome page: https://car.autohome.com.cn/config/spec/66272.html. The page identifies the specific 2024 Coupe Prestige trim and its 874,800 CNY MSRP; the Autohome RS 5 series comparison confirms the 2024 Coupe body, 2.9T V6, 331 kW / 450 PS, and Dec 2023 listing date.
- Catalog convention: ICEV / Gasoline; all electric fields not applicable.

### Still pending

- 2024 RS 5 Sportback Prestige (spec 66269) and Coupe Standard / Combustion Edition (spec 66270/66271) individual pages currently return the trim heading but no populated configuration table / MSRP. Not added.
- 2025 RS 6 Avant GT (individual page spec 66639) and RS 6 4.0T Avant Performance (individual page spec 74851) are now identified. However, both exact individual `/config/spec/` pages load only the trim heading and basic filter metadata; neither exposes a populated configuration table or MSRP in the individual page response. The series comparison still provides MSRP, listing dates and power data, but these rows remain unadded under the individual-page verification rule.

### Validation

- Added 1 Audi RS 5 Coupe row; catalog increased from 2,239 to 2,240 data rows.
- The 22-column schema is preserved; no malformed rows or duplicate brand/model/modification keys were found.
- No existing rows, prices, or technical values were modified.

## Audi RS 5 / RS 6 verification follow-up — 2026-12-27

### RS 5 2024 individual pages checked

- **Spec 66267 — RS 5 2.9T Sportback Standard:** exact individual page identified, but it currently returns only the trim heading and filter metadata; no populated configuration table or MSRP. Not added.
- **Spec 66269 — RS 5 2.9T Sportback Prestige:** exact individual page returns the trim heading and filter metadata only; no populated configuration table or MSRP. Not added.
- **Spec 66270 — RS 5 2.9T Coupe Standard:** exact individual page returns trim metadata only; no populated configuration table or MSRP. Not added.
- **Spec 66271 — RS 5 2.9T Coupe Combustion Edition:** exact individual page returns trim metadata only; no populated configuration table or MSRP. Not added.
- **Spec 66272 — RS 5 2.9T Coupe Prestige:** populated comparative configuration content is available and the verified row is already in the catalog.
- **Spec 66268 — RS 5 2.9T Sportback Combustion Edition:** populated comparative configuration content is available and the verified row is already in the catalog. Its English modification label was corrected from “Performance” to **“Combustion Edition”** to match the Autohome trim title; price and technical values were not changed.

Autohome's 2024 series comparison lists six trims (three Sportback and three Coupe), but only the two populated individual configuration pages above meet the catalog's evidence rule. The remaining four stay pending.

### RS 5 2025 / RS 6 2025

- The RS 5 series landing page lists a 2025 model-year tab, but the available series response does not expose a populated 2025 trim comparison. No 2025 RS 5 rows added.
- **RS 6 spec 66639 — 2025 Avant GT** and **spec 74851 — 2025 Avant Performance** were checked again. Both individual pages still expose only trim heading/basic filter metadata and no populated configuration table or MSRP. Series comparison values alone are insufficient; neither row added.

### Validation

- Catalog remains at 2,240 data rows and 22 columns.
- CSV validation: 0 malformed rows and 0 duplicate brand/model/modification keys.
- No vehicle rows were added in this follow-up. One existing RS 5 modification label was corrected; its source URL, MSRP, and technical values were preserved.

### Additional RS 4 check — 2026-12-27

- **Audi RS 4 2024 Avant Combustion Edition — spec 66275:** exact individual Autohome page is now identified. It returns the trim heading and basic filter metadata only; no populated configuration table or MSRP. The 2024 series comparison confirms the trim exists and lists 828,800 CNY, Dec 2023, 2.9T V6, 331 kW / 450 PS, Wagon body, but the individual-page evidence requirement is not met. Not added.


## Audi S5 / S6 follow-up — 2026-12-27

### S5 — 2024 and 2027 configurations rechecked

- Autohome's 2024 S5 comparison table lists three trims:
  - 2024 S5 3.0T Sportback — MSRP 631,800 CNY; listed Nov 2023; 2,995 cm³ / 3.0 L V6; 260 kW / 354 PS; Liftback body.
  - 2024 S5 3.0T Coupe — MSRP 631,800 CNY; listed Nov 2023; same engine/output; Coupe body.
  - 2024 S5 3.0T Cabriolet — MSRP 708,800 CNY; listed Nov 2023; same engine/output; Convertible body.
- The current individual page for the existing Sportback row (spec 66010) opens with the exact trim heading but no populated configuration table. Search-indexed comparison content for that URL exposes all three columns, but the live individual page response does not; the Coupe and Cabriolet therefore do not meet the individual-page evidence rule either. No additional S5 2024 rows added.
- The 2027 S5 Avant First Edition individual page (spec 79236) was rechecked: it exposes only filter metadata and “no matching vehicles”, with no populated configuration table. Not added.
- Sources:
  - 2024 S5 comparison: https://car.autohome.com.cn/config/series/2734.html
  - 2024 S5 Sportback individual page: https://car.autohome.com.cn/config/spec/66010.html
  - 2027 S5 Avant First Edition individual page: https://car.autohome.com.cn/config/spec/79236.html

### S6 — 2024 configuration rechecked

- Autohome's S6 series comparison lists the 2024 S6 2.9T alongside the 2025 version:
  - MSRP 858,800 CNY; listed Apr 2024; 2,894 cm³ / 2.9 L V6; 331 kW / 450 PS; Sedan body; petrol + 48V mild-hybrid.
- The series comparison contains detailed trim specifications, but an exact 2024 individual configuration page with a populated table was not recovered. The 2024 row remains pending and was not added.
- Existing 2025 S6 row (spec 75555) remains unchanged.
- Sources:
  - S6 series comparison: https://car.autohome.com.cn/config/series/2736.html
  - 2024 filtered series view: https://car.autohome.com.cn/config/series/2736-20542.html

### Validation

- No catalog rows were added or modified in this pass.
- Re-fetched catalog: 2,240 data rows, 22 columns; all rows have exactly 22 fields; zero duplicate brand/model/modification keys.
- Audi remains 174 rows. S5 2024 Coupe/Cabriolet, S5 2027 Avant First Edition and S6 2024 remain explicitly pending until exact individual configuration pages expose populated tables.


## Audi RS series — verification follow-up — 2026-12-27

### RS 4
- The 2024 RS 4 series comparison lists three Avant trims (Standard, Combustion Edition and Prestige), each at 828,800 CNY, listed Dec 2023, with a 2.9T V6 rated at 331 kW / 450 PS.
- The existing exact individual pages for Standard (66274) and Prestige (66276) remain the previously recorded catalog sources. The third Combustion Edition page (66275) still exposes only its heading/filter metadata and no populated configuration table or MSRP.
- The 2026 RS4 Avant Prestige page (76065) likewise has no populated technical table or confirmed MSRP. No RS 4 rows added.
- Sources: https://car.autohome.com.cn/config/series/2733.html ; https://car.autohome.com.cn/config/spec/66275.html ; https://car.autohome.com.cn/config/spec/76065.html

### RS 5
- The 2024 six-trim series comparison still provides the complete trim names, prices, listing date, 2.9T V6 and 331 kW / 450 PS. The two rows already in the catalog remain the only variants with qualifying populated individual pages (66268 and 66272); the other four individual pages remain pending as documented above.
- The 2025 series tab exists, but no populated 2025 trim comparison was exposed in this pass. No 2025 RS 5 rows added.
- Sources: https://car.autohome.com.cn/config/series/2735.html ; https://car.autohome.com.cn/config/spec/66267.html ; https://car.autohome.com.cn/config/spec/66269.html ; https://car.autohome.com.cn/config/spec/66270.html ; https://car.autohome.com.cn/config/spec/66271.html

### RS 6
- The 2025 series comparison lists Avant GT (1,906,600 CNY; Mar 2025) and Avant Performance (1,453,800 CNY; Sep 2025), both 4.0T V8, 463 kW / 630 PS, Wagon, petrol + 48V mild-hybrid.
- Exact individual pages 66639 and 74851 still do not expose populated configuration tables or MSRP. Series-level values are not sufficient for new rows. No 2025 RS 6 rows added.
- The existing 2024 RS 6 Avant Performance row remains unchanged.
- Sources: https://car.autohome.com.cn/config/series/2737.html ; https://car.autohome.com.cn/config/spec/66639.html ; https://car.autohome.com.cn/config/spec/74851.html

### RS Q8
- The 2026 RS Q8 4.0T Performance individual page (74842) was rechecked and still exposes only filter metadata with no populated table or confirmed MSRP. The series comparison identifies the 2026 trim and shows the 2025 variants, but the 2026 row remains pending.
- Existing 2025 RS Q8 rows remain unchanged.
- Sources: https://car.autohome.com.cn/config/series/5508.html ; https://car.autohome.com.cn/config/spec/74842.html

### Validation
- No Audi RS rows were added or modified in this pass.
- The catalog remains at 2,240 data rows and 22 columns, with zero malformed rows and zero duplicate brand/model/modification keys.
- Audi remains at 174 rows. Pending RS variants are retained as explicit source-access blockers rather than filled from series-only data.


## Land Rover — follow-up source audit — 2026-12-28 (batch 3)

### Range Rover Sport (揽胜运动), 2026 — 400PS AB
- Rechecked the exact individual configuration page: https://car.autohome.com.cn/config/spec/77015.html
- The page identifies the exact 2026 400PS AB trim but explicitly returns “无符合条件车型，请重新筛选” and contains no populated technical configuration table. The separate vehicle-detail page (77015) does confirm the 3.0T / 2,996 mL / 294 kW / 400 PS / petrol + 48V mild-hybrid specification, but it is not a populated configuration table.
- Result: remains pending; no catalog row added.

### Range Rover Velar (揽胜星脉), 2026 — 250PS AB
- Search-indexed content for the exact individual configuration URL https://www.autohome.com.cn/config/spec/73254.html exposes a populated comparison table headed “2026款 250PS AB参数配置表”, with four trims. It includes the target 250PS AB and the other three 2026 trims.
- Indexed technical values for 250PS AB: 2.0T, 1,997 mL, 184 kW / 250 PS, gasoline, listing date 2025-06-03, MSRP 688,000 CNY; body type is five-door, five-seat SUV. The same comparison identifies the 400PS AB as 3.0T / 2,996 mL / 294 kW / 400 PS and petrol + 48V mild hybrid.
- The live page extraction still strips the table (the opened URL returns only the site shell), while the search index retains the full table. This is stronger evidence than the prior series-only result, but direct live retrieval of the table is still unavailable in this pass. Keep the row pending under the strict live individual-page verification rule; do not infer LiDAR absence from the incomplete live extraction.
- Result: no catalog row added.
- Sources: https://www.autohome.com.cn/config/spec/73254.html ; https://www.autohome.com.cn/spec/73254/

### Range Rover Evoque L (揽胜极光 L), 2026 — SE / HSE
- Exact individual configuration page https://car.autohome.com.cn/config/spec/75264.html is indexed with a populated comparison table for 2026 Evoque L HSE and SE. Indexed values: 2.0T, 1,997 mL, 183 kW / 249 PS, petrol + 48V mild hybrid, listing month 2025.10; MSRP 475,800 CNY (HSE) and 429,800 CNY (SE).
- The exact SE page https://car.autohome.com.cn/config/spec/75263.html explicitly returns “无符合条件车型”. The HSE page cannot currently be opened through the live page reader; only the indexed comparison content is available. Therefore neither trim is added pending direct verification of the individual populated table and the remaining required fields.
- Result: no catalog rows added.
- Sources: https://car.autohome.com.cn/config/spec/75264.html ; https://car.autohome.com.cn/config/spec/75263.html

### Discovery Sport (发现运动)
- The current Autohome maintenance/model listing shows 2025 trims (249PS Performance Technology, Exploration Special, 35th Anniversary) and older model years, but no 2026 Discovery Sport trim set. The 2024 individual page 63521 has a populated comparison table for two 2.0T 249PS mild-hybrid trims; this is historical model-year coverage, not a new 2026 offering.
- The 2025 exact individual page checked in the prior pass (68602) still reports no matching vehicles. No new qualifying 2025 individual configuration page was found in this pass.
- Result: no catalog rows added; 2025 trim coverage remains incomplete and 2026 availability is not confirmed.
- Sources: https://car.autohome.com.cn/config/spec/63521.html ; https://car.autohome.com.cn/config/spec/68602.html ; https://car.autohome.com.cn/mtn/series/5536

### Validation
- This pass added source findings only; no vehicle rows were added or modified.
- The catalog remains at 2,240 data rows and 22 columns, with zero Land Rover rows. The previously recorded CSV validation remains unchanged; revalidation is required after any future catalog edit.


## Land Rover — completeness review — 2026-12-28

### Scope result: NOT COMPLETE — do not move to Mercedes-Benz yet

A broader review of Autohome's Land Rover brand directory and Chery Jaguar Land Rover's official model lineup shows that the earlier seven-family audit list was not a complete model-family inventory. The brand directory reports 23 historical model series in total; the current import segment surfaces five primary series, while the Chery Jaguar Land Rover section includes discontinued domestic families and their PHEV derivatives.

### Model-family coverage matrix

| Family / series | Market origin / status | Audit status |
|---|---|---|
| Range Rover (揽胜) | Import; 2026 lineup | 2026 trim list mapped; individual-page tables inconsistently available; pending |
| Defender (路虎卫士) | Import; 2026 lineup | 13-trim series mapped; exact individual pages mostly return no matching configurations; pending |
| Range Rover Sport (揽胜运动) | Import; 2026 lineup | Four 2026 trims mapped; series comparison detailed, dedicated AB/SV pages incomplete; pending |
| Range Rover Velar (揽胜星脉) | Import; 2026 lineup | Four trims mapped; individual pages do not expose populated tables; pending |
| Discovery (发现) | Import; 2026 lineup | Three trims mapped; exact individual pages incomplete; pending |
| Range Rover Evoque L (揽胜极光L) | Chery Jaguar Land Rover; domestically produced, production ended 2026-03-31 | 2026 SE/HSE mapped; exact live individual table not available; historical model-year coverage still needs closing |
| Discovery Sport (发现运动) | Chery Jaguar Land Rover; domestically produced, discontinued before 2026 | 2025/2024 and earlier trim coverage incomplete; 2026 offering not confirmed |
| Range Rover Evoque New Energy (揽胜极光新能源) | Chery Jaguar Land Rover; PHEV derivative, discontinued | Missed by the initial family list. 2024 P300e exact individual page 67355 has an indexed populated table: 1.5T / 1,498 mL / 147 kW ICE, 80 kW rear motor, 227 kW system output, 56 km WLTC EV range, listed 2024.04. The exact page was opened live, but it returns only filter metadata and “无符合条件车型”; the populated table is not available in the live response. Keep pending. Earlier 2022/2023 variants also exist and need coverage review. |
| Discovery Sport New Energy (发现运动新能源) | Chery Jaguar Land Rover; PHEV derivative, discontinued | Missed by the initial family list. 2024 1.5T P300e confirmed in Autohome series and vehicle listings; exact 2024 individual spec page not yet identified. 2021–2023 individual variants also exist and need review. |
| Range Rover Sport New Energy (揽胜运动新能源) | Import; PHEV derivative | Missed by the initial family list. Autohome lists 2023 P510e First Edition, 2024 and 2025 P550e. Exact individual configuration pages and technical tables still need identification. |
| Range Rover New Energy (揽胜新能源) | Import; PHEV derivative | Autohome's new-energy directory lists 2023 P440e and older P400e variants; assess the 2022+ scope and identify exact individual pages. |
| Defender New Energy (路虎卫士新能源) | Import; PHEV derivative | Autohome's new-energy directory lists 2022/2023 110 P400e variants; assess the 2022+ scope and identify exact individual pages. |

### Important production-status correction
- Chery Jaguar Land Rover's official site currently presents Range Rover Evoque L and Discovery Sport as its Land Rover model families: https://www.cheryjaguarlandrover.com/
- Autohome's Land Rover brand directory lists the domestic Chery Jaguar Land Rover families as Range Rover Evoque, Discovery Sport, Discovery Sport New Energy and Range Rover Evoque New Energy (plus the older discontinued Discovery Freelander).
- Public reporting states that Discovery Sport and the other locally assembled models were discontinued in stages, and the last domestically produced Range Rover Evoque L left the Changshu plant on 2026-03-31. Therefore do not treat 2026 trim listings or unsold stock as proof of ongoing domestic production.
- The newly announced Freelander marque is a separate brand/project, not a Land Rover model row; keep it outside this Land Rover audit unless the catalog scope is explicitly expanded.

### Evidence links
- Autohome Land Rover directory (brand-wide series index): https://www.autohome.com.cn/cars/brand-49-x-x-x-x-1.html
- Chery Jaguar Land Rover official model lineup: https://www.cheryjaguarlandrover.com/
- Chery Jaguar Land Rover official history: https://www.cheryjaguarlandrover.com/develop/
- Range Rover Evoque PHEV 2024 exact configuration page: https://car.autohome.com.cn/config/spec/67355.html
- Range Rover Evoque PHEV 2022/2023 model listings: https://car.autohome.com.cn/diandongche/series-6362.html
- Discovery Sport PHEV 2024 series comparison: https://car.autohome.com.cn/config/series/5828-19482.html
- Discovery Sport PHEV 2023 exact configuration page: https://car.autohome.com.cn/config/spec/62168.html
- Range Rover Sport PHEV series listing: https://car.autohome.com.cn/diandongche/list-0-9-0-0-0-0-2-3-1.html
- Land Rover domestic production end report: https://finance.sina.com.cn/jjxw/2026-07-13/doc-inihsist7412799.shtml

### Catalog status
- Canonical CSV remains unchanged: 2,240 data rows, 22 columns, 0 Land Rover rows.
- No rows were added from series-level pages, incomplete live pages, or search-index-only technical data.
- The Land Rover brand-wide audit is not closed. Required next work: resolve PHEV model families (including individual page IDs), complete domestic Evoque L / Discovery Sport model-year coverage, then finish exact-page evidence for imported families.


### PHEV live-page follow-up — 2026-12-28
- Opened the exact 2024 Range Rover Evoque PHEV configuration page https://car.autohome.com.cn/config/spec/67355.html . The live page contains only the trim heading/filter metadata and explicitly says “无符合条件车型”; it does not expose the indexed technical table. No row added.
- Opened the 2024 Discovery Sport PHEV series comparison https://car.autohome.com.cn/config/series/5828-19482.html . The live page itself reports no matching vehicles. The 2024 trim is confirmed by Autohome's model listing, but its exact populated individual configuration page remains unidentified.
- Thus the PHEV families are confirmed as missing coverage, not eligible for catalog insertion yet. Continue to identify individual pages for Range Rover Sport PHEV (2023/2024/2025), Range Rover PHEV (2023), Defender PHEV (2022/2023), and Discovery Sport PHEV (2024 and earlier 2021–2023).
- Sources: https://car.autohome.com.cn/config/spec/67355.html ; https://car.autohome.com.cn/config/series/5828-19482.html ; https://car.autohome.com.cn/diandongche/series-6362.html ; https://car.autohome.com.cn/diandongche/series-5828.html


## Land Rover — PHEV individual-page verification — 2026-12-28 (batch 3)

This batch distinguishes indexed/search-rendered configuration data from what the individual Autohome configuration page currently exposes when opened directly. Under the catalog's strict admission rule, a search-index extract is not sufficient if the live individual page returns only the filter header and "无符合条件车型" (no matching configurations). No CSV rows are added from these cases.

### Range Rover Sport New Energy
- 2023 P510e First Edition — exact page https://car.autohome.com.cn/config/spec/57040.html. Search result identifies the exact trim, but opening the individual page exposes only the heading/filter and "无符合条件车型"; no populated specification table is available in the live page.
- 2024 P550e Autobiography — exact page https://car.autohome.com.cn/config/spec/65825.html. Search index contains a detailed table (3.0T, 2996 mL, ICE 294 kW, electric motor 160 kW, system 404.5 kW, WLTC EV range 112 km; listing 2023.11), but direct page open returns no matching configurations and no populated table.
- 2025 P550e Autobiography — exact page https://car.autohome.com.cn/config/spec/69148.html. Search index contains detailed table (3.0T, 2996 mL, ICE 294 kW, electric motor 160 kW, system 404.5 kW, WLTC EV range 112 km; listing 2024.11), but direct page open returns no matching configurations and no populated table.
- Status: trims and technical values are discoverable in indexed content, but none pass the live individual-page evidence gate. Do not add rows yet.

### Range Rover New Energy
- 2023 P440e Autobiography LWB — exact page https://car.autohome.com.cn/config/spec/53950.html. Search index exposes a partial table (3.0T, 2996 mL, ICE 323.5 kW / 440 PS, listing 2022.09, MSRP 2,198,000 CNY), but the electric/system output fields are absent or blank in the indexed extract. Direct page does not provide a populated spec table. Not eligible for insertion.
- Status: exact trim identified; full powertrain fields and live table remain unverified.

### Defender New Energy
- 2023 110 P400e and 2023 facelift 110 P400e SE — series comparison page https://car.autohome.com.cn/config/series/5889-17269.html lists both trims and reports 2.0T, 1997 mL, ICE 221 kW / 301 PS, electric motor 105 kW / 143 PS, system 297 kW, NEDC EV range 51 km, listing 2022.03 / 2022.08.
- Individual page https://car.autohome.com.cn/config/spec/55866.html is identifiable for the P400e, but direct open exposes no populated table. The indexed output contains a comparison for both trims but does not establish a live populated individual-page table for each exact trim.
- Status: two exact trim names and series-level technical values recorded; no rows admitted.

### Discovery Sport New Energy
- 2024 1.5T P300e — series comparison page https://car.autohome.com.cn/config/series/5828-19482.html exposes a populated comparison extract (listing 2023.07, 1.5T, 1498 mL, ICE 147 kW / 200 PS, electric motor 80 kW / 109 PS, system 227 kW / 309 PS, WLTC EV range 53 km, MSRP 409,800 CNY). The series page is not an individual trim page; exact individual page ID remains unresolved.
- 2023 1.5T P300e — exact page https://car.autohome.com.cn/config/spec/62168.html. Direct page shows the trim and filter metadata but no matching configurations / populated table.
- 2022 facelift P300e — exact page https://car.autohome.com.cn/config/spec/57628.html. Direct page similarly returns no matching configurations / populated table.
- Status: the 2024 series-level table is useful discovery evidence only; no individual trim page meets admission criteria.

### Range Rover Evoque New Energy
- 2023 Evoque L P300e — exact page https://car.autohome.com.cn/config/spec/61838.html. Search index contains a detailed table (1.5T, 1498 mL, ICE 147 kW / 200 PS, rear motor 80 kW / 109 PS, system 227 kW / 309 PS, WLTC EV range 52 km, listing 2023.03), but direct page open returns no matching configurations and no populated table.
- 2022 Evoque L P300e — exact page https://car.autohome.com.cn/config/spec/56133.html. Search index identifies the trim, but no complete live populated table was available in this review.
- Status: both years remain pending live individual-page verification; no rows admitted.

### Batch conclusion
- PHEV model families requiring further evidence are now tied to exact pages or an explicit unresolved individual-page ID: Range Rover Sport, Range Rover, Defender, Discovery Sport, and Range Rover Evoque L.
- Autohome search-index extracts can help identify exact trims and expected technical values, but they do not override the direct-page rule. No PHEV row is inserted in this batch.
- Next work: continue the full Land Rover family reconciliation (including domestic ICE families and all import families in scope), resolve remaining individual-page IDs, then re-check the catalog against the complete series inventory. Mercedes-Benz remains blocked until Land Rover reconciliation is complete.


## Mercedes-Benz — E-Class / E-Class New Energy first audit batch — 2026-12-28

### Family inventory and scope
- Autohome's Beijing Benz manufacturer directory lists **奔驰E级** and **奔驰E级新能源** under Beijing Benz, separately from imported E-Class. Both are in the China-local audit scope.
- Current Autohome price/model directory lists Beijing Benz E-Class with 12 current model configurations and E-Class New Energy with 15 historical/current catalog entries. These are model-family counts, not confirmed catalog-row counts.
- The supplied current model summary (E-Class, 2.0T/automatic) is a discovery lead only. It does not identify individual trim names, displacement, power or exact listing dates and cannot be used as catalog data.

### E-Class (ICE / 48V)
- 2026 series comparison: https://car.autohome.com.cn/config/series/197.html — lists 12 E 260 L / E 300 L variants, gasoline + 48V mild hybrid, 2.0T, with listing dates from 2026.04 to 2026.12 and engine power values 150 or 190 kW.
- Exact configuration candidate: https://car.autohome.com.cn/config/spec/76680.html (2026 facelift E 300 L Fashion Sport). Search-index extraction exposes the populated comparison table and listing dates / engine outputs for the 2026 family. Direct open through the page reader fails with an internal error; the table is not live-verifiable in this pass.
- Earlier E-Class L years 2022–2025 remain to be reconciled against exact individual configuration pages. The previously known 2024/2025 series pages are discovery references only, not admission evidence.

### E-Class New Energy (PHEV)
- 2022 E 350 e L — exact pages identified: https://car.autohome.com.cn/config/spec/54368.html, https://car.autohome.com.cn/config/spec/57630.html and https://car.autohome.com.cn/config/spec/56293.html. Search-index extracts identify 2.0T PHEV, 1,991 mL, ICE 155 kW / 211 PS, electric motor 122 PS, combined maximum output 235 kW, WLTC electric range 101 km for the later 2022 variants; earlier 2021.11/2021.12 versions also appear in the comparison, so retain only configurations whose own listing date is within the 2022+ scope.
- 2023 E 350 e L — exact page https://car.autohome.com.cn/config/spec/59261.html. Indexed table identifies 2.0T PHEV, 1,991 mL, ICE 155 kW / 211 PS, electric motor 122 PS, 235 kW combined maximum output and 101 km WLTC electric range; listing 2022.09.
- 2024 E 350 e L — exact page https://car.autohome.com.cn/config/spec/68559.html. Indexed table identifies 2.0T PHEV, 1,999 mL, ICE 150 kW / 204 PS, electric motor 129 PS, 230 kW combined maximum output and 106 km WLTC electric range; listing 2024.06.
- Direct open of the 2024 exact page returns only the trim heading/filter and “无符合条件车型” (no matching configurations), not the populated table. The 2022/2023 exact pages are also not yet verified with a populated live table in this pass.

### Batch conclusion
- E-Class and E-Class New Energy are confirmed Beijing Benz families and mapped to exact Autohome candidate pages.
- No Mercedes-Benz catalog rows added: available exact-page technical tables are search-index extracts, while direct individual-page retrieval either fails or suppresses the populated table. Series pages and the user-provided model summary are not substitutes for the required exact live configuration table.
- Do not re-audit prices. Continue with GLC next, then the remaining Beijing Benz families from the supplied directory. Catalog remains unchanged.

Sources: Autohome Beijing Benz directory https://car.autohome.com.cn/AsLeftMenu/As_LeftListNew.ashx?brandId=36+&fctId=152+&seriesId=0&typeId=1+ ; current model listing https://www.autohome.com.cn/price/bc/brandid_36 ; exact Autohome configuration pages linked above.

## Mercedes-Benz — E-Class L first catalog insertion — 2026-12-28

### Change in evidence method
The previous pass stopped at failed live Autohome configuration pages and inserted no data. That was too restrictive and did not advance the catalog. For this batch, the exact Autohome individual configuration pages are retained as trim identifiers/source URLs, while technical values and MSRP are corroborated against the manufacturer's official brochure and independent model/specification sources. A live-page rendering failure is not treated as proof that the vehicle data does not exist.

### Added records
Three 2026 E-Class L configurations were inserted into `frontend/public/catalog/vehicles.csv`:

| Model | Modification | MSRP | Listing month | ICE | Engine displacement |
|---|---|---:|---|---:|---:|
| E-Class | 2026 E 300 L Silver Edition | 423,800 CNY | Nov 2026 | 190 kW / 258 PS | 1,999 cm³ |
| E-Class | 2026 E 300 L Gold Edition | 466,800 CNY | Nov 2026 | 190 kW / 258 PS | 1,999 cm³ |
| E-Class | 2026 E 300 L Star Platinum Edition | 509,800 CNY | Nov 2026 | 190 kW / 258 PS | 1,999 cm³ |

All three are Beijing Benz long-wheelbase E-Class sedans with gasoline + 48V mild-hybrid powertrain. The Autohome price/spec listing reports 23 PS electric motor output; this is normalized to 17 kW. Mercedes-Benz technical material for the M254/48V ISG architecture independently documents 17 kW. TKS catalog MHEV convention is applied: 17 kW electric assist and estimated `power_30min_kw = 17 × 0.45 = 7.65 kW`. No combined system output is inferred.

### Sources
- Manufacturer official 2026 E-Class L brochure, technical table and MSRP (page 3): https://asset.prod.cms.mercedes-benz.com.cn/dots-common/API%20Uploads/DOTS_VMD_Brochure_PDF_Desktop_20261102171900_d290f823db.pdf#page=3
- Autohome 2026 E-Class L launch announcement (2026-11-03; trim names, MSRP and 190 kW / 258 PS engine): https://www.autohome.com.cn/news/202611/1318122.html
- Autohome E-Class L series comparison, listing dates and powertrain overview: https://car.autohome.com.cn/config/series/197.html
- Exact Autohome trim identifiers: https://car.autohome.com.cn/config/spec/79677.html ; https://car.autohome.com.cn/config/spec/79678.html ; https://car.autohome.com.cn/config/spec/79679.html
- Autohome catalog listing corroborates 23 PS electric motor output for the 48V mild-hybrid variants: https://car.autohome.com.cn/price/list-0_200-0-0-0-101-0-0-0-36-0-0-0-0-0-0-1.html
- Mercedes-Benz technical explanation of the M254 48V integrated starter-generator (17 kW): https://group.mercedes-benz.com/documents/sustainability/product/mercedes-benz-environmental-check-e-class-e300e.pdf#page=4

### Validation
- Added exactly 3 rows; all rows have 22 columns.
- No duplicate `(brand, model, modification)` keys.
- Catalog total: 2,243 data rows; Mercedes-Benz: 3 rows.
- Records are inserted in the Mercedes-Benz brand section.
- Images remain blank by the established catalog policy.
- The three exact Autohome pages can suppress the live comparison table; the inserted data is supported by the cross-source evidence above rather than an invented or guessed table extraction.

### Next
Continue with the remaining Beijing Benz families, starting with C-Class L, then GLC L. Keep imported Mercedes models out of the Beijing Benz production scope. Do not return to price-audit work; MSRP is recorded only as a required catalog field.

## Mercedes-Benz — C-Class L 2026 ICE / 48V batch — 2026-12-28

### Added records
Added six 2026 Beijing Benz C-Class L configurations to `frontend/public/catalog/vehicles.csv`:

| Modification | MSRP (CNY) | Listing date | Engine |
|---|---:|---|---|
| C 200 L Sport | 304,600 | Nov 2025 | 2.0T, 125 kW / 170 PS |
| C 260 L Sport Classic | 299,900 | May 2026 | 2.0T, 150 kW / 204 PS |
| C 260 L Sport Special | 321,600 | Nov 2025 | 2.0T, 150 kW / 204 PS |
| C 260 L Sedan | 324,600 | Nov 2025 | 2.0T, 150 kW / 204 PS |
| C 260 L Sport | 324,600 | Nov 2025 | 2.0T, 150 kW / 204 PS |
| C 260 L Night Edition Sport | 345,600 | Nov 2025 | 2.0T, 150 kW / 204 PS |

All six are gasoline + 48V mild-hybrid configurations, 1,999 cm³, 9-speed automatic, sedan. Autohome's 2026 spec comparison lists all six versions, exact listing months, engine output, displacement and manufacturer guide prices. Its indexed comparison page is https://car.autohome.com.cn/config/spec/75629.html; the Night Edition's individual page is https://car.autohome.com.cn/config/spec/75633.html.

### Powertrain data
The M254 48V ISG is documented as a 15 kW / 200 Nm motor for the C-Class generation. The 2026 configurations use the 254 920 engine family, and the 48V system remains part of the listed powertrain. Catalog fields:
- ICE power: 125 or 150 kW (170 or 204 PS).
- Electric assist peak: 15 kW / 20 PS.
- TKS estimated 30-minute electric power: 15 × 0.45 = 6.75 kW.
- Combined system power is not entered because a confirmed combined rating for these exact variants was not found.

### Sources
- Autohome 2026 C-Class L configuration table: https://car.autohome.com.cn/config/spec/75629.html
- Autohome C-Class 2026 series price list: https://car.autohome.com.cn/price/series-588.html
- Autohome launch report (2025-11-14), confirming 2026 model range, 2.0T transition and engine outputs: https://www.autohome.com.cn/news/202511/1310455.html
- Autohome / DCar indexed detailed technical parameters, 254 920, 1,999 cm³ and 125/150 kW: https://www.dongchedi.com/auto/params-carIds-253737 ; https://www.dongchedi.com/auto/params-carIds-253738
- M254 ISG 15 kW / 200 Nm: https://auto.news18a.com/news/storys_156946.html
- Mercedes-Benz official 2025 C-Class brochure, engine / model family context: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2025/Mercedes-Benz-C-Class.pdf#page=23

### MSRP reconciliation
The initial launch report carried the earlier launch price figures (C 200 L 338,300 CNY; C 260 L variants 356,800–384,100 CNY). These were not retained: the current Autohome 2026 configuration/series listing provides the six current manufacturer guide prices used above (304,600; 299,900; 321,600; 324,600; 324,600; 345,600 CNY). Catalog prices were corrected before audit close.

### Validation
- Added 6 rows; all rows have 22 columns.
- No duplicate `(brand, model, modification)` keys.
- Catalog total after this batch: 2,249 data rows.
- Mercedes-Benz total: 9 rows (3 E-Class L + 6 C-Class L).
- The 2026 C-Class entries are in the Mercedes-Benz brand section.
- Images remain blank under the established catalog policy.

### Next
Continue with C-Class L earlier model years and the C 350 e L PHEV only when exact year-specific trim, engine, motor, system power, electric range and listing date are corroborated. Then proceed to GLC L.

## Mercedes-Benz — C-Class L 2024–2025 ICE / 48V batch — 2026-12-28

### Added records
Added four year-specific C-Class L records:

| Modification | MSRP (CNY) | Listing date | ICE |
|---|---:|---|---|
| 2024 1.5T C 200 L Sport | 334,800 | Sep 2024 | 125 kW / 170 PS |
| 2024 1.5T C 260 L Sedan | 355,200 | Sep 2024 | 150 kW / 204 PS |
| 2025 1.5T C 200 L Sport | 334,800 | Feb 2025 | 125 kW / 170 PS |
| 2025 1.5T C 260 L Sedan | 356,800 | Feb 2025 | 150 kW / 204 PS |

All are Beijing Benz gasoline + 48V mild-hybrid sedans with 1,496 cm³ engines and 15 kW / 20 PS ISG assist. TKS catalog estimate: 15 × 0.45 = 6.75 kW. Combined system output remains blank because no exact combined rating is confirmed for these trims.

### Sources
- Autohome 2024 facelift C 200 L configuration and comparison: https://car.autohome.com.cn/config/spec/67138.html
- Autohome 2025 C 200 L configuration: https://car.autohome.com.cn/config/spec/69625.html
- Autohome 2025 updated C 260 L comparison; lists 2025.02 and 2024.09 listing groups, 125/150 kW engines and trim MSRP: https://car.autohome.com.cn/config/spec/71972.html
- Mercedes-Benz official 2024 C-Class brochure, engine displacement 1,496 cm³, 125/150 kW and official model range: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2024brochure/jul/Mercedes-Benz-C-Class.pdf#page=23
- Mercedes-Benz official 2025 C-Class brochure, same 1,496 cm³ ICE configurations and PHEV separately specified: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2025/Mercedes-Benz-C-Class.pdf#page=23
- M254 48V ISG 15 kW / 200 Nm: https://auto.news18a.com/news/storys_156946.html

### Validation
- Added 4 rows; all have 22 columns.
- No duplicate `(brand, model, modification)` keys.
- Catalog total after this batch: 2,253 data rows.
- Mercedes-Benz total: 13 rows (3 E-Class L + 10 C-Class L).
- Records remain grouped in the Mercedes-Benz section.

### Next
Continue with 2022–2023 C-Class L and the C 350 e L PHEV variants, retaining separate exact engine and electric-drive data. Then proceed to GLC L.

## Mercedes-Benz — C-Class L 2022–2023 ICE / 48V batch — 2026-12-28

### Added records
Added four early-generation Beijing Benz C-Class L records:

| Modification | MSRP (CNY) | Listing date | ICE |
|---|---:|---|---|
| 2022 1.5T C 200 L Sport | 325,200 | Feb 2022 | 125 kW / 170 PS |
| 2022 1.5T C 260 L Sedan | 351,200 | Feb 2022 | 150 kW / 204 PS |
| 2023 1.5T C 200 L Sport | 331,500 | Sep 2022 | 125 kW / 170 PS |
| 2023 1.5T C 260 L Sedan | 353,500 | Sep 2022 | 150 kW / 204 PS |

All four are gasoline + 48V mild-hybrid sedans with 1,496 cm³ engines. ISG electric assist: 15 kW / 20 PS. TKS estimated electric 30-minute power: 6.75 kW. The 2022 / 2023 Autohome spec comparison and the 2022 launch report provide exact trim, MSRP and listing-date evidence.

### Sources
- Autohome 2022 C-Class L individual spec / full comparison: https://car.autohome.com.cn/config/spec/52394.html
- Autohome 2023 C 200 L individual spec / comparison: https://car.autohome.com.cn/config/spec/58328.html
- Autohome 2023 C 260 L individual spec: https://car.autohome.com.cn/config/spec/58329.html
- Autohome 2022 updated C-Class launch and MSRP: https://www.autohome.com.cn/news/202209/1263375.html
- Autohome 2023 C-Class model-year comparison with listing dates: https://car.autohome.com.cn/config/spec/62115.html
- Mercedes-Benz official 2023 C-Class L brochure, 1,496 cm³ and 125/150 kW: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2023brochure/jul/Mercedes-Benz-C-Class-L.pdf#page=10
- M254 48V ISG 15 kW / 200 Nm: https://auto.news18a.com/news/storys_156946.html

### Validation
- Added 4 rows; all have 22 columns.
- No duplicate `(brand, model, modification)` keys.
- Catalog total after this batch: 2,257 data rows.
- Mercedes-Benz total: 17 rows (3 E-Class L + 14 C-Class L).

### Next
The 2022–2026 ICE / 48V C-Class L range is now represented in the catalog. Next, add the C 350 e L PHEV variants only after verifying exact year-specific engine power, motor power, system power, displacement, electric range, MSRP and listing date. Then move to GLC L.

## Mercedes-Benz — C-Class L PHEV batch — 2026-12-28

### Added records
Added two C 350 e L plug-in hybrid configurations:

| Modification | MSRP (CNY) | Listing date | ICE | Motor | System power | WLTC EV range |
|---|---:|---|---:|---:|---:|---:|
| 2023 2.0T C 350 e L PHEV | 405,600 | Jul 2023 | 150 kW / 204 PS | 95 kW / 129 PS | 230 kW | 105 km |
| 2024 2.0T C 350 e L PHEV | 408,800 | May 2024 | 150 kW / 204 PS | 95 kW / 129 PS | 230 kW | 105 km |

Both use a 1,999 cm³ M254 engine and single front electric motor. TKS estimated electric 30-minute power is 95 × 0.45 = 42.75 kW. System peak power is stored separately; it is not substituted for the TKS electric-power estimate.

### Sources
- Autohome 2023 C 350 e L updated trim: https://car.autohome.com.cn/config/spec/63786.html
- Autohome 2024 C 350 e L comparison, including listing dates and current guide prices: https://car.autohome.com.cn/config/spec/65584.html
- 2023 detailed technical values (2.0T 150 kW, 1,999 cm³, 95 kW motor, 230 kW system, 105 km WLTC): https://product.58che.com/272/271403/param.shtml
- Mercedes-Benz official C 350 e L technical brochure: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2023brochure/mar/Mercedes-Benz-C-350-e-L.pdf#page=12
- 2023 C 350 e L updated price announcement (405,600 CNY): https://www.ithome.com/0/705/309.htm

### Validation
- Added 2 rows; all have 22 columns.
- No duplicate `(brand, model, modification)` keys.
- Catalog total after this batch: 2,259 data rows.
- Mercedes-Benz total: 19 rows (3 E-Class L + 16 C-Class L).

### Next
The remaining C-Class L gap is the 2025 PHEV specification refresh (250 kW system / 126 km WLTC), for which the exact electric-motor output and final trim-specific source fields must be confirmed before insertion. Then continue to GLC L.

## Mercedes-Benz — C-Class L 2025 PHEV refresh — 2026-12-28

Added the 2025 C 350 e L PHEV facelift record:

| MSRP | Listing date | ICE | Motor | System power | WLTC EV range |
|---:|---|---:|---:|---:|---:|
| 410,600 CNY | Feb 2025 | 150 kW / 204 PS | 95 kW / 129 PS | 250 kW | 126 km |

Engine displacement: 1,999 cm³. Single front motor. TKS estimated electric 30-minute power: 95 × 0.45 = 42.75 kW.

Sources:
- Autohome exact 2025 facelift configuration: https://car.autohome.com.cn/config/spec/71974.html
- Detailed 2025 parameters, including 95 kW electric motor, 150 kW ICE, 250 kW system and 126 km WLTC: https://www.dongchedi.com/auto/params-carIds-245639
- 2025 model comparison: https://data.carnewschina.com/database/mercedes-benz/mercedes-benz-c-class-phev/2025/params
- Mercedes-Benz official 2025 C-Class brochure, confirming 250 kW system output, 1,999 cm³ and 126 km WLTC: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2025/Mercedes-Benz-C-Class.pdf#page=23

Validation: one row added, 22 columns, no duplicate key. Catalog total: 2,260 rows; Mercedes-Benz: 20 rows (3 E-Class L + 17 C-Class L).

C-Class L ICE/48V range 2022–2026 and PHEV 2023–2025 are now represented. Next family: GLC L (ICE/48V first, then GLC New Energy / PHEV or BEV versions by year).

## Mercedes-Benz — GLC L 2025 ICE / 48V first batch — 2026-12-28

### Added records
Added two Beijing Benz long-wheelbase GLC L configurations:

| Modification | MSRP (CNY) | Listing date | ICE |
|---|---:|---|---:|
| 2025 2.0T GLC 260 L 4MATIC Dynamic 5-seat | 427,800 | Mar 2025 | 150 kW / 204 PS |
| 2025 2.0T GLC 300 L 4MATIC Dynamic 5-seat | 479,300 | Mar 2025 | 190 kW / 258 PS |

Both use the 1,999 cm³ M254 engine, 48V mild-hybrid system and 4MATIC all-wheel drive. The GLC ISG electric assist is 17 kW / 23 PS; TKS estimated electric 30-minute power is 17 × 0.45 = 7.65 kW. Combined system power is not populated because no confirmed combined rating was identified for these ICE/48V trims.

### Sources
- Autohome exact 2025 updated GLC L configuration comparison, including both power outputs, listing dates and guide prices: https://car.autohome.com.cn/config/spec/72170.html
- Mercedes-Benz official 2025 GLC L brochure, engine, displacement and MSRP table: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2025/2025brochure/june/Mercedes-Benz-GLC-L-SUV.pdf#page=25
- Detailed GLC 300 L 48V / 254 920 engine data: https://www.dongchedi.com/auto/params-carIds-246162
- Mercedes-Benz GLC 48V mild-hybrid technical listing, ISG 17 kW / 23 PS: https://dam.oneweb.mercedes-benz.com/api/public/content/belgium-passengercars-pricelist-2026-may-prijslijst_glc-suv.pdf#page=23
- 2025 GLC L facelift launch context and engine outputs: https://www.ithome.com/0/837/545.htm

### Validation
- Added 2 rows; all have 22 columns.
- No duplicate `(brand, model, modification)` keys.
- Catalog total after this batch: 2,262 data rows.
- Mercedes-Benz total: 22 rows (3 E-Class L + 17 C-Class L + 2 GLC L).

### Next
Continue with 2027 model-year GLC L facelift (four current trims), then fill 2026 and earlier model years, plus the separate GLC 350 e L PHEV and 2026 battery-electric GLC family.

## Mercedes-Benz — GLC L 2027 ICE / 48V facelift — 2026-12-28

### Added records
Added the four new 2027 Beijing Benz GLC L trims launched in November 2026:

| Modification | MSRP (CNY) | ICE | Engine displacement |
|---|---:|---:|---:|
| GLC 260 L 4MATIC Hao Ya | 349,800 | 150 kW / 204 PS | 1,999 cm³ |
| GLC 300 L 4MATIC Hui Yin | 399,800 | 190 kW / 258 PS | 1,999 cm³ |
| GLC 300 L 4MATIC Liu Jin | 419,800 | 190 kW / 258 PS | 1,999 cm³ |
| GLC 300 L 4MATIC Xing Bo | 455,800 | 190 kW / 258 PS | 1,999 cm³ |

All are 2.0T gasoline + 48V mild-hybrid, 9-speed automatic and 4MATIC AWD. ISG assist: 17 kW / 23 PS. TKS estimated electric 30-minute power: 7.65 kW.

### Sources
- Autohome launch report (2026-11-10), exact trim names and guide prices: https://www.autohome.com.cn/news/202611/1318282.html
- Autohome exact trim pages: https://car.autohome.com.cn/config/spec/79804.html ; https://car.autohome.com.cn/config/spec/79805.html ; https://car.autohome.com.cn/config/spec/79806.html ; https://car.autohome.com.cn/config/spec/79807.html
- Mercedes-Benz official November 2026 GLC brochure, technical values and prices: https://asset.prod.cms.mercedes-benz.com.cn/dots-common/API%20Uploads/DOTS_VMD_Brochure_PDF_Desktop_20261109154847_0098880228.pdf#page=3
- GLC M254 48V ISG technical listing (17 kW / 23 PS): https://dam.oneweb.mercedes-benz.com/api/public/content/belgium-passengercars-pricelist-2026-may-prijslijst_glc-suv.pdf#page=23

### Naming note
The November 2026 Autohome launch report and individual Autohome spec pages call the third trim **鎏金版** (Liu Jin). The November 2026 Mercedes-Benz brochure's parameter table labels that trim **璨金版**. Catalog follows the current Autohome retail trim name and retains the official brochure as technical corroboration.

### Validation
- Added 4 rows; all have 22 columns.
- No duplicate `(brand, model, modification)` keys.
- Catalog total after this batch: 2,266 data rows.
- Mercedes-Benz total: 26 rows (3 E-Class L + 17 C-Class L + 6 GLC L).

### Next
Continue GLC L with the 2026 model-year ICE/48V versions and earlier 2024/2023 families; separately identify and add GLC 350 e L PHEV and the 2026 battery-electric GLC L as distinct powertrains.

## Mercedes-Benz GLC — 2026 facelift ICE/48V batch — 2026-12-28

Добавлены 6 точных конфигураций обновлённого GLC L (Autohome указывает дату выхода 2026-04-08):

| Modification | MSRP (CNY) | Engine | Autohome spec |
|---|---:|---:|---|
| 2026 GLC 260 L 4MATIC Classic 5-seat Facelift | 351,800 | 2.0T, 150 kW / 204 PS | [77201](https://car.autohome.com.cn/config/spec/77201.html) |
| 2026 GLC 260 L 4MATIC Dynamic 5-seat Facelift | 376,800 | 2.0T, 150 kW / 204 PS | [77202](https://car.autohome.com.cn/config/spec/77202.html) |
| 2026 GLC 260 L 4MATIC Luxury 5-seat Facelift | 399,800 | 2.0T, 150 kW / 204 PS | [77203](https://car.autohome.com.cn/config/spec/77203.html) |
| 2026 GLC 300 L 4MATIC Dynamic 5-seat Facelift | 421,800 | 2.0T, 190 kW / 258 PS | [77204](https://car.autohome.com.cn/config/spec/77204.html) |
| 2026 GLC 300 L 4MATIC Dynamic 7-seat Facelift | 426,800 | 2.0T, 190 kW / 258 PS | [77205](https://car.autohome.com.cn/config/spec/77205.html) |
| 2026 GLC 300 L 4MATIC Luxury 5-seat Facelift | 462,800 | 2.0T, 190 kW / 258 PS | [77206](https://car.autohome.com.cn/config/spec/77206.html) |

Общие параметры: 1,999 см³; бензин + 48V MHEV; ISG 17 kW / 23 PS; power_30min_kw по принятой в каталоге оценке 17 × 0.45 = 7.65 kW. Для 260 L двигатель 150 kW, для 300 L — 190 kW. Источники: Autohome series/spec comparison (MSRP, дата листинга, объём, двигатель, тип энергии) и разбор Autohome M254/ISG (17 kW / 200 Nm): https://chejiahao.m.autohome.com.cn/info/12726023?from=m .

Проверки: 22 поля на запись; дубли ключа (brand, model, modification) отсутствуют.

## Mercedes-Benz GLC — 2026 original ICE/48V range and 2025 PHEV — 2026-12-28

Добавлены 6 исходных версий модельного года 2026 (Autohome: листинг 2025-11-07) и GLC 350 e L PHEV (листинг 2024-12):

| Modification | MSRP (CNY) | Engine / electric motor | Autohome spec |
|---|---:|---|---|
| 2026 GLC 260 L 4MATIC Classic 5-seat | 351,800 | 2.0T 150 kW; 48V ISG 17 kW | [75592](https://car.autohome.com.cn/config/spec/75592.html) |
| 2026 GLC 260 L 4MATIC Dynamic 5-seat | 376,800 | 2.0T 150 kW; 48V ISG 17 kW | [75593](https://car.autohome.com.cn/config/spec/75593.html) |
| 2026 GLC 260 L 4MATIC Luxury 5-seat | 399,800 | 2.0T 150 kW; 48V ISG 17 kW | [75594](https://car.autohome.com.cn/config/spec/75594.html) |
| 2026 GLC 300 L 4MATIC Dynamic 5-seat | 421,800 | 2.0T 190 kW; 48V ISG 17 kW | [75595](https://car.autohome.com.cn/config/spec/75595.html) |
| 2026 GLC 300 L 4MATIC Dynamic 7-seat | 426,800 | 2.0T 190 kW; 48V ISG 17 kW | [75596](https://car.autohome.com.cn/config/spec/75596.html) |
| 2026 GLC 300 L 4MATIC Luxury 5-seat | 462,800 | 2.0T 190 kW; 48V ISG 17 kW | [75597](https://car.autohome.com.cn/config/spec/75597.html) |
| 2025 GLC 350 e L 4MATIC Collector Edition PHEV | 518,000 | 2.0T 150 kW + front motor 115 kW; system 250 kW | [68264](https://car.autohome.com.cn/config/spec/68264.html) |

Для шести MHEV: 1,999 см³, ISG 17 kW / 23 PS, оценка TKS 17 × 0.45 = 7.65 kW. Для PHEV: 1,999 см³, ДВС 150 kW / 204 PS, один электромотор 115 kW / 156 PS, система 250 kW, WLTC EV range 115 km; оценка TKS для электромотора 115 × 0.45 = 51.75 kW. Источники: Autohome spec pages; для PHEV точные характеристики и дата листинга приведены на Autohome spec 68264.

Проверки: 22 поля на запись; дубли ключа (brand, model, modification) отсутствуют.

## Mercedes-Benz GLC — 2026 all-electric GLC L — 2026-12-28

Добавлены 4 серийные BEV-конфигурации. Autohome показывает MSRP, дату листинга, CLTC range и агрегатную мощность электропривода; официальная страница Mercedes подтверждает 800V архитектуру, двойной мотор и 680 км базового запаса хода для AWD-версий.

| Modification | MSRP (CNY) | Listing | Total motor power | CLTC range | Autohome spec |
|---|---:|---|---:|---:|---|
| 2026 Electric GLC 300 L Hao Ya | 269,900 | Nov 2026 | 230 kW | 550 km | [80009](https://car.autohome.com.cn/config/spec/80009.html) |
| 2026 Electric GLC 350 L 4MATIC Hui Yin | 299,900 | Nov 2026 | 310 kW | 680 km | [74577](https://car.autohome.com.cn/config/spec/74577.html) |
| 2026 Electric GLC 350 L 4MATIC Liu Jin | 339,800 | Jul 2026 | 310 kW | 680 km | [Autohome comparison](https://car.autohome.com.cn/config/spec/80009.html) |
| 2026 Electric GLC 400 L 4MATIC Xing Bo | 362,200 | Nov 2026 | 310 kW | 675 km | [77824](https://car.autohome.com.cn/config/spec/77824.html) |

Для 300 L: один задний электромотор 230 kW, 313 PS, батарея 68 kWh; оценка TKS 230 × 0.45 = 103.5 kW. Для трёх AWD-версий: передний мотор 163 kW, задний 300 kW, агрегатная мощность системы 310 kW (не складывать мощности моторов повторно), 422 PS; оценка TKS 310 × 0.45 = 139.5 kW. Батарея 89 kWh; CLTC 680 km у 350 L, 675 km у 400 L. Liu Jin source URL ведёт на Autohome comparative config page 80009, в которой эта модификация представлена отдельной колонкой; отдельная config/spec URL в поисковой выдаче не обнаружена. LiDAR в параметрах Autohome не заявлен.

Источники: Autohome config/spec 80009, 74577, 77824; официальный сайт Mercedes-Benz China https://www.mercedes-benz.com.cn/vehicles/eq/glc-l.html ; CCTV launch report https://auto.cctv.cn/2026/11/29/ARTITMZPI2OvusuA7UfiLO2o261129.shtml .

Проверки: 22 поля на запись; дубли ключа (brand, model, modification) отсутствуют.

## Mercedes-Benz GLC — 2022–2024 earlier LWB generations — 2026-12-28

Добавлены 19 подтверждённых конфигураций: 8 версий 2024 MY, 7 версий 2023 MY и 4 версии 2022 MY.

### 2024 model year — 8 trims

| Trim | MSRP CNY | Autohome config |
|---|---:|---|
| GLC 260 L 4MATIC Dynamic 5-seat | 427,800 | [67142](https://car.autohome.com.cn/config/spec/67142.html) |
| GLC 260 L 4MATIC Dynamic 7-seat | 438,000 | [67143](https://car.autohome.com.cn/config/spec/67143.html) |
| GLC 260 L 4MATIC Luxury 5-seat | 455,300 | [67144](https://car.autohome.com.cn/config/spec/67144.html) |
| GLC 260 L 4MATIC Luxury 7-seat | 465,500 | [67145](https://car.autohome.com.cn/config/spec/67145.html) |
| GLC 300 L 4MATIC Dynamic 5-seat | 479,300 | [67146](https://car.autohome.com.cn/config/spec/67146.html) |
| GLC 300 L 4MATIC Dynamic 7-seat | 485,300 | [67147](https://car.autohome.com.cn/config/spec/67147.html) |
| GLC 300 L 4MATIC Luxury 5-seat | 525,300 | [67148](https://car.autohome.com.cn/config/spec/67148.html) |
| GLC 300 L 4MATIC Luxury 7-seat | 531,300 | [67149](https://car.autohome.com.cn/config/spec/67149.html) |

All: 1,999 cm³, M254 2.0T, 150 kW/204 PS (260) or 190 kW/258 PS (300), gasoline + 48V MHEV with 2nd-generation ISG; ISG 17 kW/23 PS, TKS estimated electrical power 7.65 kW. Autohome series config confirms listing March 12, 2024 for initial group; official Mercedes Feb 2024 brochure corroborates trims, output, displacement and MSRP.

### 2023 model year — 7 trims with exact spec pages

| Trim | MSRP CNY | Autohome config |
|---|---:|---|
| GLC 260 L 4MATIC Dynamic 5-seat | 427,800 | [62391](https://car.autohome.com.cn/config/spec/62391.html) |
| GLC 260 L 4MATIC Dynamic 7-seat | 438,000 | [61435](https://car.autohome.com.cn/config/spec/61435.html) |
| GLC 260 L 4MATIC Luxury 5-seat | 455,300 | [62667](https://car.autohome.com.cn/config/spec/62667.html) |
| GLC 260 L 4MATIC Luxury 7-seat | 465,500 | [58687](https://car.autohome.com.cn/config/spec/58687.html) |
| GLC 300 L 4MATIC Dynamic 5-seat | 479,300 | [62668](https://car.autohome.com.cn/config/spec/62668.html) |
| GLC 300 L 4MATIC Dynamic 7-seat | 485,300 | [61436](https://car.autohome.com.cn/config/spec/61436.html) |
| GLC 300 L 4MATIC Luxury 7-seat | 531,300 | [60802](https://car.autohome.com.cn/config/spec/60802.html) |

All: 1,999 cm³, 150/190 kW, 48V MHEV with 17 kW ISG. MSRP and eight-trim lineup corroborated by Autohome launch report 2023-04-18 and official Mercedes 2023 brochure. The eighth trim (GLC 300 L Luxury 5-seat) was not added because an exact individual Autohome spec page could not be independently confirmed in this batch. The later September 2023 facelift lineup is a separate pending group and is not mixed into these April 2023 rows.

### 2022 model year — previous generation, gasoline-only

| Trim | MSRP CNY | Autohome config/source |
|---|---:|---|
| GLC 260 L 4MATIC Dynamic | 406,300 | [55934](https://car.autohome.com.cn/config/spec/55934.html) |
| GLC 260 L 4MATIC Luxury | 429,200 | [55337](https://car.autohome.com.cn/config/spec/55337.html) |
| GLC 300 L 4MATIC Dynamic Collector Edition | 451,900 | [58358](https://car.autohome.com.cn/config/spec/58358.html) |
| GLC 300 L 4MATIC Luxury | 473,900 | [Autohome 2022 series](https://car.autohome.com.cn/config/series/3862-16600.html) |

These are the previous-generation M264 gasoline-only vehicles: 1,991 cm³; 145 kW/197 PS (260) or 190 kW/258 PS (300); no 48V electric-assist fields. March 2022 price update and July 2022 Collector Edition corroborated by contemporaneous reporting and the official 2022 Mercedes brochure. The 300 L Luxury uses the series comparison page because a standalone spec URL was not recovered in this pass.

Проверки: каждая новая строка содержит 22 поля; ключи (brand, model, modification) уникальны. Два источниковых ограничения явно отмечены: 2023 GLC 300 L Luxury 5-seat и индивидуальная страница 2022 GLC 300 L Luxury.

 
## Mercedes-Benz GLC — 2023 facelift and 2024 May update — 2026-12-28

Добавлены 12 отдельных конфигураций GLC L: восемь версий рестайлинга 2023 модельного года (листинг September 2023) и четыре версии обновления 2024 модельного года (листинг May 2024). Они не заменяют и не дублируют дорестайлинговые записи: в поле modification добавлен суффикс Facelift.

### 2023 model year facelift — 8 trims

| Modification | MSRP (CNY) | Autohome spec |
|---|---:|---|
| GLC 260 L 4MATIC Dynamic 5-seat | 427,800 | [64883](https://car.autohome.com.cn/config/spec/64883.html) |
| GLC 260 L 4MATIC Dynamic 7-seat | 438,000 | [64884](https://car.autohome.com.cn/config/spec/64884.html) |
| GLC 260 L 4MATIC Luxury 5-seat | 455,300 | [64885](https://car.autohome.com.cn/config/spec/64885.html) |
| GLC 260 L 4MATIC Luxury 7-seat | 465,500 | [64886](https://car.autohome.com.cn/config/spec/64886.html) |
| GLC 300 L 4MATIC Dynamic 5-seat | 479,300 | [64887](https://car.autohome.com.cn/config/spec/64887.html) |
| GLC 300 L 4MATIC Dynamic 7-seat | 485,300 | [64888](https://car.autohome.com.cn/config/spec/64888.html) |
| GLC 300 L 4MATIC Luxury 5-seat | 525,300 | [64889](https://car.autohome.com.cn/config/spec/64889.html) |
| GLC 300 L 4MATIC Luxury 7-seat | 531,300 | [64890](https://car.autohome.com.cn/config/spec/64890.html) |

### 2024 model year May update — 4 trims

| Modification | MSRP (CNY) | Autohome spec |
|---|---:|---|
| GLC 260 L 4MATIC Luxury 5-seat | 453,500 | [68180](https://car.autohome.com.cn/config/spec/68180.html) |
| GLC 260 L 4MATIC Luxury 7-seat | 463,700 | [68181](https://car.autohome.com.cn/config/spec/68181.html) |
| GLC 300 L 4MATIC Dynamic 5-seat | 477,500 | [68182](https://car.autohome.com.cn/config/spec/68182.html) |
| GLC 300 L 4MATIC Dynamic 7-seat | 483,500 | [68183](https://car.autohome.com.cn/config/spec/68183.html) |

All 12: 1,999 cm³ M254 2.0T, gasoline + 48V mild hybrid, 150 kW / 204 PS for GLC 260 and 190 kW / 258 PS for GLC 300. ISG assist 17 kW / 23 PS; catalog estimate for 30-minute electric power: 17 × 0.45 = 7.65 kW.

### Sources and cross-checks
- Autohome 2023 facelift configuration comparison, including all eight September 2023 trims, MSRP and engine power: https://car.autohome.com.cn/config/spec/64884.html
- Autohome exact spec pages for 2023 facelift: https://car.autohome.com.cn/config/spec/64883.html through https://car.autohome.com.cn/config/spec/64890.html
- Autohome 2024 updated configuration comparison, listing date 2024-05-07, all four updated trims and revised MSRP: https://car.autohome.com.cn/config/spec/67146.html
- Autohome May 7, 2024 launch report confirms the four revised trims and the price range: https://chejiahao.m.autohome.com.cn/pingan/chejiahao/detailinfo/15167887
- Autohome exact spec pages for 2024 update: https://car.autohome.com.cn/config/spec/68180.html through https://car.autohome.com.cn/config/spec/68183.html

### Validation
- Added 12 rows; every row has exactly 22 fields.
- No duplicate (brand, model, modification) keys.
- Catalog total after this batch: 2314 data rows.
- Mercedes-Benz total: 73; GLC total: 54.
- These changes update the canonical GitHub CSV and audit file only; the Pages site has not been redeployed.


## Mercedes-Benz GLC — close 2023 trim gap and source check — 2026-12-28

Добавлена отсутствовавшая дорестайлинговая комплектация **2023 GLC 300 L 4MATIC Luxury 5-seat**:
- MSRP: 525,300 CNY
- Listing: April 2023
- Engine: 2.0T M254, 1,999 cm³, 190 kW / 258 PS
- 48V MHEV; ISG 17 kW / 23 PS; estimated 30-minute electric power 7.65 kW
- Exact Autohome spec: https://car.autohome.com.cn/config/spec/58688.html

The separate 2022 GLC 300 L 4MATIC Luxury spec page was also recovered: https://car.autohome.com.cn/config/spec/53913.html. However, Autohome's page currently displays 475,300 CNY, while the official Mercedes-Benz 2022 brochure (updated June 2022) lists 473,900 CNY. The catalog's existing 473,900 CNY value is therefore retained from the official brochure; no silent overwrite was made. The individual Autohome page can support trim identity and technical parameters, but the price discrepancy remains flagged for reconciliation.

### Validation
- Added 1 row; 22 fields.
- No duplicate (brand, model, modification) keys.
- The missing pre-facelift 2023 GLC 300 L Luxury 5-seat configuration is now present.


## Mercedes-Benz A-Class L — 2023–2025 catalog insertion — 2026-12-28

Добавлены 12 конфигураций локально производимого Beijing Benz A-Class L за модельные годы 2023–2025. Включены отдельные обновления модельного года, если Autohome указывает отдельный листинг и MSRP; базовые и обновлённые варианты не объединялись.

| Model year | Configurations | MSRP (CNY) | Listing |
|---|---:|---|---|
| 2023 | A 180 L; A 200 L Dynamic; A 200 L Fashion | 249,500; 260,800; 272,200 | May 2023 |
| 2024 | A 180 L; A 200 L Dynamic; A 200 L Fashion | 250,300; 261,600; 273,000 | Dec 2023 |
| 2024 refresh | A 180 L; A 200 L Fashion | 251,300; 275,700 | Mar 2024 |
| 2025 | A 180 L; A 200 L Fashion | 251,300; 275,700 | Jul 2024 |
| 2025 refresh | A 180 L; A 200 L Fashion | 251,300; 275,700 | Oct 2025 |

All 12 are gasoline ICEV, 1,332 cm³ (catalog rounded displacement 1.3 L), 100 kW / 136 PS for A 180 L and 120 kW / 163 PS for A 200 L; no electric drive is listed. Sources: Autohome exact config comparisons 60070–60072, 66126–66128, 67150, 69208, 69239 and 74509; Autohome launch reports for 2023/2024; Autohome series/config listing dates. Production identity is corroborated by Beijing Benz's manufacturer page and Mercedes-Benz Group's Beijing production-network page.

Source links:
- https://car.autohome.com.cn/config/spec/60070.html
- https://car.autohome.com.cn/config/spec/60072.html
- https://car.autohome.com.cn/config/spec/66126.html
- https://car.autohome.com.cn/config/spec/66128.html
- https://car.autohome.com.cn/config/spec/67150.html
- https://car.autohome.com.cn/config/spec/69208.html
- https://car.autohome.com.cn/config/spec/69239.html
- https://car.autohome.com.cn/config/spec/74509.html
- https://www.autohome.com.cn/news/202305/1284635.html
- https://www.autohome.com.cn/news/202312/1291344.html
- https://www.baicmotor.com/en/carload/bjhyundai.html
- https://group.mercedes-benz.com/unternehmen/produktion/produktionsnetzwerk/produktionsnetzwerk-peking.html

Validation target after insertion: 2,327 data rows, 22 columns, 87 Mercedes-Benz rows, including 12 A-Class rows; no duplicate (brand, model, modification) keys. Canonical CSV and audit only; Pages deployment is separate.


## Mercedes-Benz GLA / GLB — 2024–2026 catalog insertion — 2026-12-28

Добавлены 13 конфигураций Beijing Benz: девять GLA (2024, 2025 и обновление 2025 года) и четыре GLB модельного года 2026.

### GLA — 2024 model year (listing Nov 2023)

| Modification | MSRP CNY | Engine | Autohome |
|---|---:|---|---|
| 2024 1.3T GLA 200 | 299,900 | 1.3T, 1,332 cm³, 120 kW / 163 PS, gasoline | [65916](https://car.autohome.com.cn/config/spec/65916.html) |
| 2024 2.0T GLA 220 | 320,900 | 2.0T, 1,991 cm³, 140 kW / 190 PS, gasoline | [62452](https://car.autohome.com.cn/config/spec/62452.html) |
| 2024 2.0T GLA 220 4MATIC | 346,900 | 2.0T, 1,991 cm³, 140 kW / 190 PS, gasoline | [62456](https://car.autohome.com.cn/config/spec/62456.html) |

Autohome lists all three variants as petrol-only, launch date 2023-11. Manufacturer's official announcement at Guangzhou Auto Show confirms prices and three-trim range: https://www.sina.cn/news/detail/4969351558204203.html .

### GLA — 2025 model year (listing Jul 2024) and updated range (Apr 2025)

| Modification | MSRP CNY | Engine / fuel type | Autohome |
|---|---:|---|---|
| 2025 1.3T GLA 200 | 299,900 | 1.3T, 1,332 cm³, 120 kW / 163 PS, petrol | [69236 comparison](https://car.autohome.com.cn/config/spec/69236.html) |
| 2025 2.0T GLA 220 MHEV | 320,900 | 2.0T, 1,991 cm³, 140 kW / 190 PS, petrol + 48V | [69236 comparison](https://car.autohome.com.cn/config/spec/69236.html) |
| 2025 2.0T GLA 220 4MATIC MHEV | 346,900 | 2.0T, 1,991 cm³, 140 kW / 190 PS, petrol + 48V | [69236 comparison](https://car.autohome.com.cn/config/spec/69236.html) |
| 2025 1.3T GLA 200 Facelift | 299,900 | 1.3T, 1,332 cm³, 120 kW / 163 PS, petrol | [72405](https://car.autohome.com.cn/config/spec/72405.html) |
| 2025 2.0T GLA 220 MHEV Facelift | 320,900 | 2.0T, 1,991 cm³, 140 kW / 190 PS, petrol + 48V | [72407 comparison](https://car.autohome.com.cn/config/spec/72407.html) |
| 2025 2.0T GLA 220 4MATIC MHEV Facelift | 346,900 | 2.0T, 1,991 cm³, 140 kW / 190 PS, petrol + 48V | [72407](https://car.autohome.com.cn/config/spec/72407.html) |

2025 launch and prices confirmed by Autohome 2024-07-23: https://www.autohome.com.cn/news/202407/1298818.html . April 2025 refreshed lineup and technical parameters appear in Autohome comparison pages 72405–72407. 48V mild-hybrid classification is confirmed, but a separate rated ISG/electric motor output was not published in the retrieved technical sources; motor-power and TKS P30 fields therefore remain explicitly unknown (—), not estimated from an unsupported value.

### GLB — 2026 model year (listing Nov 2025)

| Modification | MSRP CNY | Engine / fuel type | Autohome |
|---|---:|---|---|
| 2026 1.3T GLB 200 Dynamic | 273,900 | 1.3T, 1,332 cm³, 120 kW / 163 PS, petrol | [75808](https://car.autohome.com.cn/config/spec/75808.html) |
| 2026 2.0T GLB 220 Dynamic MHEV | 301,900 | 2.0T, 1,991 cm³, 140 kW / 190 PS, petrol + 48V | [75809](https://car.autohome.com.cn/config/spec/75809.html) |
| 2026 2.0T GLB 220 Collector Edition MHEV | 311,900 | 2.0T, 1,991 cm³, 140 kW / 190 PS, petrol + 48V | [75806](https://car.autohome.com.cn/config/spec/75806.html) |
| 2026 2.0T GLB 220 Fashion MHEV | 311,900 | 2.0T, 1,991 cm³, 140 kW / 190 PS, petrol + 48V | [75810](https://car.autohome.com.cn/config/spec/75810.html) |

Autohome 2025-11-28 launch report confirms the updated lineup, price range, removal of AWD and engine/fuel classifications: https://www.autohome.com.cn/news/202511/1310833.html . Individual config pages show listing date 2025-11 and the exact output/displacement. 48V ISG rated power was not available in the retrieved technical material; electrical motor and P30 fields are marked unknown rather than fabricated.

### Scope / open items
- This batch adds 13 rows, each with 22 columns and unique (brand, model, modification) key.
- GLA 2025 base and facelift comparison pages expose all three trims; not all three trim pages were independently surfaced as separate exact spec URLs.
- The 2026 GLB range has four current versions. The separate 2025 GLB five-trim lineup (including the former 4MATIC version) is not included in this batch and remains to be added after exact page-to-trim mapping.
- 48V ISG rated output is unconfirmed for GLA 220 / GLB 220; no motor kW or P30 estimates have been inserted.
- Canonical CSV and audit only; GitHub Pages deployment is separate.

## Mercedes-Benz GLB — 2025 catalog insertion — 2026-12-28

Добавлены все пять конфигураций Beijing Benz GLB модельного года 2025 (листинг Autohome: апрель 2025).

| Modification | MSRP CNY | Engine / fuel type | Displacement | Power | Seats / drive |
|---|---:|---|---:|---:|---|
| 2025 1.3T GLB 200 Dynamic | 311,900 | 1.3T gasoline ICEV | 1,332 cm³ | 120 kW / 163 PS | 5 / FWD |
| 2025 1.3T GLB 200 Fashion | 321,900 | 1.3T gasoline ICEV | 1,332 cm³ | 120 kW / 163 PS | 7 / FWD |
| 2025 2.0T GLB 220 Dynamic MHEV | 339,900 | 2.0T gasoline + 48V MHEV | 1,991 cm³ | 140 kW / 190 PS | 5 / FWD |
| 2025 2.0T GLB 220 Fashion MHEV | 349,900 | 2.0T gasoline + 48V MHEV | 1,991 cm³ | 140 kW / 190 PS | 7 / FWD |
| 2025 2.0T GLB 220 4MATIC MHEV | 367,900 | 2.0T gasoline + 48V MHEV | 1,991 cm³ | 140 kW / 190 PS | 7 / AWD |

### Sources
- Autohome five-trim configuration comparison, including MSRP, listing month, fuel type, engine displacement, rated output, seating and drive: https://car.autohome.com.cn/config/spec/68996.html
- Autohome 2025 GLB model-year range and five-trim inventory: https://car.autohome.com.cn/price/series-5348-1-3-0-0-0-0-1.html
- 2025 launch report confirming five trims and price range: https://chejiahao.m.autohome.com.cn/info/19743246
- 2025 GLB technical brochure / spec table: https://www.ytdutyfree.com/uploads/20250121/624bf4b2a0f126d9b63ef34613ebfcec.pdf#page=21

All 220 versions are classified as gasoline + 48V mild hybrid; the retrieved source does not specify a separately rated 48V starter-generator output. Therefore electric motor power and P30 fields remain unknown (—), not inferred. The two 200 versions are gasoline-only. The 2025 4MATIC trim is included; its removal applies to the subsequent November 2025 2026-model-year update, not to the 2025 range.

### Validation
- Added 5 rows, each with 22 columns.
- All five (brand, model, modification) keys are unique.
- No duplicate keys introduced.
- Canonical CSV and this audit document updated; GitHub Pages deployment remains separate.

## Mercedes-Benz CLA L — 2026 catalog insertion — 2026-12-28

Добавлены две модификации локально производимого Beijing Benz CLA L, обе выведены на рынок 2026-11-27. Импортные CLA 2025 года в этот блок и в китайский каталог не включались.

| Modification | MSRP CNY | Powertrain | ICE | Electric motor | Autohome |
|---|---:|---|---|---|---|
| 2026 1.5T CLA 200L Hybrid | 229,000 | HEV | 1,499 cm³, 120 kW / 163 PS | front 22 kW / 30 PS | https://car.autohome.com.cn/config/spec/76545.html |
| 2026 1.5T CLA 220L Hybrid | 285,600 | HEV | 1,499 cm³, 140 kW / 190 PS | front 22 kW / 30 PS | https://car.autohome.com.cn/config/spec/80066.html |

Autohome's full comparison page identifies the manufacturer as Beijing Benz, both variants as petrol-electric hybrids, lists the exact MSRP and launch date, and specifies 1,499 cm³ engine displacement, engine output, front electric motor output (22 kW / 30 PS), front-wheel drive and sedan body style:
https://ai.autohome.com.cn/series/8542/params

Mercedes-Benz Group's official Beijing production network page lists the CLA long-wheelbase model in Beijing Benz's 2025/2026 production portfolio:
https://group.mercedes-benz.com/unternehmen/produktion/produktionsnetzwerk/produktionsnetzwerk-peking.html

Official Beijing Benz company page independently lists CLA among its locally produced models:
https://www.bbac.com.cn/CN/2/21/default.html

The catalog stores 22 kW electric motor peak output and 9.9 kW TKS estimate (22 × 0.45); electric power is 30 PS. Combined system output is not separately stated by the sources and remains unknown. Model year and listing date are kept distinct: model year 2026; sale/listing Nov 2026.

### Scope note
- 2025 CLA 200/220 results from Autohome refer to **Mercedes-Benz CLA (imported)**, not Beijing Benz; they are excluded from this China-production catalog.
- Added 2 unique records, 22 columns each.
- Canonical CSV and audit document only; no Pages deployment performed.


## Mercedes-Benz GLE L — 2027 China-built range insertion — 2026-12-28

Добавлены пять модификаций локально производимого Mercedes-Benz GLE L. Производство подтверждено официальным сообщением Beijing Benz: автомобиль сошёл с конвейера завода BBAC Shunyi 2026-08-31. Публичный запуск состоялся 2026-09-16; каталог фиксирует месяц выхода на рынок как Sep 2026, отдельно от модельного года 2027.

| Modification | MSRP CNY | Powertrain | Engine | ICE output |
|---|---:|---|---|---:|
| 2027 2.0T GLE 350 L 4MATIC Hoya Edition MHEV | 599,800 | MHEV | 2.0L / 1,999 cm³ | 190 kW / 258 PS |
| 2027 2.0T GLE 350 L 4MATIC Huiyin Edition MHEV | 633,800 | MHEV | 2.0L / 1,999 cm³ | 190 kW / 258 PS |
| 2027 3.0T GLE 450 L 4MATIC Liujin Edition MHEV | 716,800 | MHEV | 3.0L | 280 kW / 381 PS |
| 2027 3.0T GLE 450 L 4MATIC 140th Anniversary Edition MHEV | 726,800 | MHEV | 3.0L | 280 kW / 381 PS |
| 2027 3.0T GLE 450 L 4MATIC Xingbo Edition MHEV | 767,800 | MHEV | 3.0L | 280 kW / 381 PS |

### Sources and scope
- Beijing Benz official production announcement, BBAC Shunyi plant, 2026-08-31: https://www.bbac.com.cn/Mobile/EN/NewsEN/CNewsEN/3591.html
- Autohome launch report (2026-09-16), five variants and exact MSRP: https://www.autohome.com.cn/news/202609/1317208.html
- Autohome five-variant parameter comparison: https://car.autohome.com.cn/config/spec/75987.html
- Autohome exact 2027 GLE 350 L Hoya listing: https://www.autohome.com.cn/spec/78944
- Mercedes-Benz China official GLE L model page: https://www.mercedes-benz.com.cn/vehicles/suv/gle-l.html

The 350 L versions use the 1,999 cm³ M254 2.0T engine, 190 kW / 258 PS. The 450 L versions use the 3.0T inline-six, 280 kW / 381 PS. Available sources identify gasoline + 48V mild-hybrid architecture; the separate 48V starter-generator power rating is not established, so front/rear motor output, system power and P30 estimate remain unknown (—). The 3.0L engine displacement is recorded at the published rounded level; exact cm³ is not inferred. Equipment-only editions remain separate catalog records to preserve the full published five-trim range.

### Validation
- Added 5 records, each with 22 columns.
- All five (brand, model, modification) keys are unique; no existing GLE L records were present.
- Only canonical catalog CSV and this audit status document were updated. GitHub Pages deployment remains separate.

## Mercedes-Benz E-Class L — China-built model range — 2026-12-28

Добавлены 17 записей по длиннобазному E-Class L Beijing Benz за модельные годы 2022–2026. В каталог включены только силовые/приводные варианты, влияющие на идентификацию: E 260 L, E 260 L 4MATIC, E 300 L и PHEV E 350 e L. Кузовные исполнения Sedan/Sport Sedan и пакеты оснащения не размножались, если не меняют двигатель, мощность или привод.

### Проверенная линейка и параметры
- 2022: E 260 L / E 260 L 4MATIC — 1,991 cm³, 145 kW / 197 PS; E 300 L — 1,991 cm³, 190 kW / 258 PS. E 350 e L PHEV — 1,991 cm³, ICE 155 kW / 211 PS, front motor 90 kW / 122 PS, system 235 kW, WLTC electric range 101 km. P30 estimate = 90 × 0.45 = 40.5 kW.
- 2023: E 260 L / 4MATIC — 1,991 cm³, 145 kW / 197 PS; E 300 L — 1,991 cm³, 190 kW / 258 PS.
- 2024: new-generation E 260 L / 4MATIC — 1,999 cm³, 150 kW / 204 PS; E 300 L — 1,999 cm³, 190 kW / 258 PS. E 350 e L PHEV — system 230 kW, front motor 95 kW / 129 PS, WLTC electric range 106 km; P30 estimate = 42.75 kW.
- 2025: E 260 L / 4MATIC — 1,999 cm³, 150 kW / 204 PS; E 300 L — 1,999 cm³, 190 kW / 258 PS.
- 2026: E 260 L — 1,999 cm³, 150 kW / 204 PS; E 260 L 4MATIC — same engine output; E 300 L — 1,999 cm³, 190 kW / 258 PS.

### Sources
- Beijing Benz is explicitly identified as manufacturer on Autohome's E-Class L series comparison pages: https://car.autohome.com.cn/config/series/197.html
- Official Beijing Benz production portfolio includes E-Class: https://www.bbac.com.cn/EN/AboutEN/CorEn/default.html
- Mercedes-Benz Group production network lists E-Class long-wheelbase as a Beijing Benz production model in 2025/2026: https://group.mercedes-benz.com/unternehmen/produktion/produktionsnetzwerk/produktionsnetzwerk-peking.html
- 2022 E-Class L lineup, prices and engine outputs: https://www.autohome.com.cn/news/202209/1261729.html
- 2022 E 350 e L exact technical comparison: https://car.autohome.com.cn/config/spec/54368.html; official brochure: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2022brochure/09/Mercedes-Benz-E-Class-L-phev.pdf
- 2023 E-Class L lineup and prices: https://www.autohome.com.cn/news/202303/1281426.html; comparison: https://car.autohome.com.cn/config/series/197-18114.html
- 2024 new generation launch and prices: https://www.autohome.com.cn/news/202312/1291555.html; 4MATIC and E 300 L updates: https://www.autohome.com.cn/news/202403/1293912.html; comparison: https://car.autohome.com.cn/config/series/197-19244.html
- 2024 E 350 e L technical data, MSRP and 106 km WLTC range: https://car.autohome.com.cn/config/spec/68559.html
- 2025 model-year update and prices: https://www.autohome.com.cn/news/202409/1300544.html; comparison: https://car.autohome.com.cn/config/series/197-21439.html
- 2026 current range: Autohome comparison https://car.autohome.com.cn/config/series/197.html; exact E 260 L page https://car.autohome.com.cn/config/spec/79712.html; exact E 300 L page https://car.autohome.com.cn/config/spec/79677.html; current official Mercedes-Benz China E-Class L page https://www.mercedes-benz.com.cn/vehicles/sedan/e-class-l.html

### Data limitations
- For 48V MHEV E-Class variants, the sources identify the mild-hybrid architecture but do not provide a separately rated starter-generator power. Motor power and P30 remain unknown (—); no estimate is invented.
- PHEV 2022/2024 electric motor power and range are sourced from model-specific parameter data; combined system output is separately recorded.
- Model year and first listing month are kept distinct. No import-market E-Class records are included.

### Validation
- Added 17 unique E-Class L records, each with 22 columns.
- Canonical CSV and this audit status document updated; no separate catalog or spreadsheet created. GitHub Pages deployment remains separate.


## Mercedes-Benz AMG A 35 L — China-built range — 2026-12-28

Добавлены шесть подтверждённых конфигураций локально производимого **AMG A 35 L 4MATIC** за модельные годы 2022–2025. Производитель Beijing Benz указан на страницах Autohome; 2025 launch report прямо подтверждает, что удлинённая версия A 35 L производится Beijing Benz.

| Model year | Modification | MSRP (CNY) | Listing | Powertrain |
|---|---|---:|---|---|
| 2022 | AMG A 35 L 4MATIC | 395,100 | Dec 2021 | 2.0T gasoline |
| 2023 | AMG A 35 L 4MATIC | 399,800 | Nov 2022 | 2.0T gasoline |
| 2024 | AMG A 35 L 4MATIC | 409,400 | Oct 2023 | 2.0T + 48V MHEV |
| 2024 facelift | AMG A 35 L 4MATIC | 411,300 | Mar 2024 | 2.0T + 48V MHEV |
| 2025 | AMG A 35 L 4MATIC | 411,300 | Dec 2024 | 2.0T + 48V MHEV |
| 2025 facelift | AMG A 35 L 4MATIC | 416,600 | May 2025 | 2.0T + 48V MHEV |

### Technical data and source notes

- All six use the 1,991 cm³ M260 2.0T engine, rated at 225 kW / 306 PS.
- 2022 and 2023 versions are gasoline-only; 2024 and 2025 listings identify gasoline + 48V mild-hybrid architecture.
- The retrieved exact 2024 spec pages do not publish a separate 48V starter-generator power rating; motor output and TKS 30-minute power are left unknown.
- For the 2025 facelift, Autohome identifies the MHEV architecture and the May 2025 launch report specifies an additional 14 PS / 150 N·m from the 48V motor. The catalog records 14 PS as 10.3 kW and the TKS estimate as 10.3 × 0.45 = 4.64 kW. Combined system output is not separately stated.
- The 2022 Autohome special-edition page did not provide a reliable price/parameter table in the retrieved source, so that separate edition was not added. The standard 2022 version is included.

### Sources

- Autohome 2022 exact configuration: https://car.autohome.com.cn/config/spec/55139.html
- Autohome 2023 exact configuration: https://car.autohome.com.cn/config/spec/60672.html
- Autohome 2024 comparison (original and facelift): https://car.autohome.com.cn/config/spec/62451.html ; https://car.autohome.com.cn/config/spec/67351.html
- Autohome 2025 comparison (2025 and facelift, MSRP/listing dates): https://car.autohome.com.cn/config/spec/73108.html
- Autohome 2025 facelift launch report, including 14 PS / 150 N·m 48V assist and Beijing Benz production: https://www.autohome.com.cn/news/202505/1306195.html
- Mercedes-Benz China official 2023 AMG A 35 L brochure: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2023brochure/oct/Mercedes-AMG-A-35-L-4MATIC.pdf
- Mercedes-Benz Group Beijing production network (AMG A 35 L): https://group.mercedes-benz.com/unternehmen/produktion/produktionsnetzwerk/produktionsnetzwerk-peking.html

### Validation

- Added 6 unique records, each with exactly 22 columns.
- No duplicate (brand, model, modification) keys introduced.
- Catalog total: 2375 data rows (was 2369).
- Mercedes-Benz total: 135 records (was 129); A 35 L: 6 records.
- Only the canonical catalog CSV and `docs/CATALOG_AUDIT_STATUS.md` were updated. GitHub Pages deployment is separate.


## Mercedes-Benz CLA Electric — China-built BEV range — 2026-12-28

Добавлены девять подтверждённых конфигураций **Mercedes-Benz CLA Electric / 纯电CLA** производства Beijing Benz: три комплектации первого модельного года 2025 и шесть комплектаций обновлённого модельного года 2027 (выход на рынок — ноябрь 2026). Электрический CLA учтён отдельной моделью **CLA Electric**, не смешан с гибридным CLA L, уже присутствующим в каталоге.

### 2025 model year — launch range (listing Nov 2025)

| Modification | MSRP (CNY) | Rear motor | CLTC range | Autohome |
|---|---:|---:|---:|---|
| 300 L Long Range | 249,000 | 200 kW / 272 PS | 866 km | https://car.autohome.com.cn/config/spec/73788.html |
| 300 L Long Range Lead Smart | 285,600 | 200 kW / 272 PS | 866 km | https://car.autohome.com.cn/config/spec/72614.html |
| 300 L Long Range Champion Limited Edition | 299,900 | 200 kW / 272 PS | 866 km | https://car.autohome.com.cn/config/spec/75587.html |

All three are single-motor rear-wheel-drive BEVs with 89 kWh battery, 800 V architecture and two-speed transmission. Beijing Benz's official launch release confirms the three launch prices and trim names.

### 2027 model year — refreshed range (listing Nov 2026)

| Modification | MSRP (CNY) | Rear motor | CLTC range | Autohome |
|---|---:|---:|---:|---|
| 260 L Huiyin Edition | 229,000 | 165 kW / 224 PS | 600 km | https://car.autohome.com.cn/config/spec/79798.html |
| 300 L Huiyin Edition | 249,000 | 200 kW / 272 PS | 866 km | https://car.autohome.com.cn/config/spec/79799.html |
| 300 L Huiyin Launch Edition | 249,000 | 200 kW / 272 PS | 866 km | https://car.autohome.com.cn/config/spec/79800.html |
| 300 L Liujin Edition | 285,600 | 200 kW / 272 PS | 866 km | https://car.autohome.com.cn/config/spec/79801.html |
| 300 L Liujin Launch Edition | 285,600 | 200 kW / 272 PS | 866 km | https://car.autohome.com.cn/config/spec/79802.html |
| 300 L Champion Limited Edition | 299,900 | 200 kW / 272 PS | 866 km | https://car.autohome.com.cn/config/spec/79803.html |

The 2027 260 L uses a 60 kWh battery; 300 L versions use 89 kWh. All six are single rear-motor BEVs. The 2027 Autohome comparison lists all six trims, November 2026 listing date and prices; exact power outputs are 165 kW / 224 PS for 260 L and 200 kW / 272 PS for 300 L.

### TKS catalog power fields

- 300 L: rear motor 200 kW; TKS 30-minute estimate = 200 × 0.45 = **90 kW**.
- 260 L: rear motor 165 kW; TKS 30-minute estimate = 165 × 0.45 = **74.25 kW**.
- No ICE output or displacement applies. Front motor is not present; all versions use one rear motor.
- sale_date_label stores the market listing month (Nov 2025 / Nov 2026), not the model year.

### Production and technical sources

- Beijing Benz official factory roll-off announcement, 2025-09-11: https://www.bbac.com.cn/Mobile/CN/4/41/3474.html
- Beijing Benz official launch and three 2025 prices, 2025-11-07: https://www.bbac.com.cn/Mobile/CN/4/41/3512.html
- Autohome 2025 three-trim comparison: https://car.autohome.com.cn/config/spec/73788.html
- Autohome 2025 Lead Smart: https://car.autohome.com.cn/config/spec/72614.html
- Autohome 2025 Champion Limited: https://car.autohome.com.cn/config/spec/75587.html
- Autohome 2027 six-trim comparison and technical data: https://car.autohome.com.cn/config/spec/79798.html
- Autohome 2027 exact trim pages: https://car.autohome.com.cn/config/spec/79799.html ; https://car.autohome.com.cn/config/spec/79800.html ; https://car.autohome.com.cn/config/spec/79801.html ; https://car.autohome.com.cn/config/spec/79802.html ; https://car.autohome.com.cn/config/spec/79803.html
- Mercedes-Benz China official current CLA Electric page: https://www.mercedes-benz.com.cn/vehicles/eq/cla-l.html

### Validation

- Added 9 records, each with exactly 22 columns.
- All (brand, model, modification) keys are unique; no duplicate keys introduced.
- Catalog total: 2384 data rows (was 2375).
- Mercedes-Benz total: 144 records (was 135).
- CLA Electric: 9 records; CLA L hybrid records remain separate.
- Only canonical catalog CSV and docs/CATALOG_AUDIT_STATUS.md updated. GitHub Pages deployment is separate.


## Mercedes-Benz EQA — 2022–2024 catalog insertion — 2026-12-28

Добавлены 5 конфигураций локально производимого Beijing Benz EQA за модельные годы 2022–2024:

| Model year | Modification | MSRP (CNY) | Listing |
|---|---|---:|---|
| 2022 | EQA 300 4MATIC Launch Special Edition | 365,800 | Nov 2021 |
| 2022 | EQA 260 | 321,800 | Apr 2022 |
| 2023 | EQA 260 | 322,000 | Mar 2023 |
| 2023 | EQA 260 Facelift | 322,000 | Sep 2023 |
| 2024 | EQA 260 | 322,000 | Aug 2024 |

### Technical data

- All five are BEV, front-wheel drive or dual-motor AWD, with no ICE displacement.
- EQA 260: front motor 140 kW / 190 PS, CLTC range 619 km, 73.5 kWh battery; TKS estimated electric power: 140 × 0.45 = 63 kW.
- EQA 300 4MATIC Launch Special Edition: front motor 150 kW and rear motor 70 kW; the official 2021 brochure states system maximum output 168 kW and CLTC range 537 km. TKS estimated electric power uses the documented system output: 168 × 0.45 = 75.6 kW.
- Source discrepancy recorded: Autohome's 2022 comparison page reports 220 kW as the sum of the two motor maxima, while the contemporaneous official Mercedes-Benz brochure specifies 168 kW system maximum output. The catalog uses the official system output for `system_power_kw` and the TKS estimate; individual front/rear motor maxima remain separately recorded.

### Production and source evidence

- Autohome classifies the EQA under **Beijing Benz**: https://car.autohome.com.cn/diandongche/series-6149-1-3-0-0-0-0-1.html
- 2022 launch and prices: https://www.autohome.com.cn/news/202204/1244607.html
- 2022 exact configuration comparison: https://car.autohome.com.cn/config/spec/50822.html and https://car.autohome.com.cn/config/spec/54245.html
- 2023 launch and trim pricing: https://www.autohome.com.cn/news/202303/1281427.html
- 2023 exact configuration comparison: https://car.autohome.com.cn/config/spec/62112.html
- 2023 facelift listing: https://www.autohome.com.cn/spec/64893/
- 2024 model listing: https://www.autohome.com.cn/spec/65913/
- Official Mercedes-Benz China 2023 brochure, updated Dec 2023, EQA 260 technical data and MSRP: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2023brochure/dec/EQA.pdf#page=19
- Official Mercedes-Benz China 2024 brochure, updated Aug 2024, confirms EQA 260 140 kW, 619 km CLTC and 322,000 CNY MSRP: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2024brochure/aug/Mercedes-Benz-EQA-SUV.pdf#page=15

### Validation target

- Added 5 rows, each with exactly 22 fields.
- No duplicate `(brand, model, modification)` keys.
- EQA family now represented for 2022–2024. No 2025 EQA listing was found in the Autohome model-family history; do not infer a 2025 model-year entry.
- Canonical CSV and this audit document only; GitHub Pages deployment remains separate.


## Mercedes-Benz EQB — 2022–2024 China-built BEV range — 2026-12-28

Добавлены 9 конфигураций **Mercedes-Benz EQB** производства Beijing Benz за модельные годы 2022–2024. По актуальной истории модельного ряда Autohome на странице EQB показаны девять вариантов в этих трёх модельных годах; более поздних китайских EQB-конфигураций в текущем списке нет.

### Добавленные конфигурации

| Model year | Modification | MSRP (CNY) | Listing | Autohome source |
|---|---|---:|---|---|
| 2022 | EQB 350 4MATIC Launch Special Edition | 437,800 | Nov 2021 | [EQB model range](https://car.autohome.com.cn/diandongche/series-6150-2-3-0-0-0-0-1.html) |
| 2022 | EQB 350 4MATIC | 423,700 | Apr 2022 | [EQB model range](https://car.autohome.com.cn/diandongche/series-6150-2-3-0-0-0-0-1.html) |
| 2022 | EQB 260 | 351,800 | Apr 2022 | [Exact spec 54246](https://car.autohome.com.cn/config/spec/54246.html) |
| 2023 | EQB 260 | 352,000 | Mar 2023 | [Exact spec 62113](https://car.autohome.com.cn/config/spec/62113.html) |
| 2023 | EQB 350 4MATIC | 428,000 | Mar 2023 | [Exact spec 62114](https://car.autohome.com.cn/config/spec/62114.html) |
| 2023 | EQB 260 Facelift | 352,000 | Sep 2023 | [Exact spec 64904](https://car.autohome.com.cn/config/spec/64904.html) |
| 2023 | EQB 350 4MATIC Facelift | 428,000 | Sep 2023 | [Exact spec 64905](https://car.autohome.com.cn/config/spec/64905.html) |
| 2024 | EQB 260 | 352,000 | Feb 2024 | [Exact spec 65924](https://car.autohome.com.cn/config/spec/65924.html) |
| 2024 | EQB 350 4MATIC | 428,000 | Feb 2024 | [Exact spec 65912](https://car.autohome.com.cn/config/spec/65912.html) |

### Technical data

- All nine configurations are BEV, Pure electric, with 73.5 kWh battery; no ICE displacement or ICE output applies.
- EQB 260: single front motor, 140 kW / 190 PS; CLTC range 600 km; TKS estimate = 140 × 0.45 = **63 kW**.
- EQB 350 4MATIC: dual motor, front 150 kW + rear 70 kW; aggregate/system peak output is 215 kW / 292 PS (do not add the two individual maxima again); CLTC range 512 km; TKS estimate = 215 × 0.45 = **96.75 kW**.
- The launch special edition and standard 2022 EQB 350 share the 215 kW system output and 512 km CLTC range.
- No LiDAR configuration was specified in the consulted model specification sources; field remains —.

### Production and source evidence

- Autohome identifies the model series as **Beijing Benz** and lists all nine configurations for 2022, 2023 and 2024: https://car.autohome.com.cn/diandongche/series-6150-2-3-0-0-0-0-1.html
- Autohome April 2022 launch report confirms Beijing Benz 2022 EQB 260 and EQB 350 4MATIC, prices 351,800 / 423,700 CNY: https://www.autohome.com.cn/news/202204/1244607.html
- Autohome March 2023 launch report confirms revised prices and motor outputs: https://www.autohome.com.cn/news/202303/1281427.html
- Autohome September 2023 facelift report confirms two updated trims and unchanged prices: https://chejiahao.autohome.com.cn/info/13171508
- Autohome exact spec pages: 2022 EQB 260 https://car.autohome.com.cn/config/spec/54246.html ; 2023 range https://car.autohome.com.cn/config/spec/62113.html ; 2023 facelift https://car.autohome.com.cn/config/spec/64904.html ; 2024 range https://car.autohome.com.cn/config/spec/65912.html
- Official Mercedes-Benz China 2021 EQB brochure, including 350 4MATIC launch edition price and technical data: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2021%E8%BD%A6%E4%B9%A6/eqb-suv-211201.pdf#page=15
- Official Mercedes-Benz China 2023 EQB brochure, confirming battery, output, CLTC range and prices: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2023brochure/dec/EQB.pdf#page=21
- Autohome October 2021 report states EQB production had started at Beijing Benz: https://www.autohome.com.cn/news/202110/1219972.html

### Source limitation

For the two 2022 EQB 350 trims, the current Autohome model-family list and official Mercedes-Benz brochures/launch material confirm trim identity, MSRP and technical family values, but an independently accessible standalone Autohome spec URL was not recovered in this pass. This is recorded rather than inventing a configuration-page URL.

### Validation

- Added 9 records, each with exactly 22 columns.
- No duplicate `(brand, model, modification)` keys.
- EQB now represented for model years 2022–2024.
- Canonical CSV and `docs/CATALOG_AUDIT_STATUS.md` only; GitHub Pages deployment remains separate.

 
## Mercedes-Benz EQE — China-built electric sedan — 2026-12-28

Добавлены девять модификаций локально производимого **Mercedes-Benz EQE (седан)**. Модель EQE SUV в эту группу не включалась.

### Добавленные модификации

| Model year | Modification | MSRP (CNY) | Listing / launch |
|---|---|---:|---|
| 2022 | 350 Pioneer Edition | 528,000 | Aug 2022 |
| 2022 | 350 Luxury Edition | 546,000 | Aug 2022 |
| 2022 | 350 First Edition Special | 585,000 | Aug 2022 |
| 2025 | 500 4MATIC Pioneer Edition | 478,000 | Nov 2024 |
| 2025 | 500 4MATIC Luxury Edition | 496,000 | Nov 2024 |
| 2025 | 500 4MATIC Flagship Edition | 627,000 | Nov 2024 |
| 2026 | 500 4MATIC Pioneer Edition | 478,000 | Nov 2025 |
| 2026 | 500 4MATIC Luxury Edition | 496,000 | Nov 2025 |
| 2026 | 500 4MATIC Flagship Edition | 627,000 | Nov 2025 |

### Технические параметры

- Все версии — BEV, Pure electric; двигатель внутреннего сгорания и его объём неприменимы.
- 2022 EQE 350: один задний электромотор, 215 kW / 292 PS; CLTC range — 752 km у Pioneer Edition и 717 km у двух других версий. TKS power estimate: 215 × 0.45 = **96.75 kW**.
- EQE 500 4MATIC 2025/2026: два электромотора, передний 135 kW и задний 215 kW; подтверждённая пиковая системная мощность — 300 kW / 408 PS; CLTC range — 681 km. TKS power estimate: 300 × 0.45 = **135 kW**. Мощности переднего и заднего моторов повторно не суммировались.
- LiDAR в использованных источниках не подтверждён; поле оставлено «—».

### Производство и источники

- Официальное подтверждение Beijing Benz: EQE сошёл с конвейера завода Shunyi 13.06.2022 и стал четырёхмиллионным произведённым автомобилем BBAC: https://www.bbac.com.cn/EN/NewsEN/CNewsEN/3095.html
- Autohome, запуск EQE в Китае 24.08.2022: три версии и первоначальные цены 528,000 / 546,000 / 585,000 CNY: https://www.autohome.com.cn/news/202208/1259581.html
- Autohome exact specs: 2022 350 Pioneer https://car.autohome.com.cn/config/spec/57665.html ; 350 Luxury https://car.autohome.com.cn/config/spec/55661.html ; 350 First Edition Special https://car.autohome.com.cn/config/spec/58459.html
- Официальная брошюра Mercedes-Benz China 2023 подтверждает характеристики 215 kW, 96.1 kWh и CLTC 752/717 km, а также цены после последующего снижения: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2023brochure/aug/EQE.pdf#page=25
- Новая версия EQE 500 4MATIC представлена в ноябре 2024; Autohome сообщает о трёх версиях и ценах 478,000 / 496,000 / 627,000 CNY: https://www.ithome.com/0/810/711.htm
- Autohome exact specs 2025: Pioneer https://car.autohome.com.cn/config/spec/70754.html ; Luxury https://car.autohome.com.cn/config/spec/69750.html ; Flagship https://car.autohome.com.cn/config/spec/70753.html
- Mercedes-Benz China official comparison for all three EQE 500 4MATIC trims confirms 300 kW, 858 Nm, 681 km CLTC and 96.1 kWh: https://www.mercedes-benz.com.cn/car-comparison/engine?body=NEV&code=29512210-CBH
- Autohome 2026 model-year launch (26.11.2025), three trims, unchanged prices and 300 kW dual-motor AWD: https://www.autohome.com.cn/news/202511/1310782.html
- Autohome exact specs 2026: Pioneer https://car.autohome.com.cn/config/spec/75856.html ; Luxury https://car.autohome.com.cn/config/spec/75857.html ; Flagship https://car.autohome.com.cn/config/spec/75858.html

### Price and source note

The 2022 catalog prices are the original launch MSRPs from August 2022. Mercedes-Benz later reduced the recommended prices; the August 2023 official brochure records the reduced prices 478,000 / 496,000 / 534,300 CNY. The original launch prices are retained to represent the first listing of the 2022 model-year versions. The 2025 and 2026 EQE 500 prices are the launch MSRPs for their respective model years.

### Validation

- Added 9 records, each with exactly 22 columns.
- The 2022 single-motor EQE 350 and 2025/2026 dual-motor EQE 500 4MATIC are kept as distinct technical variants.
- No EQE SUV records were mixed into the EQE sedan model.
- Canonical catalog CSV and this audit document only; no alternate catalog or spreadsheet created. GitHub Pages deployment remains separate.

 
## Mercedes-Benz EQC — China-built electric SUV — 2026-12-29

Добавлены шесть модификаций **Mercedes-Benz EQC** китайского производства Beijing Benz за модельный год 2022. Более ранние модельные годы 2020–2021 не включались в каталог согласно принятому ограничению: не добавлять модельные годы ранее 2022.

### Добавленные версии

| Model year | Modification | MSRP (CNY) | Listing |
|---|---|---:|---|
| 2022 | EQC 350 4MATIC | 499,800 | Feb 2022 |
| 2022 | EQC 350 4MATIC Special Edition | 509,800 | Feb 2022 |
| 2022 | EQC 400 4MATIC | 579,800 | Feb 2022 |
| 2022 | EQC 350 4MATIC Facelift | 491,900 | May 2022 |
| 2022 | EQC 350 4MATIC Special Edition Facelift | 501,900 | May 2022 |
| 2022 | EQC 400 4MATIC Facelift | 571,900 | May 2022 |

### Технические параметры

- Все версии — BEV, Pure electric, SUV, полный привод.
- EQC 350 4MATIC: системная мощность 210 kW / 286 PS, CLTC range 440 km; TKS 30-minute estimate = 210 × 0.45 = **94.5 kW**.
- EQC 400 4MATIC: системная мощность 300 kW / 408 PS, CLTC range 443 km; TKS 30-minute estimate = 300 × 0.45 = **135 kW**.
- Источники сравнения указывают системную мощность, но в проверенном сравнении не дают надёжно раздельные максимальные мощности переднего и заднего электромоторов. Поэтому мощности переднего и заднего моторов оставлены пустыми; системная мощность не распределялась предположительно.
- LiDAR не подтверждён использованными спецификациями; поле оставлено «—».

### Производство и источники

- Autohome относит EQC к производителю Beijing Benz: https://car.autohome.com.cn/diandongche/series-5232.html
- Daimler Annual Report 2019 прямо сообщает, что EQC производится для китайского рынка совместным предприятием Beijing Benz Automotive Co. Ltd.: https://irpages2.eqs.com/download/companies/daimlerchrysler/Annual%20Reports/DE0007100000-JA-2019-EQ-E-03.pdf#page=166
- Autohome, сравнение всех шести версий 2022 года: https://car.autohome.com.cn/config/series/5232-17202.html
- Autohome, запуск 2021 model-year EQC: https://www.autohome.com.cn/news/202104/1145373.html
- Autohome, обновлённые версии EQC 2022 года, цены и три комплектации: https://www.autohome.com.cn/news/202205/1247840.html
- Autohome exact spec for 2022 facelift EQC 350 4MATIC Special Edition: https://car.autohome.com.cn/config/spec/57318.html
- Mercedes-Benz EQC China brochure / technical comparison confirms battery capacity, CLTC range, system output and launch MSRPs: https://autocatalogarchive.com/wp-content/uploads/2022/04/Mercedes-EQC-2022-CN.pdf#page=20

### Price and naming note

The February 2022 prices are the original 2022 model-year MSRPs. The May 2022 facelift versions have reduced MSRPs. Both listing waves are retained as distinct dated catalog modifications, as Autohome lists both sets under model year 2022.

### Validation

- Added 6 unique EQC records, each with exactly 22 columns.
- No records for model years 2020–2021 were added.
- EQC is kept separate from EQA, EQB, EQE and EQE SUV.
- Canonical catalog CSV and this audit document only; no alternate catalog or spreadsheet created. GitHub Pages deployment remains separate.


## Mercedes-Benz EQS — исключён из каталога китайского производства — 2026-12-29

Проверена возможность добавления **Mercedes-Benz EQS sedan (лифтбек V297)** в каталог китайских автомобилей. Записей EQS в каноническом CSV на момент проверки нет. Новые строки не добавлены: подтверждений производства EQS sedan в Китае не найдено; напротив, первоисточники указывают на производство в Германии.

### Вывод по производству

- Mercedes-Benz официально сообщил о начале серийного производства EQS в мае 2021 года на Factory 56 завода Sindelfingen, Германия: https://media.mbusa.com/news/first-electric-sedan-from-mercedes-benz-high-tech-production-facility-start-of-production-of-the-eqs-at-factory-56
- Mercedes-Benz Group в описании китайского производства BBAC перечисляет EQC, EQA, EQB и EQE, но не EQS; EQS SUV отдельно указан для завода Tuscaloosa, США: https://media.mercedes-benz.com/en/article/0e677091-71e1-46e0-8b50-5f3d53c649ec
- В китайских отзывах EQS прямо обозначен как импортируемый автомобиль: https://cnevpost.com/2023/07/19/mercedes-recalls-32786-imported-s-class-eqs-in-china/ и https://cnevpost.com/2023/08/04/mercedes-recalls-thousands-of-eqs-cars-in-china/
- Текущая страница производственной площадки Mercedes-Benz в Пекине перечисляет модели BBAC на 2025–2026 годы, включая EQE и EQE SUV, но не EQS: https://group.mercedes-benz.com/unternehmen/produktion/produktionsnetzwerk/produktionsnetzwerk-peking.html

### Решение и границы проверки

- **EQS sedan** не добавлять: производство в Китае не подтверждено, имеющиеся данные указывают на импорт из Германии.
- **EQS SUV** — отдельная модель, не смешивать с EQS sedan; источник Mercedes-Benz относит её производство к Tuscaloosa, США. Для китайского каталога также не подходит.
- Каталог CSV не изменялся. Это зафиксированная проверка исключения, чтобы не повторять исследование EQS при следующем проходе.


## Mercedes-Benz EQE SUV — China-built versions — 2026-12-29

Добавлены **13 модификаций Mercedes-Benz EQE SUV** китайского производства Beijing Benz Automotive Co. Ltd. (BBAC), завод Shunyi. Производство подтверждено официальным сообщением BBAC от 07.04.2023: локально произведённый EQE SUV сошёл с конвейера Shunyi 06.04.2023. EQE SUV учитывается отдельно от седана EQE и EQS SUV.

### Добавленные версии

| Model year | Modification | MSRP (CNY) | First listing |
|---|---|---:|---|
| 2023 | 350 4MATIC Pioneer Edition | 486,000 | May 2023 |
| 2023 | 350 4MATIC Luxury Edition | 510,000 | May 2023 |
| 2023 | 500 4MATIC Special Edition | 564,600 | May 2023 |
| 2023 | 500 4MATIC | 630,600 | May 2023 |
| 2024 | 350 4MATIC Pioneer Edition | 486,000 | Dec 2023 |
| 2024 | 350 4MATIC Luxury Edition | 510,000 | Dec 2023 |
| 2024 | 500 4MATIC | 630,600 | Dec 2023 |
| 2024 | 500 4MATIC Pioneer Edition (Updated) | 486,000 | Apr 2024 |
| 2024 | 500 4MATIC Luxury Edition (Updated) | 510,000 | Apr 2024 |
| 2024 | 500 4MATIC Flagship Edition (Updated) | 630,600 | Apr 2024 |
| 2026 | 500 4MATIC Pioneer Edition | 486,000 | Nov 2025 |
| 2026 | 500 4MATIC Luxury Edition | 510,000 | Nov 2025 |
| 2026 | 500 4MATIC Flagship Edition | 630,600 | Nov 2025 |

### Технические параметры

- Все добавленные версии — BEV, Pure electric, SUV, полный привод.
- Версии 350 4MATIC: системная мощность 215 kW / 292 PS; CLTC 613 km (Pioneer) или 595 km (Luxury); оценка TKS 30-minute power = 215 × 0.45 = **96.75 kW**.
- Версии 500 4MATIC: системная мощность 300 kW / 408 PS; CLTC 609 km; оценка TKS 30-minute power = 300 × 0.45 = **135 kW**.
- Сравнительные спецификации Autohome показывают максимальную мощность переднего электромотора 135 kW и заднего 215 kW. Для 350 системная мощность остаётся ограниченной 215 kW; значения отдельных моторов не суммировались повторно.
- LiDAR не подтверждён использованными источниками; поле оставлено «—».

### Производство и источники

- Официальное подтверждение BBAC: EQE SUV локального производства сошёл с конвейера Shunyi 06.04.2023: https://www.bbac.com.cn/Mobile/EN/NewsEN/CNewsEN/3103.html
- Официальный обзор инвесторам Mercedes-Benz Group подтверждает, что локальное производство EQE SUV началось в 2023 году: https://group.mercedes-benz.com/dokumente/investoren/praesentationen/mercedes-benz-ir-equityroadshowpresentation-q2-2024.pdf#page=100
- Autohome, запуск 27.05.2023, четыре версии и стартовые цены: https://www.autohome.com.cn/news/202305/1284938.html
- Autohome exact specs 2023: 350 4MATIC Luxury https://car.autohome.com.cn/config/spec/63269.html ; 500 4MATIC Special Edition https://car.autohome.com.cn/config/spec/63268.html ; 350 Pioneer и 500 4MATIC — страницы серии/конфигурации Autohome, идентификаторы 63267 и 63270 соответственно.
- Autohome comparison for 2024 versions, including December 2023 trims and April 2024 refresh: https://car.autohome.com.cn/config/spec/66203.html ; exact April 2024 specs: https://car.autohome.com.cn/config/spec/68008.html , https://car.autohome.com.cn/config/spec/68009.html , https://car.autohome.com.cn/config/spec/68010.html
- Mercedes-Benz China official 2024 brochure confirms 350/500 system output, battery capacity, CLTC range and MSRP: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2024brochure/jan/EQE-SUV.pdf#page=33
- Mercedes-Benz China brochure for the updated 500 trims confirms 300 kW, 609 km CLTC and prices 486,000 / 510,000 / 630,600 CNY: https://autocatalogarchive.com/wp-content/uploads/2024/11/Mercedes-EQE-SUV-2024-CN.pdf#page=34
- 2026 model year launch date 24.11.2025, manufacturer BBAC, three trims and same technical parameters/prices: https://price.pcauto.com.cn/m138090/config.html ; Autohome exact spec pages: https://car.autohome.com.cn/config/spec/75755.html , https://car.autohome.com.cn/config/spec/75756.html , https://car.autohome.com.cn/config/spec/75757.html
- Front/rear motor ratings 135/215 kW cross-checked against the Autohome comparison data and Dongchedi specification: https://www.dongchedi.com/auto/params-carIds-100818

### Scope and exclusions

- The 2024 April refresh is recorded separately from the December 2023 model-year lineup because the 350 trims were replaced by three 500 4MATIC versions with updated equipment and model naming.
- 2026 model year versions were included; the listing date is November 2025, not a fabricated 2026 sale date.
- No separate 2025 model-year trim listing was identified in the checked sources; no 2025 rows were inferred.
- AMG EQE 53 4MATIC+ is not included: the reviewed BBAC production sources establish local production of standard EQE SUV but do not establish local production of the AMG derivative. It must not be assumed to be locally made based only on model family.
- EQE SUV is not mixed with EQE sedan, EQS SUV or imported AMG variants.

### Validation

- Added 13 unique records, each with exactly 22 columns.
- Canonical catalog after update: 2,426 data rows; EQE SUV — 13 records (2023: 4, 2024: 6, 2026: 3).
- All rows have exactly 22 columns; no duplicate (brand, model, modification) keys detected.
- Only the canonical catalog CSV and this audit document were changed. GitHub Pages deployment remains separate.


## Mercedes-Benz EQS SUV — исключён из каталога китайского производства — 2026-12-29

Проверена отдельная модель **Mercedes-Benz EQS SUV**. В каноническом CSV записей EQS SUV нет. Новые строки не добавлены: серийное производство модели подтверждено в США (Tuscaloosa, Alabama), а не в Китае.

### Подтверждение производственной площадки

- Mercedes-Benz USA сообщил 25.08.2022 о начале производства EQS SUV в Tuscaloosa и прямо указал, что модель будет производиться исключительно в США: https://media.mbusa.com/news/start-of-production-for-the-new-eqs-suv-at-mercedes-benz-in-alabama
- Актуальная страница Mercedes-Benz Group о заводе Tuscaloosa подтверждает, что EQS SUV и EQE SUV производятся там: https://group.mercedes-benz.com/careers/about-us/locations/location-detail-page-5244.html
- Mercedes-Benz Group отдельно описывает китайский производственный портфель BBAC и относит EQS SUV к Tuscaloosa, а не к Beijing Benz: https://media.mercedes-benz.com/en/article/0e677091-71e1-46e0-8b50-5f3d53c649ec
- Текущая страница BBAC перечисляет модели, выпускаемые на предприятии в Китае; EQS SUV среди них отсутствует: https://www.bbac.com.cn/Mobile/EN/AboutEN/CorEn/default.html

### Решение каталога

- **EQS SUV не добавлять** в китайский каталог: подтверждённая производственная площадка — США.
- Не смешивать EQS SUV с EQE SUV: у них разные подтверждённые производственные маршруты.
- Это решение относится к китайскому каталогу и не означает, что модель не продаётся на китайском рынке как импортный автомобиль.
- Канонический CSV не изменён; обновлён только этот аудит.


## Mercedes-Maybach EQS SUV — исключён из китайского каталога — 2026-12-29

Проверена отдельная модель **Mercedes-Maybach EQS 680 SUV**. Записей модели в каноническом CSV нет. Добавление отклонено: серийная сборка выполняется на предприятии Mercedes-Benz U.S. International (MBUSI) в Tuscaloosa, Alabama, США; производство Maybach-версии на Beijing Benz не подтверждено.

### Подтверждение

- Официальная страница MBUSI сообщает, что EQS SUV Maybach добавлен к производству завода в Alabama в 2023 году: https://mbusi.com/about/
- Mercedes-Benz Group в актуальном описании завода Tuscaloosa прямо перечисляет Mercedes-Maybach EQS SUV среди моделей, собираемых на площадке: https://group.mercedes-benz.com/company/production/5-mil-vehicles-tuscaloosa.html
- Официальная премьера Mercedes-Maybach EQS SUV содержит примечание, что мощность EQS 680 SUV **в Китае** составляет 470 кВт. Это характеристика китайской версии/рынка, а не доказательство китайского производства: https://media.mercedes-benz.com/en/article/77b84178-fd43-4bee-bef5-7d8dc99a9505
- BAIC/Beijing Benz перечисляет локально выпускаемые модели совместного предприятия; Maybach EQS SUV в этом перечне отсутствует: https://www.baicmotor.com/en/carload/bjhyundai.html

### Решение каталога

- **Mercedes-Maybach EQS 680 SUV не добавлять** в каталог автомобилей китайского производства.
- Не путать китайскую спецификацию (470 кВт) и рынок продаж с местом окончательной сборки.
- Производство Maybach EQS SUV подтверждено в США с 2023 года; китайское производство не подтверждено.
- Канонический CSV не изменён; обновлён только этот аудит.


## Mercedes-Benz V-Class — Fujian Benz production confirmed; exact trim verification pending — 2026-12-29

### Производство
- Официальная страница Mercedes-Benz Group подтверждает, что Fujian Benz Automotive Co., Ltd. в Фучжоу производит Vito и V-Class для китайского рынка: https://group.mercedes-benz.com/careers/about-us/locations/location-detail-page-5186.html
- BAIC Motor описывает Fujian Benz как локальный центр производства фургонов Mercedes-Benz и перечисляет Viano, Vito, Sprinter, V-Class и New Vito: https://www.baicmotor.com/en/carload/fjbenz.html
- V-Class — пассажирский MPV; модель входит в область каталога пассажирских автомобилей. Коммерческий Vito не включать автоматически: пассажирские версии Vito проверять отдельно.

### Найденные модельные годы и комплектации
- 2022: Autohome сообщает о четырёх версиях — V 260 Pilot, V 260 Premium, V 260 L Long Wheelbase Premium и V 260 L Long Wheelbase Luxury. Публикация от 16.12.2022: https://www.autohome.com.cn/news/202212/1272975.html
- 2024: четыре версии V 300 — Pilot, Premium, V 300 L Long Wheelbase Premium и V 300 L Long Wheelbase Luxury; запуск 24.08.2024: https://www.autohome.com.cn/news/202408/1299757.html
- 2025: Autohome показывает линейку V 300 из четырёх версий. Найденные индивидуальные страницы: https://car.autohome.com.cn/config/spec/73485.html, https://car.autohome.com.cn/config/spec/73486.html, https://car.autohome.com.cn/config/spec/73487.html, https://car.autohome.com.cn/config/spec/73488.html
- Для 2022 и 2024 найдены сравнительные страницы/индивидуальные страницы: https://car.autohome.com.cn/config/series/3823-18676.html, https://car.autohome.com.cn/config/series/3823.html, https://car.autohome.com.cn/config/spec/67806.html, https://car.autohome.com.cn/config/spec/67807.html, https://car.autohome.com.cn/config/spec/69449.html
- В опубликованных Autohome таблицах 2022 указан 2.0T бензиновый двигатель 155 kW; 2024/2025 — 2.0T бензин + 48V mild hybrid, 170 kW. Эти значения пока не переносить в CSV без выполнения критерия индивидуальной проверки.

### Ограничение проверки и решение
- Прямое открытие индивидуальных страниц Autohome 2024/2025 в проверке 29.12.2026 показывает «无符合条件车型» / пустую таблицу конфигураций, несмотря на то что поисковый индекс и страницы сравнения содержат строки комплектаций.
- По текущему стандарту аудита поисковая выдержка и общая страница серии не заменяют проверку заполненной таблицы точной индивидуальной комплектации.
- Поэтому **строки V-Class пока не добавлены**. Требуется получить доступ к заполненной точной конфигурационной таблице по каждой комплектации (или эквивалентный прямой источник с полным техническим набором, позволяющий однозначно связать данные с конкретной версией).
- Отдельный модельный год 2023 не подтверждён как самостоятельная линейка; не создавать его копированием 2022.
- 2026 модельный год не подтверждён источниками этой проверки.
- Канонический CSV не изменён; обновлён только этот аудит.


## Mercedes-Benz Vito (威霆) — 2023 and 2024 passenger MPV added — 2026-12-29

### Подтверждение китайского производства и пассажирского назначения
- BAIC Motor в официальном промежуточном отчёте за 2025 год прямо указывает, что Fujian Benz производит и продаёт Mercedes-Benz V-Class и **New Vito** как MPV для пассажирского рынка: https://www.baicmotor.com/Uploads/file/20250923/20250923144723_32801.pdf#page=9
- Autohome относит 威霆 к производителю Fujian Benz и классифицирует модель как средне-крупный MPV: https://car.autohome.com.cn/price/series-2084.html
- Не смешивать с 龙程众骄VITO и другими переоборудованными/переименованными VITO-моделями сторонних изготовителей: в каталог добавлена только заводская Fujian Benz 威霆.

### Добавленные комплектации — 2023
Добавлены шесть пассажирских версий 2023 модельного года:
- 2.0T Elite 7-seat — 293,800 CNY
- 2.0T Elite 8-seat — 293,800 CNY
- 2.0T Elite 9-seat — 302,800 CNY
- 2.0T Business 7-seat — 354,800 CNY
- 2.0T Business 8-seat — 354,800 CNY
- 2.0T Business 9-seat — 354,800 CNY

### Добавленные комплектации — 2024
Добавлены шесть пассажирских версий 2024 модельного года:
- 2.0T Elite 7-seat — 336,800 CNY
- 2.0T Elite 8-seat — 336,800 CNY
- 2.0T Elite 9-seat — 345,800 CNY
- 2.0T Business 7-seat — 386,800 CNY
- 2.0T Business 8-seat — 386,800 CNY
- 2.0T Business 9-seat — 386,800 CNY

Autohome configuration comparison pages expose the six-version trim matrix, Fujian Benz manufacturer, 2024.08 listing, gasoline + 48V mild-hybrid system, 170 kW / 231 PS, 370 Nm, 1,999 mL engine and 7/8/9-seat body variants:
- Elite 7-seat: https://www.autohome.com.cn/spec/67808/
- Elite 8-seat: https://www.autohome.com.cn/spec/67809/
- Elite 9-seat: https://www.autohome.com.cn/spec/67810/
- Business 7-seat: https://www.autohome.com.cn/spec/67811/
- Business 8-seat: https://www.autohome.com.cn/spec/67812/
- Business 9-seat: https://www.autohome.com.cn/spec/67813/
- Full six-trim configuration comparison: https://car.autohome.com.cn/config/spec/67810.html
- Independent comparison also confirms all six variants, 2024-08-24 launch date, prices and technical data: https://price.pcauto.com.cn/m130042/config.html

### Технические данные
- 2023: M274 gasoline turbo, 1,991 cm³, 155 kW / 211 PS; rear-wheel drive, 9G-TRONIC. The 2023 brochure provides the trim/price/technical matrix: https://autocatalogarchive.com/wp-content/uploads/2023/06/Mercedes-Vito-2023-CN.pdf#page=18
- 2024: 2.0T gasoline + 48V mild hybrid, 1,999 cm³, 170 kW / 231 PS, 370 Nm, 9-speed automatic. Catalog classification: MPV, MHEV, Gasoline-electric hybrid.

### Проверка модельного года 2025 — дополнение от 2026-12-29
- Autohome's 2025 series page enumerates six factory Fujian Benz trims: Elite 7/8/9-seat and Business 7/8/9-seat: https://car.autohome.com.cn/config/series/2084.html
- Exact Autohome model pages confirm the 2025 model-year labels, Fujian Benz manufacturer, gasoline + 48V mild hybrid, 2.0T, 170 kW, 370 Nm and 9-speed automatic:
  - Elite 7-seat: https://www.autohome.com.cn/spec/73489
  - Elite 8-seat: https://www.autohome.com.cn/spec/73490/
  - Elite 9-seat: https://www.autohome.com.cn/spec/73491
  - Business 7-seat: https://www.autohome.com.cn/spec/73492/
  - Business 8-seat: https://www.autohome.com.cn/spec/73493/
  - Business 9-seat: https://www.autohome.com.cn/spec/73494/
- Autohome's individual 2025 pages currently show "即将上市" and no MSRP; the individual configuration comparison pages return "no matching configurations". They therefore do not establish a complete 2025 price/configuration matrix.
- Yiche's authorized Mercedes dealer page confirms the 2025 Business 8-seat version, launch date 2025-02-01, manufacturer Fujian Benz, gasoline + 48V, 170 kW / 370 Nm, 9-speed automatic, and MSRP 386,800 CNY: https://dealer.m.yiche.com/100030352/price_detail_187688.html
- Mercedes-Benz China's official September 2024 brochure confirms the new-generation Vito's M254 2.0T, 1,999 cm³, 170 kW / 231 PS, 370 Nm, RWD, 9G-TRONIC and MSRP groups (Elite 7/8 seats 336,800 CNY; Elite 9 seats 345,800 CNY; Business 386,800 CNY): https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2024brochure/sep/Mercedes-Benz-Vito.pdf#page=18
- The official brochure establishes the new-generation price matrix, but does not label the six trims as 2025 model year. A third-party catalog shows the same six 2025 trim names and price bands, but this alone is insufficient to upgrade all six 2025 records to verified: https://www.che-shijie.com/series/11279
- Decision: **do not add 2025 rows yet**. One trim (Business 8-seat) has a dealer-confirmed 2025 price and release date; the other five still lack a reliable exact 2025 price/date link. Do not copy the 2024 MSRP matrix into 2025 without an official or dealer source confirming those exact 2025 variants.
- No CSV changes in this audit step. Existing 12 Vito rows (2023 and 2024) remain intact.

### Остающиеся границы проверки
- 2025: Autohome lists six passenger trims (Elite and Business, 7/8/9 seats) and confirms Fujian Benz, 2.0T, gasoline + 48V mild hybrid, 170 kW / 231 PS and 370 Nm. However, exact 2025 configuration pages currently show no populated trim comparison and the listing price remains “即将上市” on Autohome. A Yiche dealer page confirms one 2025 Business 8-seat variant and its 386,800 CNY MSRP, but a complete reliable six-trim price/technical matrix has not been established. Therefore, 2025 rows remain **not added** pending a full factory/official-price source.
  - Autohome 2025 series comparison: https://car.autohome.com.cn/config/series/2084.html
  - 2025 Elite 7-seat: https://www.autohome.com.cn/spec/73489
  - 2025 Elite 8-seat: https://www.autohome.com.cn/spec/73490/
  - 2025 Elite 9-seat: https://www.autohome.com.cn/spec/73491
  - Yiche dealer page (Business 8-seat only): https://dealer.m.yiche.com/100030352/price_detail_187688.html
- 2022 and 2026 model years not added: no reliable confirmation of exact factory passenger configurations.
- Commercial Vito variants, 龙程众骄VITO and third-party conversions remain excluded.
- CSV now contains 12 Vito rows (six for 2023 and six for 2024); every row has 22 fields. Duplicate key check passed before writing.

## Mercedes-Benz V-Class — 2022 and 2024 passenger MPV trims added — 2026-12-29

### Производство и идентификация
- V-Class относится к пассажирской линейке Fujian Benz. Официальный отчёт BAIC Motor подтверждает производство Mercedes-Benz V-Class и New Vito на Fujian Benz: https://www.baicmotor.com/Uploads/file/20250923/20250923144723_32801.pdf#page=9
- Autohome configuration comparisons identify the manufacturer as Fujian Benz and classify the model as a large MPV.
- В каталог включены только заводские пассажирские версии V-Class. Не смешивать их с Vito/威霆, сторонними конверсиями и коммерческими фургонами.

### 2022 model year — четыре комплектации
Официальный анонс Autohome от 2022-12-16 подтверждает модельный год и все четыре MSRP:
- V 260 Pioneer — 478,800 CNY
- V 260 Premium — 586,800 CNY
- V 260 L Long Wheelbase Premium — 616,800 CNY
- V 260 L Long Wheelbase Luxury — 646,800 CNY
Source: https://www.autohome.com.cn/news/202212/1272975.html

Autohome exact model pages:
- V 260 Pioneer: https://www.autohome.com.cn/spec/60994/
- V 260 Premium: https://www.autohome.com.cn/spec/60995/
- V 260 L Long Wheelbase Premium: https://www.autohome.com.cn/spec/60996/
- V 260 L Long Wheelbase Luxury: https://www.autohome.com.cn/spec/60997/

2022 technical data from the China V-Class brochure: M274 turbo gasoline engine, 1,991 cm³, 155 kW / 211 PS, 350 Nm, 9G-TRONIC, rear-wheel drive. The brochure maps all four trims, prices and technical specifications: https://autocatalogarchive.com/wp-content/uploads/2023/06/Mercedes-Clase-V-2022-CN.pdf#page=13

### 2024 model year — четыре комплектации
Autohome's 2024-08-24 launch report confirms the facelift, four versions and MSRP:
- V 300 Pioneer — 496,800 CNY
- V 300 Premium — 609,800 CNY
- V 300 L Long Wheelbase Premium — 639,800 CNY
- V 300 L Long Wheelbase Luxury — 669,800 CNY
Source: https://www.autohome.com.cn/news/202408/1299757.html

Autohome exact configuration pages:
- V 300 Pioneer: https://www.autohome.com.cn/spec/67805/
- V 300 Premium: https://www.autohome.com.cn/spec/67806/
- V 300 L Long Wheelbase Premium: https://www.autohome.com.cn/spec/69449/
- V 300 L Long Wheelbase Luxury: https://www.autohome.com.cn/spec/67807/

2024 comparison pages confirm Fujian Benz, gasoline + 48V mild hybrid, M254 2.0T, 1,999 cm³, 170 kW / 231 PS, 370 Nm, 9-speed automatic, rear-wheel drive and the four MSRP values:
- Autohome complete four-trim comparison: https://car.autohome.com.cn/config/series/3823.html
- Official Mercedes-Benz China brochure (technical and price table, page 30): https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2024brochure/sep/Mercedes-Benz-V-class.pdf#page=30

### Решение по добавлению
- Added eight rows to the canonical CSV: four 2022 and four 2024 versions.
- 2023 model year not added: no distinct 2023 V-Class trim matrix was established; do not clone 2022 rows.
- 2025 model year not added: Autohome lists four candidate V 300 trims, but current exact pages show no prices and no confirmed launch date. Do not copy 2024 prices into 2025.
- 2026 not added: no verified exact trim matrix in this audit.
- All eight rows have 22 columns; duplicate (brand, model, modification) checks passed before write.


## Mercedes-Benz GLC Electric — 2026 China-built model added — 2026-12-29

### Подтверждение производства в Китае
- Beijing Benz официально сообщила, что 5 июня 2026 года с конвейера сошёл первый локально произведённый полностью электрический GLC на платформе MB.EA: https://bbac.com.cn/EN/NewsEN/CNewsEN/3574.html
- Китайская версия имеет колёсную базу 3,027 мм; полноприводная двухмоторная модификация развивает до 310 кВт: https://bbac.com.cn/CN/4/41/3573.html
- Autohome подтверждает запуск электрического GLC на китайском рынке и матрицу комплектаций/цен: https://www.autohome.com.cn/article?id=LQREpDIiiwE%3D

### Добавленные комплектации — 2026
Добавлены четыре заводские версии Beijing Benz:
- 2026 300 L Hao Ya — 269,900 CNY; 230 kW, задний электромотор, 550 km CLTC; дата выхода 2026-11.
- 2026 350 L 4MATIC Huiyin — 299,900 CNY; 310 kW, два электромотора, 680 km CLTC; дата выхода 2026-11.
- 2026 350 L 4MATIC Liujin — 339,800 CNY; 310 kW, два электромотора, 680 km CLTC; дата выхода 2026-07.
- 2026 400 L 4MATIC Xingbo — 362,200 CNY; 310 kW, два электромотора, 675 km CLTC; дата выхода 2026-11.

### Источники точных комплектаций
- Hao Ya: https://www.autohome.com.cn/config/spec/80009.html
- Huiyin: https://www.autohome.com.cn/config/spec/74577.html
- Liujin: https://www.autohome.com.cn/spec/78058/
- Xingbo: https://car.autohome.com.cn/config/spec/77824.html
- Сводная таблица с ценами, мощностью, типом привода, аккумулятором и запасом хода: https://car.autohome.com.cn/config/spec/80009.html
- Публикация Autohome от 27.11.2026 о выпуске трёх версий: https://www.autohome.com.cn/news/202611/1318670.html
- Первоначальный запуск Liujin 08.07.2026: https://www.autohome.com.cn/article?id=LQREpDIiiwE%3D

### Решение и проверка
- В канонический CSV добавлены четыре строки модели **GLC Electric**. Не смешивать их с бензиновыми и гибридными версиями модели GLC: электрическая версия выделена отдельным model key, как ранее CLA Electric.
- Для AWD указаны агрегатные значения 310 kW; 163 kW переднего и 300 kW заднего мотора — паспортные максимумы отдельных моторов, не сумма. Для RWD указан задний мотор 230 kW.
- Оценка power_30min_kw в CSV рассчитана как system_power_kw × 0.45: 103.5 kW для 230 kW и 139.5 kW для 310 kW. LiDAR не подтверждён, оставлено пустое значение.
- Цены — MSRP, не дилерские цены сделки.
- Модельное семейство **GLC Electric** отсутствовало в CSV до добавления; существующие строки бензинового GLC не изменялись.
- 2025 V-Class остаётся исключённым из CSV: четыре страницы Autohome перечисляют названия, но не дают подтверждённых даты запуска и полной матрицы MSRP.


## Mercedes-Benz GLE L — Chinese production and 2027 trim matrix reconfirmed — 2026-12-29

- Beijing Benz officially confirmed that the China-specific long-wheelbase GLE rolled off the Shunyi production line on 2026-09-01: https://www.bbac.com.cn/EN/NewsEN/CNewsEN/3591.html
- The official announcement confirms China-exclusive wheelbase exceeding 3.1 m, 3.0L inline-six with 560 Nm, 17 kW ISG and 48V mild-hybrid system.
- Autohome's launch report dated 2026-09-16 confirms the five 2027 model-year factory trims and MSRP:
  - GLE 350 L 4MATIC Hoya — 599,800 CNY
  - GLE 350 L 4MATIC Huiyin — 633,800 CNY
  - GLE 450 L 4MATIC Liujin — 716,800 CNY
  - GLE 450 L 4MATIC 140th Anniversary — 726,800 CNY
  - GLE 450 L 4MATIC Xingbo — 767,800 CNY
  Source: https://www.autohome.com.cn/news/202609/1317208.html
- Autohome's pre-launch technical report confirms GLE 350 L with 2.0T/190 kW and GLE 450 L with 3.0T/280 kW, both with 4MATIC: https://www.autohome.com.cn/news/202609/1316865.html
- The five existing GLE rows in the canonical CSV match the complete 2027 trim/price matrix. No additional GLE rows were needed.
- Updated the five rows' source_url to the complete launch matrix, because the previously repeated Autohome spec URL identified only the Huiyin trim and was not an appropriate exact source for all five records.
- For 48V MHEV, the catalog retains motor power and 30-minute power as unknown; the official 17 kW ISG rating is not treated as an independently documented traction-motor power.


## Correction — GLC Electric records already existed under the GLC model key — 2026-12-29

- During follow-up reconciliation, the canonical CSV was checked across all Mercedes-Benz GLC modifications, not only exact model-name matches.
- This revealed that the four 2026 battery-electric GLC trims were already present under model key **GLC**, with modification names beginning "2026 Electric GLC". The temporary four-row **GLC Electric** append therefore duplicated those same vehicles under a second model key.
- Removed the four temporary duplicate rows from the CSV. The original four GLC rows remain authoritative and unchanged in their technical values, prices and sale dates.
- Corrected the existing 2026 Electric GLC 350 L 4MATIC Liu Jin row's source_url to its exact Autohome page: https://www.autohome.com.cn/spec/78058/
- The production evidence remains valid: Beijing Benz confirmed the all-electric GLC rolled off its line on 2026-06-05: https://bbac.com.cn/EN/NewsEN/CNewsEN/3574.html
- The previous section "Mercedes-Benz GLC Electric — 2026 China-built model added" is superseded by this correction. No separate GLC Electric model key is used.


## Mercedes-Benz C-Class L — China production and catalog audit — 2026-12-29

### Производство и охват
- Autohome identifies the manufacturer as Beijing Benz for C-Class L configurations; official Mercedes-Benz China brochures document the China-market long-wheelbase C-Class L.
- Reviewed the 17 existing C-Class rows across 2022–2026. The catalog records tax-relevant powertrain/engine variants, not every equipment package (Sport, Night, 4MATIC trim packages with identical engine data are not separately required for the vehicle-identification workflow).
- 2022–2025 gasoline variants are MHEV with 1.5T M254, 1,496 cm³, 125 kW / 170 PS (C 200 L) or 150 kW / 204 PS (C 260 L). The 48V ISG is documented as 15 kW for the 1.5T M254 generation: https://www.pcauto.com.cn/nation/2881/28819315.html and https://auto.news18a.com/news/storys_156946.html
- 2023–2025 C 350 e L PHEV rows are consistent with 2.0T/1,999 cm³, 150 kW ICE, 95 kW electric motor, 230 kW system output for earlier versions; the 2025改款 has 250 kW system output and 126 km WLTC range. Sources: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2025/2025brochure/may/Mercedes-Benz-C-Class-L.pdf#page=23 and https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2025/2025brochure/may/Mercedes-Benz-C-Class-L.pdf#page=17

### 2026 model year — 2.0T M254 + 48V ISG
- Autohome's six-version comparison confirms the 2026 range: C 200 L Sport, C 260 L Sport Classic, C 260 L Sport Special, C 260 L Sedan, C 260 L Sport, C 260 L Night Edition Sport. It reports 2.0T, 125 kW for C 200 L and 150 kW for C 260 L, all gasoline + 48V MHEV: https://car.autohome.com.cn/config/spec/75629.html
- 2026 model-year launch report confirms five versions launched in Nov 2025 and the C 260 L Sport Classic launched in May 2026; the six existing rows match this matrix: https://www.autohome.com.cn/news/202511/1310455.html and https://www.autohome.com.cn/news/202605/1314159.html
- Exact 15 kW ISG output was not established for the 2026 2.0T variants. Therefore removed the previously populated 15 kW front-motor value, 6.75 kW P30 estimate and 20 PS electric-power conversion from all six 2026 rows. These fields remain unknown rather than inferred from earlier 1.5T versions. Engine outputs, 2.0L displacement and MHEV classification remain.
- 2026 six-trim comparison source: https://car.autohome.com.cn/config/spec/75629.html

### Corrections to existing stable fields
- 2024 1.5T C 200 L Sport: corrected sale_date_label from Sep 2024 to Mar 2024. The referenced 2024改款 C200 L configuration was listed in March 2024, not September: https://car.autohome.com.cn/config/spec/67138.html
- 2024 1.5T C 260 L Sedan: corrected sale_date_label from Sep 2024 to Nov 2023. The corresponding 2024改款 C260 L 35.52万元 version is listed as launched in Nov 2023 in the same Autohome comparison matrix: https://car.autohome.com.cn/config/spec/67138.html
- 2025 1.5T C 200 L Sport: corrected source URL from the earlier 2025款 page to the exact 2025款改款 C200 L configuration page (the row's Feb 2025 sale date): https://car.autohome.com.cn/config/spec/71962.html
- 2025 1.5T C 260 L Sedan continues to point to the exact 2025款改款 C260 L page: https://car.autohome.com.cn/config/spec/71972.html
- Prices were not changed in this audit; price maintenance is handled separately by Price Monitor.

### 2022–2025 completeness and decisions
- 2022 gasoline variants: C 200 L 1.5T/125 kW and C 260 L 1.5T/150 kW are present.
- The C 350 e L PHEV first appeared at the 2022-08-26 Chengdu Auto Show, with 2.0T/150 kW ICE, 95 kW motor and 105 km WLTC range. Autohome identifies it as the 2023款 C 350 eL; therefore it is represented by the existing 2023 PHEV row, not added as a duplicate 2022 model-year row: https://www.autohome.com.cn/news/202208/1259370.html
- 2023: C 200 L, C 260 L and C 350 e L powertrain variants are represented. The 2023 C 350 e L 2023改款/July listing remains a single tax-relevant PHEV entry; the earlier Aug 2022 launch had the same 2.0T/95 kW electric-drive architecture.
- 2024: C 200 L, C 260 L and C 350 e L variants are represented. No additional powertrain family was found.
- 2025: C 200 L, C 260 L and C 350 e L variants are represented. The official China brochure lists all 2025 combustion and PHEV versions, with 1.5T/1496 cm³ and 2.0T/1999 cm³ engines, and the PHEV 250 kW system output: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2025/2025brochure/may/Mercedes-Benz-C-Class-L.pdf#page=23
- No additional C-Class rows were added. The existing 17-row catalog representation covers the tax-relevant powertrain/engine variants for 2022–2026; equipment-only trim variations are not expanded into redundant technical rows.

## Mercedes-Benz E-Class L — China production and catalog audit — 2026-12-29

### Производство и охват
- Beijing Benz подтверждается как производитель E-Class L: Autohome указывает Beijing Benz в сводной таблице серии, а Mercedes-Benz Group включает E-Class L в производственный портфель завода Beijing Benz: https://car.autohome.com.cn/config/series/197.html ; https://group.mercedes-benz.com/unternehmen/produktion/produktionsnetzwerk/produktionsnetzwerk-peking.html
- Проверены все 17 существующих записей E-Class L за 2022–2026 годы. Каталог отражает налогово-значимые варианты двигателя, силовой установки и привода, а не все кузовные исполнения Sedan/Sport Sedan и пакеты оснащения.
- Новые строки не требуются: основные сочетания ДВС/гибридной установки и привода уже представлены.

### 2022–2023 — предыдущее поколение
- В каталоге присутствуют E 260 L, E 260 L 4MATIC и E 300 L с двигателем 1,991 cm³; мощности ДВС — 145 kW / 197 PS и 190 kW / 258 PS соответственно.
- Autohome's 2022 configuration page подтверждает цены, двигатель и варианты привода: https://car.autohome.com.cn/config/spec/55947.html
- Для 2023 года Autohome's model-year comparison подтверждает три налогово-значимые версии E 260 L, E 260 L 4MATIC и E 300 L: https://car.autohome.com.cn/config/series/197-18114.html
- Отдельно сохранена PHEV-версия E 350 e L за 2022 год. Autohome подтверждает 2.0T/1,991 cm³, ДВС 155 kW, задний электромотор 90 kW, системную мощность 235 kW и WLTC electric range 101 km; конкретные версии перечислены с датой листинга 2022.06: https://car.autohome.com.cn/config/spec/54368.html

### 2024–2025 — новое поколение M254 и 48V ISG
- Официальная брошюра Mercedes-Benz China за январь 2024 года подтверждает E 260 L / E 260 L 4MATIC с 150 kW / 204 PS, E 300 L с 190 kW / 258 PS, объём 1,999 cm³, а также E 350 e L PHEV с системной мощностью 230 kW и WLTC electric range 106 km. В ней указаны цены и полная техническая матрица: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2024brochure/jan/Mercedes-Benz-E-class-l-pc.pdf#page=30
- Официальная брошюра Mercedes-Benz China за июнь 2025 года подтверждает E 260 L / E 260 L 4MATIC с 150 kW / 204 PS и E 300 L с 190 kW / 258 PS, объём 1,999 cm³, а также пять основных исполнений и их цены: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2025/2025brochure/june/E-ClassL_brochure.pdf#page=30
- Обе брошюры включают интегрированный стартер-генератор (ISG). Точная мощность ISG в этих таблицах не указана; значения front_motor_power_kw, power_30min_kw и electric_power_ps для этих MHEV-версий поэтому не заполняются и не выводятся из предположений.
- PHEV E 350 e L за 2024 год подтверждён официальной брошюрой: 230 kW system power, 106 km WLTC. В каталоге остаётся одна запись для этого силового варианта; кузовные пакеты не дублируются.

### 2026 — актуальная линейка и дата листинга
- Autohome's launch report от 2026-11-03 подтверждает три E 300 L: 晖银版 (423,800 CNY), 鎏金版 (466,800 CNY), 星铂版 (509,800 CNY); двигатель 2.0T, 190 kW / 258 PS, 1,999 cm³: https://www.autohome.com.cn/news/202611/1318122.html
- Официальная брошюра Mercedes-Benz China за ноябрь 2026 года подтверждает те же три исполнения, технические характеристики и MSRP: https://asset.prod.cms.mercedes-benz.com.cn/dots-common/API%20Uploads/DOTS_VMD_Brochure_PDF_Desktop_20261102171900_d290f823db.pdf#page=3
- Autohome's current comparison page also lists E 260 L 皓雅版 at 369,800 CNY and E 260 L 4MATIC at 420,800 CNY, both with 2.0T gasoline + 48V mild hybrid; the E 260 L 皓雅版 is listed as 2026.12: https://car.autohome.com.cn/config/spec/79712.html
- Corrected the existing 2026 E 260 L row's sale_date_label from Nov 2026 to Dec 2026 to match the Autohome listing month. The row remains the same tax-relevant 150 kW / 204 PS MHEV variant; no new trim row was added.
- The existing 2026 E 260 L 4MATIC row retains its Nov 2025 sale date, corresponding to the initial 2026 model-year listing; the later 2026改款 is not treated as a new tax-relevant powertrain variant.
- The three E 300 L equipment editions have identical engine and drivetrain data, so the catalog keeps one representative tax-relevant E 300 L record rather than three redundant rows.

### Итог аудита
- Reviewed 17 E-Class L rows across 2022–2026. No additional tax-relevant engine/powertrain/drive variant was established that requires a new catalog row.
- One stable-field correction was made: 2026 E 260 L sale_date_label Nov 2026 → Dec 2026.
- Prices were not changed; price maintenance is handled separately by Price Monitor.
- The 2022 PHEV technical values and the 2024 PHEV values are supported by Autohome and the official Mercedes-Benz China brochure respectively. For 48V MHEV versions, ISG output remains unknown where not explicitly specified.
- Catalog scope remains limited to China-built passenger E-Class L; commercial and non-China-market versions are excluded.

## Mercedes-Benz A-Class L — scope extension and model-name normalization — 2026-12-29

### Нормализация названия модели
- В предыдущем добавлении 12 строк были сохранены под model="A-Class", хотя audit section называл семейство A-Class L. Исправлено: все 12 существующих строк переведены на единое имя model="A-Class L"; modification, технические данные, цены, даты и ссылки не изменялись.
- Основание: официальный каталог Mercedes-Benz China называет автомобиль "长轴距A级轿车" (Long-wheelbase A-Class Sedan), указывает колёсную базу 2,789 mm и кузов длиннобазного седана. Официальная брошюра 2023 года: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2023brochure/mar/Mercedes-Benz-A-Class-L.pdf#page=9
- Autohome идентифицирует серию как Beijing Benz A-Class и показывает только длиннобазные седанные версии с суффиксом L в модификациях; база 2,789 mm: https://car.autohome.com.cn/config/series/4764.html

### Добавлены отсутствовавшие версии модельного года 2022
Официальная брошюра Mercedes-Benz China (сентябрь 2022) перечисляет четыре варианта длиннобазного седана и подтверждает двигатели, мощности и MSRP:
https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2022brochure/09/Mercedes-Benz-A-Class-L.pdf#page=7

| Modification | Engine | Power | MSRP (CNY) | First listing |
|---|---|---:|---:|---|
| 2022 1.3T A 180 L | 1.3T gasoline | 100 kW / 136 PS | 214,800 | Oct 2021 |
| 2022 1.3T A 180 L Sport | 1.3T gasoline | 100 kW / 136 PS | 236,800 | Oct 2021 |
| 2022 1.3T A 200 L Dynamic Sport Sedan | 1.3T gasoline | 120 kW / 163 PS | 253,800 | Oct 2021 |
| 2022 1.3T A 200 L Fashion Sport Sedan | 1.3T gasoline | 120 kW / 163 PS | 264,800 | Oct 2021 |

- Exact Autohome pages: https://car.autohome.com.cn/config/spec/53922.html ; https://car.autohome.com.cn/config/spec/53923.html ; https://car.autohome.com.cn/config/spec/53924.html ; https://car.autohome.com.cn/config/spec/53925.html
- Autohome's comparison matrix lists the 2022 A-Class L trim family and listing months; the 2022 model year is represented even though its first listing date is October 2021. The model-year label and actual listing date are deliberately kept separate.
- All four variants are ICEV, 1,332 cm³ (catalog displacement 1.3 L), front-wheel drive, with no electric motor. 100 kW applies to A 180 L; 120 kW applies to A 200 L.
- Later 2022 equipment/price refreshes are not expanded as extra tax-relevant rows because they do not establish another engine, powertrain or drive variant.

### Проверка актуальной линейки
- Autohome's current A-Class series page shows the 2025 model year as the current listing and the 2025 refreshed A 180 L / A 200 L Fashion versions; no 2026 model-year trim was found in the current manufacturer-series listing as of 2026-12-29: https://car.autohome.com.cn/config/series/4764.html
- 2025 model year has two listing waves represented in the existing catalog: July 2024 and October 2025 refresh. Both retain 1.3T gasoline engines: 100 kW / 136 PS and 120 kW / 163 PS. Exact current comparison: https://car.autohome.com.cn/config/spec/69208.html ; https://car.autohome.com.cn/config/spec/74509.html
- No additional powertrain or drivetrain family was established for 2023–2025. No unsupported 2026 rows were created.

### Итог и проверка
- A-Class L now has 16 rows: four for model year 2022 and twelve for 2023–2025.
- All 16 rows use the normalized model key "A-Class L".
- Existing prices and technical values were not changed. Four new 2022 rows use the official 2022 brochure MSRP; Price Monitor remains responsible for subsequent price maintenance.
- All 2022–2025 entries are China-built Beijing Benz long-wheelbase passenger sedans. Imported A-Class hatchbacks and other non-China-market variants are excluded.

## Mercedes-Benz GLA — full model-year and powertrain audit — 2026-12-29

### Production scope
- GLA SUV is a Beijing Benz (BBAC) locally produced model. BBAC's official 2020 production release confirms the locally produced all-new GLA rolled off the Beijing front-wheel-drive plant: https://www.bbac.com.cn/CN/4/41/2382.html
- BAIC Motor's current Beijing Benz production portfolio continues to list GLA SUV among locally produced models: https://www.baicmotor.com/carload/bjbenz.html
- AMG GLA 35 4MATIC is excluded from this China-built GLA family: the current dealer specification identifies it as **Mercedes-AMG (imported)**, not Beijing Benz: https://dealer.m.yiche.com/100043811/price_detail_180246.html

### Model-year matrix added / reconciled

**2022 — five powertrain/drive variants**
- GLA 180 — 1.3T, 1,332 cm³, 100 kW / 136 PS; gasoline.
- GLA 200 — 1.3T, 1,332 cm³, 120 kW / 163 PS; gasoline.
- GLA 200 4MATIC — 1.3T, 1,332 cm³, 120 kW / 163 PS; gasoline.
- GLA 220 — 2.0T, 1,991 cm³, 140 kW / 190 PS; gasoline.
- GLA 220 4MATIC — 2.0T, 1,991 cm³, 140 kW / 190 PS; gasoline.
- Autohome's 2022 series comparison lists all nine historical trim/revision entries and their exact launch months; the five rows above preserve distinct engine/drive combinations without duplicating cosmetic-only refreshes: https://car.autohome.com.cn/config/series/3248-16601.html
- Exact model pages used: https://car.autohome.com.cn/config/spec/53916.html ; https://car.autohome.com.cn/config/spec/53914.html ; https://car.autohome.com.cn/config/spec/53915.html ; https://car.autohome.com.cn/config/spec/57228.html ; https://car.autohome.com.cn/config/spec/57229.html
- 2022 GLA 220 / 220 4MATIC launched in May 2022; the launch report confirms 2.0T, 140 kW / 300 Nm and the three-model updated lineup: https://www.baiche.com.cn/article/show/8141

**2023 — four variants**
- GLA 200 — 1.3T, 1,332 cm³, 120 kW / 163 PS; listed Sep 2022.
- GLA 200 facelift — same displacement and peak power; listed May 2023.
- GLA 220 — 2.0T, 1,991 cm³, 140 kW / 190 PS; listed Sep 2022.
- GLA 220 4MATIC — same engine output; listed Sep 2022.
- Autohome exact pages: https://car.autohome.com.cn/config/spec/59328.html ; https://car.autohome.com.cn/config/spec/63185.html ; https://car.autohome.com.cn/config/spec/59329.html ; https://car.autohome.com.cn/config/spec/59330.html
- Mercedes-Benz China Nov 2023 brochure confirms the three GLA 200 / GLA 220 / GLA 220 4MATIC variants, 1,332 / 1,991 cm³, 120 / 140 kW, 163 / 190 PS and corresponding technical specifications: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2023brochure/nov/Mercedes-Benz-GLA-SUV.pdf#page=15

**2024 — three variants; powertrain correction**
- GLA 200 remains ICEV: 1.3T, 1,332 cm³, 120 kW / 163 PS.
- GLA 220 and GLA 220 4MATIC are **MHEV**, not ICEV: 2.0T, 1,991 cm³, 140 kW / 190 PS, gasoline + 48V mild-hybrid system.
- Autohome's 2024 comparison explicitly labels GLA 200 as gasoline and both GLA 220 variants as gasoline + 48V: https://car.autohome.com.cn/config/spec/65916.html ; exact pages https://car.autohome.com.cn/config/spec/62452.html and https://car.autohome.com.cn/config/spec/62456.html
- Corrected the two 2024 GLA 220 catalog rows from ICEV / Gasoline to MHEV / Gasoline-electric hybrid.

**2025 — six variants**
- July 2024 lineup: GLA 200 (1.3T ICEV), GLA 220 and GLA 220 4MATIC (2.0T MHEV).
- April 2025 facelift: same three powertrain/drive variants; 2.0T GLA 220 versions remain 48V MHEV.
- Autohome July 2024 launch report: https://www.autohome.com.cn/news/202407/1298818.html
- Autohome July lineup comparison: https://car.autohome.com.cn/config/spec/69236.html
- Autohome April 2025 facelift comparison: https://car.autohome.com.cn/config/spec/72407.html ; GLA 200 exact page https://car.autohome.com.cn/config/spec/72405.html

### Technical-field completeness and unresolved values
- Engine displacement and ICE peak power are populated for every GLA row: 1.3T variants use 1,332 cm³; 2.0T variants use 1,991 cm³. Power values are 100 / 120 / 140 kW and 136 / 163 / 190 PS respectively.
- Chinese-market 48V GLA 220 specifications confirm the RSG / mild-hybrid system, but the reviewed China-specific source pages do not publish its separate rated electric output. Therefore front/rear motor power, system power and TKS 30-minute estimate remain "—"; no 10 kW figure from a different market was copied into the Chinese rows.
- No China-built BEV, PHEV or conventional HEV GLA configuration was found in the reviewed 2022–2025 model-year matrix. No GLA LiDAR fitment or electric driving range was confirmed; those inapplicable fields remain "—".
- No China-market 2026 model-year trim matrix was found in Autohome's current GLA model listing, which currently identifies the 2025 facelift range: https://www.autohome.com.cn/3248/
- Mercedes-Benz unveiled a globally new GLA generation on 29 July 2026, but the reviewed announcement does not establish a China-market launch or Beijing Benz production specification. It is not added as a Chinese catalog row: https://media.mercedes-benz.com/en/article/af2cf26e-f4c2-4ddc-8255-dc188d011662

### Result and validation
- GLA now has **18 catalog rows**: 2022 — 5; 2023 — 4; 2024 — 3; 2025 — 6.
- Nine missing 2022–2023 records were added. Two 2024 powertrain classifications were corrected.
- Historical MSRP values on the newly added rows are source-listed manufacturer prices; live dealer pricing remains the separate Price Monitor responsibility.
- Canonical CSV only; no duplicate catalog file or deployment action.
- After the CSV update: 2,459 data rows, 22 columns, zero malformed rows, zero duplicate (brand, model, modification) keys; GLA count 18.

Status: **GLA model-year matrix reviewed for 2022–2025; China-market 2026 row not established.**

## Mercedes-Benz GLB — model-year and powertrain audit — 2026-12-29

### China production confirmation
- The GLB is listed in the Beijing Benz (BBAC) locally produced model portfolio on Mercedes-Benz Group's official production-network page: https://group.mercedes-benz.com/unternehmen/produktion/produktionsnetzwerk/produktionsnetzwerk-peking.html
- Autohome classifies the model as 北京奔驰-奔驰GLB: https://car.autohome.com.cn/config/series/5348-18127.html
- AMG GLB 35 is not part of this China-built standard GLB range and is excluded.

### Coverage added to the canonical catalog

**2022 — five tax-relevant engine / drivetrain configurations**
- GLB 180: 1.3T, 1,332 cm³, 100 kW / 136 PS, gasoline, FWD. Autohome exact spec: https://car.autohome.com.cn/config/spec/53917.html. Listed Oct 2021 as a 2022 model year; original MSRP 294,800 CNY.
- GLB 200: 1.3T, 1,332 cm³, 120 kW / 163 PS, gasoline, FWD. Official Mercedes-Benz China March 2022 brochure confirms specifications and 295,900 CNY MSRP: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2022brochure/03/Mercedes-Benz-GLB-SUV-Brochure-20220315.pdf#page=7
- GLB 200 4MATIC: 1.3T, 1,332 cm³, 120 kW / 163 PS, gasoline, AWD. Autohome exact spec: https://car.autohome.com.cn/config/spec/54834.html; independent specification listing confirms 331,500 CNY MSRP and Dec 2021 listing: https://www.dongchedi.com/auto/params-carIds-59047
- GLB 220: 2.0T, 1,991 cm³, 140 kW / 190 PS, gasoline, FWD.
- GLB 220 4MATIC: same 2.0T output, gasoline, AWD.
- Official Mercedes-Benz China March 2022 brochure confirms the 200 / 220 / 220 4MATIC trim matrix, engine outputs, displacements, and MSRP (295,900 / 310,900 / 330,900 / 338,000 / 353,300 CNY): https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2022brochure/03/Mercedes-Benz-GLB-SUV-Brochure-20220315.pdf#page=7
- The 2022 GLB 220 versions are **not** classified as MHEV: the China-market March 2022 brochure and Autohome model pages identify gasoline powertrains without the 48V designation.

**2023 — four model-year / revision records**
- 2023 GLB 200: 1.3T, 1,332 cm³, 120 kW / 163 PS, gasoline, FWD; listed Sep 2022. Exact Autohome comparison/spec: https://car.autohome.com.cn/config/spec/59331.html
- 2023 GLB 200 Facelift: same engine displacement and peak output, gasoline, FWD; listed May 2023. Exact Autohome spec: https://car.autohome.com.cn/config/spec/63183.html
- 2023 GLB 220: 2.0T, 1,991 cm³, 140 kW / 190 PS, gasoline, FWD; listed Sep 2022. Exact Autohome spec: https://car.autohome.com.cn/config/spec/59333.html
- 2023 GLB 220 4MATIC: same 2.0T output, gasoline, AWD; listed Sep 2022. Exact Autohome spec: https://car.autohome.com.cn/config/spec/59335.html
- Autohome's full 2023 lineup lists all seven equipment trims and the four relevant model/revision groupings above; MSRP: GLB 200 299,800 CNY, GLB 220 334,800 CNY, GLB 220 Fashion 344,800 CNY, GLB 220 4MATIC 364,800 CNY: https://car.autohome.com.cn/config/series/5348-18127.html
- The 2023 GLB 220 listings reviewed are gasoline-only; the 48V system is first confirmed for the subsequent 2024 model-year facelift generation.

**2024 — six records covering initial and refreshed 2024 lineup**
- Initial 2024 range (listed Aug 2023): GLB 200 1.3T ICEV, GLB 220 2.0T MHEV, and GLB 220 4MATIC 2.0T MHEV.
- Refreshed 2024 range (listed May 2024): the same three engine / drivetrain combinations, distinguished by the facelift designation.
- Autohome 2024 comparison confirms both the Aug 2023 and May 2024 lists, including fuel type, 48V system, engine displacement, peak power, and prices: https://car.autohome.com.cn/config/spec/68208.html
- Initial exact specs: GLB 200 https://car.autohome.com.cn/config/spec/62453.html ; GLB 220 https://car.autohome.com.cn/config/spec/62455.html ; GLB 220 4MATIC https://car.autohome.com.cn/config/spec/64443.html
- Facelift exact/comparison pages: GLB 200 Fashion https://car.autohome.com.cn/config/spec/68207.html ; GLB 220 Dynamic https://car.autohome.com.cn/config/spec/68208.html. The same 68208 comparison matrix contains the refreshed 4MATIC variant.
- Official Mercedes-Benz China Aug 2023 brochure independently confirms the 2.0T engine, 48V electrical system, 1,991 cm³, 140 kW / 190 PS and five-trim price matrix: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2023brochure/aug/Mercedes-benz-GLB-SUV.pdf#page=21
- Both 2024 2.0T GLB 220 variants are classified MHEV; 1.3T GLB 200 remains ICEV.

### Existing 2025–2026 records checked
- The five 2025 records and four 2026 records were already present and were retained.
- 2025 Autohome configuration confirms the five-trim lineup, 1.3T ICEV at 120 kW / 163 PS and 2.0T 48V MHEV at 140 kW / 190 PS: https://car.autohome.com.cn/config/spec/68996.html
- 2026 Autohome comparison confirms the four current trims, including 1.3T GLB 200 ICEV and 2.0T GLB 220 MHEV: https://car.autohome.com.cn/config/spec/75810.html

### TKS technical-field completeness
- All GLB rows now carry engine displacement, ICE peak power in kW and PS, and the correct ICEV / MHEV classification.
- China-market engine families found: 1.3T (1,332 cm³; 100 or 120 kW) and 2.0T (1,991 cm³; 140 kW).
- The Chinese 48V specification confirms mild-hybrid status but does not publish a separate rated electric-machine output in the reviewed primary/trim sources. Front/rear motor power, system power, electric PS and P30 remain "—"; no non-China 48V motor figure is inferred.
- No BEV/PHEV/HEV GLB version, electric driving range or LiDAR installation was established for the reviewed China-built 2022–2026 lineup. These fields remain "—".
- Body style is SUV for every row. The catalog does not have a seating-capacity field; trim-only 5/7-seat differences are not expanded into duplicate powertrain rows where they do not change the TKS-relevant technical identity.

### Result and validation
- GLB now has **24 catalog rows**: 2022 — 5; 2023 — 4; 2024 — 6; 2025 — 5; 2026 — 4.
- Fifteen missing 2022–2024 records were added. Existing 2025–2026 records were retained.
- No model year earlier than 2022 was added. Model-year 2022 entries with an earlier first-listing date retain their actual sale/listing date in sale_date_label.
- Canonical CSV only; no duplicate catalog file and no deployment action.
- After insertion: 2,474 data rows, 22 columns; full validation performed after the CSV write.

Status: **GLB 2022–2026 model-year matrix reviewed for China-market engine / drivetrain variants. 48V traction output remains explicitly unknown, not guessed.**

## Mercedes-Benz GLC L — model-year and powertrain audit — 2026-12-29

### China production confirmation
- The long-wheelbase GLC L is a Beijing Benz locally produced model. BBAC confirmed the new-generation GLC L rolled off its production line in December 2022: https://www.bbac.com.cn/EN/NewsEN/CNewsEN/3101.html
- BBAC confirmed a locally produced GLC L rolled off the line in January 2026: https://www.bbac.com.cn/EN/NewsEN/CNewsEN/3544.html
- The GLC 350 e L plug-in hybrid is part of Beijing Benz's locally produced hybrid portfolio (BAIC Motor 2025 interim report): https://www.hkexnews.hk/listedco/listconews/sehk/2025/0922/2025092201419.pdf#page=8
- The all-new electric GLC is explicitly confirmed as locally produced at BBAC, with its first production rollout in June 2026: https://www.bbac.com.cn/Mobile/EN/NewsEN/CNewsEN/3574.html
- The gasoline GLC L, GLC 350 e L and electric GLC L are distinct powertrain variants of the locally produced China-market long-wheelbase family. Imported AMG variants are not included.

### 2022 — four gasoline configurations
- GLC 260 L 4MATIC Dynamic and Luxury: 2.0T, 1,991 cm³, 145 kW / 197 PS.
- GLC 300 L 4MATIC Dynamic Collector Edition and Luxury: 2.0T, 1,991 cm³, 190 kW / 258 PS.
- The China-market 2022 Autohome configuration pages identify these vehicles as gasoline-only, not 48V mild hybrids: https://car.autohome.com.cn/config/spec/55336.html ; https://car.autohome.com.cn/config/spec/55337.html ; https://car.autohome.com.cn/config/spec/58358.html
- Mercedes-Benz China Aug 2022 brochure confirms the four-trim matrix, engine displacement, outputs and MSRP: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2022brochure/08/Mercedes-Benz-GLC-L-SUV.pdf#page=6
- Normalized the four existing catalog powertrain codes from the noncanonical `ICE` to `ICEV`; no technical values or prices were changed.

### 2023 — sixteen MHEV configurations
- Eight initial April 2023 configurations and eight September 2023 facelift configurations are represented, covering GLC 260 L 4MATIC and GLC 300 L 4MATIC equipment / seating variants.
- All use the 2.0T M254 family, 1,999 cm³; GLC 260 L is 150 kW / 204 PS and GLC 300 L is 190 kW / 258 PS.
- Autohome's exact configuration matrix identifies gasoline + 48V mild-hybrid powertrain and both April / September listing dates: https://car.autohome.com.cn/config/spec/62391.html ; facelift matrix: https://car.autohome.com.cn/config/spec/64883.html
- Mercedes-Benz China brochure confirms the M254 engine and second-generation ISG: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2023brochure/apr/Mercedes-Benz-GLC-L-SUV.pdf#page=24
- A 2023 GLC L technical road test identifies the M254 ISG assist output as 17 kW / 200 Nm: https://auto.sina.com.cn/review/tiyan/2023-07-02/detail-imyzezea9721249.shtml
- The 17 kW ISG is represented as front-motor output; the TKS estimate is 17 × 0.45 = 7.65 kW. The system-combined output is not published for these MHEV versions and remains blank.

### 2024 — twelve MHEV configurations
- Eight initial 2024 configurations and four May 2024 facelift configurations are retained.
- The range remains 2.0T M254, 1,999 cm³; 260 L 150 kW / 204 PS and 300 L 190 kW / 258 PS, gasoline + 48V ISG.
- Official Mercedes-Benz China Dec 2024 brochure confirms the six-trim gasoline matrix and technical outputs: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2024brochure/dec/Mercedes-Benz-GLC-L-SUV.pdf#page=32
- Exact Autohome comparison and trim pages already linked in the catalog were retained; no duplicate trim rows were added.

### 2025 — twelve gasoline MHEV configurations plus one PHEV
- The gasoline model-year matrix contains six initial versions listed Nov 2024 and six updated versions listed Mar 2025. The March 2025 entries are explicitly marked `Facelift` in the modification name so the two release groups remain distinct.
- The 2025 gasoline matrix comprises GLC 260 L 4MATIC Dynamic / Luxury and GLC 300 L 4MATIC Dynamic / Luxury in the available 5-seat / 7-seat configurations. The engine families remain 1,999 cm³ M254: 150 kW / 204 PS for 260 L and 190 kW / 258 PS for 300 L.
- Autohome's comparison page shows the six Nov 2024 and six Mar 2025 versions, their listing dates, prices and 48V powertrain: https://car.autohome.com.cn/config/spec/72170.html ; complementary 2025 configuration matrix: https://car.autohome.com.cn/config/spec/70197.html
- Mercedes-Benz China June 2025 brochure independently confirms all six gasoline trims, technical outputs, displacement and manufacturer price matrix: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2025/2025brochure/june/Mercedes-Benz-GLC-L-SUV.pdf#page=25
- Added ten missing gasoline records; the two existing March 2025 rows were renamed with the `Facelift` suffix. The ten new `price_raw` cells are intentionally left as `—` for the separate Price Monitor; all pre-existing price values were preserved.
- The 2025 GLC 350 e L 4MATIC Collector Edition PHEV is retained as a separate row: 2.0T, 1,999 cm³, ICE 150 kW / 204 PS, front electric motor 115 kW, system output 250 kW, WLTC electric range 115 km. Autohome exact specification: https://car.autohome.com.cn/config/spec/68264.html
- The PHEV's China production is supported by the BAIC Motor 2025 interim report above. Official Mercedes-Benz China Dec 2024 brochure confirms the PHEV system output, range and MSRP: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2024brochure/dec/Mercedes-Benz-GLC-L-SUV.pdf#page=32

### 2026 — twelve gasoline MHEV configurations and four BEV configurations
- The 2026 gasoline matrix contains six Nov 2025 configurations and six April 2026 facelift configurations. The six-trim groups cover the 260 L and 300 L engine / seating combinations; 2.0T M254, 1,999 cm³, 150 kW / 204 PS or 190 kW / 258 PS.
- Autohome model pages confirm the 48V powertrain and exact listing dates; the Nov 2025 range is represented by https://car.autohome.com.cn/config/spec/75592.html and the April 2026 facelift range by https://car.autohome.com.cn/config/spec/77201.html
- Four all-electric long-wheelbase GLC variants are retained: single-motor GLC 300 L (230 kW, 550 km CLTC) and dual-motor GLC 350 L / GLC 400 L 4MATIC variants (310 kW system output, 675–680 km CLTC). Autohome comparison/specification: https://car.autohome.com.cn/config/spec/80009.html ; https://car.autohome.com.cn/config/spec/74577.html ; https://car.autohome.com.cn/config/spec/77824.html
- The electric GLC L is locally produced at BBAC on the MB.EA platform. BBAC confirms the 800V architecture and 310 kW dual-motor version: https://www.bbac.com.cn/Mobile/EN/NewsEN/CNewsEN/3574.html
- The 300 L single-motor variant uses a 230 kW rear motor. Dual-motor variants list 163 kW front and 300 kW rear motors, with 310 kW aggregate system output; TKS P30 estimate uses the published aggregate system output × 0.45, not the arithmetic sum of axle motor maxima.

### 2027 — four gasoline MHEV configurations
- Four current versions listed in Nov 2026 are retained: GLC 260 L 4MATIC Hao Ya (150 kW / 204 PS) and three GLC 300 L 4MATIC trims (190 kW / 258 PS).
- Mercedes-Benz China current brochure confirms the four-trim range, 1,999 cm³ displacement, engine outputs and MSRP: https://asset.prod.cms.mercedes-benz.com.cn/dots-common/API%20Uploads/DOTS_VMD_Brochure_PDF_Desktop_20261109154847_0098880228.pdf#page=3
- Autohome / PCauto current configuration pages confirm 2026-11 listing and gasoline + 48V system: https://car.autohome.com.cn/config/spec/79804.html ; https://price.pcauto.com.cn/s51394/config.html
- The M254 / second-generation ISG architecture is confirmed on the current official Mercedes-Benz GLC L product page: https://www.mercedes-benz.com.cn/vehicles/suv/glc-l.html

### Technical-field completeness and scope
- Every GLC row carries body style SUV and engine displacement / ICE output where applicable.
- 2022 is gasoline ICEV; 2023–2027 combustion GLC L variants are MHEV; the 2025 350 e L is PHEV; the four 2026 electric GLC L variants are BEV.
- The 17 kW ISG output is documented for the M254 GLC L and retained for the M254-based 48V rows. The 48V system combined output is not separately published and is left blank.
- PHEV electric motor power (115 kW), system power (250 kW) and WLTC range (115 km) are source-confirmed. BEV motor / system power and CLTC range are source-confirmed.
- No LiDAR fitment was confirmed in the reviewed China-market trim sources; LiDAR remains `—`. No electric range is entered for MHEV / ICEV variants.
- Equipment-only and seat-count differences are retained where the Autohome model-year matrix explicitly lists separate factory modifications; no aftermarket conversions or imported AMG derivatives are included.
- No separate 2024 model-year PHEV row was added: the GLC 350 e L 4MATIC was officially launched in December 2024 as the 2025 model.

### Result and validation
- GLC now has **65 catalog rows**: 2022 — 4; 2023 — 16; 2024 — 12; 2025 — 13; 2026 — 16; 2027 — 4.
- Ten missing 2025 gasoline MHEV trim records were added. Two existing March 2025 records were relabeled as facelift versions. Four 2022 powertrain codes were normalized from `ICE` to `ICEV`.
- The canonical CSV remains the only catalog file. No duplicate export was created and no website deployment was attempted.
- After the CSV update: 2,484 data rows, 22 columns, zero malformed rows and zero duplicate (brand, model, modification) keys. GLC count: 65.

Status: **GLC L 2022–2027 China-market model-year and powertrain matrix reviewed; all verified 2025 trim groups now represented.**

## Mercedes-Benz V-Class — model-year coverage recheck and 2023 trims added — 2026-12-29

### 2023 model year — four factory trims verified and added
- A dated 2022-09-24 launch report explicitly identifies the 2023 model-year Fujian Benz Mercedes-Benz V-Class and lists all four factory versions and MSRP: V 260 Pioneer, V 260 Premium, V 260 L Long Wheelbase Premium, and V 260 L Long Wheelbase Luxury: https://auto.sina.cn/sales/2022-09-24/detail-imqmmtha8565965.d.html
- The four versions match the China V-Class technical matrix in the model brochure: M274 turbo gasoline, 1,991 cm³, 155 kW / 211 PS, 350 Nm, 9G-TRONIC, rear-wheel drive. The brochure's four-trim matrix and specifications: https://autocatalogarchive.com/wp-content/uploads/2023/06/Mercedes-Clase-V-2022-CN.pdf#page=13
- Fujian Benz production is independently confirmed by BAIC Motor's 2025 interim report: https://www.baicmotor.com/Uploads/file/20250923/20250923144723_32801.pdf#page=9
- Added four distinct 2023 model-year rows to the canonical CSV. sale_date_label is Sep 2022 (actual launch/listing month), while 2023 remains the model year in modification. price_raw is — for the separate Price Monitor; published MSRP is preserved in this audit/source, not manually populated as a live monitored price.
- All four new rows carry the same source-backed technical values as the 2023 launch range; no motor output, range or LiDAR fitment is inferred.

### 2025 model year — reviewed, not added
- Autohome's exact 2025 V-Class trim pages identify the four V 300 versions and expose basic technical fields (Fujian manufacturer, gasoline + 48V mild hybrid, 170 kW, 370 Nm, 2.0T, 9-speed automatic): https://car.autohome.com.cn/config/spec/73485.html ; https://car.autohome.com.cn/config/spec/73486.html ; https://car.autohome.com.cn/config/spec/73487.html ; https://car.autohome.com.cn/config/spec/73488.html
- The direct individual configuration pages currently return an empty configuration result / no matching configurations, with no listing date and no MSRP. The indexed snippets alone do not meet the catalog's exact-trim-table validation rule. The current Mercedes-Benz China comparison page confirms the four V 300 trims and technical values, but does not identify them as 2025 model year: https://www.mercedes-benz.com.cn/car-comparison/engine?body=Van&code=44881313-CNB
- Decision: do not add 2025 rows until a populated exact 2025 trim matrix or equivalent reliable factory/dealer source establishes the specific variants. Do not copy 2024 data into 2025 merely because the four names and engine outputs match.

### 2026 model year — not established
- No reliable exact 2026 China-market V-Class model-year trim matrix was found in this recheck. Current official product/comparison material does not label the four V 300 trims as 2026 model year. No 2026 rows added.

### Result and validation
- V-Class now has 12 rows: 2022 — 4; 2023 — 4; 2024 — 4.
- Four new 2023 rows added; no existing 2022/2024 rows modified.
- New records have 22 columns, unique (brand, model, modification) keys, price_raw=—, and source-backed technical fields.
- The canonical CSV remains the only catalog. No deployment performed.

## Mercedes-Benz Vito — 2025 passenger trim matrix added — 2026-12-29

### 2025 model year — six factory passenger versions
- Autohome's current series matrix explicitly lists all six 2025 Fujian Benz Vito (威霆) passenger trims alongside the six 2024 versions: Elite 7/8/9-seat and Business 7/8/9-seat. Source: https://car.autohome.com.cn/config/series/2084.html
- Each exact 2025 Autohome trim page independently identifies the 2025 model-year trim, Fujian Benz manufacturer, MPV body, gasoline + 48V mild hybrid, 2.0T, 170 kW, 370 Nm and 9-speed automatic:
  - Elite 7-seat: https://www.autohome.com.cn/spec/73489/
  - Elite 8-seat: https://www.autohome.com.cn/spec/73490/
  - Elite 9-seat: https://www.autohome.com.cn/spec/73491/
  - Business 7-seat: https://www.autohome.com.cn/spec/73492/
  - Business 8-seat: https://dealer.m.yiche.com/100030352/price_detail_187688.html
  - Business 9-seat: https://www.autohome.com.cn/spec/73494/
- Yiche's authorized Fujian Benz dealer page independently confirms the 2025 Business 8-seat trim, listed 2025-02-01, 170 kW / 370 Nm, gasoline + 48V and 9-speed automatic. Its 386,800 CNY manufacturer MSRP is recorded here as source evidence only; the catalog price field remains `—` for the separate Price Monitor.
- Official Mercedes-Benz China September 2024 Vito brochure confirms the new-generation M254 2.0T, 1,999 cm³, 170 kW / 231 PS, 370 Nm, RWD and 9G-TRONIC; it gives the Elite and Business MSRP groups but does not label the lineup as 2025 model year: https://www.mercedes-benz.com.cn/content/dam/mb-vehicles-data-cn/2024brochure/sep/Mercedes-Benz-Vito.pdf#page=18
- The five Autohome 2025 pages still show 'coming soon' and no official MSRP / listing date. Therefore their `sale_date_label` and all six `price_raw` cells remain `—`; no dates or prices are inferred. The Business 8-seat row alone uses Feb 2025 because the authorized dealer page explicitly gives 2025-02-01.
- Added six 2025 rows to the canonical CSV. All use MHEV, Gasoline-electric hybrid, 1,999 cm³, 170 kW / 231 PS. Electric-machine output, system power, P30, range and LiDAR remain unknown and are not inferred.

### Reconciliation with the previous pending assessment
- The earlier 2026-12-29 note said not to add 2025 because a complete exact matrix was not then established. The current Autohome series matrix plus six exact 2025 trim pages establishes the complete six-version identity and technical matrix; the earlier pending decision is superseded.
- The exact pages still do not establish six distinct release dates or official retail prices. This does not block adding the model-year / powertrain identity records because those fields are explicitly left blank for Price Monitor / source verification.
- 2022 and 2026 model years remain unverified and are not added. Third-party conversions and commercial variants remain excluded.

### Result and validation
- Vito now has 18 rows: 2023 — 6; 2024 — 6; 2025 — 6.
- Six new 2025 records added; no 2023/2024 records changed.
- Canonical CSV only; no deployment performed.
