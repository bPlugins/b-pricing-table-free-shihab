# Build Report — Online Course Pricing (`bptb/course-pricing`)

Phase 2 (Builder) of the `/bptb-pipeline` run. The block is an **industry re-skin** of the base
`bptb/pricing-table`, cloned from the already-built `bptb/saas-pricing` variant. It inherits the base
content model, settings panels and deep-styling engine verbatim — **zero new functional attributes**.
All differentiation is in the **default attribute values** (light growth-green emerald + warm amber
palette, friendly Manrope sentence-case type, emerald-tinted "Best value" featured card, and the
Starter/Pro/Premium course tiers with "What's included" learning lists + money-back copy).

## Structural decision
- Cloned `src/saas-pricing/` → `src/course-pricing/` (the saas variant is the closest existing template
  and itself re-skins the base block). The variant directory contains only the thin shim files; the
  heavy lifting (Inspector panels, frontend/backend renderers, styling engine) is reused from the base
  block via relative imports (`../../Components/Backend/Settings/Settings`, `../../Components/Common/Style`,
  `../../Components/Backend/Theme`, `../Components/Frontend/Theme`) exactly as saas/hosting/gym do.
- `themeStyle.default.theme = "switchable"` so the base renderer routes to the billing-toggle layout.
- Typography uses `fontWeight` (numbers) only; **no numeric `fontVariant`** is introduced and the family
  stays `Manrope` (bundled, dependency-free per the brief — Poppins is the design reference only), so the
  `getTypoCSS` `.includes()/.replace()` crash path is never hit.

## Files created
- `src/course-pricing/block.json` — course-tuned defaults (palette, type, featured treatment, sample tiers).
- `src/course-pricing/index.js` — registers `bptb/course-pricing`, `save: () => null`, `coursePricingIcon`.
- `src/course-pricing/render.php` — thin dynamic wrapper (`bptbCoursePricing-` id, `get_block_wrapper_attributes()`,
  `data-attributes`, `data-pipecheck` via `bptbIsPremium()`); 545 bytes.
- `src/course-pricing/view.js` — frontend hydration on `.wp-block-bptb-course-pricing`.
- `src/course-pricing/editor.scss` — imports variant + base editor styles; editor lift breathing room.
- `src/course-pricing/style.scss` — course look (off-white canvas, white cards, emerald-tinted lifted
  featured card, pill toggle, amber Save chip, mint check chips).
- `src/course-pricing/Components/Edit.js` — re-skin Edit (one-featured-card safety net, Pro unlocked).
- `src/course-pricing/utils/icons.js` — `coursePricingIcon` (emerald card stack + amber grad-cap accent).

## Files changed
- `index.php` — added `'course-pricing' => 'bptb/course-pricing'` to the `$pro_blocks` map inside
  `if ( BPTB_HAS_PRO && bptbIsPremium() )` (respects `bptbDisabledBlocks`); bumped `Version` header and
  `BPTB_VERSION` fallback `2.8.0 → 2.9.0`.
- `src/admin/utils/icons.js` — added `coursePricingIcon` export.
- `src/admin/utils/blocks.js` — imported `coursePricingIcon`; added the dashboard entry
  (`name: "bptb/course-pricing"`, `title: "Online Course Pricing"`, `status: "published"`, `isPremium: true`).
- `readme.txt` — added Online Course Pricing feature bullet; new `= 2.9.0 =` changelog entry; `Stable tag → 2.9.0`.

## Options / attributes exposed
No new attributes. The block ships the **entire base `bptb/pricing-table` schema** with course-tuned
defaults, so the full base Inspector is available and unlocked for Pro:
- `align`, `themeStyle` (`switchable`).
- `cycles` (Monthly default + Yearly with `hasDiscount` / `discountText: "Save 30%"`; Lifetime disabled).
- `pricingTables` (3 tiers — Starter `$19`/`$13`, Pro `$39`/`$27` `isFeatured`, Premium `$79`/`$55`),
  each with `name`, `nameIcon`, `price`/`prices` (monthly/annual/lifetime), `priceCurrency`, `period`,
  `description`, `link`/`linkLabel`/`linkIcon`/`isLinkNewTab`, `color`, `features` (check/uncheck rows),
  and per-plan `isCustomStyle`/`colors`/`hovColors`.
