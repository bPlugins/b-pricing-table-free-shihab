# Bug Report — `bptb/restaurant-pricing` (Restaurant & Catering Pricing, v2.13.0)

**Phase 3 (Tester / QA)** of the /bptb-pipeline run.
**Date:** 2026-06-13 · **Site:** http://localhost:8882/ (Studio, PHP 8.4, WP 7.0, premium active)
**Plugin:** `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/`

---

## Automated check results (with evidence)

### 1. Build integrity — PASS
`npm run build` run twice; both finished clean.

```
EXIT CODE: 0
webpack 5.99.9 compiled with 4 warnings in 26126 ms
```
The 4 warnings are webpack bundle-size perf hints only (no `ERROR in`). All expected bundles present in `build/restaurant-pricing/`:

```
PRESENT: block.json (37871 bytes)
PRESENT: index.js (4706926 bytes)
PRESENT: index.css (131591 bytes)
PRESENT: view.js (91452 bytes)
PRESENT: view.css (54897 bytes)
PRESENT: render.php (549 bytes)
PRESENT: index.asset.php (214 bytes)
PRESENT: view.asset.php (104 bytes)
```
No partial build / missing bundle.

### 2. Registration + Pro gating + disable-list — PASS
Live `studio wp eval` against `WP_Block_Type_Registry` (premium active):

```
bptb/restaurant-pricing     OK
bptb/pricing-table          OK
bptb/saas-pricing           OK
bptb/hosting-pricing        OK
bptb/gym-pricing            OK
bptb/course-pricing         OK
bptb/agency-pricing         OK
bptb/salon-pricing          OK
bptb/wellness-pricing       OK
bptb/pricing-comparison     OK
bptb/price-list             OK
bptb/pricing-slider         OK
bptb/coupon-box             OK
PREMIUM:true   HAS_PRO:true
```
New block registered; base `bptb/pricing-table` and all 11 sibling/legacy blocks unaffected (no regression).

**Code path** — `index.php` lines 117–140: the new block is registered ONLY inside `if ( BPTB_HAS_PRO && bptbIsPremium() )`, via `$pro_blocks['restaurant-pricing'] => 'bptb/restaurant-pricing'`, and the `foreach` does `if ( in_array( $block_name, $disabled, true ) ) { continue; }` against `get_option('bptbDisabledBlocks')`. The base block is `register_block_type()`-ed unconditionally above the guard. Free users never get the variant.

**Disable-list end-to-end test** (set option → fresh init → restore):
```
restaurant-pricing registered: NO (correctly disabled)
base pricing-table registered: YES (unaffected)
agency-pricing registered: YES (unaffected)
... (after restore) restaurant-pricing re-registered: YES
```

### 3. No PHP fatals — PASS
Debug log enabled (`studio site set --debug-log`). Cleared log, rendered the block with default attributes via `render_block()`, plus loaded the editor and a published frontend page. `wp-content/debug.log` was **never created** — no fatals, notices, warnings, or deprecations.
```
no debug.log (clean)
```

### 4. Editor + frontend enqueue (LIVE, authenticated curl) — PASS
Created a published page fixture containing the block, logged in via `wp-login.php` (cookie jar), then fetched both surfaces.

**Frontend** (`HTTP 200, 111043 bytes`):
```
wp-block-bptb-restaurant-pricing      <- mount wrapper present
data-attributes=                      <- present
data-pipecheck=                       <- present
restaurant-pricing/view.js?ver=80e3c63a...   <- frontend script enqueued
restaurant-pricing/view.css?ver=1.0.0        <- frontend style enqueued
```
Catering defaults found in markup: The Signature, Reserve This Menu, Book a Tasting, Request a Quote, Buffet, Plated, guest, Chef Plated, CHEF (badge text in data-attributes JSON, hydrated by React).

**Editor** (`HTTP 200, 984720 bytes`, `block-editor`/`edit-post`/`wp-block-editor` present):
```
restaurant-pricing/index.js     <- variant editorScript enqueued
restaurant-pricing/index.css    <- variant editorStyle enqueued
restaurant-pricing/view.css
bptbpipecheck                   <- premium-gate inline var present
```
Editor enqueue confirmed independently of server-side render.

### 5. block.json description ≤ 110 chars — PASS
From `build/restaurant-pricing/block.json` (matches src):
```
"Moody fine-dining catering pricing table with per-guest tiers, billing toggle, and a gold featured menu."
LENGTH: 104
```
**104 characters** (≤ 110). `name: bptb/restaurant-pricing`, `title: Restaurant & Catering Pricing`, `category: widgets`, `apiVersion: 3`.

