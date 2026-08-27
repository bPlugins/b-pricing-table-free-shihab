# Build Report — Coworking Space Plans (`bptb/coworking-pricing`)

Phase 2 (Builder) of the `/bptb-pipeline` run. The block is an **industry-themed re-skin of the base `bptb/pricing-table`** — it inherits the content model, controls, styling engine and Basic/Standard/Ultimate style variations verbatim and differentiates purely through default attribute values plus a small decorative `style.scss`. No new element type, no new functional attributes, no new controls.

## Structural decision
Cloned the most recent sibling variant (`photography-pricing`) one-to-one for file structure and wiring, then retuned the defaults to the coworking "boutique-workspace daylight" brief. The variant directory contains only the thin shim files; ALL rendering and styling logic continues to live in the shared `src/Components/` of the base block (imported via relative paths). This keeps the free-PHP footprint to a single 533-byte render shim.

## Files created
- `src/coworking-pricing/block.json` — apiVersion 3 metadata + the full cloned attribute model (cycles, pricingTables, options, columns, cyclesStyle, styles incl. featured) retuned to coworking defaults.
- `src/coworking-pricing/index.js` — registers `bptb/coworking-pricing`, `save: () => null`, imports the inserter icon + Edit.
- `src/coworking-pricing/Components/Edit.js` — mirrors the base editor wiring (Settings + Style + Theme), premium treated as true (Pro-only block), index-1 featured safety net.
- `src/coworking-pricing/view.js` — frontend hydration; mounts shared `Common/Style` + `Frontend/Theme` onto `.wp-block-bptb-coworking-pricing`.
- `src/coworking-pricing/render.php` — 533-byte thin dynamic shim (unique id prefix `bptbCoworkingPricing-`, `get_block_wrapper_attributes()`, `data-attributes` JSON, `data-pipecheck`).
- `src/coworking-pricing/style.scss` — decorative shim (~4.8 KB): off-white canvas, teal-outlined pill toggle + amber "Save 20%" chip, white architectural cards with mineral hairline + 3px teal top keyline + soft teal shadow, solid deep-teal featured card with higher lift + stronger shadow + amber "MOST POPULAR" tab, left-aligned teal check rows, mobile lift-collapse.
- `src/coworking-pricing/editor.scss` — imports style.scss + base editor.scss + editor-only padding/cursor tweaks.
- `src/coworking-pricing/utils/icons.js` — `coworkingPricingIcon` inserter glyph (two white cards flanking a teal featured card with amber tab + desk/laptop mark).

## Files changed
- `index.php` — added `'coworking-pricing' => 'bptb/coworking-pricing'` to the `$pro_blocks` map inside `if ( BPTB_HAS_PRO && bptbIsPremium() )`; bumped plugin header `Version` and `BPTB_VERSION` constant 2.14.0 → 2.15.0.
- `src/admin/utils/icons.js` — added `coworkingPricingIcon` (currentColor dashboard variant).
- `src/admin/utils/blocks.js` — imported `coworkingPricingIcon`, added the dashboard Blocks entry (`name: "bptb/coworking-pricing"`, title "Coworking Space Plans", `status: "published"`, `isPremium: true`).
- `readme.txt` — bumped Stable tag 2.14.0 → 2.15.0, added a feature bullet, added a `= 2.15.0 =` changelog entry.

## Pro gating + disable gating
- **Pro-only registration:** registered exclusively inside the `if ( BPTB_HAS_PRO && bptbIsPremium() )` guard via the `$pro_blocks` map. Free users never see it. The base `bptb/pricing-table` stays registered unconditionally.
- **Disable gating:** the existing `foreach` skips any block present in the `bptbDisabledBlocks` option — verified live: setting `["bptb/coworking-pricing"]` lands in the disabled list (then reset to keep the block available for testing).
- **Internal controls unlocked:** Edit.js treats premium as `true` when `bptbpipecheck` is undefined, so all base inspector controls are usable inside this Pro-only block.

