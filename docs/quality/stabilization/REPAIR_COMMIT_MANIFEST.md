# Repair commit manifest — claude/phase11-stabilization

Base: `c6e493a66c857ec679c41f4ba17645dc190a288d` (merge of claude/phase11-integration-quality onto claude/phase11-candidate-repairs c073d3f).
Attribution is **measured**: an ID is listed under a commit when that commit changed the component's fingerprint (lib/inventory.js sha256 of html+css+js+meta), computed by archiving every commit and loading its inventory (`commit-fingerprints.json`). Every commit loads 2,186 components with 2,186 unique IDs. Status of every ID: **automated evidence / candidate — awaiting Codex 03 independent acceptance**.

| Commit | Subject | IDs changed |
|---|---|---|
| `4bbf1e5` | repair(components): SYS-01 per-recipe border-box for 18 export-only overflow IDs — AWAITING INDEPENDENT ACCEPTANCE | 18 |
| `c13f7b1` | repair(components): responsive overflow at 320/360/390 for 76 preview IDs — AWAITING INDEPENDENT ACCEPTANCE | 78 |
| `0e1f100` | repair(components): blank previews — 16 roots get an intrinsic width (center-fade-gradient-rule approach) — AWAITING INDEPENDENT ACCEPTANCE | 16 |
| `714880a` | fix(quality): css-valid no longer counts @import or other engines' vendor pseudo rules as dropped | 0 |
| `6e47e09` | repair(components): WCAG 1.4.3 contrast, accessible names and reduced-motion fallbacks — AWAITING INDEPENDENT ACCEPTANCE | 46 |
| `ff37b59` | repair(components): dual-panel-hero buttons wrap at 320px (root was 322px, 1px document overflow the engine tolerated) — AWAITING INDEPENDENT ACCEPTANCE | 1 |
| `b445376` | repair(components): checkpoint 2 — Codex 03 independent findings on bfb6ede (10 IDs) — AWAITING INDEPENDENT ACCEPTANCE | 10 |
| `04619cf` | repair(components): collapsible-print-preview prints section titles as headings (owner decision) — AWAITING INDEPENDENT ACCEPTANCE | 1 |

Distinct component IDs changed across all commits: **165** (all in `repaired-ids.json`; no other component changed; none added or removed).
Other commits on the branch (no component change): knowledge regeneration, motion-acceptance tool, e2e:stabilization suite, reports.

## `4bbf1e53be7a31cdc9ab0dde67fe9d4c0bf8f340`

repair(components): SYS-01 per-recipe border-box for 18 export-only overflow IDs — AWAITING INDEPENDENT ACCEPTANCE

| ID | Workstream | Fingerprint before | Fingerprint after |
|---|---|---|---|
| `activity-feed-panel` | B-export | `2a48397969a62294` | `42453db8b1f4251f` |
| `device-frame-video` | B-export | `edbd82e943bccea1` | `e148fd83a6b5754e` |
| `empty-inbox-state` | B-export | `79742536477794f4` | `1b8195fea0dec58a` |
| `fading-quote-carousel` | B-export | `329ec9104cdcbd32` | `3375cb40e95c7eb9` |
| `first-project-empty-state` | B-export | `4012e1373b334f0d` | `59bd66e3e4876693` |
| `interactive-step-wizard` | B-export | `96b1e108da9f77da` | `898f7774fb5c17f9` |
| `magic-link-login` | B-export | `b45e1577e89148b3` | `bb4c055505d52cdb` |
| `multi-step-form` | B-export | `c28969a955491689` | `d3be5d07204d4bda` |
| `no-search-results-state` | B-export | `83cbd82256289028` | `4ea6e744bd432eca` |
| `offline-error-state` | B-export | `c0861d1ab896f4c6` | `2ace50e70a08d35b` |
| `pricing-slider-calculator` | B-export | `ff3b1c2188d8dede` | `aa5c5b2173c5431c` |
| `progress-goal-tracker` | B-export | `b19cc840745bfa3b` | `3c55307bd7d03635` |
| `rating-summary-bars` | B-export | `b9f608e57cd53a45` | `38edd09377b83fa8` |
| `sign-in-card` | B-export | `4991aaa7347b14f0` | `7d8148cd7a0760fd` |
| `sign-up-with-password-strength` | B-export | `66fbc278875a8e6b` | `3b3876755cc7906a` |
| `single-offer-price-card` | B-export+D-contrast | `73e2ae1f4b393288` | `522a570c95ea11c5` |
| `testimonial-card-with-stars` | B-export | `e9ff4bd421fd10da` | `2a9276ea84e1c00b` |
| `vertical-timeline` | B-export | `4b4aa3f5685919cc` | `fb69eb3e26d8741e` |

