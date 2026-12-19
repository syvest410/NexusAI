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

## 11. Implementierte Anwendungs- und Adaptergrundlage

Auf dem Feature-Branch liegen jetzt folgende Bausteine:

- `server/enquiries/types.ts` — Auth-, Rollen-, Daten- und Repository-Verträge. Jede Leseoperation trägt nun sowohl die Mandanten-ID als auch die verifizierte Benutzer-ID.
- `server/enquiries/auth.ts` — Komposition aus verifiziertem Session-Subject und serverseitiger aktiver Mandantenmitgliedschaft. Provider-Claims oder Request-JSON liefern niemals direkt Rolle oder Mandantenberechtigung.
- `server/enquiries/neon-auth.ts` — konkreter Neon Managed Better Auth Bearer-JWT-Verifier mit EdDSA/JWKS, festem Issuer/Audience, Pflicht-Claims, 16-Minuten-Maximalalter, `banned`-Prüfung und JWKS-Cache.
- `server/enquiries/production.ts` — enthält zusätzlich `createNeonPostgresEnquiryApi`, damit die Neon-Verifikation explizit mit PostgreSQL-Membership und Repository zusammengesetzt werden kann; weiterhin ohne Route, Env-Lesezugriff oder Provisionierung.
- `server/enquiries/authorization.ts` — Rollenmatrix und bestehende ticketgebundene Supportfreigabe.
- `server/enquiries/service.ts` — mandantengebundene Use Cases, Eingabe-Whitelist und Statusübergänge.
- `server/enquiries/http.ts` — Framework-neutrale HTTP-Factory mit Authentifizierung, exakter Origin-Allowlist bei Mutationen, JSON-/8-KB-Limit, Rate-Limit-Schnittstelle und nicht offenbarendem 404.
- `server/enquiries/postgres.ts` — PostgreSQL-Repository und Membership-Store über eine kleine injizierte Pool-Schnittstelle; keine Datenbankbibliothek, Zugangsdaten oder Vendor-Bindung.
- `server/enquiries/production.ts` — Composition Root, die Session-Verifier, PostgreSQL-Pool und Rate-Limiter verbindet. Sie mountet oder deployt keinen Endpunkt.
- `server/enquiries/migrations/001_initial_enquiry_schema.sql` — initiales Schema, Mitgliedschaften, Audit-Tabelle, Indizes sowie FORCE ROW LEVEL SECURITY-Policies.
- `server/enquiries/postgres.integration.test.ts` — Migration und RLS gegen eine lokale eingebettete PostgreSQL-19.0-Engine (PGlite), ausschließlich mit synthetischen Daten.
- `server/enquiries/test-support.ts` — synthetisches In-Memory-Repository ausschließlich für Unit-Tests.

### PostgreSQL-Isolation und Transaktionen

- Jede Repository-Operation läuft in einer eigenen Transaktion und setzt `app.user_id` und `app.tenant_id` mit `set_config(..., true)` transaktionslokal. Damit bleiben Benutzer- und Mandantenkontext nicht im Connection-Pool hängen.
- SQL-Abfragen enthalten zusätzlich explizite Mandantenprädikate und verwenden gebundene Parameter.
- RLS ist für `tenants`, `tenant_memberships`, `enquiries` und `enquiry_events` aktiviert und erzwungen (`FORCE ROW LEVEL SECURITY`). Policies prüfen die aktive Mitgliedschaft des aktuellen Benutzers und den aktuellen Mandanten.
- Owner/Staff dürfen Anfragen anlegen und bearbeiten; nur Owner dürfen löschen. Audit-Events sind append-only und werden in derselben Transaktion wie die jeweilige Änderung geschrieben.
- Statusänderungen verwenden ein atomares `UPDATE ... WHERE status = expected_status`; veraltete Änderungen werden nicht überschrieben.
- Der Runtime-DB-Role-Check lehnt Superuser, `BYPASSRLS`, `CREATEDB`, `CREATEROLE`, Replikationsrechte, `INHERIT` und Mitgliedschaften in anderen Rollen ab. Tabellenbesitz und Migrationen bleiben von der Runtime-Rolle getrennt.
- Die Datenbank-Membership-Lookup wählt eine einzelne Mitgliedschaft oder eine explizit als Standard markierte Mitgliedschaft. Bei mehreren gleichberechtigten Mandanten ohne eindeutige Auswahl wird Zugriff verweigert; `x-umsetzia-tenant` ist nur ein Auswahlwert und wird gegen die DB-Mitgliedschaft geprüft.

**Sicherheitsgrenze:** Benutzer-/Mandanten-GUCs sind interne, vom Server nach Session-Verifikation gesetzte Kontextwerte. RLS schützt vor vergessenen Tenant-Filtern und normalen Anwendungsfehlern; ein Angreifer mit gestohlenen Datenbank-Zugangsdaten könnte eigene GUC-Werte setzen. Deshalb müssen DB-Credentials ausschließlich serverseitig bleiben, mit Minimalrechten betrieben und geschützt werden. RLS ersetzt weder sichere Authentifizierung noch Schutz der Datenbank-Credentials.

