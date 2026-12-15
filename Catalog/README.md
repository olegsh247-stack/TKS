# Vehicle catalog data source

The only editable source for the website Catalog is [All_Cars_Chat_Summary.xlsx](./All_Cars_Chat_Summary.xlsx).

- Add, correct, and remove vehicle records in the workbook, not on the website.
- Brand worksheets contain vehicle records. The service worksheet `Источник` contains source references and must not be rendered as vehicle cards. The legacy service worksheet `Пояснения`, if present, is also excluded.
- The website reads the workbook directly. Do not create or maintain a parallel CSV or JSON catalog.
- The workbook structure is authoritative. Do not rename worksheets, change headers, add columns, or otherwise modify the workbook to satisfy the website.
- The current workbook uses these field names: `Тип`, `ДВС, kW`, `Электро, kW`, and `Электро, kW (30 сек)`. The loader reads these exact headers (with limited legacy aliases where applicable).
- Cards show the fields available in the workbook: brand, model, modification, year/date, body type, engine, power values, range, and price. A field absent from the workbook is not fabricated or shown as an empty placeholder.
- After changing the workbook in this repository, the website must be rebuilt/published for the update to appear.
