# Wuselwind – Website 2.0

Astro-Website für den Förderverein in Wiesbaden-Schierstein. Dies ist ein **Entwicklungsstand**, keine freigegebene Website.

## Zielbetrieb

ChatGPT/Codex bearbeitet Code und redaktionelle Inhalte → GitHub versioniert alles → Railway Websites baut und hostet die statische Website → bestehende Vereinsdomain. Kein WordPress, eigenes Backend, CMS oder Datenbank.

## Lokal starten
- Node 24.24.0 (siehe `.node-version`), npm 11.
- `npm ci`
- `npm run dev` für die lokale Vorschau.
- `npm run qa` für Typprüfung, statischen Build und Strukturtests.
- Für UI-Änderungen einmal `npx playwright install chromium` ausführen; nach `npm run qa` mit `npm run qa:responsive` alle 15 Seiten auf 15 Viewportbreiten (320–1440 px), Überlauf, Bildzuschnitte, JavaScript-Fehler und zentrale Interaktionen prüfen. Screenshots und Messwerte liegen lokal unter `test-results/responsive/` (nicht versioniert).
- `npm run preview` für den gebauten Stand in `dist/`.

## Orientierung

- [AGENTS.md](AGENTS.md): verbindlicher Arbeitsablauf für ChatGPT/Codex.
- [Architektur](docs/TECHNICAL_ARCHITECTURE.md), [Design](docs/DESIGN_SYSTEM.md), [Strategie](docs/WEBSITE_STRATEGY.md), [UX-Audit](docs/UX_AUDIT.md).
- [Inhaltspflege](docs/CONTENT_GUIDELINES.md), [Backlog](docs/WEBSITE_BACKLOG.md).
- [Deployment](docs/DEPLOYMENT_RULES.md), [Betrieb](docs/OPERATIONS_GUIDE.md), [Migration](docs/MIGRATION_GUIDE.md).

Der aktualisierte ChatGPT-Designentwurf ist in Astro portiert. Die freigegebenen Vereinsinformationen, Projektberichte, Umfrageergebnisse, Bilder und die bestätigte Bankverbindung sind enthalten. Rechtstexte, Mitgliedsantrag-Migration, offene Sicherheitsbefunde und finale Abnahme bleiben Go-live-Gates.

Aktuelle Railway-Vorschau: https://wuselwind-webseite-production.up.railway.app/ — der verbundene Entwicklungsbranch ist `feature/technical-foundation`; die alte Vereinsdomain bleibt unverändert.
