import { Link } from "react-router-dom";
export default function NotFound() {
  return <main className="app"><div className="legal-page"><h1>Stranica nije pronađena</h1><p>Adresa ne odgovara dostupnoj stranici.</p><Link to="/">Otvorite kursnu listu i vodič za razmenu valuta</Link></div></main>;
}
