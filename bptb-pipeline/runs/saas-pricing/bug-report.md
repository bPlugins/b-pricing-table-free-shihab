# Bug Report — SaaS Pricing (`bptb/saas-pricing`)

Phase 3 (Tester / QA) of the `/bptb-pipeline` run for the **b-pricing-table** plugin.
Block: **SaaS Pricing** (`bptb/saas-pricing`), plugin **v2.6.0**.
Site: WordPress Studio at `http://localhost:8882/` (PHP 8.4 / WP 7.0). Date: 2026-06-13.

This block is an **industry re-skin** of the base `bptb/pricing-table`: it inherits the
base content model, settings panels and deep-styling engine verbatim (14/14 attribute
parity) and differs only in SaaS-tuned default attribute values.

---

## 1. Build integrity — PASS

`npm run build` → **webpack 5.99.9 compiled with 4 warnings** (entrypoint-size warnings
only; identical class of warning as the base block). No errors.

```
saas-pricing/index (4.61 MiB)
    saas-pricing/index.css
    saas-pricing/index.js
    saas-pricing/index.asset.php
webpack 5.99.9 compiled with 4 warnings in 10298 ms
```

ESLint on the build pipeline reports `0 errors, 1 warning`.

All expected bundles present in `build/saas-pricing/`:

```
block.json   36704
index.asset.php 214
index.css    131136
index.js     4705851
index.js.LICENSE.txt 234
render.php   543
view.asset.php 104
view.css     54454
view.js      91442
```

block.json (editorScript→index.js, viewScript→view.js, style→view.css,
editorStyle→index.css, render→render.php) — all bundles accounted for; no partial build.

## 2. Registration + Pro gate + disable list — PASS

With premium active (`BPTB_HAS_PRO: true`, `bptbIsPremium: true`):

```
saas-pricing: OK
base pricing-table: OK
pricing-comparison: OK
price-list: OK
pricing-slider: OK
coupon-box: OK
```

Base block and all four pre-existing Pro blocks are **unaffected** (still registered).

**Code-path verified:** `saas-pricing` appears exactly once in `index.php` (line 126),
inside the `if ( BPTB_HAS_PRO && bptbIsPremium() )` guard's `$pro_blocks` map. Free users
never register it. The block respects `bptbDisabledBlocks` (the existing `foreach`
skips disabled names).

**Disable-list round-trip:**

```
set disabled: ["bptb/saas-pricing"]
with saas disabled -> registered? MISSING(correctly skipped)
base still registered? OK
deleted option
after re-enable -> registered? OK
```

## 3. No PHP fatals — PASS

`studio site set --debug-log` active. `debug.log` truncated, then exercised via
server-side render + live editor load + live frontend load.

```
=== render again to surface any fatal in debug.log ===
rendered
=== debug.log new content ===
--- total lines in debug.log: 0 ---
```

After editor + frontend live loads: `debug.log` total lines = **0**. No fatals, no
warnings, no deprecation notices.

## 4. Editor + frontend enqueue (live curl) — PASS

**Frontend** (test post, authenticated render, follows permalink redirect, HTTP 200):

```
wp-block-bptb-saas-pricing          <- mount wrapper present
data-attributes=                    <- present
data-pipecheck='1'                  <- present (switchable theme not blurred)
saas-pricing/view.js?ver=f1151556790c119cee58   <- frontend script enqueued
saas-pricing/view.css?ver=1.0.0                 <- frontend style enqueued
```

**Editor** (logged in as admin via wp-login.php cookie jar, post.php?action=edit, HTTP 200):

```
build/saas-pricing/index.js?ver=30903966d516c4d2fc09   <- editor script enqueued
build/saas-pricing/index.css?ver=1.0.0                 <- editor style enqueued
const bptbpipecheck =  true                            <- Pro inline var present
```

All five Pro blocks' editor scripts register in the editor (coupon-box, price-list,
pricing-comparison, pricing-slider, saas-pricing).

## 5. block.json description ≤ 110 chars — PASS

