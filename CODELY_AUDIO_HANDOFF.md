# Codely sound system (F30): handoff

Branch `claude/f30-audio-system`, based on `claude/agent01-creative-studio-2186-integration` at `607da7f` (2,186 components). `main`, founder master and the live private beta were not changed.

**Status:** fixed and tested automatically. **F30 stays open** until the founder has heard and controlled the sounds (manual check below).

## Root cause (reproduced before changing anything)

Codely did have real sound code (`lab.js`, Web Audio oscillators), so the controls were not only visual. But in practice it almost never made a sound:

1. **Not connected to the current interface.** `playSound()` was only called by the old component drawer's copy button and card flips. The current copy (`CX.copy`), toasts (`CX.notify`), downloads, saves, AI answers, sign-in, the mascot and Motion Studio never called it.
2. **Turning sound on played nothing.** The confirmation sound only played when the AudioContext was suspended, so in the usual case you heard nothing after switching it on.
3. **Very quiet.** Peaks were about 0.06 (18% × the 35% default volume), and the blips lasted 40–120 ms.

Reproduction in Chrome on the base commit: after signing in and turning sound on in Settings, copying a component, showing success and error toasts and downloading a file created an AudioContext but started **0** oscillators.

## What changed

| File | Change |
|---|---|
| `core/audio.js` (new) | Central sound system, `window.CodelyAudio`. Uses original synthesised sounds (no audio files, services or dependencies). Handles preferences, categories, browser autoplay unlock, a soft limiter, at most 3 sounds at once, per-cue throttling, overlap suppression, and quiet failure when audio is missing. |
| `index.html` | Loads `core/audio.js` before `platform/shell.js`. |
| `lab.js` | `getSound/setSound/getSoundVolume/setSoundVolume/playSound` now delegate to `CodelyAudio`, so the `CL_LAB` API is unchanged. The event bus is wired: `ai-done` plays the AI cue (not when `{stopped:true}`), `error` plays the error cue, and a new `achievement` event plays the achievement cue. Mascot Studio states and its popup play the mascot cue. The legacy settings popover gains Preview sound. |
| `platform/shell.js` | `CX.notify` plays a cue chosen by message type: error → error, "…saved…" → save, "Downloaded/Exported…" → download, other default/success toasts → success. Info and warn toasts stay silent. Callers can pass a 4th argument `{silent:true}` to skip the sound. `CX.copy` plays copy and `CX.download` plays download (this also covers all ZIP exports). |
| `platform/workspace.js` | New Settings → **Sound** card: on/off, Preview sound, Master volume, and switches for Interface, Notification, Mascot, Creative-tool and Button sounds. Controls are disabled while sound is off. Status text is announced with `aria-live`. |
| `platform/studio-motion.js` | Play and Replay play `motion-play`; Reset plays `motion-stop`. Both belong to the Creative-tool cues category, which is **off by default**. |
| `app.js` | Stopping a chat answer emits `ai-done` with `{stopped:true}` so it stays silent. |
| `auth/auth.js` | Before the post-sign-in reload, sets the one-time `sessionStorage` marker `codely-signin-cue`. The app plays the sign-in cue once, but only if sound is on and within 10 s (on load, or on the first tap or key press if the browser requires one). |
| `tests/audio.test.js`, `tests/e2e-audio.js`, `package.json` (`npm run e2e:audio`) | Unit and real-playback browser tests. |

### Cues and categories

| Cue | Category | Default |
|---|---|---|
| signin, copy, save, download | Interface | on (once sound is enabled) |
| success, error, ai, achievement | Notifications | on |
| mascot | Mascot | on |
| motion-play, motion-stop | Creative-tool | **off** |
| button (soft tick) | Button clicks | **off**. There are no global button listeners: `CodelyAudio.play('button')` is available, but no button calls it yet, on purpose. |

Sound identity: soft sine and triangle tones with an 8 ms attack, short tails, mostly rising fifths and thirds, plus a quiet detuned twin for shimmer. Error is a gentle falling minor third with a low-pass filter. Every cue is 690 ms or shorter. Measured peaks at 50% volume are 0.07–0.17, and they stay below 0.6 at 100% (the live path also goes through a compressor).

### Preferences (persistence)

Codely has no server-side preferences API (`server/auth.js` exposes only session, login, password and profile), and Settings already says "Preferences are stored in this browser". So sound uses the existing device-local settings model:

- `codely-sound` (existing key): `true`/`false`. **Absent means muted.**
- `codely-sound-volume` (existing key): 0–100, default 50 (it was 35).
- `codely-sound-prefs` (new key): `{interface, notifications, mascot, creative, buttons}`.

**For Codex 1 (backend):** if account-level sync is wanted, add `GET/POST /api/auth/preferences` storing `{sound:{enabled,volume,prefs}}` on the account record. On the client, `CodelyAudio.onChange(fn)` already reports every change, so syncing is one listener plus a load-time merge. I did not touch `server/auth.js`, which is shared.

