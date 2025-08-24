import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      {}
      <div className="footer-accent" />

      <div className="footer-inner">
        {}
        <div className="col brand">
          <div className="logo">
            FrischBox <span className="bag">🌱</span>
          </div>

          <p className="muted">
            Dein kleiner Bio-Markt im Netz: frisches Obst & gesundes Gemüse –
            sorgfältig ausgewählt, fair bepreist und direkt online bestellt.
            Einfach, schnell und genussvoll.
          </p>

          <div className="badges">
            <span className="badge">🌿 Bio-Qualität</span>
            <span className="badge">🧺 Frisch & knackig</span>
            <span className="badge">📦 Einfach bestellen</span>
          </div>
        </div>

        <nav className="col links">
          <h4>Links</h4>
          <ul>
            <li>
              <a href="#">🏠 Startseite</a>
            </li>
            <li>
              <a href="#">🛍️ Produkte</a>
            </li>
            <li>
              <a href="#">🧾 Warenkorb</a>
            </li>
            <li>
              <a href="#">✉️ Kontakt</a>
            </li>
          </ul>
        </nav>

        <div className="col legal">
          <h4>Rechtliches</h4>
          <ul>
            <li>
              <a href="#">📄 Impressum</a>
            </li>
            <li>
              <a href="#">🔒 Datenschutz</a>
            </li>
            <li>
              <a href="#">📘 AGB</a>
            </li>
          </ul>
        </div>

        <div className="col contact">
          <h4>Kontakt</h4>
          <ul className="contact-list">
            <li>
              📧 <a href="mailto:demo@example.com">demo@example.com</a>
            </li>
            <li>📍 Tiflis, GE</li>
            <li>⏰ Mo–Sa: 9–18 Uhr</li>
          </ul>

          <div className="socials">
            <a href="#" aria-label="GitHub">
              🐙
            </a>
            <a href="#" aria-label="X/Twitter">
              ✖️
            </a>
            <a href="#" aria-label="Instagram">
              📸
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <small>© {year} FrischBox 🌱 — Frisches Bio-Obst & Gemüse</small>
      </div>
    </footer>
  );
}
