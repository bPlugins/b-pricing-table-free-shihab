# QA / Bug Report — Online Course Pricing (`bptb/course-pricing`)

- **Phase:** 3 (Tester / QA) of the `/bptb-pipeline` run
- **Block:** `bptb/course-pricing` — "Online Course Pricing"
- **Plugin version:** 2.9.0
- **Date:** 2026-06-13
- **Site:** http://localhost:8882/ (WordPress Studio, WP 7.0, PHP 8.4, SQLite)
- **Premium state during test:** `BPTB_HAS_PRO=true`, `bptbIsPremium()=true`

---

## 1. Automated checks (with evidence)

### 1.1 Build integrity — PASS
`npm run build` finished with **0 errors** (4 webpack performance warnings only — expected, identical to the other variants):
```
webpack 5.99.9 compiled with 4 warnings in 20269 ms
```
All expected bundles present in `build/course-pricing/`:
```
block.json        38029
index.asset.php     214
index.css        131385
index.js        4707141
index.js.LICENSE.txt 234
render.php          545
view.asset.php      104
view.css          54699
view.js           91444
```
`block.json` references resolve to present bundles:
```
editorScript: ['file:./index.js','wp-api']   editorStyle: file:./index.css
viewScript:   file:./view.js                  style:       file:./view.css
render:       file:./render.php               textdomain:  b-pricing-table
```
No partial-build / missing-bundle condition. PASS.

### 1.2 Registration + Pro gate + disable list — PASS
With premium active, all blocks registered (no regression to base or siblings):
```
bptb/course-pricing: OK
bptb/pricing-table: OK          (base — unaffected)
bptb/saas-pricing: OK
bptb/hosting-pricing: OK
bptb/gym-pricing: OK
bptb/pricing-comparison: OK     (legacy Pro)
bptb/price-list: OK             (legacy Pro)
bptb/pricing-slider: OK         (legacy Pro)
bptb/coupon-box: OK             (legacy Pro)
BPTB_HAS_PRO=true   bptbIsPremium=true
```
Code-path verified in `index.php`: `'course-pricing' => 'bptb/course-pricing'` sits **only** inside the
`if ( BPTB_HAS_PRO && bptbIsPremium() )` guard (lines 117–136), in the `$pro_blocks` map, with
`if ( in_array( $block_name, $disabled, true ) ) { continue; }` honoring `bptbDisabledBlocks`. The base
block is registered unconditionally outside the guard (line 112). Free users never get the block.

Disable-list behavior verified live:
```
update_option('bptbDisabledBlocks', ['bptb/course-pricing'])
  -> course-pricing: NOT REGISTERED (GOOD)
  -> bptb/pricing-table: OK   bptb/saas-pricing: OK   (siblings unaffected)
delete_option('bptbDisabledBlocks')  (fresh request)
  -> course-pricing: OK (restored)
```
Fixture cleaned up (option deleted). PASS.

### 1.3 No PHP fatals — PASS
`studio site set --debug-log` (already enabled). Rendered the block server-side with default attributes:
```
do_blocks("<!-- wp:bptb/course-pricing /-->")
RENDER BYTES: 36346
HAS WRAPPER: YES   HAS DATA-ATTRIBUTES: YES   HAS DATA-PIPECHECK: YES
```
`wp-content/debug.log` was **never written** across editor load, frontend load, and server render — no
fatals, no warnings, no new entries. PASS.

### 1.4 Editor + frontend enqueue (live, authenticated curl) — PASS
Logged in via `wp-login.php` (cookie jar), created a published page (id 52) containing
`<!-- wp:bptb/course-pricing /-->`.

**Frontend** (`/bptb-course-pricing-qa-fixture/`):
```
wp-block-bptb-course-pricing            (wrapper present)
data-attributes                          (present)
course-pricing/view.js?ver=29eb77...     (frontend view script enqueued)
course-pricing/view.css?ver=1.0.0        (frontend view style enqueued)
```
**Editor** (`wp-admin/post.php?post=52&action=edit`):
```
course-pricing/index.js?ver=7aa3b7...    (editor script enqueued)
course-pricing/index.css?ver=1.0.0       (editor style enqueued)
bptbpipecheck                            (inline premium var present)
bptb/course-pricing                      (block in editor settings, x2)
```
Editor + frontend enqueue both confirmed (server render alone does not prove editor mounts — editor
enqueue independently verified). Fixture page deleted after test. PASS.

