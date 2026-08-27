# Bug Report — `bptb/wellness-pricing` (Yoga & Wellness Pricing, v2.12.0)

**Phase 3 (Tester / QA).** Date: 2026-06-13. Site: `http://localhost:8882/` (Studio, PHP 8.4, WP 7.0, premium active).

All checks were executed live; evidence is quoted below.

---

## 1. Build integrity — PASS

`npm run build` → webpack compiled with **0 errors** (4 standard bundle-size perf warnings):

```
webpack 5.99.9 compiled with 4 warnings in 24987 ms
```
The `✖ 1 problem (0 errors, 1 warning)` line is an **eslint** warning, not a webpack/build error.

All expected bundles present in `build/wellness-pricing/` (matches the `salon-pricing` sibling exactly):

```
block.json (37,968)  index.js  index.css  view.js (91,450)  view.css (54,784)
render.php (547)  index.asset.php  view.asset.php  index.js.LICENSE.txt
```
No partial-build / missing-bundle issue.

## 2. Registration & Pro gate — PASS

```
BPTB_HAS_PRO=true
premium=yes
bptb/wellness-pricing          => OK
bptb/pricing-table             => OK     (base — no regression)
bptb/saas-pricing  hosting  gym  course  agency  salon  => all OK
bptb/pricing-comparison  price-list  pricing-slider  coupon-box => all OK
```

Code path verified in `index.php`: the new block is registered **only** inside
`if ( BPTB_HAS_PRO && bptbIsPremium() )` via the `$pro_blocks` map entry
`'wellness-pricing' => 'bptb/wellness-pricing'`, and the `foreach` loop skips any block in
`get_option('bptbDisabledBlocks', [])`. The base block is registered unconditionally (`register_block_type( __DIR__ . '/build' )`).

**Disable-list fixture (created + cleaned up):**
```
set disabled=[bptb/wellness-pricing]
wellness (disabled)  => UNREGISTERED(OK)
salon  (not disabled) => OK
base   (not disabled) => OK
-- cleanup --
deleted bptbDisabledBlocks option
wellness (fresh process, re-enabled) => OK   (disabled option now = "NOT_SET")
```
Disabling unregisters only the target block; cleanup confirmed (option deleted, re-registers).

## 3. PHP fatals — PASS

Debug logging enabled. After rendering all 12 blocks (base + 6 variants + wellness + 4 legacy):
```
wc -c wp-content/debug.log  =>  0
grep -aiE "fatal|parse error|uncaught|wellness" debug.log  =>  (no matches)
```
No fatals, warnings, or notices. `render.php` is fully escaped (`get_block_wrapper_attributes()`, `esc_attr()`, `wp_json_encode()`); no raw echo of user data.

## 4. Editor + frontend enqueue (live, authenticated) — PASS

Logged in via `wp-login.php` (cookie jar). Test page created and rendered, then deleted.

**Frontend** (`/bptb-wellness-test/`):
```
wp-block-bptb-wellness-pricing            (wrapper present)
data-attributes=                          (present)
data-pipecheck=                           (present)
wellness-pricing/view.js?ver=99a21aa1...  (frontend script enqueued)
wellness-pricing/view.css?ver=1.0.0       (frontend style enqueued)
```

**Editor** (`/wp-admin/post.php?post=62&action=edit`):
```
bptb-pricing-table-editor-script          (shared editor handle)
bptbpipecheck                             (Pro-gate inline var present)
wellness-pricing/index.js?ver=7d42f487... (variant editor script enqueued)
wellness-pricing/index.css?ver=1.0.0      (variant editor style enqueued)
bptb/wellness-pricing                     (referenced in editor settings)
```
Editor enqueue confirmed independently of the server-side render.

## 5. block.json description ≤ 110 chars — PASS

```
DESC=Calm, earthy yoga & wellness membership pricing table with monthly/annual toggle and a sage featured plan.
DESC_LEN=106 chars (mb=106)
```
**106 / 110.** PASS.

## 6. Free-PHP budget ≤ 50 KB — PASS

```
find ... -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c | tail -1
=> 43498 total
```
**43,498 B < 50,000 B.** PASS.

