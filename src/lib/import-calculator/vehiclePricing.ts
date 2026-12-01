import { query } from "./database";

export const CHINA_LOGISTICS_CNY = 13_000;
export const VEHICLE_PRICE_SOURCE = "che168.com" as const;

export type Che168PriceObservation = {
  sourceUrl: string;
  observedAt: string;
  modelYear: number;
  modificationKey: string;
  priceCny: number;
  mileageKm: number | null;
};

type VehiclePriceObservationRow = {
  source_url: string; observed_at: Date | string; model_year: number;
  modification_key: string; price_cny: number | string; mileage_km: number | null;
};

export async function loadChe168PriceObservations(modelYear: number, modificationKey: string): Promise<Che168PriceObservation[]> {
  const result = await query<VehiclePriceObservationRow>(
    `SELECT source_url, observed_at, model_year, modification_key, price_cny, mileage_km
     FROM vehicle_price_observations
     WHERE source_name = 'che168.com' AND model_year = $1
       AND lower(modification_key) = lower($2)
       AND observed_at >= now() - interval '14 days'
     ORDER BY observed_at DESC`,
    [modelYear, modificationKey.trim()],
  );
  return result.rows.map((row) => ({
    sourceUrl: row.source_url,
    observedAt: row.observed_at instanceof Date ? row.observed_at.toISOString() : row.observed_at,
    modelYear: row.model_year,
    modificationKey: row.modification_key,
    priceCny: Number(row.price_cny),
    mileageKm: row.mileage_km,
  }));
}

export type VehiclePriceResolution =
  | { status: "estimated"; amountCny: number; method: "che168_mean"; observationsCount: number; source: typeof VEHICLE_PRICE_SOURCE; sourceUrls: string[]; observedAt: string; editable: true }
  | { status: "manual_required"; amountCny: null; method: "manual"; reason: string; editable: true }
  | { status: "manual"; amountCny: number; method: "manual"; editable: true };

/** Uses only exact model-year and engine-modification matches; trim labels are not part of the key. */
export function resolveVehiclePrice(input: {
  modelYear: number;
  modificationKey: string;
  observations: Che168PriceObservation[];
  manualPriceCny?: number | null;
  minimumObservations?: number;
  asOfDate?: string;
  maxObservationAgeDays?: number;
}): VehiclePriceResolution {
  if (input.manualPriceCny != null) {
    if (!Number.isFinite(input.manualPriceCny) || input.manualPriceCny <= 0) throw new Error("Manual vehicle price must be a positive CNY amount.");
    return { status: "manual", amountCny: input.manualPriceCny, method: "manual", editable: true };
  }
  const min = Math.max(3, Math.trunc(input.minimumObservations ?? 3));
  const asOf = Date.parse(input.asOfDate ?? new Date().toISOString());
  const maxAgeDays = input.maxObservationAgeDays ?? 14;
  if (!Number.isFinite(asOf) || !Number.isFinite(maxAgeDays) || maxAgeDays <= 0) {
    return { status: "manual_required", amountCny: null, method: "manual", reason: "Не задан корректный период актуальности ценовых объявлений.", editable: true };
  }
  const maxAgeMs = maxAgeDays * 24 * 60 * 60 * 1000;
  const seen = new Set<string>();
  const exact = input.observations.filter((item) => {
    const observedAt = Date.parse(item.observedAt);
    let isChe168 = false;
    try { isChe168 = new URL(item.sourceUrl).hostname === "che168.com" || new URL(item.sourceUrl).hostname.endsWith(".che168.com"); } catch { /* invalid source URL */ }
    if (!isChe168 || seen.has(item.sourceUrl)) return false;
    seen.add(item.sourceUrl);
    return item.modelYear === input.modelYear &&
      item.modificationKey.trim().toLowerCase() === input.modificationKey.trim().toLowerCase() &&
      Number.isFinite(item.priceCny) && item.priceCny > 0 &&
      Number.isFinite(observedAt) && observedAt <= asOf && asOf - observedAt <= maxAgeMs;
  });
  if (exact.length < min) {
    return { status: "manual_required", amountCny: null, method: "manual",
      reason: "Для средней цены нужно не менее " + min + " актуальных объявлений Che168 по точной модификации; найдено " + exact.length + ".", editable: true };
  }
  const mean = exact.reduce((sum, item) => sum + item.priceCny, 0) / exact.length;
  return { status: "estimated", amountCny: Math.round(mean * 100) / 100, method: "che168_mean",
    observationsCount: exact.length, source: VEHICLE_PRICE_SOURCE, sourceUrls: exact.map((item) => item.sourceUrl),
    observedAt: exact.map((item) => item.observedAt).sort().at(-1) as string, editable: true };
}
