import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    try { setIsVisible(!localStorage.getItem("cookieConsent")); } catch { setIsVisible(true); }
    const reopen = () => setIsVisible(true);
    window.addEventListener("cookie-settings", reopen);
    return () => window.removeEventListener("cookie-settings", reopen);
  }, []);
  function choose(accepted) {
    try { localStorage.setItem("cookieConsent", accepted ? "accepted" : "rejected"); } catch { /* Consent still applies for this page. */ }
    window.gtag?.("consent", "update", {
      analytics_storage: accepted ? "granted" : "denied",
      ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    });
    setIsVisible(false);
  }
  if (!isVisible) return null;
  return (
    <aside className="cookie-consent-overlay" aria-label="Podešavanja privatnosti">
      <div className="cookie-consent-popup">
        <div className="cookie-consent-body"><p>Dozvoljavate li analitičke kolačiće za Google Analytics? Pregled kurseva radi i bez njih. Oglasi su trenutno isključeni. <Link to="/politika-privatnosti" onClick={() => setIsVisible(false)}>Politika privatnosti</Link>.</p></div>
        <div className="cookie-consent-actions"><button className="cookie-btn cookie-btn-accept" onClick={() => choose(true)}>Prihvatam analitiku</button><button className="cookie-btn cookie-btn-reject" onClick={() => choose(false)}>Odbijam</button></div>
      </div>
    </aside>
  );
}
