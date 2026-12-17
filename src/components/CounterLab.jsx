import {
  AlertTriangle,
  ArrowDown,
  ArrowLeftRight,
  BookOpen,
  Calculator,
  Check,
  ChevronDown,
  ChevronRight,
  Coins,
  Crosshair,
  Crown,
  Footprints,
  Info,
  Layers,
  Link2,
  Map as MapIcon,
  Minus,
  Mountain,
  Plus,
  RotateCcw,
  Shield,
  Sparkles,
  Swords,
  Target,
  Trees,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { memo, useEffect, useMemo, useState } from "react";
import { romanAge } from "../data/localization";
import { useI18n } from "../i18n/LanguageProvider.jsx";
import { EDGE_DISPLAY_LIMIT, EDGE_THRESHOLDS } from "../lib/matchup.config";
import {
  calculateCompMatchup,
  calculateMatchup,
  DEFAULT_SETTINGS,
  formatRatio,
  getBestCompPartners,
  getCounterCandidates,
  statsAt,
} from "../lib/matchup";
import UnitAvatar from "./UnitAvatar";
import UnitPicker from "./UnitPicker";

// Wie viele direkte Counter-Vorschläge das Lab anzeigt.
const COUNTER_SUGGESTIONS_LIMIT = 5;
const AGES = [2, 3, 4];
const BUDGETS = [480, 720, 1440, 2400];
const SPLITS = [0.7, 0.5, 0.3];
const FACTOR_KEYS = [
  "focus",
  "approach",
  "terrain",
  "micro",
  "kite",
  "splash",
  "upgrade",
];

// Kuratierte Schnellstart-Matchups inkl. Raiders of the North (Vikings & Scots).
const PRESET_MATCHUPS = [
  { mine: "gallowglass", enemy: "jylland-knight", age: 3, dlc: true },
  { mine: "sk-ne-crossbowmen", enemy: "hirdman", age: 3, dlc: true },
  { mine: "longship", enemy: "drakkar", age: 2, dlc: true },
  { mine: "zhuge-nu", enemy: "spearman", age: 2, dlc: false },
  { mine: "mangonel", enemy: "archer", age: 3, dlc: false },
  { mine: "pikeman", enemy: "knight", age: 3, dlc: true },
];

const SettingButton = memo(
  /**
   * @param {{ active: boolean, children: import("react").ReactNode, onClick: () => void }} props
   */
  function SettingButton({ active, children, onClick }) {
    return (
      <button
        type="button"
        className={active ? "is-active" : ""}
        aria-pressed={active}
        onClick={onClick}
      >
        {children}
      </button>
    );
  },
);

function MatchupUnit({
  unit,
  side,
  age,
  onChoose,
  onOpenDossier,
  active,
  winner,
}) {
  const { t, unitName, roleLabel, civName, ageLabel, formatNumber } = useI18n();
  const stats = statsAt(unit, age);
  const locked = unit.minAge > age;
  return (
    <div
      className={`matchup-unit matchup-unit--${side} ${active ? "is-picking" : ""} ${winner ? "is-winner" : ""}`}
    >
      <div className="matchup-unit__top">
        <span className="matchup-unit__label">
          {winner ? <Crown size={12} aria-hidden="true" /> : null}
          {side === "mine" ? t("lab.mine") : t("lab.enemy")}
        </span>
        <div className="matchup-unit__actions">
          {active ? (
            <span className="matchup-unit__active-pill">
              {t("lab.pickingNow")}
            </span>
          ) : null}
          <button
            type="button"
            className="matchup-unit__dossier"
            onClick={onOpenDossier}
            aria-label={`${t("lab.openDossier")}: ${unitName(unit)}`}
            title={t("lab.openDossier")}
          >
            <BookOpen size={13} aria-hidden="true" />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="matchup-unit__body"
        onClick={onChoose}
        aria-label={t("lab.change", { name: unitName(unit) })}
      >
        <UnitAvatar unit={unit} size="hero" decorative />
        <span className="matchup-unit__copy">
          <strong>{unitName(unit)}</strong>
          <span>{roleLabel(unit)}</span>
          <small>
            {ageLabel(unit.minAge)}
            {unit.unique && unit.civs[0] ? ` · ${civName(unit.civs[0])}` : ""}
          </small>
        </span>
        <span className="matchup-unit__stats">
          <b>
            <Shield size={13} aria-hidden="true" /> {stats.hp || "–"}{" "}
            {t("lab.hp")}
          </b>
          <b>
            <Footprints size={13} aria-hidden="true" />{" "}
            {stats.movement
              ? formatNumber(Number(stats.movement.toFixed(2)))
              : "–"}
          </b>
          <b>
            <Coins size={13} aria-hidden="true" />{" "}
            {stats.costs.total || t("lab.special")}
          </b>
        </span>
        <span className="matchup-unit__footer">
          <span
            className={`matchup-unit__age ${locked ? "is-locked" : ""}`}
            title={
              locked
                ? t("lab.notYetAvailable", { age: romanAge(unit.minAge) })
                : undefined
            }
          >
            {locked
              ? t("lab.notYetAvailable", { age: romanAge(unit.minAge) })
              : t("lab.ageStats", { age: romanAge(stats.age ?? age) })}
          </span>
          <span className="matchup-unit__tap-hint">{t("lab.tapToChange")}</span>
        </span>
      </button>
    </div>
  );
}

/** Kompakte Head-to-Head-Stat-Balken direkt in der Arena. */
function HeadToHeadBars({ result, settings }) {
  const { t, formatNumber } = useI18n();
  if (!result?.comparable) return null;

  const fmt = (value, digits = 1) =>
    formatNumber(Number(Number(value || 0).toFixed(digits)));

  const metrics = [
    {
      key: "dps",
      label: t("lab.h2hDps"),
      left: result.attacker.weapon.dps || 0,
      right: result.defender.weapon.dps || 0,
      digits: 1,
    },
    {
      key: "hp",
      label: t("lab.h2hHp"),
      left: result.attacker.hp || 0,
      right: result.defender.hp || 0,
      digits: 0,
    },
    ...(settings.mode === "resources"
      ? [
          {
            key: "count",
            label: t("lab.h2hCount"),
            left: result.attacker.count || 0,
            right: result.defender.count || 0,
            digits: 1,
          },
        ]
      : []),
    {
      key: "range",
      label: t("lab.h2hRange"),
      left: result.attacker.weapon.range || 0,
      right: result.defender.weapon.range || 0,
      digits: 1,
    },
    {
      key: "speed",
      label: t("lab.h2hSpeed"),
      left: result.attacker.stats.movement || 0,
      right: result.defender.stats.movement || 0,
      digits: 2,
    },
  ];

  return (
    <div className="h2h-panel" aria-label={t("lab.h2hTitle")}>
      <div className="h2h-panel__title">{t("lab.h2hTitle")}</div>
      <div className="h2h-rows">
        {metrics.map((metric) => {
          const maxVal = Math.max(metric.left, metric.right, 0.01);
          const leftPct = Math.max(6, Math.round((metric.left / maxVal) * 100));
          const rightPct = Math.max(
            6,
            Math.round((metric.right / maxVal) * 100),
          );
          const leftLeads = metric.left > metric.right * 1.03;
          const rightLeads = metric.right > metric.left * 1.03;
          return (
            <div className="h2h-row" key={metric.key}>
              <strong
                className={`h2h-val h2h-val--left ${leftLeads ? "is-lead" : ""}`}
              >
                {fmt(metric.left, metric.digits)}
              </strong>
              <div className="h2h-bar-group" aria-hidden="true">
                <div className="h2h-track h2h-track--left">
                  <i
                    className={leftLeads ? "is-lead" : ""}
                    style={{ width: `${leftPct}%` }}
                  />
                </div>
                <span className="h2h-label">{metric.label}</span>
                <div className="h2h-track h2h-track--right">
                  <i
                    className={rightLeads ? "is-lead" : ""}
                    style={{ width: `${rightPct}%` }}
                  />
                </div>
              </div>
              <strong
                className={`h2h-val h2h-val--right ${rightLeads ? "is-lead" : ""}`}
              >
                {fmt(metric.right, metric.digits)}
              </strong>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Logarithmische Vorteilsskala zwischen beiden Seiten. */
function EdgeGauge({ result, leftLabel, rightLabel }) {
  const { t, lang } = useI18n();
  if (!result.comparable) return null;
  const limit = EDGE_DISPLAY_LIMIT;
  const edge = result.edgeClamped ?? 0;
  const position = 50 + (edge / limit) * 50; // 0 … 100 (%)
  const tone = result.verdict.tone;
  const skillBand = (EDGE_THRESHOLDS.soft / limit) * 50;
  const hardBand = (EDGE_THRESHOLDS.hard / limit) * 50;
  const ticks = [];
  for (let value = -limit; value <= limit; value += 1) ticks.push(value);
  return (
    <div className={`edge-gauge edge-gauge--${tone}`}>
      <div className="edge-gauge__heading">
        <span>{t("lab.gaugeTitle")}</span>
        <strong>
          {t("lab.ratio", { value: formatRatio(result.ratio, lang) })}
        </strong>
      </div>
      <div className="edge-gauge__labels" aria-hidden="true">
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
      <div
        className="edge-gauge__track"
        role="img"
        aria-label={`${t("lab.ratio", { value: formatRatio(result.ratio, lang) })} – ${result.verdict.label}`}
      >
        <i
          className="edge-gauge__band edge-gauge__band--skill"
          style={{ left: `${50 - skillBand}%`, width: `${skillBand * 2}%` }}
        />
        <i
          className="edge-gauge__band edge-gauge__band--hard"
          style={{ left: 0, width: `${50 - hardBand}%` }}
        />
        <i
          className="edge-gauge__band edge-gauge__band--hard"
          style={{ left: `${50 + hardBand}%`, width: `${50 - hardBand}%` }}
        />
        {ticks.map((value) => (
          <i
            key={value}
            className={`edge-gauge__tick ${value === 0 ? "is-zero" : ""}`}
            style={{ left: `${50 + (value / limit) * 50}%` }}
          />
        ))}
        <b
          className="edge-gauge__fill"
          style={{
            left: `${Math.min(50, position)}%`,
            width: `${Math.abs(position - 50)}%`,
          }}
        />
        <em className="edge-gauge__marker" style={{ left: `${position}%` }} />
      </div>
      <p className="edge-gauge__hint">
        <Info size={13} aria-hidden="true" /> {t("lab.gaugeHint")}
      </p>
    </div>
  );
}

function factorList(side, t) {
  return FACTOR_KEYS.map((key) => ({ key, value: side.factors[key] }))
    .filter((entry) => Math.abs(entry.value - 1) >= 0.005)
    .map((entry) => ({
      ...entry,
      label: t(`lab.factor.${entry.key}`),
    }));
}

function CalculationPanel({ result, mine, enemy, settings }) {
  const { t, unitName, formatNumber, lang } = useI18n();
  const [open, setOpen] = useState(false);
  if (!result.comparable) return null;
  const sides = [
    { unit: mine, side: result.attacker, key: "mine" },
    { unit: enemy, side: result.defender, key: "enemy" },
  ];
  const fmt = (value, digits = 1) =>
    formatNumber(Number(Number(value).toFixed(digits)));
  const rows = [
    {
      key: "weapon",
      label: t("lab.calc.weapon"),
      render: ({ side }) => (
        <>
          <strong>
            {side.weapon.name || "–"}
            {side.weapon.burstCount > 1 ? ` (×${side.weapon.burstCount})` : ""}
          </strong>
          <small>
            {side.weapon.type === "siege"
              ? t("lab.calc.siegeArmor")
              : `${side.weapon.type} · ${t("explorer.range").toLowerCase()} ${fmt(side.weapon.range, 1)}`}
          </small>
        </>
      ),
    },
    {
      key: "hit",
      label: t("lab.calc.hit"),
      render: ({ side }) => (
        <>
          <strong>{fmt(side.weapon.hit, 1)}</strong>
          <small>
            {t("lab.calc.hitDetail", {
              damage: side.weapon.damage,
              upgrade: side.weapon.upgradeAttack || 0,
              bonus: side.weapon.bonus ? Math.round(side.weapon.bonus) : 0,
              hpPct: side.weapon.hpPercentBonus
                ? Math.round(side.weapon.hpPercentBonus)
                : 0,
              armor: side.weapon.armor,
              resistance: side.weapon.resistance || 0,
              shots:
                side.weapon.shots > 1
                  ? Number(side.weapon.shots.toFixed(1))
                  : 1,
            })}
          </small>
        </>
      ),
    },
    {
      key: "dps",
      label: t("lab.calc.dps"),
      render: ({ side }) => (
        <>
          <strong>{fmt(side.weapon.dps, 2)}</strong>
          <small>
            {t("lab.calc.dpsDetail", {
              hit: fmt(side.weapon.hit, 1),
              speed: fmt(side.weapon.speed, 2),
            })}
          </small>
        </>
      ),
    },
    {
      key: "hp",
      label: t("lab.calc.hp"),
      render: ({ side }) => (
        <>
          <strong>{fmt(side.hp, 0)}</strong>
          <small>
            {side.stats.armor.melee}/{side.stats.armor.ranged}{" "}
            {t("stat.armor").toLowerCase()}
            {(side.stats.resistance?.ranged ?? 0) > 0
              ? ` · ${side.stats.resistance.ranged}% res.`
              : ""}
          </small>
        </>
      ),
    },
    {
      key: "count",
      label: t("lab.calc.count"),
      render: ({ side }) => (
        <>
          <strong>{fmt(side.count, 1)}</strong>
          <small>
            {settings.mode === "resources"
              ? t("lab.calc.countDetail", {
                  budget: settings.budget,
                  cost: side.cost,
                })
              : t("lab.calc.countOne")}
          </small>
        </>
      ),
    },
    {
      key: "strength",
      label: t("lab.calc.unitStrength"),
      render: ({ side }) => (
        <>
          <strong>{fmt(side.individual, 1)}</strong>
          <small>{t("lab.calc.unitStrengthDetail")}</small>
        </>
      ),
    },
    {
      key: "opening",
      label: t("lab.calc.opening"),
      render: ({ side }) => (
        <>
          <strong>
            {side.opening.freeDamage + side.opening.burst > 0
              ? `+${Math.round(side.opening.share * 100)} %`
              : "–"}
          </strong>
          <small>
            {t("lab.calc.openingDetail", {
              free: Math.round(side.opening.freeDamage),
              burst: Math.round(side.weapon.burstHit),
              braced: side.opening.braced,
            })}
          </small>
        </>
      ),
    },
    {
      key: "factors",
      label: t("lab.calc.factors"),
      render: ({ side }) => {
        const factors = factorList(side, t);
        return (
          <>
            <strong>× {fmt(side.tactical, 2)}</strong>
            <small className="calc-factors">
              {factors.length
                ? factors.map((factor) => (
                    <span
                      key={factor.key}
                      className={factor.value >= 1 ? "is-good" : "is-bad"}
                    >
                      {factor.label} ×{fmt(factor.value, 2)}
                    </span>
                  ))
                : "–"}
            </small>
          </>
        );
      },
    },
    {
      key: "total",
      label: t("lab.calc.total"),
      render: ({ side }) => (
        <>
          <strong className="calc-total">{fmt(side.value, 0)}</strong>
          <small>
            {t("lab.calc.unitStrength").toLowerCase()} ×{" "}
            {t("lab.calc.count").toLowerCase()} ×{" "}
            {t("lab.calc.factors").toLowerCase()}
          </small>
        </>
      ),
    },
  ];
  return (
    <section className={`calc-panel ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="calc-panel__toggle"
        aria-expanded={open}
        aria-controls="calc-panel-body"
        onClick={() => setOpen((value) => !value)}
      >
        <Calculator size={17} aria-hidden="true" />
        <span>
          <strong>{t("lab.calcTitle")}</strong>
          <small>{t("lab.calcSub")}</small>
        </span>
        <em>{formatRatio(result.ratio, lang)}</em>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      {open ? (
        <div className="calc-panel__body" id="calc-panel-body">
          <table className="calc-table">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">{t("lab.calcTitle")}</span>
                </th>
                {sides.map(({ unit, key }) => (
                  <th scope="col" key={key} className={`is-${key}`}>
                    <UnitAvatar unit={unit} size="small" decorative />
                    <span>{unitName(unit)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.key} className={`calc-row calc-row--${row.key}`}>
                  <th scope="row">{row.label}</th>
                  {sides.map((entry) => (
                    <td key={entry.key} className={`is-${entry.key}`}>
                      {row.render(entry)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="calc-panel__formula">
            <Info size={13} aria-hidden="true" /> {t("lab.calcFormula")}
          </p>
        </div>
      ) : null}
    </section>
  );
}

const Alternatives = memo(
  /**
   * @param {{ candidates: { unit: import("../types.js").Unit, result: any }[], headingKicker: string, headingTitle: string, note: string, civilizations: import("../types.js").Civilization[], civ: string, onCivChange: (civ: string) => void, onSelect: (unit: import("../types.js").Unit) => void }} props
   */
  function Alternatives({
    candidates,
    headingKicker,
    headingTitle,
    note,
    civilizations,
    civ,
    onCivChange,
    onSelect,
  }) {
    const { t, unitName, roleLabel, civName, lang } = useI18n();
    return (
      <aside className="alternative-rail">
        <div className="rail-heading">
          <div>
            <span>{headingKicker}</span>
            <strong>{headingTitle}</strong>
          </div>
          <Crosshair size={19} aria-hidden="true" />
        </div>
        <label className="rail-filter">
          <span>{t("lab.answersFrom")}</span>
          <select
            name="answer-civilization"
            value={civ}
            onChange={(event) => onCivChange(event.target.value)}
          >
            <option value="all">{t("picker.allCivs")}</option>
            {civilizations.map((civilization) => (
              <option key={civilization.code} value={civilization.code}>
                {civName(civilization.code)}
              </option>
            ))}
          </select>
        </label>
        <div className="alternative-list">
          {candidates.map(({ unit, result }, index) => {
            const share = Math.min(
              100,
              Math.round(
                (Math.max(0, result.edgeClamped ?? 0) / EDGE_DISPLAY_LIMIT) *
                  100,
              ),
            );
            return (
              <button
                type="button"
                key={unit.id}
                className="alternative-row"
                onClick={() => onSelect(unit)}
              >
                <span className="alternative-row__rank">0{index + 1}</span>
                <UnitAvatar unit={unit} size="medium" decorative />
                <span className="alternative-row__copy">
                  <strong>{unitName(unit)}</strong>
                  <small>{roleLabel(unit)}</small>
                  <span className="alternative-row__meter">
                    <i
                      className={`match-tone match-tone--${result.verdict.tone}`}
                    >
                      {result.verdict.short}
                    </i>
                    <em>{formatRatio(result.ratio, lang)}</em>
                  </span>
                  <span className="alternative-row__bar" aria-hidden="true">
                    <b style={{ width: `${share}%` }} />
                  </span>
                </span>
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            );
          })}
          {!candidates.length ? (
            <p className="empty-list">{t("lab.railEmpty")}</p>
          ) : null}
        </div>
        <p className="rail-note">
          <Info size={14} aria-hidden="true" />
          {note}
        </p>
      </aside>
    );
  },
);

function Variables({ settings, onChange }) {
  const { t } = useI18n();

  function patch(values) {
    onChange({ ...settings, ...values });
  }

  return (
    <section className="variables-band">
      <div className="variables-band__title">
        <Sparkles size={17} aria-hidden="true" />
        <div>
          <strong>{t("lab.variables")}</strong>
          <span>{t("lab.variablesSub")}</span>
        </div>
      </div>

      <div className="variable-group">
        <span title={t("lab.compareHelp")}>
          <Coins size={15} aria-hidden="true" /> {t("lab.compare")}
        </span>
        <div className="segmented">
          <SettingButton
            active={settings.mode === "resources"}
            onClick={() => patch({ mode: "resources" })}
          >
            <Coins size={13} aria-hidden="true" /> {t("lab.resources")}
          </SettingButton>
          <SettingButton
            active={settings.mode === "count"}
            onClick={() => patch({ mode: "count" })}
          >
            <Users size={13} aria-hidden="true" /> {t("lab.oneVsOne")}
          </SettingButton>
        </div>
      </div>

      {settings.mode === "resources" ? (
        <div className="variable-group">
          <span title={t("lab.budgetHelp")}>
            <Coins size={15} aria-hidden="true" /> {t("lab.budget")}
          </span>
          <div className="segmented">
            {BUDGETS.map((b) => (
              <SettingButton
                key={b}
                active={settings.budget === b}
                onClick={() => patch({ budget: b })}
              >
                {b}
              </SettingButton>
            ))}
          </div>
        </div>
      ) : null}

      <div className="variable-group variable-group--stepper">
        <span title={t("lab.upgradeHelp")}>
          <Zap size={15} aria-hidden="true" /> {t("lab.myUpgrade")}
        </span>
        <div>
          <button
            type="button"
            onClick={() =>
              patch({ upgrades: Math.max(-2, settings.upgrades - 1) })
            }
            aria-label={t("lab.upgradeDown")}
          >
            <Minus size={13} aria-hidden="true" />
          </button>
          <strong aria-live="polite">
            {settings.upgrades > 0 ? "+" : ""}
            {settings.upgrades}
          </strong>
          <button
            type="button"
            onClick={() =>
              patch({ upgrades: Math.min(2, settings.upgrades + 1) })
            }
            aria-label={t("lab.upgradeUp")}
          >
            <Plus size={13} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="variable-group">
        <span>
          <MapIcon size={15} aria-hidden="true" /> {t("lab.terrain")}
        </span>
        <div className="segmented">
          <SettingButton
            active={settings.terrain === "offen"}
            onClick={() => patch({ terrain: "offen" })}
          >
            <Mountain size={14} aria-hidden="true" /> {t("lab.terrainOpen")}
          </SettingButton>
          <SettingButton
            active={settings.terrain === "engpass"}
            onClick={() => patch({ terrain: "engpass" })}
          >
            <ArrowDown size={14} aria-hidden="true" /> {t("lab.terrainChoke")}
          </SettingButton>
          <SettingButton
            active={settings.terrain === "wald"}
            onClick={() => patch({ terrain: "wald" })}
          >
            <Trees size={14} aria-hidden="true" /> {t("lab.terrainForest")}
          </SettingButton>
        </div>
      </div>

      <div className="variable-group">
        <span title={t("lab.microHelp")}>
          <Crosshair size={15} aria-hidden="true" /> {t("lab.micro")}
        </span>
        <div className="segmented">
          {[
            ["amove", t("lab.microAmove")],
            ["solide", t("lab.microSolid")],
            ["stark", t("lab.microStrong")],
          ].map(([value, label]) => (
            <SettingButton
              key={value}
              active={settings.micro === value}
              onClick={() => patch({ micro: value })}
            >
              {label}
            </SettingButton>
          ))}
        </div>
      </div>

      <p className="variables-band__help">{t("lab.variablesHelp")}</p>
    </section>
  );
}

function DrillTeaser({ target, onOpenDrills }) {
  const { t, unitName } = useI18n();
  return (
    <section className="drill-teaser">
      <div className="drill-teaser__index">
        <Swords aria-hidden="true" />
        <span>{t("lab.nextDrill")}</span>
      </div>
      <div className="drill-teaser__copy">
        <strong>{t("lab.drillTitle")}</strong>
        <p>
          {t("lab.drillBodyPre")}
          <b>{unitName(target)}</b>
          {t("lab.drillBodyPost")}
        </p>
      </div>
      <button className="primary-button" type="button" onClick={onOpenDrills}>
        {t("lab.drillStart")} <Swords size={16} aria-hidden="true" />
      </button>
      <div className="drill-teaser__metas">
        <div className="drill-teaser__meta">
          <span>{t("lab.drillGoal")}</span>
          <strong>{t("lab.drillGoalValue")}</strong>
        </div>
        <div className="drill-teaser__meta">
          <span>{t("lab.drillReward")}</span>
          <strong>{t("lab.drillRewardValue")}</strong>
        </div>
      </div>
    </section>
  );
}

export default function CounterLab({
  units,
  civilizations,
  mine,
  enemy,
  onPairChange,
  settings,
  onSettingsChange,
  initialSubMode = "duel",
  initialPartners,
  answerCiv,
  onAnswerCivChange,
  onOpenDrills,
  onOpenUnit,
}) {
  const { t, lang, unitName, roleLabel, shortDescription } = useI18n();
  const [subMode, setSubMode] = useState(initialSubMode);
  const [pickerSlot, setPickerSlot] = useState("mine");
  const [minePartner, setMinePartner] = useState(
    () => initialPartners?.mine2 ?? units[0],
  );
  const [enemyPartner, setEnemyPartner] = useState(
    () => initialPartners?.enemy2 ?? units[1] ?? units[0],
  );
  const [mySplit, setMySplit] = useState(0.5);
  const [enemySplit, setEnemySplit] = useState(0.5);
  const [copied, setCopied] = useState(false);
  const [mobilePickerOpen, setMobilePickerOpen] = useState(false);

  useEffect(() => {
    if (!mobilePickerOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobilePickerOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobilePickerOpen]);

  const unitById = useMemo(() => new Map(units.map((u) => [u.id, u])), [units]);

  const result = useMemo(
    () => calculateMatchup(mine, enemy, settings, lang),
    [enemy, mine, settings, lang],
  );
  const alternatives = useMemo(
    () =>
      getCounterCandidates(
        units,
        enemy,
        { ...settings, civ: answerCiv },
        COUNTER_SUGGESTIONS_LIMIT,
        lang,
      ),
    [enemy, settings, units, lang, answerCiv],
  );

  const compResult = useMemo(
    () =>
      subMode === "comp"
        ? calculateCompMatchup(
            [mine, minePartner],
            [enemy, enemyPartner],
            mySplit,
            enemySplit,
            settings,
            lang,
          )
        : null,
    [
      subMode,
      mine,
      minePartner,
      enemy,
      enemyPartner,
      mySplit,
      enemySplit,
      settings,
      lang,
    ],
  );

  const compPartners = useMemo(
    () =>
      subMode === "comp"
        ? getBestCompPartners(
            units,
            mine,
            [enemy, enemyPartner],
            mySplit,
            enemySplit,
            { ...settings, civ: answerCiv },
            COUNTER_SUGGESTIONS_LIMIT,
            lang,
          )
        : [],
    [
      subMode,
      units,
      mine,
      enemy,
      enemyPartner,
      mySplit,
      enemySplit,
      settings,
      answerCiv,
      lang,
    ],
  );

  const activePickerUnit =
    pickerSlot === "mine"
      ? mine
      : pickerSlot === "enemy"
        ? enemy
        : pickerSlot === "mine2"
          ? minePartner
          : enemyPartner;

  const activeSlotLabel =
    pickerSlot === "mine"
      ? subMode === "comp"
        ? `${t("comp.myArmy")} · ${t("comp.slot1")}`
        : t("lab.mine")
      : pickerSlot === "enemy"
        ? subMode === "comp"
          ? `${t("comp.enemyArmy")} · ${t("comp.slot1")}`
          : t("lab.enemy")
        : pickerSlot === "mine2"
          ? `${t("comp.myArmy")} · ${t("comp.slot2")}`
          : `${t("comp.enemyArmy")} · ${t("comp.slot2")}`;

  function chooseSlot(slot) {
    setPickerSlot(slot);
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 760px)").matches
    ) {
      setMobilePickerOpen(true);
    }
  }

  function selectFromPicker(unit) {
    if (pickerSlot === "mine") onPairChange({ mine: unit, enemy });
    else if (pickerSlot === "enemy") onPairChange({ mine, enemy: unit });
    else if (pickerSlot === "mine2") setMinePartner(unit);
    else setEnemyPartner(unit);
    setMobilePickerOpen(false);
  }

  function swap() {
    if (subMode === "comp") {
      onPairChange({ mine: enemy, enemy: mine });
      setMinePartner(enemyPartner);
      setEnemyPartner(minePartner);
      setMySplit(enemySplit);
      setEnemySplit(mySplit);
    } else {
      onPairChange({ mine: enemy, enemy: mine });
    }
  }

  function applyPreset(preset) {
    const a = unitById.get(preset.mine);
    const b = unitById.get(preset.enemy);
    if (!a || !b) return;
    setSubMode("duel");
    onPairChange({ mine: a, enemy: b });
    onSettingsChange({ ...settings, age: preset.age });
  }

  function copyShareLink() {
    const params = new URLSearchParams({
      mine: mine.id,
      enemy: enemy.id,
      age: String(settings.age),
      mode: settings.mode,
      budget: String(settings.budget),
      terrain: settings.terrain,
      micro: settings.micro,
      up: String(settings.upgrades),
    });
    if (answerCiv && answerCiv !== "all") params.set("civ", answerCiv);
    if (subMode === "comp") {
      params.set("sub", "comp");
      params.set("mine2", minePartner.id);
      params.set("enemy2", enemyPartner.id);
    }
    const url = `${window.location.origin}${window.location.pathname}#lab?${params.toString()}`;
    window.history.replaceState(null, "", `#lab?${params.toString()}`);
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const activeModeResult = subMode === "comp" ? compResult : result;
  const arenaTone = activeModeResult?.verdict?.tone ?? "neutral";

  return (
    <div className="counter-layout">
      <div className={`picker-drawer ${mobilePickerOpen ? "is-open" : ""}`}>
        <button
          type="button"
          className="picker-drawer__backdrop"
          tabIndex={-1}
          aria-label={t("lab.closePicker")}
          onClick={() => setMobilePickerOpen(false)}
        />
        <div className="picker-drawer__panel">
          <UnitPicker
            units={units}
            civilizations={civilizations}
            selected={activePickerUnit}
            onSelect={selectFromPicker}
            hint={subMode === "comp" ? t("comp.pickHint") : undefined}
            activeSlotLabel={activeSlotLabel}
            onClose={() => setMobilePickerOpen(false)}
          />
        </div>
      </div>

      <div className="counter-workspace">
        <div className="lab-modebar">
          <div className="segmented" role="group" aria-label={t("nav.lab")}>
            <SettingButton
              active={subMode === "duel"}
              onClick={() => {
                setSubMode("duel");
                if (pickerSlot === "mine2") setPickerSlot("mine");
                if (pickerSlot === "enemy2") setPickerSlot("enemy");
              }}
            >
              <Swords size={14} aria-hidden="true" /> {t("lab.modeDuel")}
            </SettingButton>
            <SettingButton
              active={subMode === "comp"}
              onClick={() => setSubMode("comp")}
            >
              <Layers size={14} aria-hidden="true" /> {t("lab.modeComp")}
            </SettingButton>
          </div>

          <div className="preset-strip" aria-label={t("lab.presetsLabel")}>
            <span>{t("lab.presetsLabel")}</span>
            {PRESET_MATCHUPS.map((preset) => {
              const uA = unitById.get(preset.mine);
              const uB = unitById.get(preset.enemy);
              if (!uA || !uB) return null;
              const isActive =
                subMode === "duel" &&
                mine.id === preset.mine &&
                enemy.id === preset.enemy;
              return (
                <button
                  type="button"
                  key={`${preset.mine}-${preset.enemy}`}
                  className={`preset-chip ${isActive ? "is-active" : ""} ${preset.dlc ? "is-dlc" : ""}`}
                  onClick={() => applyPreset(preset)}
                >
                  {unitName(uA)} vs {unitName(uB)}
                </button>
              );
            })}
          </div>
        </div>

        <section className={`matchup-arena matchup-arena--${arenaTone}`}>
          <div className="matchup-arena__topline">
            <div>
              <span>{t("lab.activeMatchup")}</span>
              <strong>
                {settings.mode === "resources"
                  ? t("lab.resourcesPerSide", { budget: settings.budget })
                  : t("lab.equalCount")}
              </strong>
            </div>
            <div
              className="age-switcher"
              role="group"
              aria-label={t("lab.age")}
            >
              {AGES.map((age) => (
                <button
                  type="button"
                  key={age}
                  className={settings.age === age ? "is-active" : ""}
                  aria-pressed={settings.age === age}
                  onClick={() => onSettingsChange({ ...settings, age })}
                >
                  {romanAge(age)}
                </button>
              ))}
            </div>
            <div className="topline-actions">
              <button
                type="button"
                className={`text-button ${copied ? "is-copied" : ""}`}
                onClick={copyShareLink}
              >
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" /> {t("lab.copied")}
                  </>
                ) : (
                  <>
                    <Link2 size={14} aria-hidden="true" /> {t("lab.share")}
                  </>
                )}
              </button>
              <button
                type="button"
                className="text-button"
                onClick={() => onSettingsChange(DEFAULT_SETTINGS)}
              >
                <RotateCcw size={14} aria-hidden="true" /> {t("lab.reset")}
              </button>
            </div>
          </div>

          {subMode === "duel" ? (
            <>
              <div className="matchup-stage">
                <MatchupUnit
                  unit={mine}
                  side="mine"
                  age={settings.age}
                  active={pickerSlot === "mine"}
                  winner={
                    result.comparable && result.verdict.tone === "positive"
                  }
                  onChoose={() => chooseSlot("mine")}
                  onOpenDossier={() => onOpenUnit(mine)}
                />

                <div className={`verdict verdict--${result.verdict.tone}`}>
                  <button
                    type="button"
                    onClick={swap}
                    aria-label={t("lab.swap")}
                    title={t("lab.swap")}
                  >
                    <ArrowLeftRight size={17} aria-hidden="true" />
                  </button>
                  <span>{t("lab.versus")}</span>
                  <div className="verdict__arrow" aria-hidden="true">
                    <i />
                    <b />
                  </div>
                  <strong>{result.verdict.label}</strong>
                  {result.comparable ? (
                    <em>{formatRatio(result.ratio, lang)}</em>
                  ) : null}
                  <p
                    title={
                      result.comparable ? t("lab.confidenceHint") : undefined
                    }
                  >
                    {result.comparable
                      ? t("lab.confidence", { value: result.confidence })
                      : t("lab.noSim")}
                  </p>
                </div>

                <MatchupUnit
                  unit={enemy}
                  side="enemy"
                  age={settings.age}
                  active={pickerSlot === "enemy"}
                  winner={
                    result.comparable && result.verdict.tone === "negative"
                  }
                  onChoose={() => chooseSlot("enemy")}
                  onOpenDossier={() => onOpenUnit(enemy)}
                />
              </div>

              <EdgeGauge
                result={result}
                leftLabel={unitName(enemy)}
                rightLabel={unitName(mine)}
              />

              <HeadToHeadBars result={result} settings={settings} />
            </>
          ) : (
            <>
              <div className="comp-stage">
                <div className="comp-side comp-side--mine">
                  <span className="comp-side__title">{t("comp.myArmy")}</span>
                  <div className="comp-slots">
                    {[
                      {
                        slot: "mine",
                        unit: mine,
                        label: t("comp.slot1"),
                        pct: Math.round(mySplit * 100),
                      },
                      {
                        slot: "mine2",
                        unit: minePartner,
                        label: t("comp.slot2"),
                        pct: Math.round((1 - mySplit) * 100),
                      },
                    ].map(({ slot, unit, label, pct }) => (
                      <button
                        type="button"
                        key={slot}
                        className={`comp-slot ${pickerSlot === slot ? "is-picking" : ""}`}
                        aria-pressed={pickerSlot === slot}
                        onClick={() => chooseSlot(slot)}
                      >
                        <UnitAvatar unit={unit} size="medium" decorative />
                        <span>
                          <small>
                            {label} · {pct} %
                          </small>
                          <strong>{unitName(unit)}</strong>
                          <em>{roleLabel(unit)}</em>
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="comp-split">
                    <span>{t("comp.split")}</span>
                    <div className="segmented">
                      {SPLITS.map((s) => (
                        <SettingButton
                          key={s}
                          active={mySplit === s}
                          onClick={() => setMySplit(s)}
                        >
                          {Math.round(s * 100)}/{Math.round((1 - s) * 100)}
                        </SettingButton>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={`verdict verdict--${activeModeResult.verdict.tone}`}
                >
                  <button
                    type="button"
                    onClick={swap}
                    aria-label={t("lab.swap")}
                    title={t("lab.swap")}
                  >
                    <ArrowLeftRight size={17} aria-hidden="true" />
                  </button>
                  <span>{t("lab.versus")}</span>
                  <div className="verdict__arrow" aria-hidden="true">
                    <i />
                    <b />
                  </div>
                  <strong>{activeModeResult.verdict.label}</strong>
                  {activeModeResult.comparable ? (
                    <em>{formatRatio(activeModeResult.ratio, lang)}</em>
                  ) : null}
                  <p>
                    {activeModeResult.comparable
                      ? t("lab.confidence", {
                          value: activeModeResult.confidence,
                        })
                      : t("lab.noSim")}
                  </p>
                </div>

                <div className="comp-side comp-side--enemy">
                  <span className="comp-side__title">
                    {t("comp.enemyArmy")}
                  </span>
                  <div className="comp-slots">
                    {[
                      {
                        slot: "enemy",
                        unit: enemy,
                        label: t("comp.slot1"),
                        pct: Math.round(enemySplit * 100),
                      },
                      {
                        slot: "enemy2",
                        unit: enemyPartner,
                        label: t("comp.slot2"),
                        pct: Math.round((1 - enemySplit) * 100),
                      },
                    ].map(({ slot, unit, label, pct }) => (
                      <button
                        type="button"
                        key={slot}
                        className={`comp-slot ${pickerSlot === slot ? "is-picking" : ""}`}
                        aria-pressed={pickerSlot === slot}
                        onClick={() => chooseSlot(slot)}
                      >
                        <UnitAvatar unit={unit} size="medium" decorative />
                        <span>
                          <small>
                            {label} · {pct} %
                          </small>
                          <strong>{unitName(unit)}</strong>
                          <em>{roleLabel(unit)}</em>
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="comp-split">
                    <span>{t("comp.split")}</span>
                    <div className="segmented">
                      {SPLITS.map((s) => (
                        <SettingButton
                          key={s}
                          active={enemySplit === s}
                          onClick={() => setEnemySplit(s)}
                        >
                          {Math.round(s * 100)}/{Math.round((1 - s) * 100)}
                        </SettingButton>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <EdgeGauge
                result={activeModeResult}
                leftLabel={`${unitName(enemy)} + ${unitName(enemyPartner)}`}
                rightLabel={`${unitName(mine)} + ${unitName(minePartner)}`}
              />
            </>
          )}
        </section>

        {subMode === "duel" ? (
          <>
            <section className="why-panel">
              <div className="why-panel__intro">
                <span>{t("lab.whyTitle")}</span>
                <h2>{result.verdict.label}</h2>
                <p>
                  {result.comparable
                    ? shortDescription(mine)
                    : t("lab.pickSameEnv")}
                </p>
              </div>
              <div className="reason-grid">
                {result.reasons.map((reason) => (
                  <article key={reason.title}>
                    <span className={reason.good ? "is-good" : "is-bad"}>
                      {reason.good ? (
                        <Trophy size={17} aria-hidden="true" />
                      ) : (
                        <Zap size={17} aria-hidden="true" />
                      )}
                    </span>
                    <div>
                      <strong>{reason.title}</strong>
                      <p>{reason.text}</p>
                    </div>
                  </article>
                ))}
              </div>
              <div className="matchup-legend">
                <span>
                  <i className="legend-dot legend-dot--green" />{" "}
                  {t("lab.legendCounter")}
                </span>
                <span>
                  <i className="legend-dot legend-dot--gold" />{" "}
                  {t("lab.legendSkill")}
                </span>
                <span>
                  <i className="legend-dot legend-dot--red" />{" "}
                  {t("lab.legendLoss")}
                </span>
              </div>
            </section>

            <CalculationPanel
              result={result}
              mine={mine}
              enemy={enemy}
              settings={settings}
            />
          </>
        ) : compResult?.comparable ? (
          <section className="comp-analysis">
            <div className="comp-matrix-wrap">
              <header>
                <span>{t("comp.matrixTitle")}</span>
                <small>{t("comp.matrixSub")}</small>
              </header>
              <table className="comp-matrix">
                <thead>
                  <tr>
                    <th scope="col" aria-label={t("lab.versus")} />
                    <th scope="col">{unitName(enemy)}</th>
                    <th scope="col">{unitName(enemyPartner)}</th>
                  </tr>
                </thead>
                <tbody>
                  {compResult.matrix.map((row, rowIdx) => (
                    <tr key={`${row[0].mine.id}-${rowIdx}`}>
                      <th scope="row">{unitName(row[0].mine)}</th>
                      {row.map((cell, colIdx) => (
                        <td key={`${cell.enemy.id}-${colIdx}`}>
                          <button
                            type="button"
                            className={`comp-cell comp-cell--${cell.result.verdict.tone}`}
                            onClick={() => {
                              onPairChange({
                                mine: cell.mine,
                                enemy: cell.enemy,
                              });
                              setSubMode("duel");
                            }}
                          >
                            <strong>
                              {formatRatio(cell.result.ratio, lang)}
                            </strong>
                            <small>{cell.result.verdict.short}</small>
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="comp-tactics">
              <article className="comp-tactics__card">
                <header>
                  <Target size={16} aria-hidden="true" />
                  <strong>{t("comp.focusTitle")}</strong>
                </header>
                <ul>
                  {compResult.focusPlan.map((step, i) => (
                    <li key={`${step.mine.id}-${i}`}>
                      {t("comp.focusArrow", {
                        mine: unitName(step.mine),
                        enemy: unitName(step.enemy),
                        ratio: formatRatio(step.ratio, lang),
                      })}
                    </li>
                  ))}
                </ul>
              </article>

              <article
                className={`comp-tactics__card ${compResult.weakLink ? "is-warn" : "is-safe"}`}
              >
                <header>
                  <AlertTriangle size={16} aria-hidden="true" />
                  <strong>{t("comp.weakLinkTitle")}</strong>
                </header>
                <p>
                  {compResult.weakLink
                    ? t("comp.weakLinkBody", {
                        mine: unitName(compResult.weakLink.mine),
                        enemy: unitName(compResult.weakLink.enemy),
                        ratio: formatRatio(compResult.weakLink.ratio, lang),
                      })
                    : t("comp.noWeakLink")}
                </p>
              </article>
            </div>
          </section>
        ) : null}

        <Variables settings={settings} onChange={onSettingsChange} />
        <DrillTeaser target={enemy} onOpenDrills={onOpenDrills} />
      </div>

      {subMode === "comp" ? (
        <Alternatives
          candidates={compPartners}
          headingKicker={t("comp.partnersTitle")}
          headingTitle={unitName(mine)}
          note={t("comp.partnersSub")}
          civilizations={civilizations}
          civ={answerCiv}
          onCivChange={onAnswerCivChange}
          onSelect={(unit) => {
            setMinePartner(unit);
            setPickerSlot("mine2");
          }}
        />
      ) : (
        <Alternatives
          candidates={alternatives}
          headingKicker={t("lab.answersTo")}
          headingTitle={unitName(enemy)}
          note={t("lab.railNote")}
          civilizations={civilizations}
          civ={answerCiv}
          onCivChange={onAnswerCivChange}
          onSelect={(unit) => {
            onPairChange({ mine: unit, enemy });
            setPickerSlot("mine");
          }}
        />
      )}
    </div>
  );
}
