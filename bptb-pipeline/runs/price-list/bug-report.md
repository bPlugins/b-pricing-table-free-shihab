# Bug Report: Price List (`bptb/price-list`) — QA Phase 3

Plugin: b-pricing-table v2.3.0 • Site: http://localhost:8882/ (WP 7.0, PHP 8.4, Studio)
Date: 2026-06-12 • Tester: pipeline QA agent

## Automated check results

### 1. Build integrity — PASS
`npm run build` (run fresh this phase):

```
webpack 5.99.9 compiled with 3 warnings in 6473 ms
```

0 errors (warnings are the known sass legacy-API + bundle-size recommendations).
All bundles present in `build/price-list/`:

```
block.json (18998)  index.asset.php (214)  index.css (79334)  index.js (1255103)
index.js.LICENSE.txt (234)  render.php (497)  view.asset.php (115)
view.css (4275)  view.js (15900)
```

### 2. Registration & Pro gate — PASS

```
price-list: OK
pricing-table: OK
pricing-comparison: OK
BPTB_HAS_PRO: yes
premium: yes
```

Code path verified in `index.php` (lines 117–130): `'price-list' => 'bptb/price-list'`
is in the `$pro_blocks` map registered ONLY inside
`if ( BPTB_HAS_PRO && bptbIsPremium() )` — free users never get it — and the
loop skips entries found in `bptbDisabledBlocks`.

**Disable-list live test** (option set, checked, then deleted — self-cleaning):

```
price-list with disable: NOT-REGISTERED (correct)
pricing-comparison: OK
option restored (deleted)
price-list after restore: OK
```

### 3. No PHP fatals / debug.log — PASS
Server render via `studio wp eval` with default attributes:

```
render length: 18089
has wrapper: YES        has data-attributes: YES
has data-pipecheck: YES has uid: YES
```

`debug.log` was 66,574 bytes before and after the render eval, a frontend page
load, and an authenticated editor load — **zero new entries**. The
namespace-prefix notices logged at 11:15 UTC are the builder's known mid-build
artifact and did **not** recur (watch-list item 11 cleared).

### 4. Editor + frontend enqueue (live, authenticated) — PASS
Frontend (temporary page id 44, since deleted):

```
wp-block-bptb-price-list ... wrapper present (id=bptbPriceList-2)
data-attributes: 1   data-pipecheck: 1
price-list/view.js?ver=1200a0f6e22a412c8993
bptb-price-list-style-inline-css  (view.css inlined)
```

Frontend CSS includes the `@media (prefers-reduced-motion: reduce)` guards and
the `@media (max-width:640px)` `mobilePriceUnder` rules. Built `view.js`
contains the mount (`createRoot` + `.wp-block-bptb-price-list` +
`data-attributes`).

Editor (`post.php?post=44&action=edit`, cookie-jar auth via studio-auto-login):

```
price-list/index.js?ver=5275c9ad9baa605e3e6a
bptb-price-list-editor-script-js / bptb-price-list-editor-style-css
price-list/index.css?ver=1.0.0
bptbpipecheck =  true
bptb-pricing-table-editor-script-js (+ -before)   [base block, no regression]
pricing-comparison/index.js?ver=0a8c21c26750735e2a13   [no regression]
```

### 5. block.json description — PASS

```
desc chars: 104
'Elegant price list / menu with dotted leaders, images, badges, and category tabs for service businesses.'
```

104 ≤ 110.

### 6. Free-PHP budget — PASS

```
find ... -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c | tail -1
   30522 total
```

**30,522 bytes < 50,000.** New PHP is only the 497-byte `render.php` shim
(counted twice, src + build).

### 7. Attribute/options coverage — PASS (1 minor gap)
Cross-checked research.md against `build/price-list/block.json` and the
Settings sources:

- Top-level: `categories, items, layout, tabs, header, styles,
  showCategoryHeadings` — all present.
- Items: name, description, categoryId, price, priceCurrency, pricePrefix,
  priceSuffix, sale{enabled,amount}, image{enabled,url,alt,id},
  badge{enabled,text,bg,color}, link{enabled,url,isNewTab}, isHighlighted,
  isVisible — all present.
- Layout: preset, columns/rowGap/columnGap (responsive), leader style,
  imagePosition/imageShape, pricePosition + mobilePriceUnder,
  showDescriptions/showImages/showDividers, textAlign — all present.
- Tabs: enabled, showAllTab, allTabLabel, alignment, animation,
  defaultCategory, style — all present. Header: enabled/title/subtitle.
- Styles: all 13 groups (container, item, highlight, name, desc, price, sale,
  leader, image, badge, catHeading, tabsStyle, headerStyle); supports.align
  wide/full.
- Acceptable reorganizations (functionally equivalent, all options reachable):
  leader color/thickness/offset live in `styles.leader` (layout.leader holds
  only `style`); `imageSize` lives at `styles.image.size` (responsive).
- Gap: `categories[].icon` (see issue table).

### 8. Cross-cutting — PASS
- Escaping: `render.php` uses `esc_attr()` on id/JSON/pipecheck and
  `get_block_wrapper_attributes()`; dynamic CSS goes through bpl-tools
  `escapeHTML` (verified it only strips `<tag …>` patterns, so the CSS child
  combinator at Style.js:151 survives intact — false alarm, no issue).
- Links: new-tab items emit `target="_blank" rel="noopener noreferrer"`
  (PriceList.js:78); editor renders a non-navigating div.
- A11y: `role=tablist/tab/tabpanel`, `aria-selected`, `aria-controls`, roving
  `tabIndex`, ArrowLeft/Right/Home/End handler, filtering via the `hidden`
  attribute, leader is `aria-hidden` (PriceList.js:46–53, 101, 126, 136,
  167–178).
- i18n: 183 `__()` strings all carry the `b-pricing-table` textdomain; zero
  missing-domain occurrences in `src/price-list/`.
- Versions consistent: header `Version: 2.3.0`, `BPTB_VERSION '2.3.0'`,
  readme `Stable tag: 2.3.0` + `= 2.3.0 =` changelog entry; dashboard
  `blocks.js` lists `bptb/price-list` with `priceListIcon`.

## Issues

| # | Severity | Issue | Detail |
|---|----------|-------|--------|
| 1 | MINOR | `categories[].icon` not implemented | research.md proposed an optional per-category icon (svg). `block.json` category objects have only `id/label/description` and `Settings/General.js` has no icon picker. Cosmetic/optional field; no functional impact on acceptance criteria 1–8. Backlog for a future iteration. |

No BLOCKERS. Watch-list items verified by automation where possible (gate,
disable toggle, reduced-motion CSS, mobilePriceUnder media query, link rel,
tabs ARIA/keyboard code, stale log notices); browser-interaction items
(keyboard nav feel, preset visuals, 320px overflow, hover/zoom) are covered by
tests 11–22 in `test-instructions.html`.

## Key numbers
- block.json description: **104 chars** (limit 110) — PASS
- Free-shipped authored PHP: **30,522 bytes** (limit 50,000) — PASS
- Build: **0 errors**, 9/9 bundles emitted — PASS
- debug.log delta across render + frontend + editor loads: **0 bytes** — PASS

VERDICT: PASS
