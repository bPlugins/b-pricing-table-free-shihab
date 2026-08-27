# Bug Report — Photography Packages (`bptb/photography-pricing`)

Phase 3 (Tester / QA) of the `/bptb-pipeline` run for `b-pricing-table`.

- **Block:** `bptb/photography-pricing` — "Photography Packages"
- **Plugin version:** 2.14.0 (`BPTB_VERSION` confirmed live)
- **Date tested:** 2026-06-14
- **Site:** http://localhost:8882/ (WordPress 7.0, PHP 8.4, SQLite)
- **Pro state during test:** `BPTB_HAS_PRO = true`, `bptbIsPremium() = true` (premium active)

---

## Automated check results (with evidence)

### 1. Build integrity — PASS
`npm run build` compiled with **0 errors** (only the expected 4 webpack perf/bundle-size advisories, identical to siblings):

```
webpack 5.99.9 compiled with 4 warnings in 27476 ms
```
Error grep: `NO ERROR LINES FOUND`.

All expected bundles present in `build/photography-pricing/`:
```
OK   block.json (38606 bytes)
OK   index.js (4707493 bytes)
OK   index.css (132334 bytes)
OK   view.js (91453 bytes)
OK   view.css (55638 bytes)
OK   render.php (550 bytes)
OK   index.asset.php (214 bytes)
OK   view.asset.php (104 bytes)
```
No partial build / no missing bundle.

### 2. Registration + Pro gate + disable-list — PASS
With premium active:
```
bptb/photography-pricing      : OK
bptb/pricing-table            : OK   (base, no regression)
bptb/saas-pricing             : OK
bptb/hosting-pricing          : OK
bptb/gym-pricing              : OK
bptb/course-pricing           : OK
bptb/agency-pricing           : OK
bptb/salon-pricing            : OK
bptb/wellness-pricing         : OK
bptb/restaurant-pricing       : OK
```
All `bptb/` blocks present in the registry, including the 4 legacy element blocks
(`pricing-comparison`, `price-list`, `pricing-slider`, `coupon-box`) — no regression.

Code path verified in `index.php`: the new block is registered ONLY inside
`if ( BPTB_HAS_PRO && bptbIsPremium() )` via the `$pro_blocks` map
(`'photography-pricing' => 'bptb/photography-pricing'`, line 134), so free users never get it.
The base `bptb/pricing-table` is registered unconditionally OUTSIDE the gate (line 112) — unaffected.

Disable-list honored (live test, then reset):
```
foreach would SKIP photography-pricing: yes (correctly excluded)
base pricing-table affected by disable list: no (registered outside the loop)
disable option reset: "DEFAULT"
```

### 3. No PHP fatals — PASS
`studio site set --debug-log` already enabled; `debug.log` truncated before testing.
`render_block` with **empty attrs** AND with **full block.json defaults** both succeed:
```
EMPTY ATTRS render length: 36980
has wrapper class: yes
has data-attributes: yes
has data-pipecheck: yes
FULL DEFAULTS render length: 36980
```
After server-side render + live editor load + live frontend load, `debug.log` is **0 bytes** —
no fatals, warnings, notices, or deprecations.

### 4. Editor + frontend enqueue (live, authenticated curl) — PASS
Logged in via `wp-login.php` (HTTP 302, `wordpress_logged_in` cookie obtained), created a fixture page
with `<!-- wp:bptb/photography-pricing /-->`, then fetched both surfaces.

**Frontend** (`/bptb-photography-qa-fixture/`, HTTP 200):
```
wrapper present:        wp-block-bptb-photography-pricing
data-attributes:        present
view.js enqueued:       photography-pricing/view.js?ver=a2336d84fbb68e05d3e5
view.css enqueued:      photography-pricing/view.css?ver=1.0.0
content payload:        "Digital" toggle + "MOST BOOKED" present
```

**Editor** (`post.php?post=...&action=edit`, HTTP 200, `wp-block-editor` confirmed):
```
editor script:          b-pricing-table/build/photography-pricing/index.js?ver=1ad4b7af...
editor style:           photography-pricing/index.css?ver=1.0.0
inline var:             bptbpipecheck present
base block editor:      b-pricing-table/build/index.js present (no regression)
sibling editor scripts: 13 bptb editor scripts loaded
```
Server-side render passing does NOT alone prove the editor renders — the editor enqueue + mount
markup were sanity-checked live and are correct.

### 5. block.json description ≤ 110 chars — PASS
```
description: "Editorial photography pricing table with tiered collections, billing toggle, and a featured booked package."
description char length: 107
```
107 ≤ 110. (name `bptb/photography-pricing`, title "Photography Packages", category `widgets`, apiVersion 3, textdomain `b-pricing-table`.)

