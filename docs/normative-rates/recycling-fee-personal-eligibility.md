# Eligibility for the reduced personal-use recycling fee

**Legal control date:** 2026-12-01  
**Ruleset:** `RECYCLING_FEE_PERSONAL`  
**Status:** implementation specification; not a legal determination for an individual vehicle.

## Legal structure

The reduced personal-use coefficient is governed by section I of the vehicle recycling-fee coefficient list approved by Government Resolution No. 1291, principally notes 6 and 7, as amended by Resolution No. 1713 of 01.11.2025.

The current consolidated text of Resolution No. 1291 is amended through Resolution No. 89 of 06.02.2026. Resolution No. 89 changes a payment deadline for certain major manufacturers; it does not amend notes 6 or 7 or the M1 personal-use eligibility test.

### Cumulative requirements under note 7

All of the following must be met:

1. The vehicle was imported into the Russian Federation, or acquired at an open auction conducted by the Federal Property Management Agency or its territorial bodies, by the recycling-fee payer.
2. In the recycling-fee calculation, that payer stated that the vehicle is intended for personal use.
3. The vehicle is registered to that payer within 12 months from the date of the customs receipt order (TPO).
4. At least one of the five alternative legal grounds below is satisfied.

### Alternative legal grounds — one must be satisfied

- **Unified rates / aggregate customs payment:** customs duties and taxes for the imported vehicle were paid at unified rates or as an aggregate customs payment under Chapter 37 of the EAEU Customs Code. If the release decision was made by a customs authority outside the Russian Federation, at least 12 months must elapse between the release date and the date the recycling-fee calculation is submitted.
- **First qualifying auction purchase:** the payer acquired the vehicle at the specified federal auction, provided that the payer had not previously acquired a vehicle at such auctions and/or imported another vehicle into Russia for personal use.
- **Repeat qualifying auction purchase after the waiting period:** the payer acquired the vehicle at the specified federal auction after 12 months had elapsed from the date of the TPO relating to another vehicle previously acquired by that payer at such auctions and/or previously imported by that payer into Russia for personal use.
- **Permanent-resettlement exemption:** the vehicle is imported by an individual recognized as having permanently resettled to Russia, with exemption from customs duties and taxes under paragraph 6 of Annex 3 to EEC Council Decision No. 107 of 20.12.2017.
- **Family member of a State Programme participant:** the vehicle is imported into Russia by a family member of a participant in the State Programme for Assistance to Voluntary Resettlement to Russia of Compatriots Living Abroad.

The first cumulative requirement (who imported/acquired the vehicle), the declaration, registration deadline, and one selected alternative are separate checks. The alternatives must not be collapsed into a single generic “personal import” boolean.

## Separate restrictions and subsequent obligations under note 6

Note 6 contains two additional rules which must be evaluated separately from the note 7 eligibility test:

1. **Repeat personal-use vehicle within 12 months:** the general coefficients in points 1 and 2 of section I apply to a vehicle imported for personal use or acquired at the specified federal auction for personal use before 12 months have elapsed from the date of the TPO relating to another vehicle previously imported for personal use or acquired at such an auction by the payer identified in that TPO. The interval is evaluated against the current vehicle's import/acquisition date, not the current vehicle's later TPO date. This is a separate disqualifying/override rule; do not infer eligibility merely because one of the note 7 alternatives appears to be met.
2. **Early alienation after reduced fee payment:** where a vehicle imported into Russia for personal use was assessed and paid using the personal-use coefficients and that imported vehicle is transferred by the payer to another person's ownership before 12 months have elapsed from the TPO date, the payer must pay the difference up to the amount calculated using the general coefficients in points 1 and 2 of section I. The wording of this top-up rule expressly concerns a vehicle imported into Russia; do not automatically extend it to an auction-acquired vehicle.

The early-alienation rule is a post-payment obligation. It is not proof of eligibility at calculation time and should be recorded as a separate acknowledgement/monitoring item. The repeat-vehicle rule is a calculation-time override and must be checked against the payer's prior vehicle history.

## Implemented structured input contract

The two legacy booleans `personalUseConditionsConfirmed` and `personalUseConditionsMet` have been replaced in the calculation layer by `personalUseEligibility`.

### Facts and evidence

Each factual status is one of:
- `confirmed` — the condition is established;
- `not_confirmed` — the condition is affirmatively not met;
- `unknown` — evidence is missing or inconclusive.

A confirmed fact must have a traceable evidence reference. An evidence reference contains only a document type and a controlled reference; do not store passport numbers or unnecessary personal data.

