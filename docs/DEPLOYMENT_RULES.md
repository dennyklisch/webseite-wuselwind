# Deployment-Regeln

## Railway (bevorzugt)
Eigenes Projekt/Website-Service unabhängig von iOR; noch nicht eingerichtet. [Offizielle Anleitung](https://docs.railway.com/websites).
- Quelle: dennyklisch/webseite-wuselwind, Produktion main **erst nach Freigabe**.
- Service-Typ: **Website**, Static Output / `dist`; kein Container, kein Start Command, kein eigener Webserver. Node-Version und npm vor Build prüfen.
- Build: `npm ci && npm run build` (bzw. bereitgestellte Dependency-Install-Phase und `npm run build`).
- Custom 404, kein SPA-Fallback; `_headers` und `_redirects` prüfen.
- PR-Previews nur mit freigegebenen Inhalten und nach Prüfung des Zugriffs. Öffentliche Vorschau-URLs sind nicht vertraulich, auch mit noindex. Zugriffsbeschränkung bei Bedarf separat prüfen.
- Tarif/Kontingente und Datenschutz/AVV im tatsächlichen Konto abklären. GitHub Actions prüfen nur Qualität; Transformation nach Merge durch Hosting-Anbieter. Keine produktive Automation vor Abnahme.

Alternativ Cloudflare Pages / Netlify: gleicher Build/Output; deren Regeln für Header, Redirects, Node, Domain verifizieren.

## Freigabegates
- [ ] Vollständige Inhalte, Bilderrechte, rechtliche Prüfung, verifizierte Zahlungsdaten/Anträge durch Vorstand.
- [ ] Mobile/Desktop/Accessibility/Performance/SEO/Links/Headers geprüft; keine kritischen Findings.
- [ ] Hostkosten, Datenschutz und AVV bestätigt.
- [ ] WordPress-Backup, DNS-Bestandsaufnahme, E-Mail unverändert.
- [ ] Produktionsfreigabe und expliziter Merge; noindex-Flag, robots.txt, X-Robots-Tag, Sitemap und canonical synchron umstellen.
- [ ] Separate DNS-Freigabe; definierte Änderungen am Web-Record, HTTPS prüfen, MX/SPF/DKIM/DMARC erhalten.
- [ ] Produktions-Smoke-Test, E-Mail Senden/Empfangen, Redirects, tatsächliche Spendenwege.
- [ ] Altbetrieb erst nach Stabilisierung und Freigabe beenden.

Rollback: früheren freigegebenen Host-Release wiederherstellen oder Merge revertieren. Bei Domainproblemen Ausgangs-Web-DNS wiederherstellen, alten WP-Host solange behalten. Mail-DNS nicht anfassen. HSTS erst nach bestätigter HTTPS-/Domainkonfiguration.

## Aktueller Vorschau-Betrieb
Der Betreiber hat bereits einen statischen Railway-Website-Service eingerichtet. Aktuell verbunden: `feature/technical-foundation`; öffentliche technische Vorschau unter https://wuselwind-webseite-production.up.railway.app/. Kein Merge nach main oder Wechsel der Vereinsdomain. Vor produktivem Betrieb auf main wechseln, automatisierte CI-Freigabe aktivieren und Go-live-Gates abarbeiten.
