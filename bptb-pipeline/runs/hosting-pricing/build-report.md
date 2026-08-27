# Build Report — Web Hosting Pricing (`bptb/hosting-pricing`)

Phase 2 (Builder) of the `/bptb-pipeline` run. The block is an **industry-themed re-skin** of the base `bptb/pricing-table`, mirroring the already-built `bptb/saas-pricing` file structure verbatim and differing only in **tuned default attribute values** (dark-slate/electric-cyan palette, Manrope type, glowing featured treatment) and **hosting-appropriate sample content** (3 tiers, discounted intro prices + "Renews at $X/mo" notes, specs-as-features). No new element type, no new functional attributes.

## Structural decision
- Cloned the `saas-pricing` re-skin pattern: a block-local `block.json` (tuned defaults), `index.js`, thin `render.php` shim, `view.js` hydration, `editor.scss`, `style.scss`, `Components/Edit.js`, `utils/icons.js`. All real logic is reused from the base block's shared `Components/` via relative imports (`../Components/...`, `../../Components/...`) — the `switchable` theme renderer (`Common/Theme/SwitchablePricingTable`), the styling engine (`Common/Style`), the editor settings panels (`Backend/Settings/Settings`), and the frontend/backend theme routers. Those shared files were **not modified** (they are also used by the base block and saas variant).
- **Renewal note**: implemented via the brief's *preferred* no-new-attribute approach — folded the "Renews at $X/mo." line into the front of each plan's existing `description` (e.g. `"Renews at $7.99/mo. Everything you need to launch your first website."`). The optional `renewalNote` attribute was **not** added, keeping the schema identical to the base block and the shared `SwitchablePricingTable` renderer untouched. Description renders as muted Slate-400 text directly under the price block, which satisfies the "muted note beneath the price" requirement.

## Files created
- `src/hosting-pricing/block.json` — full base attribute model (cycles, pricingTables, options, columns, cyclesStyle, styles, featured) with hosting-tuned defaults. `name: bptb/hosting-pricing`, `category: widgets` (matches base), `description` = 105 chars.
- `src/hosting-pricing/index.js` — registers the block, `save: () => null`, custom inserter icon.
- `src/hosting-pricing/render.php` — thin dynamic wrapper (546 bytes): emits `get_block_wrapper_attributes()`, `id`, `data-attributes` (wp_json_encode + esc_attr), `data-pipecheck` (bptbIsPremium guard). No server logic.
- `src/hosting-pricing/view.js` — frontend hydration; queries `.wp-block-bptb-hosting-pricing`, renders `Common/Style` + `Frontend/Theme`.
- `src/hosting-pricing/Components/Edit.js` — editor entry; reuses base Settings/Style/Theme; keeps exactly one featured card; premium treated as true (Pro-only block).
- `src/hosting-pricing/editor.scss` — imports the shared editor styles + the hosting skin; editor-only tweaks (featured lift breathing room, non-navigating CTA).
- `src/hosting-pricing/style.scss` — the dark/cyan structural skin (dark-slate canvas, slate-900 standard cards, glowing cyan featured card with lift, dark pill toggle, lime/green savings chip, dark-outline standard CTAs).
- `src/hosting-pricing/utils/icons.js` — `hostingPricingIcon` (dark server stack, cyan-highlighted middle tier).

## Files changed
- `index.php` — added `'hosting-pricing' => 'bptb/hosting-pricing'` to the `$pro_blocks` map inside `BPTBPlugin::onInit()` (under `if ( BPTB_HAS_PRO && bptbIsPremium() )`); bumped plugin header `Version: 2.6.0 → 2.7.0`.
- `src/admin/utils/icons.js` — added `hostingPricingIcon` (currentColor dashboard variant).
- `src/admin/utils/blocks.js` — added the dashboard entry (`name: 'bptb/hosting-pricing'`, title `Web Hosting Pricing`, `status: 'published'`, `isPremium: true`) + icon import.
- `readme.txt` — Stable tag `2.6.0 → 2.7.0`, new Pro feature bullet, new `= 2.7.0 =` changelog entry.

