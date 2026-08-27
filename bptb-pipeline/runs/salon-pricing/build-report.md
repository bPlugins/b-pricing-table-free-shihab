# Build Report — Salon & Spa Pricing (`bptb/salon-pricing`)

Phase 2 (Builder) of the `/bptb-pipeline` run. The block is an **industry-themed
re-skin of the base `bptb/pricing-table`** — it inherits the base content model,
controls and deep-styling engine verbatim and differs only in **default values**
(soft boutique-beauty salon & spa palette + on-brand membership defaults). No new
element type, no new functional attributes.

## Structural decision
Cloned the most recent variant (`bptb/agency-pricing`) which itself clones the
base block. Same architecture as all five built variants:
- `apiVersion: 3`, `save: () => null`, thin dynamic `render.php` shim outputting a
  wrapper `<div>` with `data-attributes` (JSON) + `data-pipecheck`.
- `view.js` hydrates the frontend by reusing the base block's shared engine:
  `../Components/Common/Style` (scoped `<style>` via bpl-tools `getCSS`) and
  `../Components/Frontend/Theme` (routes the `switchable` theme to the
  billing-toggle layout).
- `Components/Edit.js` reuses the base `Components/Backend/Settings/Settings`,
  `Components/Common/Style`, `Components/Backend/Theme` — so every base Inspector
  control (cycles, plans, features, columns, full `styles`/`cyclesStyle`/`options`
  deep-styling) is present and unlocked for Pro.
- No shared base files were modified. The fixed shared `General.js`
  optional-chaining guards remain intact (16 occurrences, untouched).

## Files created / changed (absolute paths)
Created (new block, under `src/salon-pricing/`):
- `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/src/salon-pricing/block.json`
- `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/src/salon-pricing/index.js`
- `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/src/salon-pricing/view.js`
- `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/src/salon-pricing/render.php`
- `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/src/salon-pricing/editor.scss`
- `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/src/salon-pricing/style.scss`
- `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/src/salon-pricing/Components/Edit.js`
- `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/src/salon-pricing/utils/icons.js`

Changed:
- `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/index.php`
  — added `'salon-pricing' => 'bptb/salon-pricing'` to the `$pro_blocks` map inside
  the `if ( BPTB_HAS_PRO && bptbIsPremium() )` guard; bumped `Version` header and
  `BPTB_VERSION` to `2.11.0`.
- `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/src/admin/utils/blocks.js`
  — added the dashboard Blocks-page entry (`name: 'bptb/salon-pricing'`, title
  "Salon & Spa Pricing", `salonPricingIcon`, `status: 'published'`, `isPremium: true`).
- `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/src/admin/utils/icons.js`
  — added `salonPricingIcon` (currentColor dashboard variant).
- `/Users/hayat/Studio/business-card/wp-content/plugins/b-pricing-table/readme.txt`
  — Stable tag `2.10.0 → 2.11.0`, new `= 2.11.0 =` changelog block, and a Pro
  feature-list bullet for the Salon & Spa Pricing block.

Build output (generated): `build/salon-pricing/` — `block.json`, `index.js`,
`index.css`, `index.asset.php`, `view.js`, `view.css`, `view.asset.php`,
`render.php`.

## Design re-skin (default values only)
- **Canvas:** warm blush-cream `#FBF3F1` (gradient `#FDF8F6 → #FBF3F1`).
- **Standard cards:** pale ivory `#FFFBF9`, 1px `#F1E2DC` hairline, 18px radius,
  soft diffuse shadow `0 14px 36px -18px rgba(150,90,90,0.18)`.
- **Featured (Radiance) card:** deeper blush `#F6DDD7` / wash `#F8E3DE → #F2D2CB`,
  1px rose-gold `rgba(183,110,110,0.45)` border, 20px radius, softer elevation
  `0 26px 52px -20px rgba(150,90,90,0.28)`, -14px vertical lift. Still light —
  contrast is warmth + saturation, never darkness.
- **Primary (dusty rose):** `#C97B84` standard CTA fill, hover `#B5646E`.
- **Secondary (rose-gold metallic):** `#C08457` featured CTA, active toggle fill,
  check icons, name-icon glyph, "MOST LOVED" badge; hover `#A86E4C`.
- **Typography:** Playfair Display (serif, in bpl-tools fontLists — no new font
  dependency) for plan names + price amounts; Manrope (base default) for body,
  features, period, description, toggle, CTA.
- **Text colors:** plan name `#4A2E32` (rosewood), amount `#4A2E32`/featured
  `#3E2528`, period/description muted mauve `#9B7B7E`/featured `#8A6065`, features
  warm taupe `#5C474A`, check `#C08457`, uncheck `#C2A9AC`.
- **Toggle:** active = rose-gold `#C08457` on ivory; inactive = `#9B7B7E` on
  `#F1E2DC`; "SAVE 15%" discount chip `rgba(192,132,87,0.16)` bg / `#9A5E36` text.
- **Badge:** "MOST LOVED" rose-gold `#C08457` pill, ivory uppercase text.

## On-brand default content (looks finished on insert)
- **Cycles:** Monthly (default) + Annual (`hasDiscount`, "Save 15%"); Lifetime
  disabled. `themeStyle.theme = "switchable"` so the toggle shows on insert.
- **Plan 1 — Glow** ($59 / $50 annual), "Book Appointment", spa facial/retail/brow
  features (2 excluded rows).
