import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ChevronRight,
  Coins,
  Crosshair,
  Filter,
  Footprints,
  Heart,
  ListFilter,
  Search,
  Shield,
  Sparkles,
  Swords,
  Target,
  Zap,
} from "lucide-react";
import { memo, useDeferredValue, useMemo, useState } from "react";
import {
  bonusGroupLabel,
  CATEGORY_ORDER,
  EXPANSION_ORDER,
  romanAge,
} from "../data/localization";
import { useI18n } from "../i18n/LanguageProvider.jsx";
import { EDGE_DISPLAY_LIMIT } from "../lib/matchup.config";
import {
  DEFAULT_SETTINGS,
  formatRatio,
  getFavoredTargets,
  getThreats,
  primaryWeapon,
  statsAt,
  weaponBaseDps,
} from "../lib/matchup";
import UnitAvatar from "./UnitAvatar";

const AGES = [1, 2, 3, 4];
const SORT_KEYS = ["name", "cost", "hp", "dps", "speed", "age"];

const Stat = memo(
  /**
   * @param {{ icon: import("lucide-react").LucideIcon, label: string, value: import("react").ReactNode, tone?: string }} props
   */
  function Stat({ icon: Icon, label, value, tone = "default" }) {
    return (
      <div className={`dossier-stat dossier-stat--${tone}`}>
        <span className="dossier-stat__icon" aria-hidden="true">
          <Icon size={15} />
        </span>
        <div className="dossier-stat__copy">
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      </div>
    );
  },
);

const MatchupRow = memo(
  /**
   * @param {{ entry: import("../types.js").CounterCandidate, type: string, onOpen: (unit: import("../types.js").Unit) => void }} props
   */
  function MatchupRow({ entry, type, onOpen }) {
    const { t, unitName, roleLabel, lang } = useI18n();
    const isStrong = type === "strong";
    const meter = Math.min(
      100,
      Math.round(
        (Math.abs(entry.result.edgeClamped ?? 0) / EDGE_DISPLAY_LIMIT) * 100,
      ),
    );
    return (
      <button
        type="button"
        className="dossier-matchup-row"
        onClick={() => onOpen(entry.unit)}
      >
        <UnitAvatar unit={entry.unit} size="small" decorative />
        <span className="dossier-matchup-row__name">
          <strong>{unitName(entry.unit)}</strong>
          <small>{roleLabel(entry.unit)}</small>
        </span>
        <span
          className={`effect-meter ${
            isStrong ? "effect-meter--good" : "effect-meter--bad"
          }`}
          title={t("explorer.ratioLabel", {
            value: formatRatio(entry.result.ratio, lang),
          })}
        >
          <i>
            <b style={{ width: `${meter}%` }} />
          </i>
          <small>{formatRatio(entry.result.ratio, lang)}</small>
        </span>
        <ChevronRight size={16} aria-hidden="true" />
        <span className="dossier-matchup-row__reason">
          {entry.result.reasons[0]?.text}
        </span>
      </button>
    );
  },
);

