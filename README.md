<div align="center">

<img src="docs/banner.svg" alt="WAR ROOM — Age of Empires IV Counter Lab" width="100%" />

<h1>WAR ROOM</h1>

<p><b>An interactive counter lab &amp; army-comp tool for Age of Empires IV.</b><br />
Learn which unit — and which 2-unit composition — beats which, with an explainable v3 matchup model, civ-locked decision drills, and practical combat rules.</p>

<p>
  <a href="https://aoe4.hazii.org"><img alt="Live demo" src="https://img.shields.io/badge/%E2%96%B6%20live%20demo-aoe4.hazii.org-e0b665?style=for-the-badge&labelColor=0b0e0d" /></a>
</p>

<p>
  <img alt="Version" src="https://img.shields.io/badge/version-3.0.0-c89d4f" />
  <img alt="Patch 17.1.12388" src="https://img.shields.io/badge/AoE%20IV-Patch%2017.1.12388%20(Raiders%20of%20the%20North)-8d3a2c" />
  <img alt="License MIT" src="https://img.shields.io/badge/license-MIT-blue" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" />
  <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" />
  <img alt="Languages DE / EN" src="https://img.shields.io/badge/languages-DE%20%2F%20EN-78a16e" />
  <img alt="Standalone single file" src="https://img.shields.io/badge/standalone-single%20file-6d5229" />
</p>

<sub><a href="#-four-ways-to-get-better">Modes</a> · <a href="#-how-the-model-works">How it works</a> · <a href="#-use-it">Use it</a> · <a href="#-tech--development">Tech</a> · <a href="#-data--sources">Data</a></sub>

</div>

---

WAR ROOM turns raw Age of Empires IV game data into something you can actually
**learn from**. Instead of a static counter chart, it explains _why_ a matchup
tips the way it does — multi-shot volleys, siege ranged resistance, Blacksmith
upgrades, cavalry bracing, cost efficiency, terrain and micro — and lets you
change the fight or test a **2v2 army composition** and watch the answer update
in real time.

It runs as a **single HTML file**: open it, host it anywhere, or use the live
demo. No install, no account, no tracking.

## ✨ Highlights

