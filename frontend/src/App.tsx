import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { calculateCustoms, formatRub } from "./calculator";

const countries = [
  { id: "china", label: "Китай", available: true },
  { id: "europe", label: "Европа", available: false },
  { id: "usa", label: "США", available: false },
  { id: "japan", label: "Япония", available: false },
] as const;

const currencyCodes = ["USD", "EUR", "CNY", "JPY", "KRW"] as const;
type CurrencyCode = (typeof currencyCodes)[number];
type CurrencyRate = { code: CurrencyCode; value: number; rawValue: string };
type Page = "calculation" | "catalog";
type CatalogCar = {
  brand: string;
  model: string;
  trim: string;
  year: string;
  saleDate: string;
  type: string;
  bodyType: string;
  country: string;
  engine: string;
  engineDisplacement: string;
  iceKw: string;
  icePs: string;
  frontMotorKw: string;
  rearMotorKw: string;
  systemPowerKw: string;
  power30MinKw: string;
  electricPowerPs: string;
  range: string;
  lidar: string;
  price: string;
  sourceUrl: string;
};

function todayLocal(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function normalizeCbrRate(rawValue: string, nominal: number): string {
  const [whole, fraction = ""] = rawValue.replace(",", ".").split(".");
  const sourceScale = 10n ** BigInt(fraction.length);
  const sourceUnits = BigInt(whole) * sourceScale + BigInt(fraction || "0");
  const normalized = (sourceUnits * 1000000000000n) / (sourceScale * BigInt(nominal));
  const integer = normalized / 1000000000000n;
  const decimalPart = (normalized % 1000000000000n).toString().padStart(12, "0").replace(/0+$/, "");
  return decimalPart ? `${integer}.${decimalPart}` : String(integer);
}

function formatPowerPair(kwRaw: string, psRaw = ""): string {
  const parse = (value: string) => {
    const normalized = value.trim().replace(",", ".");
    if (!normalized || normalized === "—") return undefined;
    const parsed = Number(normalized);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
  };
  const kw = parse(kwRaw);
  const ps = parse(psRaw);
  const resolvedKw = kw ?? (ps !== undefined ? ps * 0.735499 : undefined);
  const resolvedPs = ps ?? (kw !== undefined ? kw * 1.35962 : undefined);
  const format = (value: number) => value.toLocaleString("ru-RU", { maximumFractionDigits: 2 });
  if (resolvedKw === undefined && resolvedPs === undefined) return "—";
  const kwLabel = resolvedKw === undefined ? "—" : format(resolvedKw) + " kW";
  const psLabel = resolvedPs === undefined ? "—" : format(resolvedPs) + " PS";
  return kwLabel + " / " + psLabel;
}

function parseCsvRows(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    if (quoted) {
      if (char === '"') {
        if (input[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      field = "";
      if (row.some((value) => value.trim() !== "")) rows.push(row);
      row = [];
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((value) => value.trim() !== "")) rows.push(row);
  }
  return rows;
}

function parseCatalogCsv(input: string): CatalogCar[] {
  const [headers = [], ...rows] = parseCsvRows(input);
  const indexes = new Map(headers.map((header, index) => [header, index]));
  const value = (row: string[], key: string) => {
    const index = indexes.get(key);
    return index === undefined ? "—" : (row[index]?.trim() || "—");
  };

  return rows.flatMap((row) => {
    const brand = value(row, "brand");
    const model = value(row, "model");
    const trim = value(row, "modification");
    if ([brand, model, trim].some((item) => item === "—")) return [];

    const saleDate = value(row, "sale_date_label");
    const year = saleDate.match(/\b20\d{2}\b/)?.[0]
      ?? trim.match(/\b20\d{2}\b/)?.[0]
      ?? "—";

    return [{
      brand,
      model,
      trim,
      year,
      saleDate: saleDate,
      type: value(row, "powertrain"),
      bodyType: value(row, "body_style"),
      country: value(row, "market_country"),
      engine: value(row, "engine_label"),
      engineDisplacement: value(row, "engine_displacement_l"),
      iceKw: value(row, "ice_power_kw"),
      icePs: value(row, "ice_power_ps"),
      frontMotorKw: value(row, "front_motor_power_kw"),
      rearMotorKw: value(row, "rear_motor_power_kw"),
      systemPowerKw: value(row, "system_power_kw"),
      power30MinKw: value(row, "power_30min_kw"),
      electricPowerPs: value(row, "electric_power_ps"),
      range: value(row, "range"),
      lidar: value(row, "lidar"),
      price: value(row, "price_raw"),
      sourceUrl: value(row, "source_url"),
    }];
  });
}

function normalizeSearchText(value: string): string {
  return value
    .normalize("NFKC")
    .toLocaleLowerCase("ru")
    .replace(/[‐‑‒–—-]/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function imagePathSegment(value: string): string {
  return value
    .normalize("NFKD")
    .toLocaleLowerCase("en")
    .replace(/[\\u0300-\\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function catalogImagePath(brand: string, model: string): string {
  if (brand === "BYD" && model === "Seagull") {
    return "https://car2.autoimg.cn/cardfs/product/g33/M0A/6D/CE/autohomecar__ChxpVWsKRRyAQQKjACwXlw2tjkw673.jpg";
  }
  const brandPath = imagePathSegment(brand);
  const modelPath = imagePathSegment(model);
  return brandPath && modelPath
    ? `/catalog/images/${brandPath}/${modelPath}.webp`
    : "";
}

function App() {
  const [page, setPage] = useState<Page>(() =>
    window.location.hash === "#catalog" ? "catalog" : "calculation",
  );
  const [country, setCountry] = useState<(typeof countries)[number]["id"]>("china");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [calculatorMatches, setCalculatorMatches] = useState<Array<{ car: CatalogCar; index: number }>>([]);
  const [selectedCalculatorIndex, setSelectedCalculatorIndex] = useState<number | null>(null);
  const [priceInput, setPriceInput] = useState("");
  const [priceCurrency, setPriceCurrency] = useState<CurrencyCode>("CNY");
  const [manufactureDate, setManufactureDate] = useState("");
  const [engineDisplacementCc, setEngineDisplacementCc] = useState("");
  const [customsDate, setCustomsDate] = useState(todayLocal);
  const [tariffCode, setTariffCode] = useState("");
  const [erevSeriesConfirmed, setErevSeriesConfirmed] = useState(false);
  const [notice, setNotice] = useState("");
  const [rates, setRates] = useState<CurrencyRate[]>([]);
  const [rateDate, setRateDate] = useState("");
  const [ratesUnavailable, setRatesUnavailable] = useState(false);
  const [catalogCars, setCatalogCars] = useState<CatalogCar[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState(false);
  const [catalogSearchInput, setCatalogSearchInput] = useState("");
  const [catalogQuery, setCatalogQuery] = useState("");
  const [catalogBrandSelection, setCatalogBrandSelection] = useState("all");
  const [catalogEngineTypes, setCatalogEngineTypes] = useState(["electric", "ice", "hybrid"]);
  const [catalogSort, setCatalogSort] = useState("asc");
  const [engineMenuOpen, setEngineMenuOpen] = useState(false);
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [quickSearchInput, setQuickSearchInput] = useState("");
  const lastQuickAutofill = useRef<{ brand: string; model: string } | null>(null);

  useEffect(() => {
    const syncPage = () => setPage(window.location.hash === "#catalog" ? "catalog" : "calculation");
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setRates([]);
    setRateDate("");
    setRatesUnavailable(false);

    async function loadRates() {
      try {
        if (!customsDate) {
          setRateDate("");
          setRatesUnavailable(true);
          return;
        }
        const [year, month, day] = customsDate.split("-");
        const requestedDate = `${day}/${month}/${year}`;
        const response = await fetch(`https://www.cbr.ru/scripts/XML_daily.asp?date_req=${requestedDate}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Не удалось получить курсы");
        const xmlText = await response.text();
        const xml = new DOMParser().parseFromString(xmlText, "application/xml");
        if (xml.querySelector("parsererror")) throw new Error("Ошибка формата курсов");

        const date = xml.documentElement.getAttribute("Date") ?? "";
        const parsed = currencyCodes.map((code) => {
          const item = Array.from(xml.querySelectorAll("Valute")).find(
            (node) => node.querySelector("CharCode")?.textContent?.trim() === code,
          );
          if (!item) throw new Error(`Нет курса ${code}`);
          const nominal = Number(item.querySelector("Nominal")?.textContent?.trim());
          const rawValue = item.querySelector("Value")?.textContent?.trim() ?? "";
          if (!nominal || !/^\d+(?:[,.]\d+)?$/.test(rawValue)) throw new Error(`Некорректный курс ${code}`);
          const normalizedRate = normalizeCbrRate(rawValue, nominal);
          return { code, value: Number(normalizedRate), rawValue: normalizedRate };
        });

        if (!controller.signal.aborted) {
          setRates(parsed);
          setRateDate(date);
          setRatesUnavailable(false);
        }
      } catch {
        if (!controller.signal.aborted) setRatesUnavailable(true);
      }
    }

    loadRates();
    return () => controller.abort();
  }, [customsDate]);

  useEffect(() => {
    const controller = new AbortController();
    async function loadCatalog() {
      try {
        const catalogUrl = new URL("catalog/vehicles.csv", window.location.href);
        catalogUrl.searchParams.set("v", String(Date.now()));
        const response = await fetch(catalogUrl.toString(), {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Не удалось загрузить файл каталога");
        const catalogText = await response.text();
        const cars = parseCatalogCsv(catalogText);
        if (!cars.length) throw new Error("В файле нет автомобилей");
        if (!controller.signal.aborted) {
          setCatalogCars(cars);
          setCatalogError(false);
        }
      } catch {
        if (!controller.signal.aborted) setCatalogError(true);
      } finally {
        if (!controller.signal.aborted) setCatalogLoading(false);
      }
    }
    loadCatalog();
    return () => controller.abort();
  }, []);

  function handleFind(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!brand || !model || !year) {
      setNotice("Выбери марку, модель и год выпуска.");
      setCalculatorMatches([]);
      setSelectedCalculatorIndex(null);
      return;
    }
    const matches = catalogCars
      .map((car, index) => ({ car, index }))
      .filter(({ car }) => car.brand === brand && car.model === model && car.year === year)
      .sort((a, b) => a.car.trim.localeCompare(b.car.trim, "ru"));
    setCalculatorMatches(matches);
    setSelectedCalculatorIndex(null);
    setNotice(matches.length ? `В каталоге найдено модификаций: ${matches.length}. Выбери нужную версию.` : "Для выбранных параметров модификации не найдены.");
  }

  function handleCatalogSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCatalogQuery(catalogSearchInput.trim().toLocaleLowerCase("ru"));
  }

  const findQuickSearchMatches = (input: string) => {
    const query = normalizeSearchText(input);
    if (!query) return [];
    return catalogCars.filter((car) => {
      const brandName = normalizeSearchText(car.brand);
      const modelName = normalizeSearchText(car.model);
      return brandName && modelName && query.includes(brandName) && query.includes(modelName);
    });
  };

  const quickSearchMatches = useMemo(() => {
    return findQuickSearchMatches(quickSearchInput);
  }, [catalogCars, quickSearchInput]);

  useEffect(() => {
    const uniquePairs = new Map(
      quickSearchMatches.map((car) => [
        `${normalizeSearchText(car.brand)}|${normalizeSearchText(car.model)}`,
        { brand: car.brand, model: car.model },
      ] as const),
    );

    if (uniquePairs.size === 1) {
      const pair = [...uniquePairs.values()][0];
      setBrand(pair.brand);
      setModel(pair.model);
      lastQuickAutofill.current = pair;
      return;
    }

    if (uniquePairs.size === 0 && lastQuickAutofill.current) {
      const previous = lastQuickAutofill.current;
      setBrand((current) => current === previous.brand ? "" : current);
      setModel((current) => current === previous.model ? "" : current);
      lastQuickAutofill.current = null;
    } else if (uniquePairs.size > 1 && lastQuickAutofill.current) {
      const previous = lastQuickAutofill.current;
      setBrand((current) => current === previous.brand ? "" : current);
      setModel((current) => current === previous.model ? "" : current);
      lastQuickAutofill.current = null;
    }
  }, [quickSearchMatches]);

  const calculatorBrands = useMemo(() => [...new Set(catalogCars.map((car) => car.brand))].sort((a, b) => a.localeCompare(b, "ru")), [catalogCars]);
  const calculatorModels = useMemo(() => [...new Set(catalogCars.filter((car) => car.brand === brand).map((car) => car.model))].sort((a, b) => a.localeCompare(b, "ru")), [catalogCars, brand]);
  const calculatorYears = useMemo(() => [...new Set(catalogCars.filter((car) => car.brand === brand && car.model === model).map((car) => car.year).filter((value) => value !== "—"))].sort((a, b) => Number(b) - Number(a)), [catalogCars, brand, model]);
  const selectedCalculatorCar = selectedCalculatorIndex === null ? null : catalogCars[selectedCalculatorIndex] ?? null;
  const calculatorResult = useMemo(() => {
    if (!selectedCalculatorCar) return null;
    return calculateCustoms({
      category: "M1",
      powertrain: selectedCalculatorCar.type,
      price: priceInput,
      currency: priceCurrency,
      rates: Object.fromEntries(rates.map((rate) => [rate.code, rate.rawValue])),
      manufactureDate,
      customsDate,
      engineDisplacementCc,
      iceKw: selectedCalculatorCar.iceKw,
      frontMotorKw: selectedCalculatorCar.frontMotorKw,
      rearMotorKw: selectedCalculatorCar.rearMotorKw,
      electricPowerPs: selectedCalculatorCar.electricPowerPs,
      tariffCode,
      erevSeriesConfirmed,
    });
  }, [selectedCalculatorCar, priceInput, priceCurrency, rates, manufactureDate, engineDisplacementCc, customsDate, tariffCode, erevSeriesConfirmed]);

  const catalogBrands = useMemo(() =>
    [...new Set(catalogCars.map((car) => car.brand))].sort((a, b) => a.localeCompare(b, "ru")),
    [catalogCars],
  );

  const visibleCars = useMemo(() => {
    const query = catalogQuery;
    const filtered = catalogCars.filter((car) => {
      const matchesQuery = !query || [
        car.brand, car.model, car.trim, car.year, car.type, car.bodyType, car.country,
        car.engine, car.engineDisplacement, car.iceKw, car.icePs, car.frontMotorKw,
        car.rearMotorKw, car.systemPowerKw, car.power30MinKw, car.electricPowerPs,
        car.range, car.lidar, car.price,
      ].join(" ").toLocaleLowerCase("ru").includes(query);
      const carEngineType = car.type === "BEV" ? "electric"
        : car.type === "ICEV" ? "ice"
        : ["EREV", "HEV", "MHEV", "PHEV"].includes(car.type) ? "hybrid" : null;
      const matchesEngineType = catalogEngineTypes.length === 0 || (carEngineType !== null && catalogEngineTypes.includes(carEngineType));
      const matchesBrand = catalogBrandSelection === "all" || car.brand === catalogBrandSelection;
      return matchesQuery && matchesEngineType && matchesBrand;
    });

    return filtered.sort((a, b) => {
      const brandOrder = a.brand.localeCompare(b.brand, "ru");
      const modelOrder = a.model.localeCompare(b.model, "ru");
      const trimOrder = a.trim.localeCompare(b.trim, "ru");
      return catalogSort === "desc"
        ? -(brandOrder || modelOrder || trimOrder)
        : brandOrder || modelOrder || trimOrder;
    });
  }, [catalogCars, catalogBrandSelection, catalogEngineTypes, catalogQuery, catalogSort]);

  const formatRate = (value: number) =>
    value.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <main className={`page-shell page-${page}`}>
      <header className="site-header">
        <div className="header-brand-group">
          <a className="brand-name" href="#calculation" aria-label="TKS — калькулятор">TKS</a>
          <nav className="site-nav" aria-label="Меню сайта">
            <a className={page === "calculation" ? "nav-link is-active" : "nav-link"} href="#calculation" aria-current={page === "calculation" ? "page" : undefined}>Калькулятор</a>
            <a className={page === "catalog" ? "nav-link is-active" : "nav-link"} href="#catalog" aria-current={page === "catalog" ? "page" : undefined}>Каталог</a>
          </nav>
        </div>
        {page === "calculation" && (
          <a
            className="currency-ticker"
            href="https://www.cbr.ru/currency_base/daily/"
            target="_blank"
            rel="noreferrer"
            aria-label="Официальные курсы валют Банка России"
          >
            <div className="ticker-grid">
              {currencyCodes.map((code) => {
                const rate = rates.find((item) => item.code === code);
                return (
                  <div className="ticker-item" key={code}>
                    <span className="ticker-code">{code}</span>
                    <span className="ticker-value">{rate ? formatRate(rate.value) : "—"}</span>
                    <span className="ticker-unit">₽</span>
                  </div>
                );
              })}
            </div>
            <span className="ticker-caption">
              {ratesUnavailable ? "Курсы временно недоступны" : rateDate ? `ЦБ РФ · ${rateDate}` : "Загрузка курсов ЦБ РФ"}
            </span>
          </a>
        )}
      </header>

      {page === "calculation" ? (
        <>
          <section className="search-section" aria-label="Поиск автомобиля">
            <div className="country-quick-row">
              <div className="country-grid" aria-label="Страна ввоза">
                {countries.map((item) => (
                  <button
                    className={`country-button${country === item.id ? " is-active" : ""}`}
                    type="button"
                    key={item.id}
                    disabled={!item.available}
                    aria-pressed={country === item.id}
                    onClick={() => setCountry(item.id)}
                  >
                    {item.label}{!item.available && <span> · позже</span>}
                  </button>
                ))}
              </div>
              <label className="quick-search-field">
                <span>Быстрый поиск по названию</span>
                <input
                  value={quickSearchInput}
                  onChange={(event) => setQuickSearchInput(event.target.value)}
                  placeholder="Например, Longzhi Auto - Longzhi G20 Golden Knight"
                  autoComplete="off"
                />
              </label>
            </div>

            <form className="section-block vehicle-form" onSubmit={handleFind}>
              <label className="field">
                <span>Марка</span>
                <select value={brand} onChange={(event) => { setBrand(event.target.value); setModel(""); setYear(""); setCalculatorMatches([]); setSelectedCalculatorIndex(null); }} disabled={catalogLoading || catalogError}>
                  <option value="">Выбери марку</option>
                  {calculatorBrands.map((name) => <option value={name} key={name}>{name}</option>)}
                </select>
              </label>
              <label className="field">
                <span>Модель</span>
                <select value={model} onChange={(event) => { setModel(event.target.value); setYear(""); setCalculatorMatches([]); setSelectedCalculatorIndex(null); }} disabled={!brand || catalogLoading || catalogError}>
                  <option value="">Выбери модель</option>
                  {calculatorModels.map((name) => <option value={name} key={name}>{name}</option>)}
                </select>
              </label>
              <label className="field">
                <span>Год</span>
                <select value={year} onChange={(event) => { setYear(event.target.value); setCalculatorMatches([]); setSelectedCalculatorIndex(null); }} disabled={!model || catalogLoading || catalogError}>
                  <option value="">Выбери год</option>
                  {calculatorYears.map((value) => <option value={value} key={value}>{value}</option>)}
                </select>
              </label>
              <button className="find-button" type="submit">Найти</button>
            </form>
            {notice && <p className="notice" role="status">{notice}</p>}
          </section>

          <section className="workspace-grid">
            <section className="section-block search-results" aria-labelledby="search-results-title">
              <h2 id="search-results-title">Результаты поиска</h2>
              {quickSearchInput.trim() && (
                <div className="quick-search-results" aria-live="polite">
                  {catalogLoading ? (
                    <p className="catalog-empty">Загружаем каталог…</p>
                  ) : catalogError ? (
                    <p className="catalog-empty">Не удалось загрузить каталог.</p>
                  ) : quickSearchMatches.length ? (
                    <>
                      <p className="quick-results-count">Найдено модификаций: {quickSearchMatches.length}</p>
                      <div className="quick-results-list">
                        {quickSearchMatches.map((car, index) => (
                          <article className="quick-result-item" key={`${car.brand}-${car.model}-${car.trim}-${index}`}>
                            <div>
                              <strong>{car.brand} {car.model}</strong>
                              <span>{car.trim}</span>
                            </div>
                            <small>{car.year && car.year !== "—" ? car.year : "Год не указан"}</small>
                          </article>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p className="catalog-empty">Совпадений в каталоге не найдено.</p>
                  )}
                </div>
              )}
              {!catalogLoading && !catalogError && calculatorMatches.length > 0 && (
                <div className="calculator-modifications">
                  <h3>Модификации из каталога</h3>
                  {calculatorMatches.map(({ car, index }) => (
                    <button className={`calculator-modification${selectedCalculatorIndex === index ? " is-selected" : ""}`} type="button" key={`${car.brand}-${car.model}-${car.trim}-${index}`} onClick={() => {
                      setSelectedCalculatorIndex(index);
                      setPriceInput("");
                      setPriceCurrency("CNY");
                      setManufactureDate(car.year !== "—" ? `${car.year}-07-01` : "");
                      setEngineDisplacementCc("");
                      setTariffCode("");
                      setErevSeriesConfirmed(false);
                    }}>
                      <span><strong>{car.trim}</strong><small>{car.engine} · {car.iceKw !== "—" ? `${car.iceKw} kW` : car.systemPowerKw !== "—" ? `${car.systemPowerKw} kW` : "Мощность не указана"}</small></span>
                      <span className="modification-action">{selectedCalculatorIndex === index ? "Выбрано" : "Выбрать"}</span>
                    </button>
                  ))}
                </div>
              )}
            </section>
            <section className="section-block calculation-block" aria-labelledby="calculation-title">
              <h2 id="calculation-title">ИТОГО:</h2>
              {selectedCalculatorCar && (
                <div className="calculator-selected-car">
                  <h3>{selectedCalculatorCar.brand} {selectedCalculatorCar.model}</h3>
                  <p>{selectedCalculatorCar.trim}</p>
                  <dl>
                    <div><dt>Год</dt><dd>{selectedCalculatorCar.year}</dd></div>
                    <div><dt>Тип установки</dt><dd>{selectedCalculatorCar.type}</dd></div>
                    <div><dt>Объём ДВС</dt><dd>{selectedCalculatorCar.engineDisplacement === "—" ? "—" : `${selectedCalculatorCar.engineDisplacement} л`}</dd></div>
                    <div><dt>Мощность ДВС</dt><dd>{selectedCalculatorCar.iceKw === "—" ? "—" : `${selectedCalculatorCar.iceKw} kW`}</dd></div>
                    <div><dt>Электромоторы</dt><dd>{selectedCalculatorCar.frontMotorKw !== "—" || selectedCalculatorCar.rearMotorKw !== "—" ? `${selectedCalculatorCar.frontMotorKw} / ${selectedCalculatorCar.rearMotorKw} kW` : "—"}</dd></div>
                    <div><dt>System power</dt><dd>{selectedCalculatorCar.systemPowerKw === "—" ? "—" : `${selectedCalculatorCar.systemPowerKw} kW`}</dd></div>
                    <div><dt>30 min power</dt><dd>{selectedCalculatorCar.power30MinKw === "—" ? "—" : `${selectedCalculatorCar.power30MinKw} kW`}</dd></div>
                  </dl>
                  <p className="calculator-price-note">Цена из каталога: {selectedCalculatorCar.price}. Это справочная цена, не используемая автоматически в расчёте.</p>
                  {selectedCalculatorCar.sourceUrl !== "—" && /^https?:\/\//i.test(selectedCalculatorCar.sourceUrl) && <a className="car-source-link" href={selectedCalculatorCar.sourceUrl} target="_blank" rel="noreferrer">Источник характеристик: Autohome</a>}
                </div>
              )}
              {selectedCalculatorCar && (
                <section className="calculator-inputs" aria-label="Исходные данные расчёта">
                  <label className="field">
                    <span>Цена автомобиля — введи подтверждённую цену</span>
                    <input value={priceInput} onChange={(event) => setPriceInput(event.target.value)} inputMode="decimal" placeholder="Например, 120000" />
                  </label>
                  <div className="calculator-input-row">
                    <label className="field">
                      <span>Валюта</span>
                      <select value={priceCurrency} onChange={(event) => setPriceCurrency(event.target.value as CurrencyCode)}>
                        {currencyCodes.map((code) => <option key={code} value={code}>{code}</option>)}
                      </select>
                    </label>
                    <label className="field">
                      <span>Категория по документам</span>
                      <select value={vehicleCategory} onChange={(event) => {
                        setVehicleCategory(event.target.value as "M1" | "N1" | "");
                        setTariffCode("");
                        setVehicleMassKg("");
                      }}>
                        <option value="">Выбери категорию</option>
                        <option value="M1">M1 — легковой</option>
                        <option value="N1">N1 — грузовой</option>
                      </select>
                    </label>
                  </div>
                  {vehicleCategory !== "N1" && !["BEV", "EREV"].includes(selectedCalculatorCar.type) && (
                    <label className="field">
                      <span>Точный объём ДВС, см³</span>
                      <input type="number" min="1" step="1" value={engineDisplacementCc} onChange={(event) => setEngineDisplacementCc(event.target.value)} placeholder="Например, 1498" />
                    </label>
                  )}
                  <div className="calculator-input-row">
                    <label className="field">
                      <span>Дата выпуска</span>
                      <input type="date" value={manufactureDate} onChange={(event) => setManufactureDate(event.target.value)} />
                    </label>
                    <label className="field">
                      <span>Дата оформления</span>
                      <input type="date" value={customsDate} onChange={(event) => setCustomsDate(event.target.value)} />
                    </label>
                  </div>
                  {vehicleCategory === "N1" && (
                    <>
                      <label className="field">
                        <span>Код ТН ВЭД по документам</span>
                        <select value={tariffCode} onChange={(event) => setTariffCode(event.target.value)}>
                          <option value="">Выбери подтверждённый код</option>
                          {["8704 21", "8704 31", "8704 41", "8704 51", "8704 60 000 0"].map((code) => <option key={code} value={code}>{code}</option>)}
                        </select>
                      </label>
                      <label className="field">
                        <span>Технически допустимая максимальная масса, кг</span>
                        <input type="number" min="1" step="1" value={vehicleMassKg} onChange={(event) => setVehicleMassKg(event.target.value)} placeholder="Например, 2500" />
                      </label>
                    </>
                  )}
                  {vehicleCategory !== "N1" && (selectedCalculatorCar.type === "BEV" || selectedCalculatorCar.type === "EREV") && (
                    <label className="field">
                      <span>Код ТН ВЭД для электрической ветки</span>
                      <select value={tariffCode} onChange={(event) => setTariffCode(event.target.value)}>
                        <option value="">Выбери подтверждённый код</option>
                        {["8703 80 000 3", "8703 80 000 4", "8703 80 000 5", "8703 80 000 8"].map((code) => <option key={code} value={code}>{code}</option>)}
                      </select>
                    </label>
                  )}
                  {vehicleCategory !== "N1" && selectedCalculatorCar.type === "EREV" && (
                    <label className="calculator-confirmation">
                      <input type="checkbox" checked={erevSeriesConfirmed} onChange={(event) => setErevSeriesConfirmed(event.target.checked)} />
                      <span>ДВС работает только как генератор и механически не приводит колёса</span>
                    </label>
                  )}
                  <p className="calculator-input-note">Для года без подтверждённых месяца и дня предварительно используется 1 июля. Категорию, код ТН ВЭД и технически допустимую максимальную массу N1 сверяй с документами автомобиля.</p>
                  {calculatorResult && <p className="calculator-status" role="status">{calculatorResult.message}</p>}
                  {calculatorResult?.priceRub !== undefined && (
                    <p className="calculator-price-note">Цена для расчёта: {formatRub(calculatorResult.priceRub)}{calculatorResult.calculatedPowerKw !== undefined ? ` · расчётная мощность TKS: ${calculatorResult.calculatedPowerKw.toLocaleString("ru-RU", { maximumFractionDigits: 2 })} kW` : ""}</p>
                  )}
                </section>
              )}
              <section className="calculator-payments" aria-labelledby="calculator-payments-title">
                <h3 id="calculator-payments-title">Таможенные платежи</h3>
                <dl>
                  <div><dt>Таможенный сбор</dt><dd>{calculatorResult?.customsFee !== undefined ? formatRub(calculatorResult.customsFee) : "—"}</dd></div>
                  {calculatorResult?.method === "electric" ? (
                    <>
                      <div><dt>Ввозная пошлина</dt><dd>{formatRub(calculatorResult.importDuty)}</dd></div>
                      <div><dt>Акциз</dt><dd>{formatRub(calculatorResult.excise)}</dd></div>
                      <div><dt>НДС</dt><dd>{formatRub(calculatorResult.vat)}</dd></div>
                    </>
                  ) : calculatorResult?.method === "unified" ? (
                    <div><dt>Единая ставка (пошлина и налоги)</dt><dd>{formatRub(calculatorResult.unifiedPayment)}</dd></div>
                  ) : calculatorResult?.method === "n1-pending" ? (
                    <div><dt>Совокупный таможенный платёж (СТП)</dt><dd>Не рассчитан</dd></div>
                  ) : (
                    <div><dt>Таможенный платёж</dt><dd>—</dd></div>
                  )}
                </dl>
                <h3>Утилизационный сбор</h3>
                <dl>
                  <div><dt>Утилизационный сбор</dt><dd>{calculatorResult?.recyclingFee !== undefined ? formatRub(calculatorResult.recyclingFee) : "—"}</dd></div>
                </dl>
                <dl className="calculator-payments-total">
                  <div><dt>{calculatorResult?.status === "needs-review" ? "ИТОГО: предварительно" : "ИТОГО:"}</dt><dd>{calculatorResult?.status === "ready" || calculatorResult?.status === "needs-review" ? formatRub(calculatorResult.totalPayments) : calculatorResult?.status === "blocked" ? "Расчёт не завершён" : "—"}</dd></div>
                </dl>
              </section>
            </section>
          </section>
        </>
      ) : (
        <section className="catalog-page" aria-labelledby="catalog-title">
          <h1 id="catalog-title">Каталог</h1>
          <form className="catalog-search" onSubmit={handleCatalogSearch}>
            <input
              aria-label="Поиск по каталогу"
              placeholder="Поиск по марке или модели автомобиля"
              value={catalogSearchInput}
              onChange={(event) => setCatalogSearchInput(event.target.value)}
            />
            <button className="find-button" type="submit">Ввод</button>
          </form>
          <div className="catalog-toolbar-row">
            <label className="catalog-brand-control">
              <span>Марка</span>
              <select value={catalogBrandSelection} onChange={(event) => setCatalogBrandSelection(event.target.value)} aria-label="Выбор марки автомобиля">
                <option value="all">Все марки</option>
                {catalogBrands.map((name) => <option value={name} key={name}>{name}</option>)}
              </select>
            </label>
            <div className="catalog-toolbar-actions">
              <div className="catalog-popup-wrap">
                <button className={`catalog-square-button${engineMenuOpen ? " is-active" : ""}`} type="button" aria-label="Тип двигателя" aria-expanded={engineMenuOpen} onClick={() => { setEngineMenuOpen((open) => !open); setSortMenuOpen(false); }}>
                  <span className="catalog-button-caption">Тип</span>
                  <span className="catalog-button-icon">⚡</span>
                </button>
                {engineMenuOpen && (
                  <div className="catalog-popup-menu" role="group" aria-label="Тип двигателя">
                    {[
                      { value: "electric", label: "Электромобили" },
                      { value: "ice", label: "Бензиновые" },
                      { value: "hybrid", label: "Гибриды" },
                    ].map((item) => (
                      <label className="catalog-checkbox-option" key={item.value}>
                        <input type="checkbox" checked={catalogEngineTypes.includes(item.value)} onChange={(event) => setCatalogEngineTypes((current) => event.target.checked ? [...current, item.value] : current.filter((value) => value !== item.value))} />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
              <div className="catalog-popup-wrap">
                <button className={`catalog-square-button${sortMenuOpen ? " is-active" : ""}`} type="button" aria-label="Сортировка" aria-expanded={sortMenuOpen} onClick={() => { setSortMenuOpen((open) => !open); setEngineMenuOpen(false); }}>
                  <span className="catalog-button-caption">Сорт.</span>
                  <span className="catalog-button-icon">A↕Z</span>
                </button>
                {sortMenuOpen && (
                  <div className="catalog-popup-menu catalog-sort-menu" role="radiogroup" aria-label="Сортировка по алфавиту">
                    <div className="catalog-popup-heading">По алфавиту</div>
                    <label className="catalog-checkbox-option">
                      <input type="radio" name="catalog-sort" checked={catalogSort === "asc"} onChange={() => { setCatalogSort("asc"); setSortMenuOpen(false); }} />
                      <span>A–Z</span>
                    </label>
                    <label className="catalog-checkbox-option">
                      <input type="radio" name="catalog-sort" checked={catalogSort === "desc"} onChange={() => { setCatalogSort("desc"); setSortMenuOpen(false); }} />
                      <span>Z–A</span>
                    </label>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="catalog-results-line">
            {catalogLoading ? "Загрузка каталога…" : catalogError ? "Не удалось загрузить каталог" : `Найдено модификаций: ${visibleCars.length}`}
          </div>
          <div className="catalog-list" aria-live="polite">
            {catalogLoading ? (
              <p className="catalog-empty">Загружаем автомобили…</p>
            ) : catalogError ? (
              <p className="catalog-empty">Проверь файл каталога и попробуй обновить страницу.</p>
            ) : visibleCars.length ? (
              <div className="catalog-cards">
                {visibleCars.map((car, index) => {
                  const shown = (value: string, suffix = "") =>
                    value && value !== "—" ? `${value}${suffix}` : "—";
                  const price = car.price && car.price !== "—" ? car.price : "Цена не указана";
                  return (
                    <article className="car-card" key={`${car.brand}-${car.model}-${car.trim}-${index}`}>
                      <div className="car-card-main">
                        <img
                          className="car-card-image"
                          src={catalogImagePath(car.brand, car.model)}
                          alt={`${car.brand} ${car.model}`}
                          loading="lazy"
                          onError={(event) => { event.currentTarget.hidden = true; }}
                          hidden={!catalogImagePath(car.brand, car.model)}
                        />
                        <div className="car-card-content">
                      <div className="car-card-heading">
                        <div className="car-title-group">
                          <h2>{car.brand} {car.model}</h2>
                          <p>{car.trim}</p>
                        </div>
                        <div className="car-price">
                          <span>Цена в Китае</span>
                          <strong>{price}</strong>
                        </div>
                      </div>
                      <div className="car-specs">
                        <div><span>Дата продаж</span><strong>{shown(car.saleDate)}</strong></div>
                        <div><span>Страна рынка</span><strong>{shown(car.country)}</strong></div>
                        <div><span>Тип кузова</span><strong>{shown(car.bodyType)}</strong></div>
                        <div><span>Тип силовой установки</span><strong>{shown(car.type)}</strong></div>
                        <div><span>Двигатель</span><strong>{shown(car.engine)}{car.engineDisplacement !== "—" ? ` · ${car.engineDisplacement} л` : ""}</strong></div>
                        <div><span>ДВС, kW</span><strong>{shown(car.iceKw, " kW")}</strong></div>
                        <div><span>ДВС, PS</span><strong>{shown(car.icePs, " PS")}</strong></div>
                        <div><span>Передний электромотор</span><strong>{shown(car.frontMotorKw, " kW")}</strong></div>
                        <div><span>Задний электромотор</span><strong>{shown(car.rearMotorKw, " kW")}</strong></div>
                        <div><span>System power</span><strong>{shown(car.systemPowerKw, " kW")}</strong></div>
                        <div><span>30 min power</span><strong>{shown(car.power30MinKw, " kW")}</strong></div>
                        <div><span>Мощность электропривода</span><strong>{shown(car.electricPowerPs, " PS")}</strong></div>
                        <div><span>Запас хода</span><strong>{shown(car.range)}</strong></div>
                        <div><span>LiDAR</span><strong>{shown(car.lidar)}</strong></div>
                      </div>
                      {car.sourceUrl !== "—" && /^https?:\/\//i.test(car.sourceUrl) && (
                        <a className="car-source-link" href={car.sourceUrl} target="_blank" rel="noreferrer">Источник: Autohome</a>
                      )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="catalog-empty">По заданным условиям автомобили не найдены.</p>
            )}
          </div>
        </section>
      )}
    </main>
  );
}

export default App;
