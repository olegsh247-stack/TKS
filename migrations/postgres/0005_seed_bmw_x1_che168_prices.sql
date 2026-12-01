-- Initial source observations for the BMW X1 2022 sDrive20Li test case.
-- Observed on 2026-12-01. The resolver automatically stops using these after 14 days.
INSERT INTO vehicle_price_observations
  (source_name, source_url, observed_at, model_year, modification_key, price_cny, mileage_km)
VALUES
  ('che168.com', 'https://www.che168.com/dealer/123615/58789528.html?offertype=110', '2026-12-01T15:00:00Z', 2022, 'sDrive20Li', 139800, 45000),
  ('che168.com', 'https://www.che168.com/dealer/611572/60349552.html?offertype=110', '2026-12-01T15:00:00Z', 2022, 'sDrive20Li', 153800, 25000),
  ('che168.com', 'https://www.che168.com/dealer/611572/60377176.html?offertype=110', '2026-12-01T15:00:00Z', 2022, 'sDrive20Li', 142000, 25000)
ON CONFLICT (source_url) DO UPDATE SET
  observed_at = EXCLUDED.observed_at,
  price_cny = EXCLUDED.price_cny,
  mileage_km = EXCLUDED.mileage_km;
