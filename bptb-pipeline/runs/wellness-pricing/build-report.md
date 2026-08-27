# Build Report — `bptb/wellness-pricing` (Yoga & Wellness Pricing)

**Phase 2 (Builder) — CONTINUATION run.** A prior builder died mid-build on a transient network error. This run verified the existing partial work for correctness, created the missing `block.json`, wired up Pro registration + dashboard entry, bumped the version, built, and verified. No structural rewrites were needed — the partial files were correct and left intact.

## Structural decision
`bptb/wellness-pricing` is an **industry-themed re-skin of the base `bptb/pricing-table`**, not a new element type. It reuses the base content model and the shared styling/rendering engine verbatim:

- `src/wellness-pricing/Components/Edit.js` imports the shared `Components/Backend/Settings/Settings`, `Components/Common/Style`, and `Components/Backend/Theme` (same as every sibling variant) — all base Inspector panels, the deep-styling engine, and the editor renderer are inherited unchanged.
- `src/wellness-pricing/view.js` imports the shared `Components/Common/Style` + `Components/Frontend/Theme`, routing the `"switchable"` theme to the billing-toggle layout.
- Differentiation lives entirely in **default attribute values** in `block.json` plus the re-skin SCSS — calm earthy-zen palette, serif (Playfair Display) name/price typography, sage featured card, terracotta accent, roomier padding, and the Ground/Flow/Sanctuary sample content.

This mirrors `salon-pricing`/`agency-pricing` exactly; no divergent architecture, no new build tooling, no new font dependency (Playfair Display + Manrope both already in the bpl-tools font picker — verified present in `bpl-tools/Components/Typography/fontLists.js`).

## Files created / changed
**Created this run:**
- `src/wellness-pricing/block.json` — the full attribute model cloned from `src/salon-pricing/block.json` and re-tuned to the wellness brief. (This was the critical missing file.)
- `bptb-pipeline/runs/wellness-pricing/build-report.md` — this report.

**Created by the prior (partial) run, verified correct — left unchanged:**
- `src/wellness-pricing/index.js` (registers `bptb/wellness-pricing`, `save: () => null`, inserter icon)
- `src/wellness-pricing/render.php` (thin dynamic shim — wrapper div + JSON `data-attributes` + `data-pipecheck`)
- `src/wellness-pricing/view.js` (frontend hydration via shared Style + Frontend/Theme)
- `src/wellness-pricing/Components/Edit.js` (premium treated as true inside the Pro-only block; unlocked controls)
- `src/wellness-pricing/utils/icons.js` (inserter icon — sage leaf + terracotta-trimmed featured card)
- `src/wellness-pricing/editor.scss`, `src/wellness-pricing/style.scss` (re-skin layer: sand/oat canvas, oat cards, lifted sage featured card, sage-tint discount chip, sage check chips)

**Edited this run:**
- `index.php` — added `'wellness-pricing' => 'bptb/wellness-pricing'` to the `$pro_blocks` map; bumped header `Version:` 2.11.0 → 2.12.0 and the `BPTB_VERSION` fallback 2.11.0 → 2.12.0.
- `src/admin/utils/icons.js` — added `wellnessPricingIcon` (dashboard, `currentColor`).
- `src/admin/utils/blocks.js` — imported `wellnessPricingIcon`; added the dashboard entry (`name: "bptb/wellness-pricing"`, title "Yoga & Wellness Pricing", `status: "published"`, `isPremium: true`).
- `readme.txt` — `Stable tag` → 2.12.0; new feature bullet; new `= 2.12.0 =` changelog section.

## block.json highlights
- `name`: `bptb/wellness-pricing`; `category`: `widgets` (matches base); `apiVersion`: 3.
- **`description` = 106 characters** (= 106 bytes, ASCII): `Calm, earthy yoga & wellness membership pricing table with monthly/annual toggle and a sage featured plan.` — under the 110 hard limit.
- `themeStyle.theme = "switchable"` (toggle visible on insert, matching SaaS/agency/salon).
- All typography `fontVariant` values are **strings** (`"600"`, `"700"`, etc.) — verified 0 numeric `fontVariant` occurrences. Display fonts use `Playfair Display` (serif); body/UI use `Manrope`.
- Legacy `"width "` (trailing-space) key preserved in `styles` as siblings have it.

## Options / attributes exposed
Full base attribute model, re-skinned via defaults (all base Inspector controls remain available and unlocked):
- `align`, `themeStyle`
- `cycles[]` — Monthly (default) + Annual (`hasDiscount: true`, `discountText "Save 2 Months"`); Lifetime disabled.
- `pricingTables[]` — 3 plans (Ground / Flow=featured / Sanctuary), each with `name`, `nameIcon` (line glyph), `prices` per cycle (monthly/annual/lifetime), `priceCurrency`, `period`, `description`, `link`/`linkLabel`/`linkIcon`/`isLinkNewTab`, per-plan `color`, `features[]` (`isEnable` check/uncheck rows), and (featured) `isCustomStyle`/`colors`/`hovColors`.
- `featuresColumn`, `columns` (3/2/1), `columnGap` (30px), `rowGap` (30px), `textAlign`, `padding`, `shadow`.
- `options` — `featuredText "MOST PRACTICED"`, terracotta `bg #C77B53`, `popularTypo`/`popularRadius`/`popularPadding`/`popularMargin`.
- `cyclesStyle` — normal/active(terracotta)/inactive(sage-gray)/discount(sage-tint chip) deep styling.
- `styles` — the entire deep-styling object: card bg `#FCFAF4`, oat border `#E4DCCB`, soft shadow, 18px radius, roomy `cardPadding` (40px); name/currency/amount/period/description typo+color+margin; `features` (sage check `#7A8A5F`, uncheck `#B7B49E`, sage-tint icon chip, typo, spacing); `buttonStyle` (sage `#7A8A5F` fill); and the `featured` override block (sage `#E3E7D6`/`#E7EBDB→#D8DFC6` wash, sage hairline border, softer elevation, bark title/amount, sage checks, **terracotta `#C77B53` CTA**).
- Block style variations: `basic` (default) / `standard` / `ultimate`.

