# Build Report — Restaurant & Catering Pricing (`bptb/restaurant-pricing`)

Phase 2 (Builder) of the /bptb-pipeline run. This block is an **industry-themed
re-skin** of the base `bptb/pricing-table` — it inherits the content model,
controls, frontend renderer and deep-styling engine verbatim and differs only in
default attribute values (palette, typography, sample catering content) plus a
small decorative `style.scss`. No new element type, no new functional attributes,
no new controls.

## Structural decision
Mirrored the most recently built variant (`wellness-pricing`, built same day) and
the closest design sibling (`agency-pricing`, charcoal + gold). The variant dir
holds only the thin per-block files; everything functional is imported from the
base block's shared `src/Components/` tree:

- `index.js` → `registerBlockType(metadata.name, { ...metadata, icon, edit: Edit, save: () => null })`
- `Components/Edit.js` → reuses `../../Components/Backend/Settings/Settings`,
  `../../Components/Common/Style`, `../../Components/Backend/Theme`, and the
  `BControlPro` rich-text wrapper. Keeps the base block's "exactly one featured
  card" migration safety net (`useEffect` forces index 1 featured).
- `view.js` → hydrates `.wp-block-bptb-restaurant-pricing` via `createRoot`,
  reusing `../Components/Common/Style` + `../Components/Frontend/Theme`. The
  `switchable` theme routes to the billing-toggle layout.
- `render.php` → thin dynamic shim (549 bytes) emitting the wrapper `<div>` with
  `get_block_wrapper_attributes()`, `id`, `data-attributes` (JSON, `esc_attr`) and
  `data-pipecheck` (`bptbIsPremium()`). No rendering logic in PHP.
- `editor.scss` → imports `./style.scss` + the base `../editor.scss`; adds
  editor-only lift padding + non-navigating CTA cursor.
- `style.scss` → decorative shim (the espresso section canvas, gold-outlined pill
  toggle, dark plum-charcoal standard card / warm-cream featured card treatment,
  burgundy badge ribbon, gold-chip check rows, mobile lift collapse).

The design **inverts** `agency-pricing`: agency is a *light* canvas with a *dark*
featured card; restaurant is a *dark* espresso canvas with a *light/cream*
featured card. Standard cards therefore carry dark backgrounds + light text in
`styles`, and the featured object carries a cream background + espresso text.

## Files created
- `src/restaurant-pricing/block.json` (cloned base attribute model; tuned defaults)
- `src/restaurant-pricing/index.js`
- `src/restaurant-pricing/render.php`
- `src/restaurant-pricing/view.js`
- `src/restaurant-pricing/editor.scss`
- `src/restaurant-pricing/style.scss`
- `src/restaurant-pricing/Components/Edit.js`
- `src/restaurant-pricing/utils/icons.js` (inserter icon — cloche/dome glyph)

## Files changed
- `index.php` — added `'restaurant-pricing' => 'bptb/restaurant-pricing'` to the
  `$pro_blocks` map inside `if ( BPTB_HAS_PRO && bptbIsPremium() )`; bumped
  `Version:` header and the `BPTB_VERSION` fallback 2.12.0 → 2.13.0.
- `src/admin/utils/blocks.js` — added dashboard Blocks entry (`name:
  'bptb/restaurant-pricing'`, title "Restaurant & Catering Pricing",
  `restaurantPricingIcon`, `status: 'published'`, `isPremium: true`).
- `src/admin/utils/icons.js` — added `restaurantPricingIcon` (currentColor, cloche
  glyph) for the dashboard.
- `readme.txt` — Stable tag 2.12.0 → 2.13.0, new Pro-feature bullet, new `= 2.13.0 =`
  changelog entry.

