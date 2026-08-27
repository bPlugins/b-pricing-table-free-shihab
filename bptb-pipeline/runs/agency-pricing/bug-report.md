# Bug Report — `bptb/agency-pricing` (Agency Pricing, v2.10.0)

Phase 3 (Tester / QA) of the /bptb-pipeline run. Block under test: `bptb/agency-pricing` — an
industry re-skin of the base `bptb/pricing-table` (quiet-luxury premium-neutral agency retainer
table). Site: WordPress Studio, `http://localhost:8882/`, PHP 8.4 / WP 7.0, premium active.

## Automated check results (with evidence)

### 1. Build integrity — PASS
`npm run build` finished with **0 errors** (4 webpack perf/size warnings only):
```
webpack 5.99.9 compiled with 4 warnings in 22038 ms
```
All expected bundles present in `build/agency-pricing/`:
```
block.json  index.asset.php  index.css  index.js  index.js.LICENSE.txt
render.php  view.asset.php   view.css   view.js
```
No partial-build / missing-bundle condition. render.php, view.js, view.css all emitted.

### 2. Registration + Pro gate — PASS
Premium active on the test site:
```
HAS_PRO=yes
isPremium=yes
```
All 10 blocks registered (new + base + 4 variants + 4 legacy element blocks):
```
bptb/agency-pricing => OK
bptb/pricing-table => OK
bptb/saas-pricing => OK
bptb/hosting-pricing => OK
bptb/gym-pricing => OK
bptb/course-pricing => OK
bptb/pricing-comparison => OK
bptb/price-list => OK
bptb/pricing-slider => OK
bptb/coupon-box => OK
```
Code path verified in `index.php`: the new block is registered ONLY inside
`if ( BPTB_HAS_PRO && bptbIsPremium() )` via the `$pro_blocks` map
(`'agency-pricing' => 'bptb/agency-pricing'`), so free users never get it. The base
`bptb/pricing-table` is registered unconditionally via `register_block_type( __DIR__ . '/build' )`.

Disable-list (`bptbDisabledBlocks`) respected — tested live:
```
# with ["bptb/agency-pricing"] in bptbDisabledBlocks:
agency-pricing=UNREGISTERED
pricing-table=REGISTERED        (base unaffected)
# after removing the option:
agency-pricing=REGISTERED
```
Fixture cleaned up — `bptbDisabledBlocks=__ABSENT__` after the test.

### 3. No PHP fatals — PASS
`wp-content/debug.log` cleared to 0 bytes, then rendered the block with default attributes
plus base + gym + saas siblings. Server render of the new block:
```
RENDER_LEN=36091
HAS_WRAPPER=yes
HAS_DATA_ATTR=yes
HAS_PIPECHECK=yes
```
After ALL renders the debug.log is still **0 bytes** — no fatals / warnings / notices, and no
mention of `agency` or `Fatal` in the log.

### 4. Editor + frontend enqueue (live, authenticated curl) — PASS
Authenticated as admin (login HTTP 302 → wp-admin HTTP 200, "Howdy"). Created fixture post
(id 58) containing `<!-- wp:bptb/agency-pricing /-->`.

**Frontend** (`/2026/06/13/bptb-agency-qa-fixture/`, HTTP 200):
- Wrapper markup present: `wp-block-bptb-agency-pricing`
- `data-attributes` present, `data-pipecheck` present
- Frontend view script enqueued: `.../build/agency-pricing/view.js`
- Frontend view style enqueued: `id='bptb-agency-pricing-style-css' .../build/agency-pricing/view.css`

**Editor** (`post.php?post=58&action=edit`, HTTP 200, confirmed block-editor):
- Editor script enqueued: `.../build/agency-pricing/index.js`
- Editor style enqueued: `id='bptb-agency-pricing-editor-style-css' .../build/agency-pricing/index.css`
- Premium gate var present: `const bptbpipecheck =  true;`
- Base editor script `bptb-pricing-table-editor-script` + `build/index.js` still present (no regression).

