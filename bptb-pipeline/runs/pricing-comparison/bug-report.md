# Bug report: bptb/pricing-comparison (Tester / QA phase)

Run date: 2026-06-12 · Plugin: b-pricing-table v2.2.0 · Site: http://localhost:8882/ (WordPress Studio, WP 7.0 / PHP 8.4)

## 1. Automated results

### 1.1 Build integrity — PASS
`npm run build` (wp-scripts / webpack 5.99.9):

```
webpack 5.99.9 compiled with 3 warnings in 5481 ms
```

0 errors; the 3 warnings are the pre-existing bundle-size + Dart Sass legacy-API notices documented by the builder.

`build/pricing-comparison/` contains **all** expected bundles:

```
block.json  index.asset.php  index.css (81,655 B)  index.js (1,263,460 B)
index.js.LICENSE.txt  render.php (505 B)  view.asset.php  view.css (6,603 B)  view.js (23,069 B)
```

### 1.2 Registration & Pro gate — PASS
On normal load (this dev site has **no premium license**):

```
base: OK
comparison: MISSING
BPTB_HAS_PRO: true
bptbIsPremium: false
version: 2.2.0
```

- Base `bptb/pricing-table` still registered — no regression.
- `bptb/pricing-comparison` correctly ABSENT without a license — the gate works.
- Code path verified in `index.php` (lines 117–129): registration happens **only** inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` via the `$pro_blocks` map, and each entry is skipped when present in the `bptbDisabledBlocks` option (strict `in_array`, non-array option normalized).
- With a temporary fixture simulating the premium registration path: `FIXTURE-REGISTERED`.
- Disable-list test (option set to `["bptb/pricing-comparison"]`, same skip logic): `disabled-list test: SKIPPED (PASS)`; option restored afterwards. Fixture mu-plugin and test page deleted; post-cleanup re-check: `comparison registered: MISSING (gate restored)`, `base: OK`.

### 1.3 PHP fatals / debug.log — PASS
Debug log enabled (`studio site set --debug-log`). Baseline `wp-content/debug.log` = 61,108 bytes. After (a) `do_blocks('<!-- wp:bptb/pricing-comparison /-->')` with default attributes, (b) a full editor load of a post containing the block, and (c) a frontend page load: debug.log **unchanged at 61,108 bytes** — zero new entries. (Existing tail entries are "already registered" notices from unrelated plugins, pre-dating this phase.)

Server render output:

```
registered: OK
render length: 19070
has wrapper class: YES
has data-attributes: YES
has data-pipecheck: YES
unescaped <script>: NO
```

`render.php` escapes correctly: `get_block_wrapper_attributes()`, `esc_attr( $id )`, `esc_attr( wp_json_encode( $attributes ) )`.

### 1.4 Editor + frontend enqueues (live, authenticated curl) — PASS
Logged in via `wp-login.php` cookie jar against http://localhost:8882/, test page id 41 created with the block.

Editor (`post.php?post=41&action=edit`):

```
bptb-pricing-comparison-editor-script
pricing-comparison/index.css?ver=1.0.0' media='all' />
pricing-comparison/index.js?ver=0a8c21c26750735e2a13
const bptbpipecheck =  false;
```

Frontend (`/qa-pricing-comparison/`, note: `?page_id=41` 301s to the pretty permalink — use `-L`):

```
wp-block-bptb-pricing-comparison  (mount wrapper present, 2 matches)
data-attributes=                  (1 payload)
id='bptbPricingComparison-2'
pricing-comparison/view.js?ver=9076493dde1c6017bf85
bptb-pricing-comparison-view-script-js
bptb-pricing-comparison-style-inline-css   (view.css inlined by WP)
```

### 1.5 block.json description — PASS
```
desc: Side-by-side plan comparison table with sticky header, feature groups, tooltips, and a highlighted plan.
chars: 104
```
**104 chars ≤ 110.**

### 1.6 Free-PHP budget — PASS
```
find … -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c | tail
   29150 total
