import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import App from "./App";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Disclaimer from "./pages/Disclaimer";
import NotFound from "./pages/NotFound";
import CookieConsent from "./components/CookieConsent";
import { pageMetadata, missingMetadata } from "./pageMetadata";

export default function SiteRoutes() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    const meta = pageMetadata[path] || missingMetadata;
    document.title = meta.title;
    const url = `https://kursnalista.live${path === "/" ? "/" : path}`;
    document.querySelector('link[rel="canonical"]').href = url;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) document.querySelector(selector).content = meta.description;
    for (const selector of ['meta[name="title"]', 'meta[property="og:title"]', 'meta[name="twitter:title"]']) document.querySelector(selector).content = meta.title;
    for (const selector of ['meta[property="og:url"]', 'meta[name="twitter:url"]']) document.querySelector(selector).content = url;
    document.querySelector('meta[name="robots"]').content = pageMetadata[path] ? "index, follow" : "noindex, follow";
    window.scrollTo(0, 0);
  }, [pathname]);
  return <><Routes>
    <Route path="/" element={<App />} />
    <Route path="/kontakt" element={<Contact />} />
    <Route path="/politika-privatnosti" element={<Privacy />} />
    <Route path="/uslovi-koriscenja" element={<Terms />} />
    <Route path="/odricanje-odgovornosti" element={<Disclaimer />} />
    <Route path="*" element={<NotFound />} />
  </Routes><div className="privacy-settings"><button onClick={() => window.dispatchEvent(new Event("cookie-settings"))}>Podešavanja kolačića</button></div><CookieConsent /></>;
}
