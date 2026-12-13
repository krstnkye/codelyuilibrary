/* Live Project Core parity acceptance. Synthetic PostgreSQL database only. */
'use strict';
const assert = require('node:assert/strict');
const { Pool } = require('pg');
const { createPostgresProjectRepository } = require('../../server/persistence/postgres.js');
const { project } = require('./fixtures/synthetic.js');

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL is required');
const alice = '11111111-1111-4111-8111-111111111111';
const bob = '22222222-2222-4222-8222-222222222222';
const poolA = new Pool({ connectionString: url });
const poolB = new Pool({ connectionString: url });

(async () => {
  await poolA.query("INSERT INTO codely_accounts(id,email,name,role,password_hash) VALUES($1,'alice-core@qa.invalid','Alice','user','x'),($2,'bob-core@qa.invalid','Bob','user','x') ON CONFLICT(id) DO NOTHING", [alice, bob]);
  const a = createPostgresProjectRepository(poolA), b = createPostgresProjectRepository(poolB);
  const created = await a.create(alice, project('Core A'));
  const saved = await b.save(alice, created.id, 1, project('Core B'), 'edit');
  assert.equal(saved.revision, 2);
  assert.equal((await a.getRevision(alice, created.id, 1)).project.name, 'Core A');
  assert.equal((await b.restoreRevision(alice, created.id, 2, 1)).revision, 3);
  const duplicate = await a.duplicate(alice, created.id, 3, 'Copy');
  assert.equal(duplicate.revision, 1);
  const brain = { objectives: ['Launch'], brand: { name: 'Northstar', voice: 'Direct', values: ['clarity'] }, audience: { summary: 'Founders', segments: [], needs: [] }, architecture: { primaryAction: 'Call' }, design: { preferences: ['editorial'] }, approvedContent: [], technical: { platforms: ['html'], requirements: [] }, selectedResources: [] };
  assert.equal((await b.updateBrain(alice, created.id, 3, brain)).revision, 4);
  assert.match((await a.projectContext(alice, created.id)).text, /Northstar|Launch/);
  assert.equal((await a.clearBrain(alice, created.id, 4)).revision, 5);
  assert.equal((await b.setArchived(alice, created.id, 5, true)).archived, true);
  assert.equal((await a.list(alice, false)).some(x => x.id === created.id), false);
  assert.equal((await a.list(alice, true)).some(x => x.id === created.id), true);
  await assert.rejects(a.save(alice, created.id, 6, project('blocked')), error => error.code === 'project_archived');
  assert.equal((await a.setArchived(alice, created.id, 6, false)).archived, false);
  await assert.rejects(b.save(alice, created.id, 5, project('stale')), error => error.code === 'revision_conflict');
  assert.equal(await a.get(bob, created.id), null);
  assert.equal((await a.list(bob, true)).some(x => x.id === created.id), false);
  console.log(JSON.stringify({ status: 'passed', projectId: created.id, duplicateId: duplicate.id }));
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => Promise.all([poolA.end(), poolB.end()]));