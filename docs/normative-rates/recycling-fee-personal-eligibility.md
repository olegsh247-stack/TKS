# Eligibility for the reduced personal-use recycling fee

**Legal control date:** 2026-12-01  
**Ruleset:** `RECYCLING_FEE_PERSONAL`  
**Status:** implementation specification; not a legal determination for an individual vehicle.

## Why the current two flags are insufficient

The calculator currently receives only `personalUseConditionsConfirmed` and
`personalUseConditionsMet`. These booleans hide which statutory condition was checked,
which alternative legal basis applies, and what evidence supports the answer. They must not
be treated as a durable eligibility record.

## Statutory test

Under note 7 to section I of the recycling-fee coefficient list, approved by Government
Resolution No. 1291 (as amended by Resolution No. 1713 of 01.11.2025), the reduced
personal-use treatment requires the following cumulative elements:

1. The vehicle was imported into the Russian Federation (or acquired at the specified
   Federal Property Management Agency auction) by the recycling-fee payer.
2. The payer stated in the recycling-fee calculation that the vehicle is intended for
   personal use.
3. The vehicle is registered to that payer within 12 months from the date of the customs
   receipt order.
4. At least one of the statutory alternative grounds below is satisfied.

### Alternative legal grounds — one must be selected

- **Unified rates / aggregate customs payment:** customs duties and taxes were paid at
  unified rates or as an aggregate customs payment under EAEU Customs Code Chapter 37.
  If the release decision was made by a customs authority outside the Russian Federation,
  at least 12 months must have elapsed between release and submission of the recycling-fee
  calculation.
- **First qualifying auction purchase:** the payer acquired the vehicle at the specified
  federal auction and had not previously acquired at such auctions or imported another
  vehicle for personal use.
- **Repeat auction purchase after the waiting period:** the payer acquired the vehicle at
  the specified federal auction after 12 months had elapsed from the customs receipt order
  for the previous personal-use vehicle imported or acquired at such an auction.
- **Permanent-resettlement exemption:** the vehicle is imported by a person recognized as
  having permanently resettled to Russia, with the applicable exemption under paragraph 6
  of Annex 3 to EEC Council Decision No. 107.
- **State resettlement programme family member:** the vehicle is imported by a family
  member of a participant in the State Programme for Assistance to Voluntary Resettlement
  to Russia of Compatriots Living Abroad.

The reduced coefficient is also subject to the separate 12-month alienation rule: if the
payer transfers ownership to another person before 12 months have elapsed from the customs
receipt order, the recycling fee is recalculated to the applicable general level and the
difference becomes payable. This is a post-calculation obligation and must be shown as a
warning/undertaking, not silently treated as a condition already proven at calculation time.

## Required structured input contract

Replace the two legacy booleans with a structured declaration. Each factual item must carry
a three-state answer: `confirmed`, `not_confirmed`, or `unknown`. Unknown must never be
coerced to true.

| Field | Required data | Purpose |
|---|---|---|
| `payerIsImporterOrAuctionBuyer` | state + evidence reference | Confirms the payer is the person who imported/acquired the vehicle |
| `personalUseDeclared` | state + declaration reference/date | Confirms the statement in the recycling-fee calculation |
| `registeredToPayerWithin12Months` | state + registration date/document, or explicit pending undertaking | Confirms registration deadline; pending is not the same as confirmed |
| `alternativeGround` | one of the five identifiers above | Makes the statutory alternative explicit |
| `alternativeGroundEvidence` | evidence reference(s) for selected ground | Supports the selected alternative |
| `foreignRelease12MonthPeriodElapsed` | state + release date, conditional | Required only for the foreign customs release branch |
| `noEarlyAlienationUndertaking` | explicit acknowledgement + date | Records the 12-month post-payment restriction |

Evidence reference means a document type and identifier or a controlled file reference; do
not collect passport numbers or other unnecessary personal data in the calculation record.
The calculator should retain the evidence category, verification state, and reference only.

## Decision logic

- Any required item marked `unknown` or `not_confirmed` blocks the reduced personal-use
  coefficient. It must not be interpreted as proof that the vehicle is ineligible; show
  that eligibility is not established.
- A confirmed negative statutory condition selects the general coefficient table.
- The selected alternative must be internally consistent. For example,
  `foreignRelease12MonthPeriodElapsed` is mandatory only for the unified/aggregate-payment
  branch when release occurred outside Russia.
- The future registration deadline and the no-early-alienation undertaking must be
  distinguished from already verified historical facts.
- Reduced coefficients still require the separate technical thresholds in the active
  ruleset (power and, where applicable, displacement).
- Keep the existing fail-closed behavior until the structured form, persistence, and
  evidence review are implemented end-to-end.

## Legal source

- Government Resolution No. 1291 of 26.12.2013, section I, notes 6 and 7, as amended by
  Government Resolution No. 1713 of 01.11.2025:
  https://publication.pravo.gov.ru/document/0001202511010019
- The amendment text and the full list of alternative grounds:
  https://sudact.ru/law/postanovlenie-pravitelstva-rf-ot-01112025-n-1713/

**Important:** this document is a technical decomposition of the cited rule. Before enabling
reduced coefficients in production, the legal wording and every branch must be checked
against the complete currently effective official text and the actual declaration workflow.
