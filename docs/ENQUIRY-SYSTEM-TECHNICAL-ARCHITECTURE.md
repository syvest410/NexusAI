# Umsetzia — Technische Architektur für ein echtes Anfrage-System

**Status:** Provider-neutrale Anwendungs-/HTTP-Schicht und synthetische Berechtigungstests implementiert; noch kein produktives Anfrage-System. Die API-Factory ist nicht als Vercel-Route eingebunden.  
**Ziel:** Eine kleine, wartbare und mandantenfähige Lösung für strukturierte Kundenanfragen, Aufgaben und menschlich freigegebene Antworten.  
**Entscheidung:** Noch kein Datenbank-, Auth-, E-Mail- oder CRM-Anbieter verbindlich ausgewählt. Keine Kundendaten anschließen. Authentifizierung, Repository und Rate-Limiter sind derzeit injizierte Schnittstellen; die synthetische Repository-Implementierung ist ausschließlich Testhilfe.

## 1. Produktgrenze und erste Version

Die erste reale Version soll nur Folgendes leisten:

1. Eine berechtigte Person eines Kundenbetriebs meldet sich an.
2. Eine neue Anfrage wird über einen abgestimmten Kanal erfasst.
3. Das System validiert Pflichtfelder und kennzeichnet Spam-/Dublettenverdacht.
4. Ein Datensatz wird einem Mandanten und einem Status zugeordnet.
5. Verantwortliche Personen sehen die Anfrage und können den Status ändern.
6. Das System kann eine interne Benachrichtigung oder eine Antwortvorlage vorbereiten.
7. Eine Person prüft und löst jede externe Kommunikation manuell aus.
8. Der Verlauf dokumentiert relevante Status- und Zuständigkeitsänderungen.
9. Berechtigte Personen können Daten exportieren oder nach dokumentierter Frist löschen.

**Nicht in Version 1:** autonome Angebote, automatischer Versand von Kundenantworten, KI-basierte Priorisierung, WhatsApp- oder Social-Media-Import, Call-Recording, Marketingkampagnen, Zahlungsdaten, umfangreiche CRM-Migration oder eine öffentliche SaaS-Selbstregistrierung.

## 2. Systemkontext

```text
Kundenwebsite / genehmigter Intake-Kanal
              |
              v
       HTTPS API Gateway
              |
   Rate limit + validation + spam controls
              |
              v
       Tenant-aware application API
         |                 |
         v                 v
  Authentication      Audit events
  + role checks       (minimal metadata)
         |
         v
  Relational database
  tenant-scoped records
         |
    +----+------------------+
    |                       |
    v                       v
Internal dashboard     Notification worker
                            |
                     approved provider
                            |
                     human review/send
```

Der Diagrammfluss ist ein Zielbild. Er beschreibt keine bereits deployte Infrastruktur.

## 3. Mandanten- und Rollenmodell

### Mandant

Ein Mandant ist ein Kundenbetrieb. Jede Anfrage, jeder Nutzer, jede Konfiguration und jede Aktivität muss einem Mandanten zugeordnet sein.

### Rollen für Version 1

| Rolle | Rechte |
|---|---|
| Owner | Mandantenkonfiguration, Nutzerverwaltung, alle Anfragen, Export/Löschung |
| Staff | Anfragen lesen und bearbeiten, keine Mandanten-/Nutzerverwaltung |
| Read-only | Nur freigegebene Datensätze ansehen |
| Umsetzia Support | Kein Standardzugriff; nur eine einzelne Anfrage lesen, mit ticketgebundener, vom Owner genehmigter Freigabe von höchstens 30 Minuten |

Kein mandantenübergreifender Zugriff darf aus einer vom Browser gelieferten `tenantId` allein abgeleitet werden. Der Server ermittelt den Mandanten aus der authentifizierten Mitgliedschaft und prüft ihn bei jedem Datensatzzugriff erneut.

### Isolationsregeln

- Alle mandantengebundenen Tabellen enthalten `tenant_id`.
- Jede Query wird serverseitig nach dem authentifizierten Mandanten begrenzt.
- Datenbank-Row-Level-Security (oder ein gleichwertiger, getesteter Schutz) ergänzt die Anwendungskontrollen.
- Fremde Datensatz-IDs dürfen weder gelesen noch geändert werden können.
- Tests umfassen zwei Mandanten und versuchen systematisch unberechtigte Cross-Tenant-Zugriffe.
- Supportzugriff ist standardmäßig deaktiviert, auf eine einzelne Anfrage beschränkt, ticketgebunden und auf maximal 30 Minuten begrenzt; er darf keine Listen- oder Änderungsrechte geben.

## 4. Minimales Datenmodell

