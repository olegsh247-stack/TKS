# Vehicle catalog data source

The only editable source for the website Catalog is [All_Cars_Chat_Summary.xlsx](./All_Cars_Chat_Summary.xlsx).

- Add, correct, and remove vehicle records in the workbook, not on the website.
- Vehicle data is stored on brand worksheets. The `Пояснения` worksheet is metadata/source notes and is not rendered as vehicle cards.
- The website reads the workbook directly. Do not create or maintain a parallel CSV or JSON catalog.
- After changing the workbook in this repository, the website must be rebuilt/published for the update to appear.
- Keep source URLs in `Пояснения` with brand and model.