## `c13f7b18bf49aa0d9d9c1b504b86485c4f16cb11`

repair(components): responsive overflow at 320/360/390 for 76 preview IDs — AWAITING INDEPENDENT ACCEPTANCE

| ID | Workstream | Fingerprint before | Fingerprint after |
|---|---|---|---|
| `3d-coverflow-carousel` | B-preview | `3b3881cf007bea83` | `a1f79d13983bf983` |
| `agenda-list-view` | B-preview | `c8aa166ebb131f82` | `c1602b58b5fdf86f` |
| `api-keys-manager` | B-preview | `7d0a2ad52d5c588f` | `d95821946527aaff` |
| `big-text-ticker` | B-preview | `aa08b874c75b461e` | `e9c954683c17577a` |
| `boxed-countdown-to-date` | B-preview | `a140b715db80a776` | `9aee613e649479e4` |
| `capsule-tab-group` | B-preview | `b1121018067639b4` | `2b84e72520ba70cd` |
| `card-carousel` | B-preview | `473beb31c064199a` | `63b0da1c5fc42687` |
| `cart-line-item-with-saved-for-later` | B-preview | `400b2bdeef8519d1` | `b960341ec2e7926d` |
| `centered-logo-navbar` | B-preview | `6a28d18ded879395` | `6263529346b0862b` |
| `click-popover` | B-preview | `880bc821c80d6714` | `2be82215ad5e7103` |
| `color-swatch` | B-preview | `e2f89812f6039b83` | `36dd6770f35b3b8f` |
| `coming-soon-placeholder` | B-preview | `153a7cb15770c7e8` | `c877a4104457725f` |
| `cta-banner` | B-preview | `df3247e2d371fc40` | `58b86182e5179257` |
| `cta-with-stats` | B-preview | `602843efa31c40fd` | `48ec50f37b7fab58` |
| `date-range-picker-row` | B-preview | `116050938ce55b66` | `b3d9cd491756037b` |
| `date-range-selector` | B-preview | `0c767704b54ae3c3` | `785442b12ec4d1a0` |
| `definition-tooltip` | B-preview | `1baf199668c12537` | `995fa76ccdad9dc6` |
| `device-frame-video` | B-export | `e148fd83a6b5754e` | `ea310e6e4a59286a` |
| `dual-panel-hero` | B-preview | `5857d0d79148b60a` | `5638bf6ff6da0c64` |
| `email-subscription-footer` | B-preview | `715293d97dd7930a` | `257b0801abc62245` |
| `event-countdown-card` | B-preview | `3ac996ba8c1304ac` | `bc8731164ff41a12` |
| `flip-digit-countdown` | B-preview | `c6907c2c2a385ab6` | `cb6c8e2c48f9beda` |
| `floating-dock-navbar` | B-preview | `b450331db8bad5f0` | `5634bfaa6dc82714` |
| `four-column-footer-with-newsletter` | B-preview | `2dc206371d69e0a7` | `084b014ad7a9447b` |
| `four-direction-tooltips` | B-preview | `734ecd94312fbbc2` | `f4b90fb636ea90c8` |
| `frosted-glass-plan-card` | B-preview | `30ae2ed4daa99f3b` | `7c50b1f60e50c5ce` |
| `glass-icon-dock` | B-preview | `2571743f0bfa623d` | `31b56c82f24136c1` |
| `glass-login-panel` | B-preview | `65896cf8bdebe484` | `dd11249999bf3673` |
| `glass-navigation-pill` | B-preview | `c7a01b6805735b00` | `8a663060bdafc67b` |
| `glass-pricing-card` | B-preview | `3d84af6b1524b96b` | `5816b00574668b0a` |
| `glassmorphism-card` | B-preview | `72da8832ce940ccb` | `63c4c1de8019be43` |
| `gradient-headline-hero` | B-preview | `f8642d4263fe0fa8` | `488efba7b7e59df5` |
| `inline-alert-notification` | B-preview | `367d493fa12bbe88` | `d8500d9e775961e7` |
| `logo-and-newsletter-footer` | B-preview | `168e6606c1b28193` | `e65f8e3810141f06` |
| `logo-cloud-grid` | B-preview | `594ab9232dd136a1` | `e52c181ccdc528ff` |
| `logo-wall-social-proof` | B-preview | `bc3c0ad0340de76f` | `18b8afab16c0f25c` |
| `mega-menu` | B-preview | `d057db8209d41f20` | `21254c3099de2172` |
| `metric-cards-row` | B-preview | `7165f2b52b70c6f2` | `4d85898edaf72519` |
| `metric-dashboard-row` | B-preview | `9db65728031809fe` | `dc73867394edff97` |
| `minimal-centered-hero` | B-preview | `118c6b5db885369b` | `5ccf763fe55ec8a1` |
| `minimal-text-hero` | B-preview | `7b4a38e666a1981f` | `233fc430dda52bcc` |
| `morphing-blob-duo` | B-preview | `cc004100e1fc5203` | `df88b269f04186e9` |
| `neumorphic-card` | B-preview | `cbc94a6b8b12de04` | `0e5c14612faf805a` |
| `new-year-countdown` | B-preview | `2200f90426778155` | `82ee2889a6c865c0` |
| `new-year-countdown-hero` | B-preview | `fe73388cd25f6f85` | `1cae57718432fdc1` |
| `newsletter-footer` | B-preview | `d2c60a3528e77486` | `7d20147c8a72e4ff` |
| `newsletter-opt-in-bar` | B-preview | `5d9ecbaeb100c61d` | `cc062cbe21cf1636` |
| `newsletter-signup-footer` | B-preview | `02f022cf0d771f3a` | `315db23f2db8640c` |
| `newsletter-signup-inline` | B-preview | `e966caa80a94564e` | `ac805e9da46e9734` |
| `newsletter-signup-strip` | B-preview | `f9e3c332d53009d7` | `2e3b8f12b017b7f5` |
| `organizational-chart-row` | B-preview | `8ebb8f13b4091e73` | `5d72f213a2b5eaed` |
| `payment-method-selector` | B-preview | `a7e4f8f7ec84a349` | `f8dc1b4f77553d4f` |
| `phone-verification-with-sms-code` | B-preview | `a3078b0bdde97b9a` | `d4b40a2c4dc4feaa` |
| `printable-certificate` | B-preview | `58a87528f11912be` | `88e2e7c8a6df3524` |
| `printable-invoice` | B-preview | `9666d7954d417115` | `a7719b987fae250a` |
| `process-arrow-steps` | B-preview | `c33fb9965dd5a3de` | `7e8d2348c4dfca00` |
| `quick-product-preview` | B-preview | `839c862e4912adb7` | `8d9dfec834bfd4db` |
| `searchable-dropdown` | B-preview+D-names | `d21a4b78e3385d75` | `5d2c973b13441f3e` |
| `share-sheet-modal` | B-preview | `e8a6946eaeb27301` | `0e29c40d2a5fdada` |
| `show-differences-only-toggle` | B-preview | `1d72be7a89dc1b82` | `26f010ad1ae7a8da` |
| `single-offer-price-card` | B-export+D-contrast | `522a570c95ea11c5` | `c6fa7d6693ddef3b` |
| `sitemap-footer-layout` | B-preview | `6fdfd503cfced6a8` | `903bc2ec2fc5dd37` |
| `slide-in-from-sides` | B-preview | `8cc8a4f8de691b90` | `ef45fc3ef1cc7411` |
| `sliding-underline-nav` | B-preview | `213e09e0a0abb29c` | `cc30a83009508148` |
| `sortable-table-header` | B-preview | `d317c13edf81f6dc` | `c8e3d813f01768e6` |
| `stats-counter` | B-preview | `e06482f3b36471e3` | `bf6197d352e75d41` |
| `tab-bar` | B-preview | `e689d3685025ad02` | `b45bc2975a6509e6` |
| `tab-navigation-with-badge` | B-preview | `ea974e945854ec0d` | `d4d4321ea5ffed24` |
| `team-grid-gallery` | B-preview | `51825aad4b018053` | `55ddb41758d23d3f` |
| `team-invite-card` | B-preview | `6b2558a08577072e` | `93949bfc29406926` |
| `three-column-equal-grid` | B-preview | `fbf83bac96930ca1` | `575a3a4f8bcb2e4f` |
| `three-column-feature-cards` | B-preview | `10ccb6db31712b15` | `f0eab1417a8abd12` |
| `triple-feature-showcase` | B-preview | `f349837b2ceb0214` | `f0288c11d93db4c2` |
| `two-factor-code-input` | B-preview | `06e7ce7bbbd7c160` | `84cca95139d770fb` |
| `underline-tab-nav` | B-preview | `3ff3ec60d19682a1` | `ce5f244ac446f019` |
| `unread-message-indicator` | B-preview | `bd4de6d54732c142` | `80c9fa73981da595` |
| `vertical-tab-group` | B-preview | `83532bff30bcb942` | `9f05a00f7611b9ee` |
| `video-speed-control-bar` | B-preview | `3729cb71a2e761fa` | `120c808062db890c` |

