import type { CurrencyRates } from "./types";
import type { CustomsPaymentResult } from "./customsDuty";
import type { RecyclingFeeResult } from "./recyclingFee";
import { CHINA_LOGISTICS_CNY } from "./vehiclePricing";

export type ImportCostReport = {
  currency: "RUB"; vehiclePriceRub: number | null; vehiclePriceCny: number | null;
  chinaLogisticsCny: number; chinaLogisticsRub: number | null;
  customsPaymentsRub: number | null; customsBreakdown: CustomsPaymentResult | null;
  recyclingFeeRub: number | null; totalEstimatedCostRub: number | null;
  status: "calculated" | "incomplete"; missing: string[];
};

/** China logistics is a separate fixed line; it is not silently folded into the car price or customs value. */
export function buildImportCostReport(input: {
  vehiclePriceCny: number | null; rates: CurrencyRates | null;
  customs: CustomsPaymentResult | null; recyclingFee: RecyclingFeeResult | null;
}): ImportCostReport {
  const missing: string[] = [];
  const ratesUsable = input.rates !== null && input.rates.isEstimate === false;
  const vehiclePriceRub = input.vehiclePriceCny !== null && ratesUsable
    ? Math.round(input.vehiclePriceCny * (input.rates as CurrencyRates).rates.CNY.rubPerUnit * 100) / 100 : null;
  const chinaLogisticsRub = ratesUsable
    ? Math.round(CHINA_LOGISTICS_CNY * (input.rates as CurrencyRates).rates.CNY.rubPerUnit * 100) / 100 : null;
  if (input.vehiclePriceCny === null) missing.push("Стоимость автомобиля");
  if (!ratesUsable) missing.push("Официальный курс ЦБ РФ на дату расчёта");
  if (input.customs?.status !== "calculated") missing.push("Таможенные платежи");
  if (input.recyclingFee?.status !== "calculated") missing.push("Утилизационный сбор");
  const customsPaymentsRub = input.customs?.status === "calculated" ? input.customs.totalCustomsRub : null;
  const recyclingFeeRub = input.recyclingFee?.status === "calculated" ? input.recyclingFee.amountRub : null;
  const complete = missing.length === 0;
  return { currency: "RUB", vehiclePriceRub, vehiclePriceCny: input.vehiclePriceCny,
    chinaLogisticsCny: CHINA_LOGISTICS_CNY, chinaLogisticsRub, customsPaymentsRub,
    customsBreakdown: input.customs, recyclingFeeRub,
    totalEstimatedCostRub: complete ? (vehiclePriceRub as number) + (chinaLogisticsRub as number) + (customsPaymentsRub as number) + (recyclingFeeRub as number) : null,
    status: complete ? "calculated" : "incomplete", missing };
}
