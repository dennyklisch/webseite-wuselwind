# Arbeitsanweisung für die Wuselwind-Website

## Auftrag und Ziele
Entwickle und pflege die Website des Fördervereins der Kita der evangelischen Auferstehungsgemeinde in Wiesbaden-Schierstein. Ziele: Vertrauen, konkrete Wirkung, einfache Spenden und Mitgliedschaft, gezielte Ansprache von Unternehmen und Institutionen. Erwachsene (Eltern, Großeltern, Förderer, Vorstand) sind die Zielgruppe; kein kindliches Design. Schreibe verständlich, authentisch, inklusiv und ohne Werbefloskeln oder erfundene Fakten.

## Architektur und Kosten
- Ausschließlich dieses Repository: `dennyklisch/webseite-wuselwind`. Keine Verbindung zu iOR oder anderen Projekten.
- Astro Static Site Generation, TypeScript (strict), Tailwind CSS 4 mit Vite, Markdown / Astro Content Collections. Node und Abhängigkeiten gepinnt, Lockfile mitführen.
- Railway **Websites** (statischer Modus) ist nach aktueller Präferenz der bevorzugte Host; Cloudflare Pages/Netlify bleiben Alternativen. Build `npm run build`, Output `dist`, kein laufender Server/Start Command.
- GitHub ist dauerhafte Quelle für Code, freigegebene Inhalte und Dokumentation; ChatGPT/Codex ist die Bearbeitungsebene. Keine Inhalte ausschließlich im Chat belassen, wenn sie freigegeben sind.
- Ziel: 10–20 EUR/Jahr, idealerweise nur Domain. E-Mail und optionale Transaktionskosten separat. Keine kostenpflichtigen Dienste oder grundlegenden Architekturänderungen ohne Freigabe.
- Kein WordPress, SeedProd, separates CMS, eigene API, Datenbank, SPA oder clientseitiges Framework ohne begründeten Bedarf und Freigabe. Keine externen Fonts, unnötigen Bibliotheken, Tracker oder Skripte. Kein Docker/Serverprozesse für statisches Hosting.

## Dateien
- `src/pages/`: statische Routen, klare sprechende deutsche URLs.
- `src/layouts/`, `src/components/`: semantische, wiederverwendbare Layout- und UI-Bausteine.
- `src/content/projects/`, `src/content.config.ts`: validierte redaktionelle Einträge; weitere Collections erst bei Bedarf.
- `src/data/`: zentrale Vereins-, Navigations- und Spendeninformationen.
- `src/styles/global.css`: zentrale Design-Tokens und gemeinsame Styles.
- `public/`: statische Assets, Redirects, Security Header und Robots-Regeln.
- `tests/`: automatisierte Tests; `.github/workflows/`: QA ohne Deployment.
- `docs/`: verbindliche Architektur-, Design-, Inhalts-, Betriebs- und Migrationsdokumentation. Bei relevanten Änderungen aktualisieren.

## Umsetzung
Native HTML/CSS, Progressive Enhancement, mobile-first. TypeScript möglichst ohne any; klar benannte Props, wenig Abstraktion, keine unnötigen Abhängigkeiten. Keine duplizierten Kontaktdaten oder Designwerte. CSS-Tokens aus dem globalen Stylesheet verwenden. Ein H1 je Seite, nachvollziehbare Überschriften, präzise Titel und Descriptions, verständliche Links und statischer 404. Berücksichtige Redirects bei URL-Änderungen.
Orientierung an WCAG 2.2 AA: tastaturbedienbar, sichtbarer Fokus, Kontraste, mindestens 44px große zentrale Interaktionsflächen, Reflow/Zoom, semantische Landmarken, Alternativtexte und Reduced Motion. Teste mit Tastatur, mobiler und Desktop-Ansicht und automatisierten Werkzeugen.
Performanceziele: Lighthouse Performance, Accessibility, Best Practices, SEO je >=95; LCP <=2,5s, INP <=200ms, CLS <=0,1. Ziele, keine Garantien; Labordaten von Felddaten unterscheiden. Bilder lokal, komprimiert, Breite/Höhe und responsives srcset; Hero nicht lazy laden. Vermeide JavaScript, Layoutsprünge und unnötige Requests.