## `0e1f100e24af5f40f4c4155b6294e2a99d07c63b`

repair(components): blank previews — 16 roots get an intrinsic width (center-fade-gradient-rule approach) — AWAITING INDEPENDENT ACCEPTANCE

| ID | Workstream | Fingerprint before | Fingerprint after |
|---|---|---|---|
| `animated-gradient-line` | C-blank | `2714faafe8352d73` | `81016c5cd68b8333` |
| `center-glow-divider` | C-blank | `9fc2632bcb48b083` | `5f815fe350e80f07` |
| `content-placeholder-skeleton` | C-blank | `2ca96b8db411021b` | `4dd37895822f8cb9` |
| `content-skeleton-loader` | C-blank | `75b162bf0f6e4afd` | `f12fea829d6bb11e` |
| `dot-grid-pattern-background` | C-blank | `a52e137c857567d1` | `dd3cb60a4e55a2cc` |
| `faded-edge-divider` | C-blank | `bc9242941fbfa955` | `235de51c0a9d388d` |
| `gradient-divider` | C-blank | `8cc789dc34fdb9ce` | `dac70e6aff307495` |
| `gradient-fade-divider` | C-blank | `a01147f6ab48586e` | `84c49234035a95fa` |
| `gradient-line-divider` | C-blank | `49c283b325f6213d` | `6f29ee6cd9aa91b6` |
| `progress-bar-indeterminate` | C-blank | `dc4ffce15d4b97d1` | `f5512d9a676a015f` |
| `progress-bar-loader` | C-blank | `d5ebbbd635e4de10` | `deee8ce199ce72de` |
| `sawtooth-section-break` | C-blank | `395d63b46c09558c` | `ce025c005ab08cd6` |
| `skeleton-text-block` | C-blank | `50a50d3814d63ff8` | `f684feec17c5ed73` |
| `skeleton-text-lines` | C-blank | `d4b32bc149058daf` | `d14d8b67ec463602` |
| `soft-edge-separator` | C-blank | `cb939f6ee6cd78f6` | `c471d217f220cca0` |
| `text-skeleton` | C-blank | `d88e144913e63f3a` | `d100e49be57fedbc` |