### 5. block.json description ≤ 110 chars — PASS
```
desc: Premium quiet-luxury agency retainer pricing table with monthly/quarterly toggle and a dark featured plan.
len: 106
```
106 characters (limit 110). Read from `build/agency-pricing/block.json`.

### 6. Free-PHP budget < 50 KB — PASS
```
find wp-content/plugins/b-pricing-table -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' -print0 | xargs -0 wc -c | tail -1
   40573 total
```
**40,573 bytes** authored free PHP — under the 50,000-byte limit (+~545-byte render.php + 1
index.php line vs. prior runs).

### 7. Attribute / options coverage — PASS
`build/block.json` vs `build/agency-pricing/block.json` attribute key diff:
```
base attr count: 14 | agency attr count: 14
only in base: []
only in agency (NEW): []
```
All base controls inherited 1:1 — no new and no missing attributes (confirms the design-only
re-skin). Style variations present and matched: `["basic","standard","ultimate"]`. Supports
`{"align":["wide","full"],"html":false}`, category `widgets` (matches base).

Default content decoded from the rendered `data-attributes` matches the brief exactly:
- Plans: Starter / **Growth [FEATURED]** / Scale
- Featured badge text: `RECOMMENDED`
- Cycles: Monthly (`isDefault`, hasDiscount false) | Quarterly (hasDiscount true, "Save 2 months") |
  Lifetime (`isEnabled: false` — disabled by default)
- Prices: Starter 1500/1250, Growth 3500/2900, Scale 7500/6250; currency `$`, period `mo`
- CTAs: "Book a Call" / "Book a Call" / "Talk to Us"
- `themeStyle.theme = switchable` (toggle active on insert)
- Responsive columns desktop 3 / tablet 2 / mobile 1; featuresColumn 1/1/1; columnGap 30px

### 8. Cross-cutting — PASS
- **Pro gating** correct for free vs premium (gate + disable-list verified above).
- **Output escaping** in `render.php`: `get_block_wrapper_attributes()` (escaped),
  `esc_attr()` on `id`, `data-attributes` (JSON), and `data-pipecheck`. No raw echo of attributes.
- **Responsive sizes** present (columns/featuresColumn objects with desktop/tablet/mobile keys).
- **i18n**: `textdomain: b-pricing-table` in block.json; no wrong-domain `__()/_x()` calls in
  `src/agency-pricing/`.
- **No new font dependency**: Playfair Display is sourced from the existing bpl-tools fontLists
  (grep-confirmed under `src/bpl-tools`), not bundled/enqueued externally. All 18 `fontVariant`
  values are strings (0 non-string) — the `getTypoCSS` `.includes()/.replace()` crash class is avoided.
- **Regression**: base `bptb/pricing-table` renders (34,064 bytes, wrapper present); gym/saas
  siblings render; all 10 blocks register; readme.txt Stable tag 2.10.0 + changelog entry present;
  admin Blocks-page entry ("Agency Pricing") added in `src/admin/utils/blocks.js`.

## Issues

| # | Severity | Area | Description |
|---|----------|------|-------------|
| — | — | — | No BLOCKERS found. No MINOR issues found in automated checks. |

### Notes for the manual pass (not defects — covered in test-instructions.html)
- The visual fidelity items on the build report watch-list (serif actually loading on a
  Google-Fonts-blocked site, dark-card legibility, featured-lift collapse at ≤768px, RECOMMENDED
  badge not clipped with `align: full`, distinctiveness vs the other 4 variants) are visual/rendering
  concerns that require a human eye in a browser. They are scripted in the manual test guide; the
  automated layer confirms the data, enqueues, and absence of errors that would block them.

## Measurements summary
- block.json description: **106 / 110 chars** — PASS
- Free authored PHP: **40,573 / 50,000 bytes** — PASS
- Build: 0 errors (4 warnings) — PASS
- All bundles present — PASS
- All 10 blocks registered, base unaffected — PASS
- debug.log after renders: 0 bytes — PASS

## VERDICT: PASS