### `tenants`

- `id` UUID primary key
- `display_name`
- `status` (active, suspended, closed)
- `created_at`, `updated_at`

### `users`

- `id` (auth-provider subject / internal UUID)
- `email` (nur soweit für Login erforderlich)
- `created_at`, `disabled_at`

### `tenant_memberships`

- `tenant_id`
- `user_id`
- `role`
- `created_at`
- Unique constraint auf (`tenant_id`, `user_id`)

### `enquiries`

- `id` UUID
- `tenant_id`
- `source` (website, manual, approved integration)
- `status` (new, in_review, waiting, quoted, closed, spam)
- `name` (nullable, nur soweit erforderlich)
- `email` (nullable)
- `phone` (nullable)
- `service_requested` (nullable)
- `message` (begrenzte Länge)
- `postcode_or_area` (optional; keine vollständige Adresse standardmäßig)
- `consent_or_notice_version` (nur notwendiger Nachweis, falls für den Kanal relevant)
- `created_at`, `updated_at`, `closed_at`, `delete_after`

### `enquiry_events`

- `id` UUID
- `tenant_id`
- `enquiry_id`
- `actor_user_id` (nullable für Systemereignis)
- `event_type` (created, status_changed, assigned, note_added, exported, deleted)
- `from_value`, `to_value` (minimale Status-/Zuständigkeitswerte; keine Nachrichtentexte duplizieren)
- `created_at`

### `notification_jobs`

- `id` UUID
- `tenant_id`
- `enquiry_id`
- `channel`, `template_key`, `status`
- `attempt_count`, `next_attempt_at`, `last_error_code`
- `created_at`, `updated_at`

Keine vollständigen E-Mail-Inhalte, Zugangsdaten, Zahlungsdaten, besondere Kategorien personenbezogener Daten oder unnötigen Freitext in Logs spiegeln. Vor Migration ist das Schema mit tatsächlichen Erfordernissen und Aufbewahrungsregeln zu vereinfachen.

## 5. API-Verträge (Entwurf)

| Methode / Pfad | Zweck | Sicherheitsregel |
|---|---|---|
| `POST /api/v1/public/enquiries` | Neue Anfrage für einen freigegebenen Mandanten | Public intake token / serverseitiges Mapping, Validierung, Rate limit, Spam-Prüfung |
| `GET /api/v1/enquiries` | Liste eigener Mandantenanfragen | Auth + Membership + Pagination + tenant filter |
| `GET /api/v1/enquiries/:id` | Einzelanfrage | Auth + ownership check + tenant filter |
| `PATCH /api/v1/enquiries/:id` | Status/Zuweisung ändern | Auth + Rollenprüfung + erlaubte Zustandsübergänge |
| `POST /api/v1/enquiries/:id/draft` | Antwortentwurf vorbereiten | Auth + minimierte Kontextweitergabe; keine automatische Zustellung |
| `POST /api/v1/enquiries/:id/export` | Einzel-/Mandantenexport | Owner-Recht + Audit event |
| `DELETE /api/v1/enquiries/:id` | Löschung | Owner-Recht + definierte Neben-/Backup-Löschregeln |

Die öffentliche Intake-Schnittstelle erhält keine frei wählbare Mandanten-ID als Autorisierungsnachweis. Ein zufälliger, rotierbarer, widerrufbarer öffentlicher Formularschlüssel wird serverseitig nur einem aktiven Formularendpunkt zugeordnet; er ist kein Ersatz für Rate limiting, Spam-Schutz oder Missbrauchsmonitoring.

## 6. Sicherheitsanforderungen

### Identität und Zugriff
- Bewährter Auth-Anbieter mit MFA für Owner/Administratoren, sichere Session-Cookies und Logout/Session-Widerruf.
- Rollen- und Mandantenprüfung auf jedem Server-Endpunkt.
- Least privilege für Support und Integrationen.
- Keine gemeinsamen Team-Logins.
- Secrets nur im Server-Secret-Store, Rotation und dokumentierte Verantwortlichkeit.

### Transport und Speicherung
- HTTPS/TLS für jede Verbindung.
- Verschlüsselung ruhender Daten durch Datenbank-/Storage-Anbieter; Schlüsselverwaltung und Backups prüfen.
- Datenbank nicht öffentlich erreichbar; keine Admin-Konsole im Client-Bundle.
- Keine personenbezogenen Daten in URLs, Analytics, Fehlermeldungen oder unnötigen Logs.
- Uploads in V1 deaktiviert. Falls später nötig: Größen-/Typprüfung, Malware-Prüfung, private Objektspeicherung, kurzlebige signierte URLs.

