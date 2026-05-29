"use client";

import { ui } from "@/data/i18n";
import { useApp } from "@/context/AppContext";

export function SiteFooter() {
  const { locale, theme, setLocale, toggleTheme } = useApp();
  const copy = ui[locale];

  return (
    <footer className="site-footer">
      <p className="site-footer__disclaimer">{copy.disclaimer}</p>
      <div className="site-footer__controls">
        <div className="toggle-group" role="group" aria-label={copy.language}>
          <button
            type="button"
            className={`toggle-group__btn ${locale === "id" ? "toggle-group__btn--active" : ""}`}
            onClick={() => setLocale("id")}
            aria-pressed={locale === "id"}
          >
            ID
          </button>
          <button
            type="button"
            className={`toggle-group__btn ${locale === "en" ? "toggle-group__btn--active" : ""}`}
            onClick={() => setLocale("en")}
            aria-pressed={locale === "en"}
          >
            EN
          </button>
        </div>
        <button
          type="button"
          className="toggle-group__btn theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? copy.lightMode : copy.darkMode}
        >
          {theme === "dark" ? copy.lightMode : copy.darkMode}
        </button>
      </div>
    </footer>
  );
}
