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
  const min = input.minimumObservations ?? 3;
  const asOf = Date.parse(input.asOfDate ?? new Date().toISOString());
  const maxAgeMs = (input.maxObservationAgeDays ?? 14) * 24 * 60 * 60 * 1000;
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