## 7. Attribute / options coverage — PASS

All 14 promised attributes present in built block.json:
```
align themeStyle cycles pricingTables featuresColumn columns columnGap rowGap
textAlign padding shadow options cyclesStyle styles  — all OK
styles has featured override: True
options.featuredText: MOST PRACTICED
```
Defaults verified against the brief:
- Plans: **Ground / Flow (featured) / Sanctuary**; monthly $79/$129/$179, annual $66/$108/$149; period `/mo`; currency `$`.
- Features: Ground 4 included + 2 excluded (Unlimited in-studio, Guest passes); Flow 5 included + 1 excluded (Family sharing); Sanctuary 6 included. Exact copy matches research (e.g. "6 classes / month", "On-demand video library").
- CTAs: "Start Practicing" / "Join the Studio" / "Become a Member".
- Cycles: Monthly (default) + Annual (`hasDiscount:true`, "Save 2 Months"); **Lifetime disabled** (`isEnabled:false`).
- `themeStyle.default = {theme:"switchable"}` (toggle visible on insert).
- Block style variations: `basic` / `standard` / `ultimate`.
- `apiVersion:3`, `category:"widgets"`, `textdomain:"b-pricing-table"`, `supports.align=[wide,full]`, `supports.html=false`, responsive `columns 3/2/1`.

## 8. Cross-cutting — PASS

- **Pro gating:** correct (section 2). `Edit.js` sets `isPremium` from `bptbpipecheck` (defaults true inside the Pro-only block); RichText wrapped in `BControlPro`.
- **Output escaped:** `render.php` escapes all output; no user data echoed raw.
- **Responsive:** `style.scss` includes `@media (max-width:768px)` collapsing the featured-card `translateY(-14px)` lift so cards stack cleanly on mobile.
- **i18n:** `textdomain` = `b-pricing-table`; no untranslated user-facing PHP strings (render shim emits only attributes/markup).
- **Re-skin reuse:** `Edit.js` / `view.js` import the shared base `Components/*` verbatim; differentiation is default-values + SCSS only (matches salon/agency pattern).
- **Version:** `index.php` header `Version: 2.12.0` + `BPTB_VERSION` fallback `2.12.0`; `readme.txt` Stable tag 2.12.0 + `= 2.12.0 =` changelog section present.
- **Dashboard:** `blocks.js` entry — title "Yoga & Wellness Pricing", `isPremium:true`, `status:"published"`, `wellnessPricingIcon` imported.

## 9. Regression — PASS

Server-side render of base + all siblings + legacy blocks (all produce their wrapper, non-empty):
```
bptb/pricing-table   len=34064 wrapper=yes      bptb/saas-pricing    len=35139 wrapper=yes
bptb/salon-pricing   len=36154 wrapper=yes      bptb/agency-pricing  len=36091 wrapper=yes
bptb/course-pricing  len=36346 wrapper=yes      bptb/gym-pricing     len=37675 wrapper=yes
bptb/hosting-pricing len=36764 wrapper=yes
pricing-comparison 19071  price-list 18089  pricing-slider 18503  coupon-box 14087
```
No regression.

---

## Issues

| # | Severity | Area | Description |
|---|----------|------|-------------|
| 1 | MINOR (non-blocking, by design) | Content | No dedicated per-plan `reassurance` micro-copy field was added. The research brief marked this field **optional**; the build reused existing fields instead. Visual "reassurance line" not present as a distinct attribute. Not a defect — documented for completeness. |
| 2 | MINOR (informational) | Typography | Serif display (Playfair Display) renders only if the picker font loads on the test environment; otherwise degrades to a generic serif/sans. No new font dependency is bundled (matches the brief). No crash observed. |

No BLOCKER issues found.

## Measured summary

- Description: **106 chars** (limit 110) — PASS
- Free PHP: **43,498 B** (limit 50,000) — PASS
- Build: 0 webpack errors; all bundles present — PASS
- Registration: Pro-gated + disable-list correct; base + all siblings intact — PASS
- PHP fatals: none (debug.log empty) — PASS
- Editor + frontend enqueue: confirmed live — PASS

**VERDICT: PASS**
