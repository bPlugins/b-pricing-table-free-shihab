# Build report: bptb/pricing-comparison (Pricing Comparison Table)

Builder phase output for the /bptb-pipeline run. Plugin version bumped 2.1.0 → 2.2.0.

## Files created / changed

**New block (src):** `wp-content/plugins/b-pricing-table/src/pricing-comparison/`
- `block.json` — apiVersion 3, name `bptb/pricing-comparison`, dynamic (`render: file:./render.php`, save is null), all attributes + premium-looking defaults (3 plans / 3 groups / 12 rows sample).
- `render.php` — thin dynamic wrapper (~500 bytes): `get_block_wrapper_attributes()`, unique id, `data-attributes` JSON (`esc_attr( wp_json_encode() )`), `data-pipecheck` from `bptbIsPremium()`.
- `index.js` — `registerBlockType` with `save: () => null`.
- `view.js` — frontend hydration via `createRoot` on `.wp-block-bptb-pricing-comparison`, strips `data-attributes` after parse.
- `Components/Edit.js` — editor wrapper (`useBlockProps`, device via `core/editor` `getDeviceType`, treats premium as true inside the block).
- `Components/Comparison.js` — shared renderer (editor + frontend): cycle switcher, collapsible groups, expand-all, tooltips, row/column hover, sticky-stuck sentinel (IntersectionObserver), zebra, footer CTA row, three mobile modes (selector / scroll / accordion), ARIA table roles.
- `Components/Style.js` — scoped `<style>` from attributes using bpl-tools `getTypoCSS` / `getBoxCSS` / `getBorderCSS` / `getMultiShadowCSS` / `getGradientCSS` / `isValidCSS`, wrapped in `escapeHTML(...).replace(/\s+/g, ' ')`. All `fontVariant` values are strings.
- `Components/Settings/Settings.js` — InspectorControls + General/Style `TabPanel` (uses shared `generalStyleTabs`).
- `Components/Settings/General.js` — **new this phase** (was the missing piece).
- `Components/Settings/StyleTab.js` — **new this phase** (was the missing piece).
- `style.scss` / `editor.scss` — structural CSS only (colors/sizes come from the dynamic style); editor disables sticky inside the canvas.
- `utils/icons.js` — block icon + check/cross/info/chevron SVGs.

**Plugin wiring:**
- `index.php` — added `'pricing-comparison' => 'bptb/pricing-comparison'` to the `$pro_blocks` map inside `if ( BPTB_HAS_PRO && bptbIsPremium() )`; respects `bptbDisabledBlocks`. Version header + `BPTB_VERSION` bumped to 2.2.0.
- `src/admin/utils/blocks.js` — added dashboard Blocks entry (`name: 'bptb/pricing-comparison'`, title, icon, `status: 'published'`, `isPremium: true`); icon added to `src/admin/utils/icons.js` (`pricingComparisonIcon`, currentColor).
- `readme.txt` — Stable tag 2.2.0, new Pro feature bullet, full 2.2.0 changelog entry.

**Bug fixes made while completing the scaffold:**
- `Components/Style.js`: `getGradientCSS()` returns a full `background: …;` declaration — the highlighted-header rule previously interpolated it after `background:`, producing invalid CSS (`background: background: …`). Fixed to emit the declaration directly with a gradient fallback.
- Added dynamic `border-top-color` for the tooltip arrow (`.bptbCmpTipBubble::after`) so the arrow follows the tooltip background.

## Structural decision
Mirrors the base block exactly: dynamic block (`save: null`), thin PHP wrapper carrying `data-attributes` + `data-pipecheck`, React hydration in `view.js`, one shared `Comparison.js` renderer used by both editor preview and frontend, and a per-instance scoped `<style>` built from attributes. No new architecture, no webpack changes needed — `wp-scripts` auto-discovers `src/pricing-comparison/block.json` and emits to `build/pricing-comparison/`.

## Attributes / options exposed
- `align` (wide default; supports wide/full).
- `enableCycles`, `cycles[]` (`isEnabled, cycle, label, isDefault, hasDiscount, discountText` — monthly/annual/lifetime, same shape as base block).
- `plans[]` — name, description, badge `{enabled,text}`, prices per cycle `{amount,label}`, priceCurrency, customPriceText (overrides amount), button `{enabled,label,link,isNewTab}`, isHighlighted (exclusive), accentColor. Add/remove/duplicate keeps every row's `values[]` in sync.
- `featureGroups[]` — label, isCollapsible, isOpenByDefault, rows `{label, tooltip, values[]}`; value `{type: check|cross|dash|text|textWithCheck, text}`; row add/remove/move up/down; group add/remove/duplicate.
- `tableOptions` — stickyHeader, stickyOffset, rowHover, columnHover, zebraStripes, showGroupHeaders, expandAllButton, footerCtaRow, mobileMode (selector|scroll|accordion), mobileVisiblePlans (1–2), mobileBreakpoint, firstColumnWidth (responsive), cellAlign, firstColAlign.
- `styles` — container (width responsive, bg, border, radius, shadow, padding responsive), header (bg, stickyBg, stickyShadow, name/des/currency/amount/period typography + colors, padding responsive), highlight (gradient, headerTextColor, columnWash, ringColor/Width, badge bg/color/typo/radius), cells (typo, color, padding responsive, rowBorder, zebraColor, hoverWash), icons (check color/bg/size, cross color/size, dashColor), groupRow (bg, typo, color, chevronColor, padding responsive), featureLabel (typo, color, tooltipIconSize), tooltip (bg, color, typo, radius, maxWidth, triggerColor), button (typo, colors, hover colors, padding responsive, radius, border, shadow) + highlightButton (color/bg/hover), cyclesStyle (normal/active/inActive/discount — same shape as base block).

