import { Link } from "react-router-dom";

export default function ExchangeGuide() {
  return (
    <article id="vodic" className="exchange-guide">
      <header><h2>Vodič za čitanje kursne liste</h2><p>Praktična objašnjenja i računski primeri za korišćenje ovog pregleda.</p></header>
      <section>
        <h3>Kupovni ili prodajni: iz čije perspektive?</h3>
        <p>Nazivi se odnose na banku. Kada donosite 100 EUR i želite dinare, banka kupuje vaše evre i primenjuje kupovni kurs. Kada donosite dinare i želite 100 EUR, banka vam prodaje evre i primenjuje prodajni kurs. Zato viši kupovni kurs znači više dinara za iste devize, a niži prodajni kurs znači manje dinara potrebnih za kupovinu iste količine deviza.</p>
        <p>Srednji kurs služi kao referenca. Ne znači da možete zameniti novac po toj vrednosti. U tabeli posebno označavamo aritmetički prosek kupovnog i prodajnog kursa kada izvor nije dostavio srednji kurs; takav prosek nije zvanični srednji kurs NBS.</p>
      </section>
      <section id="primer">
        <h3>Primer: kada bolji kurs ipak daje manji iznos</h3>
        <p>Sledeće vrednosti su izmišljene radi objašnjenja i nisu današnji kursevi niti ponude konkretnih banaka. Pretpostavimo da prodajete 500 EUR i da se kurs odnosi na 1 EUR.</p>
        <div className="exchange-rate-table"><table><caption>Ilustracija prodaje 500 EUR za dinare</caption><thead><tr><th>Ponuda</th><th>Kupovni kurs</th><th>Bruto iznos</th><th>Naknada</th><th>Neto iznos</th></tr></thead><tbody><tr><td>A</td><td>116,80 RSD</td><td>58.400 RSD</td><td>0 RSD</td><td>58.400 RSD</td></tr><tr><td>B</td><td>117,00 RSD</td><td>58.500 RSD</td><td>200 RSD</td><td>58.300 RSD</td></tr></tbody></table></div>
        <p>Bez naknade ponuda B daje 100 dinara više. Posle prikazane naknade ponuda A daje 100 dinara više. Za prodaju deviza koristite: neto dinari = iznos deviza × kupovni kurs − naknada u dinarima. Uvek proverite kako se konkretna naknada obračunava.</p>
        <p>Ako umesto toga kupujete 500 EUR po hipotetičkom prodajnom kursu 117,50, potrebno je 58.750 RSD pre naknada. Ako imate budžet od 60.000 RSD, podelite ga sa 117,50: dobijate približno 510,64 EUR, pre naknada i pravila zaokruživanja banke.</p>
      </section>
      <section>
        <h3>Četiri stvari koje treba proveriti pre poređenja</h3>
        <ol>
          <li><strong>Datum liste.</strong> Datum preuzimanja stranice nije nužno datum važenja kursa. Liste sa različitim datumima ne predstavljaju istovremene ponude.</li>
          <li><strong>Obračunska jedinica (paritet).</strong> Kurs može biti izražen za 1, 100 ili više jedinica valute. Na primer, 75 RSD za 100 JPY znači 0,75 RSD za 1 JPY. Prvo svedite oba kursa na istu jedinicu.</li>
          <li><strong>Devize ili efektiva.</strong> Novac na deviznom računu i gotove novčanice mogu imati različite kurseve. Proverite i da li ponuda važi na šalteru ili u elektronskom bankarstvu.</li>
          <li><strong>Konačan iznos.</strong> Pitajte za sve naknade, zaokruživanje i uslove ponude. Razlika u kursu sama po sebi nije dovoljna za odluku.</li>
        </ol>
      </section>
      <section id="izvori">
        <h3>Izvori, način obračuna i ograničenja</h3>
        <p>Kursna Lista .live prikazuje podatke koje automatski preuzima iz javnih kursnih lista. Link uz naziv banke vodi na njen sajt, gde možete proveriti važeću ponudu. Referentne podatke NBS dobijamo preko nezavisnog servisa <a href="https://kurs.resenje.org/">Kurs API</a>, a ne direktnom vezom sa NBS. Zvanične informacije proverite na sajtu <a href="https://www.nbs.rs/">Narodne banke Srbije</a>. Addiko podatke preuzimamo sa stranice <a href="https://nle.in.rs/kursna/lista.htm">nle.in.rs</a>, pa i njih proverite kod banke.</p>
        <p>Preuzimanje se pokreće pri otvaranju stranice i dugmetom za ponovno učitavanje. Ne pratimo izmene u realnom vremenu. Izvor može biti nedostupan ili promeniti format; odsustvo podatka ne znači da banka ne posluje tom valutom. Za AIK trenutno nemamo pouzdan izvor i ne prikazujemo procenjene kurseve.</p>
        <p>Datum koji neki izvori dostavljaju može označavati preuzimanje, a ne važenje liste. Zato ga označavamo kao datum iz podatka i tražimo proveru kod izvora. Vrednosti u tabelama zadržavaju obračunsku jedinicu izvorne liste. Zbog razlika u datumima, paritetima i kanalima ne proglašavamo jednu banku najpovoljnijom.</p>
        <p>Kalkulator je ograničen na EUR, USD, GBP i CHF, za koje koristi kurs za jednu jedinicu valute. Srednji kurs ili izračunati prosek daje referentnu procenu; izbor kupovnog ili prodajnog kursa primenjuje taj tip na obe strane preračuna. Konverzija dve strane valute preko dinara zato nije obavezujuća ponuda banke. Provizije nisu uključene.</p>
        <p>Ako primetite neslaganje, <Link to="/kontakt">prijavite grešku</Link> uz naziv banke, valutu, datum i link do izvorne liste. Nemojte slati broj računa, kartice ili druge finansijske podatke. Do provere koristite zvaničnu listu banke.</p>
      </section>
      <section id="faq">
        <h3>Česta pitanja</h3>
        <h4>Zašto iznos u banci nije isti kao u kalkulatoru?</h4><p>Mogući razlozi su druga vrsta kursa, promena kursa posle preuzimanja, naknada ili drugačija ponuda za gotovinu i račun. Uporedite datum, tip kursa i konačan obračun sa bankom.</p>
        <h4>Zašto pojedina tabela nema kurs za izabranu valutu?</h4><p>Izvor možda nije dostupan, nije vratio tu valutu ili nije poslao upotrebljivu vrednost. Prikazujemo poruku umesto nule ili procene. Ostale dostupne liste možete nastaviti da koristite.</p>
        <h4>Da li mi je potreban račun u banci?</h4><p>To zavisi od usluge i uslova konkretne banke. Pre odlaska proverite da li banka obavlja željenu zamenu za neklijente, potrebna dokumenta i dostupnost gotovine.</p>
      </section>
    </article>
  );
}