## Design fidelity (defaults encode the brief)
- Section canvas: `#F5F7F7` light-mineral off-white (in `style.scss`).
- Standard cards: `#FFFFFF` + `#DDE5E4` mineral hairline + 3px `#0D6B6B` teal top keyline + `0 18px 40px -24px rgba(13,107,107,0.22)` shadow; radius 12px.
- Featured "Dedicated Desk" card: solid deep-teal fill `featuredBgColor #0D6B6B` (with `#0F7A7A → #0A5757` gradient option), white type, `translateY(-14px)` lift, `0 30px 60px -28px rgba(13,107,107,0.45)` shadow, radius 14px, amber `#F4A93C` "MOST POPULAR" tab with dark ink `#10302F` text.
- Palette: deep teal `#0D6B6B` dominant (icons, checks, standard CTA, active toggle, keylines); warm amber `#F4A93C` single spark (badge tab, annual chip, featured CTA → hover `#E0942A`). No gold/neon/indigo.
- Typography: Space Grotesk (geometric sans, verified present in bpl-tools fontLists — `variants: [300,400,500,600,700]`) for plan names + price + eyebrow/toggle/badge; Inter for body/features/CTA. All `fontVariant` values are **strings**.
- Text center-aligned in cards (`textAlign: "center"`), feature checklist left-aligned in card body; card padding 34px desktop, column gap 24px.
- Content: Monthly/Annual toggle (Monthly default, Annual "Save 20%"); Hot Desk $199/$159, Dedicated Desk $349/$279 (featured), Private Office $899/$719; period "mo"; CTAs Book a Tour / Get Started / Book a Tour; amenities-as-features with check/uncheck rows.

## block.json description char count
`"Coworking membership pricing table with desk and office tiers, billing toggle, and a featured plan."` = **99 characters** (≤ 110 limit confirmed via `wc -c`).

## Measured free-PHP size
`find … -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c` → **47,888 bytes total** (< 50,000 hard limit). The new authored PHP is just the 533-byte render shim (counted twice: `src/` + `build/` = 1,066 bytes) plus a one-line map entry. No other PHP added.

## Build result
`npm run build` finished with **0 errors** (4 webpack performance/bundle-size warnings only — same as the other variants). All bundles emitted to `build/coworking-pricing/`: `block.json`, `index.js`, `index.css`, `index.asset.php`, `render.php`, `view.js`, `view.css`, `view.asset.php`. The admin dashboard bundle (`build/admin/dashboard.js`) includes the new entry.

## Registration check (premium active)
`studio wp eval` with `bptbIsPremium()` returning true:
- `bptb/coworking-pricing` → **OK**
- `bptb/pricing-table` (base) → **OK** (untouched)
- `bptb/photography-pricing` (prior variant) → **OK** (untouched)

Block rendered via `do_blocks("<!-- wp:bptb/coworking-pricing /-->")` → 36,910-byte output containing the `.wp-block-bptb-coworking-pricing` wrapper and `data-attributes`. No fatals / parse errors in `wp-content/debug.log`.

## Tester watch-list
1. **Featured card type contrast.** The featured Dedicated Desk card is a SOLID teal fill; verify the engine paints title/price/period/description/feature labels in the white/soft-teal-white defaults (`titleColor #FFFFFF`, `desColor #D7E8E7`, `periodColor #9FC4C3`) and the amber CTA reads dark ink `#10302F` — i.e. no dark-on-dark text on the teal card. Check both editor and frontend.
2. **Amber "MOST POPULAR" tab.** `options.bg = #F4A93C` / `options.color = #10302F` should render an amber tab with dark text; `style.scss` also forces `background:#f4a93c` on `.popular-badge`. Confirm it sits on the card top edge and is not clipped (cards use `overflow:hidden`; the badge is inside the header so it should be fine).
3. **Switchable toggle behavior.** Confirm Monthly↔Annual switches prices (199→159, 349→279, 899→719) and the amber "Save 20%" chip shows only on Annual. The `lifetime` cycle is disabled by default.
4. **Center alignment + left-aligned features.** Card text is centered; the feature list is forced `text-align:left` in `style.scss`. Verify the plan-name icon + name stay centered on standard cards.
5. **Responsive.** Desktop 3 / tablet 2 / mobile 1 columns; on ≤768px the featured `translateY(-14px)` lift collapses (media query) so cards stack cleanly. Verify tablet 2-up does not orphan the featured card awkwardly (inherited base behavior — same as siblings).
6. **No editor crash on theme switch.** Switchable theme is the default; the shared `General.js` width/columns reads are already guarded with optional chaining (per the 2.9.x fix). Confirm selecting the block does not throw a TypeError.
7. **Style variations.** Basic (default) / Standard / Ultimate should still apply via the `basic`/`standard`/`ultimate` class hooks routed through `view.js` and `Theme`.
8. **bpl-tools dependency.** The block imports from `../../../bpl-tools/...`; the sibling `bpl-tools` package must be present for the editor bundle to resolve (it is, per the build).
