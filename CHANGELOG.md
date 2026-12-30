# Changelog

## 0.1.0 – Entwicklungsfundament (2026-12-30)
- Static Astro, TypeScript, Tailwind CSS; Node/npm und Lockfile.
- Layout, Basisnavigation, zwölf statische HTML-Ausgaben inklusive 404 und zwei Beispielen aus öffentlichen Projektinformationen.
- Typisierte Projekt-Collection, zentrale Vereins- und Fundraising-Daten.
- Preview-Schutz für Suchmaschinen, restriktive Header, erste Alt-URL-Weiterleitungen, automatisierte Struktur- und Buildtests, QA-Workflow.
- Architektur, Inhaltsworkflow, Designbasis, Migrations- und Betriebsregeln dokumentiert.
- Kein Deployment, keine Domainänderung, kein produktiver Merge; rechtliche Seiten und Spendenprozess bewusst nicht finalisiert. Design und Inhalte der bestehenden Vorschau noch nicht vollständig übertragen.
- Lokale QA: 0 Fehler/Warnungen/Hinweise, 12 HTML-Ausgaben, fünf Testgruppen erfolgreich. Dependency-Audit: 2 high, 3 moderate Befunde in indirekter SVGO-Build-Kette; offener Release-Gate.

## 0.2.0 – Designentwurf und JHV-Update (2026-12-30)
- Vollständige Portierung der neun Seiten des vorhandenen aktualisierten Entwurfs in Astro-Komponenten; gemeinsame Navigation, Footer, FAQ, Rückblick und Ausblick.
- Originale freigegebene Vereinsbilder lokal optimiert, responsive Design-CSS und Funktionalität für Navigation, FAQ, Spendentabs und Kopieren der IBAN übernommen.
- Redaktionell freigegebene Projektdaten 2026 und Ausblick 2027; Projektbeträge aus der Content Collection berechnet. Vorstandsangaben, Vereinsbankverbindung und Fotos durch Vorsitzenden am 30.12.2026 für die öffentliche Railway-Vorschau ausdrücklich bestätigt.
- Keine internen Kontostände oder vertraulichen JHV-Dokumente im Repo. Rechtstexte sind weiterhin Entwurf/Verweis auf bestehende Website; endgültige Go-live-Freigabe bleibt separat. Bestehende alte PDF-URL wird bis zur Migration verlinkt.

## 0.2.1 – Bildausschnitt Förderer (2026-12-30)
- Gruppenfoto auf der Unternehmensseite im vollständigen Original-Hochformat anzeigen, ohne den festen Querformat-Zuschnitt; responsive Breite bis 400 px.

## 0.2.2 – Responsive Darstellungsprüfung (2026-12-30)
- Vereinsfotos auf Startseite, Über-uns-Seite, Unternehmensseite und Projektseiten ohne künstlichen Zuschnitt oder verzerrtes Seitenverhältnis. Bildunterschrift im normalen Dokumentfluss.
- Schmale Tablets: Karten und Spalten rechtzeitig untereinander; robuste Mindestbreiten für Raster, Buttons und Texte. Einheitliche Währungsdarstellung, besserer IBAN-Zeilenumbruch, gleichmäßige Kontaktkarten, korrektes & im Seitentitel.
- Auch ohne JavaScript bleiben Navigation, Spendeninformationen und IBAN zugänglich.
- Wiederholbarer Chromium-Browsertest über 15 Seiten × 15 Breiten (320–1440 px), Bildintegrität, Überlauf, Konsole, mobile Navigation, Spendentabs, Kopierfunktion, FAQ und No-JS. Playwright ist reine Entwicklungsabhängigkeit. Native Geräte-/Safari-/Firefox- und vollständige Accessibility-/Performance-Abnahme bleiben offen.
