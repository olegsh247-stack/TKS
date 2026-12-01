import type { CurrencyRates } from "./types";
import { CHINA_LOGISTICS_CNY } from "./vehiclePricing";

export type ChinaLogisticsCustomsTreatment = "to_eaeu_arrival" | "after_eaeu_arrival" | "not_transport_cost" | "unknown";

export type CustomsValueResult =
  | { status: "calculated"; customsValueRub: number; vehiclePriceRub: number; chinaLogisticsIncluded: boolean; chinaLogisticsRub: number; componentsCny: { vehicle: number; chinaLogistics: number } }
  | { status: "blocked"; reason: string };

/**
 * EAEU Customs Code Article 40(1)(4): transport costs up to the place of arrival
 * on the EAEU customs territory are added to transaction value when not already included.
 * The fixed China logistics line is never included without an explicit route classification.
 */
export function calculateCustomsValue(input: {
  vehiclePriceCny: number;
  chinaLogisticsTreatment: ChinaLogisticsCustomsTreatment;
  rates: CurrencyRates;
}): CustomsValueResult {
  if (!Number.isFinite(input.vehiclePriceCny) || input.vehiclePriceCny <= 0) {
    return { status: "blocked", reason: "Нужна положительная цена автомобиля в CNY." };
  }
  if (input.rates.isEstimate || !Number.isFinite(input.rates.rates.CNY.rubPerUnit) || input.rates.rates.CNY.rubPerUnit <= 0) {
    return { status: "blocked", reason: "Для таможенной стоимости нужен действующий официальный курс ЦБ РФ." };
  }
  if (input.chinaLogisticsTreatment === "unknown") {
    return { status: "blocked", reason: "Уточни, относится ли логистика по Китаю к перевозке автомобиля до места прибытия на таможенную территорию ЕАЭС. Без этого нельзя корректно определить таможенную стоимость." };
  }
  const cnyRate = input.rates.rates.CNY.rubPerUnit;
  const vehiclePriceRub = Math.round(input.vehiclePriceCny * cnyRate * 100) / 100;
  const chinaLogisticsIncluded = input.chinaLogisticsTreatment === "to_eaeu_arrival";
  const chinaLogisticsRub = Math.round(CHINA_LOGISTICS_CNY * cnyRate * 100) / 100;
  return {
    status: "calculated",
    customsValueRub: vehiclePriceRub + (chinaLogisticsIncluded ? chinaLogisticsRub : 0),
    vehiclePriceRub,
    chinaLogisticsIncluded,
    chinaLogisticsRub,
    componentsCny: { vehicle: input.vehiclePriceCny, chinaLogistics: chinaLogisticsIncluded ? CHINA_LOGISTICS_CNY : 0 },
  };
}
