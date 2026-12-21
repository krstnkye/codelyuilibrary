'use strict';

const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function git(args, options = {}) {
  const result = spawnSync('git', args, {
    cwd: options.cwd || ROOT,
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    if (options.allowFailure) return null;
    throw Error(`Git ${args[0]} failed. Verify the requested refs and repository state.`);
  }
  return result.stdout.trim();
}

function parseArgs(argv, env = process.env) {
  const values = {
    base: env.CODELY_INTEGRATION_BASE || 'origin/main',
    candidate: env.CODELY_INTEGRATION_CANDIDATE || 'HEAD',
    expected: env.CODELY_INTEGRATION_EXPECTED || null,
    canonical: env.CODELY_INTEGRATION_CANONICAL || 'origin/main',
    expectedComponents: Number(env.CODELY_EXPECTED_COMPONENTS || 2186),
    expectedCategories: Number(env.CODELY_EXPECTED_CATEGORIES || 57),
    exclude: [],
    output: null,
  };
  const keys = new Map([
    ['--base', 'base'], ['--candidate', 'candidate'], ['--expected', 'expected'],
    ['--canonical', 'canonical'], ['--expected-components', 'expectedComponents'],
    ['--expected-categories', 'expectedCategories'], ['--output', 'output'],
  ]);
  for (let index = 0; index < argv.length; index += 1) {
    const option = argv[index];
    if (option === '--exclude') {
      const value = argv[index += 1];
      if (!value) throw Error('--exclude requires a commit or ref.');
      values.exclude.push(value);
      continue;
    }
    const key = keys.get(option);
    if (!key) throw Error(`Unknown integration preflight option: ${option}`);
    const value = argv[index += 1];
    if (!value) throw Error(`${option} requires a value.`);
    values[key] = key.startsWith('expected') ? Number(value) : value;
  }
  if (!Number.isInteger(values.expectedComponents) || values.expectedComponents < 1) {
    throw Error('Expected component count must be a positive integer.');
  }
  if (!Number.isInteger(values.expectedCategories) || values.expectedCategories < 1) {
    throw Error('Expected category count must be a positive integer.');
  }
  return values;
}

function registryAt(ref) {
  const raw = git(['show', `${ref}:data/component-registry.json`]);
  try { return JSON.parse(raw); }
  catch { throw Error(`The component registry at ${ref} is not valid JSON.`); }
}

function validateRegistry(registry, expectedComponents, expectedCategories) {
  if (!registry || !Array.isArray(registry.components) || !Array.isArray(registry.categories)) {
    throw Error('The component registry is missing components or categories.');
  }
  const ids = registry.components.map(component => component && component.id);
  const categoryIds = registry.categories.map(category => category && category.id);
  const duplicateIds = [...new Set(ids.filter((id, index) => id && ids.indexOf(id) !== index))];
  const duplicateCategories = [...new Set(categoryIds.filter((id, index) => id && categoryIds.indexOf(id) !== index))];
  const errors = [];
  if (ids.some(id => typeof id !== 'string' || !id)) errors.push('component IDs must be non-empty strings');
  if (categoryIds.some(id => typeof id !== 'string' || !id)) errors.push('category IDs must be non-empty strings');
  if (duplicateIds.length) errors.push(`${duplicateIds.length} duplicate component IDs`);
  if (duplicateCategories.length) errors.push(`${duplicateCategories.length} duplicate category IDs`);
  if (ids.length !== expectedComponents) errors.push(`expected ${expectedComponents} components, found ${ids.length}`);
  if (categoryIds.length !== expectedCategories) errors.push(`expected ${expectedCategories} categories, found ${categoryIds.length}`);
  return { componentIds: ids, categoryIds, duplicateIds, duplicateCategories, errors };
}

function isAncestor(ancestor, descendant) {
  return git(['merge-base', '--is-ancestor', ancestor, descendant], { allowFailure: true }) !== null;
}

function runPreflight(options) {
  const base = git(['rev-parse', '--verify', options.base]);
  const candidate = git(['rev-parse', '--verify', options.candidate]);
  const canonical = git(['rev-parse', '--verify', options.canonical]);
  const expected = options.expected ? git(['rev-parse', '--verify', options.expected]) : candidate;
  const report = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    repository: git(['remote', 'get-url', 'origin']),
    refs: { base, candidate, expected, canonical },
    checks: {},
    excludedAncestors: [],
    errors: [],
  };

  report.checks.expectedCandidate = candidate === expected;
  if (!report.checks.expectedCandidate) report.errors.push('candidate does not match the expected revision');
  report.checks.fastForward = isAncestor(base, candidate);
  if (!report.checks.fastForward) report.errors.push('base is not an ancestor of the candidate');

  const candidateRegistry = validateRegistry(registryAt(candidate), options.expectedComponents, options.expectedCategories);
  report.inventory = {
    components: candidateRegistry.componentIds.length,
    categories: candidateRegistry.categoryIds.length,
    duplicateComponentIds: candidateRegistry.duplicateIds,
    duplicateCategoryIds: candidateRegistry.duplicateCategories,
  };
  report.errors.push(...candidateRegistry.errors);

  const canonicalSource = registryAt(canonical);
  const canonicalRegistry = validateRegistry(
    canonicalSource,
    canonicalSource.components.length,
    canonicalSource.categories.length,
  );
  if (canonicalRegistry.errors.length) {
    report.errors.push(...canonicalRegistry.errors.map(error => `canonical registry: ${error}`));
  }
  const candidateSet = new Set(candidateRegistry.componentIds);
  const missingCanonicalIds = canonicalRegistry.componentIds.filter(id => !candidateSet.has(id));
  report.canonical = {
    referenceComponents: canonicalRegistry.componentIds.length,
    preservedComponents: canonicalRegistry.componentIds.length - missingCanonicalIds.length,
    missingIds: missingCanonicalIds,
  };
  report.checks.canonicalIdsPreserved = missingCanonicalIds.length === 0;
  if (missingCanonicalIds.length) report.errors.push(`${missingCanonicalIds.length} canonical component IDs are missing`);

  for (const excludedRef of options.exclude) {
    const commit = git(['rev-parse', '--verify', excludedRef]);
    const included = isAncestor(commit, candidate);
    report.excludedAncestors.push({ ref: excludedRef, commit, included });
    if (included) report.errors.push(`excluded revision ${excludedRef} is included in the candidate`);
  }

  const dirty = git(['status', '--porcelain', '--untracked-files=normal']);
  report.checks.worktreeClean = dirty === '';
  if (!report.checks.worktreeClean) report.errors.push('worktree is not clean');
  report.result = report.errors.length ? 'FAIL' : 'PASS';
  return report;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const report = runPreflight(options);
  const json = `${JSON.stringify(report, null, 2)}\n`;
  if (options.output) {
    const output = path.resolve(ROOT, options.output);
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, json);
    console.log(`Integration preflight report: ${output}`);
  }
  console.log(json.trim());
  if (report.result !== 'PASS') process.exitCode = 1;
}

if (require.main === module) {
  try { main(); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}

module.exports = { parseArgs, validateRegistry, runPreflight };
