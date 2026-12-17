// Zentrale JSDoc-Typdefinitionen für WAR ROOM. Reine Typ-Datei ohne Laufzeit-
// Export; wird per `import("../types.js").TypName` in JSDoc-Kommentaren genutzt
// und von `tsc --checkJs` ausgewertet.

/**
 * @typedef {Object} Modifier
 * @property {number} value          Bonusschaden.
 * @property {string} [property]     Betroffene Eigenschaft (z. B. "meleeAttack").
 * @property {string[][]} groups     Ziel-Klassengruppen (UND je Untergruppe).
 */

/**
 * @typedef {Object} Weapon
 * @property {string} name
 * @property {"melee"|"ranged"|"siege"|string} type
 * @property {number} damage
 * @property {number} speed          Sekunden je Angriff.
 * @property {number} range          Maximale Reichweite in Feldern.
 * @property {boolean} [burst]       Sturmangriff/Charge oder periodischer Wurf:
 *                                   einmaliger Treffer, keine Dauer-DPS.
 * @property {number} [burstCount]   Projektile je Salve (z. B. Zhuge Nu 3×,
 *                                   Galeere 5×, Mangonel 3×).
 * @property {Modifier[]} modifiers
 */

/**
 * Werte einer Einheit in einem bestimmten Zeitalter (aus aoe4world-Varianten).
 * @typedef {Object} UnitStats
 * @property {number} [age]
 * @property {number} hp
 * @property {Armor} armor
 * @property {Armor} [resistance]   Prozentuale Schadensreduktion (z. B. 85 % Fernkampf-Resistenz bei Belagerung).
 * @property {number} movement
 * @property {Costs} costs
 * @property {Weapon[]} weapons
 */

/**
 * @typedef {Object} Armor
 * @property {number} melee
 * @property {number} ranged
 */

/**
 * @typedef {Object} Costs
 * @property {number} food
 * @property {number} wood
 * @property {number} gold
 * @property {number} stone
 * @property {number} oliveoil
 * @property {number} [silver]
 * @property {number} total
 * @property {number} popcap
 * @property {number} time
 */

/**
 * Daten-getriebene Kampf-Flags. Werden zur Build-Zeit in
 * `scripts/generate-units.mjs` gesetzt, damit die Laufzeitlogik keine
 * ID-Regexe mehr braucht.
 * @typedef {Object} UnitFlags
 * @property {boolean} splash            Flächenschaden (Belagerung u. Ä.).
 * @property {boolean} [scatter]         Streuende Flächensalve (Mangonel, Bienennest …).
 * @property {boolean} [kamikaze]        Einmal-Explosion (Sprengschiff).
 * @property {boolean} antiInfantryMelee Nahkampf-Spezialist gegen Infanterie.
 * @property {boolean} [brace]           Kann Kavallerie-Sturmangriffe abfangen.
 * @property {number} [hpPercentDamage]  Anteil gegnerischer Max-LP als Zusatzschaden.
 * @property {boolean} formation         Zusammengesetzte Formations-Einheit.
 */

/**
 * @typedef {Object} UnitTraits
 * @property {string[]} de
 * @property {string[]} en
 */

/**
 * @typedef {"infanterie"|"kavallerie"|"fernkampf"|"belagerung"|"marine"|"support"|"sonstige"} UnitCategory
 */

/**
 * @typedef {Object} Unit
 * @property {string} id
 * @property {string} name
 * @property {boolean} unique
 * @property {string[]} civs
 * @property {number} minAge
 * @property {string} [icon]
 * @property {string} description
 * @property {UnitTraits} [traits]
 * @property {string[]} displayClasses
 * @property {string[]} classes
 * @property {string} category  Siehe {@link UnitCategory} für erlaubte Werte.
 * @property {number} hp
 * @property {Armor} armor
 * @property {Armor} [resistance]
 * @property {number} movement
 * @property {Costs} costs
 * @property {Weapon[]} weapons
 * @property {Record<string, UnitStats>} [ages]  Werte je verfügbarem Zeitalter.
 * @property {UnitFlags} flags
 */

