import assert from "node:assert/strict";
import test from "node:test";
import { classifyCustomsAge } from "../src/lib/import-calculator/customsAge.ts";
import { calculatePersonalImportCustoms } from "../src/lib/import-calculator/customsDuty.ts";
import { getImportCurrencyRates } from "../src/lib/import-calculator/exchangeRates.ts";
import { calculatePersonalUseRecyclingFee } from "../src/lib/import-calculator/recyclingFee.ts";
import { buildImportCostReport } from "../src/lib/import-calculator/calculationReport.ts";
import { CHINA_LOGISTICS_CNY, resolveVehiclePrice, type Che168PriceObservation } from "../src/lib/import-calculator/vehiclePricing.ts";
import { customsRules, recyclingRules } from "./fixtures/calculatorRules.ts";
import { eligiblePersonalUse } from "./fixtures/personalUseEligibility.ts";

const cbrXml = `<?xml version="1.0" encoding="windows-1251"?>
<ValCurs Date="30.11.2026" name="Foreign Currency Market">
  <Valute ID="R01375"><NumCode>156</NumCode><CharCode>CNY</CharCode><Nominal>1</Nominal><Name>Китайский юань</Name><Value>11,50</Value></Valute>
  <Valute ID="R01235"><NumCode>840</NumCode><CharCode>USD</CharCode><Nominal>1</Nominal><Name>Доллар США</Name><Value>80,00</Value></Valute>
  <Valute ID="R01239"><NumCode>978</NumCode><CharCode>EUR</CharCode><Nominal>1</Nominal><Name>Евро</Name><Value>90,00</Value></Valute>
</ValCurs>`;

