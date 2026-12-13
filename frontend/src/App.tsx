import { useState, type FormEvent } from "react";

const countries = [
  { id: "china", label: "Китай", available: true },
  { id: "europe", label: "Европа", available: false },
  { id: "usa", label: "США", available: false },
  { id: "japan", label: "Япония", available: false },
] as const;

const resultCards = [
  { id: "vehicle", label: "Блок 1", title: "Автомобиль и параметры" },
  { id: "price", label: "Блок 2", title: "Цена и курс ЦБ РФ" },
  { id: "customs", label: "Блок 3", title: "Таможенные платежи" },
  { id: "recycling", label: "Блок 4", title: "Утилизационный сбор" },
  { id: "total", label: "Блок 5", title: "Итог TKS" },
  { id: "delivery", label: "Блок 6", title: "Доставка, СВХ, брокер" },
];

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

    setNotice("Поиск и расчёт пока не подключены. Поля готовы для следующего этапа разработки.");
  }

  function clearForm() {
    setBrand("");
    setModel("");
    setYear("");
    setNotice("");
  }

  function handleCalculateAll() {
    setNotice("Поиск модификаций и расчёт пока не подключены. Сейчас это макет единственной страницы калькулятора.");
  }

  return (
    <main className="calculator-layout">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-name">TKS</div>
          <div className="brand-caption">Таможенный калькулятор</div>
        </div>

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

        <form className="vehicle-form" onSubmit={handleFind}>
          <label className="field">
            <span>Марка</span>
            <input
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              placeholder="например, марка"
              autoComplete="off"
            />
          </label>

          <label className="field">
            <span>Модель</span>
            <input
              value={model}
              onChange={(event) => setModel(event.target.value)}
              placeholder="например, модель"
              autoComplete="off"
            />
          </label>

          <label className="field">
            <span>Год</span>
            <input
              value={year}
              onChange={(event) => setYear(event.target.value)}
              placeholder="год выпуска"
              inputMode="numeric"
              maxLength={4}
              autoComplete="off"
            />
          </label>

          <button className="find-button" type="submit">Найти</button>
        </form>

        {notice && <p className="notice" role="status">{notice}</p>}
      </aside>

      <section className="results-panel" aria-labelledby="results-title">
        <h1 id="results-title">Результаты и расчёт</h1>

        <div className="results-notice">
          Поиск и расчёт пока не подключены, поэтому цифр нет. Ниже структура будущей карточки расчёта.
        </div>

        <div className="result-grid">
          {resultCards.map((card) => (
            <article className="result-card" key={card.id}>
              <div className="result-label">{card.label}</div>
              <h2>{card.title}</h2>
              <div className="result-value" aria-label="Нет данных">—</div>
            </article>
          ))}
        </div>

        <div className="result-actions">
          <button className="action-button clear-button" type="button" onClick={clearForm}>Очистить</button>
          <button className="action-button selected-button" type="button" disabled>Рассчитать выбранные</button>
          <button className="action-button all-button" type="button" onClick={handleCalculateAll}>Рассчитать все</button>
        </div>
      </section>
    </main>
  );
}

export default App;
