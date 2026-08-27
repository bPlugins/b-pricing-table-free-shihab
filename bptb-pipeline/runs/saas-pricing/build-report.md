# Build Report — SaaS Pricing (`bptb/saas-pricing`)

Phase 2 (Builder) of the `/bptb-pipeline` run. The block is an **industry re-skin of
the base `bptb/pricing-table` block** — it inherits the base content model, settings
panels and deep-styling engine **verbatim** and differs only in default attribute
values (SaaS palette, Manrope type, featured treatment, sample plans).

## Structural decision
Rather than re-implement the base block's content model, the SaaS block **reuses the
base block's shared `src/Components` renderer + settings + styling engine and
`src/utils`** through relative imports, and ships a SaaS-tuned `block.json`. This keeps
the cycles / pricingTables / styles / cyclesStyle / options model identical to the base
table (zero new functional attributes) and inherits the full Inspector (General + Style
tabs, cycles editor, plan/feature repeaters, typography/colors/border/shadow/spacing,
responsive desktop/tablet/mobile controls).

- The default `themeStyle.theme` is set to **`switchable`**, which is the base block's
  billing-toggle + cards layout — exactly the SaaS pattern the brief targets (prominent
  monthly↔yearly toggle, highlighted "Most popular" middle plan, feature checklist, CTA).
- Editor: `src/saas-pricing/Components/Edit.js` reuses the base
  `Components/Backend/Settings/Settings`, `Components/Common/Style` and
  `Components/Backend/Theme` (which routes `switchable` → `SwitchablePricingTable`).
- Frontend: `src/saas-pricing/view.js` reuses the base `Components/Common/Style` and
  `Components/Frontend/Theme` (themeMap routes `switchable` → `SwitchablePricingTable`).
- The dynamic per-attribute CSS engine (`Components/Common/Style.js`) scopes everything
  to `#<id> .bBlocksPricingTableSection ...`, so the SaaS block's own wrapper id works
  without conflicts. A small scoped `style.scss` adds the structural/decorative bits the
  engine does not emit (card hairline border, featured 2px accent border + gradient wash +
  elevation lift, pill toggle, green savings chip, full-width centered CTAs).

## Files created
- `src/saas-pricing/block.json` — SaaS-tuned clone of the base attribute model.
- `src/saas-pricing/index.js` — registers `bptb/saas-pricing` (icon, edit, `save: () => null`).
- `src/saas-pricing/Components/Edit.js` — thin editor wrapper reusing base Settings/Style/Theme.
- `src/saas-pricing/view.js` — frontend hydration reusing base Common/Style + Frontend/Theme.
- `src/saas-pricing/render.php` — thin dynamic wrapper (wrapper div + `data-attributes` + `data-pipecheck`).
- `src/saas-pricing/style.scss` — `@import '../style.scss'` + SaaS card/featured/toggle/chip overrides.
- `src/saas-pricing/editor.scss` — `@import './style.scss'` + base `editor.scss` (inspector panels) + editor tweaks.
- `src/saas-pricing/utils/icons.js` — inserter icon (`saasPricingIcon`).

## Files changed
- `index.php` — added `'saas-pricing' => 'bptb/saas-pricing'` to the `$pro_blocks` map
  inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` in `BPTBPlugin::onInit()`; bumped
  `Version:` header and `BPTB_VERSION` fallback to `2.6.0`.
- `src/admin/utils/icons.js` — added `saasPricingIcon` (currentColor line icon for dashboard).
- `src/admin/utils/blocks.js` — added the `bptb/saas-pricing` entry (`status: 'published'`,
  `isPremium: true`) so it appears (locked for free users) on the dashboard Blocks tab.
- `readme.txt` — Stable tag 2.5.0 → 2.6.0, feature bullet, and a `= 2.6.0 =` changelog entry.

## Pro gating + disable gating
- **Pro-only registration:** the block is registered only in the
  `if ( BPTB_HAS_PRO && bptbIsPremium() )` branch via the `$pro_blocks` map. Free users
  keep only the base `bptb/pricing-table`. Verified: with premium active both register;
  base block stays registered.
- **Disable gating:** the existing `foreach` over `$pro_blocks` skips any block whose name
  is in the `bptbDisabledBlocks` option. Round-trip verified (adding `bptb/saas-pricing`
  to the option then removing it toggles registration as expected).
- **Internal controls unlocked for Pro:** inside the block `isPremium` resolves to
  `bptbpipecheck` (truthy in the editor) or defaults to `true`, so the inherited Pro
  controls are usable. `render.php` emits `data-pipecheck=1` so the frontend renders the
  switchable theme without the base block's upgrade blur.

## block.json facts
- `"name": "bptb/saas-pricing"`, `"category": "widgets"` (matches base), `"title": "SaaS Pricing"`.
- `"description"` = "Modern indigo SaaS pricing table with monthly/yearly toggle, annual-savings chip and a highlighted plan." — **104 characters** (≤ 110).
- Typography objects use numeric `fontWeight` and **no `fontVariant` key** (defaults to 400),
  matching the base block's safe pattern — `getTypoCSS` never calls `.includes()` on a
  numeric `fontVariant`, so no editor crash.

## SaaS defaults shipped on insert
- Theme: `switchable`. Cycles: Monthly (default) + Yearly (discount chip "Save 20%"); Lifetime disabled.
- 3 plans: **Starter** ($0/mo, outline CTA "Get started"), **Pro** (featured "Most popular",
  $29/mo · $23/mo yearly, solid-indigo CTA "Start free trial"), **Business** ($79/mo · $63/mo
  yearly, outline CTA "Contact sales"). Currency `$`. Featured plan = Pro (`isFeatured: true`),
  `options.featuredText` = "Most popular".
- Palette: card `#FFFFFF` + `#E5E7EB` hairline; featured 2px `#6366F1` border + Indigo-50→white
  wash + `0 20px 40px -12px rgba(99,102,241,0.28)` lift; CTAs solid `#6366F1`→`#4F46E5` (featured)
  vs. outline indigo (standard); green `#22C55E` checks, muted `#CBD5E1` unchecks; green
  `#16A34A`/`#DCFCE7` savings chip; active toggle indigo, inactive slate. Manrope type throughout.

