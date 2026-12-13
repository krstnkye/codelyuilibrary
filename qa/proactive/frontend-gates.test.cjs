'use strict';
const test = require('node:test');

// Browser gates are intentionally TODO until a relevant implementation checkpoint
// is supplied. They must be replaced with real browser assertions, not selectors-only checks.
for (const name of [
  'sidebar is closed by default after successful login',
  'authenticated homepage uses the full available width',
  'SYNC-001 reload acknowledgement clears stale local-dirty state',
  'Admin Console search and paging have no 320/360px overflow',
  'Code Check & Fix legacy and canonical routes remain compatible',
  'About page reuses the official login mascot asset and behavior',
  'expanded component inventory counts only approved components',
  'reduced-motion defects have normal and reduced preference coverage'
]) test.todo(name);