- 🪓 **Raiders of the North ready (Patch 17.1.12388)** — **212 units** across **25 civilizations** (including **Vikings** & **Scots**), **44,944** directed matchups, **379 age-specific stat variants**
- 🧩 **2v2 Army Comp Lab** — compare 2-unit armies with adjustable budget splits (`70/30 · 50/50 · 30/70`), clickable 2×2 cross-matchup matrix, focus-fire plan, weak-link alerts and a civ-filtered **Best Partner** finder
- 🧠 **Explainable Model v3** — multi-shot volleys (`Zhuge Nu 3×`, `Galley/Longship 5×`, `Mangonel 3×`, `Nest of Bees 7×`), Season 9+ siege ranged resistance (`35%–95%`), real Blacksmith `+1/+1` upgrade math, cavalry charge bracing (`Spearmen`, `Pikemen`, `Bondi`, `Gallowglass`) and HP-% bonus damage (`Kanabo Samurai`)
- 🧮 **Show the maths** — one click opens the complete, checkable calculation for both sides (volley damage, armor & resistance, DPS, HP, units per budget, opening damage, tactical factors)
- 🎚️ **Change the fight & share it** — equal resources (`480 / 720 / 1440 / 2400`) vs. 1-on-1, age (`II–IV`), real Blacksmith lead (`−2` to `+2`), terrain, micro, quick DLC presets and **copyable matchup links**
- 🏰 **Civ briefings & expansion filters** — filter by DLC expansion, read bilingual civ bonuses & official unit strengths/weaknesses, inspect full `Age I–IV` progression tables and lock drills to your own civ's roster
- 🌍 **German & English** — full UI toggle, your choice is remembered
- 🎯 **Real data** — pulled directly from [aoe4world/data](https://github.com/aoe4world/data), zero made-up numbers
- 📦 **Standalone** — one self-contained file with embedded fonts, works offline (unit artwork loads online), deploy on any static host
- ♿ **Accessible & responsive** — keyboard-friendly (drills: `1–4` / `Enter`, search: `⌘/Ctrl K`), WAI-ARIA tabpanels & dialogs, focus-managed, mobile-verified

## 🎮 Four ways to get better

|                      |                                                                                                                                                                                                                                                                               |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ⚔️ **Counter Lab**   | Run **1v1 Matchups** or **2v2 Army Comps**. Get a clear verdict, log₂ advantage scale, confidence %, reasoning, checkable maths, quick DLC presets, shareable links and civ-filtered counter or partner suggestions.                                                          |
| 🔎 **Unit Explorer** | Browse, sort and filter all 212 units by expansion, civ, role, age or uniqueness. Inspect civ briefings, official pros/cons, combat flags, `Age I–IV` scaling tables and _strong against / weak against_ matchups.                                                            |
| ⏱️ **Drills**        | The enemy is massing a threat — pick the best affordable answer under a 12s timer or in **Zen mode**. Filter by age (`Mix / II / III / IV`), train with **your own civ's roster**, track best streak & accuracy, and jump straight into the Counter Lab to analyze any drill. |
| 🧭 **Fight IQ**      | Six practical combat rules updated for the modern siege meta (scout production, compare resources, control the contact, play the space, target by value, switch before you must) plus a 10-second pre-fight checklist.                                                        |

## 🖼️ Screenshots

<div align="center">
  <img src="outputs/audit-desktop.png" alt="Counter Lab on desktop — Gallowglass vs Jylland Knight" width="90%" />
  <br /><br />
  <img src="outputs/audit-mobile.png" alt="Counter Lab on mobile" width="34%" />
</div>

> The app itself is bilingual — switch between 🇩🇪 Deutsch and 🇬🇧 English with the
> toggle in the top-right corner.

## 🧠 How the model works

The matchup score is a **learning model, not a frame-perfect combat simulator.**
It is built on Lanchester's square law in root form:

```
combat power = √(damage/s × hit points) × units × tactical factors
```

For each side, in the selected age, Model v3 computes:

- **damage per volley** = `max(1, (base + Blacksmith + class bonus + HP% bonus − armour) × (1 − resistance)) × shots`, where **armour applies to every projectile in a volley** (e.g. Zhuge Nu 3× bolts) and **siege damage ignores both armour and ranged resistance**,
- **DPS** from the best sustained weapon (charges, lances and periodic ranged throws like Donso javelins or Earl's Guard daggers count as a one-off **opening hit**, not sustained DPS; **bracing units** cancel cavalry charges),
- **units per budget** (`480–2400` equal resources) or a straight **1-on-1**,
- **free damage on approach**: range lead ÷ opponent's speed × DPS, scaled by micro level,
- factors for **class bonus (focus fire), terrain, micro, kiting, area splash / cleave and tech scaling**,
- and in **2v2 Army Comp mode**, an antisymmetric combination of the budget-weighted 2×2 cross-matchup matrix and optimal focus-fire target assignment.

The two combat-power values form a ratio, rated on a log₂ scale (`±0.3` = slight
edge, `±0.78` = clear counter), paired with a **model-confidence** value and shown
on an advantage scale. The _"Show the maths"_ panel lays out every number.

**Deliberate limits** — civilization bonuses, activated abilities, landmark
effects, formation depth, real pathfinding and patch special cases can flip a
result. That's exactly why close matchups are marked as _skill matchups_ rather
than pretending to be certain. All tuning constants are named and documented in
[`src/lib/matchup.config.js`](src/lib/matchup.config.js).

## 🚀 Use it

- **▶ Live demo:** **<https://aoe4.hazii.org>**
- **📥 Download:** grab `war-room.html` from the [latest release](https://github.com/haZiinstinct/aoe4-war-room/releases/latest) and open it by double-clicking.
- **🌐 Self-host:** it's a single static file — drop it on any webspace, Netlify Drop, GitHub Pages, etc. See [`deploy/`](deploy) for a ready-made CSP and step-by-step notes.

## 🛠️ Tech & development

React 19 + Vite 8, bundled into one file via `vite-plugin-singlefile`. Quality is
guarded by ESLint, Prettier, JSDoc type-checking, a Vitest suite (**79 tests**)
and `npm audit` (0 vulnerabilities).

```bash
npm install
npm run dev        # local dev server on http://127.0.0.1:5173
npm run build      # production build → outputs/index.html (standalone)
npm run audit      # lint · typecheck · test · build · standalone check
```

Updating the game data after an AoE IV patch or DLC:

```bash
git clone --depth 1 https://github.com/aoe4world/data.git work/aoe4world-data
npm run generate:data
node scripts/make-og.mjs
```

The generator extracts all units, per-age stat variants, multi-shot burst counts,
ranged resistances, combat flags, bilingual game-data traits and civilization
briefings into `src/data/units.generated.js`. It automatically filters tech-upgrade
weapons, clamps bogus landmark ages, and **warns** when listed tokens disappear or
new upstream classes appear.

Optional cookieless analytics (GoatCounter) are only embedded when you build
with `VITE_GOATCOUNTER_CODE=<your-code>`; without it the file loads no external
script at all.

## 📊 Data & sources

- [Official civilization directory](https://www.ageofempires.com/civilizations/)
- [Official introduction to the counter principle](https://www.ageofempires.com/news/age-of-empires-iv-tips-to-help-you-get-started/)
- [aoe4world/data](https://github.com/aoe4world/data) — unit values extracted from the game files
- [aoe4world Explorer](https://aoe4world.com/explorer)

The exact upstream commit, patch version and snapshot date are recorded in the
header of `src/data/units.generated.js` and shown in the methodology dialog.

## ⚖️ Disclaimer

Age of Empires IV and related marks are property of their respective owners. This
is an **independent, non-commercial fan learning project** and is **not affiliated
with Microsoft or Relic Entertainment**. Unit values are derived from the
community dataset [aoe4world/data](https://github.com/aoe4world/data); unit
artwork and fonts load from their original sources and are not redistributed here.

## 📄 License

The project's own source code is released under the [MIT License](LICENSE). The
disclaimer above covers third-party names, marks and data.

<div align="center"><sub>Built by <a href="https://hazii.org">haZii</a> · <code>// webdesign: haZii.org</code></sub></div>
