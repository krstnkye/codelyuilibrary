/* Codely auth regression tests — sign-out, session guard, refresh loop prevention.
   npm run e2e:auth */
'use strict';
let chromium;
try { chromium = require('playwright').chromium; } catch (e) { console.error('Playwright is not installed. Run: npm install && npx playwright install chromium'); process.exit(1); }
const path = require('path'), fs = require('fs'), os = require('os');
delete process.env.ANTHROPIC_API_KEY;
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-e2e-auth-'));
process.env.CODELY_DATA_DIR = dataDir;
const { server } = require(path.join(__dirname, '..', 'serve.js'));
const { createStore, createAccount } = require(path.join(__dirname, '..', 'server', 'auth.js'));
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  let failed = 0;
  const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) failed++; };

  /* Create test users */
  const store = createStore(path.join(dataDir, 'accounts.json'));
  await createAccount(store, 'auth-e2e@example.com', 'correct horse battery staple', 'user');
  await createAccount(store, 'admin-e2e@example.com', 'correct horse battery staple', 'admin');

  /* Helper: sign in and return a fresh context */
  async function signedInContext() {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
    const p = await ctx.newPage();
    await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
    await p.goto(base + '#home');
    await p.fill('#au-email', 'auth-e2e@example.com');
    await p.fill('#au-pass', 'correct horse battery staple');
    await p.click('button[type=submit]');
    await p.waitForSelector('#cx-acct', { timeout: 15000 });
    await p.waitForTimeout(600);
    return { ctx, p };
  }

  /* ===== F49 — No refresh loop when signed out ===== */
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
    const p = await ctx.newPage();
    let loads = 0;
    p.on('load', () => loads++);
    await p.goto(base);
    await p.waitForTimeout(5000);
    ok(loads <= 2, 'F49: no refresh loop when signed out (' + loads + ' loads in 5s)');
    const url = p.url();
    ok(url.includes('#login') || url.endsWith('/'), 'F49: ends on sign-in page');
    await ctx.close();
  }

  /* ===== F50 — Protected files return 401 when signed out ===== */
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
    const p = await ctx.newPage();
    const resp = await p.request.get(base + 'app.js');
    ok(resp.status() === 401, 'F50: app.js returns 401 when signed out (got ' + resp.status() + ')');
    const resp2 = await p.request.get(base + 'platform/shell.js');
    ok(resp2.status() === 401, 'F50: shell.js returns 401 when signed out (got ' + resp2.status() + ')');
    const resp3 = await p.request.get(base + 'auth/auth.css');
    ok(resp3.status() === 200, 'F50: auth.css is accessible (got ' + resp3.status() + ')');
    await ctx.close();
  }

  /* ===== Interrupted sign-out regression ===== */
  {
    const { ctx, p } = await signedInContext();

    /* Block the logout endpoint to simulate network failure */
    await p.route('**/api/auth/logout', route => route.abort('connectionrefused'));

    /* Click sign out via evaluate (sidebar button may be off-screen in collapsed sidebar) */
    const hasSignOut = await p.evaluate(() => !!document.querySelector('[data-signout]'));
    if (hasSignOut) {
      await p.evaluate(() => document.querySelector('[data-signout]').click());
      await p.waitForTimeout(1500);

      /* Verify: protected content is concealed */
      const appContent = await p.evaluate(() => {
        var app = document.getElementById('app');
        return app ? app.innerHTML : '';
      });
      ok(appContent.indexOf('Sign-out interrupted') !== -1 || appContent.indexOf('data-retry-signout') !== -1,
        'interrupted sign-out: shows retryable sign-out UI');

      /* Verify: sidebar is hidden */
      const sbVisible = await p.evaluate(() => {
        var sb = document.getElementById('sb');
        return sb ? sb.style.display !== 'none' : false;
      });
      ok(!sbVisible, 'interrupted sign-out: sidebar is hidden');

      /* Verify: no reload happened (page did not navigate away) */
      const stillOnSamePage = await p.evaluate(() => !document.hidden);
      ok(stillOnSamePage, 'interrupted sign-out: page did not reload');

      /* Verify: retry button exists and is functional */
      const hasRetryBtn = await p.locator('[data-retry-signout]').count() > 0;
      ok(hasRetryBtn, 'interrupted sign-out: retry button is present');

      /* Verify: force leave button is REMOVED (security: cannot bypass pending sign-out) */
      const hasForceBtn = await p.locator('[data-force-leave]').count() > 0;
      ok(!hasForceBtn, 'interrupted sign-out: force leave button is removed');

      /* Verify: signout-pending flag is set in sessionStorage */
      const pendingFlag = await p.evaluate(() => sessionStorage.getItem('codely-signout-pending'));
      ok(pendingFlag === '1', 'interrupted sign-out: pending flag set in sessionStorage');

      /* Verify: refresh keeps content concealed (pending flag survives reload) */
      await p.reload({ waitUntil: 'networkidle' });
      await p.waitForTimeout(2000);
      const appAfterReload = await p.evaluate(() => {
        var app = document.getElementById('app');
        return app ? app.textContent : '';
      });
      ok(appAfterReload.indexOf('Sign-out interrupted') !== -1, 'interrupted sign-out: retry screen persists after refresh');
      const sbAfterReload = await p.evaluate(() => {
        var sb = document.getElementById('sb');
        return sb ? sb.style.display !== 'none' : false;
      });
      ok(!sbAfterReload, 'interrupted sign-out: sidebar stays hidden after refresh');

      /* Unblock the endpoint and retry (button is on the post-reload retry screen) */
      await p.unroute('**/api/auth/logout');
      const hasRetryAfterReload = await p.locator('[data-retry-signout]').count() > 0;
      if (hasRetryAfterReload) {
        await p.click('[data-retry-signout]');
        await p.waitForTimeout(2000);
        const afterRetry = p.url();
        ok(afterRetry.includes('#login') || afterRetry.endsWith('/'),
          'interrupted sign-out: retry successfully signs out');
      }
    } else {
      ok(false, 'interrupted sign-out: could not find sign-out button (6 tests skipped)');
    }
    await ctx.close();
  }

  /* ===== Successful sign-out still works ===== */
  {
    const { ctx, p } = await signedInContext();
    const hasSignOut2 = await p.evaluate(() => !!document.querySelector('[data-signout]'));
    if (hasSignOut2) {
      await p.evaluate(() => document.querySelector('[data-signout]').click());
      await p.waitForTimeout(2000);
      const afterSignOut = p.url();
      ok(afterSignOut.includes('#login') || afterSignOut.endsWith('/'),
        'successful sign-out: navigates to sign-in page');
      /* Verify session is actually revoked */
      const sessionResp = await p.request.get(base + 'api/auth/session');
      const session = await sessionResp.json();
      ok(!session.user, 'successful sign-out: server session is revoked');
    } else {
      ok(false, 'successful sign-out: could not find sign-out button (2 tests skipped)');
    }
    await ctx.close();
  }

  /* ===== F31: Post-login homepage for all roles ===== */
  /* Regular member lands on #home with sidebar collapsed */
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
    const p = await ctx.newPage();
    await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
    await p.goto(base);
    await p.waitForSelector('#au-email', { timeout: 10000 });
    await p.fill('#au-email', 'auth-e2e@example.com');
    await p.fill('#au-pass', 'correct horse battery staple');
    await p.click('button[type=submit]');
    await p.waitForURL(/#home/, { timeout: 15000 });
    await p.waitForTimeout(500);
    const hash = await p.evaluate(() => location.hash);
    ok(hash === '#home', 'F31 member: lands on #home after sign-in (got ' + hash + ')');
    const sbCollapsed = await p.evaluate(() => localStorage.getItem('codely-sb-collapsed'));
    ok(sbCollapsed === '1', 'F31 member: sidebar is collapsed after sign-in');
    await ctx.close();
  }

  /* Admin/founder account via admin sign-in form lands on #home */
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
    const p = await ctx.newPage();
    await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
    await p.goto(base + '#admin/login');
    await p.waitForSelector('#au-email', { timeout: 10000 });
    await p.fill('#au-email', 'admin-e2e@example.com');
    await p.fill('#au-pass', 'correct horse battery staple');
    await p.click('button[type=submit]');
    await p.waitForURL(/#home/, { timeout: 15000 });
    await p.waitForTimeout(500);
    const hash = await p.evaluate(() => location.hash);
    ok(hash === '#home', 'F31 admin (admin form): lands on #home after sign-in (got ' + hash + ')');
    const sbCollapsed = await p.evaluate(() => localStorage.getItem('codely-sb-collapsed'));
    ok(sbCollapsed === '1', 'F31 admin (admin form): sidebar is collapsed after sign-in');
    await ctx.close();
  }

  /* Authenticated page refresh stays on current page (does not redirect to #home) */
  {
    const { ctx, p } = await signedInContext();
    await p.goto(base + '#components');
    await p.waitForTimeout(1500);
    const hash = await p.evaluate(() => location.hash);
    ok(hash === '#components', 'F31 refresh: authenticated page refresh preserves current route (got ' + hash + ')');
    await ctx.close();
  }

  /* ===== Client-side auth guard ===== */
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
    const p = await ctx.newPage();
    await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
    await p.goto(base + '#components');
    await p.waitForTimeout(2000);
    const hasLoginForm = await p.locator('#au-email').count() > 0;
    ok(hasLoginForm, 'client auth guard: shows sign-in form when navigating to #components while signed out');
    await ctx.close();
  }

  /* ===== Session watch does not cause reload loop ===== */
  {
    const { ctx, p } = await signedInContext();
    /* Delete all cookies to simulate expired session */
    await ctx.clearCookies();
    let reloads = 0;
    p.on('load', () => reloads++);
    /* Trigger watch manually */
    await p.evaluate(() => { if (window.CX && window.CX.auth) window.CX.auth.refresh(); });
    await p.waitForTimeout(6000);
    ok(reloads <= 2, 'session watch: no reload loop after session expires (' + reloads + ' reloads in 6s)');
    await ctx.close();
  }

  /* ===== Durable pending sign-out (candidate) ===== */
  const concealed = (p) => p.evaluate(() => { const a = document.getElementById('app'), sb = document.getElementById('sb'); return { retry: !!document.querySelector('[data-retry-signout]'), sidebarHidden: !sb || sb.style.display === 'none', text: a ? a.textContent.slice(0, 200) : '' }; });
  const serverUser = async (ctx) => { const r = await ctx.request.get(base + 'api/auth/session'); const j = await r.json().catch(() => ({})); return j.user || null; };
  /* 1. Cross-tab: signing out in one tab conceals every other tab. */
  {
    const { ctx, p } = await signedInContext();
    const p2 = await ctx.newPage();
    await p2.goto(base + '#home'); await p2.waitForSelector('#cx-acct', { timeout: 15000 });
    await ctx.route('**/api/auth/logout', (route) => route.abort('connectionrefused'));
    await p.evaluate(() => document.querySelector('[data-signout]').click());
    await p2.waitForTimeout(1200);
    const c2 = await concealed(p2);
    ok(c2.retry && c2.sidebarHidden, 'durable sign-out: other tab conceals protected content while sign-out is pending');
    ok(!!(await p2.evaluate(() => localStorage.getItem('codely-signout-pending'))), 'durable sign-out: pending marker is shared (localStorage)');
    const marker = await p2.evaluate(() => localStorage.getItem('codely-signout-pending'));
    ok(!/csrf|token|password|session|@/i.test(marker), 'durable sign-out: marker holds no credential or account data (' + marker + ')');
    ok(!!(await serverUser(ctx)), 'durable sign-out: no false claim, the server session is still active while revocation is blocked');
    /* Runtime dispatcher: navigation in an already initialized tab must not replace
       the concealment screen while the server session is still active. */
    await p2.evaluate(() => { location.hash = '#components'; }); await p2.waitForTimeout(300);
    ok((await concealed(p2)).retry && !(await p2.evaluate(() => !!document.querySelector('.cx-library,[data-component-grid]'))), 'durable sign-out: internal/programmatic navigation remains concealed');
    await p2.evaluate(() => { history.back(); }); await p2.waitForTimeout(300);
    ok((await concealed(p2)).retry, 'durable sign-out: browser Back remains concealed');
    await p2.evaluate(() => { history.forward(); }); await p2.waitForTimeout(300);
    ok((await concealed(p2)).retry, 'durable sign-out: browser Forward remains concealed');
    await p2.evaluate(() => { const app = document.getElementById('app'); if (window.CX && CX.tryRoute) CX.tryRoute('#projects', app); }); await p2.waitForTimeout(200);
    ok((await concealed(p2)).retry && !(await p2.evaluate(() => !!document.querySelector('.cx-projects'))), 'durable sign-out: direct route-dispatch call remains concealed');
    const p3 = await ctx.newPage();
    await p3.goto(base + '#components'); await p3.waitForTimeout(1500);
    const c3 = await concealed(p3);
    ok(c3.retry && c3.sidebarHidden && !(await p3.evaluate(() => !!document.querySelector('#cx-acct .cx-sbacct-who'))), 'durable sign-out: a NEW tab opened while pending stays concealed');
    /* 2. Connection restored: retry revokes, and both tabs leave only after the server confirms. */
    await ctx.unroute('**/api/auth/logout');
    await p.click('[data-retry-signout]');
    await p.waitForTimeout(2500);
    ok(!(await serverUser(ctx)), 'durable sign-out: retry revokes the server session');
    ok(/#login/.test(p.url()) || p.url().endsWith('/'), 'durable sign-out: originating tab ends on the sign-in page');
    const after2 = await p2.evaluate(() => ({ app: !!document.querySelector('#cx-acct'), pending: localStorage.getItem('codely-signout-pending') }));
    ok(!after2.app && !after2.pending, 'durable sign-out: other tab leaves and the marker is cleared');
    await ctx.close();
  }
  /* 3. Browser restart: sessionStorage is gone, the marker and cookie survive; content stays hidden and revocation completes. */
  {
    const { ctx, p } = await signedInContext();
    await p.route('**/api/auth/logout', (route) => route.abort('connectionrefused'));
    await p.evaluate(() => document.querySelector('[data-signout]').click());
    await p.waitForTimeout(1200);
    const state = await ctx.storageState();
    await ctx.close();
    const ctx2 = await b.newContext({ viewport: { width: 1280, height: 800 }, storageState: state });
    ok(!!(await serverUser(ctx2)), 'durable sign-out: session cookie survived the simulated restart');
    const q = await ctx2.newPage();
    await q.route('**/api/auth/logout', (route) => route.abort('connectionrefused'));
    await q.goto(base + '#home'); await q.waitForTimeout(2000);
    const c = await concealed(q);
    ok(c.retry && c.sidebarHidden && !(await q.evaluate(() => !!document.querySelector('.cx-home, [data-home]'))), 'durable sign-out: after restart the app stays concealed (no member content)');
    await q.unroute('**/api/auth/logout');
    await q.click('[data-retry-signout]'); await q.waitForTimeout(2500);
    ok(!(await serverUser(ctx2)), 'durable sign-out: after restart the pending sign-out revokes the session');
    await ctx2.close();
  }
  /* 4. Offline: never claims success when the server cannot be reached. */
  {
    const { ctx, p } = await signedInContext();
    await ctx.route('**/api/auth/**', (route) => route.abort('internetdisconnected'));
    await p.evaluate(() => document.querySelector('[data-signout]').click());
    await p.click('[data-retry-signout]'); await p.waitForTimeout(1500);
    await p.evaluate(() => { location.hash = '#components'; }); await p.waitForTimeout(300);
    const c = await concealed(p);
    ok(c.retry && !/#login/.test(p.url()) && !(await p.evaluate(() => !!document.querySelector('.cx-library,[data-component-grid]'))), 'durable sign-out: offline navigation keeps the pending screen and does not report signed out');
    await ctx.unroute('**/api/auth/**');
    ok(!!(await serverUser(ctx)), 'durable sign-out: offline attempt left the session (correctly reported as pending)');
    await ctx.close();
  }
  /* 5. A stale marker never signs out a fresh sign-in. */
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
    const p = await ctx.newPage();
    await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
    await p.goto(base + '#home');
    await p.evaluate(() => localStorage.setItem('codely-signout-pending', JSON.stringify({ at: 1 })));
    await p.reload(); await p.waitForTimeout(800);
    ok(!(await p.evaluate(() => localStorage.getItem('codely-signout-pending'))), 'durable sign-out: sign-in page clears a marker once the server confirms no session');
    await p.evaluate(() => localStorage.setItem('codely-signout-pending', JSON.stringify({ at: 1 })));
    await p.fill('#au-email', 'auth-e2e@example.com'); await p.fill('#au-pass', 'correct horse battery staple');
    await p.click('button[type=submit]');
    await p.waitForSelector('#cx-acct', { timeout: 15000 }); await p.waitForTimeout(1500);
    ok(!!(await serverUser(ctx)) && !(await concealed(p)).retry, 'durable sign-out: a fresh sign-in supersedes a stale marker');
    await ctx.close();
  }

  await b.close();
  server.close();
  console.log(failed ? failed + ' failed' : 'All auth regression checks passed');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
