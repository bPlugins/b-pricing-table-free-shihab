# QA Bug Report — Coworking Space Plans (`bptb/coworking-pricing`)

- **Plugin:** Pricing Table Block Pro (`b-pricing-table`), version **2.15.0**
- **Block:** `bptb/coworking-pricing` — "Coworking Space Plans" (industry re-skin of `bptb/pricing-table`)
- **Date:** 2026-06-14
- **Site:** WordPress Studio — http://localhost:8882/ (WP 7.0, PHP 8.4, SQLite)
- **Tester phase:** Phase 3 of `/bptb-pipeline`

---

## Automated check results (with evidence)

### 1. Build integrity — PASS
`npm run build` finished with **0 errors** (4 webpack performance/bundle-size warnings only — same baseline as the other variants):
```
webpack 5.99.9 compiled with 4 warnings in 29339 ms
```
All expected bundles present in `build/coworking-pricing/`:
```
PRESENT: block.json
PRESENT: index.js
PRESENT: index.css
PRESENT: view.js
PRESENT: view.css
PRESENT: render.php
PRESENT: index.asset.php
PRESENT: view.asset.php
```
No partial-build file deletion observed.

### 2. Registration & gating — PASS
Premium active on the test site:
```
BPTB_HAS_PRO: true
bptbIsPremium: true
```
All 15 blocks registered (new block + base + every variant + legacy element blocks — no regression):
```
bptb/coworking-pricing => OK
bptb/pricing-table => OK          (base — untouched)
bptb/saas-pricing => OK
bptb/hosting-pricing => OK
bptb/gym-pricing => OK
bptb/course-pricing => OK
bptb/agency-pricing => OK
bptb/salon-pricing => OK
bptb/wellness-pricing => OK
bptb/restaurant-pricing => OK
bptb/photography-pricing => OK
bptb/pricing-comparison => OK
bptb/price-list => OK
bptb/pricing-slider => OK
bptb/coupon-box => OK
```
**Code-path verification (`index.php`):** the new block is registered ONLY inside the
`if ( BPTB_HAS_PRO && bptbIsPremium() )` guard, via `$pro_blocks` entry
`'coworking-pricing' => 'bptb/coworking-pricing'`, inside the `foreach` that skips any
block in `bptbDisabledBlocks`. Free users never get it. The base `bptb/pricing-table` is
registered unconditionally above the guard.

**Disable-list behavior (self-cleaning fixture, restored):**
```
Disabled list set to: ["bptb\/coworking-pricing"]
coworking-pricing would register when disabled? NO (correct - skipped)
Restored bptbDisabledBlocks to: []
```

### 3. No PHP fatals — PASS
Debug logging enabled (`studio site set --debug-log`). After server-side render plus live
editor + frontend loads, `wp-content/debug.log` remained **0 bytes** — no fatals, notices,
or parse errors. Grep for `fatal|coworking|uncaught|parse error` returned nothing.

### 4. Editor + frontend enqueue (live, authenticated curl) — PASS
**Frontend** (`/bptb-qa-coworking-fixture/`, fixture deleted afterward):
```
wp-block-bptb-coworking-pricing        (wrapper present)
data-attributes                        (count: 1, present)
coworking-pricing/view.js?ver=a34a7e53cca38d81d0d6   (view script enqueued)
coworking-pricing/view.css?ver=1.0.0                 (view style enqueued)
```
**Editor** (`/wp-admin/post.php?post=68&action=edit`):
```
block-editor                           (editor loaded)
bptb-pricing-table-editor-script       (base editor handle present)
coworking-pricing/index.js?ver=6a695964a5e6216bd3bf  (block editor script enqueued)
bptbpipecheck =  true                  (Pro gating var injected → controls unlocked)
```
Registered block-type handles:
```
editor_script_handles: ["bptb-coworking-pricing-editor-script","wp-api"]
view_script_handles:   ["bptb-coworking-pricing-view-script"]
style_handles:         ["bptb-coworking-pricing-style"]
render_callback:       set
```
Server-side render with default attributes:
```
Rendered length: 36910 bytes
Has wrapper class: YES   Has data-attributes: YES
Has data-pipecheck: YES  Has id prefix bptbCoworkingPricing: YES
```
`render.php` is the 533-byte thin shim (`wp_unique_id('bptbCoworkingPricing-')`,
`get_block_wrapper_attributes()`, escaped `data-attributes` / `data-pipecheck`).

