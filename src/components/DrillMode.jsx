import {
  ArrowRight,
  Check,
  Clock3,
  Flame,
  Infinity as InfinityIcon,
  Keyboard,
  Play,
  RotateCcw,
  ShieldQuestion,
  Sparkles,
  Swords,
  Timer,
  Trophy,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { romanAge } from "../data/localization";
import { useI18n } from "../i18n/LanguageProvider.jsx";
import {
  calculateMatchup,
  DEFAULT_SETTINGS,
  formatRatio,
  getCounterCandidates,
} from "../lib/matchup";
import UnitAvatar from "./UnitAvatar";

// Erweiterter Ziel-Pool inklusive Raiders of the North (Vikings & Scots) und
// aktueller Meta-Bedrohungen.
const TARGET_POOL = [
  { id: "horseman", minAge: 2 },
  { id: "lancer", minAge: 3 },
  { id: "man-at-arms", minAge: 2 },
  { id: "archer", minAge: 2 },
  { id: "crossbowman", minAge: 3 },
  { id: "handcannoneer", minAge: 4 },
  { id: "mangonel", minAge: 3 },
  { id: "spearman", minAge: 2 },
  { id: "war-elephant", minAge: 3 },
  { id: "gallowglass", minAge: 3 },
  { id: "hirdman", minAge: 2 },
  { id: "berserker", minAge: 2 },
  { id: "jylland-knight", minAge: 3 },
  { id: "zhuge-nu", minAge: 2 },
  { id: "border-reiver", minAge: 4 },
  { id: "landsknecht", minAge: 3 },
  { id: "longbowman", minAge: 2 },
  { id: "cataphract", minAge: 3 },
  { id: "shield-maiden", minAge: 2 },
  { id: "janissary", minAge: 3 },
];

const ANSWER_POOL = [
  "archer",
  "horseman",
  "spearman",
  "crossbowman",
  "handcannoneer",
  "lancer",
  "mangonel",
  "springald",
  "camel-rider",
  "javelin-thrower",
  "culverin",
  "ghulam",
  "gallowglass",
  "pikeman",
  "bondi",
  "highland-archer",
  "sk-ne-crossbowmen",
  "zhuge-nu",
];

// Aus welchen Rang-Perzentilen die Falschantworten gezogen werden: ein guter,
// ein mittelmäßiger und der schlechteste Vorschlag neben der besten Antwort.
const DISTRACTOR_PERCENTILES = [0.35, 0.65];
const MAX_CHOICES = 4;
// Bedenkzeit je Situation. Läuft der Countdown ab, wird automatisch aufgelöst.
const DRILL_SECONDS = 12;
/** @type {("mix"|number)[]} */
const DRILL_AGES = ["mix", 2, 3, 4];

function createQuestion(units, index, lang, drillAge, drillCiv) {
  const agePool =
    drillAge === "mix"
      ? TARGET_POOL
      : TARGET_POOL.filter((entry) => entry.minAge <= drillAge);
  const chosenPool = agePool.length ? agePool : TARGET_POOL;
  const targetMeta = chosenPool[index % chosenPool.length];
  const target = units.find((unit) => unit.id === targetMeta.id) ?? units[0];
  const effectiveAge =
    drillAge === "mix"
      ? Math.max(targetMeta.minAge, [2, 3, 4][index % 3])
      : Number(drillAge);
  const settings = { ...DEFAULT_SETTINGS, age: effectiveAge, civ: drillCiv };

  let ranked;
  if (drillCiv && drillCiv !== "all") {
    ranked = getCounterCandidates(units, target, settings, 24, lang);
  } else {
    const pool = ANSWER_POOL.map((id) =>
      units.find((unit) => unit.id === id),
    ).filter((unit) => unit && unit.minAge <= effectiveAge);
    ranked = pool
      .filter((unit) => unit.id !== target.id)
      .map((unit) => ({
        unit,
        result: calculateMatchup(unit, target, settings, lang),
      }))
      .filter((entry) => entry.result?.comparable)
      .sort((a, b) => b.result.ratio - a.result.ratio);
  }

  if (ranked.length < 2) {
    ranked = getCounterCandidates(
      units,
      target,
      { ...settings, civ: "all" },
      12,
      lang,
    );
  }

  const best = ranked[0];
  const distractors = [
    ...DISTRACTOR_PERCENTILES.map(
      (p) =>
        ranked[
          Math.min(
            ranked.length - 1,
            Math.max(1, Math.floor(ranked.length * p)),
          )
        ],
    ),
    ranked[ranked.length - 1],
  ].filter(Boolean);
  const choices = [best, ...distractors]
    .filter(
      (entry, position, array) =>
        array.findIndex((candidate) => candidate.unit.id === entry.unit.id) ===
        position,
    )
    .slice(0, MAX_CHOICES)
    .sort(
      (a, b) =>
        ((a.unit.id.charCodeAt(0) + index) % 7) -
        ((b.unit.id.charCodeAt(0) + index) % 7),
    );
  return { target, choices, best, age: effectiveAge };
}

export default function DrillMode({
  units,
  civilizations,
  stats,
  answerCiv,
  onAnswerCivChange,
  onAnswered,
  onInspectInLab,
}) {
  const { t, lang, unitName, roleLabel, civName, ageLabel } = useI18n();
  const [questionIndex, setQuestionIndex] = useState(
    stats.answered % TARGET_POOL.length,
  );
  const [drillAge, setDrillAge] = useState(/** @type {"mix"|number} */ ("mix"));
  const [zenMode, setZenMode] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [running, setRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(DRILL_SECONDS);
  const [timedOut, setTimedOut] = useState(false);

  const question = useMemo(
    () => createQuestion(units, questionIndex, lang, drillAge, answerCiv),
    [questionIndex, units, lang, drillAge, answerCiv],
  );
  const selected = question.choices.find(
    (entry) => entry.unit.id === selectedId,
  );
  const correct = selectedId === question.best?.unit.id;

  // Immer den aktuellen Stand für die Timer-/Tastatur-Callbacks bereithalten,
  // ohne die Listener bei jeder Auswahl neu abonnieren zu müssen.
  const latest = useRef({ secondsLeft, correct, onAnswered });
  useEffect(() => {
    latest.current = { secondsLeft, correct, onAnswered };
  });

  // Countdown: einmal beim Start abonniert, tickt zuverlässig 1×/Sekunde. Im
  // Zen-Modus kein Zeitdruck.
  useEffect(() => {
    if (!running || answered || zenMode) return undefined;
    const id = setInterval(() => {
      const { secondsLeft: s, correct: c, onAnswered: cb } = latest.current;
      if (s <= 1) {
        setSecondsLeft(0);
        setRunning(false);
        setTimedOut(true);
        setAnswered(true);
        cb(c);
      } else {
        setSecondsLeft(s - 1);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [running, answered, zenMode]);

  function reset() {
    setSelectedId(null);
    setAnswered(false);
    setTimedOut(false);
    setRunning(false);
    setSecondsLeft(DRILL_SECONDS);
  }

  function start() {
    setSecondsLeft(DRILL_SECONDS);
    setTimedOut(false);
    setRunning(true);
  }

  function choose(entry) {
    if ((!running && !zenMode) || answered) return;
    if (zenMode && !running) setRunning(true);
    setSelectedId(entry.unit.id);
  }

  function submit() {
    if (!selected || answered) return;
    setRunning(false);
    setAnswered(true);
    onAnswered(correct);
  }

  function next() {
    setQuestionIndex((index) => index + 1);
    reset();
  }

  function retry() {
    reset();
  }

  // Tastatur: 1–4 / A–D wählen, Enter startet, bestätigt oder geht weiter.
  const keyState = useRef({ running, answered, selected, question, zenMode });
  useEffect(() => {
    keyState.current = { running, answered, selected, question, zenMode };
  });
  useEffect(() => {
    function onKey(event) {
      const target = /** @type {HTMLElement | null} */ (event.target);
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "SELECT" ||
          target.tagName === "TEXTAREA")
      ) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const state = keyState.current;
      const key = event.key.toLowerCase();
      const index =
        "1234".indexOf(key) >= 0 ? "1234".indexOf(key) : "abcd".indexOf(key);
      if (index >= 0 && (state.running || state.zenMode) && !state.answered) {
        const entry = state.question.choices[index];
        if (entry) {
          event.preventDefault();
          if (state.zenMode && !state.running) setRunning(true);
          setSelectedId(entry.unit.id);
        }
        return;
      }
      if (key === "enter") {
        event.preventDefault();
        if (state.answered) next();
        else if (state.running || (state.zenMode && state.selected)) submit();
        else start();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // Handler lesen den aktuellen Stand aus keyState.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const timeLow = !zenMode && running && secondsLeft <= 3;
  const clock = `0:${String(Math.max(0, secondsLeft)).padStart(2, "0")}`;
  const bestStreak = Math.max(stats.bestStreak ?? 0, stats.streak);
  const accuracy =
    stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;
  const canPick = running || zenMode;

  return (
    <div className="drill-page">
      <header className="drill-header">
        <div>
          <span>{t("drill.kicker")}</span>
          <h1>{t("drill.title")}</h1>
          <p>{t("drill.intro")}</p>
        </div>
        <div className="drill-scoreboard">
          <div className="drill-kpi drill-kpi--streak">
            <Flame size={16} aria-hidden="true" />
            <div>
              <span>{t("drill.streak")}</span>
              <strong>{stats.streak}</strong>
            </div>
          </div>
          <div className="drill-kpi drill-kpi--best">
            <Trophy size={16} aria-hidden="true" />
            <div>
              <span>{t("drill.bestStreak")}</span>
              <strong>{bestStreak}</strong>
            </div>
          </div>
          <div className="drill-kpi drill-kpi--acc">
            <Check size={16} aria-hidden="true" />
            <div>
              <span>{t("drill.accuracy")}</span>
              <strong>{accuracy}%</strong>
            </div>
          </div>
          <div className="drill-kpi">
            <Swords size={16} aria-hidden="true" />
            <div>
              <span>{t("drill.played")}</span>
              <strong>{stats.answered}</strong>
            </div>
          </div>
        </div>
      </header>

      <div className="drill-toolbar">
        <div className="drill-toolbar__group">
          <span>{t("lab.age")}</span>
          <div className="segmented" role="group" aria-label={t("lab.age")}>
            {DRILL_AGES.map((a) => (
              <button
                type="button"
                key={String(a)}
                className={drillAge === a ? "is-active" : ""}
                aria-pressed={drillAge === a}
                onClick={() => {
                  setDrillAge(a);
                  reset();
                }}
              >
                {a === "mix" ? t("drill.ageMix") : romanAge(Number(a))}
              </button>
            ))}
          </div>
        </div>

        <label className="drill-toolbar__civ">
          <span>{t("drill.civRoster")}</span>
          <select
            name="drill-civilization"
            value={answerCiv}
            onChange={(event) => {
              onAnswerCivChange(event.target.value);
              reset();
            }}
          >
            <option value="all">{t("picker.allCivs")}</option>
            {civilizations.map((c) => (
              <option key={c.code} value={c.code}>
                {civName(c.code)}
              </option>
            ))}
          </select>
        </label>

        <div className="drill-toolbar__group">
          <div className="segmented">
            <button
              type="button"
              className={!zenMode ? "is-active" : ""}
              aria-pressed={!zenMode}
              onClick={() => {
                setZenMode(false);
                reset();
              }}
            >
              <Timer size={13} aria-hidden="true" /> {t("drill.modeTimed")}
            </button>
            <button
              type="button"
              className={zenMode ? "is-active" : ""}
              aria-pressed={zenMode}
              onClick={() => {
                setZenMode(true);
                reset();
              }}
            >
              <InfinityIcon size={13} aria-hidden="true" /> {t("drill.modeZen")}
            </button>
          </div>
        </div>
      </div>

      <section className="drill-board">
        <div className="drill-board__scenario">
          <div className="scenario-topline">
            <span>
              {t("drill.situation", {
                n: String(questionIndex + 1).padStart(2, "0"),
              })}
            </span>
            <span
              className={`drill-clock ${timeLow ? "is-low" : ""}`}
              role="timer"
              aria-live={timeLow ? "assertive" : "off"}
            >
              {zenMode ? (
                <>
                  <InfinityIcon size={14} aria-hidden="true" />{" "}
                  {t("drill.zenLabel")}
                </>
              ) : (
                <>
                  {running ? (
                    <Timer size={14} aria-hidden="true" />
                  ) : (
                    <Clock3 size={14} aria-hidden="true" />
                  )}{" "}
                  {running || answered ? clock : t("drill.targetTime")}
                </>
              )}
            </span>
          </div>
          {!zenMode ? (
            <div
              className={`drill-timer ${timeLow ? "is-low" : ""}`}
              aria-hidden="true"
            >
              <i
                style={{
                  width: `${(Math.max(0, secondsLeft) / DRILL_SECONDS) * 100}%`,
                }}
              />
            </div>
          ) : null}
          <UnitAvatar unit={question.target} size="drill" decorative />
          <span className="scenario-kicker">{t("drill.enemyMassing")}</span>
          <h2>{unitName(question.target)}</h2>
          <p>{roleLabel(question.target)}</p>
          <div className="scenario-conditions">
            <span>{ageLabel(question.age)}</span>
            <span>{t("drill.condResources")}</span>
            <span>{t("drill.condOpen")}</span>
            {answerCiv !== "all" ? <span>{civName(answerCiv)}</span> : null}
          </div>
          <div className="scenario-question">
            <ShieldQuestion aria-hidden="true" />
            <strong>{t("drill.question")}</strong>
          </div>
        </div>

        <div className="drill-board__answers">
          <div className="drill-answers-grid">
            {question.choices.map((entry, index) => {
              const isSelected = selectedId === entry.unit.id;
              const showCorrect =
                answered && entry.unit.id === question.best.unit.id;
              const showWrong = answered && isSelected && !correct;
              return (
                <button
                  type="button"
                  key={entry.unit.id}
                  className={[
                    "answer-option",
                    isSelected ? "is-selected" : "",
                    showCorrect ? "is-correct" : "",
                    showWrong ? "is-wrong" : "",
                  ].join(" ")}
                  aria-pressed={isSelected}
                  disabled={!canPick && !answered}
                  onClick={() => choose(entry)}
                >
                  <span className="answer-option__key">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <UnitAvatar unit={entry.unit} size="medium" decorative />
                  <span className="answer-option__copy">
                    <strong>{unitName(entry.unit)}</strong>
                    <small>{roleLabel(entry.unit)}</small>
                    {answered ? (
                      <em>{formatRatio(entry.result.ratio, lang)}</em>
                    ) : null}
                  </span>
                  <span className="answer-option__state" aria-hidden="true">
                    {showCorrect ? (
                      <Check size={17} />
                    ) : showWrong ? (
                      <X size={17} />
                    ) : (
                      <ArrowRight size={16} />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {!canPick && !answered ? (
            <div className="drill-actions">
              <span className="drill-keyhint">
                <Keyboard size={14} aria-hidden="true" /> {t("drill.keyHint")}
              </span>
              <button
                className="primary-button drill-submit"
                type="button"
                onClick={start}
              >
                <Play size={17} aria-hidden="true" /> {t("drill.start")}
              </button>
            </div>
          ) : !answered ? (
            <div className="drill-actions">
              <span
                className={`drill-keyhint ${zenMode ? "drill-keyhint--zen" : ""}`}
              >
                {zenMode ? (
                  <>
                    <InfinityIcon size={14} aria-hidden="true" />{" "}
                    {t("drill.zenReady")}
                  </>
                ) : (
                  <>
                    <Keyboard size={14} aria-hidden="true" />{" "}
                    {t("drill.keyHint")}
                  </>
                )}
              </span>
              <button
                className="primary-button drill-submit"
                type="button"
                disabled={!selected}
                onClick={submit}
              >
                {t("drill.lockIn")} <Swords size={17} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div
              className={`drill-feedback ${
                correct ? "drill-feedback--correct" : "drill-feedback--wrong"
              }`}
              role="status"
              aria-live="polite"
            >
              <span>
                {correct ? (
                  <Check aria-hidden="true" />
                ) : (
                  <X aria-hidden="true" />
                )}
              </span>
              <div>
                <small>
                  {timedOut
                    ? t("drill.timeUp")
                    : correct
                      ? t("drill.cleanChoice")
                      : t("drill.expensive")}
                </small>
                <h3>
                  {correct
                    ? t("drill.bestHere", { name: unitName(selected.unit) })
                    : t("drill.wouldBeBetter", {
                        name: unitName(question.best.unit),
                      })}
                </h3>
                <p>{question.best.result.reasons[0]?.text}</p>
                <p className="drill-feedback__ratios">
                  {selected && !correct ? (
                    <span>
                      {t("drill.yourPick", {
                        ratio: formatRatio(selected.result.ratio, lang),
                      })}
                    </span>
                  ) : null}
                  <span>
                    {t("drill.bestPick", {
                      ratio: formatRatio(question.best.result.ratio, lang),
                    })}
                  </span>
                </p>
              </div>
              <div className="drill-feedback__actions">
                <button
                  type="button"
                  className="text-button"
                  onClick={() =>
                    onInspectInLab(
                      question.best.unit,
                      question.target,
                      question.age,
                    )
                  }
                >
                  <Swords size={14} aria-hidden="true" /> {t("drill.openInLab")}
                </button>
                <button type="button" onClick={next}>
                  {t("drill.nextSituation")}{" "}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="drill-principle">
        <Sparkles aria-hidden="true" />
        <div>
          <span>{t("drill.keyRule")}</span>
          <strong>{t("drill.keyRuleTitle")}</strong>
          <p>{t("drill.keyRuleBody")}</p>
        </div>
        <button type="button" onClick={retry}>
          <RotateCcw size={15} aria-hidden="true" /> {t("drill.retry")}
        </button>
      </section>
    </div>
  );
}
