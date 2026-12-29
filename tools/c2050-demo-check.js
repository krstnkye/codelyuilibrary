#!/usr/bin/env node
/* Codely 2050 live-demo gates (browser). Runs every experience whose status is not 'prompt' exactly as
   Codely Studio runs it: kit inlined by CodelyC2050.prepareDemo(), Codely's sandbox CSP, opaque origin.

   Usage: CHROME_PATH=/usr/bin/google-chrome node tools/c2050-demo-check.js [id ...] [--json out.json]
   Gates per demo (pass/fail): loads, mobile360, reducedMotion, pauseControl, liveConfig, names, network, cleanup
   (+ audioControls for experiences that render with Web Audio). Score = passed / total * 100.
   The score records these automated gates only. It is not an independent acceptance. */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const C = require(path.join(root, 'core', 'c2050.js'));
const Sandbox = require(path.join(root, 'core', 'sandbox.js'));

function loadExperiences() {
  const ctx = { window: {} };
  ['universes.js', 'experiences-flagship.js', 'experiences-concepts-1.js', 'experiences-concepts-2.js'].forEach(function (f) {
    const src = fs.readFileSync(path.join(root, 'codely2050', 'src', f), 'utf8');
    new Function('window', src)(ctx.window);
  });
  return { universes: ctx.window.C2050_UNIVERSES || [], experiences: ctx.window.C2050_EXPERIENCES || [] };
}

