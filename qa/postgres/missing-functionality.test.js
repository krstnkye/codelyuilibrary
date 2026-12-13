'use strict';

const test = require('node:test');

// Intentionally pending: these are not acceptance claims. Replace each TODO only
// after concrete production implementation and live PostgreSQL evidence exists.
for (const name of [
  'account HTTP wiring',
  'durable session HTTP wiring',
  'authentication throttle HTTP wiring',
  'application-wide PostgreSQL repository selection',
  'live migration checksum verification',
  'live TLS certificate and hostname verification',
  'two running application instances sharing PostgreSQL',
  'personalization repositories',
  'private asset repository and storage authorization',
  'AI usage ledger repository and reservation lifecycle',
  'idempotency repository and replay semantics'
]) test.todo(name);
