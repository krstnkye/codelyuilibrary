# Manual testing guide

Use two synthetic accounts, one synthetic admin and isolated temporary data. Record commit, browser/OS, viewport, mode, steps, expected/actual result and evidence. Test logout/relogin, refresh during saves, two tabs, stale revisions, network interruption, server restart, malformed input, failed upload, provider failure, reduced motion, keyboard-only navigation and account switching.

Manual review is mandatory for screen-reader semantics, physical-device behavior, audio preferences, visual quality, font loading, near-duplicates and provider relevance. Never use founder credentials or real records. A green button or “Saved” label is not evidence of durable persistence; verify the server response and reload from the authoritative source.
