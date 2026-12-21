'use strict';

// Exercises explicit user-facing outcomes on the component detail preview.
async function checkInteraction(id, frame) {
  const action = actions[id];
  if (!action) return { status: 'not-tested' };
  const checks = [];
  function record(name, pass, observed) {
    checks.push({ name, status: pass ? 'pass' : 'fail', observed });
  }
  try {
    await action(frame, record);
    return { status: checks.some(check => check.status === 'fail') ? 'fail' : 'pass', checks };
  } catch (error) {
    return { status: 'blocked', reason: error.message.split('\n')[0], checks };
  }
}

const actions = {
  async 'annual-billing-toggle'(frame, record) {
    const toggle = frame.getByRole('checkbox');
    const initial = await toggle.isChecked();
    await toggle.press('Space');
    record('keyboard toggles checkbox', initial !== await toggle.isChecked());
    const snapshot = await toggle.ariaSnapshot();
    record('checkbox has an accessible name', /checkbox "/.test(snapshot), snapshot);
  },
  async 'expandable-details-card'(frame, record) {
    const button = frame.getByRole('button', { name: 'Expand', exact: true });
    const body = frame.locator('#cl-expcard-body');
    const startsClosed = !(await body.isVisible());
    await button.press('Enter');
    record('keyboard reveal', startsClosed && await body.isVisible());
    const expanded = await button.getAttribute('aria-expanded');
    record('programmatically exposed expanded state', expanded === 'true', expanded);
    await button.click();
    record('pointer collapse', !(await body.isVisible()));
  },
  async 'searchable-faq-section'(frame, record) {
    const input = frame.getByRole('textbox', { name: 'Search questions' });
    const summaries = frame.locator('summary:visible');
    const first = await summaries.count();
    await input.fill('export');
    record('visible results filtered', first > 1 && await summaries.count() === 1, await summaries.allTextContents());
    await input.press('Tab');
    const summary = frame.locator('summary:visible');
    record('Tab reaches matching question', await summary.evaluate(node => node === document.activeElement));
    await summary.press('Enter');
    record('keyboard opens answer', await summary.locator('..').getAttribute('open') !== null);
  },
  async 'chip-tag-creator-input'(frame, record) {
    const input = frame.locator('#cl-taginput-field');
    const marker = 'QA synthetic tag';
    await input.fill(marker);
    await input.press('Enter');
    const newTag = frame.locator('.cl-taginput-tag').filter({ hasText: marker });
    record('keyboard adds tag and clears input', await newTag.isVisible() && await input.inputValue() === '');
    const remove = newTag.getByRole('button');
    const explicitName = await remove.ariaSnapshot();
    record('remove control exposes purpose', /button.*remove/i.test(explicitName), explicitName);
    await remove.press('Enter');
    record('keyboard removes selected tag', await newTag.count() === 0);
  },
  async 'sign-in-card'(frame, record) {
    const password = frame.getByLabel('Password', { exact: true });
    const toggle = frame.locator('[data-toggle-pass]');
    const initial = await password.getAttribute('type');
    await toggle.press('Enter');
    record('keyboard reveals password', initial === 'password' && await password.getAttribute('type') === 'text');
    await toggle.click();
    record('pointer hides password', await password.getAttribute('type') === 'password');
    await frame.locator('.cl9-submit').click();
    const emailError = frame.locator('#cl9-email-err');
    record('empty email has visible inline validation', await emailError.isVisible() && Boolean((await emailError.textContent()).trim()), await emailError.textContent());
  },
  async 'no-search-results-state'(frame, record) {
    const suggestion = frame.getByRole('button', { name: 'dashboard', exact: true });
    await suggestion.press('Enter');
    const query = await frame.locator('[data-q]').textContent();
    record('keyboard suggestion updates query', query.trim() === 'dashboard', query);
    const feedback = frame.locator('h2').filter({ hasText: /showing results/i });
    await feedback.waitFor();
    record('updated state visible', await feedback.isVisible());
  },
  async 'full-screen-image-overlay'(frame, record) {
    const close = frame.getByRole('button', { name: /close/i });
    const visible = await close.isVisible();
    await close.press('Escape');
    record('Escape dismisses overlay', visible && !(await close.isVisible()));
    if (await close.isVisible()) {
      await close.click();
      record('pointer Close dismisses overlay', !(await close.isVisible()));
    }
  },
};

module.exports = { checkInteraction };
