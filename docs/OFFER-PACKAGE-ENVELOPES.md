# Umsetzia — Interne Angebotspakete (Scope Envelopes)

**Status:** Arbeitsgrundlage für Angebotserstellung und Aufwandstests. Nicht veröffentlicht, nicht preislich freigegeben und noch keine Bestell-/Kaufpakete.  
**Zielgruppe:** Zunächst kleine lokale Unternehmen und Handwerksbetriebe in Deutschland.

Die Grenzen sind absichtlich konkret, damit aus einem Projekt keine unbestimmte Dauerbaustelle wird. Sie sind Startwerte für interne Schätzung und müssen nach echten Testprojekten angepasst werden. Kein Paket wird angeboten, bevor sein Readiness-Gate bestanden ist.

## 1. Website Start

**Für wen:** Ein kleiner Betrieb braucht einen klaren, mobil nutzbaren Webauftritt oder eine überschaubare Überarbeitung.

**Interner Standardumfang**
- Bis zu 5 Inhaltsseiten in einer Sprache.
- Eine vereinbarte Sitemap und ein primäres Ziel der Website.
- Responsive Umsetzung auf Basis des konfigurierbaren Website-Starters.
- Bis zu 3 Kernleistungsbereiche auf der Start-/Leistungsübersicht.
- Eine Kontaktstrecke, die als mailto-/tel-Übergabe oder freigegebene Kundendienst-Integration festgelegt wird.
- Basis-Metadaten, semantische Struktur und technische Indexierbarkeitsprüfung.
- Zwei gebündelte Korrekturrunden nach abgestimmtem Review.
- Responsive-/Link-/Kontakt-QA und definierte Handover-Unterlagen.

**Kundenseitig erforderlich:** geprüfte Geschäftsdaten, Texte/Materialien oder schriftlich freigegebene Copy-Unterstützung, Logo und Bildrechte, Ansprechpartner, Zugang zu kundeneigenen Konten.

**Nicht enthalten:** Shop, Mitgliederbereich, komplexe Buchung, kundenspezifische Web-App, mehr als eine Sprache, laufende SEO-Kampagne, Werbeanzeigen, professionelle Fotografie, unbegrenzte Copywriting-Runden, Hosting-/Domaingebühren und laufender Support.

**Abnahme:** vereinbarte Seiten sind vollständig, Inhalte freigegeben, responsive Prüfungen bestanden, Navigations-/Kontaktziele getestet, Metadaten geprüft und Übergabe durchgeführt.

**Verkaufsstatus:** In Build. Der neue Starter ist vorhanden, aber muss frisch gebaut und über die neue Route vollständig getestet werden. Hosting, rechtliche Prüfung und Live-Kontaktwege sind nicht freigegeben.

## 2. Anfrage Flow

**Für wen:** Anfragen kommen über einen oder wenige Kanäle herein und sollen geordnet, zugewiesen und nachverfolgt werden.

**Interner Standardumfang**
- Ein Intake-Kanal für die erste Version.
- Bis zu 8 fachlich notwendige Pflicht-/Option-Felder.
- Bis zu 5 definierte Statusstufen.
- Ein Teamverantwortlicher und eine einfache Zuweisungsregel.
- Eine interne Benachrichtigungsstrecke.
- Antwortvorlagen, die vor Versand durch Menschen geprüft werden.
- Ein definierter Dubletten-/Spam-/Fehlerweg.
- Testdatensatz, Abnahmetests, Bedienungsanleitung und Export-/Löschprozess.

**Nicht enthalten:** automatisierte Angebote, automatische Kundenantworten, Kampagnen, Messaging-Importe, Telefonaufzeichnung, CRM-Migration, mehrere Mandanten in einem Kundensystem ohne gesonderte Prüfung, beliebige Sonderfelder, unbegrenzte Supportbereitschaft.

**Abnahme:** Testfälle für vollständige/unvollständige Anfrage, Dublette, Statuswechsel, Benachrichtigung, unberechtigten Zugriff, Export, Löschung und Fehlerweg bestehen. Kundenseitige Rollen sind erprobt. Alle ausgehenden Antworten bleiben menschlich freigegeben.

**Verkaufsstatus:** Noch nicht pilotfähig. Die Architektur ist dokumentiert; Authentifizierung, Datenbank, Tenant-Isolation, Provider-Prüfung, Datenschutzverträge, Monitoring und echte End-to-End-Tests fehlen. Keine Kundendaten anschließen.

## 3. Automation Focus

**Für wen:** Ein wiederkehrender, klarer Prozess mit bekannten Regeln soll reduziert oder besser übergeben werden.

**Interner Standardumfang**
- Ein Trigger.
- Ein abgegrenzter Prozess mit höchstens zwei genehmigten Systemverbindungen.
- Bis zu drei klar dokumentierte Entscheidungs-/Ausnahmezweige.
- Eine menschliche Freigabe vor jeder externen oder folgenreichen Aktion.
- Idempotenz-/Dublettenverhalten und begrenzte Retry-Regel.
- Manueller Fallback und dokumentierte Abschaltung.
- Testfälle für Normalablauf, fehlende Daten, Duplikat, Anbieterfehler und Berechtigungsfehler.
- Konfigurations-/Betriebsdokumentation und Übergabe.

**Nicht enthalten:** autonomes Entscheiden über Preis/Vertrag/Anspruch, unkontrolliertes Senden, kritische Infrastrukturen, unklare Datenherkunft, hochriskante KI-Entscheidungen, nicht genehmigte Drittanbieter und 24/7 Bereitschaft.

