# Technische Architektur

## Entscheidung (30.12.2026)
ChatGPT/Codex → GitHub → Astro-Build → Railway Websites → Vereinsdomain.
Das Repo enthält Code, Markdown und genehmigte Assets. ChatGPT ist kein notwendiger Laufzeitdienst. Besuchende erhalten nur statisches HTML und CSS. Kein Backend, CMS, Datenbank oder eigener Zahlungsdienst.

Astro 7.5.5, Tailwind 4.3.5 über Vite, TypeScript 6.0.3 und Node 24.24.0 sind kompatibel und im lokalen Build validiert. Exakte Paketversionen und Lockfile sichern reproduzierbare Builds. Bei Upgrades Peer Dependencies prüfen. Siehe [Astro/Tailwind](https://docs.astro.build/en/guides/styling/#tailwind), [Astro Collections](https://docs.astro.build/en/guides/content-collections/).

## Hostingvergleich
| Option | Statischer Betrieb | Anmerkung |
|---|---|---|
| Railway Websites | Laut [Dokumentation](https://docs.railway.com/websites) kostenlose statische Bandbreite und Requests, kein Container, Custom Domain, PR-Previews. | Bevorzugt gemäß jüngster Betreiberpräferenz. Limits und Tarif im konkreten Konto vor Einrichtung bestätigen; Website-Modus, nicht normaler Service. |
| Cloudflare Pages | Free: 500 Builds/Monat, statische Requests grundsätzlich kostenlos. | Alternative; bei Apex-Domain Nameserver-/DNS-Konfiguration beachten. |
| Netlify | Kompatibler statischer Output. | Tarif/Kontingente erst vor Wechsel prüfen. |

Quellen: [Railway Websites](https://docs.railway.com/websites), [Cloudflare Limits](https://developers.cloudflare.com/pages/platform/limits/), [Cloudflare Astro](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/), [Cloudflare Custom Domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

Kostenziel: Domain 10–20 EUR/Jahr (tatsächlichen Vertrag prüfen); E-Mail bleibt getrennt. Statischer Host ohne laufende Containerkosten angestrebt. Der Betreiber hat die statische Railway-Vorschau eingerichtet. Kosten im konkreten Konto und AVV vor finalem Go-live bestätigen. Keine produktive Integration.

## Komponenten und Inhalte
Layout rendert individuelle Meta-Tags; CSS-Tokens in global.css; Projekt-Collection mit Zod-Schema und statischen Detailpfaden. Keine Runtime-Abfragen. Wiederholte Daten liegen in src/data. Neue Collections erst bei Bedarf. Assets lokal.
`npm run qa` prüft Astro/TS, statischen Build und Links/Metadaten/Preview-Regeln. CI ist reine Qualitätsprüfung, kein Deployment. Der vorhandene Designentwurf und genehmigte JHV-Inhalte sind portiert; endgültige Rechts-/Inhaltsabnahme bleibt offen.
Preview: releaseApproved=false, noindex in HTML, robots.txt disallow und X-Robots-Tag. Kein Zugriffsschutz! Nicht sensible Inhalte nur. Für Produktion müssen die Schutzmechanismen nach Freigabe gemeinsam umgestellt und sitemap/canonical/OG ergänzt werden.

## Abhängigkeitsprüfung – offener Release-Gate
Lokale Typprüfung und statischer Build bestanden, fünf Strukturtestgruppen bestanden. `npm audit --omit=dev --audit-level=high` meldete jedoch am 30.12.2026 fünf Advisories (3 moderate, 2 high aggregiert); die betroffene Build-Kette ist Astro → SVGO 4.1.0 → css-select 6.0.0, css-what 7.0.0 und domutils 3.2.2. Details: [css-what](https://github.com/advisories/GHSA-4x64-245j-54h4), [domutils](https://github.com/advisories/GHSA-42h4-gpjh-8xhf). SVGO ist Build-Tooling; keine serverseitige oder nutzergesteuerte SVG-Verarbeitung der fertigen Website. Das ist keine Entwarnung für den Build. Kein erzwungenes Downgrade auf Astro 5; die aktuellste SVGO-Version nutzt weiterhin die betroffene Kette. Vor Go-live aktuellen kompatiblen Fix prüfen, testen und Audit erneut ausführen. Bis dahin CI-Audit als bewusst blockierenden Check behandeln; keine untrusted SVG-Assets verarbeiten. 
