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

1. **Repeat personal-use vehicle within 12 months:** the general coefficients in points 1 and 2 of section I apply to a vehicle imported for personal use or acquired at the specified federal auction for personal use before 12 months have elapsed from the date of the TPO relating to another vehicle previously imported for personal use or acquired at such an auction by the payer identified in that TPO. This is a separate disqualifying/override rule; do not infer eligibility merely because one of the note 7 alternatives appears to be met.
2. **Early alienation after reduced fee payment:** where a vehicle imported into Russia for personal use was assessed and paid using the personal-use coefficients and that imported vehicle is transferred by the payer to another person's ownership before 12 months have elapsed from the TPO date, the payer must pay the difference up to the amount calculated using the general coefficients in points 1 and 2 of section I. The wording of this top-up rule expressly concerns a vehicle imported into Russia; do not automatically extend it to an auction-acquired vehicle.

The early-alienation rule is a post-payment obligation. It is not proof of eligibility at calculation time and should be recorded as a separate acknowledgement/monitoring item. The repeat-vehicle rule is a calculation-time override and must be checked against the payer's prior vehicle history.

## Required structured input contract

The existing booleans `personalUseConditionsConfirmed` and `personalUseConditionsMet` do not identify which statutory fact was checked or what evidence supports it. They must not be treated as a durable eligibility record.

Each factual item should carry a three-state answer: `confirmed`, `not_confirmed`, or `unknown`. Unknown must never be coerced to true.

| Field | Required data | Purpose |
|---|---|---|
| `payerIsImporterOrAuctionBuyer` | state + evidence reference | Confirms the payer is the importer or qualifying auction buyer |
| `personalUseDeclared` | state + calculation declaration reference/date | Confirms the declaration required by note 7 |
| `registeredToPayerWithin12Months` | state + TPO date and registration date/document, or explicit pending state | Confirms the registration deadline; pending is not confirmed |
| `alternativeGround` | one of the five identifiers above | Makes the statutory alternative explicit |
| `alternativeGroundEvidence` | evidence reference(s) for selected ground | Supports the selected alternative |
| `foreignRelease12MonthPeriodElapsed` | state + release date and calculation submission date, conditional | Required only for the unified/aggregate-payment branch where release was decided outside Russia |
| `repeatVehicleWithin12Months` | state + prior TPO reference/date and prior vehicle acquisition/import type | Applies the note 6 general-coefficient override |
| `earlyAlienationAcknowledgement` | acknowledgement + TPO date + imported-vehicle applicability | Records the separate note 6 post-payment obligation where applicable |

Evidence reference means a document type and identifier or a controlled file reference; do not collect passport numbers or other unnecessary personal data in the calculation record. Retain the evidence category, verification state, and reference only.

## Decision logic

- Any required note 7 item marked `unknown` or `not_confirmed` blocks use of the reduced coefficient. This means eligibility is not established; it does not necessarily prove substantive ineligibility.
- A confirmed negative cumulative condition or confirmed failure of all applicable alternatives selects the general coefficient table.
- Evaluate the note 6 repeat-vehicle rule independently. If it applies, use the general coefficients even if the note 7 fields otherwise appear satisfied.
- Evaluate early alienation separately as a post-payment obligation, and apply it only within the wording and scope of note 6.
- The foreign-release 12-month period is conditional only on the unified/aggregate-payment branch where release was decided outside Russia.
- Future registration deadlines and post-payment obligations must be distinguished from already verified historical facts.
- Reduced coefficients still require the separate technical thresholds in the active ruleset (power and, where applicable, displacement).
- Keep the existing fail-closed behavior until structured eligibility, payer vehicle history, persistence, and evidence review are implemented end-to-end.

## Legal sources

- Government Resolution No. 1291 of 26.12.2013, section I, notes 6 and 7, as amended by Government Resolution No. 1713 of 01.11.2025; official publication of the amendment:  
  https://publication.pravo.gov.ru/document/0001202511010019
- Full amendment text, including the exact wording of notes 6 and 7:  
  https://storage.consultant.ru/site20/202511/01/pp_011125-1713.pdf
- Current consolidated text of Resolution No. 1291 (amendments through 06.02.2026):  
  https://base.garant.ru/70555598/
- Government Resolution No. 89 of 06.02.2026 (does not amend notes 6 or 7):  
  https://www.alta.ru/tamdoc/26ps0089/

**Important:** this document is a technical decomposition of the cited rules. Before enabling reduced coefficients in production, verify the legal wording and every branch against the complete currently effective official text and the actual declaration workflow.
