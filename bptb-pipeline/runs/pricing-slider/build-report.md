# Build report: bptb/pricing-slider (Usage-Based Pricing Slider)

Continuation run — a previous builder died mid-task. The partial work it left
(block.json, PricingSlider.js renderer, index.js, render.php, view.js,
utils/icons.js) was reviewed against the research brief and kept as-is (it was
correct and complete); everything else was built fresh this run.

## Files

### Pre-existing (verified against brief, unchanged)
- `src/pricing-slider/block.json` — apiVersion 3, all 9 attributes with premium defaults
- `src/pricing-slider/Components/PricingSlider.js` — shared editor/frontend renderer (slider model, snap points, tier resolution, price math for 3 modes, count-up rAF animation, overflow state, CTA param appending, a11y)
- `src/pricing-slider/index.js` — registerBlockType, `save: () => null`
- `src/pricing-slider/render.php` — thin 11-line shim (wrapper div + `data-attributes` JSON + `data-pipecheck` via `bptbIsPremium()`), byte-for-byte the price-list pattern
- `src/pricing-slider/view.js` — `createRoot` hydration, removes `data-attributes` after mount
- `src/pricing-slider/utils/icons.js` — inserter icon

### Created this run
- `src/pricing-slider/Components/Edit.js` — editor wrapper (blockProps, device via `withSelect(core/editor)`, activeItem state for the tier repeater, premium read from `bptbpipecheck` defaulting true)
- `src/pricing-slider/Components/Settings/Settings.js` — InspectorControls shell (BBlocksAds + General/Style TabPanel, `generalStyleTabs` from `src/utils/options`)
- `src/pricing-slider/Components/Settings/General.js` — 8 panels (below)
- `src/pricing-slider/Components/Settings/StyleTab.js` — 10 panels (below)
- `src/pricing-slider/Components/Style.js` — scoped per-instance `<style>` via bpl-tools getCSS helpers, wrapped in `escapeHTML(...).replace(/\s+/g, ' ')`; responsive via `tabBreakpoint`/`mobileBreakpoint`; all `fontVariant` values in block.json are strings
- `src/pricing-slider/style.scss` — structural CSS (slider anatomy, invisible native range overlay, toggle switch/pills, card cross-fade animation, reduced-motion guards, tabular-nums)
- `src/pricing-slider/editor.scss` — imports style.scss + inspector helpers (tier nav, feature rows)

### Modified
- `index.php` — added `'pricing-slider' => 'bptb/pricing-slider'` to the `$pro_blocks` map; version bumped 2.3.0 → 2.4.0 (plugin header + `BPTB_VERSION`)
- `readme.txt` — Stable tag 2.4.0, Pro feature bullet for the Pricing Slider, full 2.4.0 changelog entry
- `src/admin/utils/icons.js` — new `pricingSliderIcon` (currentColor, dashboard convention)
- `src/admin/utils/blocks.js` — dashboard Blocks entry (`name: 'bptb/pricing-slider'`, `status: 'published'`, `isPremium: true`)

## Structural decision
Mirrors `price-list`/`pricing-comparison` exactly: dynamic block (`save: () => null`),
thin PHP shim, one shared React renderer used by both `Edit.js` and `view.js`,
per-instance scoped `<style>` from `Style.js`, structural CSS in `style.scss`.
The slider is driven by a visually-hidden **native `<input type="range">`**
overlaid on a custom-styled track (keyboard/touch a11y for free, with
`aria-valuetext` like "12 users"); snap-point mode remaps the range to stop
indexes; the overflow/enterprise state is one extra stop past max.