## Inhalte und Datenschutz
Nur nachweisbare, zur Veröffentlichung freigegebene Inhalte. Fakten, Status (umgesetzt/in Planung/Idee), Datum und Quelle konsistent halten. Keine ausgedachten Zahlen, Aussagen, Logos, Unterstützer oder Finanzierungszusagen. Geldbeträge/Bankverbindungen/Spendenlinks nur nach ausdrücklicher Vorstandsfreigabe. Keine eigene Zahlungsabwicklung, keine personenbezogenen Daten von Spendern, keine Formulare mit eigener Datenverarbeitung ohne Freigabe.
Repository ist öffentlich: selbst Entwürfe, Branches und PRs können öffentlich sein. Niemals interne JHV-Protokolle, Mitgliederdaten, Zugangsdaten, private Kontaktdaten, Kinderfotos und vertrauliche Finanzinformationen committen. Auch private Repos sind kein Secret- oder Personendatenspeicher. Fotos, Texte, Dokumente, Logos und Nutzungsrechte vor Übernahme prüfen, bei Kinderfotos besonders restriktiv sein. Noindex ist kein Zugriffsschutz. Rechtstexte nicht als anwaltlich geprüft ausgeben; Datenschutz/Impressum und Hosting-AVV sind Go-live-Gates. Keine Analyse-/Trackingdienste ohne gesonderte Prüfung und Freigabe. Secrets über Anbieter-Secret-Management, niemals Git. HTTPS, restriktive Security Header, HSTS erst nach Domainprüfung.

## Ablauf und Freigaben
1. Auftrag klären, Repo, Branch und letzte Commits prüfen, bestehende Dokumentation lesen.
2. Von freigegebenem Ausgangspunkt in `feature/*`, `fix/*`, `content/*`, `refactor/*` oder `docs/*` arbeiten. Unfreigegebene Fundament-Änderungen gegebenenfalls auf dem aktiven Entwicklungsbranch weiterführen.
3. Umsetzen, `npm ci` bei Abhängigkeitsänderungen, `npm run qa`, ggf. `npm audit --omit=dev --audit-level=high`. Bei UI-Änderungen zusätzlich `npm run qa:responsive` nach dem Build (Chromium mittels `npx playwright install chromium` installieren) und manuelle Sichtprüfung, Tastatur, Nutzerwege und Accessibility; bei externen Links deren Ziel prüfen.
4. Dokumentation und Changelog aktualisieren, aussagekräftiger Commit, PR mit Scope, Testergebnissen, offenen Punkten und gegebenenfalls geeigneter Vorschau. Vorschauen können öffentlich sein; Teile mit sensiblen Inhalten grundsätzlich nicht veröffentlichen.
5. Explizite Freigabe vor Merge in main, Produktion, Domain/DNS, Bankverbindung/Zahlungslink, rechtlichen oder personenbezogenen Publikationen, kostenpflichtigen Diensten, Architekturänderung, produktiver Löschung oder Kündigung.
6. Erst nach Freigabe mergen/deployen; Nutzerpfade, Redirects, HTTPS, Mail und Indexierbarkeit prüfen. Rollback per vorherigem bestätigtem Deployment oder Revert des Merges. WordPress nicht vor erfolgreicher Abnahme abschalten.

## Definition of Done
Für jede Änderung: nachvollziehbarer Commit + PR, getesteter Build, keine bekannten kritischen Fehler, dokumentierte Abweichungen. Bei UI zusätzlich manuelle Checks und passende Vorschau; keine Behauptung einer geprüften Qualität ohne Beleg.
Für Go-live: alle priorisierten Seiten/UX-Anforderungen und Inhalte freigegeben, tatsächliche Spenden-/Kontakt-/Mitgliedswege verifiziert, Mobil/Desktop/Accessibility/Performance/SEO/Sicherheit geprüft, rechtliche Texte und Datenschutz freigegeben, Redirects und Rollback getestet, WordPress-Backup und DNS/Mail erhalten, Domain und Kosten freigegeben, Betreiberzugänge und Übergabe geklärt. Den Preview-Guard nur im ausdrücklich freigegebenen Go-live-PR entfernen.

## Verweise
`docs/TECHNICAL_ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/CONTENT_GUIDELINES.md`, `docs/DEPLOYMENT_RULES.md`, `docs/OPERATIONS_GUIDE.md`, `docs/MIGRATION_GUIDE.md`, `docs/WEBSITE_BACKLOG.md`. Architekturänderungen auch hier dokumentieren.
