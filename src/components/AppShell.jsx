import {
  Award,
  BookOpen,
  BrainCircuit,
  GraduationCap,
  Languages,
  Menu,
  Search,
  Swords,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n } from "../i18n/LanguageProvider.jsx";

// Reihenfolge + Icons der Navigation; die Labels kommen sprachabhängig aus t().
const NAV_ITEMS = [
  { id: "lab", icon: Swords },
  { id: "units", icon: Search },
  { id: "drills", icon: GraduationCap },
  { id: "iq", icon: BrainCircuit },
];

function rankKeyForProgress(progress) {
  if (progress >= 100) return "rank.conqueror";
  if (progress >= 80) return "rank.marshal";
  if (progress >= 60) return "rank.commander";
  if (progress >= 40) return "rank.knight";
  if (progress >= 20) return "rank.maa";
  return "rank.scout";
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 58" role="img">
        <path d="M4 3h40v34L24 54 4 37Z" />
        <path d="M24 8v38M10 15l14 9 14-9M12 34l12-10 12 10" />
        <circle cx="24" cy="24" r="3" />
      </svg>
    </span>
  );
}

function LanguageToggle() {
  const { lang, setLang, t } = useI18n();
  const next = lang === "de" ? "en" : "de";
  return (
    <button
      className="lang-toggle"
      type="button"
      onClick={() => setLang(next)}
      aria-label={`${t("lang.switch")} (${t(`lang.${next}`)})`}
      title={t("lang.switch")}
    >
      <Languages size={15} aria-hidden="true" />
      <span>{lang.toUpperCase()}</span>
    </button>
  );
}

export default function AppShell({
  activeView,
  onViewChange,
  progress,
  onOpenMethodology,
  children,
}) {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const rankLabel = t(rankKeyForProgress(progress));

  // ⌘/Strg+K fokussiert das sichtbare Einheiten-Suchfeld.
  useEffect(() => {
    function onKey(event) {
      if (
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== "k"
      ) {
        return;
      }
      const inputs = /** @type {NodeListOf<HTMLInputElement>} */ (
        document.querySelectorAll("input[type='search'][data-search-input]")
      );
      let target = null;
      for (const input of inputs) {
        if (input.offsetParent !== null) {
          target = input;
          break;
        }
      }
      target = target ?? inputs[0];
      if (!target) return;
      event.preventDefault();
      target.focus();
      target.select?.();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function navigate(event, view) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onViewChange(view);
    setMenuOpen(false);
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        {t("app.skip")}
      </a>
      <header className="topbar">
        <a
          className="brand"
          href="#lab"
          onClick={(event) => navigate(event, "lab")}
          aria-label={t("app.brandHome")}
          translate="no"
        >
          <BrandMark />
          <span className="brand__copy">
            <span className="brand__name">WAR ROOM</span>
            <span className="brand__sub">AOE IV · PATCH 17.1</span>
          </span>
        </a>

        <nav
          className={`main-nav ${menuOpen ? "is-open" : ""}`}
          aria-label={t("nav.main")}
        >
          <div className="main-nav__pill">
            {NAV_ITEMS.map(({ id, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeView === id ? "is-active" : ""}
                aria-current={activeView === id ? "page" : undefined}
                onClick={(event) => navigate(event, id)}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{t(`nav.${id}`)}</span>
              </a>
            ))}
          </div>
          <div className="main-nav__progress" aria-hidden="true">
            <span>
              <Award size={13} /> {rankLabel}
            </span>
            <strong>{progress}%</strong>
            <i>
              <b style={{ width: `${progress}%` }} />
            </i>
            <small>{t("shell.progressHint")}</small>
          </div>
        </nav>

        <div className="topbar__utility">
          <button
            type="button"
            className="rank-pill"
            aria-label={`${rankLabel} · ${t("shell.progressAria", { value: progress })}`}
            aria-live="polite"
            title={t("shell.progressHint")}
            onClick={() => onViewChange("drills")}
          >
            <Award size={15} aria-hidden="true" />
            <span className="rank-pill__copy">
              <strong>{rankLabel}</strong>
              <i>
                <b style={{ width: `${progress}%` }} />
              </i>
            </span>
            <em>{progress}%</em>
          </button>
          <LanguageToggle />
          <button
            className="icon-button"
            type="button"
            aria-label={t("shell.methodology")}
            title={t("shell.methodology")}
            onClick={onOpenMethodology}
          >
            <BookOpen size={17} aria-hidden="true" />
          </button>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? t("shell.menuClose") : t("shell.menuOpen")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X size={19} aria-hidden="true" />
            ) : (
              <Menu size={19} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {activeView === "lab" ? (
          <h1 className="visually-hidden">{t("app.title")}</h1>
        ) : null}
        {children}
      </main>

      <nav className="mobile-nav" aria-label={t("nav.mobile")}>
        {NAV_ITEMS.map(({ id, icon: Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            className={activeView === id ? "is-active" : ""}
            aria-current={activeView === id ? "page" : undefined}
            onClick={(event) => navigate(event, id)}
          >
            <Icon size={19} aria-hidden="true" />
            <span>{t(`nav.${id}.short`)}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
