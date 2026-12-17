# WAR ROOM — Kurz-Audit v3.0.0

Stand: 17. Dezember 2026

- **212 militärische Einträge**, **379 Zeitalter-Varianten**, **25 Zivilisationen**
  (inkl. ***Raiders of the North***: Wikinger & Schotten, Patch **17.1.12388**)
  und **44.944 gerichtete Paarungen** je Zeitalter II–IV
- **Modell v3** (Lanchester-Wurzelform): Mehrfachsalven (`burstCount`),
  Belagerungs-Fernkampfresistenz (35 %–95 %), echte Schmiede-Upgrades (+1/+1),
  Kavallerie-Brace, HP-%-Schaden, bereinigte Basiswaffen & **2v2 Armee-Mix**
- **79 automatisierte Tests** (Kern-/DLC-/Belagerungs-/Marine-Counter,
  Antisymmetrie, 2v2-Kompositionen, Datensatz-Integrität, i18n-Parität)
- **`npm audit`**: 0 Schwachstellen (Vite, cross-spawn, zod, semver gepatcht)
- **Standalone-Build** (`outputs/index.html`, 1.050 KB / ~367 KB gzip): keine
  lokalen Abhängigkeiten, ohne Build-Variable kein externes Script
- **Chromium-Audit**: Desktop `1440 × 900` und Mobile `390 × 844` auf `#lab`
  (1v1 & 2v2), `#units` und `#drills` mit **0 Konsolenfehlern** und **0 px
  horizontalem Overflow** verifiziert

Bewusste Grenze: Der Matchup-Score ist ein erklärbares Lernmodell, kein
frame-genauer Kampfsimulator. Einheitenbilder werden online geladen, Fonts sind
eingebettet.