**KI-Regel:** KI ist keine Standardkomponente. Sie wird nur eingebunden, wenn ein konkreter Bedarf besteht und Provider, Datenkategorien, Speicherung, Subprozessoren, Freigabe- und Evaluationsverfahren geprüft sind. KI-Ausgabe ist zunächst ein Entwurf, keine verbindliche Entscheidung.

**Abnahme:** vereinbarter Prozessablauf, Freigabe, Wiederholung, Fehlerbehandlung, Alarmierung und manueller Fallback bestehen die Tests; der Kunde kann den Prozess stoppen und übernehmen.

**Verkaufsstatus:** In Build. Die vorhandene Demo ist lokal und synthetisch. Provider-Auswahl und produktive Verbindungen fehlen.

## 4. Care & Keep

**Für wen:** Ein bereits übergebenes und dokumentiertes System soll in definiertem Umfang gepflegt werden.

**Möglicher interner Monatsrahmen**
- Ein klar begrenztes Zeitkontingent, zunächst als Testannahme höchstens 1 Stunde für kleine Inhalts-/Konfigurationsänderungen.
- Eine monatliche Funktions-/Updateprüfung für ausdrücklich aufgeführte Komponenten.
- Ein kurzer schriftlicher Statusbericht.
- Support innerhalb ausdrücklich vereinbarter Geschäftszeiten und Reaktionsziele.

**Nicht enthalten:** neue Seiten/Funktionen, Notfallbereitschaft, dauerhafte Überwachung ohne eingerichtete Alarmwege, Drittanbietergebühren, größere Fehlerbehebung außerhalb der vereinbarten Verantwortlichkeit, SEO-Kampagnen und unbegrenzte Änderungswünsche.

**Abnahme je Monat:** vereinbarte Prüfungen und Aufgaben dokumentiert; offene Risiken/Änderungen werden separat geschätzt.

**Verkaufsstatus:** Noch nicht verfügbar. Betriebszeiten, Monitoring, Backup/Restore, Reaktionsziele, Supportkapazität und Wirtschaftlichkeit sind nicht validiert.

## 5. Aufwand und Preisbildung

Es werden bewusst keine festen Eurobeträge veröffentlicht. Für jede Angebotsposition werden mindestens folgende Stunden separat geschätzt:

| Arbeit | Schätzblock |
|---|---|
| Discovery und Prozessaufnahme | Stunden |
| Content-/Asset-Prüfung | Stunden |
| Design und Konfiguration | Stunden |
| Implementierung | Stunden |
| Integrationen und Sicherheitsarbeit | Stunden |
| Responsive-/Funktions-/Accessibility-QA | Stunden |
| Kommunikation und Review | Stunden |
| Korrekturrunden | Stunden |
| Release, Backup/Rollback und Handover | Stunden |
| Support-/Gewährleistungsreserve | Stunden |

Interne Untergrenze (netto, vor steuerlicher Behandlung):

**Projektuntergrenze = (geplante Stunden × interner Zielbeitrag je Stunde) + direkte Kosten + Risiko-/Nacharbeitsreserve.**

Danach separat prüfen: Markt/Willingness-to-pay, Mehrwert und Umfang, Umsatzsteuerbehandlung, Zahlungsgebühren, Auslastung und Supportbindung. Der Zielbeitrag je Stunde ist erst festzulegen, wenn tatsächliche Zeitdaten vorliegen. Drittanbieter-Abos sollen möglichst kundeneigen und transparent bleiben.

## 6. Angebots- und Change-Control-Regeln

Jedes Angebot benennt:
- Ausgangssituation und gewünschtes Ergebnis;
- genaue Seiten, Kanäle, Felder, Integrationen oder Prozessschritte;
- Ausschlüsse, Annahmen und Mitwirkungspflichten;
- Datenarten, Anbieter und Datenflüsse;
- Test- und Abnahmekriterien;
- Zeitplan mit Kundenzuarbeit als Abhängigkeit;
- Preis, Steuerbehandlung, Zahlungsmeilensteine und Gültigkeit;
- Änderungsverfahren, Supportgrenzen und Eigentums-/Zugangsübergabe.

Zusätzliche Seiten, Sprachen, Felder, Integrationen, Datenimporte, Abnahmerunden oder neue Funktionen lösen vor Umsetzung einen schriftlichen Change Request mit neuer Aufwandsschätzung aus.

## 7. Nächste interne Messung

Vor Veröffentlichung:
1. Starter anhand eines fiktiven Betriebs konfigurieren und komplette QA-Zeit erfassen.
2. Website-Start-Probe mit 5 Seiten durchführen und alle Kommunikations-/Korrekturschleifen messen.
3. Enquiry Flow als rein synthetischen Testaufbau mit Tenant-/Rollen-/Löschtests implementieren.
4. Eine Automation mit genau einem Trigger und menschlicher Freigabe in einer Testumgebung durchspielen.
5. Mindestens drei interne Kalkulationen gegen tatsächliche Stunden vergleichen.
6. Scopegrenzen und Änderungsregeln nach Aufwandserfahrung überarbeiten.
7. Erst danach Preise und konkrete Verfügbarkeit festlegen.

Keine Preise, Fristen, Reaktionsziele oder Kundenergebnisse veröffentlichen, bevor diese überprüfbar sind.
