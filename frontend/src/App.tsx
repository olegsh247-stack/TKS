import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  CarFront,
  Check,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  FileCheck2,
  Globe2,
  Menu,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Wallet,
  X,
} from "lucide-react";

const countries = [
  { id: "china", label: "Китай", flag: "🇨🇳" },
  { id: "europe", label: "Европа", flag: "🇪🇺" },
  { id: "usa", label: "США", flag: "🇺🇸" },
  { id: "japan", label: "Япония", flag: "🇯🇵" },
] as const;

type CountryId = (typeof countries)[number]["id"];

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Найди автомобиль",
    description:
      "Укажи марку, модель и год. Мы подберём реальные модификации и технические характеристики.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Выбери модификацию",
    description:
      "Сверь двигатель, объём, мощность и тип привода. Цена подтверждается источником или вводится вручную.",
  },
  {
    number: "03",
    icon: Calculator,
    title: "Получи расчёт",
    description:
      "Увидь таможенные платежи, утилизационный сбор и отдельный полный ориентировочный итог.",
  },
];

function App() {
  const [country, setCountry] = useState<CountryId>("china");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [notice, setNotice] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!brand.trim() || !model.trim() || !year.trim()) {
      setNotice("Заполни марку, модель и год выпуска — тогда можно будет начать поиск.");
      return;
    }
    const selectedCountry = countries.find((item) => item.id === country);
    setNotice(
      `Запрос «${brand.trim()} ${model.trim()}, ${year.trim()}» (${selectedCountry?.label}) подготовлен. Подключение поисковых источников — следующий этап разработки.`,
    );
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="TKS — на главную">
          <span className="brand-mark">T</span>
          <span className="brand-word">TKS</span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Основная навигация">
          <a href="#advantages" onClick={() => setMenuOpen(false)}>Возможности</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>Как это работает</a>
          <a className="nav-cta" href="#search" onClick={() => setMenuOpen(false)}>
            Подобрать автомобиль <ArrowRight size={16} />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> КАЛЬКУЛЯТОР ВВОЗА АВТОМОБИЛЕЙ</div>
            <h1>Таможенные платежи.<br /><span>Без догадок.</span></h1>
            <p className="hero-description">
              Подбери автомобиль, проверь характеристики и узнай, во сколько
              обойдётся ввоз в Россию — с понятной расшифровкой каждого платежа.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#search">
                Найти автомобиль <ArrowRight size={18} />
              </a>
              <a className="text-link" href="#how-it-works">Как это работает <ChevronDown size={16} /></a>
            </div>
            <div className="hero-assurance">
              <span><ShieldCheck size={16} /> Нормативные основания</span>
              <span><FileCheck2 size={16} /> Прозрачная расшифровка</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Состав расчёта TKS">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-glow" />
            <div className="calculation-card">
              <div className="calculation-card-top">
                <div>
                  <span className="card-overline">СТРУКТУРА РАСЧЁТА</span>
                  <h2>Расчёт TKS</h2>
                </div>
                <span className="card-icon"><Calculator size={22} /></span>
              </div>
              <div className="card-car">
                <div className="car-symbol"><CarFront size={36} strokeWidth={1.6} /></div>
                <div>
                  <strong>Твой автомобиль</strong>
                  <span>Точная модификация</span>
                </div>
                <BadgeCheck className="verified-icon" size={19} />
              </div>
              <div className="calculation-lines">
                <div className="calculation-line">
                  <span><span className="line-icon blue"><Wallet size={16} /></span> Таможенные платежи</span>
                  <span className="line-status">Расшифровка</span>
                </div>
                <div className="calculation-line">
                  <span><span className="line-icon violet"><CircleDollarSign size={16} /></span> Утилизационный сбор</span>
                  <span className="line-status">Отдельно</span>
                </div>
                <div className="calculation-line">
                  <span><span className="line-icon amber"><Globe2 size={16} /></span> Доставка и оформление</span>
                  <span className="line-status">Отдельно</span>
                </div>
              </div>
              <div className="card-total">
                <span>Итог TKS</span>
                <strong>Цена + платежи + утильсбор</strong>
              </div>
              <div className="card-footnote"><Check size={14} /> Без смешения таможни и доставки</div>
            </div>
            <div className="floating-note note-top"><span className="note-check"><Check size={13} /></span> Проверка нормативов</div>
            <div className="floating-note note-bottom"><Clock3 size={15} /> Курс ЦБ на дату расчёта</div>
          </div>
        </section>

        <section className="search-section" id="search">
          <div className="section-heading search-heading">
            <div>
              <div className="eyebrow eyebrow-dark">НАЧНИ С ПОИСКА</div>
              <h2>Какой автомобиль ищем?</h2>
              <p>Выбери направление и укажи основные данные автомобиля.</p>
            </div>
            <div className="search-heading-icon"><Search size={25} /></div>
          </div>

          <form className="search-panel" onSubmit={handleSubmit}>
            <div className="field-group country-field">
              <span className="field-label">Страна поиска</span>
              <div className="country-options" role="group" aria-label="Страна поиска">
                {countries.map((item) => (
                  <button
                    className={`country-option${country === item.id ? " is-selected" : ""}`}
                    type="button"
                    key={item.id}
                    aria-pressed={country === item.id}
                    onClick={() => setCountry(item.id)}
                  >
                    <span className="country-flag">{item.flag}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="search-fields">
              <label className="field-group">
                <span className="field-label">Марка</span>
                <input value={brand} onChange={(event) => setBrand(event.target.value)} placeholder="Например, Lexus" autoComplete="off" />
              </label>
              <label className="field-group">
                <span className="field-label">Модель</span>
                <input value={model} onChange={(event) => setModel(event.target.value)} placeholder="Например, RX" autoComplete="off" />
              </label>
              <label className="field-group year-field">
                <span className="field-label">Год выпуска</span>
                <input value={year} onChange={(event) => setYear(event.target.value)} placeholder="2025" inputMode="numeric" maxLength={4} />
              </label>
              <button className="button button-primary search-button" type="submit">
                <Search size={18} /> Найти автомобиль
              </button>
            </div>
            {notice && <p className="search-notice" role="status">{notice}</p>}
            <div className="search-footnote"><span className="footnote-dot" /> Поиск по всем подключённым источникам выбранного направления</div>
          </form>
        </section>

        <section className="advantages-section" id="advantages">
          <div className="section-heading centered-heading">
            <div className="eyebrow eyebrow-dark">ПОНЯТНО И ПРОВЕРЯЕМО</div>
            <h2>Всё важное — в одном расчёте</h2>
            <p>Не просто итоговая цифра, а понятная структура расходов и основания расчёта.</p>
          </div>
          <div className="advantage-grid">
            <article className="advantage-card">
              <div className="advantage-icon icon-blue"><CarFront size={23} /></div>
              <h3>Точная модификация</h3>
              <p>Двигатель, объём, мощность и тип силовой установки — параметры, от которых зависит расчёт.</p>
            </article>
            <article className="advantage-card">
              <div className="advantage-icon icon-violet"><FileCheck2 size={23} /></div>
              <h3>Понятные платежи</h3>
              <p>Таможенные начисления и утилизационный сбор показываются отдельно, со своими основаниями.</p>
            </article>
            <article className="advantage-card">
              <div className="advantage-icon icon-amber"><CircleDollarSign size={23} /></div>
              <h3>Полная картина расходов</h3>
              <p>Итог TKS не смешивается с доставкой, СВХ и услугами брокера.</p>
            </article>
          </div>
        </section>

        <section className="steps-section" id="how-it-works">
          <div className="section-heading">
            <div className="eyebrow eyebrow-dark">ТРИ ПРОСТЫХ ШАГА</div>
            <h2>От поиска до понятного итога</h2>
            <p>Весь путь построен вокруг точных данных автомобиля и проверяемых правил.</p>
          </div>
          <div className="steps-grid">
            {steps.map((step) => {
              const StepIcon = step.icon;
              return (
                <article className="step-card" key={step.number}>
                  <div className="step-topline"><span>{step.number}</span><StepIcon size={22} /></div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="bottom-cta">
          <div className="bottom-cta-icon"><Calculator size={24} /></div>
          <div>
            <h2>Начнём с твоего автомобиля?</h2>
            <p>Укажи марку, модель и год — первый шаг к расчёту уже здесь.</p>
          </div>
          <a className="button button-light" href="#search">Перейти к поиску <ArrowRight size={17} /></a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top"><span className="brand-mark">T</span><span className="brand-word">TKS</span></a>
        <span>Калькулятор таможенных платежей при ввозе автомобилей в Россию.</span>
        <span className="footer-note">Информационный расчёт. Итог зависит от подтверждённых данных и действующих норм.</span>
      </footer>
    </div>
  );
}

export default App;
