'use strict';
const test = require('node:test');

// These gates describe work that is not yet application-wide PostgreSQL wiring.
// They remain visible instead of being represented by mocked success.
for (const name of [
  'two independently running application instances share account and project state',
  'complete authentication and session lifecycle uses PostgreSQL repositories',
  'private asset upload and authenticated binary retrieval',
  'durable AI usage recovery after process interruption and restart',
  'idempotency recovery for abandoned processing claims',
  'live TLS certificate and hostname verification',
  'injected transaction failure rolls back every repository mutation',
  'database outage followed by application restart recovers without JSON substitution'
]) test.todo(name);

test('future PostgreSQL application gates require explicit opt-in', () => {
  if (process.env.CODELY_APP_POSTGRES_ACCEPTANCE !== '1') return;
  throw new Error('Application-wide PostgreSQL acceptance is not implemented at this checkpoint.');
});