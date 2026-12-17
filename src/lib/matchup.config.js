// Tuning-Konstanten des Matchup-Lernmodells (v3).
//
// Das Modell ist ein erklärbares Lernwerkzeug, kein frame-genauer Kampf-
// simulator. Grundlage ist Lanchesters Quadratgesetz: Die Kampfkraft einer
// Gruppe wächst mit der Anzahl N und mit √(Schaden/s · Trefferpunkte) je
// Einheit. Das Ergebnis-Ratio (Angreifer / Verteidiger) ist damit linear in der
// Einheitenzahl und in der Wurzel aus DPS × LP. Darauf sitzen benannte,
// physikalisch begründete Spielmechaniken: Mehrfachsalven (burstCount),
// Belagerungs-Fernkampfresistenz (Season 9+), echte Schmiede-Upgrades (+1/+1),
// Kavallerie-Abfangen (Brace), freier Schaden beim Anlaufen, Gelände, Micro
// und Flächenschaden.

/** Grenzwerte auf log2(Ratio) — symmetrisch um 0. */
export const EDGE_THRESHOLDS = {
  hard: 0.78, // ≥ Ratio 1,72 : klarer Counter
  soft: 0.3, // ≥ Ratio 1,23 : leichter Vorteil
  // |edge| < soft: Skill-Matchup; darunter spiegelbildlich leichter / harter
  // Nachteil.
};

/** Anzeigebereich der Vorteilsskala (log2, wird in der UI geklemmt). */
export const EDGE_DISPLAY_LIMIT = 3;

/** Geländefaktoren je Terrain und Einheitentyp (multiplikativ auf Taktik). */
export const TERRAIN_MULTIPLIERS = {
  engpass: { belagerung: 1.12, ranged: 1.06, cavalry: 0.86 },
  offen: { cavalry: 1.08, ranged: 1.03 },
  wald: { ranged: 0.92, infantry: 1.05, cavalry: 0.96 },
};

/** Micro-Boni je Einheitentyp und Micro-Niveau (additiv auf den Faktor 1). */
export const MICRO_BONUSES = {
  ranged: { stark: 0.12, solide: 0.05 },
  cavalry: { stark: 0.08, solide: 0.04 },
  // Kiting: schnellere Fernkampfeinheit gegen langsameren Nicht-Fernkämpfer
  // kann den Abstand theoretisch unbegrenzt halten.
  kite: { stark: 0.18, solide: 0.08 },
};

/**
 * Wie viel des theoretisch freien Schadens beim Anlaufen tatsächlich
 * ankommt: A-Move verschenkt den Großteil, starkes Micro holt ihn voll ab.
 */
export const MICRO_RANGE_SCALE = { stark: 1.15, solide: 0.85, amove: 0.4 };

/** Flächenschaden-/Spezialfaktoren (nur im Ressourcen-Vergleich: Gruppen). */
export const SPLASH = {
  siegeVsSoft: 2.25, // Mangonel, Bienennest, Ribauldequin, Springald-Durchschlag
  kamikazeVsShip: 1.35, // Sprengschiffe treffen im Pulk mehrere Schiffe
  antiInfantryMelee: 1.45, // Cleave-Nahkämpfer (Landsknecht, Gallowglass …) gegen Infanterie
};

export const TUNING = {
  hpFloor: 20, // Mindest-LP, verhindert entartete Werte
  fallbackHp: 75, // LP-Ersatz, falls Datensatz keine liefert
  dpsFloor: 0.05, // Mindest-DPS im geometrischen Mittel
  speedFloor: 0.5, // langsamste anrechenbare Angriffszeit (s)
  scatterExponent: 0.75, // effektiver Trefferanteil bei Streusalven (Mangonel 3×, Bienennest 7×, Ribauldequin 12×)
  kamikazeCycle: 3.4, // effektiver Zyklus (s) einer Einmal-Explosion (Sprengschiff)
  emptyWeaponDps: 0.05, // Ersatz-DPS für waffenlose Einheiten
  countFloor: 0.35, // min. Einheitenzahl im Ressourcenvergleich (teure Units)
  costFallback: 180, // Ersatzkosten, falls costs.total = 0
  minRangeLead: 0.6, // Reichweitenvorsprung in Feldern, ab dem Anlaufen zählt
  approachSpeedFloor: 0.4, // langsamste anrechenbare Laufgeschwindigkeit
  approachWeight: 1, // 1 = freier Schaden zählt 1:1 relativ zu den Gegner-LP
  approachCap: 0.9, // Deckel: mehr als ~90 % der Gegner-LP vorab zählt nicht
  burstWeight: 0.6, // Sturmangriff/Wurf trifft nicht jede Einheit sauber
  // Klassenbonus wirkt über die reine DPS hinaus: Er definiert die
  // Produktionsantwort und skaliert mit Fokusfeuer auf das richtige Ziel.
  bonusWeight: 0.7, // Gewicht von Bonus / Grundschaden
  bonusCap: 0.75, // Deckel des Fokus-Faktors
  // Schmiede-Upgrades wirken primär direkt als +1 Angriff & +1/+1 Rüstung;
  // zusätzlich bildet ein kleiner Tech-Faktor (3 %/Stufe) Uni-/Belagerungs-
  // Techs ab, damit der Regler auch bei reinen Belagerungsduellen wirkt.
  upgradeStep: 0.03,
  ratioFloor: 0.01, // Divisions-Schutz beim Ratio
  confidenceBase: 52, // Basis-Konfidenz in %
  confidenceScale: 20, // Konfidenz-Zuwachs je |log2(ratio)|
  confidenceCap: 95, // maximale Konfidenz in %
};