```
**29,150 bytes < 50,000.** (New `render.php` is 505 B; no other PHP added.)

### 1.7 Attribute / option coverage — PASS (2 minor brief deviations, see issues)
- block.json attributes: `align, cycles, enableCycles, featureGroups, plans, styles, tableOptions` — matches the brief's groups.
- `tableOptions` defaults contain every promised key: `stickyHeader, stickyOffset, rowHover, columnHover, zebraStripes, showGroupHeaders, expandAllButton, footerCtaRow, mobileMode, mobileVisiblePlans, mobileBreakpoint, firstColumnWidth, cellAlign, firstColAlign` — and **all 14 are wired to controls in `Components/Settings/General.js`** (grep-verified).
- `styles` exposes all 11 promised sections: `button, cells, container, cyclesStyle, featureLabel, groupRow, header, highlight, highlightButton, icons, tooltip`.
- Default sample matches the brief: 3 plans / 3 groups / 12 rows, mixed value types.
- Value types include all five: `check | cross | dash | text | textWithCheck`.

### 1.8 Cross-cutting — PASS
- **Pro gating:** registration-level gate verified (1.2); dashboard `blocks.js` lists it `isPremium: true`; editor `bptbpipecheck` global printed.
- **Escaping:** wrapper attrs/id/JSON escaped (1.3); rendered HTML contains no unescaped `<script>` from attributes.
- **Responsive:** `Style.js` emits desktop rules plus tablet/mobile blocks via bpl-tools `tabBreakpoint` / `mobileBreakpoint` media-query wrappers; responsive paddings/width/first-column-width confirmed per device.
- **i18n:** 177 `__()` calls in `src/pricing-comparison/`, **0** with a wrong textdomain (all `b-pricing-table`); `block.json` `textdomain: b-pricing-table`.
- **readme.txt:** Stable tag 2.2.0 + full `= 2.2.0 =` changelog entry present.

## 2. Issues

| # | Severity | Issue | Detail |
|---|----------|-------|--------|
| 1 | MINOR | Brief deviation: per-plan button `icon` and per-plan `isCustomStyle`/`colors` override not implemented | Research proposed `button.{icon}` and an `isCustomStyle` + colors override per plan; build ships `button.{enabled,label,link,isNewTab}` + `accentColor` only. Documented by the builder; cosmetic scope trim, no promised inspector control is broken. |
| 2 | MINOR | Brief deviation: feature-group `icon` (optional svg) not implemented | Groups expose `label, isCollapsible, isOpenByDefault, rows` only. Optional nicety per the brief. |
| 3 | MINOR | Editor bundle size: `pricing-comparison/index.js` is 1.2 MiB | Webpack performance warning; consistent with the plugin's existing pattern (base `index.js` is 4.49 MiB). Consider code-splitting later. |
| 4 | MINOR | `data-pipecheck=''` when `bptbIsPremium()` is false | `esc_attr( bptbIsPremium() )` prints empty string for false. Unreachable in production (block only registers when premium), and `view.js` does not gate on it; noted for hygiene only. |

**No BLOCKER issues found.** All acceptance criteria that can be verified without an activated license pass; license-dependent flows (inserter visibility, dashboard toggle end-to-end) were verified through the equivalent registration path plus code inspection, and are covered in the manual guide (rows 36–37) for a licensed environment.

## 3. Manual testing
Human-runnable guide: `bptb-pipeline/runs/pricing-comparison/test-instructions.html` (41 test rows: defaults, plans CRUD/value-sync, cycles, groups/tooltips, layout, sticky, 3 mobile modes, full Style tab, Pro gating, regressions, sign-off).

## 4. Verdict

- Description: **104 chars** (limit 110) — PASS
- Free-shipped PHP: **29,150 bytes** (limit 50,000) — PASS
- Build, registration/gating, render, enqueues, i18n, escaping, responsive, readme — PASS
- 4 MINOR issues, 0 BLOCKERS

VERDICT: PASS
