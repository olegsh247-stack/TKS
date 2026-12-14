import { useEffect, useState, type FormEvent } from "react";

const countries = [
  { id: "china", label: "Китай", available: true },
  { id: "europe", label: "Европа", available: false },
  { id: "usa", label: "США", available: false },
  { id: "japan", label: "Япония", available: false },
] as const;

const currencyCodes = ["USD", "EUR", "CNY", "JPY"] as const;
type CurrencyCode = (typeof currencyCodes)[number];
type CurrencyRate = { code: CurrencyCode; value: number };
type Page = "calculation" | "catalog";

function App() {
  const [page, setPage] = useState<Page>(() =>
    window.location.hash === "#catalog" ? "catalog" : "calculation",
  );
  const [country, setCountry] = useState<(typeof countries)[number]["id"]>("china");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [notice, setNotice] = useState("");
  const [rates, setRates] = useState<CurrencyRate[]>([]);
  const [rateDate, setRateDate] = useState("");
  const [ratesUnavailable, setRatesUnavailable] = useState(false);

  useEffect(() => {
    const syncPage = () => setPage(window.location.hash === "#catalog" ? "catalog" : "calculation");
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRates() {
      try {
        const response = await fetch("https://www.cbr.ru/scripts/XML_daily.asp", {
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
          const value = Number(item.querySelector("Value")?.textContent?.trim().replace(",", "."));
          if (!nominal || !Number.isFinite(value)) throw new Error(`Некорректный курс ${code}`);
          return { code, value: value / nominal };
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
  }, []);

  function handleFind(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!brand.trim() || !model.trim() || !year.trim()) {
      setNotice("Заполни марку, модель и год выпуска.");
      return;
    }
    setNotice("Поиск модификаций пока не подключён.");
  }

  const formatRate = (value: number) =>
    value.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="header-brand-group">
          <a className="brand-name" href="#calculation" aria-label="TKS — расчёт">TKS</a>
          <nav className="site-nav" aria-label="Меню сайта">
            <a className={page === "calculation" ? "nav-link is-active" : "nav-link"} href="#calculation" aria-current={page === "calculation" ? "page" : undefined}>Расчёт</a>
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

            <form className="section-block vehicle-form" onSubmit={handleFind}>
              <label className="field">
                <span>Марка</span>
                <input value={brand} onChange={(event) => setBrand(event.target.value)} placeholder="Например, Toyota" autoComplete="off" />
              </label>
              <label className="field">
                <span>Модель</span>
                <input value={model} onChange={(event) => setModel(event.target.value)} placeholder="Например, RAV4" autoComplete="off" />
              </label>
              <label className="field">
                <span>Год</span>
                <input value={year} onChange={(event) => setYear(event.target.value)} placeholder="Год выпуска" inputMode="numeric" maxLength={4} autoComplete="off" />
              </label>
              <button className="find-button" type="submit">Найти</button>
            </form>
            {notice && <p className="notice" role="status">{notice}</p>}
          </section>

          <section className="workspace-grid">
            <section className="section-block search-results" aria-labelledby="search-results-title">
              <h2 id="search-results-title">Результаты поиска</h2>
            </section>
            <section className="section-block calculation-block" aria-labelledby="calculation-title">
              <h2 id="calculation-title">Расчёт</h2>
            </section>
          </section>
        </>
      ) : (
        <section className="catalog-page" aria-labelledby="catalog-title">
          <h1 id="catalog-title">Каталог</h1>
          <form className="catalog-search" onSubmit={(event) => event.preventDefault()}>
            <input aria-label="Поиск по каталогу" placeholder="Поиск по марке или модели автомобиля" />
            <button className="find-button" type="submit">Ввод</button>
          </form>
          <div className="catalog-tools">
            <label className="catalog-control">
              <span>Фильтр</span>
              <select defaultValue="all" aria-label="Фильтр автомобилей">
                <option value="all">Все автомобили</option>
              </select>
            </label>
            <label className="catalog-control">
              <span>Сортировка</span>
              <select defaultValue="default" aria-label="Сортировка автомобилей">
                <option value="default">По умолчанию</option>
              </select>
            </label>
          </div>
          <div className="catalog-list" aria-live="polite">
            <p className="catalog-empty">Список автомобилей пока пуст.</p>
          </div>
        </section>
      )}
    </main>
  );
}

export default App;