## Free-PHP budget
Measured authored PHP (excluding vendor/node_modules), counting both `src/` and `build/`:
```
34733 total
```
**34,733 bytes — under the 50,000-byte hard limit.** The new render shim is ~0.5 KB.

## Build result
`npm run build` → **webpack compiled with 0 errors** (only entrypoint size warnings, same
as the base block). All bundles emitted to `build/saas-pricing/`:
`block.json, index.js, index.asset.php, index.css, index.js.LICENSE.txt, render.php,
view.js, view.asset.php, view.css`. ESLint on `src/saas-pricing/` reports no errors.

## Verification
- `WP_Block_Type_Registry::is_registered("bptb/saas-pricing")` → **OK** (premium active).
- Base `bptb/pricing-table` and the 4 existing Pro blocks → **all still OK**.
- `do_blocks("<!-- wp:bptb/saas-pricing /-->")` renders the wrapper with valid JSON
  `data-attributes` (theme=switchable, 3 plans, Pro featured "Most popular", monthly
  default, yearly "Save 20%") and `data-pipecheck=1`. No PHP fatals in `wp-content/debug.log`.

## Tester watch-list
1. **Switchable theme on the frontend:** confirm the cards + billing toggle render (not the
   "default" grid). If the toggle/cards are missing, check `themeStyle.theme === 'switchable'`
   survived save and that `data-pipecheck=1` (otherwise the base `Frontend/Theme` blurs the
   switchable theme behind the upgrade overlay).
2. **Featured-card lift overlap:** the popular card uses `transform: translateY(-12px)` and a
   top-center badge at `top:-50px`. Verify it does not clip against the block wrap / wide
   alignment, and that the badge sits over the top border. On ≤768px the lift is removed.
3. **Toggle interaction:** clicking Monthly/Yearly should swap each plan's price from
   `prices.monthly.amount` ↔ `prices.annual.amount` and the period label. Verify the green
   "Save 20%" chip shows on the Yearly segment (it is part of the cycle label via `hasDiscount`).
4. **Savings chip color:** the base engine renders `cyclesStyle.discount` as *gradient text*;
   the SaaS `style.scss` forces a solid green `#DCFCE7` chip with `#16a34a` text via
   `background … !important` + `background-clip: border-box`. Confirm the chip looks solid (not
   gradient-clipped) across browsers.
5. **CTA contrast:** featured CTA must be solid indigo (white label); standard CTAs must be
   white/outline indigo. Verify hover (featured → `#4F46E5`, standard fill → `#EEF2FF`).
6. **Theme switcher side effect (inherited):** the inherited Style-tab theme preview switcher
   can change `themeStyle.theme`; switching themes runs the base `updateStyle` which resets
   attributes to that theme's defaults (expected base behavior, but it will drop SaaS defaults).
7. **Editor parity:** confirm the General tab shows the switchable-theme cycles editor + plan
   and feature repeaters, and that adding/removing plans keeps exactly one featured card
   (Edit.js enforces a single `isFeatured`).
8. **Dashboard Blocks page:** the SaaS Pricing card should appear with its icon; toggling it
   off should add `bptb/saas-pricing` to `bptbDisabledBlocks` and unregister it on next load.
9. **Free build:** with no Pro license the block must NOT register (only the base block) and
   must still appear locked on the dashboard Blocks page.
