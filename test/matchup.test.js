import { describe, expect, it } from "vitest";
import { units } from "../src/data/units.generated.js";
import { EDGE_THRESHOLDS } from "../src/lib/matchup.config.js";
import {
  calculateCompMatchup,
  calculateMatchup,
  DEFAULT_SETTINGS,
  formatRatio,
  getBestCompPartners,
  getCounterCandidates,
  getFavoredTargets,
  getThreats,
  primaryWeapon,
  statsAt,
} from "../src/lib/matchup.js";

const byId = (id) => {
  const unit = units.find((u) => u.id === id);
  if (!unit) throw new Error(`Einheit fehlt im Datensatz: ${id}`);
  return unit;
};

// --- Synthetische Einheiten für kontrollierte Logik-Tests -------------------
let syntheticCounter = 0;
function makeWeapon(overrides = {}) {
  return {
    name: "Blade",
    type: "melee",
    damage: 10,
    speed: 1,
    range: 0,
    burst: false,
    modifiers: [],
    ...overrides,
  };
}
function makeUnit(overrides = {}) {
  syntheticCounter += 1;
  /** @type {any} */
  const base = {
    hp: 100,
    armor: { melee: 0, ranged: 0 },
    resistance: undefined,
    movement: 1,
    costs: {
      food: 100,
      wood: 0,
      gold: 0,
      stone: 0,
      oliveoil: 0,
      silver: 0,
      total: 100,
      popcap: 1,
      time: 10,
    },
    weapons: [makeWeapon()],
  };
  const merged = { ...base, ...overrides };
  return {
    id: `synthetic-${syntheticCounter}`,
    name: `Synthetic ${syntheticCounter}`,
    unique: false,
    civs: ["en"],
    minAge: 1,
    icon: "",
    description: "",
    displayClasses: [],
    classes: ["infantry", "melee", "military"],
    category: "infanterie",
    flags: {
      splash: false,
      scatter: false,
      kamikaze: false,
      antiInfantryMelee: false,
      brace: false,
      hpPercentDamage: 0,
      formation: false,
    },
    ...merged,
    ages: overrides.ages ?? {
      1: {
        hp: merged.hp,
        armor: merged.armor,
        resistance: merged.resistance,
        movement: merged.movement,
        costs: merged.costs,
        weapons: merged.weapons,
      },
    },
  };
}

const COUNT = { ...DEFAULT_SETTINGS, mode: "count" };