## `714880a26a09700622a017d280b7ec12033f8fb8`

fix(quality): css-valid no longer counts @import or other engines' vendor pseudo rules as dropped

No component fingerprint changed (quality-engine change: `tools/quality/lib/page-probe.js`). Re-classified IDs: `price-range-filter`, `styled-range-slider`, `variable-weight-wave-text`.

## `6e47e09b31965e912b0c00264f149012d9424302`

repair(components): WCAG 1.4.3 contrast, accessible names and reduced-motion fallbacks — AWAITING INDEPENDENT ACCEPTANCE

| ID | Workstream | Fingerprint before | Fingerprint after |
|---|---|---|---|
| `activity-feed-stream` | D-contrast | `91077ad2baadfd34` | `d4706d1a95ac6ffb` |
| `annual-billing-toggle` | D-names | `9541858bba37c257` | `632182addf6f5e83` |
| `app-download-footer` | D-contrast | `1a784914fc2993b5` | `54b0029b0afa3087` |
| `aurora-hero` | D-motion | `6b38358ac912fd25` | `5a741568167eb4fc` |
| `blog-list` | D-contrast | `f05121bcc5ed9f66` | `42513cdd924f1811` |
| `blog-list-row` | D-contrast | `95f6595e38320119` | `d96dee96f58d0951` |
| `cart-item` | D-contrast | `8bf89b30648e9774` | `e9a8a7c9f8612a0c` |
| `centered-simple-footer` | D-contrast | `6e5ef16c23e75c28` | `5e0e91eaec5b6f41` |
| `changelog-entry` | D-contrast | `9cc909cb69147d0d` | `402f530854b99ece` |
| `chat-bubble` | D-contrast | `a13df5a74f103681` | `52a621fa575881d5` |
| `chat-bubble-with-timestamp` | D-contrast | `403b0377b6d3b529` | `ed0dc499d661db70` |
| `click-to-open-modal` | D-contrast | `3fb28470adb52331` | `d14ba5331a68fd37` |
| `cookie-preference-dialog` | D-names | `caad9992cb3b30df` | `a5bd99303574f783` |
| `cookie-preference-panel` | D-names | `d637f16adde4b197` | `0e93c7a6ce293b71` |
| `cursor-pagination` | D-contrast | `8f7e8819ecf8b79f` | `24a8d46449d58f17` |
| `danger-zone` | D-contrast | `9a917b740fea1e38` | `c3468245581dcb4d` |
| `flip-card-countdown` | D-contrast | `1395681fe6d8205c` | `5f63e107a7ee9457` |
| `gradient-text-scroll-fill` | D-contrast | `3a27a58508a49600` | `57c265dd384c8be4` |
| `horizontal-timeline` | D-contrast | `40534702b649b0ec` | `6d579830bbd3506f` |
| `infinite-scroll-trigger` | D-contrast | `722cc4b9d3eedaed` | `6d8dea836f524e9c` |
| `labeled-switch-with-description` | D-names | `14b1ea419c56e649` | `aca651d037965802` |
| `live-chat-widget-launcher` | D-contrast | `d9de488e90080c6a` | `f0ecf996dbd6757a` |
| `minimal-centered-footer` | D-contrast | `8cd37cb667b8a413` | `654188f00acbc397` |
| `minimal-footer` | D-contrast | `26af55baa6cc15f3` | `14dd43c22685b15d` |
| `mobile-bottom-sheet` | D-contrast | `f461c6e8a5fab8ec` | `bd673429e1e2a0cd` |
| `month-event-calendar` | D-contrast | `bf77260e730ac60c` | `3384b5f98edec1b5` |
| `no-results-found` | D-contrast | `4b02ad853421d0c9` | `41f7e4a2bf320693` |
| `not-found-404-page` | D-contrast | `7f666b916b8fefc6` | `25e8905594a6605a` |
| `notification-preference-row` | D-names | `6cfed9f12c347f9c` | `f850a541fc659b80` |
| `notification-settings-row` | D-names | `8622dbfbf3d51334` | `6470bb0e6850f5ff` |
| `privacy-dashboard-controls` | D-names | `ebce016004a4fa5c` | `619a90052ecfc0fb` |
| `product-image-gallery` | D-names | `8fc5fcfd175a5b61` | `f13190c6a18f4ec7` |
| `product-rating-stars-display` | D-contrast | `55c0bd80180fb144` | `d1ed810292fb65d1` |
| `progress-steps-bar` | D-contrast | `ce8d58f7bae9eb1e` | `2bdbfa97af19e758` |
| `rising-placeholder-field` | D-contrast | `414c1dfe393efda4` | `d8d407747e3fe225` |
| `server-error-500-page` | D-contrast | `15b3ba5d1db289a1` | `4289915540479c50` |
| `settings-toggle-row` | D-names | `1c5148963928c4f6` | `7d9d91493f183a5c` |
| `social-share-row` | D-contrast+CP2-codex03 | `7219f108fa2c96e6` | `2b48cf9d09115ce6` |
| `state-label-toggle` | D-names | `169a82a79a704f01` | `5f420db02262864d` |
| `switch-with-label` | D-contrast | `e24404387a746359` | `d0f831f8eddb68e4` |
| `text-divider` | D-contrast | `724a6dd8c9f8fda8` | `6a3d24150d2ba02d` |
| `three-way-theme-switch` | D-contrast | `02f4a0215aeda3e0` | `8f0f4e8da49c57ae` |
| `two-step-opt-in-popup` | D-contrast | `723064b1df7e0c54` | `3aa8b95a6afa82c9` |
| `user-profile-card` | D-contrast | `e526149fa80b4a2c` | `bccd295f2f130db5` |
| `wavy-section-divider-animated` | D-motion | `669e074e9f4ecaa7` | `2e4d3b6f56da860b` |
| `welcome-screen` | D-contrast | `00c5d0d876826fb8` | `5c95cc98288aaa9b` |

