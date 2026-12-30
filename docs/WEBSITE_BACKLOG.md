# Backlog

| Phase | Stand / nächste Aufgaben |
|---|---|
| 0 Discovery | Repo und Architektur geprüft; öffentliche Website und vorheriger UX-Entwurf berücksichtigt; Railway Websites technisch geeignet. Vollständige Inventur (WP-Admin-Export, Medien, Altlinks, Domain und E-Mail) vor Migration noch erforderlich. |
| 1 Fundament | Astro, TS, Tailwind, Collection, Basisrouten, Build, Tests und Dokumentation implementiert. GitHub-PR und CI verifizieren. |
| 2 Design | Gestaltung der bestehenden Designvorschau übernehmen/abgleichen, Logo/Bilder und Rechte klären, mobile Navigation, Feinschliff, Browser- und Accessibility-Checks. |
| 3 Inhalte | Freigegebener Rückblick 2026, Ideen 2027, vollständige Projektliste, Förderer, Mitgliedsantrag, überprüfte Bank-/Zahlungswege, Rechtstexte. Projektschema erweitern falls nötig. |
| 4 QA | Mobile/Desktop, Tastatur/Screenreader, axe/Lighthouse, Performance, externe Links, Spenden-/Kontakt-/Mitgliedsprozess, Redirects, Sitemap/SEO, Header und Rechte. Release-Gate. |
| 5 Deployment | Eigenes Railway-Website-Projekt, GitHub-Integration, geeignete Vorschau, Tarif/AVV und Domain/DNS/E-Mail prüfen. WordPress-Backup, Rückfallplan. |
| 6 Go-live | Freigabe, Merge, Produktion/Domain, Mail/SSL/Redirects/Indexierung prüfen, erst danach WP/SeedProd kündigen. |

P0: sichere Freigaben und funktionierende Nutzerpfade. P1: finale Gestaltung, vollständige Inhalte und Qualität. P2: Analytics bzw. separates CMS nur bei konkretem späterem Bedarf.

**Offen (P0 / Release-Gate):** Build-Abhängigkeits-Audit meldet fünf aggregierte Befunde, davon zwei high. Siehe Technische Architektur; keine Veröffentlichung oder Unterdrückung des CI-Checks, bevor ein kompatibler Fix und erneuter Audit geprüft sind.

**Update 30.12.2026:** Phase 2 und die redaktionell freigegebenen Teile von Phase 3 sind mit dem vollständigen vorhandenen Designentwurf umgesetzt. Das Railway-Website-Projekt ist vom Betreiber bereits mit `feature/technical-foundation` verbunden. Die Vorschau veröffentlicht nur ausdrücklich freigegebene Inhalte. Weiter offen: finale Rechtstexte, Migration des Mitgliedsantrags, Sicherheits-Audit der Build-Kette, abschließende Abnahme, Hosting-/Datenschutzprüfung und Domainumstellung.

**Aktueller QA-Stand:** Automatisierte Chromium-Responsive-Prüfung aller 15 Routen bei 15 Viewportbreiten (320–1440 px) sowie zentrale Interaktionen und No-JS ergänzt; echte Geräte, Safari/Firefox, Screenreader und Lighthouse bleiben separate Release-Gates.
