export type P30Resolution = {
  powerKw: number;
  estimated: boolean;
  source: string;
  basis: string;
};

/**
 * Prefer an explicitly documented aggregate 30-minute traction-motor power.
 * If it is absent, use the agreed estimate: aggregate documented peak motor
 * power × 0.45. Peak power must already represent the vehicle's total motor
 * power; front/rear axle values must never be added again.
 */
export function resolveP30Power(input: {
  documentedP30Kw: number | null;
  aggregatePeakMotorPowerKw: number | null;
  source: string;
}): P30Resolution | null {
  if (input.documentedP30Kw !== null &&
      Number.isFinite(input.documentedP30Kw) &&
      input.documentedP30Kw > 0) {
    if (!input.source.trim()) return null;
    return {
      powerKw: Math.round(input.documentedP30Kw * 100) / 100,
      estimated: false,
      source: input.source.trim(),
      basis: "Документированная суммарная максимальная 30-минутная мощность тяговых электродвигателей (P30)",
    };
  }

  if (input.aggregatePeakMotorPowerKw !== null &&
      Number.isFinite(input.aggregatePeakMotorPowerKw) &&
      input.aggregatePeakMotorPowerKw > 0 &&
      input.source.trim()) {
    const powerKw = Math.round(input.aggregatePeakMotorPowerKw * 0.45 * 100) / 100;
    return {
      powerKw,
      estimated: true,
      source: `Оценка по пиковой мощности: ${input.source.trim()}`,
      basis: "Оценочная P30: суммарная пиковая мощность тяговых электродвигателей × 0,45",
    };
  }

  return null;
}