## `ff37b599448583f36112ae67483ff79fecb5c2fb`

repair(components): dual-panel-hero buttons wrap at 320px (root was 322px, 1px document overflow the engine tolerated) — AWAITING INDEPENDENT ACCEPTANCE

| ID | Workstream | Fingerprint before | Fingerprint after |
|---|---|---|---|
| `dual-panel-hero` | B-preview | `5638bf6ff6da0c64` | `35a5e1277676df4a` |

## `b445376f026259a0148848a9243dec234e67f5a5`

repair(components): checkpoint 2 — Codex 03 independent findings on bfb6ede (10 IDs) — AWAITING INDEPENDENT ACCEPTANCE

| ID | Workstream | Fingerprint before | Fingerprint after |
|---|---|---|---|
| `blurred-circle-accents` | CP2-codex03 | `f7775bbb6f79b03e` | `a03fc68e5957e27f` |
| `cinematic-overlay-hero` | CP2-codex03 | `d908c8b36ed5d2a6` | `1b345da23ea56ba7` |
| `circular-stat-rings` | CP2-codex03 | `d82e4149cfa9fa10` | `b198c79265b6da11` |
| `collapsible-print-preview` | CP2-codex03 | `cbc5dd3353c914b6` | `dc6815b2c690859c` |
| `embed-video-frame` | CP2-codex03 | `a436a6f867f247df` | `e1c2c7a210ca6f3b` |
| `floating-orbs-animation` | CP2-codex03 | `218ef9d33e12db06` | `b4594c37ded7cccd` |
| `inline-date-picker` | CP2-codex03 | `d081bcbf812732be` | `b938eff8b6b1bce3` |
| `magnetic-buttons` | CP2-codex03 | `e590723ef3b623f6` | `bbb642e0bba3267b` |
| `social-share-row` | D-contrast+CP2-codex03 | `2b48cf9d09115ce6` | `85c6f138d81d71e7` |
| `user-menu-dropdown` | CP2-codex03 | `2e6f708db02296ac` | `9a6c11fb114b0c58` |

## `04619cf1fdf078a733891182e0be71538bf884f3`

repair(components): collapsible-print-preview prints section titles as headings (owner decision) — AWAITING INDEPENDENT ACCEPTANCE

| ID | Workstream | Fingerprint before | Fingerprint after |
|---|---|---|---|
| `collapsible-print-preview` | CP2-codex03 | `dc6815b2c690859c` | `5c2124de5cc38d30` |