export default function UnitExplorer({
  units,
  civilizations,
  selected,
  onSelect,
  onOpenLab,
}) {
  const {
    t,
    lang,
    unitName,
    roleLabel,
    civName,
    ageLabel,
    shortDescription,
    categoryLabel,
    expansionLabel,
    formatNumber,
  } = useI18n();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [civ, setCiv] = useState("all");
  const [expansion, setExpansion] = useState("all");
  const [category, setCategory] = useState("alle");
  const [age, setAge] = useState("all");
  const [uniqueOnly, setUniqueOnly] = useState(false);
  const [sortBy, setSortBy] = useState("name");
  const [tab, setTab] = useState("matchups");
  const [statsAge, setStatsAge] = useState(DEFAULT_SETTINGS.age);

  const expansionCivCodes = useMemo(() => {
    const map = new Map();
    for (const c of civilizations) {
      if (!map.has(c.expansion)) map.set(c.expansion, new Set());
      map.get(c.expansion).add(c.code);
    }
    return map;
  }, [civilizations]);

  const activeCivObj = useMemo(
    () => (civ === "all" ? null : civilizations.find((c) => c.code === civ)),
    [civ, civilizations],
  );

  const activeCivUniqueCount = useMemo(() => {
    if (!activeCivObj) return 0;
    return units.filter((u) => u.unique && u.civs.includes(activeCivObj.code))
      .length;
  }, [activeCivObj, units]);

  const filtered = useMemo(() => {
    const needle = deferredQuery.toLocaleLowerCase(lang).trim();
    const expSet =
      expansion === "all" ? null : expansionCivCodes.get(expansion);
    const list = units.filter((unit) => {
      if (civ !== "all" && !unit.civs.includes(civ)) return false;
      if (expSet && !unit.civs.some((code) => expSet.has(code))) return false;
      if (category !== "alle" && unit.category !== category) return false;
      if (age !== "all" && unit.minAge !== Number(age)) return false;
      if (uniqueOnly && !unit.unique) return false;
      if (!needle) return true;
      return `${unitName(unit)} ${unit.name} ${roleLabel(unit)}`
        .toLocaleLowerCase(lang)
        .includes(needle);
    });
    if (sortBy === "name") {
      return [...list].sort((a, b) =>
        unitName(a).localeCompare(unitName(b), lang),
      );
    }
    const metric = (u) => {
      const s = statsAt(u, statsAge);
      if (sortBy === "cost") return s.costs.total || 0;
      if (sortBy === "hp") return s.hp || 0;
      if (sortBy === "speed") return s.movement || 0;
      if (sortBy === "age") return u.minAge;
      const w = primaryWeapon(s, u);
      return w ? weaponBaseDps(w, u) : 0;
    };
    const asc = sortBy === "age" || sortBy === "cost";
    return [...list].sort((a, b) => {
      const delta = metric(a) - metric(b);
      if (delta !== 0) return asc ? delta : -delta;
      return unitName(a).localeCompare(unitName(b), lang);
    });
  }, [
    age,
    category,
    civ,
    expansion,
    expansionCivCodes,
    deferredQuery,
    uniqueOnly,
    sortBy,
    statsAge,
    units,
    unitName,
    roleLabel,
    lang,
  ]);

  const matchupSettings = useMemo(
    () => ({ ...DEFAULT_SETTINGS, age: statsAge }),
    [statsAge],
  );
  const favored = useMemo(
    () => getFavoredTargets(units, selected, matchupSettings, 5, lang),
    [matchupSettings, selected, units, lang],
  );
  const threats = useMemo(
    () => getThreats(units, selected, matchupSettings, 5, lang),
    [matchupSettings, selected, units, lang],
  );

  const stats = statsAt(selected, statsAge);
  const mainWeapon = primaryWeapon(stats, selected);
  const mainDps = mainWeapon ? weaponBaseDps(mainWeapon, selected) : 0;
  const availableAges = Object.keys(selected.ages ?? {})
    .map(Number)
    .sort((a, b) => a - b);
  const civsText =
    selected.civs.length > 3
      ? t("explorer.civsCount", { n: selected.civs.length })
      : selected.civs.map((code) => civName(code)).join(", ") ||
        t("explorer.specialFormation");
  const fmt = (value, digits = 2) =>
    formatNumber(Number(Number(value).toFixed(digits)));
  const unitTraits = selected.traits?.[lang] ?? [];

  const specialFlags = [];
  if (selected.flags?.splash) specialFlags.push(t("explorer.flagSplash"));
  if (selected.flags?.antiInfantryMelee)
    specialFlags.push(t("explorer.flagCleave"));
  if (selected.flags?.brace) specialFlags.push(t("explorer.flagBrace"));
  if (selected.flags?.hpPercentDamage) {
    specialFlags.push(
      t("explorer.flagHpPct", {
        pct: Math.round(selected.flags.hpPercentDamage * 100),
      }),
    );
  }
  if ((stats.resistance?.ranged ?? 0) > 0) {
    specialFlags.push(t("explorer.flagRes", { pct: stats.resistance.ranged }));
  }

  return (
    <div className="explorer-page">
      <section className="explorer-browser">
        <header className="section-header">
          <div>
            <h1>{t("nav.units")}</h1>
            <p>
              {t("explorer.subtitle", {
                units: units.length,
                civs: civilizations.length,
              })}
            </p>
          </div>
          <ListFilter size={20} aria-hidden="true" />
        </header>

        <div className="explorer-filters">
          <label className="search-field search-field--large">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">{t("picker.searchUnit")}</span>
            <input
              value={query}
              type="search"
              name="explorer-unit-search"
              data-search-input
              autoComplete="off"
              spellCheck={false}
              placeholder={t("picker.searchPlaceholder")}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <div className="filter-row">
            <label>
              <span className="sr-only">{t("picker.expansion")}</span>
              <select
                name="explorer-expansion"
                value={expansion}
                onChange={(event) => {
                  const next = event.target.value;
                  setExpansion(next);
                  if (next !== "all" && civ !== "all") {
                    const set = expansionCivCodes.get(next);
                    if (set && !set.has(civ)) setCiv("all");
                  }
                }}
              >
                {EXPANSION_ORDER.map((id) => (
                  <option key={id} value={id}>
                    {expansionLabel(id)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">{t("picker.civ")}</span>
              <select
                name="explorer-civilization"
                value={civ}
                onChange={(event) => {
                  const nextCiv = event.target.value;
                  setCiv(nextCiv);
                  if (nextCiv !== "all" && !selected.civs.includes(nextCiv)) {
                    const firstUnique = units.find(
                      (u) => u.unique && u.civs.includes(nextCiv),
                    );
                    const firstAny = units.find((u) =>
                      u.civs.includes(nextCiv),
                    );
                    if (firstUnique || firstAny) {
                      onSelect(firstUnique ?? firstAny);
                    }
                  }
                }}
              >
                <option value="all">{t("picker.allCivs")}</option>
                {civilizations
                  .filter(
                    (c) => expansion === "all" || c.expansion === expansion,
                  )
                  .map((civilization) => (
                    <option key={civilization.code} value={civilization.code}>
                      {civName(civilization.code)}
                    </option>
                  ))}
              </select>
            </label>
            <label>
              <span className="sr-only">{t("explorer.category")}</span>
              <select
                name="explorer-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {CATEGORY_ORDER.map((value) => (
                  <option key={value} value={value}>
                    {categoryLabel(value)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">{t("lab.age")}</span>
              <select
                name="explorer-age"
                value={age}
                onChange={(event) => setAge(event.target.value)}
              >
                <option value="all">{t("explorer.allAges")}</option>
                {AGES.map((value) => (
                  <option value={value} key={value}>
                    {ageLabel(value)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">{t("explorer.sortBy")}</span>
              <select
                name="explorer-sort"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                {SORT_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t(`explorer.sort${key[0].toUpperCase()}${key.slice(1)}`)}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              className={
                uniqueOnly ? "toggle-button is-active" : "toggle-button"
              }
              aria-pressed={uniqueOnly}
              onClick={() => setUniqueOnly((value) => !value)}
            >
              <Sparkles size={14} aria-hidden="true" />{" "}
              {t("explorer.uniqueOnly")}
            </button>
          </div>
        </div>

        {activeCivObj ? (
          <section
            className="civ-briefing"
            aria-label={t("explorer.civBriefing")}
          >
            <div className="civ-briefing__head">
              <div>
                <span>{expansionLabel(activeCivObj.expansion)}</span>
                <strong>{civName(activeCivObj.code)}</strong>
                <small>
                  {lang === "de"
                    ? activeCivObj.classesDe || activeCivObj.classes
                    : activeCivObj.classes}
                </small>
              </div>
              <button
                type="button"
                className={
                  uniqueOnly ? "toggle-button is-active" : "toggle-button"
                }
                aria-pressed={uniqueOnly}
                onClick={() => setUniqueOnly((value) => !value)}
              >
                {t("explorer.civUniqueCount", { n: activeCivUniqueCount })}
              </button>
            </div>
            {(lang === "de" ? activeCivObj.bonusesDe : activeCivObj.bonuses)
              ?.length ? (
              <ul>
                {(lang === "de" ? activeCivObj.bonusesDe : activeCivObj.bonuses)
                  .slice(0, 3)
                  .map((bonus, i) => (
                    <li key={i}>{bonus}</li>
                  ))}
              </ul>
            ) : null}
          </section>
        ) : null}

        <div className="unit-table">
          <div className="unit-table__head">
            <span>{t("explorer.colUnit")}</span>
            <span>{t("explorer.colRole")}</span>
            <span>{t("explorer.colAge")}</span>
          </div>
          <div className="unit-table__body">
            {filtered.map((unit) => {
              const rowStats = statsAt(unit, statsAge);
              return (
                <button
                  type="button"
                  key={unit.id}
                  className={selected.id === unit.id ? "is-selected" : ""}
                  aria-pressed={selected.id === unit.id}
                  onClick={() => onSelect(unit)}
                >
                  <UnitAvatar unit={unit} size="small" decorative />
                  <span className="unit-table__name">
                    <strong>{unitName(unit)}</strong>
                    <small>
                      {unit.unique && unit.civs[0]
                        ? civName(unit.civs[0])
                        : unit.unique
                          ? t("explorer.unique")
                          : t("explorer.standard")}
                      {rowStats.costs.total ? ` · ${rowStats.costs.total}` : ""}
                    </small>
                  </span>
                  <span className="unit-table__role">{roleLabel(unit)}</span>
                  <span className="unit-table__age">
                    {romanAge(unit.minAge)}
                  </span>
                  <ChevronRight size={14} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <footer aria-live="polite">
            <span>{t("explorer.results", { n: filtered.length })}</span>
            <span>
              <Filter size={13} aria-hidden="true" />{" "}
              {t("explorer.filtersInstant")}
            </span>
          </footer>
        </div>
      </section>

      <section className="unit-dossier">
        <div className="unit-dossier__hero">
          <div className="dossier-portrait">
            <UnitAvatar unit={selected} size="dossier" decorative />
            {selected.unique ? <span>{t("explorer.uniqueUnit")}</span> : null}
          </div>
          <div className="dossier-summary">
            <span className="dossier-summary__meta">
              {civsText} · {ageLabel(selected.minAge)}
            </span>
            <h2>{unitName(selected)}</h2>
            <strong>{roleLabel(selected)}</strong>
            <p>{shortDescription(selected)}</p>
            {specialFlags.length ? (
              <div className="dossier-flags">
                {specialFlags.map((flag) => (
                  <span key={flag}>{flag}</span>
                ))}
              </div>
            ) : null}
            <div className="dossier-age">
              <span>{t("explorer.valuesFor")}</span>
              <div
                className="age-switcher"
                role="group"
                aria-label={t("lab.age")}
              >
                {AGES.map((value) => {
                  const available = availableAges.includes(value);
                  return (
                    <button
                      type="button"
                      key={value}
                      className={statsAge === value ? "is-active" : ""}
                      aria-pressed={statsAge === value}
                      disabled={!available && value < selected.minAge}
                      onClick={() => setStatsAge(value)}
                    >
                      {romanAge(value)}
                    </button>
                  );
                })}
              </div>
              <small>
                {stats.age !== statsAge
                  ? t("explorer.heroAge", { age: romanAge(stats.age) })
                  : null}
              </small>
            </div>
            <div className="dossier-stats">
              <Stat
                icon={Heart}
                label={t("stat.life")}
                value={stats.hp || "–"}
                tone="green"
              />
              <Stat
                icon={Swords}
                label={t("stat.attack")}
                value={
                  mainWeapon
                    ? mainWeapon.burstCount > 1
                      ? `${mainWeapon.burstCount}×${mainWeapon.damage}`
                      : mainWeapon.damage
                    : "–"
                }
                tone="red"
              />
              <Stat
                icon={Zap}
                label={t("explorer.dps")}
                value={mainWeapon ? fmt(mainDps, 1) : "–"}
                tone="gold"
              />
              <Stat
                icon={Shield}
                label={t("stat.armor")}
                value={`${stats.armor.melee}/${stats.armor.ranged}`}
              />
              <Stat
                icon={Footprints}
                label={t("stat.speed")}
                value={stats.movement ? fmt(stats.movement, 2) : "–"}
              />
              <Stat
                icon={Coins}
                label={t("stat.cost")}
                value={stats.costs.total || t("lab.special")}
                tone="gold"
              />
            </div>
            <button
              className="primary-button"
              type="button"
              onClick={() => onOpenLab(selected)}
            >
              {t("explorer.openInLab")}{" "}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
          <div className="effect-triangle">
            <span>{t("explorer.effectLogic")}</span>
            <div>
              <i className="effect-triangle__strong">
                <ArrowUpRight aria-hidden="true" />
                <b>{t("explorer.strongAgainst")}</b>
              </i>
              <Swords aria-hidden="true" />
              <i className="effect-triangle__weak">
                <ArrowDownRight aria-hidden="true" />
                <b>{t("explorer.weakAgainst")}</b>
              </i>
            </div>
            <p>{t("explorer.effectNote")}</p>
          </div>
        </div>

        {unitTraits.length ? (
          <div className="dossier-traits">
            <span>{t("explorer.traitsTitle")}</span>
            <ul>
              {unitTraits.map((line, i) => {
                const isPos = line.startsWith("+");
                return (
                  <li key={i} className={isPos ? "is-pos" : "is-neg"}>
                    {line}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        <div className="dossier-tabs" role="tablist">
          {
            /** @type {[string, string, import("lucide-react").LucideIcon][]} */ ([
              ["matchups", t("explorer.tabMatchups"), Target],
              ["stats", t("explorer.tabStats"), BarChart3],
              ["usage", t("explorer.tabUsage"), Crosshair],
            ]).map(([id, label, Icon]) => (
              <button
                type="button"
                role="tab"
                id={`dossier-tab-${id}`}
                aria-controls={`dossier-panel-${id}`}
                aria-selected={tab === id}
                className={tab === id ? "is-active" : ""}
                key={id}
                onClick={() => setTab(id)}
              >
                <Icon size={15} aria-hidden="true" /> {label}
              </button>
            ))
          }
        </div>

        {tab === "matchups" ? (
          <div
            className="dossier-matchups"
            role="tabpanel"
            id="dossier-panel-matchups"
            aria-labelledby="dossier-tab-matchups"
          >
            <div className="dossier-matchups__section">
              <header>
                <span>{t("explorer.strongAgainst")}</span>
                <small>{t("explorer.strongHint")}</small>
              </header>
              {favored.map((entry) => (
                <MatchupRow
                  key={entry.unit.id}
                  entry={entry}
                  type="strong"
                  onOpen={(target) => onOpenLab(selected, target)}
                />
              ))}
            </div>
            <div className="dossier-matchups__section">
              <header>
                <span>{t("explorer.weakAgainst")}</span>
                <small>{t("explorer.weakHint")}</small>
              </header>
              {threats.map((entry) => (
                <MatchupRow
                  key={entry.unit.id}
                  entry={entry}
                  type="weak"
                  onOpen={(threat) => onOpenLab(threat, selected)}
                />
              ))}
            </div>
          </div>
        ) : null}

        {tab === "stats" ? (
          <div
            role="tabpanel"
            id="dossier-panel-stats"
            aria-labelledby="dossier-tab-stats"
          >
            <div className="stats-sheet">
              <div>
                <span>{t("explorer.baseStats")}</span>
                <dl>
                  <dt>{t("explorer.hp")}</dt>
                  <dd>{stats.hp || "–"}</dd>
                  <dt>{t("explorer.meleeArmor")}</dt>
                  <dd>{stats.armor.melee}</dd>
                  <dt>{t("explorer.rangedArmor")}</dt>
                  <dd>{stats.armor.ranged}</dd>
                  {(stats.resistance?.ranged ?? 0) > 0 ? (
                    <>
                      <dt>{t("explorer.rangedRes")}</dt>
                      <dd>{stats.resistance.ranged} %</dd>
                    </>
                  ) : null}
                  <dt>{t("explorer.movement")}</dt>
                  <dd>
                    {stats.movement ? fmt(stats.movement, 3) : "–"}{" "}
                    {t("explorer.tilesPerSec")}
                  </dd>
                  <dt>{t("explorer.population")}</dt>
                  <dd>{stats.costs.popcap || "–"}</dd>
                </dl>
              </div>
              <div>
                <span>{t("explorer.weapons")}</span>
                {stats.weapons.length ? (
                  stats.weapons.map((weapon) => (
                    <dl key={`${weapon.name}-${weapon.type}-${weapon.damage}`}>
                      <dt className="weapon-name">
                        {weapon.name}
                        {weapon.burst ? (
                          <small>{t("explorer.burstWeapon")}</small>
                        ) : weapon.type === "siege" ? (
                          <small>{t("explorer.siegeDamage")}</small>
                        ) : null}
                      </dt>
                      <dd>
                        {weapon.burstCount > 1
                          ? t("explorer.damageBurst", {
                              d: weapon.damage,
                              count: weapon.burstCount,
                            })
                          : t("explorer.damage", { d: weapon.damage })}
                      </dd>
                      <dt>{t("explorer.attackSpeed")}</dt>
                      <dd>{fmt(weapon.speed, 2)} s</dd>
                      {!weapon.burst ? (
                        <>
                          <dt>{t("explorer.dps")}</dt>
                          <dd>{fmt(weaponBaseDps(weapon, selected), 2)}</dd>
                        </>
                      ) : null}
                      <dt>{t("explorer.range")}</dt>
                      <dd>{fmt(weapon.range, 1)}</dd>
                      <dt>{t("explorer.bonusGroups")}</dt>
                      <dd className="bonus-list">
                        {weapon.modifiers.length
                          ? weapon.modifiers.map((modifier, index) => (
                              <span key={index}>
                                {t("explorer.bonusVs", {
                                  value: modifier.value,
                                  target: modifier.groups
                                    .map((group) =>
                                      bonusGroupLabel(group, lang),
                                    )
                                    .join(" / "),
                                })}
                              </span>
                            ))
                          : t("explorer.none")}
                      </dd>
                    </dl>
                  ))
                ) : (
                  <p>{t("explorer.noWeapon")}</p>
                )}
              </div>
              <div>
                <span>{t("lab.resources")}</span>
                <dl>
                  {Object.entries(stats.costs)
                    .filter(
                      ([key, value]) =>
                        value && !["total", "popcap", "time"].includes(key),
                    )
                    .map(([key, value]) => (
                      <span key={key}>
                        <dt>{t(`res.${key}`)}</dt>
                        <dd>{value}</dd>
                      </span>
                    ))}
                  <dt>{t("explorer.totalValue")}</dt>
                  <dd>{stats.costs.total || t("lab.special")}</dd>
                  <dt>{t("explorer.productionTime")}</dt>
                  <dd>{stats.costs.time || "–"} s</dd>
                </dl>
              </div>
            </div>

            {availableAges.length > 1 ? (
              <div className="age-progression">
                <span>{t("explorer.ageScaling")}</span>
                <table className="age-progression__table">
                  <thead>
                    <tr>
                      <th scope="col">{t("explorer.ageCol")}</th>
                      <th scope="col">{t("stat.life")}</th>
                      <th scope="col">{t("stat.attack")}</th>
                      <th scope="col">{t("explorer.dps")}</th>
                      <th scope="col">{t("stat.armor")}</th>
                      <th scope="col">{t("stat.cost")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {availableAges.map((a) => {
                      const v = selected.ages[a];
                      const w = primaryWeapon(v, selected);
                      return (
                        <tr
                          key={a}
                          className={stats.age === a ? "is-current" : ""}
                        >
                          <th scope="row">{romanAge(a)}</th>
                          <td>{v.hp || "–"}</td>
                          <td>
                            {w
                              ? w.burstCount > 1
                                ? `${w.burstCount}×${w.damage}`
                                : w.damage
                              : "–"}
                          </td>
                          <td>
                            {w ? fmt(weaponBaseDps(w, selected), 1) : "–"}
                          </td>
                          <td>
                            {v.armor.melee}/{v.armor.ranged}
                          </td>
                          <td>{v.costs.total || "–"}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>
        ) : null}

        {tab === "usage" ? (
          <div
            className="usage-sheet"
            role="tabpanel"
            id="dossier-panel-usage"
            aria-labelledby="dossier-tab-usage"
          >
            <article>
              <span>01</span>
              <div>
                <h3>{t("explorer.usageTarget")}</h3>
                <p>{t("explorer.usageTargetBody")}</p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>{t("explorer.usageFormation")}</h3>
                <p>
                  {selected.category === "fernkampf"
                    ? t("explorer.formRanged")
                    : selected.category === "kavallerie"
                      ? t("explorer.formCav")
                      : selected.category === "belagerung"
                        ? t("explorer.formSiege")
                        : t("explorer.formMelee")}
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>{t("explorer.usageBail")}</h3>
                <p>{t("explorer.usageBailBody")}</p>
              </div>
            </article>
          </div>
        ) : null}
      </section>
    </div>
  );
}
