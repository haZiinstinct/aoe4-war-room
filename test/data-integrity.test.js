import { describe, expect, it } from "vitest";
import { civName } from "../src/data/localization.js";
import {
  civilizations,
  dataPatch,
  units,
} from "../src/data/units.generated.js";

const CATEGORIES = new Set([
  "infanterie",
  "kavallerie",
  "fernkampf",
  "belagerung",
  "marine",
  "support",
  "sonstige",
]);

describe("Datensatz-Integrität (Patch 17.1 / Raiders of the North)", () => {
  it("erwartete Kardinalität inkl. Wikinger & Schotten", () => {
    expect(units.length).toBe(212);
    expect(civilizations.length).toBe(25);
    expect(dataPatch).toMatch(/^17\./);
    expect(civilizations.some((c) => c.code === "vik")).toBe(true);
    expect(civilizations.some((c) => c.code === "sco")).toBe(true);
  });

  it("jede Zivilisation besitzt einen gepflegten deutschen Namen und Metadaten", () => {
    for (const civ of civilizations) {
      const de = civName(civ.code, "de");
      expect(de, `fehlender DE-Name für ${civ.code}`).not.toBe(
        civ.code.toUpperCase(),
      );
      expect(civ.expansion).toBeTruthy();
      expect(Array.isArray(civ.bonuses)).toBe(true);
    }
  });

  it("jede Einheit hat konsistente v3-Flags und Traits", () => {
    for (const unit of units) {
      expect(unit.flags, `flags fehlen bei ${unit.id}`).toBeTruthy();
      expect(typeof unit.flags.splash).toBe("boolean");
      expect(typeof unit.flags.scatter).toBe("boolean");
      expect(typeof unit.flags.kamikaze).toBe("boolean");
      expect(typeof unit.flags.antiInfantryMelee).toBe("boolean");
      expect(typeof unit.flags.brace).toBe("boolean");
      expect(typeof unit.flags.hpPercentDamage).toBe("number");
      expect(typeof unit.flags.formation).toBe("boolean");
      expect(Array.isArray(unit.traits?.de)).toBe(true);
      expect(Array.isArray(unit.traits?.en)).toBe(true);
    }
  });

  it("jede Einheit hat eine bekannte Kategorie", () => {
    for (const unit of units) {
      expect(
        CATEGORIES.has(unit.category),
        `${unit.id}: ${unit.category}`,
      ).toBe(true);
    }
  });

  it("waffenlose Einheiten sind nur Support, Formation oder Belagerung", () => {
    for (const unit of units) {
      const armed = unit.weapons.length > 0;
      const excused =
        unit.category === "support" ||
        unit.category === "belagerung" ||
        unit.flags.formation;
      expect(armed || excused, `${unit.id} (${unit.category}) waffenlos`).toBe(
        true,
      );
    }
  });

  it("jede Einheit hat Zeitalter-Varianten mit konsistenter Form", () => {
    for (const unit of units) {
      const ages = Object.keys(unit.ages ?? {}).map(Number);
      expect(ages.length, `${unit.id} ohne Zeitalter-Variante`).toBeGreaterThan(
        0,
      );
      for (const age of ages) {
        const variant = unit.ages[age];
        expect(age).toBeGreaterThanOrEqual(1);
        expect(age).toBeLessThanOrEqual(4);
        expect(Number.isFinite(variant.hp)).toBe(true);
        expect(typeof variant.armor.melee).toBe("number");
        expect(typeof variant.armor.ranged).toBe("number");
        expect(Array.isArray(variant.weapons)).toBe(true);
        for (const weapon of variant.weapons) {
          expect(typeof weapon.burst).toBe("boolean");
          expect(weapon.damage).toBeGreaterThan(0);
          expect(weapon.speed).toBeGreaterThan(0);
        }
      }
    }
  });

  it("Rammböcke, Platzhalter und Tech-Upgrade-Waffen sind sauber bereinigt", () => {
    expect(units.find((u) => u.id === "battering-ram").weapons).toHaveLength(0);
    // Keine Tech-Upgrades in Basiswaffen
    const hirdman = units.find((u) => u.id === "hirdman");
    expect(hirdman.weapons.some((w) => /ulfberht/i.test(w.name))).toBe(false);
    const warCog = units.find((u) => u.id === "war-cog");
    expect(warCog.weapons.some((w) => /cannon/i.test(w.name))).toBe(false);
    const drakkar = units.find((u) => u.id === "drakkar");
    expect(drakkar.weapons.some((w) => /snaeris|nets/i.test(w.name))).toBe(
      false,
    );
    // Periodische Wurffähigkeiten zählen als Burst, nicht als Dauer-DPS
    const donso = units.find((u) => u.id === "donso");
    expect(donso.weapons.find((w) => /javelin/i.test(w.name))?.burst).toBe(
      true,
    );
    const earlsGuard = units.find((u) => u.id === "earls-guard");
    expect(earlsGuard.minAge).toBe(3);
    expect(earlsGuard.weapons.find((w) => /dagger/i.test(w.name))?.burst).toBe(
      true,
    );
    // Skåne Crossbowmen korrekt in Zeitalter III (kein bogus Age-I-Eintrag)
    expect(units.find((u) => u.id === "sk-ne-crossbowmen").minAge).toBe(3);
    for (const unit of units) {
      for (const weapon of unit.weapons) {
        expect(weapon.name).not.toMatch(/translation not found/);
      }
    }
  });

  it("Mehrfachsalven (burstCount) und Belagerungs-Resistenz sind extrahiert", () => {
    expect(units.find((u) => u.id === "zhuge-nu").weapons[0].burstCount).toBe(
      3,
    );
    expect(units.find((u) => u.id === "galley").weapons[0].burstCount).toBe(5);
    expect(units.find((u) => u.id === "longship").weapons[0].burstCount).toBe(
      5,
    );
    expect(units.find((u) => u.id === "mangonel").weapons[0].burstCount).toBe(
      3,
    );
    expect(units.find((u) => u.id === "mangonel").resistance?.ranged).toBe(85);
    expect(units.find((u) => u.id === "nest-of-bees").resistance?.ranged).toBe(
      85,
    );
    expect(units.find((u) => u.id === "springald").resistance?.ranged).toBe(55);
    expect(
      units.find((u) => u.id === "gallowglass").flags.antiInfantryMelee,
    ).toBe(true);
    expect(units.find((u) => u.id === "gallowglass").flags.brace).toBe(true);
    expect(
      units.find((u) => u.id === "kanabo-samurai").flags.hpPercentDamage,
    ).toBeCloseTo(0.06, 4);
  });

  it("Kernwerte sind endliche, nicht-negative Zahlen", () => {
    for (const unit of units) {
      expect(Number.isFinite(unit.hp)).toBe(true);
      expect(unit.hp).toBeGreaterThanOrEqual(0);
      expect(Number.isFinite(unit.costs.total)).toBe(true);
      expect(unit.armor.melee).toBeGreaterThanOrEqual(0);
      expect(unit.armor.ranged).toBeGreaterThanOrEqual(0);
    }
  });
});
