-- Restart-safe AI dispatch identity, bounded cleanup and operator usage reporting.
BEGIN;

ALTER TABLE codely_idempotency ADD COLUMN IF NOT EXISTS dispatch_started_at timestamptz;
CREATE INDEX IF NOT EXISTS codely_idempotency_ambiguous
  ON codely_idempotency(expires_at)
  WHERE status = 'processing' AND dispatch_started_at IS NOT NULL;

CREATE OR REPLACE FUNCTION codely_cleanup_abandoned_ai_reservations(p_before timestamptz, p_limit integer)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
DECLARE released_count integer;
BEGIN
  IF p_before IS NULL OR p_before >= now() THEN RAISE EXCEPTION 'cleanup cutoff must be in the past'; END IF;
  IF p_limit IS NULL OR p_limit < 1 OR p_limit > 10000 THEN RAISE EXCEPTION 'cleanup limit is invalid'; END IF;
  WITH candidates AS (
    SELECT id FROM public.codely_ai_usage_ledger
    WHERE status = 'reserved' AND reserved_at < p_before
    ORDER BY reserved_at
    FOR UPDATE SKIP LOCKED
    LIMIT p_limit
  ), released AS (
    UPDATE public.codely_ai_usage_ledger AS ledger
    SET status='released', finalized_at=now(), provider_metadata=provider_metadata || '{"recovery":"operator-cleanup"}'::jsonb
    FROM candidates WHERE ledger.id=candidates.id
    RETURNING 1
  ) SELECT count(*)::integer INTO released_count FROM released;
  RETURN released_count;
END;
$$;

CREATE OR REPLACE FUNCTION codely_cleanup_expired_idempotency(p_before timestamptz, p_limit integer)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
DECLARE removed_count integer;
BEGIN
  IF p_before IS NULL OR p_before >= now() THEN RAISE EXCEPTION 'cleanup cutoff must be in the past'; END IF;
  IF p_limit IS NULL OR p_limit < 1 OR p_limit > 10000 THEN RAISE EXCEPTION 'cleanup limit is invalid'; END IF;
  WITH candidates AS (
    SELECT account_id, operation, idempotency_key FROM public.codely_idempotency
    WHERE expires_at < p_before AND (status IN ('completed','failed') OR dispatch_started_at IS NULL)
    ORDER BY expires_at
    FOR UPDATE SKIP LOCKED
    LIMIT p_limit
  ), removed AS (
    DELETE FROM public.codely_idempotency AS item USING candidates
    WHERE item.account_id=candidates.account_id AND item.operation=candidates.operation AND item.idempotency_key=candidates.idempotency_key
    RETURNING 1
  ) SELECT count(*)::integer INTO removed_count FROM removed;
  RETURN removed_count;
END;
$$;

CREATE OR REPLACE FUNCTION codely_ai_usage_admin_summary(p_day date)
RETURNS TABLE(reserved bigint, committed bigint, failed bigint, released bigint, request_units bigint, accounts bigint)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
  SELECT
    count(*) FILTER (WHERE status='reserved'),
    count(*) FILTER (WHERE status='committed'),
    count(*) FILTER (WHERE status='failed'),
    count(*) FILTER (WHERE status='released'),
    coalesce(sum(request_units) FILTER (WHERE status IN ('reserved','committed','failed')),0),
    count(DISTINCT account_id) FILTER (WHERE status IN ('reserved','committed','failed'))
  FROM public.codely_ai_usage_ledger
  WHERE reserved_at >= p_day AND reserved_at < (p_day + 1);
$$;

REVOKE ALL ON FUNCTION codely_cleanup_abandoned_ai_reservations(timestamptz, integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION codely_cleanup_expired_idempotency(timestamptz, integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION codely_ai_usage_admin_summary(date) FROM PUBLIC;

INSERT INTO codely_schema_migrations(version, name, checksum)
VALUES (3, 'ai_recovery', 'b06de9f9f9f96e72597550aada642080da23c79006915881a6cfa5f2e2d3a5eb')
ON CONFLICT (version) DO NOTHING;

COMMIT;