async function withCbrFixture<T>(run: () => Promise<T>): Promise<T> {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(cbrXml, {
    status: 200,
    headers: { "Content-Type": "application/xml" },
  });
  try {
    return await run();
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("complete personal ICE import flow calculates CBR conversion, customs and recycling fee", async () => {
  await withCbrFixture(async () => {
    const declarationDate = "2026-11-30";
    const rates = await getImportCurrencyRates(declarationDate);
    const customsAge = classifyCustomsAge(2023, 1, declarationDate, 10);
    assert.equal(customsAge.status, "calculated");
    if (customsAge.status !== "calculated") return;

    const purchasePriceCny = 100_000;
    const vehiclePriceRub = purchasePriceCny * rates.rates.CNY.rubPerUnit;
    assert.equal(CHINA_LOGISTICS_CNY, 13_000);
    const customs = calculatePersonalImportCustoms({
      rules: customsRules,
      powertrain: "ICE",
      ageCategory: customsAge.category,
      customsValueRub: vehiclePriceRub,
      eurRubRate: rates.rates.EUR.rubPerUnit,
      engineDisplacementCc: 1_600,
      p30PowerKw: null,
      p30Source: "ПТС",
      erevSerialConfirmed: false,
      declarationDate,
    });
    assert.equal(customs.status, "calculated");
    if (customs.status !== "calculated") return;

    const recycling = calculatePersonalUseRecyclingFee({
      rules: recyclingRules,
      powertrain: "ICE",
      p30PowerKw: null,
      p30Source: "ПТС",
      engineDisplacementCc: 1_600,
      icePowerKw: 110,
      manufactureYear: 2023,
      manufactureMonth: 1,
      manufactureDay: 10,
      paymentDate: declarationDate,
      calculationSubmissionDate: declarationDate,
      erevSerialConfirmed: false,
      personalUseEligibility: eligiblePersonalUse,
    });
    assert.equal(recycling.status, "calculated");
    if (recycling.status !== "calculated") return;

    const report = buildImportCostReport({ vehiclePriceCny: purchasePriceCny, rates, customs, recyclingFee: recycling });
    assert.equal(rates.rates.CNY.rubPerUnit, 11.5);
    assert.equal(customs.totalCustomsRub, 364_924);
    assert.equal(recycling.amountRub, 5_200);
    assert.equal(report.vehiclePriceRub, 1_150_000);
    assert.equal(report.chinaLogisticsCny, 13_000);
    assert.equal(report.chinaLogisticsRub, 149_500);
    assert.equal(report.totalEstimatedCostRub, 1_669_624);
  });
});

test("incomplete recycling-fee evidence prevents a complete import total", async () => {
  await withCbrFixture(async () => {
    const rates = await getImportCurrencyRates("2026-11-30");
    const customsAge = classifyCustomsAge(2023, 1, "2026-11-30", 10);
    assert.equal(customsAge.status, "calculated");
    if (customsAge.status !== "calculated") return;
    const customs = calculatePersonalImportCustoms({
      rules: customsRules,
      powertrain: "ICE",
      ageCategory: customsAge.category,
      customsValueRub: 1_150_000,
      eurRubRate: rates.rates.EUR.rubPerUnit,
      engineDisplacementCc: 1_600,
      p30PowerKw: null,
      p30Source: "ПТС",
      erevSerialConfirmed: false,
      declarationDate: "2026-11-30",
    });
    assert.equal(customs.status, "calculated");
    const recycling = calculatePersonalUseRecyclingFee({
      rules: recyclingRules,
      powertrain: "ICE",
      p30PowerKw: null,
      p30Source: "ПТС",
      engineDisplacementCc: 1_600,
      icePowerKw: null,
      manufactureYear: 2023,
      manufactureMonth: 1,
      manufactureDay: 10,
      paymentDate: "2026-11-30",
      calculationSubmissionDate: "2026-11-30",
      erevSerialConfirmed: false,
      personalUseEligibility: eligiblePersonalUse,
    });
    const report = buildImportCostReport({ vehiclePriceCny: 100_000, rates, customs, recyclingFee: recycling });
    assert.equal(recycling.status, "blocked");
    assert.equal(report.status, "incomplete");
    assert.equal(report.totalEstimatedCostRub, null);
  });
});


test("BMW X1 2022 sDrive20Li completes the personal-import calculation from exact Che168 observations", async () => {
  await withCbrFixture(async () => {
    const declarationDate = "2026-11-30";
    const modelYear = 2022;
    const modificationKey = "sDrive20Li";
    const observations: Che168PriceObservation[] = [
      { sourceUrl: "https://www.che168.com/dealer/123615/58789528.html?offertype=110", observedAt: "2026-12-01T15:00:00Z", modelYear, modificationKey, priceCny: 139_800, mileageKm: 45_000 },
      { sourceUrl: "https://www.che168.com/dealer/611572/60349552.html?offertype=110", observedAt: "2026-12-01T15:00:00Z", modelYear, modificationKey, priceCny: 153_800, mileageKm: 25_000 },
      { sourceUrl: "https://www.che168.com/dealer/611572/60377176.html?offertype=110", observedAt: "2026-12-01T15:00:00Z", modelYear, modificationKey, priceCny: 142_000, mileageKm: 25_000 },
    ];
    const price = resolveVehiclePrice({
      modelYear,
      modificationKey,
      observations,
      asOfDate: "2026-12-02",
    });
    assert.equal(price.status, "estimated");
    if (price.status !== "estimated") return;
    assert.equal(price.amountCny, 145_200);
    assert.equal(price.observationsCount, 3);

    const rates = await getImportCurrencyRates(declarationDate);
    const customsAge = classifyCustomsAge(modelYear, null, declarationDate);
    assert.equal(customsAge.status, "calculated");
    if (customsAge.status !== "calculated") return;
    assert.equal(customsAge.category, "over_3_to_5_years");
    assert.equal(customsAge.dateBasis, "year_july_1");

    // BMW X1 sDrive20Li 2022: 1,499 cm³ petrol engine, 103 kW (140 hp).
    const engineDisplacementCc = 1_499;
    const icePowerKw = 103;
    const vehiclePriceRub = price.amountCny * rates.rates.CNY.rubPerUnit;
    const customs = calculatePersonalImportCustoms({
      rules: customsRules,
      powertrain: "ICE",
      ageCategory: customsAge.category,
      customsValueRub: vehiclePriceRub,
      eurRubRate: rates.rates.EUR.rubPerUnit,
      engineDisplacementCc,
      p30PowerKw: null,
      p30Source: "ПТС",
      erevSerialConfirmed: false,
      declarationDate,
    });
    assert.equal(customs.status, "calculated");
    if (customs.status !== "calculated") return;
    assert.equal(customs.method, "unified_rate");
    assert.equal(customs.unifiedPaymentEur, 3_747.5);
    assert.equal(customs.customsFeeRub, 13_541);
    assert.equal(customs.totalCustomsRub, 350_816);

    const recycling = calculatePersonalUseRecyclingFee({
      rules: recyclingRules,
      powertrain: "ICE",
      p30PowerKw: null,
      p30Source: "ПТС",
      engineDisplacementCc,
      icePowerKw,
      manufactureYear: modelYear,
      manufactureMonth: null,
      paymentDate: declarationDate,
      calculationSubmissionDate: declarationDate,
      erevSerialConfirmed: false,
      personalUseEligibility: eligiblePersonalUse,
    });
    assert.equal(recycling.status, "calculated");
    if (recycling.status !== "calculated") return;
    assert.equal(recycling.calculationType, "personal_reduced");
    assert.equal(recycling.amountRub, 5_200);

    const report = buildImportCostReport({
      vehiclePriceCny: price.amountCny,
      priceResolution: price,
      rates,
      customs,
      recyclingFee: recycling,
    });
    assert.equal(report.status, "calculated");
    assert.equal(report.vehiclePriceRub, 1_669_800);
    assert.equal(report.chinaLogisticsCny, 13_000);
    assert.equal(report.chinaLogisticsRub, 149_500);
    assert.equal(report.customsPaymentsRub, 350_816);
    assert.equal(report.recyclingFeeRub, 5_200);
    assert.equal(report.mandatoryPaymentsRub, 356_016);
    assert.equal(report.exchangeRates?.source, "https://www.cbr.ru/scripts/XML_daily.asp?date_req=30%2F11%2F2026");
    assert.equal(report.exchangeRates?.rates.CNY.rubPerUnit, 11.5);
    assert.equal(report.exchangeRates?.rates.USD.rubPerUnit, 80);
    assert.equal(report.exchangeRates?.rates.EUR.rubPerUnit, 90);
    assert.equal(report.totalEstimatedCostRub, 2_175_316);
    assert.equal(report.vehiclePriceSource, "che168.com");
    assert.equal(report.vehiclePriceObservationsCount, 3);
    assert.equal(report.vehiclePriceEditable, true);
  });
});
