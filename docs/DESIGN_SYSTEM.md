# Design-System

Arbeitsstand: technisch implementierte Basis, noch nicht finale Übernahme der bestehenden Designvorschau. Ziel: sympathisch, ruhig und vertrauenswürdig für Erwachsene, nicht kindlich.

| Token | Farbe / Einsatz |
|---|---|
| forest-900 | #153f35 – Headlines |
| forest-800 | #184b3d – Primäraktion und Links |
| forest-700 | #245d4b – Outline |
| ink / muted | #31463f / #52635d – Fließtext / Metadaten |
| paper / sage | #fffcf5 / #e4eedf – helle Flächen |
| line / gold | #dce3d8 / #f6cb64 – Border / Akzent |

Systemschrift Segoe UI/Arial, Überschriften Georgia. Keine externen Font-Requests. Basis 17px (1,0625rem), Zeilenhöhe 1,6; responsive H1 2,5–4,35rem, H2 1,95–3rem, H3 1,25rem. Layout max. 72,5rem, mobil 1rem seitlicher Abstand, ab 48rem 2rem; Sektionen 2,5–5rem, Karten 1,25rem Radius/1,5rem Padding. Tailwind-Raster und responsive Breakpoints sparsam verwenden.
Primärbuttons sattgrün, sekundäre umrandet; min-height 3rem, klarer Text, Hover und sichtbare Fokusumrandung. Links unterstrichen; Cards mit Überschrift, Text, sinnvollem Ziel. Native Formulare nur bei freigegebenem Bedarf, labels und verständliche Fehler. Icons sparsam, dekorative aria-hidden, funktionale mit Namen.
Bilder: authentische genehmigte Vereinsfotos oder neutrale illustrative Motive, keine identifizierbaren Kinder ohne nachgewiesene Einwilligung. Optimierte responsive Bilder, geeignete Alt-Texte und Größen.
WCAG 2.2 AA anstreben, Text-/UI-Kontraste prüfen, Zoom, Tastatur, Touch, Reduced Motion, mobile Reflow. Automatisierte und manuelle Prüfungen vor Go-live. Die Palette ist ein Ausgangspunkt; finaler Vergleich mit dem Entwurf sowie Browser-/Kontrastvalidierung stehen aus.

## Portierung des vorhandenen Entwurfs (30.12.2026)
Die bisherige Astro-Basis wurde durch die konkrete Gestaltung des aktualisierten Wuselwind-Designentwurfs ersetzt: Logo, Originalfotos, Hero, Vertrauensleiste, Jahresrückblick, Umfrage-Ausblick, Unterstützerkarten, FAQ, Spendentabs, Bankdatenblock, responsive Navigation und Seitenlayouts. Die ursprünglichen Farben, Abstände und Typografie sind in `src/styles/global.css` erhalten. Tailwind-Theme/Utilities bleiben verfügbar; keine Preflight-Überschreibung des bestehenden Designs. Inline-Styles wurden durch CSS-Klassen und native Balken ersetzt, damit die CSP unverändert wirksam bleibt.

## Responsive Bild- und Layoutregeln
Authentische Vereinsfotos bleiben im natürlichen Seitenverhältnis (`height: auto`, keine fixen Höhen oder Cover-Zuschnitte); Hochformatbilder werden in breiten Spalten auf geeignete Maximalbreiten begrenzt und mittig ausgerichtet. Bildunterschriften überdecken keine Personen. Schmale Raster unter ca. 740 px werden einspaltig; flexible Track-Größen (`minmax(0, …)`) und umbruchfähige Texte/Buttons vermeiden Überlauf. Geldbetrag und Währung bleiben zusammen. Interaktionen sind Tastatur- und Touch-bedienbar, Inhalte bleiben auch ohne JavaScript zugänglich. `npm run qa:responsive` sichert diese Regeln mit Browser-Regressionstests; ein echter Geräte- und Cross-Browser-Test bleibt Teil der Go-live-Abnahme.