describe("natürliche Kern-Counter (echte Daten, Ressourcen-Vergleich)", () => {
  /** @type {[string, string, number][]} */
  const naturalCounters = [
    ["archer", "spearman", 4],
    ["spearman", "horseman", 4],
    ["spearman", "knight", 4],
    ["horseman", "archer", 4],
    ["horseman", "crossbowman", 4],
    ["crossbowman", "man-at-arms", 3],
    ["crossbowman", "knight", 3],
    ["camel-rider", "knight", 4],
    // Moderne Season-9+-Belagerung & Mehrfachsalven
    ["zhuge-nu", "spearman", 2],
    ["man-at-arms", "zhuge-nu", 3],
    ["mangonel", "archer", 3],
    ["nest-of-bees", "archer", 3],
    ["ribauldequin", "man-at-arms", 4],
    ["horseman", "mangonel", 3],
    ["culverin", "mangonel", 4],
    ["springald", "man-at-arms", 3],
    ["archer", "donso", 2],
    ["kanabo-samurai", "war-elephant", 3],
    // Marine-Dreieck
    ["galley", "demolition-ship", 2],
    ["demolition-ship", "hulk", 2],
    ["hulk", "galley", 2],
    ["war-cog", "galley", 2],
    // Raiders of the North (Wikinger & Schotten)
    ["bondi", "horseman", 2],
    ["pikeman", "knight", 3],
    ["highland-archer", "spearman", 2],
    ["archer", "berserker", 2],
    ["crossbowman", "gallowglass", 3],
    ["sk-ne-crossbowmen", "gallowglass", 3],
    ["crossbowman", "hirdman", 3],
    ["border-reiver", "horse-archer", 4],
    ["horseman", "tacksman", 4],
    ["horseman", "shield-maiden", 2],
  ];

  it.each(naturalCounters)(
    "%s schlägt %s (Zeitalter %i)",
    (attackerId, defenderId, age) => {
      const result = calculateMatchup(byId(attackerId), byId(defenderId), {
        ...DEFAULT_SETTINGS,
        age,
      });
      expect(result.comparable).toBe(true);
      expect(result.ratio).toBeGreaterThan(1.15);
      expect(["hard", "soft"]).toContain(result.verdict.key);
    },
  );

  it("Kern-Counter sind in jedem Zeitalter stabil", () => {
    for (const age of [2, 3, 4]) {
      for (const [a, b] of [
        ["spearman", "horseman"],
        ["horseman", "archer"],
        ["archer", "spearman"],
      ]) {
        const r = calculateMatchup(byId(a), byId(b), {
          ...DEFAULT_SETTINGS,
          age,
        });
        expect(r.ratio, `${a} vs ${b} in Zeitalter ${age}`).toBeGreaterThan(
          1.2,
        );
      }
    }
  });

  it("Ergebnis ist antisymmetrisch (edge(a,b) = -edge(b,a)) inkl. Upgrades", () => {
    const ab = calculateMatchup(byId("archer"), byId("spearman"));
    const ba = calculateMatchup(byId("spearman"), byId("archer"));
    expect(ab.edge).toBeCloseTo(-ba.edge, 6);

    const up = calculateMatchup(byId("zhuge-nu"), byId("man-at-arms"), {
      ...DEFAULT_SETTINGS,
      age: 3,
      upgrades: 2,
    });
    const down = calculateMatchup(byId("man-at-arms"), byId("zhuge-nu"), {
      ...DEFAULT_SETTINGS,
      age: 3,
      upgrades: -2,
    });
    expect(up.edge).toBeCloseTo(-down.edge, 6);
  });
});

describe("Zeitalter-Varianten", () => {
  it("statsAt liefert die passende Variante", () => {
    const archer = byId("archer");
    expect(statsAt(archer, 2).hp).toBe(70);
    expect(statsAt(archer, 4).hp).toBe(95);
    const mangonel = byId("mangonel");
    expect(statsAt(mangonel, 4).age).toBe(3);
    expect(statsAt(byId("handcannoneer"), 1).age).toBe(3);
  });

  it("Basiswerte entsprechen der frühesten bewaffneten Variante", () => {
    for (const unit of units) {
      const keys = Object.keys(unit.ages)
        .map(Number)
        .sort((a, b) => a - b);
      if (!keys.length) continue;
      const baseAge =
        keys.find((age) => unit.ages[age].weapons.length) ?? keys[0];
      expect(unit.hp, unit.id).toBe(unit.ages[baseAge].hp);
      expect(statsAt(unit, baseAge).age).toBe(baseAge);
    }
  });

  it("primaryWeapon ignoriert Sturmangriffe", () => {
    const elephant = byId("war-elephant");
    expect(primaryWeapon(statsAt(elephant, 3), elephant).burst).toBe(false);
  });
});

describe("Domänentrennung", () => {
  it("Land vs. Marine ist nicht vergleichbar", () => {
    const result = calculateMatchup(byId("spearman"), byId("galley"));
    expect(result.comparable).toBe(false);
    expect(result.edge).toBe(0);
  });

  it("gleiche Domäne ist vergleichbar", () => {
    const result = calculateMatchup(byId("spearman"), byId("archer"));
    expect(result.comparable).toBe(true);
  });
});