### 6. FREE-PHP BUDGET < 50 KB — PASS
```
find ... -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c | tail -1
   44971 total   (59 files)
```
**44,971 bytes** < 50,000. `render.php` is a 549-byte thin shim (`get_block_wrapper_attributes()` + `id` + escaped `data-attributes` JSON + `data-pipecheck`); only the one-line `$pro_blocks` entry added to `index.php`.

### 7. Attribute / options coverage — PASS
Variant `block.json` attribute keys are **identical** to base (`src/block.json`) and the `agency-pricing` template — 14 keys, none missing, none extra:
```
base count: 14 | restaurant count: 14 | agency count: 14
missing in restaurant (vs base): NONE
extra in restaurant (vs base): NONE
restaurant vs agency parity: IDENTICAL KEYS
```
Brief option list verified against defaults:
- `themeStyle.theme = switchable`
- Cycles: `monthly=Buffet` (default) | `annual=Plated` (disc: "Chef Plated") | `lifetime` disabled
- Featured badge `options.featuredText = "CHEF'S CHOICE"`
- Responsive columns `{desktop:3, tablet:2, mobile:1}`
- Heading/price typography `Playfair Display`; all 18 `fontVariant` fields are **strings** (no `getTypoCSS` editor-crash risk)
- Prices (all match brief):
```
PASS: The Social Buffet $32 / Plated $46
PASS: The Signature Buffet $58 / Plated $74   (isFeatured: true)
PASS: The Grand Buffet $89 / Plated $118
```
- Feature rows: The Social 4✓/2✗, The Signature 6✓/1✗, The Grand 7✓/0✗ (matches brief)
- CTAs: "Request a Quote" / "Reserve This Menu" / "Book a Tasting"
All editor controls come from the base panels (`Settings`, `Theme`, `Style`) reused verbatim by `Components/Edit.js` — no bespoke panel, nothing missing.

### 8. Cross-cutting — PASS
- **Pro gating:** correct for free (never registered) vs premium (registered). Verified above.
- **Output escaping:** `render.php` escapes `id` (`esc_attr`), `data-attributes` (`esc_attr( wp_json_encode(...) )`), `data-pipecheck` (`esc_attr`); wrapper via `get_block_wrapper_attributes()`.
- **Responsive:** `styles.columns` desktop/tablet/mobile present; `@media(max-width:768px)` in built `view.css`; `style.scss` collapses the featured lift (`transform: none`) at ≤768px.
- **i18n:** the variant's thin files contain no user-facing strings; all translatable UI comes from the shared base components, which use the `b-pricing-table` textdomain. No new untranslated strings introduced.
- **Apostrophe:** `featuredText` stored as a plain `'` (no `&#039;`/`&apos;` literal); rendered client-side by React.

### Design fidelity (re-skin sanity) — PASS
- Espresso gradient canvas `#1a1614 → #211b18` present in `style.scss` + built `view.css`.
- Standard card bg `#262019`, featured cream bg `#F7F2E9`, featured title espresso `#26201A`, featured CTA solid gold `#D6B26E` — encoded in `styles`/`styles.featured` defaults and emitted as inline CSS (confirmed present in rendered HTML).
- Champagne-gold `#D6B26E` accent + `translateY(-14px)` featured lift in `view.css`.
- `bptb/restaurant-pricing` is the inverse of `agency-pricing` (dark canvas + cream featured card vs light canvas + dark featured card) — visually distinct.

### Housekeeping
- Dashboard: `src/admin/utils/blocks.js` entry (`bptb/restaurant-pricing`, title, `restaurantPricingIcon`, premium) + `src/admin/utils/icons.js` icon present.
- `readme.txt`: Stable tag 2.13.0, Pro-feature bullet, `= 2.13.0 =` changelog entry present.
- `index.php`: `Version: 2.13.0`, `BPTB_VERSION` fallback `2.13.0`.
- Test fixtures removed; `bptbDisabledBlocks` restored to `[]`; block still registered; no debug.log left behind.

---

## Issues

| # | Severity | Area | Description |
|---|----------|------|-------------|
| — | — | — | No BLOCKER or MINOR issues found. |

Note: the 4 webpack build warnings are bundle-size performance hints emitted for every block in this plugin (not specific to this variant) and are not defects.

---

**Description char count:** 104 / 110
**Measured free-PHP size:** 44,971 / 50,000 bytes

**VERDICT: PASS**