## Pro gating + disable gating
- **Registered Pro-only**: `index.php` → `BPTBPlugin::onInit()`, inside `if ( BPTB_HAS_PRO && bptbIsPremium() )`, via the `$pro_blocks` map entry `'wellness-pricing' => 'bptb/wellness-pricing'`.
- **Respects the disable list**: the `foreach` loop skips any block present in `get_option('bptbDisabledBlocks', [])`, so toggling it off on the dashboard Blocks page unregisters it.
- **Internal controls unlocked**: `Edit.js` sets `isPremium = typeof bptbpipecheck !== 'undefined' ? Boolean(bptbpipecheck) : true` (premium effectively true inside the Pro-only block); `render.php` passes `data-pipecheck` from `bptbIsPremium()`.
- Base `bptb/pricing-table` remains registered unconditionally — confirmed still `OK`.

## Build result
- `npm run build` → **webpack 5.99.9 compiled with 4 warnings, 0 errors** (warnings are the standard webpack bundle-size perf hints, present for all variants).
- All bundles emitted to `build/wellness-pricing/`: `block.json` (37,968 B), `index.js`, `index.css`, `view.js` (91,450 B), `view.css` (54,784 B), `render.php` (547 B), plus `index.asset.php` / `view.asset.php`. Verified complete.
- Built `block.json` `name` = `bptb/wellness-pricing`, `description` length = 106.

## Registration check (premium active)
Run via `studio wp --path=~/Studio/business-card eval ...` (Studio did not auto-detect the path from the plugin dir; `--path` is required):
- `BPTB_HAS_PRO=true; premium=yes`
- `is_registered("bptb/wellness-pricing")` → **OK**
- `is_registered("bptb/pricing-table")` (base) → **OK**
- `is_registered("bptb/salon-pricing")` (sibling) → **OK**
- `do_blocks('<!-- wp:bptb/wellness-pricing /-->')` → **RENDER_OK** (len 36,502, contains `wp-block-bptb-wellness-pricing`).

## PHP fatals
- Debug logging enabled; block rendered. **No PHP Fatal/Parse errors. No wellness-specific warnings.**
- The only debug.log lines are pre-existing **benign** `Block type "..." is already registered` *Notices* — these fire for the base block and every variant when `init` runs twice during the eval bootstrap; they are not fatals and not specific to wellness-pricing.

## Free-PHP budget (MEASURED)
```
find .../b-pricing-table -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c
=> 43498 total bytes
```
**43,498 B < 50,000 B** — under budget. The variant added only one `$pro_blocks` line and a 547-byte `render.php` shim; all rendering logic stays in JS.

## Tester watch-list
1. **On-insert look (editor + frontend):** warm sand/oat canvas (`#F4EFE6`→`#F8F4EC` gradient), oat cards (`#FCFAF4`) with `#E4DCCB` hairline + soft shadow, and a **lifted deeper-sage `#E3E7D6` terracotta-trimmed "Flow" card** with a terracotta `#C77B53` "MOST PRACTICED" badge. Confirm the featured-card lift (`translateY(-14px)`) and that it collapses to flat on ≤768px (mobile media query).
2. **Toggle behavior:** Monthly default; switching to Annual shows the lower per-month prices ($66 / $108 / $149) and the quiet sage-tint "SAVE 2 MONTHS" chip beside the toggle. Active segment = terracotta fill; inactive = sage-gray.
3. **CTAs:** standard cards = sage `#7A8A5F` fill → hover `#65754B`; featured card = terracotta `#C77B53` fill → hover `#A8623D`; warm-cream text on both. Trailing arrow icon present.
4. **Checks:** included = sage check in soft sage chip; excluded = muted sage-gray icon. Verify the two uncheck rows on Ground (Unlimited in-studio / Guest passes) and one on Flow (Family sharing).
5. **Typography:** plan names + price amounts render in Playfair Display serif (no editor crash from `fontVariant`); body/features/CTA in Manrope. If Playfair fails to load on the test env, confirm it degrades gracefully (it's a real picker font, not a new dependency).
6. **Sample content:** Ground/Flow/Sanctuary names, $79/$129/$179 monthly, descriptions, and the exact feature/perk strings + "Start Practicing" / "Join the Studio" / "Become a Member" CTAs.
7. **Disable gating:** toggling "Yoga & Wellness Pricing" off on the dashboard Blocks page should unregister `bptb/wellness-pricing` (and only it).
8. **Distinctness:** confirm it reads clearly as calm green/earth/sand — not the salon blush/rose-gold and not the course brighter emerald.
9. **Dashboard:** the block appears on the Blocks tab with its sage-leaf icon, locked for free users.

## Version
- `2.11.0` → `2.12.0` consistently in `index.php` (header `Version:` + `BPTB_VERSION` fallback) and `readme.txt` (Stable tag + changelog).