describe("verdict-Schwellen (synthetisch)", () => {
  const withDamage = (damage) =>
    makeUnit({ weapons: [makeWeapon({ damage })] });

  it("Spiegelmatchup bei identischer Einheit", () => {
    const u = makeUnit();
    expect(calculateMatchup(u, u, COUNT).verdict.key).toBe("mirror");
  });

  it("klarer Counter bei deutlich höherem Wert", () => {
    const r = calculateMatchup(withDamage(10), withDamage(3), COUNT);
    expect(r.edge).toBeGreaterThanOrEqual(EDGE_THRESHOLDS.hard);
    expect(r.verdict.key).toBe("hard");
  });

  it("leichter Vorteil im Zwischenbereich", () => {
    const r = calculateMatchup(withDamage(10), withDamage(6), COUNT);
    expect(r.verdict.key).toBe("soft");
  });

  it("neutrales Skill-Matchup bei ähnlichem Wert", () => {
    const r = calculateMatchup(withDamage(10), withDamage(9), COUNT);
    expect(r.verdict.key).toBe("skill");
  });

  it("harter Nachteil bei deutlich niedrigerem Wert", () => {
    const r = calculateMatchup(withDamage(3), withDamage(10), COUNT);
    expect(r.verdict.key).toBe("hard-loss");
  });

  it("Ratio-Format ist lesbar", () => {
    expect(formatRatio(2.49, "en")).toBe("2.5 : 1");
    expect(formatRatio(0.5, "en")).toBe("1 : 2");
    expect(formatRatio(500, "en")).toBe("99 : 1");
  });
});

describe("Waffenprofil: Mehrfachsalven, Rüstung, Resistenz, Belagerung, Brace", () => {
  it("passender Klassenbonus erhöht den Vorteil", () => {
    const target = makeUnit({ classes: ["infantry", "military"] });
    const plain = makeUnit();
    const withBonus = makeUnit({
      weapons: [
        makeWeapon({ modifiers: [{ value: 10, groups: [["infantry"]] }] }),
      ],
    });
    expect(calculateMatchup(withBonus, target, COUNT).ratio).toBeGreaterThan(
      calculateMatchup(plain, target, COUNT).ratio,
    );
  });

  it("Mehrfachsalve multipliziert Schaden je Projektil NACH Rüstung", () => {
    const multiShot = makeUnit({
      weapons: [makeWeapon({ type: "ranged", damage: 4, burstCount: 3 })],
    });
    const soft = makeUnit({ armor: { melee: 0, ranged: 0 } });
    const armored = makeUnit({ armor: { melee: 0, ranged: 3 } });
    expect(calculateMatchup(multiShot, soft, COUNT).attacker.weapon.hit).toBe(
      12,
    );
    expect(
      calculateMatchup(multiShot, armored, COUNT).attacker.weapon.hit,
    ).toBe(3);
  });

  it("Fernkampf-Resistenz reduziert Fernkampfschaden, wird von Belagerung/Nahkampf ignoriert", () => {
    const siegeTarget = makeUnit({ resistance: { melee: 0, ranged: 80 } });
    const ranged = makeUnit({
      weapons: [makeWeapon({ type: "ranged", damage: 10 })],
    });
    const melee = makeUnit({
      weapons: [makeWeapon({ type: "melee", damage: 10 })],
    });
    const siege = makeUnit({
      weapons: [makeWeapon({ type: "siege", damage: 10 })],
    });
    expect(
      calculateMatchup(ranged, siegeTarget, COUNT).attacker.weapon.hit,
    ).toBeCloseTo(2, 5);
    expect(
      calculateMatchup(melee, siegeTarget, COUNT).attacker.weapon.hit,
    ).toBe(10);
    expect(
      calculateMatchup(siege, siegeTarget, COUNT).attacker.weapon.hit,
    ).toBe(10);
  });

  it("Brace fängt Kavallerie-Sturmangriff ab", () => {
    const cav = makeUnit({
      classes: ["cavalry", "melee", "military"],
      category: "kavallerie",
      weapons: [
        makeWeapon({ damage: 12 }),
        makeWeapon({ name: "Lance", damage: 40, speed: 0.5, burst: true }),
      ],
    });
    const plain = makeUnit();
    const braced = makeUnit({
      flags: { ...makeUnit().flags, brace: true },
    });
    const vsPlain = calculateMatchup(cav, plain, COUNT);
    const vsBraced = calculateMatchup(cav, braced, COUNT);
    expect(vsPlain.attacker.opening.burst).toBeGreaterThan(0);
    expect(vsBraced.attacker.opening.braced).toBe(true);
    expect(vsBraced.attacker.opening.burst).toBe(0);
    expect(vsBraced.ratio).toBeLessThan(vsPlain.ratio);
  });

  it("Belagerungsschaden ignoriert Rüstung", () => {
    const armored = makeUnit({ armor: { melee: 8, ranged: 8 } });
    const siege = makeUnit({
      weapons: [makeWeapon({ type: "siege", damage: 10 })],
    });
    const ranged = makeUnit({
      weapons: [makeWeapon({ type: "ranged", damage: 10 })],
    });
    const siegeHit = calculateMatchup(siege, armored, COUNT).attacker.weapon;
    const rangedHit = calculateMatchup(ranged, armored, COUNT).attacker.weapon;
    expect(siegeHit.armor).toBe(0);
    expect(siegeHit.hit).toBe(10);
    expect(rangedHit.hit).toBe(2);
  });

  it("Grundschaden fällt nie unter 1", () => {
    const heavilyArmored = makeUnit({ armor: { melee: 999, ranged: 0 } });
    const attacker = makeUnit();
    const r = calculateMatchup(attacker, heavilyArmored, COUNT);
    expect(r.attacker.weapon.hit).toBe(1);
    expect(Number.isFinite(r.ratio)).toBe(true);
    expect(r.ratio).toBeGreaterThan(0);
  });
});

