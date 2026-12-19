# Umsetzia — Konfigurierbarer Website-Starter

**Status:** Implementiertes internes Grundgerüst mit synthetischer Vorschau. Nicht als produktionsfertige Kundenwebsite freigegeben.

## Dateien

- `types/clientSite.ts` — typisierter Vertrag für Geschäftsdaten und Inhaltsbereiche.
- `config/clientSite.example.ts` — fiktive Musterkonfiguration.
- `components/ClientSiteTemplate.tsx` — wiederverwendbare React-Seitenstruktur.
- `pages/DemoWebsiteStarter.tsx` — noindex-Vorschau unter `/#/demo/website-starter`.

## Konfigurierbare Inhalte

| Feld | Funktion | Produktionsregel |
|---|---|---|
| Firmenname und Gewerksbezeichnung | Kopfbereich und Hero | Vom Kunden schriftlich freigeben lassen |
| Headline und Einleitung | Positionierung | Keine unbelegten Qualitäts- oder Erfolgsversprechen |
| Einsatzgebiet | Lokale Relevanz | Nur tatsächlich bediente Orte nennen |
| Theme | Forest, Slate oder Blue | Nach Markenfreigabe wählen |
| Leistungen | Titel, Erklärung, konkreter Nutzen | Nur angebotene Leistungen und realistische Grenzen |
| Differenzierung | Besonderheiten des Betriebs | Nur überprüfbare Merkmale |
| Ablauf | Erwartungsmanagement | Muss zum echten Betriebsprozess passen |
| Projekte | Referenzen/Arbeiten | Nur echte, autorisierte Projekte; sonst Bereich auslassen |
| FAQ | Häufige Fragen | Keine erfundenen Reaktionszeiten, Preise oder Verfügbarkeiten |
| Kontakt | E-Mail, Telefon, Adresse, Antworterwartung | Nur freigegebene und überwachte Kontaktdaten |
| Primäre Aktion | CTA-Ziel | Nur erreichbares Ziel konfigurieren |

## Anwendung in einem neuen Projekt

1. Neue Kundenkonfiguration als eigene Datei auf Basis von `ClientSiteConfig` erstellen.
2. Alle Platzhalter entfernen; Inhalte durch freigegebene Unternehmensangaben ersetzen.
3. Kontaktfelder nur mit tatsächlich überwachten Kanälen befüllen.
4. Projektbilder, Logos, Texte und Schriften auf Nutzungsrechte prüfen.
5. Sitemap und Seitenumfang aus dem unterschriebenen Projektbrief übernehmen.
6. Komponenten nur dort erweitern, wo der vereinbarte Bedarf es verlangt.
7. Mobile, Tastatur, Kontrast, Formulare/Kontaktwege, Metadaten und Links testen.
8. Datenschutzinformation anhand der echten Hosting- und Datenflüsse aktualisieren.
9. Client preview zur Prüfung bereitstellen; Korrekturen und Freigabe dokumentieren.
10. Erst nach schriftlicher Freigabe, Hosting-/Domain-Ownership, Backup und Rollback live stellen.

## Bewusste Grenzen des aktuellen Starters

- Keine Formulare, Datenbank, CRM-Verbindung, Buchung oder Nachrichtenübermittlung.
- Keine Bild-Upload-Verwaltung oder Medienbibliothek.
- Keine Mehrsprachigkeitsverwaltung oder CMS-Integration.
- Keine dynamische Schema.org-Generierung.
- Keine Garantie von SEO-Rankings oder Performancewerten.
- Keine automatische Prüfung rechtlicher Texte.
- Sample configuration enthält fiktive Daten und keine realen Kontaktdaten.
- Die Website-Route bleibt eine Demonstration und ist mit `noindex` markiert.

## Definition of done für ein Kundenprojekt

- [ ] Kundenkonfiguration enthält ausschließlich freigegebene Fakten.
- [ ] Sämtliche Beispiel- und Platzhalterinhalte sind entfernt.
- [ ] Lieferumfang und Abnahmekriterien stimmen mit dem Projektbrief überein.
- [ ] Alle Kontaktziele und Links wurden mit dem Kunden getestet.
- [ ] Mobil-, Tastatur- und Kontrastprüfung erfolgt.
- [ ] Bilder, Schriftarten und Markenassets sind lizenziert/freigegeben.
- [ ] Hosting, Domain, Datenfluss und Verantwortlichkeiten sind dokumentiert.
- [ ] Rechtstexte wurden auf Basis der echten Umsetzung geprüft.
- [ ] Backup-/Rollback-Verfahren und Zugangseigentümer sind festgelegt.
- [ ] Schriftliche Go-live-Freigabe liegt vor.
