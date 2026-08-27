# Build Report: Price List (`bptb/price-list`)

Phase 2 of the /bptb-pipeline run. Implements the Pro block selected in
`research.md`: an elegant, filterable price list / menu (name, dotted leader,
price with sale support, description, optional image and badge) with 4 layout
presets and category filter tabs.

## Structural decision

Mirrors `src/pricing-comparison/` exactly — the plugin's established Pro-block
architecture:

- `apiVersion: 3` block.json, `save: () => null` (dynamic block).
- **Thin PHP shim** (`render.php`, 497 bytes): wrapper `<div>` with
  `get_block_wrapper_attributes()`, a `wp_unique_id('bptbPriceList-')` id,
  `data-attributes` (escaped `wp_json_encode($attributes)`) and
  `data-pipecheck` (`bptbIsPremium()`).
- **React hydration** in `view.js` via `createRoot`, rendering a shared
  `<Style>` (scoped `<style>` built from attributes with bpl-tools `getCSS`
  helpers, wrapped in `escapeHTML(css).replace(/\s+/g, ' ')`) plus a shared
  `<PriceList>` renderer used by both editor and frontend.
- Structural CSS in `style.scss` (layout, flex/grid, animations,
  `prefers-reduced-motion`), all colors/typography/spacing in the per-instance
  dynamic `<style>` (`Components/Style.js`).
- wp-scripts auto-discovers `src/price-list/block.json`; no webpack changes
  were needed.

## Files created

- `src/price-list/block.json` — metadata + all attribute defaults (premium
  salon/spa sample content: 2 categories, 8 items, one badge, one sale price,
  one image as an inline SVG data URI, one highlighted item, tabs enabled).
- `src/price-list/render.php` — thin dynamic wrapper (JSON shim).
- `src/price-list/index.js` — `registerBlockType`, `save: () => null`.
- `src/price-list/view.js` — frontend hydration.
- `src/price-list/style.scss` — structural styles (leader flexbox, grid,
  tab styles, fade/slide keyframes, mobilePriceUnder media query,
  reduced-motion guards).
- `src/price-list/editor.scss` — imports style.scss + inspector helpers
  (`.bptbPlItemNav`, `.bptbPlCatCard`, `.bptbPlMediaPick`).
- `src/price-list/utils/icons.js` — inserter icon.
- `src/price-list/Components/Edit.js` — `useBlockProps`, `withSelect` device,
  `bptbpipecheck` premium read (defaults to true; block is Pro-only).
- `src/price-list/Components/PriceList.js` — shared renderer: header, ARIA
  tablist (`role=tab/tabpanel`, `aria-selected`, `aria-controls`, roving
  `tabIndex`, ArrowLeft/Right/Home/End keyboard nav), category sections
  filtered via the `hidden` attribute (re-keyed to restart the CSS entry
  animation), item rows (image/badge/leader/price/sale/desc), whole-item `<a>`
  links (disabled in the editor), orphan-item fallback section.
- `src/price-list/Components/Style.js` — scoped CSS generator (Google font
  links + typo styles + desktop/tablet/mobile blocks via
  `tabBreakpoint`/`mobileBreakpoint`).
- `src/price-list/Components/Settings/Settings.js` — InspectorControls +
  General/Style `TabPanel` (house pattern, `BBlocksAds`).
- `src/price-list/Components/Settings/General.js` — Items / Categories /
  Layout / Filter Tabs / Header panels (immer `produce` updates, like
  pricing-comparison).
- `src/price-list/Components/Settings/StyleTab.js` — 10 styling panels.

## Files changed