### Missbrauchsschutz
- Per-IP- und per-form-key Rate limits mit abgestimmten Schwellen.
- Honeypot oder risikobasierte Challenge; keine unnötigen Drittanbieter-Tracker.
- Größenlimits, Schema- und Feldlängenprüfung, Normalisierung und Encoding.
- CSRF-Schutz, CORS allowlist, Content Security Policy und sichere Header nach Einsatzmodell.
- E-Mail-/Domain-Abuse und Bounce-Handling nicht durch unkontrollierte Auto-Replies verschärfen.
- Dublettenhinweis anhand zeitlich begrenztem, gehashtem Fingerprint statt dauerhafter Klartextkopie, falls fachlich erforderlich.

### Anwendungssicherheit
- Parametrisierte Queries / ORM.
- Strikte Server-seitige Validierung und Output-Encoding.
- Abhängigkeiten gepinnt, Lockfile geprüft, automatische Schwachstellenhinweise überwacht.
- Geheimnis- und Berechtigungsprüfung in CI.
- Negative Tests für IDOR, SQL injection, XSS, CSRF, tenant escape, privilege escalation und replay/race conditions.
- Incident- und credential-revocation playbook vor Live-Daten.

## 7. Datenschutz- und Betriebsanforderungen (Deutschland/EU)

Vor einem produktiven Einsatz pro Kundenmandant:
- Rollen nach DSGVO klären (regelmäßig Auftragsverarbeitung zu prüfen; konkrete Verantwortlichkeit vertraglich klären).
- Zweck und Rechtsgrundlage für Anfragebearbeitung festlegen.
- Datenminimierung: nur Felder erfassen, die der Betrieb für die Antwort tatsächlich benötigt.
- Datenschutzhinweis am Erfassungspunkt und vollständige Datenschutzerklärung passend zur realen Datenverarbeitung.
- Auftragsverarbeitungsvertrag nach Art. 28 DSGVO mit allen erforderlichen Dienstleistern, soweit anwendbar.
- Liste der Auftragsverarbeiter/Subprozessoren und Datenstandorte dokumentieren.
- Drittlandtransfers und Transfermechanismen bewerten.
- Lösch- und Aufbewahrungsfristen mit dem Kunden definieren; keine pauschale unbegrenzte Speicherung.
- Betroffenenanfragen, Export, Berichtigung und Löschung operationalisieren.
- Backups, Aufbewahrung, Wiederherstellung und Löschwirkung dokumentieren.
- Zugriff auf Kundendaten beschränken, Supportzugriff begründen und nach Möglichkeit protokollieren.
- Datenschutzverletzungs- und Incident-Prozess festlegen.
- Datenschutz-Folgenabschätzung prüfen, falls Art/Umfang/Risiko der Verarbeitung dies nahelegen.
- Datenschutzinformation und Verträge vor Go-live qualifiziert prüfen lassen.

Diese Liste ist eine technische/operative Prüfungshilfe und keine Rechtsberatung.

## 8. Provider-Auswahlkriterien

Kein Anbieter wird gewählt, bevor der konkrete Anwendungsfall, die Datenkategorien, Mengen, Nutzer, Integrationen und laufende Kosten klar sind.

| Komponente | Mindestkriterien |
|---|---|
| Hosting / API | Auftragsverarbeitungsvertrag, Hosting-Region, Subprozessoren, Zugriffskontrolle, Logs, Backups, Incident-Prozess |
| Relationale Datenbank | EU-Region verfügbar, Verschlüsselung, PITR/Backups, RLS oder belastbare tenant-isolation, Export/Löschung |
| Auth | MFA, sichere Sessions, Rollen/Claims, Tenant-Mitgliedschaften, Export und Account-Löschung |
| E-Mail/Notifications | DPA, Versandregion/Transfer, SPF/DKIM/DMARC, Bounce-/Abuse-Handling, Template-Freigaben |
| Monitoring | Redaction/PII minimisation, EU data residency where required, access restrictions, retention control |
| AI (optional, later) | Kein Training mit Kundendaten ohne klare Freigabe und Vertragsgrundlage; DPA, data region, retention, subprocessors, opt-out and human review |

Eine rein EU-basierte Datenbank garantiert für sich genommen keine DSGVO-Konformität. Hosting, Supportzugriff, Subprozessoren, Backups, E-Mail, Logs, Transfers und Kundenkonfiguration gehören zur Gesamtbetrachtung.

## 9. Betriebsmodell

