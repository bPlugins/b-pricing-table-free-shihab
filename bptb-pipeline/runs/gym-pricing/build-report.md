# Build Report — `bptb/gym-pricing` (Gym & Fitness Membership)

Phase 2 (Builder) of the /bptb-pipeline run for `b-pricing-table`.

## Summary
`bptb/gym-pricing` is an industry-themed re-skin of the base `bptb/pricing-table`.
It inherits the base content model, settings panels, frontend renderer and the full
deep-styling engine **verbatim** (no new functional attributes). Differentiation is
entirely in the **default attribute values** (dark + neon-orange palette, condensed
UPPERCASE Oswald display type, filled orange→red "lit-up" featured PRO card, gym
membership sample tiers/benefits/CTA copy). Architecturally it is a 1:1 clone of the
already-built `bptb/saas-pricing` and `bptb/hosting-pricing` variants.

## Structural decision
- Mirrored the sibling variant file layout exactly: a per-variant `block.json`,
  `index.js`, `Components/Edit.js`, `render.php`, `view.js`, `editor.scss`,
  `style.scss`, and `utils/icons.js`.
- The variant reuses the base block's shared React components via relative imports
  from `src/Components/...` (`Common/Style`, `Backend/Settings/Settings`,
  `Backend/Theme`, `Frontend/Theme`) — identical to saas/hosting. No base component
  was modified or duplicated.
- `render.php` is a thin dynamic wrapper that emits `get_block_wrapper_attributes()`
  + `data-attributes` (JSON) + `data-pipecheck`; all rendering happens in `view.js`
  (React hydration). `save: () => null`.
- `wp-scripts` auto-discovers `src/gym-pricing/block.json`, so **no webpack.config.js
  change was needed** (consistent with how saas/hosting build).

## Files created
- `src/gym-pricing/block.json` — full attribute model cloned from the base, tuned to the gym palette/type/content.
- `src/gym-pricing/index.js` — registers `bptb/gym-pricing`, `save: () => null`, gym inserter icon.
- `src/gym-pricing/Components/Edit.js` — editor entry; reuses base Settings/Style/Theme; one-featured-card safety net; premium treated as true inside the block.
- `src/gym-pricing/render.php` — thin dynamic wrapper shim (542 bytes).
- `src/gym-pricing/view.js` — frontend hydration via base `Common/Style` + `Frontend/Theme`.
- `src/gym-pricing/editor.scss` — imports `./style.scss` + base `../editor.scss`; editor-only tweaks.
- `src/gym-pricing/style.scss` — imports base `../style.scss`; near-black canvas, off-black standard cards, filled orange→red featured card, dark pill toggle, "SAVE 25%" chip; featured-lift collapses < 768px.
- `src/gym-pricing/utils/icons.js` — `gymPricingIcon` (dark dumbbell + highlighted middle tier + orange check).

## Files changed
- `index.php` — added `'gym-pricing' => 'bptb/gym-pricing'` to the `$pro_blocks` map inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` in `BPTBPlugin::onInit()`; bumped header `Version: 2.7.0 → 2.8.0` and `BPTB_VERSION` fallback `2.6.0 → 2.8.0`.
- `src/admin/utils/icons.js` — added `gymPricingIcon` export (currentColor, dashboard style).
- `src/admin/utils/blocks.js` — imported `gymPricingIcon`; added the `bptb/gym-pricing` entry (`title: "Gym & Fitness Membership"`, `status: "published"`, `isPremium: true`).
- `readme.txt` — `Stable tag: 2.8.0`; added a Gym & Fitness Membership feature bullet; added a `= 2.8.0 =` changelog section.

## Pro gating + disable gating
- **Pro-only registration**: the block is registered only inside the
  `if ( BPTB_HAS_PRO && bptbIsPremium() )` guard via the `$pro_blocks` map. The free
  base block (`bptb/pricing-table`) stays registered unconditionally.
- **Disable gating**: the registration loop skips any block listed in the
  `bptbDisabledBlocks` option (`in_array(..., $disabled, true)` → continue), so the
  block is toggleable from the dashboard Blocks page. Verified the option is read.
- **Internal controls unlocked**: inside the block, `bptbpipecheck` (editor JS global)
  defaults premium to `true`, so all inspector controls are unlocked — consistent with
  the sibling Pro variants. No upsell gates that would never fire.

## Attributes / options exposed
The block exposes the **complete base `bptb/pricing-table` attribute set** (no new
functional attributes). All are wired through the base inspector (General/Style/Panel):
- `align`, `themeStyle` (`switchable`).
- `cycles` — Monthly (default) + Annual (hasDiscount, "Save 25%"); Lifetime disabled.
- `pricingTables` — 3 plans: **Basic $29/mo ($22 annual)**, **Pro $59/mo ($44 annual, featured)**, **Elite $99/mo ($74 annual)**; each with `name`, `nameIcon`, `price`/`prices` per cycle, `priceCurrency` ($), `period` (mo), `description`, `link`/`linkLabel`/`linkIcon`/`isLinkNewTab`, `isFeatured`, per-plan `color`, `features` checklist (check/uncheck), `isCustomStyle`/`colors`/`hovColors` overrides.
- `featuresColumn`, `columns` (desktop 3 / tablet 2 / mobile 1), `columnGap`, `rowGap`, `textAlign`, `padding`, `shadow`.
- `cyclesStyle` — `normal`/`active`/`inActive`/`discount` (dark pill toggle, orange active fill, dark text, orange→red discount chip).
- `styles.*` — the full deep-styling engine: card background/radius/shadow/border/cardPadding; name/currency/amount/period/description typography + colors + margins; `nameIconSize`/`nameIconColor`; `features` (checkmark/uncheck colors, icon chip, gaps, typo); `buttonStyle` (gradient bg, typo, radius, shadow); and the entire `styles.featured.*` block (featured bg/gradientColor, radius, shadow glow, padding, per-element typo/color, featured `features`, featured `buttonStyle`).
- `options` — `featuredText` ("Most popular"), popular badge bg/color/typo/radius/padding/margin.

### Design tuning applied (defaults only)
- Canvas via `style.scss` (`#0A0A0B` radial); standard cards `#141416` + `#26262B` border; featured PRO card filled `linear-gradient(135deg,#FF6A00,#FF3D00)` with warm glow `rgba(255,106,0,0.45)` + `translateY(-14px)` lift.
- Neon-orange `#FF6A00` accent: name icons, included checks (in `rgba(255,106,0,0.14)` chip), toggle active fill, standard CTA gradient (`#FF6A00→#FF2D55`); featured CTA is dark `#0A0A0B` with orange text.
- Condensed UPPERCASE display type: **Oswald** (in the bpl-tools font picker) for plan names, prices, period, toggle, badge, CTA; **Manrope** for descriptions and benefit rows. `textTransform: uppercase` + tracking applied.