- `index.php` — added `'price-list' => 'bptb/price-list'` to the
  `$pro_blocks` map inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` (respects
  the `bptbDisabledBlocks` disable loop); version bumped 2.2.0 → 2.3.0 (header
  + `BPTB_VERSION`).
- `src/admin/utils/icons.js` — added `priceListIcon` (currentColor line icon).
- `src/admin/utils/blocks.js` — added the `bptb/price-list` entry
  (`status: 'published'`, `isPremium: true`).
- `readme.txt` — Stable tag 2.3.0, new Pro feature bullet, 2.3.0 changelog.

## Attributes / options exposed

- `categories[]` (id, label, description) — add/remove/reorder; deleting a
  category re-homes its items to the first remaining one and resets the
  default tab if needed. `showCategoryHeadings` toggle.
- `items[]` — name, description, categoryId, price, priceCurrency,
  pricePrefix ("from"), priceSuffix ("/60 min"), `sale {enabled, amount}`
  (regular price struck through), `image {enabled, url, alt, id}`
  (MediaUpload + alt field), `badge {enabled, text, bg, color}` (per-item
  color overrides of the global badge style), `link {enabled, url, isNewTab}`
  (whole-item link with `rel="noopener noreferrer"`), `isHighlighted`,
  `isVisible` ("sold out" hide). Move up/down, duplicate, add, remove.
- `layout` — preset (classic/card/minimal/elegant), responsive columns 1–3,
  responsive rowGap/columnGap, leader style (dotted/dashed/solid/none),
  imagePosition (left/right/top), imageShape (rounded/circle/square),
  pricePosition (inline/under), mobilePriceUnder, showDescriptions,
  showImages, showDividers, textAlign.
- `tabs` — enabled, showAllTab + allTabLabel, alignment, style
  (pills/underline/buttons), animation (fade/slide/none), defaultCategory.
- `header` — enabled, title, subtitle.
- `styles` — container (width responsive, Background solid/gradient/image,
  border, radius, shadow, padding responsive); item (card bg, hoverBg, radius,
  padding responsive, shadow, hoverShadow, hoverLift, divider); highlight
  (ringColor, ringWidth, wash); name (typo, color, hoverColor); desc (typo,
  color, margin); price (typo, color, prefix/suffix typo + color); sale
  (oldTypo, oldColor, newColor, gap); leader (color, thickness, bottomOffset);
  image (size responsive, radius, border, hoverZoom); badge (typo, bg, color,
  radius, padding, position inline/onImage); catHeading (typo, color, accent
  underline color, align, margin); tabsStyle (normal + active typo/color/bg,
  active shadow, radius, padding, gap, margin); headerStyle (title/subtitle
  typo + colors, align, margin). All `fontVariant` values are strings.
- `supports.align`: wide/full.

Preset behavior (in Style.js/PriceList.js): `card` applies item bg/padding/
radius/shadow + lift; `minimal` hides the leader and forces hairline dividers;
`elegant` switches name/heading/title to a serif stack (Georgia fallback — no
extra font load) and centers category headings.

## Pro gating & disable gating

- Registered **only** inside `BPTBPlugin::onInit()` behind
  `BPTB_HAS_PRO && bptbIsPremium()` via the `$pro_blocks` map → absent from
  the free build's inserter; skipped when listed in the `bptbDisabledBlocks`
  option (dashboard Blocks page toggle, where it shows as Premium/locked).
- In-editor, premium is treated as true (`bptbpipecheck` global, default
  true) — no dead upsell gates inside a Pro-only block, consistent with
  pricing-comparison.

## Verification results

- **block.json description**: 104 characters (≤ 110). Valid JSON.
- **Build**: `npm run build` → `webpack 5.99.9 compiled with 3 warnings`
  (sass legacy-API deprecations only), **0 errors**.
- **Bundles emitted** to `build/price-list/`: block.json, index.asset.php,
  index.css, index.js, index.js.LICENSE.txt, render.php, view.asset.php,
  view.css, view.js.
- **Registration** (premium active): `bptb/price-list` OK, `bptb/pricing-table`
  OK, `bptb/pricing-comparison` OK.
- **Server render**: inserted `<!-- wp:bptb/price-list /-->` into a test post;
  `the_content` produced the wrapper div with `data-attributes` +
  `data-pipecheck` (RENDER OK). Test post deleted afterwards.
- **Free-PHP budget**: authored PHP (excluding vendor/node_modules) =
  **30,522 bytes** (< 50,000). New PHP added: only `render.php` (497 bytes,
  shipped twice as src+build in that count).
- **debug.log**: no fatals. 11 transient "Block type names must contain a
  namespace prefix" notices were logged at 11:15 UTC — they occurred while
  wp-admin loaded during the webpack rebuild (build/*.json files being
  rewritten mid-request) and did not reproduce on any later request/eval.
- **Re-verified (final pass, 11:21 UTC)**: full `npm run build` re-run →
  compiled with 3 warnings (sass legacy-API only), 0 errors; all 9 bundles
  present in `build/price-list/`; registration re-checked via
  `studio wp eval` (price-list OK, pricing-table OK, pricing-comparison OK,
  premium yes); `do_blocks('<!-- wp:bptb/price-list /-->')` → RENDER OK
  (wrapper + data-attributes + data-pipecheck, 18,089 bytes); description
  re-measured at 104 chars; free PHP re-measured at 30,522 bytes; the
  11:15 UTC notices confirmed stale — no new debug.log entries after the
  rebuild, a second eval, and a frontend request (HTTP 200).

## Tester watch-list

1. **Tabs a11y/keyboard**: ArrowLeft/Right/Home/End must move focus and
   select; `aria-selected`/roving `tabIndex` correct; filtering uses the
   `hidden` attribute on `role=tabpanel` sections.
2. **Default-category edge cases**: disable the "All" tab (default should fall
   to the first category), delete the category set as default (should reset to
   All), single-category lists (tabs auto-hide).
3. **Presets**: switch all four; minimal must hide leaders + show dividers,
   card must show per-item cards with hover lift/shadow, elegant must go serif
   with centered headings — without touching other attributes.
4. **Sale display**: regular price struck through next to the sale amount;
   sale color and gap controls.
5. **Responsive**: columns per device (Device toolbar), `mobilePriceUnder`
   at ≤640px, no horizontal overflow at 320px (price uses `white-space:
   nowrap` — check very long names + prices in 1 column).
6. **prefers-reduced-motion**: hover lift, image zoom and fade/slide filter
   animations must be disabled.
7. **Linked items**: whole row becomes `<a>` on frontend only; new-tab adds
   `rel="noopener noreferrer"`; editor renders a non-navigating div.
8. **Highlighted item in non-card presets** gets extra padding (14px 16px) so
   the wash/ring doesn't hug text — verify it doesn't mis-align surrounding
   rows.
9. **Badge position "On Image"** requires the item image to be enabled;
   inline badge with per-item color overrides.
10. **Dashboard Blocks page**: Price List appears (locked for free users);
    toggling it off must remove it from the inserter (`bptbDisabledBlocks`).
11. The transient namespace-prefix notices above: confirm they do not recur in
    normal use (they shouldn't — artifact of loading wp-admin mid-build).
