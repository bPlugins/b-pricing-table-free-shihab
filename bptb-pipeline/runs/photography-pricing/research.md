# Research: Photography Packages (Photography Pricing Table)

## Selected variant
- **Block name:** Photography Packages
- **Slug:** `bptb/photography-pricing`
- **Target industry:** Photographers, videographers & studios (wedding/elopement, portrait, family, brand/commercial, boudoir, event)
- **One-line design hook:** An editorial "art-gallery minimalist" pricing table — a warm ivory/parchment canvas, oversized near-black serif display type, generous whitespace, and a single muted clay/terracotta accent (no gold, no neon) — that frames tiered photography "collections" the way a luxury photographer's investment page does.

## Why this industry now
Photography is the next unbuilt entry on the roadmap (slot #9, P2) and validates strongly on fresh research:

1. **Tiered "collections / investment" pricing is the industry-standard model.** Photographers (especially weddings) canonically publish three tiers framed as budget / professional / luxury, with the recommended **middle "collection"** as the value anchor. 2026 guides describe most couples investing $2,500–$4,500 (mid-range) up to $6,500+ for luxury, with packages bundling coverage hours, an engagement/second session, an online gallery, a print release, and an album — i.e. *deliverables as a feature checklist*. This maps one-to-one onto the base table's 3-column featured-middle layout and feature-list. (TWA / Delgado Studios / Laura Alpizar 2026 pricing guides.)
2. **The visual language is well-defined, recognizable, and distinct.** 2026 photography-web and luxury-branding trends converge on **editorial minimalism**: a single oversized serif "typographic moment," generous whitespace, full-bleed/large imagery with restrained type on top, and pared-back palettes (matte black, warm cream/ivory, dove gray, warm taupe) with earthy accents (terracotta, clay) replacing cool grey/blush and gold. This is the "luxury art gallery, not stationery shelf" look — exactly what a photographer would use as-is. (Pixieset web-design trends; Showit 2026 trends; VistaPrint/WeddingForward 2026 palettes.)
3. **Clear contrast with the existing library.** None of the eight built variants is a crisp, light, image-led *editorial* design. The closest neighbors use a metallic or saturated accent: `agency-pricing` is off-white + **gold** with dark featured card; `salon-pricing` is blush + **rose-gold**; `restaurant-pricing` is dark espresso + **gold**; `wellness-pricing` is sage + terracotta but on a sandy/oat wellness canvas with soft sage cards. Photography deliberately uses **no metallic and no fill-colored featured card** — its accent is a single muted clay/terracotta line, and its featured plan is highlighted by *ink border + paper elevation + a thin clay rule*, reading as a magazine/gallery spread rather than a colored card. Result: a genuinely new look in the set — the first matte-ink light-editorial variant.

Sources:
- TWA Wedding Photography — Wedding Photography Packages (2026 Guide; tiered collections, what's included): https://twaphoto.com/wedding-photography-packages-whats-included-how-to-compare-how-to-choose-2026-guide/
- Delgado Studios — NJ Wedding Photography Price List: A 2026 Guide to Investment and Value (tiered investment framing, deliverables): https://delgadostudios.com/blog/nj-wedding-photography-price-list-a-2026-guide-to-investment-and-value
- Pixieset — Website Design Trends for Photographers (editorial layout, oversized type, restrained palette): https://blog.pixieset.com/blog/website-design-trends/
- Showit — 2026 Web Design Trends (editorial minimalism, full-bleed imagery + oversized typography): https://showit.com/business-growth/2026-web-design-trends-you-need-to-know/
- VistaPrint / WeddingForward — 2026 wedding palettes (warm cream + earth-tone terracotta/clay replacing cool grey/blush; matte black + ivory luxury neutrals): https://www.vistaprint.com/hub/wedding-color-palette-ideas

## Design direction
The heart of the brief. The Builder is implementing **this** design.

**Overall mood / adjectives:** Editorial, gallery-like, refined, quiet, timeless, high-whitespace, magazine spread, "luxury art gallery." Light and airy — the opposite of the dark/neon/metallic variants. The page should feel like a high-end photographer's printed price guide: lots of negative space, one commanding serif, a single warm earthy accent used sparingly.

**Color palette (use these hex values):**
- Section canvas — warm parchment/ivory: `#F4F0E8` (a faint warm linen, NOT pure white and NOT a cool grey — distinguishes it from SaaS/course light backgrounds). Optional 1px hairline page rule in `#E3DCCF`.
- Standard card surface — soft warm white "gallery mat": `#FBF9F4` with a hairline border `#E3DCCF` (warm taupe-grey). Minimal/no shadow — the look is matte and flat, lifted only by whitespace.
- Featured ("Collection") card surface — clean warm white `#FFFFFF` (slightly brighter than the standard mat) with a **1.5px near-black ink border `#1C1A17`** and a **3px clay top-rule** `#B5694B`. Subtle, soft, low elevation only (`0 24px 50px -28px rgba(28,26,23,0.18)`).
- Primary accent — muted clay / terracotta: `#B5694B` (eyebrow text, the featured top-rule, the price currency mark, check-icons, the featured CTA fill, hover underline). Softer tint for chips: `rgba(181,105,75,0.12)`.
- Ink (text + borders) — near-black warm ink `#1C1A17` (headings & price) / warm graphite `#5A554C` (body & feature labels) / muted stone `#9B9486` (disabled/struck features & period labels).
- Eyebrow / badge label — clay `#B5694B` (standard cards) / ink `#1C1A17` (featured badge), uppercase, wide tracking.
- Check icon — clay `#B5694B`; uncheck/disabled — muted stone `#9B9486` at reduced opacity with a thin dash/minus.

**Typography:**
- Eyebrow (above plan name) / billing toggle / badge: clean uppercase sans — **Inter** (or Manrope), weight 600, ~11–12px, letter-spacing ~0.16em. This is the quiet "label" layer.
- Plan names: **Cormorant Garamond** (or **Playfair Display** if Cormorant is unavailable in the picker) serif display, weight 500–600, large (~30–34px desktop). Elegant high-contrast serif is the signature editorial cue.
- Price (the big number): same serif (Cormorant Garamond / Playfair Display), weight 500–600, very large (~56–64px desktop) in ink `#1C1A17`. Currency `$` set smaller and in clay `#B5694B`; period (`/ collection` or `/ session`) small, muted-stone sans beside it.
- Body, descriptions, feature labels, CTA: **Inter** clean sans — body weight 400 (`#5A554C`), CTA weight 600. Keeps the long deliverables list legible and supplies the modern half of the serif/sans editorial pairing.

**Layout structure (vs. the base table):** Use the base `switchable` theme — 3 plan columns in a row with the billing toggle centered above (same structure as agency/wellness/salon/restaurant). Plan columns are equal-height (`align-items: stretch`). Embrace whitespace: large card padding (~40–44px), wide column gap (~28–32px), and a left-aligned text layout (`textAlign: "left"`) inside cards for the magazine/price-guide feel — not centered. The billing toggle is a centered, quiet ink-outlined pill (`Session` ↔ `Wedding`, or `Digital` ↔ `Album`) with an understated clay-tint discount chip — minimal, not the prominent SaaS-style toggle.

**Card & featured-plan treatment:**
- Standard cards: warm-white mat `#FBF9F4`, hairline taupe border `#E3DCCF`, near-flat (no/low shadow), rounded corners ~10px. Quiet and recessive.
- Featured "Collection" card: brighter white `#FFFFFF`, **1.5px near-black ink border** `#1C1A17`, a **3px clay top-rule** spanning the card top, low warm shadow, and a small vertical lift (`translateY(-12px)` desktop, collapses on mobile). The highlight is *structural/editorial* (border + rule + paper), NOT a colored fill — this is the key visual signature that separates it from every other built variant.
- Featured badge: a small, quiet pill above the featured card — warm-white/transparent with an ink hairline border and **uppercase ink "MOST BOOKED"** (Inter 600, wide tracking), or a clay-tint chip with clay text. No loud ribbon; keep it editorial and understated.

**Iconography & checklist style:** Thin, refined line icons (1.5 stroke), photography-adjacent for plan-name icons: a simple **camera/aperture** outline for the intro tier, a **viewfinder/frame-corners** mark for the featured collection, and a **stacked photos / album** mark for the top tier. Feature checklist: small clay check glyphs (`#B5694B`), set on **no chip / transparent** (flat editorial) or a very faint clay-tint circle (`rgba(181,105,75,0.12)`) — prefer minimal. Disabled/excluded deliverables: a muted-stone thin dash/minus with stone label `#9B9486`. Rows left-aligned, comfortable list gap (~15–16px).

**Button style:** Rectangular-to-softly-rounded (~8px) CTA, full-width inside the card. On standard cards: **ink-outline button** (transparent fill, `#1C1A17` border + ink text) that fills ink `#1C1A17` with ivory text on hover — restrained, editorial. On the featured "Collection" card: **solid clay fill `#B5694B`** with ivory text `#FBF9F4`, darkening to `#9E593E` on hover — the single most saturated, most clickable element on the page. CTA text uses the inherited base `linkIcon` arrow.

## Default sample content
Industry-appropriate so the block looks finished and on-brand on insert. Three tiers, **middle tier featured**. Billing toggle frames the *deliverable format* (digital vs. heirloom album, or session vs. wedding). Currency `$`, period label `collection` (renders as `/ collection`).

**Cycles (billing toggle):** keep the underlying base cycle keys `monthly`/`annual`/`lifetime`; only the visible `label`/`discountText` change. Toggle reads "Digital ↔ Album" (Digital is the default; the Album option bundles a printed heirloom album at a higher price).
- `Digital` (cycle key `monthly`, default, no discount) — label "Digital"
- `Album` (cycle key `annual`, hasDiscount true, discountText "+ Album") — label "Album"
- lifetime cycle disabled (as in base)

**Plan 1 — "The Portrait" (intro tier / not featured)**
- Icon: camera / aperture outline (line)
- Price: Digital `$650`, Album `$950` — period `session`, currency `$`
- Description: "A relaxed mini portrait session for individuals, couples & families."
- Features (✓ unless noted): 1-hour session; One location; 30 edited high-res images; Private online gallery; Personal print release; ✗ Engagement / pre-shoot session; ✗ Second photographer
- CTA: "Inquire"
- period label "session" for this tier

**Plan 2 — "The Signature Collection" (mid tier / FEATURED — "MOST BOOKED")**
- Icon: viewfinder / frame-corners mark (line)
- Price: Digital `$3,200`, Album `$3,950` — period `collection`, currency `$`
- Description: "Our most-booked wedding collection — full-day coverage, beautifully delivered."
- Features (✓): 8 hours of coverage; Second photographer; Engagement session included; 600+ edited high-res images; Private online gallery + download; Print release; Sneak-peek within 48 hours; ✗ Fine-art heirloom album
- CTA: "Book Your Date"
- `isFeatured: true`

**Plan 3 — "The Heirloom" (luxury tier / not featured)**
- Icon: stacked photos / album mark (line)
- Price: Digital `$5,800`, Album `$6,900` — period `collection`, currency `$`
- Description: "The full luxury experience for weddings & milestone celebrations."
- Features (✓): 10 hours of coverage; Two photographers all day; Engagement session included; 900+ edited high-res images; Fine-art heirloom album; Private online gallery + download; Sneak-peek within 24 hours; Complimentary planning consultation
- CTA: "Reserve Your Year"

**Featured plan:** Plan 2 ("The Signature Collection"). Badge text: "MOST BOOKED".
**Default discount chip text:** "+ Album" on the Album toggle (replaces the base "20%").

> Note: prices are shown with thousands separators (`$3,200`) in the sample copy for readability; if the base `amount` field is numeric, store `3200`/`3950`/`5800`/`6900`/`650`/`950` and let the existing formatter render them — do not break the numeric type. Mark this as the Builder's call based on how the base block formats `prices.*.amount`.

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

The variant just changes the **default attribute values** (palette/typography/content above) plus a small `style.scss` that layers the decorative editorial treatment the engine does not emit (same approach as `agency-pricing/style.scss` and `restaurant-pricing/style.scss`).

## Design-only additions
Keep minimal — almost everything already exists on the base table. Needed only:
- **Default-value changes** in this variant's `block.json` to encode the palette (warm ivory section canvas handled in `style.scss`; standard card `styles.backgroundColor` = `#FBF9F4`, hairline border `#E3DCCF`; featured card white `#FFFFFF` with ink border + clay top-rule via the featured rule + `style.scss`; clay accent on `nameIconColor`, currency, checkmark, featured CTA), the **Cormorant Garamond** (fallback **Playfair Display**) serif heading/price typo (`nameTypo.fontFamily` / `amountTypo.fontFamily` + featured equivalents, category "serif") and **Inter** body/feature/eyebrow/CTA typo, the left-aligned text (`textAlign: "left"`), the wide whitespace (card padding ~40–44px, column gap ~28–32px), and the sample plans/cycles/CTA copy above.
- **`style.scss`** (decorative shim, ~4–5 KB like agency/restaurant): warm ivory section background + optional hairline page rule; quiet ink-outline pill billing toggle with clay-tint discount chip; flat warm-white standard cards with taupe hairline; featured card with ink border + 3px clay top-rule + low warm shadow + vertical lift; uppercase ink "MOST BOOKED" badge; clay check rows (flat / faint clay-tint chip); ink-outline → ink-fill standard CTA and solid-clay featured CTA; the mobile media query that collapses the featured lift and stacks 1-up.
- **No new attributes** and **no new controls** are required; the look is achieved entirely through default values on the inherited `styles`/`cyclesStyle`/`options` objects plus the decorative `style.scss`.

## Editor controls
- **All controls mirror the base `bptb/pricing-table`** (theme, cycles/billing toggle, plan columns, per-plan name/icon/price/period/description/CTA, feature checklist, responsive columns, full styling engine, style variations). No bespoke inspector panels.
- The variant ships **opinionated defaults** (warm ivory canvas, ink + clay accent, serif display headings, editorial featured-card treatment, photography sample content) so it looks finished on insert; the editor simply re-uses the base panels to tweak.
- All internal controls are **unlocked for Pro** (the block only registers under the Pro guard).

## Acceptance criteria
1. **Registration & gating:** Registered only inside the `if ( BPTB_HAS_PRO && bptbIsPremium() )` block in `index.php` via the `$pro_blocks` map as `'photography-pricing' => 'bptb/photography-pricing'`; respects `bptbDisabledBlocks`. Free users never see it.
2. **block.json conventions:** `"name": "bptb/photography-pricing"`, `"category": "widgets"` (matches base), `"title": "Photography Packages"`, and a `"description"` **≤ 110 characters** (e.g. "Editorial photography pricing table with tiered collections, billing toggle, and a featured booked package." = 104 chars).
3. **Thin dynamic render:** `render.php` is a ~545-byte shim mirroring the other variants (wrapper div + `data-attributes` + `data-pipecheck`); all rendering logic lives in `view.js`. No heavy PHP.
4. **Free PHP budget:** Authored free-package PHP stays **under 50 KB** (currently ~45 KB incl. build; the new render shim adds < 1 KB). No PHP added beyond the shim and the one-line `$pro_blocks` entry — stay lean.
5. **Design fidelity (matches Design direction):**
   - Section renders on a warm ivory/parchment canvas (`#F4F0E8`), NOT pure white, NOT a cool grey, and NOT dark.
   - Standard cards are flat warm-white `#FBF9F4` with a taupe hairline `#E3DCCF`; the featured "Collection" card is brighter white `#FFFFFF` with a 1.5px near-black ink border `#1C1A17`, a 3px clay top-rule `#B5694B`, low warm shadow, and a vertical lift — highlighted **structurally/editorially, with no colored fill**.
   - Clay/terracotta `#B5694B` is the single accent (eyebrow, featured top-rule, currency mark, checks, featured CTA fill) — **no gold and no neon anywhere**.
   - Plan names and prices render in a Cormorant Garamond / Playfair Display serif; eyebrow, body, features, CTA in Inter sans; text is left-aligned inside cards.
   - Featured badge reads "MOST BOOKED" (quiet uppercase ink/clay); billing toggle reads "Digital ↔ Album"; CTAs read "Inquire / Book Your Date / Reserve Your Year".
   - Feature checklist uses clay checks (flat or faint clay-tint chip); excluded rows are muted-stone dashes `#9B9486`.
   - Generous whitespace (large card padding, wide column gap); on mobile, columns stack 1-up and the featured lift collapses.
6. **Looks polished on insert:** With the default photography sample content (3 collections, middle featured, per-collection/session pricing, Digital/Album toggle) the block looks like a finished luxury-photographer investment section with no editing required.
7. **Inheritance intact:** Billing toggle, plan columns, feature checklist, CTA, responsive columns, styling engine, and Basic/Standard/Ultimate style variations all function exactly as the base block.
8. **Visual distinctiveness:** Side-by-side with the eight built variants it is unmistakably its own look (light editorial ivory + matte ink + single clay accent + structurally-highlighted featured card), not a recolor of `agency-pricing` (which uses gold + a dark featured card), `salon-pricing` (blush/rose-gold), or `restaurant-pricing` (dark espresso/gold). It is the library's first crisp, image-led, no-metallic editorial design.
