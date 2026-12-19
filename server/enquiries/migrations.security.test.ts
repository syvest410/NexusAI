import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const migrationUrl = new URL('./migrations/001_initial_enquiry_schema.sql', import.meta.url);
const migration = await readFile(migrationUrl, 'utf8');

test('database migration forces RLS on every tenant-bearing table', () => {
  for (const table of ['tenants', 'tenant_memberships', 'enquiries', 'enquiry_events']) {
    assert.match(migration, new RegExp(`ALTER TABLE umsetzia\\.${table} ENABLE ROW LEVEL SECURITY`, 'i'));
    assert.match(migration, new RegExp(`ALTER TABLE umsetzia\\.${table} FORCE ROW LEVEL SECURITY`, 'i'));
  }
});

test('enquiry policies scope by transaction user and tenant and enforce role-specific writes', () => {
  assert.match(migration, /current_setting\('app\.user_id', true\)/);
  assert.match(migration, /current_setting\('app\.tenant_id', true\)/);
  assert.match(migration, /m\.role IN \('owner', 'staff'\)/);
  assert.match(migration, /m\.role = 'owner'/);
  assert.match(migration, /actor_user_id = nullif\(current_setting\('app\.user_id', true\), ''\)/);
});

test('runtime database role is rejected if superuser or RLS-bypass capable', () => {
  assert.match(migration, /app_role\.rolsuper/);
  assert.match(migration, /app_role\.rolbypassrls/);
  assert.match(migration, /app_role\.rolinherit/);
  assert.match(migration, /pg_auth_members WHERE pg_get_userbyid\(member\) = 'umsetzia_app'/);
  assert.match(migration, /pg_get_userbyid\(nspowner\) = 'umsetzia_app'/);
  assert.match(migration, /pg_get_userbyid\(c\.relowner\) = 'umsetzia_app'/);
  assert.match(migration, /umsetzia_app must not own application tables/);
  assert.match(migration, /REVOKE ALL ON SCHEMA umsetzia FROM PUBLIC/);
  assert.match(migration, /REVOKE ALL ON SCHEMA umsetzia FROM umsetzia_app/);
  assert.match(migration, /REVOKE ALL ON .*umsetzia[.]enquiry_events FROM umsetzia_app/);
  assert.match(migration, /NOSUPERUSER, NOBYPASSRLS/);
});
