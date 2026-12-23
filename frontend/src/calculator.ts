import utilizationCsv from "./generated/utilization-m1-2026-general.csv?raw";

const SCALE = 1_000_000_000_000n;
const POWER_TO_PS = 1.35962;

export type CalculatorInput = {
  category: "M1" | "N1" | "";
  powertrain: string;
  price: string;
  currency: string;
  rates: Record<string, string>;
  manufactureDate: string;
  modelStartYear: string;
  customsDate: string;
  engineDisplacementCc: string;
  iceKw: string;
  frontMotorKw: string;
  rearMotorKw: string;
  electricPowerPs: string;
  vehicleMassKg: string;
  tariffCode: string;
  erevSeriesConfirmed: boolean;
};

export type CalculatorResult = {
  status: "ready" | "needs-input" | "blocked" | "needs-review";
  message: string;
  method?: "unified" | "electric" | "n1-pending";
  priceRub?: bigint;
  customsFee?: bigint;
  unifiedPayment?: bigint;
  importDuty?: bigint;
  excise?: bigint;
  vat?: bigint;
  recyclingFee?: bigint;
  totalPayments?: bigint;
  calculatedPowerKw?: number;
  isElectricRoute?: boolean;
  requiresReview?: boolean;
};

function decimal(value: string | number): bigint | null {
  const normalized = String(value).trim().replace(/\s/g, "").replace(",", ".");
  const match = normalized.match(/^([+-]?)(\d+)(?:\.(\d+))?$/);
  if (!match) return null;
  const fraction = (match[3] ?? "").padEnd(12, "0").slice(0, 12);
  const magnitude = BigInt(match[2]) * SCALE + BigInt(fraction || "0");
  return match[1] === "-" ? -magnitude : magnitude;
}

function multiply(a: bigint, b: bigint): bigint {
  return (a * b) / SCALE;
}

function divide(a: bigint, b: bigint): bigint | null {
  return b === 0n ? null : (a * SCALE) / b;
}

