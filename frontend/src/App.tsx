import { useState, type FormEvent } from "react";

const countries = [
  { id: "china", label: "Китай", available: true },
  { id: "europe", label: "Европа", available: false },
  { id: "usa", label: "США", available: false },
  { id: "japan", label: "Япония", available: false },
] as const;

function App() {
  const [country, setCountry] = useState<(typeof countries)[number]["id"]>("china");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [notice, setNotice] = useState("");

  function handleFind(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!brand.trim() || !model.trim() || !year.trim()) {
      setNotice("Заполни марку, модель и год выпуска.");
      return;
    }
    setNotice("Поиск модификаций пока не подключён.");
  }

  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="brand-name">TKS</div>
      </header>

      <section className="search-section" aria-label="Поиск автомобиля">
        <div className="section-block country-block">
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
    </main>
  );
}

export default App;
