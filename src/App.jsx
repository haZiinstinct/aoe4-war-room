import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import AppShell from "./components/AppShell";
import CounterLab from "./components/CounterLab";
import DrillMode from "./components/DrillMode";
import FightIQ, { PRINCIPLE_IDS } from "./components/FightIQ";
import MethodologyDrawer from "./components/MethodologyDrawer";
import UnitExplorer from "./components/UnitExplorer";
import { civilizations, units } from "./data/units.generated";
import { usePersistedState } from "./hooks/usePersistedState";
import { DEFAULT_SETTINGS } from "./lib/matchup";

const VALID_VIEWS = new Set(["lab", "units", "drills", "iq"]);
const VALID_CIVS = new Set(["all", ...civilizations.map((c) => c.code)]);
const VALID_MODES = new Set(["resources", "count"]);
const VALID_TERRAINS = new Set(["offen", "engpass", "wald"]);
const VALID_MICROS = new Set(["amove", "solide", "stark"]);
const VALID_BUDGETS = new Set([480, 720, 1440, 2400]);

function byId(id, fallback = units[0]) {
  return units.find((unit) => unit.id === id) ?? fallback;
}

function parseHash() {
  const raw = window.location.hash.slice(1);
  const [viewPart, queryPart] = raw.split("?");
  const view = VALID_VIEWS.has(viewPart) ? viewPart : "lab";
  const params = new URLSearchParams(queryPart ?? "");
  return { view, params };
}

function settingsFromParams(params) {
  const next = { ...DEFAULT_SETTINGS };
  const mode = params.get("mode");
  if (mode && VALID_MODES.has(mode)) next.mode = mode;
  const terrain = params.get("terrain");
  if (terrain && VALID_TERRAINS.has(terrain)) next.terrain = terrain;
  const micro = params.get("micro");
  if (micro && VALID_MICROS.has(micro)) next.micro = micro;
  const age = Number(params.get("age"));
  if ([2, 3, 4].includes(age)) next.age = age;
  const budget = Number(params.get("budget"));
  if (VALID_BUDGETS.has(budget)) next.budget = budget;
  const up = Number(params.get("up"));
  if (Number.isInteger(up) && up >= -2 && up <= 2) next.upgrades = up;
  return next;
}

// Schema-Wächter für den persistierten Drill-Fortschritt. Verwirft veraltete
// oder manipulierte localStorage-Daten, statt sie mit falscher Form zu laden.
function isDrillStats(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    typeof value.answered === "number" &&
    typeof value.correct === "number" &&
    typeof value.streak === "number"
  );
}

function isPrincipleList(value) {
  return (
    Array.isArray(value) &&
    value.every(
      (item) => typeof item === "string" && PRINCIPLE_IDS.includes(item),
    )
  );
}

const isCivChoice = (value) =>
  typeof value === "string" && VALID_CIVS.has(value);

// Lernfortschritt (0–100 %): transparent und in der UI erklärt —
// +4 % je richtiger Drill-Antwort, +6 % je bewusst angewendeter Kampfregel.
export const PROGRESS_PER_CORRECT = 4;
export const PROGRESS_PER_RULE = 6;
export function learningProgress(correct, appliedRules) {
  return Math.min(
    100,
    correct * PROGRESS_PER_CORRECT + appliedRules * PROGRESS_PER_RULE,
  );
}

