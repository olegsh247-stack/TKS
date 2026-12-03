import type { CurrencyRates } from "./types";
import type { CustomsPaymentResult } from "./customsDuty";
import type { RecyclingFeeResult } from "./recyclingFee";
import { CHINA_LOGISTICS_CNY, type VehiclePriceResolution } from "./vehiclePricing";

export type ImportCostReport = {
  currency: "RUB"; exchangeRates: CurrencyRates | null; vehiclePriceRub: number | null; vehiclePriceCny: number | null;
  vehiclePriceMethod: "che168_mean" | "manual" | null; vehiclePriceSource: "che168.com" | null;
  vehiclePriceObservationsCount: number | null; vehiclePriceSourceUrls: string[]; vehiclePriceEditable: true;
  chinaLogisticsCny: number; chinaLogisticsRub: number | null;
  customsPaymentsRub: number | null; mandatoryPaymentsRub: number | null; customsBreakdown: CustomsPaymentResult | null;
  recyclingFeeRub: number | null; recyclingFeeBreakdown: RecyclingFeeResult | null; totalEstimatedCostRub: number | null;
  status: "calculated" | "incomplete"; missing: string[];
};

/** China logistics is a separate fixed line; it is not silently folded into the car price or customs value. */
export function buildImportCostReport(input: {
  vehiclePriceCny: number | null; priceResolution?: VehiclePriceResolution | null; rates: CurrencyRates | null;
  customs: CustomsPaymentResult | null; recyclingFee: RecyclingFeeResult | null;
}): ImportCostReport {
  const missing: string[] = [];
  const ratesUsable = input.rates !== null && input.rates.isEstimate === false &&
    Number.isFinite(input.rates.rates.CNY.rubPerUnit) && input.rates.rates.CNY.rubPerUnit > 0;
  const vehiclePriceRub = input.vehiclePriceCny !== null && Number.isFinite(input.vehiclePriceCny) && input.vehiclePriceCny > 0 && ratesUsable
    ? Math.round(input.vehiclePriceCny * (input.rates as CurrencyRates).rates.CNY.rubPerUnit * 100) / 100 : null;
  const chinaLogisticsRub = ratesUsable
    ? Math.round(CHINA_LOGISTICS_CNY * (input.rates as CurrencyRates).rates.CNY.rubPerUnit * 100) / 100 : null;
  if (input.vehiclePriceCny === null || !Number.isFinite(input.vehiclePriceCny) || input.vehiclePriceCny <= 0) missing.push("Стоимость автомобиля");
  if (!ratesUsable) missing.push("Официальный курс ЦБ РФ на дату расчёта");
  if (input.customs?.status !== "calculated") missing.push("Таможенные платежи");
  if (input.recyclingFee?.status !== "calculated") missing.push("Утилизационный сбор");
  const customsPaymentsRub = input.customs?.status === "calculated" ? input.customs.totalCustomsRub : null;
  const recyclingFeeRub = input.recyclingFee?.status === "calculated" ? input.recyclingFee.amountRub : null;
  const complete = missing.length === 0;
  const priceResolution = input.priceResolution ?? null;
  return { currency: "RUB", exchangeRates: input.rates, vehiclePriceRub, vehiclePriceCny: input.vehiclePriceCny,
    vehiclePriceMethod: priceResolution?.status === "estimated" ? "che168_mean" : priceResolution?.status === "manual" ? "manual" : null,
    vehiclePriceSource: priceResolution?.status === "estimated" ? "che168.com" : null,
    vehiclePriceObservationsCount: priceResolution?.status === "estimated" ? priceResolution.observationsCount : null,
    vehiclePriceSourceUrls: priceResolution?.status === "estimated" ? priceResolution.sourceUrls : [],
    vehiclePriceEditable: true,
    chinaLogisticsCny: CHINA_LOGISTICS_CNY, chinaLogisticsRub, customsPaymentsRub,
    mandatoryPaymentsRub: complete ? (customsPaymentsRub as number) + (recyclingFeeRub as number) : null,
    customsBreakdown: input.customs, recyclingFeeRub, recyclingFeeBreakdown: input.recyclingFee,
    totalEstimatedCostRub: complete ? (vehiclePriceRub as number) + (chinaLogisticsRub as number) + (customsPaymentsRub as number) + (recyclingFeeRub as number) : null,
    status: complete ? "calculated" : "incomplete", missing };
}
