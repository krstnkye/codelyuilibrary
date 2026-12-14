DO $$ BEGIN
  CREATE ROLE codely_runtime LOGIN PASSWORD 'qa-runtime-pass';
EXCEPTION WHEN duplicate_object THEN
  ALTER ROLE codely_runtime LOGIN PASSWORD 'qa-runtime-pass';
END $$;
GRANT CONNECT ON DATABASE codely_test TO codely_runtime;
GRANT USAGE ON SCHEMA public TO codely_runtime;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO codely_runtime;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO codely_runtime;
GRANT EXECUTE ON FUNCTION codely_cleanup_abandoned_ai_reservations(timestamptz, integer) TO codely_runtime;
GRANT EXECUTE ON FUNCTION codely_cleanup_expired_idempotency(timestamptz, integer) TO codely_runtime;
GRANT EXECUTE ON FUNCTION codely_ai_usage_admin_summary(date) TO codely_runtime;