Die Migration, Repository-Adapter und RLS-Policies werden zusätzlich in `server/enquiries/postgres.integration.test.ts` gegen PGlite 0.6.3 (eingebettete PostgreSQL-19.0-Engine in WebAssembly) ausgeführt. Zehn Integrationstests prüfen die tatsächliche SQL-Ausführung, FORCE-RLS-Verhalten, Cross-Tenant-Verweigerung, Rollenrechte, Membership-Auflösung, Audit-Rollback und Privilege-Grenzen mit synthetischen Daten. Die separaten Fake-Pool-Tests bleiben schnelle Unit-Tests für Parameter und Transaktionssteuerung. PGlite ist single-connection; parallele Connection-Pool-Semantik und das Verhalten eines gehosteten PostgreSQL-Dienstes sind damit nicht nachgewiesen. Vor Live-Nutzung sind dieselben Negativtests, Backup/Restore und Rollen-/Netzwerkkonfiguration in einer isolierten, vom späteren Anbieter gehosteten PostgreSQL-Instanz zu wiederholen.

### Authentifizierungsgrenze und Neon-Adapter

`NeonManagedAuthSessionVerifier` ist als echter kryptografischer Adapter umgesetzt. Er liest ausschließlich `Authorization: Bearer <JWT>`, lädt Neon Managed Better Auth JWKS serverseitig von `NEON_AUTH_BASE_URL + /.well-known/jwks.json` (injected/configuration value), erlaubt nur `EdDSA`, prüft Signatur, exakten `iss` und `aud`, `sub`, `iat`, `exp`, maximal 16 Minuten Token-Alter und lehnt `banned: true` ab. `jose` übernimmt JWKS-Auswahl, Signaturprüfung und gecachtes Schlüssel-Retrieval. Unbekannte oder ungültige Token fail closed; ein unerreichbarer/fehlerhafter JWKS-Endpunkt wird als Auth-Dependency-Fehler weitergegeben, damit die HTTP-Schicht 503 statt einer falschen Anmeldung ausgibt. Auth-URLs müssen HTTPS sein (HTTP nur für Loopback-Tests) und dürfen keine Credentials, Pfade, Query oder Fragmente enthalten.

Der Neon-Verifier gibt nur `{issuer, subject}` aus. Die Auth-Komposition encodiert diese beiden Werte als JSON-Tupel und fragt damit aktive Datenbank-Mitgliedschaft ab. JWT-`role`- und Organisations-Claims werden ausdrücklich nicht als Umsetzia-Rolle oder Mandant vertraut; `x-umsetzia-tenant` bleibt ein Auswahlwunsch, der in der DB gegen aktive Membership geprüft wird. Owner/Staff/Read-only werden ausschließlich aus `tenant_memberships` geladen.

**Token-Abmeldung/Widerruf:** Dies ist die kurzlebige Neon-Managed-Better-Auth JWT-Verifikation, keine Echtzeit-Session-Introspection. Neon dokumentiert 15-Minuten-JWT-Laufzeiten. Ein bereits ausgestelltes Bearer-JWT kann daher bis zum Ablauf noch gültig sein, selbst wenn die Browser-Sitzung abgemeldet wird. Das Entfernen/Deaktivieren einer Mandantenmitgliedschaft wirkt dagegen beim nächsten Request sofort, da Membership live aus PostgreSQL gelesen wird. Vor Livebetrieb sind Logout-Erwartung, MFA, Sperrung/Benutzerdeaktivierung und gegebenenfalls ein zusätzlicher Session-Revocation-Mechanismus ausdrücklich zu entscheiden und zu testen.

Der Client-Flow ist noch nicht angebunden. Neon beschreibt `authClient.getSession()` als Quelle von `data.session.token`; die SPA muss diesen kurzlebigen Token bei API-Aufrufen als Bearer senden. Cross-Origin Cookie- und Safari-ITP-Konfiguration muss mit der realen Domain getestet werden. Es gibt noch keinen Neon-Auth-Projektwert, keine Auth-SDK-Konfiguration und keine Benutzerregistrierung. `SessionVerifier` bleibt für andere Anbieter austauschbar. Der PostgreSQL-Membership-Adapter unterstützt ausschließlich Owner, Staff und Read-only. Der bestehende Support-Grant ist nur in der synthetischen Anwendungsschicht getestet und wird von den PostgreSQL-RLS-Policies ausdrücklich nicht freigeschaltet.

### Noch nicht verbunden

