# Build Report — `bptb/agency-pricing` (Agency Pricing)

Phase 2 (Builder) of the /bptb-pipeline run. The block is an **industry-themed re-skin of the base `bptb/pricing-table`** — content model, controls, styling engine and frontend renderer are inherited verbatim from the base block's shared `src/Components/`; only default attribute values, default copy and a thin SCSS layer differ. Design direction: "quiet luxury" premium-neutral B2B agency retainer table (warm off-white canvas, light editorial cards, a dark charcoal gold-trimmed featured plan, serif display headings, gold single-accent restraint, Monthly/Quarterly retainer framing).

## Structural decision
Cloned the `bptb/course-pricing` / `bptb/saas-pricing` variant structure exactly (the thinnest, freshest pattern):
- The variant ships only `index.js`, `block.json` (tuned defaults), `Components/Edit.js`, `utils/icons.js`, `render.php` (thin dynamic shim), `view.js` (React hydration), `editor.scss`, `style.scss`.
- Heavy lifting is reused from the base block via relative imports: `../../Components/Backend/Settings/Settings`, `../../Components/Common/Style`, `../../Components/Backend/Theme` (editor), and `../Components/Common/Style` + `../Components/Frontend/Theme` (frontend), plus `../../../bpl-tools/...`.
- `themeStyle.theme` default = `switchable` so the billing toggle is active on insert (matches the SaaS/course variants).
- No new attributes added — the entire re-skin is achieved by changing default values of the existing `cycles` / `pricingTables` / `options` / `cyclesStyle` / `styles` objects (per the research brief's "design-only additions: keep minimal" guidance). No new controls, no new functional attributes, no reassurance attribute (reused per-plan `description`).
- No webpack entry needed: `webpack.config.js` uses `defaultConfig.entry()` which auto-discovers `src/agency-pricing/block.json`.

## Files created
- `src/agency-pricing/block.json` — `name` `bptb/agency-pricing`, `category` `widgets`, description 106 chars, tuned agency defaults.
- `src/agency-pricing/index.js` — registers the block, wires `agencyPricingIcon`, `save: () => null`.
- `src/agency-pricing/Components/Edit.js` — mirrors course-pricing Edit (featured-card safety net, `updatePriceTable`, `RichTextEl`/`BControlPro`, `bptbpipecheck` premium read; id prefix `bptbAgencyPricing-`).
- `src/agency-pricing/utils/icons.js` — `agencyPricingIcon` (light cards + dark gold-trimmed middle card, gold diamond + check).
- `src/agency-pricing/render.php` — thin dynamic wrapper (545 bytes): wrapper div + `data-attributes` JSON + `data-pipecheck`.
- `src/agency-pricing/view.js` — frontend hydration (Common/Style + Frontend/Theme), `sanitizeHTML` RichTextEl.
- `src/agency-pricing/editor.scss` — imports style.scss + base editor.scss; editor-only featured lift padding + non-navigating CTA.
- `src/agency-pricing/style.scss` — structural/decorative layer the engine does not emit: warm off-white canvas gradient, centered pill billing toggle, gold-tint "Save 2 months" chip, standard card border/shadow, dark gold-trimmed featured card border/shadow/lift, gold check-chip rows, mobile lift collapse.

## Files changed
- `index.php` — added `'agency-pricing' => 'bptb/agency-pricing'` to the `$pro_blocks` map inside `if ( BPTB_HAS_PRO && bptbIsPremium() )`. Bumped plugin header `Version: 2.9.1 → 2.10.0` and the `BPTB_VERSION` non-localhost fallback `2.9.0 → 2.10.0`.
- `src/admin/utils/icons.js` — added monochrome `agencyPricingIcon` (uses `currentColor`).
- `src/admin/utils/blocks.js` — imported `agencyPricingIcon`; appended `{ name: "bptb/agency-pricing", title: "Agency Pricing", icon, status: "published", isPremium: true }`.
- `readme.txt` — Stable tag `2.9.1 → 2.10.0`; added an Agency Pricing feature bullet; added a `= 2.10.0 =` changelog entry.

## Options / attributes exposed
All controls of the base `bptb/pricing-table` Inspector are inherited 1:1 (cycles, plans repeater, per-plan name/nameIcon/prices-per-cycle/currency/period/description/link/linkLabel/linkIcon/isLinkNewTab/color/per-plan custom colors+hovColors, features check/uncheck repeater, featured toggle, columns/featuresColumn/columnGap/rowGap/textAlign/padding/shadow responsive, the full `styles` deep-styling engine — card bg/radius/shadow/border/padding, name/currency/amount/period/description typography+color+margin, features typography/icons/colors/spacing, `featured` overrides, `buttonStyle` + featured buttonStyle, `options` popular-badge styling, `cyclesStyle` active/inactive/discount). All are **unlocked for Pro** (block is registered Pro-only; `isPremium` resolves true).

### Agency-tuned defaults (the re-skin)
- **Cycles:** Monthly (default) + Quarterly (`hasDiscount: true`, "Save 2 months"); Lifetime disabled. Active toggle = gold `#C4A052` fill / ink `#1C1917` text; inactive = warm-graphite `#6B6256` on `#ECE8E0`; discount chip = gold-tint `rgba(196,160,82,0.16)`.
- **Plans:** Starter ($1,500 /mo, $1,250 quarterly), **Growth (featured, "RECOMMENDED")** ($3,500 / $2,900), Scale ($7,500 / $6,250). Deliverables-as-features (channels, content volume, ad management, strategy calls, account manager, creative production). CTAs "Book a Call" / "Book a Call" / "Talk to Us". Period "mo".
- **Standard cards:** `#FCFBF8` bg, `#E4E0D8` 1px border, 14px radius, soft shadow `rgba(28,25,23,0.14)`, 38px padding. Serif (Playfair Display) plan name `#1C1917` + amount; Manrope currency/period/description/features. Ink `#1C1917` CTA, off-white text, hover `#292524`.
- **Featured card (dark, gold-trimmed):** `#1C1917 → #292524` wash, gold `rgba(196,160,82,0.55)` 1px border, 16px radius, elevation `rgba(28,25,23,0.45)`, vertical lift (style.scss). Off-white title `#F5F1E8` / amount `#FBFAF7`, graphite `#C9C0B2` period, `#B7AE9F` desc, `#E7E1D6` features, gold checks in `rgba(196,160,82,0.22)` chips, **gold `#C4A052` CTA with ink text** (the single gold-fill moment), hover `#D9BE7E`.
- **Badge:** "RECOMMENDED" gold pill, ink uppercase text (`options.featuredText`/`bg`/`color`).
- **featuresColumn:** 1/1/1 (single-column deliverable list — editorial agency feel; consumed safely as `repeat(1,1fr)` with optional chaining in Common/Style.js).
- **Typography fontVariant:** every typo object that sets a Google font (Playfair Display serif **and** Manrope) sets `fontVariant` as a **string** ("400"/"500"/"600"/"700") to avoid the `getTypoCSS` `.includes()/.replace()` crash. Verified Playfair Display is a `serif` family in bpl-tools `Components/Typography/fontLists.js` with weights 400–900 (no new font dependency bundled/enqueued — the picker already provides it).

## Pro gating + disable gating
- Registered **only** inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` via the `$pro_blocks` map in `index.php`. The base `bptb/pricing-table` stays registered unconditionally.
- Respects `bptbDisabledBlocks`: the existing `foreach` skips registration when `'bptb/agency-pricing'` is in the disabled list.
- Editor: `isPremium = typeof bptbpipecheck !== 'undefined' ? Boolean(bptbpipecheck) : true` (defaults to true; all internal controls unlocked). `render.php` passes `data-pipecheck` from `bptbIsPremium()`.

## Verification
- **block.json description:** 106 chars (≤110). ✓
- **Build:** `npm run build` → `webpack compiled with 4 warnings` (perf/size warnings only, 0 errors). ✓
- **Bundles emitted** to `build/agency-pricing/`: block.json, index.js, index.css, index.asset.php, view.js, view.css, view.asset.php, render.php, index.js.LICENSE.txt. ✓
- **Registration (premium active — HAS_PRO=yes, isPremium=yes):** `bptb/agency-pricing => OK`. Base + all 4 prior variants still `OK` (pricing-table, saas, hosting, gym, course). ✓
- **Server render:** `do_blocks('<!-- wp:bptb/agency-pricing /-->')` → 36 KB output, wrapper `wp-block-bptb-agency-pricing` present, `data-attributes` present. ✓
- **PHP fatals:** debug.log enabled (`WP_DEBUG=1 WP_DEBUG_LOG=1`); after render the log contains only the manual test marker — no fatals/warnings/notices. ✓
- **Free-PHP budget:** `40571` bytes total authored PHP (`find … -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c`) — under the 50 KB limit (was ~39 KB; +545 byte render.php + 1 index.php line). ✓
- **General.js regression:** not touched; no unguarded `styles?.X[device]` reads introduced (variant adds no JS that reads layout responsive keys). ✓

## Tester watch-list
1. **Serif rendering / Google Fonts:** plan names + price amounts use Playfair Display (serif). Confirm the font actually loads on the frontend (the `@import` Google Fonts link from `getTypoCSS`) and in the editor; if a site blocks Google Fonts, the brief allows Manrope fallback — verify the layout still reads premium with the system/serif fallback. Watch for any `fontVariant` console errors (should be none — all set as strings).
2. **Dark featured card legibility:** verify off-white text + gold checks + gold CTA all read clearly on the `#1C1917 → #292524` card, and that the gold "RECOMMENDED" badge sits correctly above the lifted card (negative top margin / `popular-badge` absolute position — check the badge isn't clipped, especially with `align: full`).
3. **Featured lift on responsive:** the `translateY(-14px)` lift collapses at ≤768px (style.scss media query). Confirm cards stack cleanly on tablet (2-col) and mobile (1-col) and the lifted card doesn't overlap the toggle.
4. **Billing toggle + discount chip:** switch Monthly → Quarterly; confirm prices change ($3,500 → $2,900 etc.), the gold "SAVE 2 MONTHS" chip appears only on Quarterly, and the active segment is gold-filled.
5. **featuresColumn 1/1/1:** deliverable lists render single-column (intentional, differs from base 2/2/1). Confirm long deliverable labels wrap nicely and the checklist isn't cramped.
6. **Editor crash regression (switchable theme):** select the inserted block, switch device to tablet/mobile in the editor, and toggle General > Layout — confirm no "block has encountered an error" (the 2.9.1 General.js optional-chaining fix must hold; this variant ships `switchable` by default like the others).
7. **Distinctiveness:** confirm the look reads as premium-neutral quiet-luxury (gold + charcoal + warm off-white), clearly different from the indigo SaaS / cyan hosting / neon-orange gym / emerald course variants.
8. **Disable list:** toggle the block off on the dashboard Blocks page (`bptbDisabledBlocks`) and confirm it unregisters; toggle back on and confirm it re-registers.
9. **Default content fidelity:** with zero edits, confirm Starter/Growth/Scale, "/mo" period, "Book a Call"/"Talk to Us" CTAs, and the deliverable checkmarks/uncheck rows all match the brief.

## Notes / decisions
- Prices in the brief use "$1,500" style figures; stored as numeric `amount` (1500/1250/3500/...) so the base amount renderer formats them. The `$` currency + "mo" period render around the amount. If the Tester wants thousands separators in the displayed amount, that is a base-renderer concern (not changed by this re-skin).
- Lifetime cycle prices are placeholder ($14,000/$32,000/$70,000 once) but the Lifetime cycle is disabled by default, so they are not shown unless an editor enables it.
- `featuresColumn` intentionally set to 1/1/1 (editorial single-column deliverables) — a deliberate design choice vs. the base 2/2/1.
