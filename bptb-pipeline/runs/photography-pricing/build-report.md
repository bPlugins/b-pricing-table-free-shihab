# Build Report — Photography Packages (`bptb/photography-pricing`)

Phase 2 (Builder) of the `/bptb-pipeline` run. The block is an **industry re-skin of the base `bptb/pricing-table`** — it inherits the base content model, settings panels, styling engine and Basic/Standard/Ultimate style variations verbatim. Only the default attribute values and a small decorative `style.scss` differ (editorial art-gallery photography look).

## Structural decision
Cloned the most recent built variant (`src/restaurant-pricing/`, the closest sibling) as the scaffold, then transformed every default value to the photography palette/typography/content per the research brief. This guarantees the full 14-attribute schema (`align`, `themeStyle`, `cycles`, `pricingTables`, `featuresColumn`, `options`, `columns`, `columnGap`, `rowGap`, `textAlign`, `padding`, `shadow`, `cyclesStyle`, `styles`) is preserved identically to the base block. No new attributes, no new controls, no new build tooling. The frontend hydration (`view.js`) and editor (`Components/Edit.js`) re-use the base block's shared components by relative import (`../Components/Common/Style`, `../Components/Frontend/Theme`, `../../Components/Backend/Settings/Settings`, etc.) — same depth and pattern as restaurant-pricing.

## Files created/changed
Created (under `wp-content/plugins/b-pricing-table/src/photography-pricing/`):
- `block.json` — full base schema with photography defaults (name `bptb/photography-pricing`, title "Photography Packages", category `widgets`, description 107 chars).
- `index.js` — registers `metadata.name`, imports `photographyPricingIcon`, `edit: Edit`, `save: () => null`.
- `render.php` — thin dynamic shim (550 bytes): wrapper `div` + `data-attributes` (`wp_json_encode`) + `data-pipecheck` (`bptbIsPremium()`); all rendering in `view.js`.
- `view.js` — React hydration of `.wp-block-bptb-photography-pricing`; mounts base `Style` + `Theme`.
- `Components/Edit.js` — base editor wiring (Settings + Style + backend Theme); one-featured-card safety net; `bptbPhotographyPricing-` id prefix; premium treated as true inside the block.
- `editor.scss` — imports `./style.scss` + base `../editor.scss`; adds featured-lift breathing room and non-navigating CTA in canvas.
- `style.scss` — decorative shim (the editorial treatment the engine does not emit; see below).
- `utils/icons.js` — `photographyPricingIcon` (inserter icon: two ivory cards flanking a lifted white card with ink border + clay top-rule + clay viewfinder/check glyph).

Changed:
- `index.php` — added `'photography-pricing' => 'bptb/photography-pricing'` to the `$pro_blocks` map inside `if ( BPTB_HAS_PRO && bptbIsPremium() )`. Bumped `Version:` header and `BPTB_VERSION` 2.13.0 → 2.14.0.
- `src/admin/utils/icons.js` — added `photographyPricingIcon` (currentColor dashboard icon).
- `src/admin/utils/blocks.js` — added import + Blocks-page entry (`name: bptb/photography-pricing`, title "Photography Packages", `status: "published"`, `isPremium: true`).
- `readme.txt` — Stable tag 2.13.0 → 2.14.0, feature bullet, `= 2.14.0 =` changelog entry.

## Design defaults encoded (matches the brief)
- **Theme:** `themeStyle.theme = "switchable"` (3 columns, billing toggle centered above). `textAlign = "left"`, `columnGap/rowGap = 30px`, `columns {3,2,1}`, section `padding.vertical = 64px`.
- **Palette:** section canvas `#F4F0E8` (style.scss); standard card `#FBF9F4` + hairline `#E3DCCF`, near-flat shadow; featured card `#FFFFFF` + 1.5px ink border `#1C1A17` + 3px clay top-rule `#B5694B` (style.scss `::before`) + low warm shadow `0 24px 50px -28px rgba(28,26,23,0.18)` + `translateY(-12px)` lift. Ink `#1C1A17`, graphite `#5A554C`, stone `#9B9486`, clay `#B5694B` / `#9E593E` hover. No gold, no neon.
- **Typography:** plan name + amount = **Cormorant Garamond** (`fontCategory: "serif"`); currency/period/description/features/CTA/eyebrow/toggle = **Inter** sans. All `fontVariant` values are **strings** ("400"/"500"/"600") — verified no numeric fontVariant in the built block.json.
- **Currency mark** painted clay via `style.scss` (`.currency.price { color:#B5694B }`) since the engine paints it with `amountColor` (ink).
- **Cycles toggle:** Digital ↔ Album (monthly/annual keys kept; lifetime disabled). Discount chip text `"+ Album"`, clay-tint background; ink-active / graphite-inactive uppercase pill.
- **Featured badge:** `options.featuredText = "MOST BOOKED"`, quiet uppercase ink, hairline pill (style.scss).
- **Content:** 3 collections — The Portrait (`/ session`, "Inquire"), The Signature Collection (FEATURED, `/ collection`, "Book Your Date"), The Heirloom (`/ collection`, "Reserve Your Year"). Prices stored numeric (650/950, 3200/3950, 5800/6900) — base formatter renders them. Photography deliverables as check/uncheck feature rows. Thin 1.5-stroke camera / viewfinder / album line icons per plan.
- **Buttons:** standard = ink-outline → ink-fill (ivory text) on hover; featured = solid clay fill, ivory text, darkens to `#9E593E`. CTA uses inherited `linkIcon` arrow.

