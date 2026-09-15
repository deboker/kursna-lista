import { useState } from "react";
import { positiveRate, middleRate, convertAmount } from "../lib/rates";

const supported = ["EUR", "USD", "GBP", "CHF"];

export default function CurrencyConverter({ allBankRates }) {
  const banks = Object.keys(allBankRates).filter(bank => allBankRates[bank].some(rate => supported.includes(rate.currency)));
  const [bankChoice, setBankChoice] = useState("");
  const selectedBank = banks.includes(bankChoice) ? bankChoice : banks[0];
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("EUR");
  const [toCurrency, setToCurrency] = useState("RSD");
  const [rateType, setRateType] = useState("srednji");
  const [requested, setRequested] = useState(false);
  const selectedRates = allBankRates[selectedBank] || [];
  const currencies = ["RSD", ...supported.filter(code => selectedRates.some(rate => rate.currency === code))];
  function getRate(code) {
    if (code === "RSD") return 1;
    const rate = selectedRates.find(row => row.currency === code);
    if (!rate) return null;
    if (selectedBank === "Narodna Banka Srbije" && rateType !== "srednji") return null;
    return rateType === "srednji" ? middleRate(rate) : positiveRate(rate[rateType === "kupovni" ? "buyingRate" : "sellingRate"]);
  }
  const result = convertAmount(amount, getRate(fromCurrency), getRate(toCurrency));
  if (!banks.length) return <p className="data-note">Kursevi za kalkulator trenutno nisu dostupni.</p>;
  return (
    <div className="currency-converter">
      <h2>Konvertor valuta</h2>
      <form className="converter-form" onChange={() => setRequested(false)} onSubmit={event => { event.preventDefault(); setRequested(true); }}>
        <div className="form-group"><label htmlFor="converter-bank">Banka:</label><select id="converter-bank" value={selectedBank} onChange={event => setBankChoice(event.target.value)}>{banks.map(bank => <option key={bank}>{bank}</option>)}</select></div>
        <div className="form-group"><label htmlFor="rate-type">Tip kursa:</label><select id="rate-type" value={rateType} onChange={event => setRateType(event.target.value)}><option value="kupovni">Kupovni kurs</option><option value="srednji">Srednji / izračunati prosek</option><option value="prodajni">Prodajni kurs</option></select></div>
        <div className="form-group"><label htmlFor="amount">Iznos:</label><input id="amount" type="number" min="0.01" step="0.01" required value={amount} onChange={event => setAmount(event.target.value)} placeholder="Unesite iznos" /></div>
        <div className="form-row">
          <div className="form-group"><label htmlFor="from-currency">Iz:</label><select id="from-currency" value={fromCurrency} onChange={event => setFromCurrency(event.target.value)}>{[...new Set([fromCurrency, ...currencies])].map(code => <option key={code} disabled={!currencies.includes(code)}>{code}</option>)}</select></div>
          <div className="form-group"><label htmlFor="to-currency">U:</label><select id="to-currency" value={toCurrency} onChange={event => setToCurrency(event.target.value)}>{[...new Set([toCurrency, ...currencies])].map(code => <option key={code} disabled={!currencies.includes(code)}>{code}</option>)}</select></div>
        </div>
        <button className="convert-btn">Konvertuj</button>
        {requested && <div className="converter-result" role="status">{result !== null ? `Procena: ${result.toFixed(2)} ${toCurrency}` : "Izabrani kurs nije dostupan. Za NBS izaberite srednji kurs; za druge izvore proverite valutu i tip kursa."}</div>}
        <p className="converter-note">Informativna procena za EUR, USD, GBP i CHF. Naknade nisu uključene. Srednji kurs je preuzet iz izvora ili izračunat kao prosek kupovnog i prodajnog. <a href="#izvori">Način obračuna i ograničenja</a>.</p>
      </form>
    </div>
  );
}