function parseNumber(value: string): number | null {
  if (!value || value === "—" || value === "-") return null;
  const parsed = Number(value.replace(",", ".").replace(/[^0-9.]/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

function addYears(date: string, years: number): string {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCFullYear(value.getUTCFullYear() + years);
  return value.toISOString().slice(0, 10);
}

function ageFlags(manufactureDate: string, customsDate: string) {
  const moreThan3 = customsDate > addYears(manufactureDate, 3);
  const moreThan5 = customsDate > addYears(manufactureDate, 5);
  return { moreThan3, moreThan5 };
}

type CustomsFeeBracket = { maxRub: number | null; feeRub: number };
const CUSTOMS_FEE_SCHEDULES: Array<{ from: string; to: string; brackets: CustomsFeeBracket[] }> = [
  { from: "2024-01-01", to: "2024-12-31", brackets: [
    { maxRub: 200000, feeRub: 775 }, { maxRub: 450000, feeRub: 1550 },
    { maxRub: 1200000, feeRub: 3100 }, { maxRub: 2700000, feeRub: 8530 },
    { maxRub: 4200000, feeRub: 12000 }, { maxRub: 5500000, feeRub: 15500 },
    { maxRub: 7000000, feeRub: 20000 }, { maxRub: null, feeRub: 30000 },
  ] },
  { from: "2025-01-01", to: "2025-12-31", brackets: [
    { maxRub: 200000, feeRub: 1067 }, { maxRub: 450000, feeRub: 2134 },
    { maxRub: 1200000, feeRub: 4269 }, { maxRub: 2700000, feeRub: 11746 },
    { maxRub: 4200000, feeRub: 16524 }, { maxRub: 5500000, feeRub: 21344 },
    { maxRub: 7000000, feeRub: 27540 }, { maxRub: null, feeRub: 30000 },
  ] },
  { from: "2026-01-01", to: "2026-12-31", brackets: [
    { maxRub: 200000, feeRub: 1231 }, { maxRub: 450000, feeRub: 2462 },
    { maxRub: 1200000, feeRub: 4924 }, { maxRub: 2700000, feeRub: 13541 },
    { maxRub: 4200000, feeRub: 18465 }, { maxRub: 5500000, feeRub: 21344 },
    { maxRub: 10000000, feeRub: 49240 }, { maxRub: null, feeRub: 73860 },
  ] },
];

function getCustomsFee(priceRub: bigint, customsDate: string): bigint | null {
  const schedule = CUSTOMS_FEE_SCHEDULES.find((item) => customsDate >= item.from && customsDate <= item.to);
  if (!schedule) return null;
  const bracket = schedule.brackets.find((item) => item.maxRub === null || priceRub <= decimal(item.maxRub)!);
  return bracket ? decimal(bracket.feeRub) : null;
}

type MatrixRow = {
  vehicleClass: string;
  engineMin: number;
  engineMinExclusive: boolean;
  engineMax: number;
  powerMin: number;
  powerMinExclusive: boolean;
  powerMax: number;
  coefficientNew: number;
  coefficientOver3: number;
};

function parseMatrix(): MatrixRow[] {
  const [headerLine = "", ...lines] = utilizationCsv.trim().split(/\r?\n/);
  const headers = headerLine.split(",");
  const index = (name: string) => headers.indexOf(name);
  return lines.map((line) => {
    const cells = line.split(",");
    const engine = cells[index("engine_cc_range")] ?? "";
    const power = cells[index("power_kw_range")] ?? "";
    let engineMin = 0;
    let engineMax = Number.POSITIVE_INFINITY;
    let engineMinExclusive = false;
    if (engine.startsWith("≤")) engineMax = Number(engine.slice(1));
    else if (engine.startsWith(">")) {
      const parts = engine.slice(1).split("–");
      engineMin = Number(parts[0]);
      engineMinExclusive = true;
      if (parts[1]) engineMax = Number(parts[1]);
    }
    let powerMin = 0;
    let powerMax = Number.POSITIVE_INFINITY;
    let powerMinExclusive = false;
    if (power.endsWith("+")) powerMin = Number(power.slice(0, -1));
    else {
      const parts = power.split("–");
      powerMin = Number(parts[0]);
      powerMax = Number(parts[1]);
    }
    return {
      vehicleClass: cells[index("vehicle_class")] ?? "",
      engineMin,
      engineMinExclusive,
      engineMax,
      powerMin,
      powerMinExclusive,
      powerMax,
      coefficientNew: Number(cells[index("coefficient_new")]),
      coefficientOver3: Number(cells[index("coefficient_over_3_years")]),
    };
  });
}

const utilizationMatrix = parseMatrix();

function annualM1Coefficient(base2026: number, year: number): number | null {
  if (year < 2025) return null;
  const effectiveYear = Math.min(year, 2030);
  const factor = effectiveYear < 2026
    ? 1 / Math.pow(1.2, 2026 - effectiveYear)
    : Math.pow(1.1, effectiveYear - 2026);
  return Math.round((base2026 * factor + Number.EPSILON) * 100) / 100;
}

function matrixCoefficient(isElectric: boolean, engineCc: number, powerKw: number, over3: boolean, year: number): number | null {
  const vehicleClass = isElectric ? "BEV_OR_SERIES_HYBRID" : "ICE_OR_OTHER_HYBRID";
  const row = utilizationMatrix.find((item) =>
    item.vehicleClass === vehicleClass
    && (isElectric || (engineMinMatches(item, engineCc)))
    && powerKw >= item.powerMin
    && powerKw <= item.powerMax,
  );
  if (!row) return null;
  // Annual M1 columns in Decree 1291: 2025 = 2026 / 1.2;
  // 2027–2030 = annual 10% indexation, rounded to two decimals.
  const base2026 = over3 ? row.coefficientOver3 : row.coefficientNew;
  return annualM1Coefficient(base2026, year);
}

function engineMinMatches(row: MatrixRow, engineCc: number): boolean {
  return row.engineMinExclusive
    ? engineCc > row.engineMin && engineCc <= row.engineMax
    : engineCc >= row.engineMin && engineCc <= row.engineMax;
}

function recyclingCoefficient(
  isElectric: boolean,
  engineCc: number,
  powerKw: number,
  over3: boolean,
  customsDate: string,
  powertrain: string,
): number | null {
  const year = Number(customsDate.slice(0, 4));

  // Before 01.10.2024 the previous personal-use rows remained applicable.
  // The revised annual table has no personal M1 coefficients for the rest of 2024.
  if (year === 2024) {
    if (customsDate < "2024-10-01" && (powertrain === "BEV" || powertrain === "ICEV") && (powertrain === "BEV" || engineCc <= 3000)) {
      return over3 ? 0.26 : 0.17;
    }
    return null;
  }

  // From 2025 personal-use coefficients are present in each annual column.
  if (year >= 2025 && isElectric && powerKw <= 58.84) return over3 ? 0.26 : 0.17;
  if (year >= 2025 && !isElectric && powerKw <= 117.68 && engineCc <= 3000) return over3 ? 0.26 : 0.17;

  return matrixCoefficient(isElectric, engineCc, powerKw, over3, year);
}

type N1MassBandRates = { upTo2500: [number, number]; upTo3500: [number, number]; upTo5000: [number, number] };
const N1_RECYCLING_RATES: Record<number, N1MassBandRates> = {
  2024: { upTo2500: [5.07, 7.36], upTo3500: [5.46, 7.94], upTo5000: [5.71, 8.5] },
  2025: { upTo2500: [5.57, 8.1], upTo3500: [6, 8.73], upTo5000: [6.28, 9.35] },
  2026: { upTo2500: [6.13, 8.91], upTo3500: [6.6, 9.61], upTo5000: [6.91, 10.29] },
  2027: { upTo2500: [6.74, 9.8], upTo3500: [7.26, 10.57], upTo5000: [7.6, 11.31] },
  2028: { upTo2500: [7.42, 10.78], upTo3500: [7.99, 11.62], upTo5000: [8.36, 12.44] },
  2029: { upTo2500: [8.16, 11.85], upTo3500: [8.79, 12.79], upTo5000: [9.2, 13.69] },
  2030: { upTo2500: [8.97, 13.04], upTo3500: [9.67, 14.06], upTo5000: [10.12, 15.06] },
};

function n1RecyclingCoefficient(massKg: number, over3: boolean, year: number): number | null {
  const rates = N1_RECYCLING_RATES[Math.min(year, 2030)];
  if (!rates || year < 2024) return null;
  const band = massKg <= 2500 ? rates.upTo2500 : massKg <= 3500 ? rates.upTo3500 : rates.upTo5000;
  return band[over3 ? 1 : 0];
}

function unifiedRate(priceEuro: bigint, engineCc: number, moreThan3: boolean, moreThan5: boolean): bigint | null {
  if (moreThan3) {
    const rate = moreThan5
      ? engineCc <= 1000 ? 3.0 : engineCc <= 1500 ? 3.2 : engineCc <= 1800 ? 3.5 : engineCc <= 2300 ? 4.8 : engineCc <= 3000 ? 5.0 : 5.7
      : engineCc <= 1000 ? 1.5 : engineCc <= 1500 ? 1.7 : engineCc <= 1800 ? 2.5 : engineCc <= 2300 ? 2.7 : engineCc <= 3000 ? 3.0 : 3.6;
    return multiply(decimal(engineCc)!, decimal(rate)!);
  }
  const bands = [
    { max: decimal(8500)!, percent: 54, minPerCc: 2.5 },
    { max: decimal(16700)!, percent: 48, minPerCc: 3.5 },
    { max: decimal(42300)!, percent: 48, minPerCc: 5.5 },
    { max: decimal(84500)!, percent: 48, minPerCc: 7.5 },
    { max: decimal(169000)!, percent: 48, minPerCc: 15 },
    { max: null, percent: 48, minPerCc: 20 },
  ];
  const band = bands.find((item) => item.max === null || priceEuro <= item.max);
  if (!band) return null;
  const percentage = multiply(priceEuro, decimal(band.percent / 100)!);
  const minimum = multiply(decimal(engineCc)!, decimal(band.minPerCc)!);
  return percentage > minimum ? percentage : minimum;
}

const EXCISE_RATES_BY_YEAR: Record<number, number[]> = {
  // НК РФ, статья 193: ставки на 1 л.с. (0,75 кВт).
  2023: [0, 55, 531, 869, 1482, 1534, 1584],
  2024: [0, 57, 552, 904, 1541, 1595, 1647],
  2025: [0, 59, 574, 940, 1603, 1659, 1713],
  2026: [0, 64, 613, 1004, 1711, 1771, 1829],
  2027: [0, 67, 638, 1044, 1779, 1842, 1902],
  2028: [0, 70, 664, 1086, 1850, 1916, 1978],
};

function exciseRate(powerPs: number, customsDate: string): number | null {
  const rates = EXCISE_RATES_BY_YEAR[Number(customsDate.slice(0, 4))];
  if (!rates) return null;
  if (powerPs <= 90) return rates[0];
  if (powerPs <= 150) return rates[1];
  if (powerPs <= 200) return rates[2];
  if (powerPs <= 300) return rates[3];
  if (powerPs <= 400) return rates[4];
  if (powerPs <= 500) return rates[5];
  return rates[6];
}

export function calculateCustoms(input: CalculatorInput): CalculatorResult {
  if (!input.category) {
    return { status: "needs-input", message: "Подтверди категорию автомобиля по документам: M1 или N1." };
  }
  if (!input.manufactureDate || !input.customsDate) return { status: "needs-input", message: "Введи год производства конкретного автомобиля и выбери дату таможенного оформления." };
  if (input.modelStartYear && Number(input.manufactureDate.slice(0, 4)) < Number(input.modelStartYear)) {
    return { status: "needs-input", message: `Эта модификация начала выпускаться в ${input.modelStartYear} году. Нельзя рассчитать автомобиль, произведённый раньше.` };
  }
  if (input.manufactureDate > input.customsDate) return { status: "needs-input", message: "Дата выпуска не может быть позже даты таможенного оформления." };
  const normativeYear = Number(input.customsDate.slice(0, 4));
  const price = decimal(input.price);
  const currencyRate = decimal(input.rates[input.currency] ?? "");
  if (!price || price <= 0n) return { status: "needs-input", message: "Введи подтверждённую цену автомобиля." };
  if (!currencyRate) return { status: "needs-input", message: "Не удалось получить официальный курс ЦБ РФ для выбранной валюты." };

  const priceRub = multiply(price, currencyRate);
  const { moreThan3, moreThan5 } = ageFlags(input.manufactureDate, input.customsDate);

  if (input.category === "N1") {
    const code = input.tariffCode.replace(/\\s/g, "");
    if (code === "8704600000") {
      return {
        status: "blocked",
        message: "Код 8704 60 000 0 пока нельзя провести по личному маршруту: Решение № 141 зависит от вступления в силу Решения Совета ЕЭК № 140. На 22.12.2026 это условие ещё не выполнено.",
      };
    }
    if (!["870421", "870431", "870441", "870451"].includes(code)) {
      return { status: "needs-input", message: "Для N1 укажи подтверждённый код 8704 21, 8704 31, 8704 41 или 8704 51." };
    }
    const mass = parseNumber(input.vehicleMassKg);
    if (mass === null || mass <= 0 || !Number.isInteger(mass)) return { status: "needs-input", message: "Для N1 нужна целая технически допустимая максимальная масса по документам, в килограммах." };
    if (mass > 5000) return { status: "blocked", message: "Подтверждённая ветка N1/8704 охватывает массу до 5 000 кг включительно. Для большей массы требуется отдельная проверка." };
    const coefficient = n1RecyclingCoefficient(mass, moreThan3, normativeYear);
    if (coefficient === null) {
      return { status: "blocked", message: `Для даты ${input.customsDate.slice(0, 7)} не найдена подтверждённая строка утильсбора N1.` };
    }
    const recyclingFee = multiply(decimal(150000)!, decimal(coefficient)!);
    const customsFee = getCustomsFee(priceRub, input.customsDate);
    if (customsFee === null) {
      return { status: "blocked", message: `Для даты ${input.customsDate.slice(0, 7)} не найдена подтверждённая шкала таможенного сбора за операции.` };
    }
    return {
      status: "blocked",
      message: `N1: таможенный сбор и утиль рассчитаны. Утиль ${formatRub(recyclingFee)} показан по наиболее вероятному толкованию раздела II Постановления № 1291; альтернативное прочтение сноски 6 не устанавливает сумму, поэтому статус — «рекомендуется уточнение». Сумма СТП не рассчитана: в доступных канонических материалах нет подтверждённой числовой методики её исчисления. Общий итог не выводится.`,
      method: "n1-pending",
      priceRub,
      customsFee,
      recyclingFee,
      requiresReview: true,
    };
  }
  const isBev = input.powertrain === "BEV";
  const isErev = input.powertrain === "EREV";
  const isElectricRoute = isBev || (isErev && input.erevSeriesConfirmed);
  const euroRate = isElectricRoute ? null : decimal(input.rates.EUR ?? "");
  const priceEuro = isElectricRoute || !euroRate ? null : divide(priceRub, euroRate);
  if (isErev && !input.erevSeriesConfirmed) {
    return { status: "blocked", message: "Для EREV нужно подтвердить, что ДВС работает только как генератор и механически не приводит колёса. Иначе нельзя выбрать таможенную ветку." };
  }
  const frontPower = parseNumber(input.frontMotorKw);
  const rearPower = parseNumber(input.rearMotorKw);
  const electricPowerPs = parseNumber(input.electricPowerPs);
  const aggregateElectricPower = electricPowerPs !== null
    ? electricPowerPs * 0.7355
    : frontPower !== null && rearPower !== null ? frontPower + rearPower : null;
  if (isElectricRoute && (aggregateElectricPower === null || aggregateElectricPower <= 0)) {
    return { status: "needs-input", message: "В каталоге нет подтверждённой агрегатной мощности электропривода." };
  }
  if (["HEV", "PHEV", "MHEV"].includes(input.powertrain) && (aggregateElectricPower === null || aggregateElectricPower <= 0)) {
    return { status: "needs-input", message: "Для гибрида не подтверждена мощность тягового электромотора." };
  }

  const icePower = parseNumber(input.iceKw);
  const engineCc = parseNumber(input.engineDisplacementCc);
  if (!isElectricRoute && (icePower === null || icePower <= 0 || engineCc === null || engineCc <= 0 || !Number.isInteger(engineCc))) {
    return { status: "needs-input", message: "Для единой ставки и утильсбора нужны подтверждённые мощность ДВС и точный объём двигателя в см³." };
  }

  const electricEstimate = aggregateElectricPower === null ? 0 : aggregateElectricPower * 0.45;
  const calculatedPowerKw = isElectricRoute
    ? electricEstimate
    : (icePower ?? 0) + electricEstimate;
  if (!Number.isFinite(calculatedPowerKw) || calculatedPowerKw <= 0) {
    return { status: "needs-input", message: "Не удалось определить расчётную мощность TKS." };
  }

  const customsFee = getCustomsFee(priceRub, input.customsDate);
  if (customsFee === null) {
    return { status: "blocked", message: `Для даты ${input.customsDate.slice(0, 7)} не найдена подтверждённая шкала таможенного сбора за операции.` };
  }
  const baseRate = decimal(20000)!;
  const coefficient = recyclingCoefficient(isElectricRoute, engineCc ?? 0, calculatedPowerKw, moreThan3, input.customsDate, input.powertrain);
  if (coefficient === null) {
    return {
      status: "blocked",
      message: `Для даты ${input.customsDate.slice(0, 7)} технические параметры выходят за пределы подтверждённой личной строки M1, а общая матрица коэффициентов за этот год ещё не подключена. Коэффициенты другого года не подставляются.`,
    };
  }
  const recyclingFee = multiply(baseRate, decimal(coefficient)!);

  if (isElectricRoute) {
    // The 15% BEV tariff route used here is effective only from 2026-01-22.
    if (input.customsDate < "2026-01-22") {
      return { status: "blocked", message: "Для BEV до 22.01.2026 не подтверждена применимость текущей тарифной подсубпозиции и ставки 15%." };
    }
    const importDuty = multiply(priceRub, decimal(0.15)!);
    const calculatedPowerPs = calculatedPowerKw * POWER_TO_PS;
    const powerPs = multiply(decimal(calculatedPowerKw)!, decimal(POWER_TO_PS)!);
    const rate = exciseRate(calculatedPowerPs, input.customsDate);
    if (rate === null) return { status: "blocked", message: `Для ${input.customsDate.slice(0, 4)} года не найдена подтверждённая ставка акциза.` };
    const excise = rate === 0 ? 0n : multiply(powerPs, decimal(rate)!);
    const vatBase = priceRub + importDuty + excise;
    const vatRate = input.customsDate >= "2026-01-01" ? 0.22 : 0.20;
    const vat = multiply(vatBase, decimal(vatRate)!);
    const totalPayments = customsFee + importDuty + excise + vat + recyclingFee;
    return {
      status: "needs-review",
      message: "Предварительный расчёт M1. Суммы показаны с высокой внутренней точностью; до подтверждения нормативного порядка округления расчёт не имеет статуса completed.",
      method: "electric",
      priceRub,
      customsFee,
      importDuty,
      excise,
      vat,
      recyclingFee,
      totalPayments,
      calculatedPowerKw,
      isElectricRoute: true,
      requiresReview: true,
    };
  }

  if (input.customsDate < "2025-01-01") {
    return { status: "blocked", message: "Для этой даты не подключена подтверждённая редакция единой ставки Решения № 107. Историческая ставка не подменяется современной." };
  }
  if (!euroRate || priceEuro === null) {
    return { status: "needs-input", message: "Для единой ставки нужен официальный курс EUR ЦБ РФ на дату оформления." };
  }
  const unifiedEuro = unifiedRate(priceEuro, engineCc ?? 0, moreThan3, moreThan5);
  if (unifiedEuro === null) return { status: "blocked", message: "Не удалось выбрать диапазон единой ставки." };
  const unifiedPayment = multiply(unifiedEuro, euroRate);
  const totalPayments = customsFee + unifiedPayment + recyclingFee;
  return {
    status: "needs-review",
    message: "Предварительный расчёт M1. Для ICE/гибридов единая ставка включает пошлины и налоги: отдельные акциз и НДС поверх неё не начисляются. До подтверждения нормативного порядка округления расчёт не имеет статуса completed.",
    method: "unified",
    priceRub,
    customsFee,
    unifiedPayment,
    recyclingFee,
    totalPayments,
    calculatedPowerKw,
    isElectricRoute: false,
    requiresReview: true,
  };
}

export function formatRub(value?: bigint): string {
  if (value === undefined) return "—";
  const negative = value < 0n;
  const absolute = negative ? -value : value;
  const cents = (absolute * 100n + SCALE / 2n) / SCALE;
  const whole = cents / 100n;
  const fraction = (cents % 100n).toString().padStart(2, "0");
  const grouped = new Intl.NumberFormat("ru-RU").format(Number(whole));
  return `${negative ? "−" : ""}${grouped},${fraction} ₽`;
}