| Field | Meaning |
|---|---|
| `acquisitionType` | `import` or `federal_auction` (only the specified Federal Property Management Agency auction) |
| `acquisitionDate` + `acquisitionEvidence` | Date and documentary reference for the current import into Russia or qualifying auction purchase |
| `tpoDate` + `currentTpoReference` | Date and reference of the customs receipt order relating to the current vehicle |
| `registrationDate` | Actual registration date to the payer; missing/pending registration does not establish eligibility |
| `payerIsAcquirer` + `payerEvidence` | Confirms that the payer is the importer or qualifying auction buyer |
| `personalUseDeclared` + `personalUseDeclarationEvidence` | Confirms the declaration of intended personal use in the recycling-fee calculation |
| `registrationEvidence` | Evidence that the vehicle was registered to the payer within 12 months from the TPO |
| `alternativeGround` + `alternativeEvidence` | Explicitly selects and evidences one of the five statutory alternatives |
| `history.complete` + `history.evidence` | Confirms that the payer's prior personal-use vehicle history is complete |
| `history.previousVehicles[]` | Prior personal-use vehicles with acquisition type, TPO date, and TPO reference |

### Alternative-ground contract

- `unified_customs_payment`: `customsPaymentMethod` is `unified_rates` or `aggregate_payment`, and `paymentConfirmed` must confirm actual payment; `releaseAuthority` is `russian_customs`, `foreign_customs`, or `unknown`; a foreign release requires `releaseDate`.
- `first_auction_purchase`: current acquisition type must be `federal_auction` and the purchase must be at the specified Federal Property Management Agency auction and the complete prior-vehicle history must contain no previous personal-use import or auction purchase.
- `repeat_auction_purchase`: current acquisition type must be `federal_auction` and the purchase must be at the specified Federal Property Management Agency auction and the purchase date must be at least 12 months after the latest prior personal-use vehicle's TPO.
- `permanent_resettlement_exemption`: current acquisition must be an import and the exemption under paragraph 6 of Annex 3 to EEC Council Decision No. 107 must be confirmed.
- `state_program_family_member`: current acquisition must be an import and the family-member status must be confirmed.

The date used for the foreign-release waiting period is the **calculation submission date**, not the recycling-fee payment date. These dates are separate inputs.

## Decision logic

- Any required fact or evidence reference that is `unknown` or missing blocks the reduced coefficient. This means eligibility is not established; it does not necessarily prove substantive ineligibility.
- A confirmed negative cumulative condition or a confirmed failure of the selected alternative makes the payer ineligible for the reduced coefficient; the general coefficient table is used.
- The complete prior-vehicle history is required independently of the selected alternative. If history is incomplete, the calculation cannot rule out the note 6 override.
- The note 6 repeat-vehicle restriction is evaluated independently. The 12-month interval is measured from the prior vehicle's TPO to the current vehicle's import/acquisition date; the current vehicle's later TPO date does not replace its import/acquisition date. If the current vehicle is imported or acquired before the full 12 months have elapsed, the general coefficients override the reduced treatment.
- The early-alienation rule is separate. The result flags it as applicable only when the reduced coefficient is actually used for an imported vehicle; the legal top-up rule is not extended to auction-acquired vehicles.
- A missing registration date is not treated as proof of compliance. The current implementation fails closed until registration within the 12-month period is evidenced.
- The technical power/displacement thresholds are checked only after the legal eligibility result. Meeting the legal conditions alone does not qualify a vehicle outside the reduced technical bands.

The calculation layer is now structured and fail-closed. Code validates that evidence references are present and non-empty; it does not inspect the underlying documents or independently establish that a history source is complete. Evidence storage, completeness of the payer's history, and end-to-end evidence verification are not yet backed by persistence or an interface; those remain outside this code-only stage.
  
## Legal sources

- Government Resolution No. 1291 of 26.12.2013, section I, notes 6 and 7, as amended by Government Resolution No. 1713 of 01.11.2025; official publication of the amendment:  
  https://publication.pravo.gov.ru/document/0001202511010019
- Full amendment text, including the exact wording of notes 6 and 7:  
  https://storage.consultant.ru/site20/202511/01/pp_011125-1713.pdf
- Current consolidated text of Resolution No. 1291 (amendments through 06.02.2026):  
  https://base.garant.ru/70555598/
- Government Resolution No. 89 of 06.02.2026 (does not amend notes 6 or 7):  
  https://www.alta.ru/tamdoc/26ps0089/

**Important:** this document is a technical decomposition of the cited rules. Before applying reduced coefficients in a calculation, verify the legal wording and every condition against the complete currently effective official text and the user's supporting documents.
