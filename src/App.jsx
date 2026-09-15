import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import CurrencySelector from "./components/CurrencySelector";
import ExchangeRateTable from "./components/ExchangeRateTable";
import CurrencyConverter from "./components/CurrencyConverter";
import ExchangeGuide from "./components/ExchangeGuide";
import { banks } from "./banks";
import { validRates } from "./lib/rates";
import backgroundImage from "./assets/7405151_3647208.jpg";
import exchangeIcon from "./assets/exchange.svg";

function App() {
  const [rates, setRates] = useState({});
  const [completed, setCompleted] = useState([]);
  const [selectedCurrency, setSelectedCurrency] = useState("EUR");
  const [attempt, setAttempt] = useState(0);
  const loading = completed.length < banks.length;
  const allBankRates = Object.fromEntries(banks.map(bank => [bank.name, rates[bank.id] || []]));
  const availableCount = Object.values(rates).filter(rows => rows.length > 0).length;

  useEffect(() => {
    const controller = new AbortController();
    banks.forEach(async bank => {
      try {
        const response = await axios.get(`/.netlify/functions/${bank.id}`, {
          timeout: 20000,
          signal: controller.signal,
        });
        if (!controller.signal.aborted) {
          setRates(current => ({ ...current, [bank.id]: validRates(response.data) }));
        }
      } catch {
        // Each source fails independently; keep other banks and the guide available.
      } finally {
        if (!controller.signal.aborted) setCompleted(current => [...current, bank.id]);
      }
    });
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setRates({});
    setCompleted([]);
    setAttempt(current => current + 1);
  }

  return (
    <div className="app">
      <div className="background-overlay" aria-hidden="true">
        <div className="bg-image" style={{ backgroundImage: `url(${backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="background-gradient" />
      </div>
      <header className="site-header">
        <Link to="/" className="brand"><img src={exchangeIcon} alt="" className="brand-icon" /><span className="brand-name">Kursna Lista .live</span></Link>
        <nav className="site-nav" aria-label="Glavna navigacija">
          <a href="#kursevi">Kursevi</a><a href="#vodic">Vodič</a><a href="#izvori">Izvori</a><Link to="/kontakt">Kontakt</Link>
        </nav>
      </header>
      <main>
        <h1>Kursna lista banaka u Srbiji</h1>
        <section id="about" className="about-section">
          <h2>Razumite kurs pre nego što zamenite novac</h2>
          <p>Pregled dostupnih kursnih lista i kalkulator za informativno preračunavanje valuta. Ako prodajete devize banci, gledajte kupovni kurs. Ako ih kupujete od banke, gledajte prodajni kurs.</p>
          <p>Podaci se preuzimaju pri otvaranju stranice. Dostupnost zavisi od izvora, a objavljeni kurs nije garancija ponude na šalteru ili u aplikaciji. <a href="#izvori">Pročitajte kako prikupljamo i prikazujemo podatke.</a></p>
        </section>
        <div id="kursevi" className="app-container">
          <section className="main-content" aria-label="Pregled kurseva">
            <CurrencySelector selectedCurrency={selectedCurrency} onCurrencyChange={setSelectedCurrency} />
            <p className="data-note" role="status">
              {loading ? `Učitavanje izvora (${completed.length}/${banks.length}). Dostupni podaci se prikazuju odmah.` : availableCount ? `Podaci dostupni za ${availableCount} od ${banks.length} izvora. Nedostajući kursevi nisu procenjeni.` : "Kursevi trenutno nisu dostupni. Proverite izvorne liste banaka; vodič ispod ostaje dostupan."}
            </p>
            {!loading && <button className="show-results-btn" onClick={retry}>Ponovo učitaj kurseve</button>}
            <p className="data-note">Vrednosti su u RSD za obračunsku jedinicu izvorne liste. Za JPY, HUF i druge valute proverite paritet (npr. 1 ili 100 jedinica) kod izvora. Različiti kanali i datumi nisu direktno uporedivi.</p>
            {banks.map(bank => (
              <section key={bank.id} className="bank-section" aria-label={bank.name}>
                <h2 className="bank-name"><a href={bank.url} target="_blank" rel="noopener noreferrer" className="bank-link"><img src={bank.logo} alt="" className="bank-logo" />{bank.name}</a></h2>
                {completed.includes(bank.id) ? <ExchangeRateTable exchangeRates={rates[bank.id] || []} selectedCurrency={selectedCurrency} referenceOnly={bank.id === "scrape"} /> : <p className="data-note">Učitavanje kursne liste…</p>}
                {bank.id === "scrape" && <p className="data-note">Referentni podaci NBS preko servisa <a href="https://kurs.resenje.org/">Kurs API</a>. NBS nije ponuda banke za zamenu novca.</p>}
              </section>
            ))}
          </section>
          <aside className="right-sidebar" aria-label="Kalkulator">
            {availableCount > 0 ? <CurrencyConverter allBankRates={allBankRates} /> : <div className="about-section"><h2>Kako se računa iznos?</h2><p>Devize u dinare: iznos × kupovni kurs.</p><p>Dinari u devize: iznos ÷ prodajni kurs.</p><p><a href="#primer">Pogledajte primer sa provizijom.</a></p></div>}
          </aside>
        </div>
        <ExchangeGuide />
      </main>
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section"><h2>Kursna Lista .live</h2><p>Nezavisan pregled kursnih lista. Ne obavljamo zamenu novca i ne predstavljamo banke čije liste prikazujemo.</p></div>
          <div className="footer-section"><h2>Informacije</h2><ul><li><a href="#vodic">Vodič za razmenu valuta</a></li><li><a href="#izvori">Izvori i metodologija</a></li><li><Link to="/kontakt">Kontakt i prijava greške</Link></li></ul></div>
          <div className="footer-section"><h2>Uslovi i privatnost</h2><ul><li><Link to="/politika-privatnosti">Politika privatnosti</Link></li><li><Link to="/uslovi-koriscenja">Uslovi korišćenja</Link></li><li><Link to="/odricanje-odgovornosti">Odricanje odgovornosti</Link></li></ul></div>
        </div>
        <p className="disclaimer-text">Kursevi i proračuni su informativni. Konačan iznos, proviziju i uslove proverite kod banke pre transakcije.</p>
      </footer>
    </div>
  );
}
export default App;