### 5. block.json description ≤ 110 chars — PASS
```
description: "Coworking membership pricing table with desk and office tiers, billing toggle, and a featured plan."
description char count: 99
```
99 / 110. PASS.

### 6. FREE-PHP BUDGET < 50 KB — PASS (tight)
```
find . -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' -print0 | xargs -0 wc -c | tail -1
   47888 total
```
**47,888 bytes < 50,000.** PASS.
**Headroom note:** only **2,112 bytes** (~4.2%) remain under the hard limit. The budget is
nearly exhausted — any future variant that adds more than ~2 KB of authored PHP (beyond a
~533-byte render shim + one map line) will breach 50 KB. Future builders must keep adding
only the thin shim pattern.

### 7. Attribute / options coverage — PASS
Full base attribute model present in `block.json`: `align`, `themeStyle`, `cycles`,
`pricingTables`, `options`, `columns`, `cyclesStyle`, `styles` (incl. `featured`).
Promised options all present and populated:
- **Billing toggle:** `monthly` (default, no discount), `annual` (hasDiscount, "Save 20%"),
  `lifetime` correctly `isEnabled=false` (disabled as in base).
- **Tiers:** Hot Desk (7 features, CTA "Book a Tour"), Dedicated Desk (8 features, featured,
  CTA "Get Started"), Private Office (8 features, CTA "Book a Tour").
- **Responsive columns:** `{desktop:3, tablet:2, mobile:1}`.
- **Featured badge:** `featuredText "MOST POPULAR"`, `bg #F4A93C`, `color #10302F`, Space Grotesk.
No promised option missing or non-functional.

### 8. Cross-cutting — PASS
- **Pro gating:** correct for free vs premium (registration only under the premium guard;
  `bptbpipecheck` injected in editor so internal controls unlock for Pro).
- **Output escaped:** `render.php` escapes via `esc_attr()` / `wp_json_encode()`;
  `get_block_wrapper_attributes()` is self-escaped.
- **Responsive sizes present:** 3/2/1 columns + per-device padding objects.
- **i18n:** `block.json` `textdomain: "b-pricing-table"`; the variant reuses the base
  shared Components (which carry the wrapped strings), so no unwrapped strings introduced.
- **Featured-card type contrast (watch-list #1):** `featured.titleColor #FFFFFF`,
  `featured.amountColor #FFFFFF`, `featured.desColor #D7E8E7`, `featured.periodColor #9FC4C3`,
  `featured.features.color #D7E8E7` — no dark-on-dark on the teal fill.
- **CTAs:** standard `bgColor #0D6B6B` / white text / hover `#0A5757`; featured
  `bgColor #F4A93C` / ink `#10302F` text / hover `#E0942A`.
- **Feature checks:** teal `#0D6B6B`; excluded rows muted mineral `#8A9897`.
- **Palette in compiled `view.css`:** `#F5F7F7` (canvas, via style.scss), `#0D6B6B`,
  `#F4A93C`, `#DDE5E4` all present. `popular-badge`, `translateY` lift, and a mobile
  `@media` query confirmed in `style.scss`.

---

## Issues

| # | Severity | Area | Description | Status |
|---|----------|------|-------------|--------|
| — | — | — | No BLOCKER issues found. | — |
| 1 | MINOR | Budget | Free-PHP at 47,888 / 50,000 bytes — only 2,112 bytes headroom. Not a defect in this block (it adds only a 533-byte shim), but the budget is effectively full for future variants. | Note only |
| 2 | MINOR | Enqueue | `view_style_handles` is empty on the registered block type; the front-end style ships via `style_handles` (`bptb-coworking-pricing-style`). Live frontend fetch confirmed `view.css` IS actually loaded on the page, so styling renders. Matches sibling-variant behavior — not a defect, noted for awareness. | Verified non-issue |

No data-loss, no fatal, no missing bundle, no registration gap, no regression to the base or
other variants.

---

## Measured values summary
- block.json description: **99 chars** (limit 110) — PASS
- Free-shipped PHP: **47,888 bytes** (limit 50,000) — PASS — **2,112 bytes headroom**
- Server-side render output: 36,910 bytes, wrapper + data-attributes present
- debug.log after all loads: **0 bytes**

---

VERDICT: PASS
