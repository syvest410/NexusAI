-- Umsetzia enquiry persistence foundation (PostgreSQL 15+ recommended).
-- Run with a dedicated migration owner. Runtime traffic must use the restricted
-- umsetzia_app role described in docs/ENQUIRY-SYSTEM-TECHNICAL-ARCHITECTURE.md.

BEGIN;

DO $$
DECLARE app_role RECORD;
BEGIN
  SELECT rolname, rolcanlogin, rolinherit, rolsuper, rolbypassrls, rolcreatedb, rolcreaterole, rolreplication
    INTO app_role
    FROM pg_roles
   WHERE rolname = 'umsetzia_app';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Create the restricted umsetzia_app database role before running this migration.';
  END IF;
  IF NOT app_role.rolcanlogin OR app_role.rolinherit OR app_role.rolsuper
     OR app_role.rolbypassrls OR app_role.rolcreatedb OR app_role.rolcreaterole
     OR app_role.rolreplication THEN
    RAISE EXCEPTION 'umsetzia_app must be LOGIN, NOINHERIT, NOSUPERUSER, NOBYPASSRLS, NOCREATEDB, NOCREATEROLE and NOREPLICATION.';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_auth_members WHERE pg_get_userbyid(member) = 'umsetzia_app') THEN
    RAISE EXCEPTION 'umsetzia_app must not inherit or be able to SET ROLE to any other database role.';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_namespace WHERE nspname = 'umsetzia' AND pg_get_userbyid(nspowner) = 'umsetzia_app') THEN
    RAISE EXCEPTION 'umsetzia_app must not own the umsetzia schema.';
  END IF;
END $$;

CREATE SCHEMA IF NOT EXISTS umsetzia;
REVOKE ALL ON SCHEMA umsetzia FROM PUBLIC;
REVOKE ALL ON SCHEMA umsetzia FROM umsetzia_app;

CREATE TABLE IF NOT EXISTS umsetzia.tenants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name varchar(160) NOT NULL,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS umsetzia.tenant_memberships (
  tenant_id uuid NOT NULL REFERENCES umsetzia.tenants(id) ON DELETE RESTRICT,
  user_id text NOT NULL CHECK (length(user_id) BETWEEN 1 AND 255),
  role text NOT NULL CHECK (role IN ('owner', 'staff', 'readonly')),
  is_active boolean NOT NULL DEFAULT true,
  is_default boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, user_id)
);

CREATE UNIQUE INDEX IF NOT EXISTS tenant_memberships_one_default_per_user
  ON umsetzia.tenant_memberships (user_id)
  WHERE is_active = true AND is_default = true;

CREATE TABLE IF NOT EXISTS umsetzia.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES umsetzia.tenants(id) ON DELETE RESTRICT,
  source text NOT NULL CHECK (source IN ('website', 'manual', 'approved_integration')),
  status text NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'in_review', 'waiting', 'quoted', 'closed', 'spam')),
  name varchar(120),
  email varchar(254),
  phone varchar(40),
  service_requested varchar(120),
  message varchar(4000) NOT NULL,
  area varchar(120),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  closed_at timestamptz,
  CHECK (email IS NOT NULL OR phone IS NOT NULL),
  CHECK (name IS NULL OR length(btrim(name)) > 0),
  CHECK (email IS NULL OR length(btrim(email)) > 0),
  CHECK (phone IS NULL OR length(btrim(phone)) > 0),
  CHECK (length(btrim(message)) > 0)
);

CREATE INDEX IF NOT EXISTS enquiries_tenant_created_idx
  ON umsetzia.enquiries (tenant_id, created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS enquiries_tenant_status_created_idx
  ON umsetzia.enquiries (tenant_id, status, created_at DESC);

CREATE TABLE IF NOT EXISTS umsetzia.enquiry_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES umsetzia.tenants(id) ON DELETE RESTRICT,
  -- Deliberately no FK to enquiries: retain a minimal deletion audit event.
  enquiry_id uuid NOT NULL,
  actor_user_id text NOT NULL,
  event_type text NOT NULL CHECK (event_type IN ('created', 'status_changed', 'deleted')),
  from_value varchar(80),
  to_value varchar(80),
  occurred_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS enquiry_events_tenant_enquiry_idx
  ON umsetzia.enquiry_events (tenant_id, enquiry_id, occurred_at DESC);

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
      FROM pg_class AS c
      INNER JOIN pg_namespace AS n ON n.oid = c.relnamespace
     WHERE n.nspname = 'umsetzia'
       AND c.relname IN ('tenants', 'tenant_memberships', 'enquiries', 'enquiry_events')
       AND pg_get_userbyid(c.relowner) = 'umsetzia_app'
  ) THEN
    RAISE EXCEPTION 'umsetzia_app must not own application tables.';
  END IF;
END $$;

ALTER TABLE umsetzia.tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE umsetzia.tenants FORCE ROW LEVEL SECURITY;
ALTER TABLE umsetzia.tenant_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE umsetzia.tenant_memberships FORCE ROW LEVEL SECURITY;
ALTER TABLE umsetzia.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE umsetzia.enquiries FORCE ROW LEVEL SECURITY;
ALTER TABLE umsetzia.enquiry_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE umsetzia.enquiry_events FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS tenant_memberships_read_self ON umsetzia.tenant_memberships;
CREATE POLICY tenant_memberships_read_self
  ON umsetzia.tenant_memberships FOR SELECT
  USING (user_id = nullif(current_setting('app.user_id', true), ''));

