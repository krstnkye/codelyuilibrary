-- Preserve the existing Codely JSON authentication semantics in PostgreSQL.
BEGIN;

ALTER TABLE codely_accounts ALTER COLUMN password_hash DROP NOT NULL;
ALTER TABLE codely_accounts ADD COLUMN IF NOT EXISTS payment_confirmed boolean NOT NULL DEFAULT false;
ALTER TABLE codely_accounts ADD COLUMN IF NOT EXISTS approved_at timestamptz;
ALTER TABLE codely_accounts ADD COLUMN IF NOT EXISTS approved_by text;
ALTER TABLE codely_accounts ADD COLUMN IF NOT EXISTS temp_expires_at timestamptz;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'codely_auth_throttle_scope_hash_format') THEN
    ALTER TABLE codely_auth_throttle
      ADD CONSTRAINT codely_auth_throttle_scope_hash_format CHECK (scope_hash ~ '^[0-9a-f]{64}$') NOT VALID;
  END IF;
END $$;
ALTER TABLE codely_auth_throttle VALIDATE CONSTRAINT codely_auth_throttle_scope_hash_format;

INSERT INTO codely_schema_migrations(version, name, checksum)
VALUES (2, 'auth_compatibility', '9b30372ebb73624070ddd1933b46113210b9bfc6f4ecdb141dad7b4f9ab82e7c')
ON CONFLICT (version) DO NOTHING;

COMMIT;