**For Codex 2 (frontend):** please don't remove the `[data-sound-panel]` card or the `CX.notify` hook. New features get sound for free through `CX.notify`/`CX.copy`/`CX.download`, or by calling `CodelyAudio.play('<cue>')`. `Codely.emit('achievement')` is ready for a future achievements feature (none exists today).

### Browser behaviour

- No AudioContext is created until sound is on **and** the person clicks, taps or presses a key. The context is resumed inside that gesture, and the code never tries to get around autoplay rules.
- A suspended context: the cue is skipped, `resume()` is requested, and the cue plays only if audio starts within 800 ms. Background tabs (`document.hidden`) stay silent.
- With no Web Audio, or a constructor that throws, Settings says sound is unavailable and every action still works. Errors are swallowed and counted in `CodelyAudio.stats.errors`.
- iPhone and iPad: the ring/silent switch mutes Web Audio. This is a device setting, not a Codely bug, and it's worth telling testers.

## Test results (this branch)

| Check | Result |
|---|---|
| `npm run e2e:audio` (Chrome, real Web Audio) | **38/38 pass** |
| `node --test tests/audio.test.js` | **10/10 pass** |
| `npm run lint` | pass (378 files, **2186 recipes**) |
| `npm run check` | pass (Knowledge Core 2186 components, 0 errors) |
| `npm test` | 214/215. The 1 failure, the `registry: 2,000-record … performance budget` timing test, fails and passes at random on the unchanged base `607da7f` too (measured 564–981 ms against its budget on this PC). |
| `npm run e2e` | 171 pass, 1 fail: `legacy previews use the sandbox document (CSP)`. It also fails on the unchanged base `607da7f`, so it existed before this branch and is not related to audio. |
| `npm run e2e:studio` | all pass |

### Automated tests compared with what a person must confirm

Automated tests prove that oscillators start on a **running** AudioContext, that real samples reach the output node (live analyser peak about 0.22), that every cue renders an audible, non-clipping waveform, and that volume changes the level. They also cover the event-to-cue mapping, mute, categories, persistence after reload, the sign-in cue, a phone viewport with a tap, the no-Web-Audio fallback and zero console errors.

They **cannot** prove that a person hears it: headless Chrome has no speakers. **Not yet manually confirmed.**

### Manual check for the founder (about 3 minutes)

1. Open Codely on this branch and go to **Settings → Sound**. Turn on **Sound effects**. You should hear a short two-note chime.
2. Press **Preview sound**. Move **Master volume** and let go: it plays at the new level.
3. Copy any component (rising blip), save a design (two soft notes), and download or export (falling then settling).
4. In Mascot Studio, click a state (playful bloop).
5. Turn sound off and copy again. It should be silent, and the "copied" toast still shows.
6. Reload the page. Your choices are kept.
7. Optional: on a phone, with the silent switch off, repeat steps 1–3.

## For Codex 3 (independent regression)

Run `npm run e2e:audio`, and `node --test tests/audio.test.js` (also included in `npm test`). If a later change breaks the mapping, the failing line names the cue and what played instead.

## Update 2026-12-15: listening environment, integration candidate, known failures

**Checkpoints (all on GitHub):**
- Creative integration checkpoint: `42906f2d07c02b90fe0d5656ad29d0c02b746e01` (`claude/agent01-creative-studio-2186-integration`). Not modified.
- Audio-only checkpoint: `e38e327dded202022ae5ce17266210323394e6a8` (`claude/f30-audio-system`, based on `607da7f`). Not modified.
- **Integration candidate:** `claude/f30-audio-system-latest`. This is the three F30 commits cherry-picked onto `42906f2`, so no older file replaced a newer creative file. Git applied them with no conflicts. On it, audio 38/38, unit 10/10, lint (2186 recipes) and check (0 errors) all pass.

**Founder listening environment:** http://127.0.0.1:8084/ serves the integration candidate from the `Director\codely-audio-f30` worktree.
- Port 8080 (main checkout) and port 8083 (another agent's server) were not touched.
- 8084 uses its own copy of the account file (`.data/accounts.json`, gitignored), so the founder signs in with their usual email and password, and nothing writes to the 8080 data.
- Use `127.0.0.1`, not `localhost`. Browsers share cookies across ports on the same host name, so signing in on `localhost:8084` would sign you out of `localhost:8080`.

**Known failures (not caused by audio, and present on the unchanged base too):**
- e2e `legacy previews use the sandbox document (CSP)`:
  - **Security is intact.** A standalone probe found 78 legacy preview iframes on `#cat/buttons`. The 8 that had loaded all carried the sandbox Content-Security-Policy, and none lacked it.
  - It passes when run alone. The full suite reads the first iframe after a fixed 900 ms, so the failure looks like a timing or order issue in the test.
  - Suggested fix for Codex 3, without weakening the check: wait for `.rprev iframe[srcdoc]`, then assert the CSP.
- `core.test.js` registry performance budget:
  - The 50-search part of the test has a budget of 750 ms. On this PC, with about 12 other Codely servers and agents running, it passed 2 of 5 isolated runs (total test time 772–1102 ms).
  - It fails the same way on the base. I did not change the threshold. It should be re-measured on an idle machine before anyone treats it as a regression.