**Inspector:** General tab = Plans, Billing Cycles, Feature Groups & Rows, Table Layout, Sticky & Mobile. Style tab = Table Container, Plan Header, Highlighted Plan, Feature Cells, Check & Cross Icons, Group Rows, Feature Labels, Tooltips, Buttons (+highlighted set), Cycle Switcher. Responsive controls use bpl-tools `Device` + the `{desktop, tablet, mobile}` shape; controls used: ColorControl, BoxControl, ShadowControl, Typography, Gradient, BtnGroup, Label, Device, Deprecated/BorderControl, plus core TextControl/Toggle/Select/Range/Unit/NumberControl.

## Pro gating + disable gating
- Registered ONLY in `BPTBPlugin::onInit()` inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` via the `$pro_blocks` map → absent in free builds and when unlicensed (verified: `bptbIsPremium()` is false on this dev site and the block is correctly NOT in the registry on normal load).
- Respects `bptbDisabledBlocks` (skipped when the name is in the option array), matching the dashboard Blocks toggle.
- Inside the block, premium is treated as true (no dead upsell gates); `Edit.js` still reads the `bptbpipecheck` editor global defensively. Dashboard Blocks page shows it as a locked Premium block for free users (`isPremium: true`).

## Measurements & verification
- **block.json description:** 104 chars (≤ 110): "Side-by-side plan comparison table with sticky header, feature groups, tooltips, and a highlighted plan."
- **Free-shipped authored PHP:** 29,150 bytes total (< 50,000 hard limit) — `find … -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c`.
- **Build:** `npm run build` — webpack 5.99.9 compiled with **0 errors** (3 warnings: bundle-size + Dart Sass legacy-API deprecations, pre-existing).
- **Bundles emitted** to `build/pricing-comparison/`: block.json, index.js, index.css, index.asset.php, view.js, view.css, view.asset.php, render.php (+ LICENSE.txt).
- **Registration:** `bptb/pricing-table` (base) = OK on normal load. `bptb/pricing-comparison` = MISSING on normal load **because the dev site has no active premium license** (`bptbIsPremium() = 0`, `BPTB_HAS_PRO = 1`) — i.e. the gate works. Manually registering `build/pricing-comparison` via `studio wp eval` succeeds (`REGISTERED: bptb/pricing-comparison`), proving the built block.json/render.php are valid.
- **Server render:** `do_blocks('<!-- wp:bptb/pricing-comparison /-->')` outputs the wrapper div with escaped `data-attributes` JSON (19 KB) — no PHP notices/fatals added to `wp-content/debug.log` (WP_DEBUG + LOG on).

## Notes for the Tester
1. **License**: activate a premium license (or otherwise make `bptb_fs()->can_use_premium_code()` true) to see the block in the inserter and to test the registered code path end-to-end; also re-test that disabling it from the dashboard Blocks page removes it.
2. **Sticky header** is frontend-only (editor canvas forces `position: relative` to avoid toolbar overlap). Verify the stuck shadow/compact state (description hides when stuck) and `stickyOffset` with a fixed site header.
3. Verify all three **mobile modes** below the configured breakpoint (default 768px): selector (no horizontal scroll, 2 dropdowns), scroll (overflow-x), accordion (stacked plan cards).
4. **Plan add/remove/duplicate** must keep cell values aligned per column — exercise this with rows that have text values.
5. Cycle switcher: only enabled cycles render; the switcher hides itself when fewer than 2 cycles are enabled; default cycle moves when the default is disabled.
6. Tooltips: hover + keyboard focus (tabIndex=0); check `prefers-reduced-motion` disables collapse animation.
7. Editor: Typography controls — all default `fontVariant` values are strings ("700" etc.); if you add new typo defaults later keep them strings (numeric crashes `getTypoCSS` with a Google font).
8. The highlighted-plan header gradient fix (see bug above) should render the indigo→violet gradient on insert with zero configuration.
