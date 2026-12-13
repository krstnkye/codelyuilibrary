-- Codely Milestone 3.6B PostgreSQL foundation.
-- Apply with a least-privilege migration role. Application startup must only verify this version.
BEGIN;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS codely_schema_migrations (
  version integer PRIMARY KEY CHECK (version > 0),
  name text NOT NULL,
  checksum text NOT NULL,
  applied_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS codely_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  name text NOT NULL DEFAULT '',
  avatar text NOT NULL DEFAULT '',
  role text NOT NULL CHECK (role IN ('user','admin')),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('pending','active','rejected')),
  password_hash text NOT NULL,
  session_version integer NOT NULL DEFAULT 1 CHECK (session_version > 0),
  disabled boolean NOT NULL DEFAULT false,
  must_change_password boolean NOT NULL DEFAULT false,
  access_expires_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  last_login_at timestamptz,
  CONSTRAINT codely_accounts_email_normalized CHECK (email = lower(btrim(email)))
);
CREATE UNIQUE INDEX IF NOT EXISTS codely_accounts_email_unique ON codely_accounts (lower(email));

CREATE TABLE IF NOT EXISTS codely_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES codely_accounts(id) ON DELETE CASCADE,
  token_hash text NOT NULL UNIQUE CHECK (token_hash ~ '^[0-9a-f]{64}$'),
  csrf_hash text CHECK (csrf_hash IS NULL OR csrf_hash ~ '^[0-9a-f]{64}$'),
  role text NOT NULL CHECK (role IN ('user','admin')),
  session_version integer NOT NULL CHECK (session_version > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz,
  device_label text NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS codely_sessions_account_active ON codely_sessions(account_id, expires_at) WHERE revoked_at IS NULL;

CREATE TABLE IF NOT EXISTS codely_auth_throttle (
  scope_hash text PRIMARY KEY,
  failure_count integer NOT NULL DEFAULT 0 CHECK (failure_count >= 0),
  lock_count integer NOT NULL DEFAULT 0 CHECK (lock_count >= 0),
  locked_until timestamptz,
  window_started_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS codely_account_settings (
  account_id uuid PRIMARY KEY REFERENCES codely_accounts(id) ON DELETE CASCADE,
  settings jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(settings) = 'object'),
  revision bigint NOT NULL DEFAULT 1 CHECK (revision > 0),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS codely_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES codely_accounts(id) ON DELETE CASCADE,
  revision bigint NOT NULL DEFAULT 1 CHECK (revision > 0),
  archived boolean NOT NULL DEFAULT false,
  document jsonb NOT NULL CHECK (jsonb_typeof(document) = 'object'),
  brain jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(brain) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS codely_projects_owner_updated ON codely_projects(owner_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS codely_project_revisions (
  project_id uuid NOT NULL REFERENCES codely_projects(id) ON DELETE CASCADE,
  revision bigint NOT NULL CHECK (revision > 0),
  document jsonb NOT NULL CHECK (jsonb_typeof(document) = 'object'),
  brain jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(brain) = 'object'),
  label text NOT NULL DEFAULT 'Saved revision',
  created_by uuid NOT NULL REFERENCES codely_accounts(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (project_id, revision)
);

CREATE TABLE IF NOT EXISTS codely_favorites (
  account_id uuid NOT NULL REFERENCES codely_accounts(id) ON DELETE CASCADE,
  resource_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (account_id, resource_id)
);

CREATE TABLE IF NOT EXISTS codely_collections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES codely_accounts(id) ON DELETE CASCADE,
  name text NOT NULL CHECK (length(btrim(name)) BETWEEN 1 AND 120),
  description text NOT NULL DEFAULT '',
  revision bigint NOT NULL DEFAULT 1 CHECK (revision > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS codely_collections_account_updated ON codely_collections(account_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS codely_collection_items (
  collection_id uuid NOT NULL REFERENCES codely_collections(id) ON DELETE CASCADE,
  resource_id text NOT NULL,
  position integer NOT NULL DEFAULT 0 CHECK (position >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (collection_id, resource_id)
);

CREATE TABLE IF NOT EXISTS codely_brand_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES codely_accounts(id) ON DELETE CASCADE,
  revision bigint NOT NULL DEFAULT 1 CHECK (revision > 0),
  profile jsonb NOT NULL CHECK (jsonb_typeof(profile) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS codely_brand_profiles_account ON codely_brand_profiles(account_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS codely_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES codely_accounts(id) ON DELETE CASCADE,
  project_id uuid REFERENCES codely_projects(id) ON DELETE SET NULL,
  storage_key text NOT NULL UNIQUE,
  original_name text NOT NULL,
  media_type text NOT NULL,
  byte_size bigint NOT NULL CHECK (byte_size >= 0),
  sha256 text NOT NULL CHECK (sha256 ~ '^[0-9a-f]{64}$'),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  deleted_at timestamptz
);
CREATE INDEX IF NOT EXISTS codely_assets_account_created ON codely_assets(account_id, created_at DESC) WHERE deleted_at IS NULL;

CREATE TABLE IF NOT EXISTS codely_ai_usage_ledger (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES codely_accounts(id) ON DELETE CASCADE,
  request_id uuid NOT NULL,
  surface text NOT NULL CHECK (surface IN ('ask-codely','ai-studio','project-tool')),
  status text NOT NULL CHECK (status IN ('reserved','committed','released','failed')),
  request_units integer NOT NULL DEFAULT 1 CHECK (request_units > 0),
  provider text,
  model text,
  provider_metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(provider_metadata) = 'object'),
  reserved_at timestamptz NOT NULL DEFAULT now(),
  finalized_at timestamptz,
  UNIQUE (account_id, request_id)
);
CREATE INDEX IF NOT EXISTS codely_ai_usage_account_time ON codely_ai_usage_ledger(account_id, reserved_at DESC);

CREATE TABLE IF NOT EXISTS codely_idempotency (
  account_id uuid NOT NULL REFERENCES codely_accounts(id) ON DELETE CASCADE,
  operation text NOT NULL,
  idempotency_key text NOT NULL,
  request_hash text NOT NULL CHECK (request_hash ~ '^[0-9a-f]{64}$'),
  status text NOT NULL CHECK (status IN ('processing','completed','failed')),
  response_status integer,
  response_body jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  PRIMARY KEY (account_id, operation, idempotency_key)
);
CREATE INDEX IF NOT EXISTS codely_idempotency_expiry ON codely_idempotency(expires_at);

-- Application roles receive grants during environment provisioning, never from browser code.
-- Tenant ownership is always included in application queries. Optional provider-managed RLS can
-- additionally set `codely.account_id` per transaction and enable the policies below.
ALTER TABLE codely_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE codely_project_revisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE codely_account_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE codely_favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE codely_collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE codely_collection_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE codely_brand_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE codely_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE codely_ai_usage_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE codely_idempotency ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS codely_projects_owner ON codely_projects;
CREATE POLICY codely_projects_owner ON codely_projects USING (owner_id = nullif(current_setting('codely.account_id', true), '')::uuid) WITH CHECK (owner_id = nullif(current_setting('codely.account_id', true), '')::uuid);
DROP POLICY IF EXISTS codely_project_revisions_owner ON codely_project_revisions;
CREATE POLICY codely_project_revisions_owner ON codely_project_revisions USING (EXISTS (SELECT 1 FROM codely_projects p WHERE p.id = project_id AND p.owner_id = nullif(current_setting('codely.account_id', true), '')::uuid)) WITH CHECK (created_by = nullif(current_setting('codely.account_id', true), '')::uuid AND EXISTS (SELECT 1 FROM codely_projects p WHERE p.id = project_id AND p.owner_id = nullif(current_setting('codely.account_id', true), '')::uuid));
DROP POLICY IF EXISTS codely_settings_owner ON codely_account_settings;
CREATE POLICY codely_settings_owner ON codely_account_settings USING (account_id = nullif(current_setting('codely.account_id', true), '')::uuid) WITH CHECK (account_id = nullif(current_setting('codely.account_id', true), '')::uuid);
DROP POLICY IF EXISTS codely_favorites_owner ON codely_favorites;
CREATE POLICY codely_favorites_owner ON codely_favorites USING (account_id = nullif(current_setting('codely.account_id', true), '')::uuid) WITH CHECK (account_id = nullif(current_setting('codely.account_id', true), '')::uuid);
DROP POLICY IF EXISTS codely_collections_owner ON codely_collections;
CREATE POLICY codely_collections_owner ON codely_collections USING (account_id = nullif(current_setting('codely.account_id', true), '')::uuid) WITH CHECK (account_id = nullif(current_setting('codely.account_id', true), '')::uuid);
DROP POLICY IF EXISTS codely_collection_items_owner ON codely_collection_items;
CREATE POLICY codely_collection_items_owner ON codely_collection_items USING (EXISTS (SELECT 1 FROM codely_collections c WHERE c.id = collection_id AND c.account_id = nullif(current_setting('codely.account_id', true), '')::uuid)) WITH CHECK (EXISTS (SELECT 1 FROM codely_collections c WHERE c.id = collection_id AND c.account_id = nullif(current_setting('codely.account_id', true), '')::uuid));
DROP POLICY IF EXISTS codely_brands_owner ON codely_brand_profiles;
CREATE POLICY codely_brands_owner ON codely_brand_profiles USING (account_id = nullif(current_setting('codely.account_id', true), '')::uuid) WITH CHECK (account_id = nullif(current_setting('codely.account_id', true), '')::uuid);
DROP POLICY IF EXISTS codely_assets_owner ON codely_assets;
CREATE POLICY codely_assets_owner ON codely_assets USING (account_id = nullif(current_setting('codely.account_id', true), '')::uuid) WITH CHECK (account_id = nullif(current_setting('codely.account_id', true), '')::uuid);
DROP POLICY IF EXISTS codely_ai_usage_owner ON codely_ai_usage_ledger;
CREATE POLICY codely_ai_usage_owner ON codely_ai_usage_ledger USING (account_id = nullif(current_setting('codely.account_id', true), '')::uuid) WITH CHECK (account_id = nullif(current_setting('codely.account_id', true), '')::uuid);
DROP POLICY IF EXISTS codely_idempotency_owner ON codely_idempotency;
CREATE POLICY codely_idempotency_owner ON codely_idempotency USING (account_id = nullif(current_setting('codely.account_id', true), '')::uuid) WITH CHECK (account_id = nullif(current_setting('codely.account_id', true), '')::uuid);

INSERT INTO codely_schema_migrations(version, name, checksum)
VALUES (1, 'codely_foundation', '693c01ff1ed60fcdfe959c37e34c99e3cfcc76aeaedbc92b0ce5af8cd29f2939')
ON CONFLICT (version) DO NOTHING;

COMMIT;