- **Plan 2 — Radiance** (FEATURED, "MOST LOVED", $129 / $110 annual), "Become a
  Member", advanced facial + massage + priority booking (1 excluded row).
- **Plan 3 — Indulgence** ($249 / $212 annual), "Join Now", full-pampering all-true
  feature list.
- Per-plan `nameIcon` line glyphs (sun/sparkle/heart, rose-gold), trailing-arrow
  `linkIcon` on CTAs.

## Attributes / options exposed
All base attributes are present (cloned from `bptb/pricing-table` via
`agency-pricing`): `align`, `themeStyle`, `cycles`, `pricingTables` (name,
`nameIcon`, `prices` per cycle, `priceCurrency`, `period`, `isFeatured`,
`description`, `link`/`linkLabel`/`linkIcon`/`isLinkNewTab`, per-plan `color`,
per-plan `colors`/`hovColors` custom-style objects, `features[]` with
`isEnable`), `featuresColumn`, `options` (popular badge: `featuredText`, `bg`,
`color`, `popularTypo`, `popularRadius`, `popularPadding`, `popularMargin`),
`columns`, `columnGap`, `rowGap`, `textAlign`, `padding`, `shadow`, `cyclesStyle`
(normal/active/inActive/discount), and the full `styles` deep-styling object
(card bg/radius/shadow/border/padding, name/currency/amount/period/description
typography+color+margin, `features` block, `buttonStyle`, and the complete
`featured` override sub-object). Three block style variations
(`Basic`/`Standard`/`Ultimate`) kept. No new functional attributes added — the
re-skin is entirely default-value tuning, per the brief.

## Gating
- **Pro-only registration:** registered only inside
  `if ( BPTB_HAS_PRO && bptbIsPremium() )` in `BPTBPlugin::onInit()` via the
  `$pro_blocks` map entry `'salon-pricing' => 'bptb/salon-pricing'`. The base
  `bptb/pricing-table` remains registered unconditionally.
- **Disable gating:** the `$pro_blocks` loop skips any block in the
  `bptbDisabledBlocks` option, so the salon block is toggleable from the dashboard
  Blocks page like its siblings.
- **Internal controls:** `Edit.js` treats premium as effectively true
  (`isPremium = bptbpipecheck ?? true`) so all internal controls are unlocked.

## Verification results
- `block.json` `"description"` length: **104 chars** (≤ 110). ✓
- `name` = `bptb/salon-pricing`; `category` = `widgets` (matches base). ✓
- All `fontVariant` values are **strings** (`grep` for numeric fontVariant: none). ✓
- Legacy `"width "` trailing-space key present (1×, as siblings have). ✓
- Build: `npm run build` finished with **0 errors** (4 webpack performance
  warnings only). ✓
- Bundles emitted in `build/salon-pricing/`: block.json, index.js, index.css,
  index.asset.php, view.js, view.css, view.asset.php, render.php. ✓
- Registration (premium active): `salon=OK | base=OK | agency=OK | HAS_PRO=yes |
  premium=yes`. ✓
- `render_block()` of `bptb/salon-pricing` outputs the wrapper
  `class="alignwide wp-block-bptb-salon-pricing"` with no PHP fatal. ✓
- `debug.log`: no fatals (only harmless "already registered" notices produced by
  manually re-firing `do_action("init")` during the eval check — not from normal
  page loads). ✓
- **Free authored PHP total: 42,031 bytes (~41.0 KB)** — under the 50 KB hard
  limit (salon adds only the thin render.php shim + one `$pro_blocks` line). ✓

## Tester watch-list
1. **Insert in the editor (Pro license active):** confirm the block appears in the
   inserter and renders the soft boutique-beauty look on insert — blush/cream
   canvas, ivory standard cards, the deeper-blush rose-gold-trimmed "Radiance"
   featured card with the rose-gold "MOST LOVED" badge, Monthly/Annual toggle with
   the rose-gold "SAVE 15%" chip on Annual, Glow/Radiance/Indulgence memberships,
   "Book Appointment"/"Become a Member"/"Join Now" CTAs.
2. **Switchable toggle:** click Monthly/Annual; prices switch (e.g. Glow $59 → $50)
   and the "SAVE 15%" chip shows on Annual. Confirm the active segment is rose-gold.
3. **Editor stability:** select the block and open General > Layout — must NOT throw
   the "block has encountered an error" crash (the 2.9.1 optional-chaining fix is in
   the shared General.js, which was not modified here). Switch device (desktop/
   tablet/mobile) in the editor toolbar.
4. **Serif fonts:** plan names + price amounts should render in Playfair Display.
   Verify the Google font enqueues without console errors and that Manrope body
   text reads cleanly on both ivory and blush cards.
5. **Frontend parity:** view on the front end (logged out) — the React hydration
   (view.js) should reproduce the editor look; check the bottom-pinned full-width
   CTA and the rose-gold check chips on the included treatment rows.
6. **Featured card lift:** on desktop the Radiance card is lifted (-14px); on
   ≤768px the lift collapses so cards stack cleanly (mobile 1-column).
7. **Disable gating:** toggling the block off on the dashboard Blocks page should
   unregister it (and not affect the base block or other variants).
8. **No regressions:** confirm `bptb/pricing-table` and the other variants
   (saas/hosting/gym/course/agency) still register and render unchanged.