describe("Anlaufen, Gelände, Micro, Splash, Upgrades", () => {
  const rangedUnit = (range) =>
    makeUnit({
      classes: ["ranged", "military"],
      category: "fernkampf",
      weapons: [makeWeapon({ type: "ranged", damage: 8, range })],
    });

  it("Reichweitenvorsprung erzeugt freien Schaden proportional zur Anlaufzeit", () => {
    const slowTarget = makeUnit({ movement: 1 });
    const fastTarget = makeUnit({ movement: 2 });
    const archer = rangedUnit(6);
    const vsSlow = calculateMatchup(archer, slowTarget, COUNT).attacker.opening;
    const vsFast = calculateMatchup(archer, fastTarget, COUNT).attacker.opening;
    expect(vsSlow.approachTime).toBeCloseTo(6, 6);
    expect(vsFast.approachTime).toBeCloseTo(3, 6);
    expect(vsSlow.freeDamage).toBeGreaterThan(vsFast.freeDamage);
  });

  it("A-Move verschenkt den Großteil des freien Schadens", () => {
    const target = makeUnit();
    const archer = rangedUnit(6);
    const strong = calculateMatchup(archer, target, {
      ...COUNT,
      micro: "stark",
    });
    const amove = calculateMatchup(archer, target, {
      ...COUNT,
      micro: "amove",
    });
    expect(strong.attacker.opening.freeDamage).toBeGreaterThan(
      amove.attacker.opening.freeDamage * 2,
    );
  });

  it("offenes Feld begünstigt Kavallerie gegenüber Engpass", () => {
    const cav = makeUnit({
      classes: ["cavalry", "melee", "military"],
      category: "kavallerie",
    });
    const target = makeUnit();
    expect(
      calculateMatchup(cav, target, { ...COUNT, terrain: "offen" }).ratio,
    ).toBeGreaterThan(
      calculateMatchup(cav, target, { ...COUNT, terrain: "engpass" }).ratio,
    );
  });

  it("Schmiede-Upgrades wirken real auf Angriff und Rüstung", () => {
    const up = calculateMatchup(byId("archer"), byId("archer"), {
      ...DEFAULT_SETTINGS,
      age: 2,
      upgrades: 2,
    });
    expect(up.attacker.weapon.upgradeAttack).toBe(2);
    expect(up.defender.weapon.armor).toBe(2);
    expect(up.ratio).toBeGreaterThan(1.4);
  });

  it("Ressourcen-Vergleich belohnt günstige Masse", () => {
    const cheap = makeUnit({ costs: { ...makeUnit().costs, total: 50 } });
    const pricey = makeUnit({ costs: { ...makeUnit().costs, total: 200 } });
    const resources = { ...DEFAULT_SETTINGS, mode: "resources", budget: 600 };
    const r = calculateMatchup(cheap, pricey, resources);
    expect(r.attacker.count).toBeCloseTo(12, 6);
    expect(r.defender.count).toBeCloseTo(3, 6);
    expect(r.ratio).toBeCloseTo(4, 6);
  });
});

