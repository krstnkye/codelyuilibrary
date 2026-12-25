'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const Loader = require('../runtime-loader.js');

test('every published chunk hydrates the real index with the same source as eager recipes', async () => {
  const window = {};
  require('node:vm').runInNewContext(fs.readFileSync(path.join(__dirname, '../data/runtime-index.js'), 'utf8'), { window });
  const eager = require('./helpers.js').loadRecipes().list;
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../recipe-accessibility.js'), 'utf8'), { window: { CL_R: eager } });
  const registry = require('../core/registry.js');
  const store = Loader.createStore(window.CL_R, { fetch: async url => response(require('../' + url)) });
  await Promise.all(window.CL_R.map(recipe => store.loadRecipe(recipe._id)));
  assert.equal(Object.keys(store.loadedCategories).length, 57);
  assert.equal(window.CL_R.length, 2186);
  assert.equal(eager.length, window.CL_R.length);
  for (const recipe of eager) {
    const loaded = store.byId[registry.rid(recipe)];
    assert.equal(loaded.h, recipe.h, loaded._id);
    assert.equal(loaded.css, recipe.css || '', loaded._id);
    assert.equal(loaded.js, recipe.js || '', loaded._id);
  }
});

test('a malformed source cannot mark an incomplete category ready', async () => {
  const store = Loader.createStore(metadata(), { fetch: async () => response([source('alpha'), { id: 'beta' }]) });
  await assert.rejects(store.loadRecipe('beta'), /Invalid source/);
  assert.equal(store.isLoaded('alpha'), false);
});

function metadata() {
  return [
    { _id: 'alpha', n: 'Alpha', c: 'buttons', _chunk: 'buttons' },
    { _id: 'beta', n: 'Beta', c: 'buttons', _chunk: 'buttons' },
    { _id: 'gamma', n: 'Gamma', c: 'cards', _chunk: 'cards' }
  ];
}

function source(id, values) {
  return Object.assign({ id, h: '<button>' + id + '</button>', css: '.' + id + '{}', js: '', s: '.' + id, p: 'center' }, values);
}

function response(body, ok = true, status = 200) {
  return { ok, status, json: async () => body };
}

test('unknown component rejects before the loader requests a chunk', async () => {
  let calls = 0;
  const store = Loader.createStore(metadata(), { fetch: async () => { calls += 1; } });
  await assert.rejects(store.loadRecipe('missing'), /Unknown component/);
  assert.equal(calls, 0);
});

test('concurrent recipe loads in one category share one request and hydrate real source', async () => {
  let calls = 0;
  const store = Loader.createStore(metadata(), { fetch: async () => {
    calls += 1;
    await new Promise(resolve => setTimeout(resolve, 5));
    return response([source('alpha'), source('beta')]);
  } });
  const [alpha, beta] = await Promise.all([store.loadRecipe('alpha'), store.loadRecipe('beta')]);
  assert.equal(calls, 1);
  assert.equal(alpha.html, '<button>alpha</button>');
  assert.equal(alpha.css, '.alpha{}');
  assert.equal(alpha.js, '');
  assert.equal(alpha.s, '.alpha');
  assert.equal(alpha.p, 'center');
  assert.equal(alpha._loaded, true);
  assert.equal(beta._loaded, true);
  assert.equal(store.isLoaded('alpha'), true);
  assert.equal(store.loadedCategories.buttons, true);
});

test('category loading hydrates every valid source in the requested category', async () => {
  const store = Loader.createStore(metadata(), { fetch: async () => response([source('alpha'), source('beta')]) });
  await store.loadCategory('buttons');
  assert.equal(store.isLoaded('alpha'), true);
  assert.equal(store.isLoaded('beta'), true);
  assert.equal(store.isLoaded('gamma'), false);
});

test('HTTP and malformed chunk failures do not mark a category loaded and can be retried', async () => {
  let attempt = 0;
  const store = Loader.createStore(metadata(), { fetch: async () => {
    attempt += 1;
    if (attempt === 1) return response(null, false, 503);
    if (attempt === 2) return response({ nope: true });
    return response([source('alpha'), source('beta')]);
  } });
  await assert.rejects(store.loadCategory('buttons'), /503/);
  assert.equal(store.loadedCategories.buttons, undefined);
  await assert.rejects(store.loadCategory('buttons'), /must be an array/);
  assert.equal(store.loadedCategories.buttons, undefined);
  await store.loadCategory('buttons');
  assert.equal(attempt, 3);
  assert.equal(store.loadedCategories.buttons, true);
});

test('a chunk missing the requested recipe rejects instead of returning metadata only', async () => {
  const store = Loader.createStore(metadata(), { fetch: async () => response([source('beta')]) });
  await assert.rejects(store.loadRecipe('alpha'), /did not contain component alpha/);
  assert.equal(store.isLoaded('alpha'), false);
});

test('unknown and wrong-category source IDs reject atomically without partial mutation', async () => {
  for (const bad of [source('unknown'), source('gamma')]) {
    const records = metadata();
    const store = Loader.createStore(records, { fetch: async () => response([source('alpha'), bad]) });
    await assert.rejects(store.loadCategory('buttons'), /does not belong to chunk buttons/);
    assert.equal(store.isLoaded('alpha'), false);
    assert.equal(records[0].html, undefined);
    assert.equal(store.loadedCategories.buttons, undefined);
  }
});

test('browser script still installs CL_STORE with the established public API', () => {
  const script = fs.readFileSync(path.join(__dirname, '..', 'runtime-loader.js'), 'utf8');
  const context = { window: { CL_R: metadata() }, fetch: async () => response([]), Promise, encodeURIComponent };
  vm.runInNewContext(script, context);
  assert.deepEqual(Object.keys(context.window.CL_STORE).sort(), ['byId', 'isLoaded', 'loadCategory', 'loadRecipe', 'loadedCategories']);
  assert.equal(context.window.CL_STORE.byId.alpha.n, 'Alpha');
});