/**
 * @typedef {Object} Civilization
 * @property {string} code
 * @property {string} id
 * @property {string} name
 * @property {string} slug
 * @property {string} expansion
 * @property {string} [classes]
 * @property {string} [classesDe]
 * @property {string[]} [bonuses]
 * @property {string[]} [bonusesDe]
 */

/**
 * Dokumentierte erlaubte Werte (die Felder in MatchupSettings sind als `string`
 * typisiert, weil sie aus untypisiertem React-State stammen).
 * @typedef {"resources"|"count"} MatchupMode
 * @typedef {"offen"|"engpass"|"wald"} Terrain
 * @typedef {"amove"|"solide"|"stark"} MicroLevel
 */

/**
 * @typedef {Object} MatchupSettings
 * @property {string} mode      Siehe {@link MatchupMode}.
 * @property {number} budget
 * @property {string} terrain   Siehe {@link Terrain}.
 * @property {string} micro     Siehe {@link MicroLevel}.
 * @property {number} upgrades
 * @property {number} age
 * @property {string} [civ]     Civ-Code für Counter-Vorschläge oder "all".
 */

/**
 * @typedef {Object} Verdict
 * @property {string} key
 * @property {string} label
 * @property {string} short
 * @property {string} tone  "positive" | "neutral" | "negative"
 */

/**
 * @typedef {Weapon & {bonus:number, armor:number, resistance:number, hitPerShot:number, shots:number, hit:number, dps:number, burstHit:number, upgradeAttack:number, hpPercentBonus:number}} WeaponProfile
 */

/**
 * @typedef {Object} OpeningDamage
 * @property {number} rangeLead
 * @property {number} approachTime
 * @property {number} freeDamage
 * @property {number} burst
 * @property {number} share
 * @property {boolean} [braced]
 */

/**
 * @typedef {Object} TacticalFactors
 * @property {number} focus
 * @property {number} approach
 * @property {number} terrain
 * @property {number} micro
 * @property {number} kite
 * @property {number} splash
 * @property {number} upgrade
 */

/**
 * @typedef {Object} SideStrength
 * @property {UnitStats} stats
 * @property {WeaponProfile} weapon
 * @property {number} cost
 * @property {number} count
 * @property {number} hp
 * @property {number} individual   √(DPS · LP) je Einheit
 * @property {OpeningDamage} opening
 * @property {TacticalFactors} factors
 * @property {number} tactical
 * @property {number} value
 */

/**
 * @typedef {Object} Reason
 * @property {string} title
 * @property {string} text
 * @property {boolean} good
 */

/**
 * @typedef {Object} MatchupResult
 * @property {boolean} comparable
 * @property {Verdict} verdict
 * @property {number} ratio
 * @property {number} edge         log2(ratio)
 * @property {number} [edgeClamped]
 * @property {number} confidence
 * @property {SideStrength} [attacker]
 * @property {SideStrength} [defender]
 * @property {Reason[]} reasons
 */

/**
 * @typedef {Object} CounterCandidate
 * @property {Unit} unit
 * @property {MatchupResult} result
 */

/**
 * @typedef {Object} CompCell
 * @property {Unit} mine
 * @property {Unit} enemy
 * @property {MatchupResult} result
 */

/**
 * @typedef {Object} CompResult
 * @property {boolean} comparable
 * @property {Verdict} verdict
 * @property {number} ratio
 * @property {number} edge
 * @property {number} edgeClamped
 * @property {number} confidence
 * @property {CompCell[][]} matrix
 * @property {{ mine: Unit, enemy: Unit, ratio: number }[]} focusPlan
 * @property {{ mine: Unit, enemy: Unit, ratio: number } | null} weakLink
 */

export {};