```
description: "Modern indigo SaaS pricing table with monthly/yearly toggle, annual-savings chip and a highlighted plan."
description length: 104
```

**104 characters** (≤ 110).

## 6. Free-PHP budget < 50 KB — PASS

```
find . -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' -print0 | xargs -0 wc -c | tail -1
   34733 total
```

**34,733 bytes** (< 50,000). New render shim is ~543 bytes.

## 7. Attribute / options coverage — PASS

Attribute-key parity vs base block.json: **14 base / 14 saas, none missing, none extra.**
`supports` parity: `{"align":["wide","full"],"html":false}`. Confirms the brief's
requirement of zero new functional attributes; the full base Inspector (cycles editor,
plan/feature repeaters, columns, typography, colors, border/shadow/spacing, featured
settings, button styling) is inherited.

SaaS-tuned defaults shipped on insert (verified in block.json + server render):

```
themeStyle default: {"theme":"switchable"}
options.featuredText: Most popular
cycles: Monthly(default), Yearly [disc:Save 20%], Lifetime (disabled)
plans: Starter $0 [Get started] | Pro $29 *FEATURED* [Start free trial] | Business $79 [Contact sales]
```

Server render confirmed: exactly **one** `isFeatured:true`, "Most popular" badge text,
yearly prices present (Pro $23, Business $63), monthly prices (Pro $29, Business $79).

## 8. Cross-cutting — PASS

- **Pro gating:** correct for free (not registered) vs premium (registered); only inside
  the guard. `data-pipecheck='1'` on the frontend so the switchable theme renders without
  the base block's upgrade blur.
- **Output escaping:** `render.php` uses `get_block_wrapper_attributes()`, `esc_attr()`
  on id / `data-attributes` (`wp_json_encode`) / `data-pipecheck`. Frontend `view.js`
  passes RichText HTML through `sanitizeHTML()`.
- **Responsive:** `columns`, `featuresColumn`, `columnGap`, `rowGap` inherited (desktop 3
  / tablet 2 / mobile 1 base defaults). Featured-lift removed ≤768px per build report.
- **i18n:** no hardcoded translatable strings in the variant; it reuses base components
  which use the `b-pricing-table` textdomain. No foreign textdomain found in
  `src/saas-pricing/`.
- **fontVariant safety:** no string `fontVariant` keys in block.json (numeric
  `fontWeight` only) — avoids the `getTypoCSS` `.includes()` editor crash.

---

## Re-skin functional sanity (inherited behavior)

The variant reuses the base `switchable` theme renderer (`Components/Backend/Theme` and
`Components/Frontend/Theme` route `switchable` → `SwitchablePricingTable`) verbatim, and
ships identical attribute schema. The billing-cycle toggle, featured-plan highlight,
feature check/uncheck rows, CTA links and responsive columns are the base block's already
shipping behavior — the data model that drives them is present and correct on insert
(verified in the rendered `data-attributes`). The interactive runtime swap (Monthly↔Yearly
price change, hover states, badge overlap) is JS-hydrated by `view.js` and is covered by
the manual test guide (`test-instructions.html`) for human visual confirmation, as it
cannot be asserted from server-side HTML alone.

---

## Issues

| # | Severity | Area | Description |
|---|----------|------|-------------|
| — | — | — | No BLOCKER issues found. |
| — | — | — | No MINOR issues found. |

Notes (informational, not defects):
- Entrypoint-size webpack warnings exist (4.6 MiB index.js) — same pattern as the base
  block and all sibling Pro blocks; not introduced by this block.
- Featured-card lift (`translateY(-12px)`) + top-center badge (`top:-50px`) — visually
  validate against wide/full alignment per builder watch-list item 2 (covered in manual
  guide). Server-side and registration checks show no issue.

---

## Measurements summary

- block.json description length: **104** (limit 110) — PASS
- Free-shipped authored PHP: **34,733 bytes** (limit 50,000) — PASS
- Attribute parity with base: **14/14** — PASS
- Blocks registered (premium): **6/6** — PASS
- New debug.log entries: **0** — PASS

---

VERDICT: PASS
