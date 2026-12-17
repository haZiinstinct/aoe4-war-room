import {
  Anchor,
  Castle,
  ChevronRight,
  Cross,
  Search,
  Shield,
  Sparkles,
  Sword,
  Target,
  X,
} from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import {
  CATEGORY_ORDER,
  EXPANSION_ORDER,
  romanAge,
} from "../data/localization";
import { useI18n } from "../i18n/LanguageProvider.jsx";
import UnitAvatar from "./UnitAvatar";

const CATEGORY_ICONS = {
  alle: Sparkles,
  infanterie: Shield,
  fernkampf: Target,
  kavallerie: Sword,
  belagerung: Castle,
  marine: Anchor,
  support: Cross,
  sonstige: Sparkles,
};

const IS_MAC =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad|iPod/i.test(navigator.platform ?? navigator.userAgent ?? "");
const SHORTCUT_LABEL = IS_MAC ? "⌘\u00A0K" : "Ctrl\u00A0K";

const NEW_DLC_CIVS = new Set(["vik", "sco"]);

export default function UnitPicker({
  units,
  civilizations,
  selected,
  onSelect,
  initialCategory = "alle",
  hint,
  activeSlotLabel,
  onClose,
}) {
  const {
    t,
    lang,
    unitName,
    roleLabel,
    civName,
    categoryLabel,
    expansionLabel,
  } = useI18n();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [category, setCategory] = useState(initialCategory);
  const [civ, setCiv] = useState("all");
  const [expansion, setExpansion] = useState("all");

  const expansionCivCodes = useMemo(() => {
    const map = new Map();
    for (const c of civilizations) {
      if (!map.has(c.expansion)) map.set(c.expansion, new Set());
      map.get(c.expansion).add(c.code);
    }
    return map;
  }, [civilizations]);

  const visibleCivs = useMemo(() => {
    if (expansion === "all") return civilizations;
    return civilizations.filter((c) => c.expansion === expansion);
  }, [civilizations, expansion]);

  const categoryCounts = useMemo(() => {
    const counts = { alle: units.length };
    for (const unit of units) {
      counts[unit.category] = (counts[unit.category] ?? 0) + 1;
    }
    return counts;
  }, [units]);

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLocaleLowerCase(lang);
    const expSet =
      expansion === "all" ? null : expansionCivCodes.get(expansion);
    return units
      .filter((unit) => {
        if (category !== "alle" && unit.category !== category) return false;
        if (civ !== "all" && !unit.civs.includes(civ)) return false;
        if (expSet && !unit.civs.some((code) => expSet.has(code))) return false;
        if (!needle) return true;
        return `${unitName(unit)} ${unit.name} ${unit.id} ${roleLabel(unit)}`
          .toLocaleLowerCase(lang)
          .includes(needle);
      })
      .sort((a, b) => unitName(a).localeCompare(unitName(b), lang));
  }, [
    category,
    civ,
    expansion,
    expansionCivCodes,
    deferredQuery,
    units,
    unitName,
    roleLabel,
    lang,
  ]);

  function handleExpansionChange(nextExpansion) {
    setExpansion(nextExpansion);
    if (nextExpansion !== "all" && civ !== "all") {
      const expSet = expansionCivCodes.get(nextExpansion);
      if (expSet && !expSet.has(civ)) setCiv("all");
    }
  }

  return (
    <aside className="unit-picker">
      <div className="unit-picker__sheet-head">
        <div>
          <span>{t("lab.pickUnit")}</span>
          {activeSlotLabel ? <strong>{activeSlotLabel}</strong> : null}
        </div>
        {onClose ? (
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label={t("lab.closePicker")}
          >
            <X size={18} aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="unit-picker__controls">
        {activeSlotLabel ? (
          <div className="unit-picker__slot-pill">
            <span>{t("lab.pickingNow")}</span>
            <strong>{activeSlotLabel}</strong>
          </div>
        ) : null}
        {hint ? <p className="unit-picker__hint">{hint}</p> : null}

        <label className="search-field">
          <Search size={15} aria-hidden="true" />
          <span className="sr-only">{t("picker.searchUnit")}</span>
          <input
            type="search"
            name="picker-unit-search"
            data-search-input
            autoComplete="off"
            spellCheck={false}
            value={query}
            placeholder={t("picker.searchPlaceholder")}
            onChange={(event) => setQuery(event.target.value)}
          />
          <kbd aria-hidden="true">{SHORTCUT_LABEL}</kbd>
        </label>

        <div className="unit-picker__selects">
          <div className="picker-field">
            <label className="field-label" htmlFor="picker-expansion">
              {t("picker.expansion")}
            </label>
            <select
              id="picker-expansion"
              name="picker-expansion"
              value={expansion}
              onChange={(event) => handleExpansionChange(event.target.value)}
            >
              {EXPANSION_ORDER.map((id) => (
                <option key={id} value={id}>
                  {id === "all" ? t("picker.allShort") : expansionLabel(id)}
                </option>
              ))}
            </select>
          </div>

          <div className="picker-field">
            <label className="field-label" htmlFor="picker-civilization">
              {t("picker.civ")}
            </label>
            <select
              id="picker-civilization"
              name="picker-civilization"
              value={civ}
              onChange={(event) => setCiv(event.target.value)}
            >
              <option value="all">{t("picker.allShort")}</option>
              {visibleCivs.map((civilization) => (
                <option key={civilization.code} value={civilization.code}>
                  {civName(civilization.code)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div
        className="category-list"
        role="group"
        aria-label={t("picker.categories")}
      >
        {CATEGORY_ORDER.map((id) => {
          if (!categoryCounts[id]) return null;
          const Icon = CATEGORY_ICONS[id];
          return (
            <button
              type="button"
              key={id}
              className={category === id ? "is-active" : ""}
              aria-pressed={category === id}
              onClick={() => setCategory(id)}
            >
              <Icon size={13} aria-hidden="true" />
              <span>{categoryLabel(id)}</span>
              <small>{categoryCounts[id]}</small>
            </button>
          );
        })}
      </div>

      <div className="picker-results">
        <div className="picker-results__head" aria-live="polite">
          <span>{t("picker.unitsCount", { n: filtered.length })}</span>
          <span>
            {category === "alle"
              ? t("picker.allRoles")
              : categoryLabel(category)}
          </span>
        </div>
        <div className="picker-results__scroll">
          {filtered.map((unit) => {
            const isNewDlc =
              unit.unique &&
              unit.civs.length > 0 &&
              unit.civs.every((code) => NEW_DLC_CIVS.has(code));
            return (
              <button
                type="button"
                key={unit.id}
                className={`unit-row ${selected?.id === unit.id ? "is-selected" : ""}`}
                aria-pressed={selected?.id === unit.id}
                onClick={() => onSelect(unit)}
              >
                <UnitAvatar unit={unit} size="small" decorative />
                <span className="unit-row__copy">
                  <strong>{unitName(unit)}</strong>
                  <small>{roleLabel(unit)}</small>
                </span>
                <i className="unit-row__age" aria-hidden="true">
                  {romanAge(unit.minAge)}
                </i>
                {isNewDlc ? (
                  <i
                    className="unit-row__dlc"
                    title={expansionLabel("raiders-of-the-north")}
                  >
                    {t("picker.newDlc")}
                  </i>
                ) : unit.unique ? (
                  <i className="unit-row__unique" title={t("explorer.unique")}>
                    U
                  </i>
                ) : null}
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            );
          })}
          {!filtered.length ? (
            <div className="empty-list">{t("picker.empty")}</div>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