`style.scss` adds only what the engine cannot emit: ivory section background + hairline page rule, ink-outline pill toggle + clay-tint chip, flat ivory standard cards, the structural featured treatment (ink border + 3px clay top-rule via `::before` + lift), the "MOST BOOKED" pill badge, clay check rows, and the `max-width:768px` query that collapses the lift and stacks 1-up.

## Pro gating + disable gating
- Registered **only** inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` via the `$pro_blocks` map; the `foreach` skips any block in `get_option('bptbDisabledBlocks')`, so it respects the dashboard disable list. Free users never see it.
- Inside the block, premium is effectively true: `Edit.js` uses `typeof bptbpipecheck !== 'undefined' ? Boolean(bptbpipecheck) : true`; `render.php` uses `bptbIsPremium()` for `data-pipecheck`. No dead upsell gates.
- Base `bptb/pricing-table` stays registered unconditionally (verified still OK).

## Verification results
- `block.json` description: **107 chars / 107 bytes** (≤110). category `widgets`, apiVersion 3, name `bptb/photography-pricing`.
- `npm run build`: **0 errors** (4 webpack perf warnings only — bundle-size advisories, identical to siblings).
- Bundles in `build/photography-pricing/`: `block.json`, `index.js`, `index.css`, `index.asset.php`, `index.js.LICENSE.txt`, `view.js`, `view.css`, `view.asset.php`, `render.php` — **all present**.
- Registration (premium active): `bptb/photography-pricing` = **OK**; base `bptb/pricing-table` = **OK**; `bptb/restaurant-pricing` / `bptb/wellness-pricing` = **OK** (siblings undisturbed).
- `render_block` with empty attrs and with full defaults: returns the wrapper (`wp-block-bptb-photography-pricing`, `data-attributes`, `bptbPhotographyPricing-` id) — **no fatals** in `wp-content/debug.log`.
- **Free PHP budget: 46,448 bytes** total authored PHP (excludes vendor/node_modules) — **under 50,000** (3,552 bytes headroom). Only PHP added: the 550-byte render shim (counted twice with the build copy) + one map line.
- No numeric `fontVariant` anywhere; `styles?.X[device]` reads are all in the shared (already-fixed) base components — none reintroduced here. Legacy `"width "` trailing-space key left intact (sibling parity).

## Tester watch-list
1. **Editor canvas — featured lift & top-rule:** confirm the middle "Signature Collection" card shows the 3px clay top-rule (style.scss `::before` on `.pricing-card.popular`) and the `translateY(-12px)` lift without clipping the "MOST BOOKED" pill. The featured card uses `overflow:hidden` so the top-rule stays inside the rounded corners — verify the badge (rendered inside `.plan-header`, above the name) is not clipped.
2. **Currency color:** the `$` should render **clay** (`#B5694B`) while the number is ink. This is forced in style.scss; confirm a Style-panel currency-color change still wins (it sets the same `.currency.price` color via the engine — if a user overrides, both rule sources target the same selector; engine output is later in cascade so it should win — worth a glance).
3. **Digital ↔ Album toggle:** switching to Album should swap all three prices to the higher set (950 / 3950 / 6900) and show the clay-tint "+ Album" chip. Lifetime cycle is disabled (no third toggle option).
4. **Block style variations:** verify Basic / Standard / Ultimate variations still apply (inherited from base) and the editorial look survives each.
5. **Mobile (≤768px):** columns stack 1-up; the featured lift collapses (`transform:none`). Check the page hairline rule and large card padding still read well at mobile padding (28px).
6. **Frontend hydration:** confirm the `.wp-block-bptb-photography-pricing` div hydrates (React) and `data-attributes` is removed after mount; CTA links do not navigate in the editor (cursor:default) but do on the frontend.
7. **Free build (no Pro):** block must NOT appear in the inserter for free users (registered behind the premium guard) but should still show locked on the dashboard Blocks tab (`isPremium: true`).
8. **Serif font load:** plan names/prices use Cormorant Garamond (present in bpl-tools fontLists) — confirm the Google font enqueues on the frontend via the base typo engine, no missing-font fallback to system serif unexpectedly.

## Anything left / blockers
None. Build is clean, registered, renders without fatals, and is under the free-PHP budget.