export default function App() {
  const initialHash = useMemo(() => parseHash(), []);
  const [activeView, setActiveView] = useState(initialHash.view);
  const [methodologyOpen, setMethodologyOpen] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState(() =>
    byId(initialHash.params.get("unit") ?? "gallowglass", byId("landsknecht")),
  );
  const [labPair, setLabPair] = useState(() => ({
    mine: byId(initialHash.params.get("mine") ?? "crossbowman"),
    enemy: byId(initialHash.params.get("enemy") ?? "man-at-arms"),
  }));
  const [labSettings, setLabSettings] = useState(() =>
    settingsFromParams(initialHash.params),
  );
  const [initialSubMode] = useState(() =>
    initialHash.params.get("sub") === "comp" ? "comp" : "duel",
  );
  const [initialPartners] = useState(() => ({
    mine2: byId(initialHash.params.get("mine2") ?? "spearman"),
    enemy2: byId(initialHash.params.get("enemy2") ?? "archer"),
  }));
  const [drillStats, setDrillStats] = usePersistedState(
    "war-room-drills-v1",
    { answered: 0, correct: 0, streak: 0, bestStreak: 0 },
    isDrillStats,
  );
  const [appliedRules, setAppliedRules] = usePersistedState(
    "war-room-iq-v1",
    /** @type {string[]} */ ([]),
    isPrincipleList,
  );
  const [answerCiv, setAnswerCiv] = usePersistedState(
    "war-room-answer-civ-v1",
    initialHash.params.get("civ") &&
      VALID_CIVS.has(initialHash.params.get("civ"))
      ? initialHash.params.get("civ")
      : "all",
    isCivChoice,
  );

  const navigate = useCallback((view) => {
    if (!VALID_VIEWS.has(view)) return;
    setActiveView(view);
    const nextHash = `#${view}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", nextHash);
    }
  }, []);

  useEffect(() => {
    const { view } = parseHash();
    if (!window.location.hash) {
      window.history.replaceState(null, "", `#${view}`);
    }
    const syncViewFromHash = () => {
      const parsed = parseHash();
      setActiveView(parsed.view);
      if (parsed.view === "lab" && parsed.params.has("mine")) {
        setLabPair({
          mine: byId(parsed.params.get("mine")),
          enemy: byId(parsed.params.get("enemy") ?? "man-at-arms"),
        });
        setLabSettings(settingsFromParams(parsed.params));
      }
    };
    window.addEventListener("hashchange", syncViewFromHash);
    return () => window.removeEventListener("hashchange", syncViewFromHash);
  }, []);

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const resetScroll = () =>
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    resetScroll();
    const frame = window.requestAnimationFrame(resetScroll);
    window.addEventListener("pageshow", resetScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pageshow", resetScroll);
    };
  }, [activeView]);

  const progress = useMemo(
    () => learningProgress(drillStats.correct, appliedRules.length),
    [drillStats, appliedRules],
  );

  const toggleRule = useCallback(
    (id) => {
      setAppliedRules((current) =>
        current.includes(id)
          ? current.filter((item) => item !== id)
          : [...current, id],
      );
    },
    [setAppliedRules],
  );

  const openUnit = useCallback(
    (unit) => {
      setSelectedUnit(unit);
      navigate("units");
    },
    [navigate],
  );

  const openLab = useCallback(
    (mine, enemy, age) => {
      setLabPair((prev) => ({ mine, enemy: enemy ?? prev.enemy }));
      if (age && [2, 3, 4].includes(age)) {
        setLabSettings((prev) => ({ ...prev, age }));
      }
      navigate("lab");
    },
    [navigate],
  );

  const answerDrill = useCallback(
    (correct) => {
      setDrillStats((current) => {
        const nextStreak = correct ? current.streak + 1 : 0;
        const bestStreak = Math.max(current.bestStreak ?? 0, nextStreak);
        return {
          answered: current.answered + 1,
          correct: current.correct + (correct ? 1 : 0),
          streak: nextStreak,
          bestStreak,
        };
      });
    },
    [setDrillStats],
  );

  return (
    <AppShell
      activeView={activeView}
      onViewChange={navigate}
      progress={progress}
      onOpenMethodology={() => setMethodologyOpen(true)}
    >
      {activeView === "lab" ? (
        <CounterLab
          units={units}
          civilizations={civilizations}
          mine={labPair.mine}
          enemy={labPair.enemy}
          onPairChange={setLabPair}
          settings={labSettings}
          onSettingsChange={setLabSettings}
          initialSubMode={initialSubMode}
          initialPartners={initialPartners}
          answerCiv={answerCiv}
          onAnswerCivChange={setAnswerCiv}
          onOpenDrills={() => navigate("drills")}
          onOpenUnit={openUnit}
        />
      ) : null}

      {activeView === "units" ? (
        <UnitExplorer
          units={units}
          civilizations={civilizations}
          selected={selectedUnit}
          onSelect={setSelectedUnit}
          onOpenLab={openLab}
        />
      ) : null}

      {activeView === "drills" ? (
        <DrillMode
          units={units}
          civilizations={civilizations}
          stats={drillStats}
          answerCiv={answerCiv}
          onAnswerCivChange={setAnswerCiv}
          onAnswered={answerDrill}
          onInspectInLab={openLab}
        />
      ) : null}

      {activeView === "iq" ? (
        <FightIQ applied={appliedRules} onToggleApplied={toggleRule} />
      ) : null}

      <MethodologyDrawer
        open={methodologyOpen}
        onClose={() => setMethodologyOpen(false)}
        unitCount={units.length}
        civCount={civilizations.length}
      />
    </AppShell>
  );
}
