# Umsetzia — PostgreSQL integration test plan

**Status:** Initial SQL/RLS integration suite now runs against PGlite 0.6.3, an embedded PostgreSQL 19.0 engine compiled to WebAssembly. This validates PostgreSQL SQL/policy behaviour locally but is not a managed-provider test or a substitute for provider-hosted integration checks.
**Scope:** Synthetic tenants, synthetic users and synthetic enquiries only.

## Completed local engine validation

PGlite is an embedded WebAssembly build of PostgreSQL for Node.js and supports in-memory databases for CI/testing. Its current upstream API documents a single-user/single-connection limitation; this is why the suite does not claim to validate connection-pool concurrency. See https://pglite.dev/docs/about and https://github.com/electric-sql/pglite.

`server/enquiries/postgres.integration.test.ts` creates a fresh in-memory PostgreSQL engine, applies the real migration, creates a restricted runtime role, seeds synthetic tenants/users/enquiries and runs the actual `PostgresEnquiryRepository` / `PostgresTenantMembershipStore` against PostgreSQL. Ten integration tests pass:

- Migration application and `FORCE ROW LEVEL SECURITY` on all four tables; runtime-role attributes and table ownership.
- Fail-closed reads/writes without user/tenant context.
- Cross-tenant reads denied even when the caller selects another tenant.
- Active database membership lookup and server-side authenticator composition.
- Staff create/update vs read-only and delete restrictions.
- Owner deletion and append-only audit access.
- Tenant reassignment and forged audit actor rejected by RLS.
- Audit-trigger failure rolls back the underlying enquiry insert.
- Runtime role cannot escalate to the migration role or create schema objects.

The embedded engine is single-connection. Connection-pool concurrency, hosted PostgreSQL configuration, provider backup/restore and provider-specific roles/network controls remain open. The local integration suite does not connect to Neon, Supabase or any external service.

## Preconditions for a later hosted-provider test

- Use a disposable PostgreSQL 15+ database in a non-production environment.
- Create a dedicated migration owner and a separate `umsetzia_app` login role (for example: `CREATE ROLE umsetzia_app LOGIN NOINHERIT NOSUPERUSER NOBYPASSRLS NOCREATEDB NOCREATEROLE NOREPLICATION;`). Set its credential through the provider's secret manager, never in the repository. The runtime role must not be a member of another role.
- The migration creates the dedicated `umsetzia` schema; `umsetzia_app` must not own the schema/tables and must have only the grants in the migration. Membership provisioning is an operator-controlled task, not exposed to the runtime API.
- Never use production/customer credentials or data.
- Record server version, migration SHA, role attributes and test date.

## Test fixture

Create two tenants, two owners, one staff member, one read-only member and two sample enquiries in the `umsetzia` schema. Give one user memberships in both tenants, with one explicit default. No support role is inserted: the current PostgreSQL RLS migration intentionally does not grant Umsetzia support access.

## Additional tests still required against a disposable hosted-provider instance

1. Apply `001_initial_enquiry_schema.sql` as the migration owner; verify all objects and indexes are present.
2. Connect as `umsetzia_app`; inspect `pg_class.relrowsecurity` and `relforcerowsecurity` for `umsetzia.tenants`, `umsetzia.tenant_memberships`, `umsetzia.enquiries` and `umsetzia.enquiry_events`.
3. No app context: queries return no tenant data, and inserts/updates/deletes fail.
4. User A + Tenant A context: only Tenant A memberships and enquiries are visible.
5. Change only `app.tenant_id` to Tenant B while retaining User A: Tenant B rows remain invisible unless User A has an active Tenant B membership.
6. User A + Tenant B with no membership: all tenant data is invisible; create/update/delete fail.
7. Suspended tenant or inactive membership: no access.
8. Read-only membership: SELECT succeeds; INSERT, UPDATE, DELETE and audit INSERT fail.
9. Staff membership: INSERT and permitted UPDATE succeed; DELETE and deleted audit event fail.
10. Owner membership: INSERT, UPDATE, DELETE succeed, with append-only audit events in the same transaction.
11. Attempt to change `tenant_id` during UPDATE: RLS rejects it.
12. Attempt to forge `actor_user_id` or write a deleted event as Staff: RLS rejects it.
13. Roll back after an audit insert failure: enquiry mutation is also rolled back.
14. Parallel transactions using one pooled connection never reuse another request's user/tenant context.
15. Cross-tenant UUID guessing returns no rows and causes no distinguishable disclosure.
16. Verify runtime DB role cannot `SET ROLE`, alter policies, disable RLS, truncate tables, create objects or read ungranted schemas.
17. Run backup and restore, export and retention/deletion tests in a disposable environment.

## Evidence required

- Raw test output with connection strings and secrets removed.
- SQL role/privilege and RLS verification output.
- Migration checksum and server version.
- Test report identifying every pass, fail and deferred case.
- Independent review of policy semantics and operational configuration.

A successful fake-pool unit test or static SQL assertion is not a substitute for this plan. No production service may be connected until all required tests pass and provider/privacy approvals are documented.
