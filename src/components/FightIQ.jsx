import {
  ArrowRight,
  Check,
  CircleDot,
  Crosshair,
  Eye,
  Factory,
  Footprints,
  Layers3,
  Map as MapIcon,
  Route,
  Shield,
  Swords,
  TimerReset,
  Users,
} from "lucide-react";
import { useI18n } from "../i18n/LanguageProvider.jsx";

// Reihenfolge + Icons der sechs Regeln; die Texte kommen sprachabhängig aus t().
const PRINCIPLES = [
  { id: "scout", number: "01", icon: Eye },
  { id: "budget", number: "02", icon: Users },
  { id: "contact", number: "03", icon: Footprints },
  { id: "terrain", number: "04", icon: MapIcon },
  { id: "targets", number: "05", icon: Crosshair },
  { id: "switch", number: "06", icon: Factory },
];

/** @type {[string, string, import("lucide-react").LucideIcon][]} */
const FLOW = [
  ["see", "seeText", Eye],
  ["rate", "rateText", Layers3],
  ["answer", "answerText", Shield],
  ["execute", "executeText", Route],
];

export const PRINCIPLE_IDS = PRINCIPLES.map((principle) => principle.id);

export default function FightIQ({ applied, onToggleApplied }) {
  const { t } = useI18n();
  const checked = applied;

  return (
    <div className="iq-page">
      <header className="iq-hero">
        <div className="iq-hero__copy">
          <span>Fight IQ</span>
          <h1>{t("iq.heroTitle")}</h1>
          <p>{t("iq.heroIntro")}</p>
        </div>
        <div className="iq-loop">
          {FLOW.map(([titleKey, textKey, Icon], index) => (
            <div className="iq-loop__step" key={titleKey}>
              <div className="iq-loop__head">
                <span>0{index + 1}</span>
                <Icon size={17} aria-hidden="true" />
              </div>
              <strong>{t(`iq.flow.${titleKey}`)}</strong>
              <small>{t(`iq.flow.${textKey}`)}</small>
              {index < FLOW.length - 1 ? (
                <ArrowRight
                  className="iq-loop__arrow"
                  size={15}
                  aria-hidden="true"
                />
              ) : null}
            </div>
          ))}
        </div>
      </header>

      <section className="principles-section">
        <div className="principles-intro">
          <div>
            <span>{t("iq.rulesKicker")}</span>
            <h2>{t("iq.rulesTitle")}</h2>
            <p>{t("iq.rulesIntro")}</p>
          </div>
          <div className="iq-progress">
            <div className="iq-progress__meta">
              <span>
                {t("iq.progress", {
                  n: checked.length,
                  total: PRINCIPLES.length,
                })}
              </span>
              <strong>
                {Math.round((checked.length / PRINCIPLES.length) * 100)} %
              </strong>
            </div>
            <i>
              <b
                style={{
                  width: `${(checked.length / PRINCIPLES.length) * 100}%`,
                }}
              />
            </i>
          </div>
        </div>

        <div className="principle-grid">
          {PRINCIPLES.map((principle) => {
            const Icon = principle.icon;
            const isChecked = checked.includes(principle.id);
            return (
              <article
                key={principle.id}
                className={`principle-card ${isChecked ? "is-checked" : ""}`}
              >
                <div className="principle-card__head">
                  <span className="principle-card__num">
                    {principle.number}
                  </span>
                  <span className="principle-card__icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <div className="principle-card__titles">
                    <h3>{t(`iq.${principle.id}.title`)}</h3>
                    <strong>{t(`iq.${principle.id}.lead`)}</strong>
                  </div>
                </div>

                <p className="principle-card__body">
                  {t(`iq.${principle.id}.body`)}
                </p>

                <div className="principle-card__cue">
                  <CircleDot size={15} aria-hidden="true" />
                  <span>{t(`iq.${principle.id}.cue`)}</span>
                </div>

                <button
                  type="button"
                  className={`principle-card__toggle ${isChecked ? "is-checked" : ""}`}
                  aria-pressed={isChecked}
                  onClick={() => onToggleApplied(principle.id)}
                >
                  {isChecked ? (
                    <Check size={15} aria-hidden="true" />
                  ) : (
                    <TimerReset size={15} aria-hidden="true" />
                  )}
                  <span>{isChecked ? t("iq.applied") : t("iq.setGoal")}</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="preflight">
        <div className="preflight__head">
          <Swords size={20} aria-hidden="true" />
          <span>{t("iq.preflightTitle")}</span>
        </div>
        <ol>
          <li>
            <b>01</b> <span>{t("iq.preflight1")}</span>
          </li>
          <li>
            <b>02</b> <span>{t("iq.preflight2")}</span>
          </li>
          <li>
            <b>03</b> <span>{t("iq.preflight3")}</span>
          </li>
          <li>
            <b>04</b> <span>{t("iq.preflight4")}</span>
          </li>
        </ol>
      </section>
    </div>
  );
}