DROP POLICY IF EXISTS tenants_read_membership ON umsetzia.tenants;
CREATE POLICY tenants_read_membership
  ON umsetzia.tenants FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM umsetzia.tenant_memberships AS m
       WHERE m.tenant_id = tenants.id
         AND m.user_id = nullif(current_setting('app.user_id', true), '')
         AND m.is_active = true
    )
  );

DROP POLICY IF EXISTS enquiries_read_member ON umsetzia.enquiries;
CREATE POLICY enquiries_read_member
  ON umsetzia.enquiries FOR SELECT
  USING (
    tenant_id = nullif(current_setting('app.tenant_id', true), '')::uuid
    AND EXISTS (
      SELECT 1 FROM umsetzia.tenant_memberships AS m
       WHERE m.tenant_id = enquiries.tenant_id
         AND m.user_id = nullif(current_setting('app.user_id', true), '')
         AND m.is_active = true
    )
  );

DROP POLICY IF EXISTS enquiries_insert_owner_staff ON umsetzia.enquiries;
CREATE POLICY enquiries_insert_owner_staff
  ON umsetzia.enquiries FOR INSERT
  WITH CHECK (
    tenant_id = nullif(current_setting('app.tenant_id', true), '')::uuid
    AND EXISTS (
      SELECT 1 FROM umsetzia.tenant_memberships AS m
       WHERE m.tenant_id = enquiries.tenant_id
         AND m.user_id = nullif(current_setting('app.user_id', true), '')
         AND m.is_active = true
         AND m.role IN ('owner', 'staff')
    )
  );

DROP POLICY IF EXISTS enquiries_update_owner_staff ON umsetzia.enquiries;
CREATE POLICY enquiries_update_owner_staff
  ON umsetzia.enquiries FOR UPDATE
  USING (
    tenant_id = nullif(current_setting('app.tenant_id', true), '')::uuid
    AND EXISTS (
      SELECT 1 FROM umsetzia.tenant_memberships AS m
       WHERE m.tenant_id = enquiries.tenant_id
         AND m.user_id = nullif(current_setting('app.user_id', true), '')
         AND m.is_active = true
         AND m.role IN ('owner', 'staff')
    )
  )
  WITH CHECK (
    tenant_id = nullif(current_setting('app.tenant_id', true), '')::uuid
    AND EXISTS (
      SELECT 1 FROM umsetzia.tenant_memberships AS m
       WHERE m.tenant_id = enquiries.tenant_id
         AND m.user_id = nullif(current_setting('app.user_id', true), '')
         AND m.is_active = true
         AND m.role IN ('owner', 'staff')
    )
  );

DROP POLICY IF EXISTS enquiries_delete_owner ON umsetzia.enquiries;
CREATE POLICY enquiries_delete_owner
  ON umsetzia.enquiries FOR DELETE
  USING (
    tenant_id = nullif(current_setting('app.tenant_id', true), '')::uuid
    AND EXISTS (
      SELECT 1 FROM umsetzia.tenant_memberships AS m
       WHERE m.tenant_id = enquiries.tenant_id
         AND m.user_id = nullif(current_setting('app.user_id', true), '')
         AND m.is_active = true
         AND m.role = 'owner'
    )
  );

DROP POLICY IF EXISTS enquiry_events_read_member ON umsetzia.enquiry_events;
CREATE POLICY enquiry_events_read_member
  ON umsetzia.enquiry_events FOR SELECT
  USING (
    tenant_id = nullif(current_setting('app.tenant_id', true), '')::uuid
    AND EXISTS (
      SELECT 1 FROM umsetzia.tenant_memberships AS m
       WHERE m.tenant_id = enquiry_events.tenant_id
         AND m.user_id = nullif(current_setting('app.user_id', true), '')
         AND m.is_active = true
    )
  );

DROP POLICY IF EXISTS enquiry_events_insert_actor ON umsetzia.enquiry_events;
CREATE POLICY enquiry_events_insert_actor
  ON umsetzia.enquiry_events FOR INSERT
  WITH CHECK (
    tenant_id = nullif(current_setting('app.tenant_id', true), '')::uuid
    AND actor_user_id = nullif(current_setting('app.user_id', true), '')
    AND EXISTS (
      SELECT 1 FROM umsetzia.tenant_memberships AS m
       WHERE m.tenant_id = enquiry_events.tenant_id
         AND m.user_id = nullif(current_setting('app.user_id', true), '')
         AND m.is_active = true
         AND (
           (event_type IN ('created', 'status_changed') AND m.role IN ('owner', 'staff'))
           OR (event_type = 'deleted' AND m.role = 'owner')
         )
    )
  );

REVOKE ALL ON umsetzia.tenants, umsetzia.tenant_memberships, umsetzia.enquiries, umsetzia.enquiry_events FROM PUBLIC;
REVOKE ALL ON umsetzia.tenants, umsetzia.tenant_memberships, umsetzia.enquiries, umsetzia.enquiry_events FROM umsetzia_app;
GRANT USAGE ON SCHEMA umsetzia TO umsetzia_app;
GRANT SELECT ON umsetzia.tenants, umsetzia.tenant_memberships TO umsetzia_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON umsetzia.enquiries TO umsetzia_app;
GRANT SELECT, INSERT ON umsetzia.enquiry_events TO umsetzia_app;

COMMIT;