- `featuresColumn`, `columns` (3/2/1), `columnGap` (28px), `rowGap` (28px), `textAlign`, `padding`, `shadow`.
- `cyclesStyle` (normal / active emerald / inActive / discount amber).
- `styles.*` — card bg/radius/shadow/border/cardPadding; name/currency/amount/period/description typo +
  colors + margins; `styles.features` (emerald check `#10B981`, muted uncheck `#9AA8A0`, mint icon chip
  `rgba(16,185,129,0.12)`, gaps); `styles.buttonStyle` (emerald-outline standard CTA, hover fills emerald);
  `styles.featured.*` — emerald-tinted featured card (`featuredBackgroundColor`/`gradientColor` mint→white
  wash, 2px emerald `featuredBorder`, warm emerald `featuredShadow`), featured typo/colors and the
  emerald-filled `featured.buttonStyle` (`#10B981 → #059669`).
- Block style variations: Basic (default) / Standard / Ultimate (parity with base).

## Pro gating + disable gating
- Registered **Pro-only**: only inside `onInit()`'s `if ( BPTB_HAS_PRO && bptbIsPremium() )` block, via the
  `$pro_blocks` map. The loop `continue`s when the block name is in `get_option('bptbDisabledBlocks')`, so it
  honours the dashboard Blocks-page disable list (verified: setting/removing the option works).
- Internal controls are unlocked: `Edit.js` treats premium as `true` when `bptbpipecheck` is undefined,
  since the block never registers for free users. The base block (`bptb/pricing-table`) remains registered
  unconditionally; saas/hosting/gym and the four legacy Pro blocks are untouched.

## Measurements
- block.json `"description"` = **103 chars** (≤ 110): "Warm, friendly online course pricing table with growth-green accents and a highlighted best-value plan."
- block.json `"category"` = `widgets` (matches base).
- **Free authored PHP = 39,110 bytes total** (< 50,000 limit). The render shim adds 545 bytes (src) +
  545 bytes (build). Budget headroom ~10.9 KB.

## Build & verification
- `npm run build` — **0 errors** (4 webpack perf warnings only — expected, same as other variants).
- All bundles emitted to `build/course-pricing/`: `block.json`, `index.js`, `index.css`, `index.asset.php`,
  `render.php`, `view.js`, `view.css`, `view.asset.php`, `index.js.LICENSE.txt`.
- Registration (premium active): `bptb/course-pricing => OK`; base `bptb/pricing-table => OK`;
  `saas/hosting/gym => OK` (all intact). `BPTB_HAS_PRO=true`, `bptbIsPremium()=true`.
- Render: `do_blocks("<!-- wp:bptb/course-pricing /-->")` → 36,346 bytes, wrapper class
  `wp-block-bptb-course-pricing` and `data-attributes` present. No PHP fatals (debug-log enabled; no
  `wp-content/debug.log` written, no fatal entries).
- New block present in the built dashboard bundle (`build/admin/dashboard.js` contains `course-pricing`).

## Tester watch-list
1. **Emerald-tinted (NOT dark) featured card** — confirm the middle "Pro" plan shows the mint→white wash,
   2px emerald border, warm emerald glow and ~14px upward lift, with a top-center "BEST VALUE" badge. It must
   stay light/friendly. On mobile (≤768px) the lift collapses (`transform: none`) so cards stack cleanly.
2. **CTA hierarchy** — featured CTA is emerald-filled (`#10B981 → #059669`, white text); standard CTAs are
   emerald-outline on white that fill emerald on hover. Verify hover states in both editor and frontend.
3. **Amber savings chip** — the "Save 30%" discount chip should render amber (`#FEF3C7` bg / `#B45309` text)
   beside the toggle when **Yearly** is active. The chip styling is forced in style.scss (`!important`) to
   override the base `cyclesStyle.discount.background` gradient; confirm no clash.
4. **Learning checklists** — included rows = emerald check in a soft mint chip; excluded rows (Starter:
   "Private student community", "Certificate of completion") = muted slate `#9AA8A0`. Verify the two unchecked
   Starter items read clearly as "not included," never harsh.
5. **Billing toggle** — Monthly is default; switching to Yearly updates all three plan prices to the discounted
   monthly-equivalents ($13 / $27 / $55) and shows the amber chip. Lifetime is disabled by default.
6. **Typography** — Manrope only (no Poppins dependency). Verify no Google-font network request fires and no
   `getTypoCSS` console error (all typo objects use numeric `fontWeight`, never numeric `fontVariant`).
7. **Frontend vs editor parity** — same component tree; confirm the toggle, prices, checklists and CTAs render
   identically and the CTA does not navigate in the editor (`cursor: default`).
8. **Pro/disable gating** — free users (no premium) should NOT see the block; disabling it on the dashboard
   Blocks page should remove it from the inserter while leaving the base block available.
9. **Responsive** — desktop 3 / tablet 2 / mobile 1 columns; verify legibility/tappability of the toggle,
   prices, learning rows and CTAs on mobile.
