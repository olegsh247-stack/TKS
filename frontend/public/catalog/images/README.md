# Catalog vehicle images

- Store optimized WebP files in this directory.
- Use one image per vehicle model, shared by all trims.
- If a model has materially different body styles, use a separate image for each body style and set the corresponding `image` path on those CSV rows.
- Store the relative public path in the CSV `image` column, for example `/catalog/images/byd/seal-06.webp`.
- Leave `image` empty until an image has been checked for model/body-style accuracy and usage rights.
- Prefer manufacturer press/media assets, then Autohome, then other reputable automotive sources.
- Do not commit multi-megabyte originals; resize and compress to WebP before adding.
- Images are presentation-only and must never affect vehicle matching, catalog filters, or customs calculations.