describe("2v2 Armee-Komposition", () => {
  it("berechnet 2×2-Matrix, Fokus-Plan und ist antisymmetrisch", () => {
    /** @type {[any, any]} */
    const myComp = [byId("spearman"), byId("crossbowman")];
    /** @type {[any, any]} */
    const enemyComp = [byId("knight"), byId("archer")];
    const ab = calculateCompMatchup(myComp, enemyComp, 0.6, 0.4, {
      ...DEFAULT_SETTINGS,
      age: 3,
    });
    const ba = calculateCompMatchup(enemyComp, myComp, 0.4, 0.6, {
      ...DEFAULT_SETTINGS,
      age: 3,
    });
    expect(ab.comparable).toBe(true);
    expect(ab.matrix).toHaveLength(2);
    expect(ab.focusPlan).toHaveLength(2);
    expect(ab.edge).toBeCloseTo(-ba.edge, 6);
  });

  it("erkennt gemischte Land/Wasser-Kompositionen als nicht vergleichbar", () => {
    const r = calculateCompMatchup(
      [byId("spearman"), byId("galley")],
      [byId("knight"), byId("archer")],
    );
    expect(r.comparable).toBe(false);
  });

  it("findet passende Partner-Einheiten aus der gewählten Zivilisation", () => {
    const partners = getBestCompPartners(
      units,
      byId("gallowglass"),
      [byId("jylland-knight"), byId("sk-ne-crossbowmen")],
      0.5,
      0.5,
      { ...DEFAULT_SETTINGS, age: 3, civ: "sco" },
      5,
    );
    expect(partners.length).toBeGreaterThan(0);
    expect(partners.every((p) => p.unit.civs.includes("sco"))).toBe(true);
  });
});

describe("Settings-Guard & Counter-Kandidaten", () => {
  it("jedes Paar liefert endliche Werte und maximal drei Gründe", () => {
    const sample = units.filter((_, index) => index % 7 === 0);
    for (const a of sample) {
      for (const b of sample) {
        const r = calculateMatchup(a, b);
        expect(Number.isFinite(r.ratio), `${a.id} vs ${b.id}`).toBe(true);
        expect(r.reasons.length).toBeLessThanOrEqual(3);
        expect(r.reasons.length).toBeGreaterThan(0);
      }
    }
  });

  it("Civ-Filter funktioniert auch für neue DLC-Zivilisationen (vik, sco)", () => {
    for (const civ of ["vik", "sco", "en"]) {
      const list = getCounterCandidates(
        units,
        byId("knight"),
        { ...DEFAULT_SETTINGS, age: 3, civ },
        5,
      );
      expect(list.length, `Civ ${civ}`).toBeGreaterThan(0);
      expect(list.every((c) => c.unit.civs.includes(civ))).toBe(true);
    }
  });

  it("getThreats und getFavoredTargets liefern vergleichbare Ergebnisse", () => {
    const threats = getThreats(units, byId("gallowglass"), DEFAULT_SETTINGS, 4);
    const favored = getFavoredTargets(
      units,
      byId("gallowglass"),
      DEFAULT_SETTINGS,
      4,
    );
    expect(threats.length).toBeGreaterThan(0);
    expect(favored.length).toBeGreaterThan(0);
    expect(threats.every((t) => t.result.comparable)).toBe(true);
    expect(favored.every((t) => t.result.comparable)).toBe(true);
  });
});