### 6. Free-PHP budget < 50 KB — PASS
```
find ... -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c | tail -1
   46448 total
```
46,448 bytes < 50,000 (3,552 bytes headroom). render.php shim is 550 bytes; only PHP added was the
shim (counted in src + build copy) + one `$pro_blocks` map line.

### 7. Attribute / options coverage — PASS
Full 14-attribute base schema preserved (`align`, `themeStyle`, `cycles`, `pricingTables`,
`featuresColumn`, `options`, `columns`, `columnGap`, `rowGap`, `textAlign`, `padding`, `shadow`,
`cyclesStyle`, `styles`). Defaults cross-checked against the brief:

- **Cycles:** `monthly` → "Digital" (default, no discount); `annual` → "Album" (hasDiscount, "+ Album" chip); `lifetime` disabled. Matches brief.
- **Plans:** `[0]` "The Portrait" (not featured, `/ session`, "Inquire", 650/950); `[1]` "The Signature Collection" (**featured**, `/ collection`, "Book Your Date", 3200/3950); `[2]` "The Heirloom" (not featured, `/ collection`, "Reserve Your Year", 5800/6900). Prices stored numeric. Matches brief.
- **options.featuredText:** "MOST BOOKED".
- **themeStyle.theme:** `switchable`; **textAlign:** `left`; **columns:** `{desktop:3, tablet:2, mobile:1}`; gaps `30px`.

No promised option missing or non-functional.

### 8. Cross-cutting — PASS
- **Pro gating:** correct (registered only behind the premium guard; dashboard `blocks.js` entry `isPremium: true`, `status: "published"`).
- **Output escaped:** `render.php` uses `get_block_wrapper_attributes()` (auto-escaped) + `esc_attr()` on id / data-attributes / data-pipecheck.
- **Responsive:** `columns` 3/2/1 + `columnGap`/`rowGap`; `style.scss` ships a `@media (max-width: 768px)` query collapsing the featured lift (compiled into `view.css`).
- **i18n:** textdomain `b-pricing-table`; title/description registered server-side via block.json (standard pattern); variant JS adds no bespoke user strings (all controls inherit the base components' i18n).

### Fonts (builder watch-list)
- `fontFamily` values used: **Cormorant Garamond** (serif, plan names + prices) and **Inter** (sans, body/CTA/eyebrow/toggle) — matches brief.
- **All 18 `fontVariant` values are strings** ("400"/"500"/"600") — 0 non-string. This is load-bearing: `bpl-tools/utils/getCSS.js:184` calls `fontVariant?.includes('00i')`; a numeric variant would throw `TypeError: ... .includes is not a function` and crash the editor. Strings are safe.
- Fonts resolve via `bpl-tools` (located at `wp-content/plugins/bpl-tools`, imported as `../../../../bpl-tools/utils/getCSS`). The build resolved it; "Cormorant Garamond" is compiled into both `view.js` and `view.css`. The engine emits `@import url(https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&display=swap)` and writes `font-family: 'Cormorant Garamond', serif;` — so if Google Fonts is unreachable the text **falls back gracefully to the system serif** (no crash, no missing-glyph).

### Re-skin sanity (design treatments in compiled `view.css`)
```
section canvas:   #f4f0e8   (warm ivory — not white, not grey, not dark)
clay accent:      #b5694b   (top-rule, currency, checks, featured CTA)
ink border:       #1c1a17   (featured card 1.5px border)
featured lift:    translateY(-12px)
mobile query:     max-width:768px  (lift collapses, stacks 1-up)
```
Featured "Signature Collection" card highlighted structurally (ink border + 3px clay top-rule +
lift, NO colored fill). Badge "MOST BOOKED" rendered inside `.plan-header` above the name with
`margin-bottom:16px`, so the card's `overflow:hidden` (which clips the top-rule to rounded corners)
does NOT clip the badge — watch-list item #1 resolved.

---

## Issues

| # | Severity | Area | Description |
|---|----------|------|-------------|
| — | — | — | No issues found. No BLOCKERS, no MINOR. |

---

## Metrics summary
- block.json description: **107 chars** (≤ 110) — PASS
- Free-shipped PHP: **46,448 bytes** (< 50,000) — PASS
- Build: 0 errors, all 8 bundles present — PASS
- Registration: new + base + 8 variants + 4 legacy = all OK — PASS
- PHP fatals: none (debug.log 0 bytes) — PASS
- Non-string fontVariant: 0 — PASS

---

VERDICT: PASS
