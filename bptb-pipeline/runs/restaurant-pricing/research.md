# Research: Restaurant Pricing (Restaurant & Catering Pricing Table)

## Selected variant
- **Block name:** Restaurant & Catering Pricing
- **Slug:** `bptb/restaurant-pricing`
- **Target industry:** Restaurants, caterers, event-food / private-dining services (wedding & corporate catering, in-home chefs, banquet & buffet packages)
- **One-line design hook:** A moody, appetizing "fine-dining dark-mode" pricing table — a deep espresso/charcoal canvas with glowing champagne-gold accents and a warm-cream featured "Chef's Choice" card — that frames tiered per-person/per-event catering packages.

## Why this industry now
Restaurant & Catering is the next unbuilt entry on the roadmap (slot #8, P2) and validates strongly on fresh research:

1. **Tiered packages are the industry-standard pricing model.** Caterers canonically present "Good / Better / Best" (or Bronze / Silver / Gold) per-person packages, where the middle/recommended tier is the value anchor — a structure that maps one-to-one onto the base table's 3-column featured-middle layout. The "Better" tier is typically 1.5–2x the "Good" tier and the "Best" tier 2–3x, with buffet/family-style around ~$25/head scaling to formal plated meals around $95–$145/head. (Tripleseat / PricingLink / Thumbtack 2025 pricing guides.)
2. **The visual language is well-defined and distinct.** Premium food brands in 2025/2026 lean into **dark mode: deep charcoal backgrounds with glowing golden accents**, paired with elegant serifs (Playfair Display-style) for the "old-meets-new" craftsmanship feel, plus warm cream surfaces (e.g. `#F8F6F0`) and gold signature accents. This gives a recognizable, appetizing look a caterer would use as-is. (RestaurantBrandingByNice 2026 trends; nihstudio restaurant web-design trends.)
3. **Clear contrast with the existing library.** None of the seven built variants is a dark, warm, food-led design. The closest is `agency-pricing` (charcoal + gold), but agency is a **light** canvas with a **dark** featured card and a quiet B2B mood; restaurant **inverts** that (dark canvas + warm-cream featured card) and reads as warm/appetizing rather than corporate-quiet. Result: a genuinely new look in the set.

Sources:
- Tripleseat — Catering Pricing Guide (tiered Good/Better/Best, per-person structure): https://tripleseat.com/blog/the-art-of-catering-pricing-how-to-balance-costs-value-and-profit/
- PricingLink — Tiered Catering Packages: Pricing & Structure: https://pricinglink.com/knowledge-base/private-event-catering/tiered-catering-packages-pricing/
- RestaurantBrandingByNice — 2026 Restaurant Design Trends (deep charcoal + glowing gold dark mode; serif "old-meets-new"): https://restaurantbrandingbynice.com/2026-restaurant-design-trends/
- nihstudio — Restaurant Web Design Trends 2025 (refined typography, restricted warm palettes): https://nihstudio.com/restaurant-web-design-trends/

## Design direction
The heart of the brief. The Builder is implementing **this** design.

**Overall mood / adjectives:** Moody, warm, appetizing, candle-lit, indulgent, fine-dining, "old-meets-new" craftsmanship. Think a dimly-lit upscale restaurant menu under warm light — dark surfaces, glowing gold, one warm-cream "hero" plate.

**Color palette (use these hex values):**
- Section canvas — deep espresso gradient: `#1A1614` (top) → `#211B18` (bottom). Warm near-black, NOT a cool slate/navy (that would echo hosting/insurance).
- Standard card surface — dark plum-charcoal: `#262019` with a faint warm hairline border `rgba(214, 178, 110, 0.18)`.
- Featured ("Chef's Choice") card surface — warm cream: `#F7F2E9` (the one bright plate in the room) with a 2px champagne-gold border `#D6B26E` and soft warm elevation.
- Primary accent — champagne / antique gold: `#D6B26E` (lines, icons, price emphasis, featured border). Brighter glow tint for hover/badges: `#E6C988`.
- Deep accent — mulled-wine burgundy: `#6E2B2B` (used sparingly: featured-badge ribbon, optional CTA on cream card).
- Text on dark canvas — warm off-white `#F1E9DC` (headings) / muted parchment `#C7BCA9` (body & feature labels) / dim parchment `#8E826E` (disabled/struck features).
- Text on cream featured card — espresso `#26201A` (headings/price) / warm taupe `#5E5246` (body).
- Check icon (gold), uncheck/disabled (dim parchment `#8E826E` with reduced opacity).

**Typography:**
- Headings / plan names: **Playfair Display** (serif display), weight 600–700. Elegant, high-contrast — the signature fine-dining cue. Plan name in small caps or normal case with generous letter-spacing.
- Price (the big number): Playfair Display, weight 700, large (≈ 52–60px desktop). Currency `$` and period `/ guest` set smaller and gold (`#D6B26E`) beside it.
- Body, feature labels, billing toggle, CTA: **Inter** (or Manrope) clean sans, weight 400 body / 500–600 for CTA. Provides the "new" half of old-meets-new and keeps long feature lists legible on the dark canvas.
- Eyebrow / featured badge label: Inter, uppercase, weight 600, ~12px, wide letter-spacing (≈ 1.5px).

**Layout structure (vs. the base table):** Use the base `switchable` theme — 3 plan columns in a row with the billing toggle centered above (same structure as agency/wellness/salon). Plan columns are equal-height (`align-items: stretch`). Generous internal card padding (~36–40px). The featured card lifts vertically (`translateY(-14px)`) and is the single bright surface. Billing toggle is a centered quiet gold-outlined pill switch on the dark canvas (`Per Event` ↔ `Per Guest`, or `Standard` ↔ `Premium Menu`), with a small gold-tint discount chip.

**Card & featured-plan treatment:**
- Standard cards: dark plum-charcoal `#262019`, faint gold hairline border, subtle inner warmth, no heavy shadow (dark-on-dark needs only a faint lift). Rounded corners ~14px.
- Featured "Chef's Choice" card: warm-cream `#F7F2E9` surface, 2px champagne-gold border `#D6B26E`, soft warm drop shadow (`0 28px 56px -20px rgba(0,0,0,0.5)`), vertical lift. This is the visual focal point — the "plated dish under the light."
- Featured badge: a small burgundy `#6E2B2B` (or gold `#D6B26E`) pill ribbon centered above the cream card, uppercase Inter "CHEF'S CHOICE" or "MOST POPULAR" with a tiny star/leaf glyph. On mobile the lift collapses so cards stack cleanly.

**Iconography & checklist style:** Thin, refined line icons (1.5–1.6 stroke), warm and food-adjacent — plan-name icons such as a serving-cloche/dome, a fork-&-knife crossed, and a wine glass / chef's-hat for the three tiers. Feature checklist: gold check glyphs in a soft circular gold-tint chip (`rgba(214,178,110,0.16)`) on dark cards; on the cream featured card, gold checks on a faint gold chip against cream. Disabled/excluded features: dim parchment line and a muted dash/x. Each row left-aligned, gold check + parchment label.

**Button style:** Pill or slightly-rounded (~10px) CTA, full-width inside the card. On dark standard cards: gold-outline button (transparent fill, `#D6B26E` border + gold text) that fills gold on hover. On the cream featured card: solid champagne-gold fill `#D6B26E` with espresso text `#26201A` (or burgundy `#6E2B2B` fill with cream text for extra warmth) — the highest-contrast, most clickable element on the page. CTA text uses an arrow line-icon (inherited base `linkIcon`).

## Default sample content
Industry-appropriate so the block looks finished and on-brand on insert. Three tiers, **middle tier featured**. Billing toggle frames menu level (`Per Guest` is the default cycle label; the second cycle reads as a premium/plated upgrade). Currency `$`, period label `Guest` (renders as `/ guest`).

**Cycles (billing toggle):**
- `Buffet` (cycle key `monthly`, default, no discount) — label "Buffet"
- `Plated` (cycle key `annual`, hasDiscount true, discountText "Chef Plated") — label "Plated"
- lifetime cycle disabled (as in base)

(Keep the underlying cycle keys `monthly`/`annual`/`lifetime` from the base content model; only the visible `label`/`discountText` change. The toggle reads "Buffet ↔ Plated" service style.)

**Plan 1 — "The Social" (Bronze / not featured)**
- Icon: serving cloche/dome (line)
- Price: Buffet `$32`, Plated `$46` — period `Guest`, currency `$`
- Description: "Relaxed buffet-style catering for casual gatherings."
- Features (✓ unless noted): Two seasonal mains; Three signature sides; Fresh bread & butter; Buffet setup & service ware; ✗ Dedicated on-site server; ✗ Plated table service
- CTA: "Request a Quote"

**Plan 2 — "The Signature" (Silver / FEATURED — "Chef's Choice")**
- Icon: crossed fork & knife (line)
- Price: Buffet `$58`, Plated `$74` — period `Guest`, currency `$`
- Description: "Our most-booked menu — elevated dishes with full table service."
- Features (✓): Three premium mains; Five chef sides & salads; Artisan bread service; Dedicated on-site servers; Plated table service; Seasonal dessert course; ✗ Sommelier wine pairing
- CTA: "Reserve This Menu"
- `isFeatured: true`

**Plan 3 — "The Grand" (Gold / not featured)**
- Icon: wine glass or chef's hat (line)
- Price: Buffet `$89`, Plated `$118` — period `Guest`, currency `$`
- Description: "A full fine-dining experience for weddings & milestone events."
- Features (✓): Five-course tasting menu; Premium proteins & raw bar; Full chef & server team; Plated multi-course service; Sommelier wine pairing; Custom menu consultation; Event styling & linens
- CTA: "Book a Tasting"

**Featured plan:** Plan 2 ("The Signature"). Badge text: "CHEF'S CHOICE".
**Default discount chip text:** "Chef Plated" on the Plated toggle (replaces the base "20%").

## Inherited from base pricing table
The content model and controls **mirror `bptb/pricing-table` verbatim** — this is purely a design re-skin. Reused without change:
- **Attribute schema** — `align`, `themeStyle` (set default `theme: "switchable"`), `cycles[]` (billing toggle with discount badges), `pricingTables[]` (plan columns: `name`, `nameIcon`, `price`/`prices` per cycle, `priceCurrency`, `period`, `isFeatured`, `description`, `link`/`linkLabel`/`linkIcon`/`isLinkNewTab`, `color`, `features[]` with `isEnable`/`label`), and the full `styles` + `cyclesStyle` deep-styling objects.
- **Billing-cycle toggle** behavior + discount badge.
- **Plan columns / featured plan** mechanics (featured flag, badge, elevation hook).
- **Feature checklist** (check / uncheck rows).
- **CTA button**, **responsive columns** (`styles.columns` desktop/tablet/mobile + gaps).
- **The entire deep-styling engine** (`Components/Common/Style.js` emits per-attribute CSS) and the **Basic / Standard / Ultimate** block style variations.
- **Pro gating** — `bptbpipecheck` / `bptbIsPremium()`; all internal controls unlocked for Pro.
- **Render approach** — thin dynamic `render.php` shim (~545 bytes, matching the other variants) that outputs the wrapper `div` with `data-attributes` + `data-pipecheck`; React `view.js` hydrates it.

The variant just changes the **default attribute values** (palette/typography/content above) plus a small `style.scss` that layers the decorative dark-mode + cream-featured treatment the engine does not emit (same approach as `agency-pricing/style.scss`).

## Design-only additions
Keep minimal — almost everything already exists on the base table. Needed only:
- **Default-value changes** in this variant's `block.json` to encode the palette (`styles.backgroundColor` espresso gradient handled in `style.scss`; `styles.border`, `nameColor`, `nameIconColor` gold; price/feature colors per tier; featured card cream via the popular-card rule), the Playfair Display heading typo (`nameTypo.fontFamily` / `currencyTypo.fontFamily` = "Playfair Display", category "serif") and Inter body, and the sample plans/cycles/CTA copy above.
- **`style.scss`** (decorative shim, ~4.7 KB like agency): espresso section gradient, gold-outline pill billing toggle, dark plum-charcoal standard cards with gold hairline, warm-cream featured card with gold border + burgundy badge ribbon + vertical lift, gold-chip check rows, gold-outline → gold-fill CTA, and the mobile media query that collapses the featured lift.
- **No new attributes** and **no new controls** are required; the look is achieved entirely through default values on the inherited `styles`/`cyclesStyle` objects plus the decorative `style.scss`. (Optional, only if trivial: a `themeStyle.preset` no-op is unnecessary — do not add.)

## Editor controls
- **All controls mirror the base `bptb/pricing-table`** (theme, cycles/billing toggle, plan columns, per-plan name/icon/price/period/description/CTA, feature checklist, responsive columns, full styling engine, style variations). No bespoke inspector panels.
- The variant ships **opinionated defaults** (dark espresso canvas, gold accent, cream featured card, Playfair headings, catering sample content) so it looks finished on insert; the editor simply re-uses the base panels to tweak.
- All internal controls are **unlocked for Pro** (the block only registers under the Pro guard).

## Acceptance criteria
1. **Registration & gating:** Registered only inside the `if ( BPTB_HAS_PRO && bptbIsPremium() )` block in `index.php` via the `$pro_blocks` map as `'restaurant-pricing' => 'bptb/restaurant-pricing'`; respects `bptbDisabledBlocks`. Free users never see it.
2. **block.json conventions:** `"name": "bptb/restaurant-pricing"`, `"category": "widgets"` (matches base), `"title": "Restaurant & Catering Pricing"`, and a `"description"` **≤ 110 characters** (e.g. "Moody fine-dining catering pricing table with per-guest tiers, billing toggle, and a gold featured menu." = 101 chars).
3. **Thin dynamic render:** `render.php` is a ~545-byte shim mirroring the other variants (wrapper div + `data-attributes` + `data-pipecheck`); all rendering logic lives in `view.js`. No heavy PHP.
4. **Free PHP budget:** Authored free-package PHP stays **under 50 KB** (currently ~43.5 KB incl. build; the new render shim adds < 1 KB). No PHP added beyond the shim and the one-line `$pro_blocks` entry.
5. **Design fidelity (matches Design direction):**
   - Section renders on the deep espresso canvas (`#1A1614`→`#211B18`), NOT a light or cool-slate background.
   - Standard cards are dark plum-charcoal `#262019` with a faint gold hairline; the featured "Chef's Choice" card is warm-cream `#F7F2E9` with a champagne-gold `#D6B26E` 2px border and a vertical lift — clearly the single bright focal surface.
   - Champagne-gold `#D6B26E` is the dominant accent (price emphasis, line icons, gold-chip checks, billing toggle outline, CTA).
   - Headings/prices render in Playfair Display serif; body/features/CTA in Inter/Manrope sans.
   - Featured badge reads "CHEF'S CHOICE"; billing toggle reads "Buffet ↔ Plated"; CTAs read "Request a Quote / Reserve This Menu / Book a Tasting".
   - Feature checklist uses gold checks in soft gold-tint chips; excluded rows are dim parchment.
   - On mobile, columns stack 1-up and the featured lift collapses.
6. **Looks polished on insert:** With the default catering sample content (3 tiers, middle featured, per-guest pricing, Buffet/Plated toggle) the block looks like a finished upscale-catering pricing section with no editing required.
7. **Inheritance intact:** Billing toggle, plan columns, feature checklist, CTA, responsive columns, styling engine, and Basic/Standard/Ultimate style variations all function exactly as the base block.
8. **Visual distinctiveness:** Side-by-side with the seven built variants it is unmistakably its own look (warm dark-mode + cream featured card), not a recolor of `agency-pricing`.