## Attributes / options exposed
- **unit**: label, nameSingular/namePlural, min, max, step, defaultValue, valuePrefix/Suffix, showInput, snapPoints (comma list)
- **tiers[]** (repeater w/ add, duplicate, remove, reorder, active-item nav): name, upTo, pricingMode (perUnit | flat | basePlusUnit), pricePerUnit, flatPrice, yearlyPricePerUnit/yearlyFlatPrice overrides, description, features[] (add/remove rows), badge {enabled, text}, per-tier cta {text, url, isNewTab}, accentColor, isVisible
- **billing**: enabled, monthlyLabel/yearlyLabel, yearlyDiscount %, saveBadge {enabled, text}, defaultCycle, style (switch | pills), yearlyAsMonthly
- **priceFormat**: currency + position, decimals (0–2), decimal/thousands separators, suffixMonthly/suffixYearly, note, countUp {enabled, duration}
- **card**: enabled, position (right | left | below), showTierName/Description/Features/Badge/UnitSummary, featureIcon (check | arrow | dot | none), cta {enabled, text, url, isNewTab, appendParams → `?units=&cycle=`}
- **slider**: showTicks, showTierZones, showTierLabels, showMinMaxLabels, bubble {enabled, style}, thumbStyle (circle | square | pill)
- **overflow**: enabled, triggerLabel, title, description, priceText, cta
- **header**: enabled, title, subtitle
- **layout**: preset (split | stacked | centered), contentWidth (responsive), gap (responsive), align, stackOn (tablet | mobile)
- **styles** (Style tab, 10 panels): Container (width/bg/border/radius/shadow/padding, all responsive where applicable), Slider (panel bg/radius/padding, track height/bg/fill-gradient/radius, thumb size/bg/border/shadow/focus-ring, bubble typo/colors/radius/shadow, ticks, tier labels), Unit & Readout, Plan Card (bg/border/radius/shadow/hoverShadow/padding + highlight ring/width/wash), Price (price/suffix/note/old-price typo+color), Tier Name & Features (incl. icon color, row gap), CTA Button (typo/colors/hover/gradient bg/border/radius/padding/shadows/fullWidth), Badge, Billing Toggle (normal/active labels, track/knob, save badge, margin), Header

## Gating
- Registered **only** inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` in
  `BPTBPlugin::onInit()` via the `$pro_blocks` map → respects the
  `bptbDisabledBlocks` dashboard disable list. Never registered in the free build.
- Inside the block, premium is treated as true (`bptbpipecheck` read with a
  `true` fallback, same as the sibling Pro blocks); no dead upsell gates.
- `render.php` echoes `data-pipecheck` from `bptbIsPremium()` like the siblings.

## Measurements & verification
- **block.json description**: 102 chars (limit 110) — PASS
- **Free PHP size**: `find ... wc -c` → **31,906 bytes** total (28,141 authored in
  src/ + includes/; the rest are build copies of the shims) — under 50,000 — PASS
- **Build**: `npm run build` → webpack compiled with **0 errors** (4 size warnings, pre-existing pattern)
- **Bundles in `build/pricing-slider/`**: block.json, index.js, index.css, index.asset.php, view.js, view.css, view.asset.php, render.php — all present
- **Registration** (`studio wp eval`): `SLIDER_OK | BASE_OK | COMP_OK | LIST_OK | premium=true` — new block registered, base + both sibling Pro blocks untouched
- **Server render**: `do_blocks('<!-- wp:bptb/pricing-slider /-->')` → wrapper with id + data-attributes, 18.5 KB JSON, no PHP notices/fatals in a cleared `debug.log`
  (the stale "namespace prefix" notices found in the old log predate this build and did not recur)

## Tester watch-list
1. **Drag interaction**: the invisible native range is absolutely positioned over the track (`top: -7px` / `23px` with bubble, assuming ~10px track). If the tester sets an extreme Track Height (e.g. 40px+), confirm the hit area still feels aligned.
2. **Snap points**: enter `1, 5, 10, 25, 50, 100, 200` and verify the slider walks stops (with the overflow stop after 200) and the number input snaps typed values to the nearest stop.
3. **Overflow stop**: drag fully right — card must swap to "Need more than 200 seats?" / Custom / Talk to sales; `aria-valuetext` announces the overflow title; `?units=&cycle=` must NOT be appended to the overflow CTA.
4. **Yearly math**: with no per-tier yearly overrides, yearly = monthly × 12 × 0.8; with `yearlyAsMonthly` on, shown ÷ 12 with struck-through monthly price and "Billed annually — save 20%". Set explicit yearly overrides on one tier and confirm they win.
5. **Tier breakpoints**: crossing 10 and 50 must cross-fade the card (Starter → Growth → Scale), light the tier label/tick, and re-trigger the count-up.
6. **Multiple instances** on one page (id-scoped CSS, independent state).
7. **prefers-reduced-motion**: count-up jumps instantly; card/cta animations disabled.
8. **Editor**: tier repeater add/duplicate/remove/reorder; changing min/max/default re-syncs the preview; responsive Device controls for content width/gap/paddings.
9. **Dashboard**: block appears on the Blocks page and disabling it removes it from the editor (bptbDisabledBlocks path).
10. **Toggle styles**: switch vs pills, both keyboard operable (switch has role=switch; pills are a radiogroup with arrow-key support).
