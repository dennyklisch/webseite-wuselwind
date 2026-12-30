# Migration WordPress → Astro

Vorläufige URL-Inventur (öffentliche bekannte Pfade; vollständige WP-Export-/Sitemap- und Medienprüfung vor Go-live erforderlich).

| Alt | Neu | Maßnahme / Stand |
|---|---|---|
| /, /homepage/ | / | Startseite neu; Redirect /homepage/ vorbereitet |
| /ueber-uns/ | /ueber-uns/ | Inhalt neu strukturieren und bestätigen |
| /unsere-projekte/ | /projekte/ | Projekte übernehmen, Redirect vorbereitet |
| /jetzt-spenden/ | /spenden/ | Zahlungsdaten verifizieren, Redirect vorbereitet |
| /mitglied-werden/ | /mitglied-werden/ | Antrag/Mitgliedsbeitrag verifizieren, Download fehlt |
| /kontakt/ | /kontakt/ | generische E-Mail bereits vorhanden; Funktionsprüfung |
| /foerderer/ | /unternehmen/ | Förderpfad/Redirect vorbereitet |
| /impressum/impressum/ | /impressum/ | Redirect vorbereitet; neue Rechtstexte freigeben |
| /datenschutz/ | /datenschutz/ | Datenschutz für neuen Host formulieren und freigeben |
| WordPress-Mediathek, PDFs, weitere Beiträge | gemäß Einzelinventur | Vollständigen Export erstellen; Rechte, alte direkte Dateilinks, freigegebene Downloads und Redirects prüfen |

Nicht blind übernehmen: alte Termine, doppelte Inhalte, unfertige Navigation und veraltete Vereinsinformationen. Erst im privaten Arbeitskontext redaktionell prüfen. JHV-Unterlagen kommen nicht in GitHub.

## Ablauf
1. Vom Altanbieter vollständiges WP-Backup (DB, Uploads, Themes/Plugins, Config), URL-/Redirect-Liste und DNS-Zone exportieren, sicher außerhalb GitHub speichern; Wiederherstellung testen.
2. Domainregistrar, Ablauf/Kosten, bestehendes SSL und Mailbetrieb klären. MX, SPF, DKIM und DMARC dokumentieren und erhalten. Domain nicht mit einem Providerwechsel der E-Mail verwechseln.
3. Freigegebene Texte, Medien, Dokumente und Zahlungs-/Kontaktprozesse übernehmen und testen. Alte Bild-/PDF-URLs separat prüfen und ggf. umleiten.
4. Railway-Preview und Produktionskonfiguration prüfen; freigegebenen Branch mergen und erst danach gewünschte Web-DNS-Einträge gemäß Host-Anleitung ändern.
5. Nach Umstellung Website, www/apex, HTTPS, alte URLs, Mail (senden/empfangen) und Suchmaschinenregeln prüfen; alten Host als Rückfall erhalten.
6. Erst nach bestätigter Stabilität und ausdrücklicher Freigabe WordPress-Hosting und SeedProd kündigen. Domain und E-Mail weiterbetreiben.

Offen: WP-Admin-Zugang/Export, vollständiger URL-/Assetbestand, Rechte, genehmigte aktuelle Informationen, DNS/Mail-Tarife, Go-live-Termin.