## Pro gating + disable gating
- Registered **only** inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` via the
  `$pro_blocks` map; the `foreach` skips any name present in the `bptbDisabledBlocks`
  option, so the dashboard Blocks toggle disables it like every other variant.
- The base `bptb/pricing-table` stays registered unconditionally (untouched).
- Inside the block, premium is effectively always true (`bptbpipecheck` →
  `isPremium`, falling back to `true`), so all internal controls are unlocked.

## block.json conventions
- `"name": "bptb/restaurant-pricing"`, `"category": "widgets"` (matches base),
  `"title": "Restaurant & Catering Pricing"`, `apiVersion: 3`, `save` via React
  (`render` + `viewScript`).
- `"description"` = "Moody fine-dining catering pricing table with per-guest tiers,
  billing toggle, and a gold featured menu." — **104 characters** (≤ 110, verified
  via `wc -c` and against the built `build/.../block.json`).
- `themeStyle.default.theme = "switchable"`.
- Legacy `"width "` trailing-space key left in `styles` as siblings have it.

## Design defaults encoded (the re-skin)
- **Section canvas** (style.scss): `linear-gradient(180deg,#1A1614,#211B18)`.
- **Standard cards** (`styles`): bg `#262019`, border `rgba(214,178,110,0.18)`,
  radius 14px; name `#F1E9DC`, name-icon/price `#D6B26E`/period `#D6B26E`,
  description/features `#C7BCA9`, uncheck `#8E826E`; check chip
  `rgba(214,178,110,0.16)`; CTA = transparent fill + gold border/text → gold-fill
  on hover (`bgColor: rgba(0,0,0,0)`, `bgHover: #D6B26E`, hover text `#1A1614`).
- **Featured "Chef's Choice" card** (`styles.featured`): bg `#F7F2E9`, 2px
  `#D6B26E` border, warm shadow `0 28px 56px -20px rgba(0,0,0,0.5)`; title/price
  `#26201A`, period/icon `#B58A3E`, description `#5E5246`, features `#4A4036`,
  check `#B58A3E` in `rgba(214,178,110,0.20)` chip; CTA solid gold `#D6B26E` with
  espresso text → burgundy `#6E2B2B` on hover with cream text.
- **Featured badge** (`options`): text `CHEF'S CHOICE`, bg burgundy `#6E2B2B`,
  text `#F7F2E9`, uppercase Manrope 600, 0.12em tracking, pill radius.
- **Billing toggle** (`cyclesStyle`): active pill gold `#D6B26E` on espresso text;
  discount chip `rgba(214,178,110,0.16)` ("Chef Plated" text on the Plated cycle).
- **Typography**: headings/prices Playfair Display (`fontVariant` "600"/"700" —
  **strings**, never numbers); body/features/toggle/CTA Manrope (`fontVariant`
  "400"/"500"/"600"/"700"). Price amount 54px desktop standard / 58px featured.
- **Cycles**: `monthly` → label "Buffet" (default), `annual` → label "Plated"
  (`hasDiscount: true`, `discountText: "Chef Plated"`), `lifetime` disabled. Base
  cycle keys preserved.
- **Plans** (3, middle featured): The Social ($32 Buffet / $46 Plated),
  The Signature ($58 / $74, `isFeatured: true`), The Grand ($89 / $118). Currency
  `$`, period `guest` (renders "/ guest"). Real catering menu/service feature rows
  with the ✗ rows the brief specified. CTAs: "Request a Quote" / "Reserve This
  Menu" / "Book a Tasting".
- Responsive columns desktop 3 / tablet 2 / mobile 1 (inherited).

## Attributes exposed
All base attributes are present (cloned from `bptb/pricing-table` via the
`agency-pricing` template): `align`, `themeStyle`, `cycles[]`, `pricingTables[]`
(per-plan `name`, `nameIcon`, `price`, `prices.{monthly,annual,lifetime}`,
`priceCurrency`, `period`, `isFeatured`, `id`, `description`, `link`, `linkLabel`,
`linkIcon`, `isLinkNewTab`, `color`, `features[]` with `isEnable`/`label`,
`isCustomStyle`, `colors`, `hovColors`), `featuresColumn`, `options`
(featuredText/badge styling), `columns`, `columnGap`, `rowGap`, `textAlign`,
`padding`, `shadow`, `cyclesStyle` (normal/active/inActive/discount), and the full
`styles` deep-styling object (layout, columns, gaps, bg, radius, shadow, border,
card/feature/button styling, name/currency/amount/period/description typography &
colors, per-device padding/margin, and the entire `styles.featured` sub-object).
No bespoke attributes added — every editor control comes from the base panels.

## Build result
`npm run build` → **compiled with 4 warnings, 0 errors** (warnings are webpack
bundle-size perf hints only; ESLint clean). All bundles emitted to
`build/restaurant-pricing/`: `block.json`, `index.js`, `index.css`,
`index.asset.php`, `view.js`, `view.css`, `view.asset.php`, `render.php`,
`index.js.LICENSE.txt`.

## Registration check (premium active on this Studio site)
`studio wp eval` against `WP_Block_Type_Registry`:
- `bptb/restaurant-pricing` → **OK**
- `bptb/pricing-table` (base) → **OK** (unchanged)
- `bptb/agency-pricing`, `bptb/wellness-pricing` → **OK** (siblings unchanged)
- Pro map + version string verified in `index.php` (restaurant entry + 2.13.0).
- `render_block()` with the block defaults produced 36 KB of wrapper HTML with
  `data-attributes` + `data-pipecheck` present; spot-checked that the catering
  defaults (`The Signature`, `Reserve This Menu`, `Book a Tasting`, `Buffet`,
  `#262019`, `#1A1614`, `#D6B26E`, `#F7F2E9`, `Playfair`, `guest`, `CHEF'S CHOICE`)
  are all present.
- `wp-content/debug.log` stayed **empty** after rendering — no PHP fatals/notices.

## Measured free-PHP size
`find … -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c`
→ **44,971 bytes total** (well under the 50,000-byte hard limit; render shim added
~1.4 KB over the prior ~43.5 KB baseline).

## Tester watch-list
1. **Dark-mode design fidelity** — the section must render on the espresso gradient
   (NOT light/cool-slate); standard cards dark plum-charcoal `#262019` with light
   text; the featured "Chef's Choice" card warm-cream `#F7F2E9` with a 2px gold
   border + vertical lift. It must read as clearly distinct from `agency-pricing`
   (which is the inverse: light canvas, dark featured card).
2. **Text contrast** — confirm the cream featured card uses espresso/taupe text
   (`#26201A`/`#5E5246`) and the dark standard cards use off-white/parchment text
   (`#F1E9DC`/`#C7BCA9`), i.e. no dark-on-dark or light-on-light regressions when
   switching billing cycles (the General.js optional-chaining fix should hold).
3. **Gold-outline → gold-fill CTA hover** on dark cards, and solid-gold →
   burgundy CTA hover on the cream card.
4. **Billing toggle** reads Buffet ↔ Plated; the "Chef Plated" gold chip shows on
   the Plated cycle; prices switch $32→$46, $58→$74, $89→$118 per guest.
5. **Featured badge** ribbon reads "CHEF'S CHOICE" (apostrophe renders as `'`,
   not a literal `&#039;`) on the frontend.
6. **Mobile (<768px)** — columns stack 1-up and the `.popular` vertical lift
   collapses (`transform: none`).
7. **Style variations** — Basic / Standard / Ultimate selectors still apply (they
   come from the base `styles[]` + `view.js` className routing).
8. **Editor parity** — all base inspector panels (theme, cycles, plan columns,
   per-plan name/icon/price/period/description/CTA, feature checklist, responsive
   columns, full styling engine) appear and edit correctly; the "exactly one
   featured" safety net keeps a single Chef's Choice card.
9. **Fonts** — Playfair Display (headings/prices) + Manrope (body) load on the
   frontend; both are already in `bpl-tools` fontLists, so no new font dependency.
   `fontVariant` values are strings throughout (no editor crash from `getTypoCSS`).
10. **Disable toggle** — disabling the block on the dashboard Blocks page should
    unregister it (respects `bptbDisabledBlocks`); the base block stays available.