- Kein Neon-Projekt/Auth-Endpunkt, keine echten Benutzer, kein Auth-Client und keine produktive Session-Konfiguration. Der Neon-EdDSA/JWKS-Verifier ist lokal mit synthetischen Schlüsseln getestet, aber noch nicht gegen ein echtes Neon-JWKS validiert.
- Kein gehosteter PostgreSQL-Server, kein produktiver Pool/Driver, Datenbankprojekt oder Secret wurde bereitgestellt. Die Migration wurde nur lokal in PGlite ausgeführt, nicht bei einem Cloud-Anbieter.
- Kein produktiver Rate-Limiter.
- Die API-Factory ist nicht als Vercel-Route eingebunden.
- Kein öffentliches Intake-Formular, E-Mail-Versand, CRM, Benachrichtigungs-Worker oder Supportzugriff.
- Keine realen Kundendaten, keine dauerhafte Live-Speicherung und keine Verarbeitung personenbezogener Daten.

Run the suite with `npm test` or `npm run test:security`. The production build runs it before Vite compilation.

### Verifizierte Tests (synthetische Umgebung)

- Bestehende Rollenmatrix, Support-Grant-Validierung, Mandantentrennung, CRUD-Rechte und HTTP-Eingabe-/Origin-/Rate-Limit-Regeln.
- Neon Managed Better Auth-Adapter: gültige EdDSA-JWTs, JWKS-Caching, falsche Signatur/Algorithmus/Issuer/Audience, Expired/Future Token, fehlendes Subject, gebannte Nutzer, ungültige Auth-URLs und JWKS-Ausfall; zusätzlich Komposition aus verifiziertem Neon-Subject und DB-Membership.
- Verifizierte Identität + DB-Mitgliedschaft; ungültige Session, manipulierte Mandantenauswahl und nicht unterstützte Rolle fail closed.
- PostgreSQL-Repository: transaktionslokaler Benutzer-/Mandantenkontext, gebundene Tenant-Parameter, atomare Mutation+Audit, Rollback bei Audit-Fehler und Optimistic-Locking-Konflikt; zusätzlich 10 PGlite/PostgreSQL-Engine-Tests für Migration, FORCE RLS, Mandantentrennung und Rollenrechte.
- PostgreSQL-Membership: Prüfung nur aktiver Mitgliedschaften und keine willkürliche Auswahl bei mehreren Mandanten.
- Statische Migrationstests für FORCE RLS, user-/tenantbezogene Policies und restriktive Runtime-Rolle.

## 12. Provider-Entscheidung und Status

Neon ist der vorläufige Adapter-Zielanbieter für einen späteren synthetischen Hosted-Test, nicht ausgewählt oder freigegeben. Die Implementierung des Neon JWT/JWKS-Verifiers reduziert die Integrationsarbeit, ersetzt aber weder ein Neon-Projekt noch DPA-/Subprocessor-/Regionsprüfung, Auth-Konfiguration, echte Schlüssel-/Token-Tests oder Hosted-Postgres/RLS-Tests. `docs/ENQUIRY-PROVIDER-DECISION.md` enthält die aktuelle Kandidatenbewertung und Freigabe-Gates.

## 13. Go-live-Blocker

- [ ] Provider und Verträge freigegeben.
- [ ] EU-/Drittland-Datenflüsse dokumentiert und geprüft.
- [ ] Echter Auth-Provider samt MFA, Session-Widerruf und Rollenmatrix getestet.
- [ ] Migration auf echter PostgreSQL-Version ausgeführt; FORCE RLS und Cross-Tenant-Negativtests direkt gegen die DB bestanden.
- [ ] Backup/restore, Export, Löschung und Aufbewahrung getestet.
- [ ] Abuse-/Spam-/Rate-Limit-Kontrollen getestet.
- [ ] Sichere Logs und Incident-Prozess getestet.
- [ ] Menschliche Freigabe und kein automatischer Versand nachgewiesen.
- [ ] Kundenspezifischer Datenschutzhinweis und AV-Vertrag freigegeben.
- [ ] Vertrag, Supportzeiten und Zuständigkeiten freigegeben.
- [ ] Schriftliche Go-live-Freigabe des Kunden eingeholt.

**Derzeitiger Status:** PostgreSQL-Migration und RLS sind in PGlite/PostgreSQL 19.0 lokal mit synthetischen Testdaten ausgeführt; der Neon-EdDSA/JWKS-Adapter ist mit lokal erzeugten Ed25519-Schlüsseln und einem lokalen Test-JWKS geprüft. Es gibt noch kein Neon-Projekt, keine echte Neon-Schlüssel-/Token-Validierung, keinen Hosted-Postgres-Test, keinen echten Auth-Client, keine echte Session-Widerrufprüfung, keinen produktiven Rate-Limiter, keine deployte Anfrage-API, keine dauerhafte Live-Speicherung und keine Kundendatenverarbeitung.