- Tägliche Zustandsprüfung erst dann anbieten, wenn Monitoring- und Alarmweg real betrieben wird.
- Notification worker arbeitet idempotent; Wiederholungsversuche haben maximale Anzahl und Backoff.
- Fehler werden mit nicht-personenbezogenem Fehlercode protokolliert.
- Fehlgeschlagene Jobs landen in einer überprüfbaren Dead-letter-Ansicht.
- Keine Kundennachricht bei Retry ohne Schutz gegen doppelte Sendungen.
- Jede externe Aktion hat Freigabestatus, actor und eindeutige Action-ID.
- Manueller Prozess bleibt bei Ausfall verfügbar.
- Restore-Test, Schlüsselrotation, Nutzerdeaktivierung und Mandantenlöschung werden regelmäßig getestet.
- Supportstunden und Reaktionsziele werden nur zugesagt, wenn Personal/Kapazität dies tatsächlich abdeckt.

## 10. Implementierungsreihenfolge

1. Anforderungen anhand eines synthetischen Testbetriebs festschreiben.
2. Provider-Screening inkl. DPA, Datenstandort, Subprozessoren, Preis und Exit testen.
3. Threat model und Datenschutz-Datenfluss freigeben.
4. Auth und Tenant membership implementieren.
5. Schema, Migrationen und tenant isolation / RLS aufbauen.
6. API mit Input validation, limits, authorization und audit trail.
7. Dashboard mit Rollen und Zugriffsprüfungen.
8. Benachrichtigung zunächst nur an interne Testpostfächer; Versand erst nach Domain-/Abuse-/DPA-Setup.
9. Automated tests: positive cases, cross-tenant negatives, role matrix, retention, export/delete, retry/idempotency.
10. Security review, backup/restore test, monitoring and incident playbook.
11. Pilot mit schriftlicher Kundenfreigabe, begrenztem Umfang, Datenverarbeitungsvertrag und klarer Abschalt-/Exportoption.
12. Erst nach mehreren belastbaren Piloten SaaS-Produktisierung und Abrechnung erwägen.

## 11. Implementierte Anwendungsgrundlage

Die folgenden provider-neutralen Dateien sind auf dem Feature-Branch vorhanden:

- `server/enquiries/types.ts` — Auth-, Rollen-, Daten- und Repository-Verträge.
- `server/enquiries/authorization.ts` — Role-action matrix und ticketgebundene Supportfreigabe.
- `server/enquiries/service.ts` — tenant-scoped list/read/create/status/delete use cases, allow-listed payload validation and status transition rules.
- `server/enquiries/http.ts` — Framework-neutral HTTP factory with authentication dependency, exact Origin allowlist for mutations, JSON content-type check, 8 KB body limit, rate-limit dependency, no-store responses and non-disclosing 404 for foreign records.
- `server/enquiries/test-support.ts` — in-memory synthetic repository with test audit-event capture only.
- `server/enquiries/enquiries.security.test.ts` — Node test-runner regression suite.

Repository implementations are contractually required to scope every operation by tenant and commit record changes with their audit event in one database transaction. A production database/RLS implementation still does not exist. Optimistic status transitions require both tenant and expected previous status in the eventual atomic database update.

Run the suite with `npm test` or `npm run test:security`. The production build also runs the security tests before Vite compiles the browser application.

### Verified test coverage (synthetic only)

- Role permissions for owner, staff, readonly and support.
- Expired, absent, overlong and record-mismatched support grants.
- Cross-tenant record lookup and list isolation.
- Caller-supplied tenant/source/status field rejection.
- Creation, status transition and deletion audit-event behaviour in the test repository.
- Invalid workflow transitions and concurrent-update conflict handling.
- Unauthenticated request, bad Origin, wrong Content-Type, malformed/oversized JSON, denied role and rate limiting.
- Tenant query-string tampering does not override server-resolved tenant identity.

## 12. Go-live-Blocker

- [ ] Provider und Verträge freigegeben.
- [ ] EU-/Drittland-Datenflüsse dokumentiert und geprüft.
- [ ] Authentifizierung, MFA und Rollenmatrix getestet.
- [ ] Tenant isolation und Cross-tenant negative tests bestanden.
- [ ] Backup/restore, export, deletion and retention tests passed.
- [ ] Abuse/spam/rate-limit controls tested.
- [ ] Secure logs and incident process tested.
- [ ] Human approval and no-auto-send controls verified.
- [ ] Customer-specific legal notice and processor agreement approved.
- [ ] Contract, support hours and responsibilities approved.
- [ ] Written customer go-live approval obtained.

**Derzeitiger Status:** Die Anwendungslogik und HTTP factory sind lokal mit synthetischen Testdaten getestet. Es existiert noch keine echte Auth-Integration, Datenbank/RLS, deployte Anfrage-API, dauerhafte Speicherung, Benachrichtigung oder Kundendatenverarbeitung.