## Design defaults applied (the re-skin)
- **Palette**: canvas `#0B1120`; standard card `#111827` + `#1F2937` border; featured `#0F1B2D` with 2px `#22D3EE` border + cyan glow shadow (`rgba(34,211,238,0.35)`) + faint `#0B2A33→#0F1B2D` top wash; name `#F8FAFC`; amount `#FFFFFF`; period/description `#94A3B8`; spec text `#CBD5E1`; check icon cyan `#22D3EE`; uncheck `#475569`.
- **Toggle** (`cyclesStyle`): active = cyan `#22D3EE` fill on `#0B1120` text; inactive = `#94A3B8` on `#111827`; discount chip = lime `rgb(163,230,53)`, dark text, uppercase.
- **Featured "Most popular" badge** (`options.bg`): cyan→blue gradient `linear-gradient(90deg,#22D3EE,#2563EB)`, dark `#0B1120` text, uppercase, 0.05em tracking.
- **Featured CTA** (`styles.featured.buttonStyle.bgColor`): cyan→blue gradient string (the switchable theme reads `bgColor` directly and honors gradient strings); hover = `#06B6D4→#1D4ED8`; dark text. **Standard CTAs** (`styles.buttonStyle`): transparent fill, 1px `#334155` border, `#E2E8F0` text, hover fills `rgba(34,211,238,0.08)` with cyan text.
- **Type**: Manrope throughout; name 700, amount 800 (48px desktop, tight tracking), currency 700, period 500, features 500. `fontVariant` keys omitted everywhere (defaults to 400) so the `getTypoCSS` numeric-`fontVariant` crash cannot occur; `fontWeight` numbers are used for `font-weight` (matches saas).
- **Sample content**: Starter $2.99 (renews $7.99) / **Business $5.99 featured (renews $12.99)** / Cloud Pro $11.99 (renews $24.99); real hosting specs as check/uncheck rows; CTAs "Get started" / "Choose plan" / "Choose plan"; Monthly + Yearly cycles (Save 20%), Lifetime disabled.

## Pro & disable gating
- Registered **only** inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` via the `$pro_blocks` map, so free users never get it (base block stays registered unconditionally).
- Because it is in the map, it respects the dashboard `bptbDisabledBlocks` option (skipped if its name is in the disabled list).
- Inside the block, premium is treated as `true` (`bptbpipecheck` fallback) so all internal controls are unlocked — no upsell gates that never fire.
- `render.php` emits `data-pipecheck` from `bptbIsPremium()` (with `function_exists` guard) like the saas shim.

## Verification
- `block.json` `description` length: **105 chars** (≤ 110). `category`: `widgets` (matches base).
- Build: `npm run build` → **compiled with 4 warnings, 0 errors** (warnings are entrypoint-size only, identical to existing blocks).
- Bundles emitted to `build/hosting-pricing/`: `block.json, index.js, index.css, index.asset.php, index.js.LICENSE.txt, view.js, view.css, view.asset.php, render.php` — all present.
- Registration (premium active): `bptb/hosting-pricing => OK`; base `bptb/pricing-table => OK`; `bptb/saas-pricing => OK`; all four legacy Pro blocks `=> OK` (nothing disturbed).
- PHP fatals: rendered server-side via `render_block` with full default attrs → 36,764-byte HTML with wrapper + `data-attributes` + `data-pipecheck`; `wp-content/debug.log` produced **no** entries.
- **Free authored PHP total: 36,197 bytes** (< 50,000). New `render.php` shim = 546 bytes (src) + 546 bytes (build).
- Dashboard bundle (`build/admin/dashboard.js`) includes `Web Hosting Pricing` / `bptb/hosting-pricing`.

## Tester watch-list
1. **Insert-on-canvas look**: confirm dark-slate canvas, 3 cards, Business middle card lifted with cyan border + glow + top-center "MOST POPULAR" gradient badge; standard cards slate-900 with hairline border.
2. **Currency color (known engine limitation)**: in the `switchable` theme the `$` currency and the amount both use `styles.amountColor` (white) — `currencyColor`/`featured.currencyColor` keys exist in block.json but are NOT consumed by this theme, so the `$` is white (smaller via `currencyTypo`), not muted Slate-400. This is intentional/acceptable; flag only if design rejects it.
3. **Renewal note**: it is the leading sentence of each plan's `description` (muted Slate-400). Verify it reads as a "Renews at $X/mo." note under the price and that the Yearly cycle still shows the discounted monthly-equivalent amounts (2.39 / 4.79 / 9.59) with the Save 20% chip.
4. **Featured CTA gradient**: confirm the popular plan's button renders the cyan→blue gradient (driven by `styles.featured.buttonStyle.bgColor` gradient string) and standard CTAs render dark-outline; check hover states (gradient shift; cyan-tint fill on outline).
5. **Responsive**: desktop 3 / tablet 2 / mobile 1; the featured lift (`translateY(-12px)`) collapses at ≤768px (style.scss media query) so cards stack cleanly; toggle, prices and CTAs remain legible/tappable on the dark canvas.
6. **Editor parity**: all base Inspector panels (cycles editor, plan/feature editors, columns, typography, colors, featured, button styling) should be present and unlocked. Editing description/features should not desync the renewal note.
7. **Frontend hydration**: confirm `view.js` mounts (React root replaces the empty wrapper) and the inline scoped `<style>` from `Common/Style` is injected — the gradient/glow defaults are emitted at runtime, not baked into `view.css`.
8. **No regression**: base `bptb/pricing-table` and `bptb/saas-pricing` editor/frontend unchanged (shared components untouched).