async function main() {
  const args = process.argv.slice(2);
  const jsonAt = args.indexOf('--json');
  const jsonOut = jsonAt !== -1 ? args[jsonAt + 1] : '';
  const only = args.filter(function (a, i) { return a.indexOf('--') !== 0 && i !== jsonAt + 1; });
  let chromium;
  try { chromium = require('playwright').chromium; } catch (e) { console.error('Playwright is not installed (npm install).'); process.exit(2); }
  const { experiences } = loadExperiences();
  const demos = experiences.filter(function (e) { return e.status !== 'prompt' && (!only.length || only.indexOf(e.id) !== -1); });
  const kit = fs.readFileSync(path.join(root, 'codely2050', 'kit.js'), 'utf8');
  const launch = { args: ['--autoplay-policy=no-user-gesture-required'] };
  if (process.env.CHROME_PATH) launch.executablePath = process.env.CHROME_PATH;
  const browser = await chromium.launch(launch);
  const report = [];

  for (const e of demos) {
    const file = path.join(root, 'codely2050', e.demo.file);
    const html = C.prepareDemo(fs.readFileSync(file, 'utf8'), { kit: kit, csp: Sandbox.CSP });
    const gates = {}, notes = [];
    async function open(viewport, reduced) {
      const page = await browser.newPage({ viewport: viewport, reducedMotion: reduced ? 'reduce' : 'no-preference' });
      const errors = [], requests = [];
      page.on('pageerror', function (x) { errors.push(x.message); });
      page.on('console', function (m) { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)\.com/.test(m.text())) errors.push(m.text()); });
      page.on('request', function (r) { const u = r.url(); if (!/^(data:|about:|blob:)/.test(u)) requests.push(u); });
      await page.setContent(html, { waitUntil: 'load' });
      await page.waitForTimeout(1300);
      return { page: page, errors: errors, requests: requests };
    }
    function gate(name, ok, why) { gates[name] = ok ? 'pass' : 'fail'; if (!ok && why) notes.push(name + ': ' + why); }

    const desk = await open({ width: 1440, height: 900 }, false);
    await desk.page.evaluate(function () { window.scrollTo(0, document.documentElement.scrollHeight); });
    await desk.page.waitForTimeout(500);
    await desk.page.evaluate(function () { window.scrollTo(0, 0); });
    gate('loads', desk.errors.length === 0, desk.errors.join(' | '));
    const offsite = desk.requests.filter(function (u) { return !/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u); });
    gate('network', offsite.length === 0, offsite.join(', '));

    const pause = await desk.page.evaluate(function () {
      const b = document.querySelector('[data-c2050-pause]'); if (!b || !window.C2050) return false;
      b.click(); const on = window.C2050.paused && b.getAttribute('aria-pressed') === 'true';
      b.click(); return on && !window.C2050.paused;
    });
    gate('pauseControl', pause, 'no [data-c2050-pause] toggle, or it does not change C2050.paused');

    const cfg = await desk.page.evaluate(function () {
      window.C2050.apply({ colors: { accent: '#123456' }, siteName: 'Test Studio' });
      const v = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().toLowerCase();
      const names = [].slice.call(document.querySelectorAll('[data-c2050-name]'));
      return v === '#123456' && names.length > 0 && names.every(function (n) { return n.textContent === 'Test Studio'; });
    });
    gate('liveConfig', cfg, 'colour roles or [data-c2050-name] do not follow C2050.apply()');

    const unnamed = await desk.page.evaluate(function () {
      return [].slice.call(document.querySelectorAll('button,input,select,textarea,a[href]')).filter(function (n) {
        if (n.type === 'hidden' || n.hidden) return false;
        const lab = n.getAttribute('aria-label') || n.getAttribute('aria-labelledby') || (n.labels && n.labels.length) || n.textContent.trim() || n.getAttribute('title');
        return !lab;
      }).map(function (n) { return n.outerHTML.slice(0, 60); });
    });
    gate('names', unnamed.length === 0, 'controls without an accessible name: ' + unnamed.join(' '));

    if ((e.render || []).indexOf('webaudio') !== -1) {
      const audio = await desk.page.evaluate(async function () {
        const play = document.getElementById('play'), mute = document.getElementById('mute'), vol = document.getElementById('vol');
        if (!play || !mute || !vol || !window.__echo) return 'missing play, mute, volume or test hook';
        if (window.__echo.isPlaying()) return 'sound started before any interaction';
        play.click(); await new Promise(function (r) { setTimeout(r, 400); });
        if (!window.__echo.isPlaying()) return 'Play did not start';
        mute.click(); if (mute.getAttribute('aria-pressed') !== 'true') return 'Mute is not a toggle';
        mute.click();
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        if (window.__echo.isPlaying()) return 'Escape did not stop playback';
        return '';
      });
      gate('audioControls', audio === '', audio);
    }

    const cleanup = await desk.page.evaluate(function () {
      window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: false }));
      return !(window.__echo && window.__echo.isPlaying());
    });
    gate('cleanup', cleanup && desk.errors.length === 0, 'pagehide left work running or raised errors');
    await desk.page.close();

    const phone = await open({ width: 360, height: 780 }, false);
    const over = await phone.page.evaluate(function () { return document.documentElement.scrollWidth - window.innerWidth; });
    gate('mobile360', over <= 0 && phone.errors.length === 0, 'horizontal overflow ' + over + 'px ' + phone.errors.join(' | '));
    await phone.page.close();

    const red = await open({ width: 1280, height: 800 }, true);
    const rm = await red.page.evaluate(function () { return !!(window.C2050 && window.C2050.reduced && document.documentElement.classList.contains('c2050-reduced')); });
    gate('reducedMotion', rm && red.errors.length === 0, 'kit did not enter reduced mode ' + red.errors.join(' | '));
    await red.page.close();

    const names = Object.keys(gates), passed = names.filter(function (k) { return gates[k] === 'pass'; }).length;
    const row = { id: e.id, score: Math.round(passed / names.length * 100), gates: gates, notes: notes };
    report.push(row);
    console.log((row.score === 100 ? 'PASS ' : 'FAIL ') + e.id + ' ' + row.score + '/100' + (notes.length ? '\n  ' + notes.join('\n  ') : ''));
  }
  await browser.close();
  if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify({ checkedAt: new Date().toISOString(), demos: report }, null, 2) + '\n');
  if (!demos.length) console.log('No live demos to check.');
  process.exit(report.every(function (r) { return r.score === 100; }) ? 0 : 1);
}

main().catch(function (e) { console.error(e); process.exit(1); });