## Typography fontVariant safety
All Oswald/Manrope display typo objects set `fontVariant` as a **string**
(`"700"` / `"600"`) so `getTypoCSS`'s `.includes()/.replace()` calls don't crash and
the correct Google weight is requested. Verified in the built block.json:
`12 × "fontVariant": "700"`, `2 × "fontVariant": "600"` — zero numeric values.
Font families: `14 × Oswald`, `4 × Manrope`.

## block.json description length
`"Bold dark gym & fitness membership pricing table with neon-orange accents and a highlighted popular plan."`
= **105 characters** (≤ 110). ✔

## Free-PHP budget
Measured with the mandated command:
`find … -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c`
→ **37,649 bytes total** (< 50,000). ✔
Was 36,197 before; the +1,452 is the gym `render.php` shim counted in both `src/`
(542 B) and `build/` (542 B) plus the index.php version edits.

## Build result
`npm run build` → **webpack 5.99.9 compiled with 4 warnings in ~13.5s, 0 errors**
(warnings are the usual bundle-size performance notes, identical to siblings).
All bundles emitted to `build/gym-pricing/`:
`block.json, index.js, index.css, index.asset.php, view.js, view.css, view.asset.php, render.php, index.js.LICENSE.txt`.

## Registration check (premium active)
`studio wp eval` with `BPTB_HAS_PRO=yes`, `bptbIsPremium()=yes`:
- `bptb/gym-pricing` = **OK**
- `bptb/pricing-table` (base) = **OK** (unaffected)
- `bptb/saas-pricing`, `bptb/hosting-pricing` = **OK** (unaffected)
- `bptb/pricing-comparison`, `bptb/price-list`, `bptb/pricing-slider`, `bptb/coupon-box` = **OK** (legacy Pro blocks unaffected)
- Disable-list: setting `bptbDisabledBlocks = ["bptb/gym-pricing"]` is honored by the loop; option restored afterward; block re-registers OK.
- Frontend render via `do_blocks("<!-- wp:bptb/gym-pricing /-->")`: wrapper `wp-block-bptb-gym-pricing` + `data-attributes` present; no PHP fatals/warnings in `wp-content/debug.log`.

## Tester watch-list
1. **Oswald webfont load** — Oswald is requested via the engine's `@import` Google
   Fonts link (driven by each typo's `fontFamily` + `fontVariant`). Confirm Oswald
   actually renders in editor + frontend (not a fallback). If a sandbox blocks Google
   Fonts, headings fall back to system sans but still read UPPERCASE/heavy — verify
   the condensed look degrades gracefully.
2. **Featured PRO card contrast** — the filled orange→red card uses near-black text
   (`#0A0A0B`) and dark checks. Verify the description (`rgba(10,10,11,0.72)`),
   period (`rgba(10,10,11,0.7)`) and benefit text (`#1A1209`) stay legible on the
   orange fill; verify the dark CTA (`#0A0A0B` bg, `#FF6A00` text) pops.
3. **Annual cycle** — toggling to Annual should swap to the discounted amounts
   ($22/$44/$74) and surface the "SAVE 25%" chip (rendered UPPERCASE via the discount
   typo `textTransform` + the chip CSS). Confirm the chip styling (orange fill, dark
   text) on the dark canvas.
4. **Featured lift on mobile** — `style.scss` collapses the `translateY(-14px)` lift
   below 768px so cards stack cleanly. Verify on tablet (2-col) and mobile (1-col)
   the PRO card and its top-center "MOST POPULAR" badge don't clip or overlap.
5. **Editor vs. frontend parity** — both use the same base `Common/Style` +
   `Theme`; confirm the editor canvas matches the frontend (the editor adds 24px
   top padding to the grid so the badge isn't clipped — sibling pattern).
6. **One-featured-card safety net** — `Edit.js` forces exactly one featured card
   (index 1) if a migration leaves 0 or 2+. Verify toggling `isFeatured` across plans
   still leaves a single highlighted card without flicker.
7. **Uppercase numerals** — prices use Oswald with `textTransform: uppercase`; the
   `$` currency is Oswald too. Confirm no odd glyph spacing on the big 56px amount.
8. **Disable/enable from dashboard Blocks page** — confirm the gym entry appears
   (locked for free users, toggle for Pro) and that toggling it off removes it from
   the inserter after the next request.

## Notes
- No new font dependency added — Oswald is already in the bpl-tools font picker
  (`Components/Typography/fontLists.js`), alongside Manrope (base default).
- The optional "Gym Dark Outline" style variation was intentionally **not** added
  (brief marks it optional; default ships the bold filled-orange treatment). Basic /
  Standard / Ultimate style variations are retained for parity.
