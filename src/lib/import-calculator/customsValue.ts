import type { CurrencyRates } from "./types";
import { CHINA_LOGISTICS_CNY } from "./vehiclePricing";

export type CustomsValueResult =
  | { status: "calculated"; customsValueRub: number; vehiclePriceRub: number; chinaLogisticsIncluded: false; chinaLogisticsRub: number; componentsCny: { vehicle: number; chinaLogistics: 0 } }
  | { status: "blocked"; reason: string };

/**
 * The agreed TKS calculation treats the fixed 13,000 CNY China logistics
 * charge as a separate total-cost item and excludes it from customs value.
 */
export function calculateCustomsValue(input: {
  vehiclePriceCny: number;
  rates: CurrencyRates;
}): CustomsValueResult {
  if (!Number.isFinite(input.vehiclePriceCny) || input.vehiclePriceCny <= 0) {
    return { status: "blocked", reason: "Нужна положительная цена автомобиля в CNY." };
  }
  if (input.rates.isEstimate || !Number.isFinite(input.rates.rates.CNY.rubPerUnit) || input.rates.rates.CNY.rubPerUnit <= 0) {
    return { status: "blocked", reason: "Для таможенной стоимости нужен действующий официальный курс ЦБ РФ." };
  }
  const cnyRate = input.rates.rates.CNY.rubPerUnit;
  const vehiclePriceRub = Math.round(input.vehiclePriceCny * cnyRate * 100) / 100;
  const chinaLogisticsRub = Math.round(CHINA_LOGISTICS_CNY * cnyRate * 100) / 100;
  return {
    status: "calculated",
    customsValueRub: vehiclePriceRub,
    vehiclePriceRub,
    chinaLogisticsIncluded: false,
    chinaLogisticsRub,
    componentsCny: { vehicle: input.vehiclePriceCny, chinaLogistics: 0 },
  };
}
