import { positiveRate, middleRate } from "../lib/rates";

const currencyNames = {
  EUR: "Euro",
  USD: "Američki dolar",
  GBP: "Funta Sterlinga",
  CHF: "Švajcarski franak",
  AUD: "Australijski dolar",
  CAD: "Kanadski dolar",
  CZK: "Češka kruna",
  DKK: "Danska kruna",
  HUF: "Mađarska forinta",
  NOK: "Norveška kruna",
  SEK: "Švedska kruna",
  BAM: "Konvertibilna marka",
  RUB: "Ruska rublja",
  HRK: "Hrvatska kuna",
  JPY: "Japanski jen",
  CNY: "Kineski juan",
  PLN: "Poljski zlot",
  TRY: "Turska lira",
  RON: "Rumunski lej",
  BGN: "Bugarski lev",
  MKD: "Makedonski denar",
  INR: "Indijska rupija",
  KWD: "Kuvajtski dinar",
  AED: "UAE dirham",
  BYN: "Beloruska rublja"
};

function ExchangeRateTable({ exchangeRates, selectedCurrency, referenceOnly = false }) {
  const rate = exchangeRates.find(row => row.currency === selectedCurrency);
  if (!rate) return <p className="data-note">Kurs za {selectedCurrency} trenutno nije dostupan iz ovog izvora. Proverite listu na sajtu banke.</p>;
  const format = value => positiveRate(value) ? Number(value).toFixed(4) : "—";
  return (
    <div className="exchange-rate-table">
      <table>
        <caption>{currencyNames[selectedCurrency] || selectedCurrency} · RSD za jedinicu izvorne liste</caption>
        <thead><tr><th scope="col">Valuta</th><th scope="col">Kupovni</th><th scope="col">{positiveRate(rate.middleRate) ? "Srednji (izvor)" : "Prosek kupovnog i prodajnog"}</th><th scope="col">Prodajni</th></tr></thead>
        <tbody><tr><td>{rate.currency}</td><td>{referenceOnly ? "—" : format(rate.buyingRate)}</td><td>{format(middleRate(rate))}</td><td>{referenceOnly ? "—" : format(rate.sellingRate)}</td></tr></tbody>
      </table>
      <p className="data-note">{rate.date ? `Datum iz podatka: ${rate.date}. Proverite datum važenja kod izvora.` : "Datum važenja nije dostupan; proverite kod izvora."}</p>
    </div>
  );
}
export default ExchangeRateTable;