### 1.5 block.json description ≤ 110 chars — PASS
```
description: "Warm, friendly online course pricing table with growth-green accents and a highlighted best-value plan."
char count: 103
```
103 ≤ 110. `category: widgets` (matches base). PASS.

### 1.6 FREE-PHP BUDGET < 50 KB — PASS
```
find ... -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c | tail -1
   39110 total
```
39,110 bytes < 50,000. Headroom ~10.9 KB. The render shim is 545 bytes. PASS.

### 1.7 Attribute / options coverage — PASS
Zero new functional attributes (re-skin only), as specified. Default attributes (read from built
`block.json`) match the brief:
- `themeStyle.theme = "switchable"` (routes to billing-toggle layout).
- `cycles`: Monthly (enabled, **default**), Yearly (enabled, **hasDiscount**, `discountText: "Save 30%"`),
  Lifetime (disabled).
- `pricingTables` (3): Starter `$19`/`$13`, **Pro `$39`/`$27` `isFeatured:true`**, Premium `$79`/`$55`;
  currency `$`, period `mo`; CTAs "Enroll Now" / "Enroll Now" / "Get Started".
- `columns: {desktop:3, tablet:2, mobile:1}`; `options.featuredText: "BEST VALUE"`.
- Feature checklists: Starter 6 rows (4 included / 2 excluded: "Private student community",
  "Certificate of completion"); Pro 6/0; Premium 6/0 — matches the brief and watch-list item 4.
- Featured styling: `featuredBackgroundColor: linear-gradient(180deg, #ECFDF5 0%, #FFFFFF 60%)`
  (emerald-tinted mint→white wash), `featuredBorder: {color:#10B981, width:2px, style:solid}`,
  `featuredShadow` object present (warm emerald glow). Light/friendly, not dark. PASS.
- `data-attributes` JSON decodes cleanly server-side (14 keys, no escaping corruption).

### 1.8 Cross-cutting — PASS
- **Pro gating** correct for free vs premium (verified §1.2).
- **Output escaped**: render.php uses `get_block_wrapper_attributes()`, `esc_attr()`, `wp_json_encode()`.
- **Responsive** sizes present (3/2/1 columns).
- **i18n**: `block.json textdomain = b-pricing-table`. The variant ships only shim files
  (`index.js`, `Edit.js`, `view.js`, icons) — all user-facing strings live in the shared base
  `Components/` (reused verbatim) under the same textdomain; no stray/wrong textdomain in the variant.
- **Re-skin sanity** (rendered output): Starter / Pro / Premium, "Enroll Now", "Get Started",
  "BEST VALUE", "Save 30%", emerald `#10B981`, amber (`F59E0B`/`FEF3C7`/`B45309`) present in compiled
  `view.css`/`index.css`; **Manrope** present, **Poppins absent** (correct — dependency-free fallback per brief).
- **No regression**: sibling source `block.json` names intact (`bptb/saas-pricing`, `bptb/hosting-pricing`,
  `bptb/gym-pricing`); dashboard bundle (`build/admin/dashboard.js`) contains course-pricing + all 3 siblings.
- **readme.txt**: `Stable tag: 2.9.0`, feature bullet + `= 2.9.0 =` changelog entry present.

---

## 2. Issues

| # | Severity | Area | Description |
|---|----------|------|-------------|
| 1 | INFO (not a defect) | Content model | The brief's phrase "What's included" is a descriptive feature-list label, not a schema attribute; this block has no separate feature-section heading attribute (same as base/siblings). The learning checklist rows themselves are present and correct. No action. |
| 2 | INFO (not a defect) | Re-skin colors | Amber (`F59E0B`) is not in the attributes JSON — by design it lives in compiled `style.scss` (`view.css`/`index.css`, with the Save-chip override forced `!important` per build-report). Verified present in CSS. No action. |

No BLOCKER issues. No MINOR defects found.

---

## 3. Manual test guide
`wp-content/plugins/b-pricing-table/bptb-pipeline/runs/course-pricing/test-instructions.html`

---

## Measurements summary
- block.json description: **103 chars** (≤110) — PASS
- Free authored PHP: **39,110 bytes** (<50,000) — PASS
- Server render: 36,346 bytes, wrapper + data-attributes + data-pipecheck present — PASS
- debug.log: not written (no fatals) — PASS

---

VERDICT: PASS
