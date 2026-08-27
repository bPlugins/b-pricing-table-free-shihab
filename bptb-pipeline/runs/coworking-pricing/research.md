# Research: Coworking Space Plans (Coworking Pricing Table)

## Selected variant
- **Block name:** Coworking Space Plans
- **Slug:** `bptb/coworking-pricing`
- **Target industry:** Coworking spaces, flexible / shared offices, studios, business-center & virtual-office operators (WeWork / Industrious / Spaces / independent local coworking brands)
- **One-line design hook:** A bright, urban "boutique-workspace daylight" pricing table — airy off-white canvas, crisp white architectural cards, a geometric sans, and a confident **deep-teal + warm-amber** palette — where the featured "Dedicated Desk" tier is a solid teal fill card with an amber "MOST POPULAR" tab, exactly the way a modern flex-office membership page sells Hot Desk / Dedicated Desk / Private Office tiers.

## Why this industry now
Coworking is the next unbuilt entry on the roadmap (slot #10, P2) and validates strongly on fresh research:

1. **The 3-tier desk/office model + month-to-month vs. annual pricing maps one-to-one onto the base table.** Coworking pricing in 2026 is built from a small set of canonical tiers — **Hot Desk** (flexible, ~$150–$300/mo), **Dedicated Desk** (a reserved desk, ~20–30% above hot desk, ~$300–$600/mo) and **Private Office** (~$600–$2,500+/mo) — with the **Dedicated Desk** typically positioned as the recommended/most-popular middle tier. Providers almost universally offer a flexibility-vs-commitment split: **month-to-month rates run ~15–25% higher than 12-month committed rates**, and annual payment cuts the effective monthly cost ~10–20%. That is exactly the base block's 3-column featured-middle layout plus the monthly↔annual billing toggle with a discount badge. (Alliance Virtual Offices 2026 cost guide; ezeep pricing-models; Spacebring 2026 pricing guide; Deskpass.)
2. **Amenities-as-features is the literal content model of a coworking plan card.** Base tiers include high-speed WiFi, printing, and coffee; higher tiers add **meeting-room credits**, dedicated/private space, mail handling, 24/7 access, guest passes, and multi-location access — i.e. a check/uncheck amenity list that grows up the tiers. This is precisely the base block's feature checklist. (Mindspace "how membership works"; Spacebring membership-plans; Industrious amenities — unlimited printing, daily breakfast/coffee, wellness rooms.)
3. **The visual language is well-defined, recognizable, and distinct from the built set.** Modern flex-office brands (Industrious = "boutique hotel, polished, calm"; WeWork = contemporary, communal, energetic) read as **bright, airy, daylight spaces** with biophilic green/teal calm offset by an energetic warm accent and clean modern sans typography. 2026 brand-color guidance points to grounded green/teal undertones (growth, balance, calm-but-fresh) paired with energizing oranges/ambers (creativity, enthusiasm) and high-contrast black/white minimalism. A **teal-dominant + amber-kicker** palette on a bright off-white canvas is on-brand and is genuinely new in this library — see contrast below. (Spacebring 2026 design-trends; FreeLogoServices / VistaPrint / AND Academy 2026 color trends; LogoCrafter coworking-logo trends.)

**Clear contrast with the existing library (9 built):** none is a bright, teal-dominant urban-workspace look. `hosting-pricing` uses cyan but as a thin electric tech-accent on a **dark** slate canvas — coworking is the inverse: a **light, daylight** canvas with **teal as the dominant brand color** and a **warm amber** kicker (a pairing no built variant uses). `course-pricing` uses emerald+amber but is rounded/friendly/"human-warm" green, not the cooler, more architectural teal; `wellness-pricing` is sage+terracotta on a sandy/oat earthy canvas; `saas-pricing` is light-indigo. Coworking is the first **bright teal + amber, geometric, architectural-card** design — boutique-workspace daylight, not tech-dark, not earthy, not indigo.

Sources:
- Alliance Virtual Offices — How Much Does a Coworking Membership Cost? (Pricing Guide for 2026; hot/dedicated/private tiers, day passes): https://www.alliancevirtualoffices.com/virtual-office-blog/how-much-does-a-coworking-membership-cost/
- ezeep — Coworking Pricing Models: Desk, Office, Day Pass & Add-ons (the four canonical building blocks): https://www.ezeep.com/blog/coworking-pricing-models
- Spacebring — Coworking pricing guide: how to set profitable rates in 2026 (month-to-month vs. committed pricing, tiers): https://www.spacebring.com/blog/productivity/coworking-space-pricing
- Spacebring — Coworking space design guide: 9 trends for 2026 (biophilic/green, bright, modern sans, brand consistency): https://www.spacebring.com/blog/tips/coworking-space-design-guide
- Mindspace — How Does a Coworking Space Membership Work? (amenities-as-features: WiFi, meeting-room credits, printing, coffee, mail): https://www.mindspace.me/blog/how-coworking-space-membership-works/
- FreeLogoServices — Color Trends 2026 (grounded green/teal + energizing orange/amber; high-contrast minimalism for workspace brands): https://www.freelogoservices.com/blog/color-trends-2026/

## Design direction
The heart of the brief. The Builder is implementing **this** design.

**Overall mood / adjectives:** Bright, urban, fresh, daylight, optimistic, professional-but-friendly, "boutique workspace," architectural, modern-minimal, community-energetic. The page should feel like a sun-filled flex office with plants and warm wood: an airy off-white background, crisp white cards laid out like floor plans, confident teal brand color, and one warm amber spark of energy. The opposite of the dark hosting/gym/restaurant variants and warmer/fresher than the indigo SaaS look.

**Color palette (use these hex values):**
- Section canvas — bright light-mineral off-white: `#F5F7F7` (a barely-cool soft white with a hint of teal-grey; NOT pure white, NOT the warm ivory of photography/agency, NOT dark). This is the "daylight" backdrop.
- Standard card surface — crisp white `#FFFFFF` with a hairline border `#DDE5E4` (cool mineral grey) and a **thin 1px teal keyline** option / left or top teal hairline `rgba(13,107,107,0.18)`. Soft architectural shadow: `0 18px 40px -24px rgba(13,107,107,0.22)` — clean, lifted, not heavy.
- Featured ("Dedicated Desk") card surface — **solid deep-teal fill** `#0D6B6B` (the signature treatment) with white/near-white type; subtle inner depth via a slightly deeper teal foot `#0A5757` or a soft teal gradient (`linear` from `#0F7A7A` top to `#0A5757` bottom). Elevated higher than neighbors (`translateY(-14px)` desktop) with shadow `0 30px 60px -28px rgba(13,107,107,0.45)`.
- Primary accent — **deep teal** `#0D6B6B` (plan-name icons, check icons, standard CTA fill, active billing-toggle, keylines). Lighter teal tint for chips / icon backgrounds: `rgba(13,107,107,0.10)`; a brighter teal for hover `#0A5757`.
- Energy accent — **warm amber** `#F4A93C` (the "MOST POPULAR" tab on the featured card, the discount/savings chip on the annual toggle, and the featured-card CTA fill). Amber hover/darker: `#E0942A`. Amber is used sparingly as the single warm spark against the cool teal/white.
- Ink (text + borders) — graphite ink `#10302F` (headings & price, a teal-tinted near-black) / cool slate `#4A5A59` (body & feature labels) / muted mineral `#8A9897` (disabled/struck features & period labels).
- On the featured teal card: heading & price `#FFFFFF`; body & feature labels `#D7E8E7` (soft teal-white); period/muted `#9FC4C3`; check icons `#F4A93C` (amber) or `#FFFFFF`.

**Typography:**
- Eyebrow (above plan name) / billing toggle / "MOST POPULAR" tab / discount chip: clean geometric uppercase sans — **Space Grotesk** (or **Inter** / Manrope fallback), weight 600, ~11–12px, letter-spacing ~0.12–0.14em. The modern-workspace label layer.
- Plan names: **Space Grotesk** (fallback **Manrope** / Inter) sans, weight 600–700, ~22–26px desktop. Geometric, confident, architectural — the contemporary "no-nonsense workspace" cue (NOT a serif; this look is intentionally non-editorial).
- Price (the big number): **Space Grotesk** / Manrope, weight 700–800, very large (~46–54px desktop) in ink `#10302F` (or white on the teal card). Currency `$` set smaller in teal `#0D6B6B` (white on featured); period (`/mo`) small, muted-slate sans beside it.
- Body, descriptions, feature labels, CTA: **Inter** clean sans — body weight 400 (`#4A5A59`), CTA weight 600. Keeps the long amenity lists tidy and legible.

**Layout structure (vs. the base table):** Use the base `switchable` theme — 3 plan columns in a row with the billing toggle centered above (same structure as the other switchable variants). Plan columns are equal-height (`align-items: stretch`). Comfortable but not luxurious whitespace: card padding ~32–36px, column gap ~24px. Text is **center-aligned** inside cards (`textAlign: "center"`) — the clean, balanced SaaS/workspace convention — with the feature checklist left-aligned within the centered card body for scanability. The billing toggle is a centered teal-outlined pill: **"Monthly" ↔ "Annual"**, with an amber-tint **"Save 20%"** chip on the Annual option — a confident, visible toggle (between the prominent SaaS toggle and the quiet editorial one).

**Card & featured-plan treatment:**
- Standard cards (Hot Desk, Private Office): crisp white `#FFFFFF`, mineral hairline border `#DDE5E4`, a thin teal top keyline `#0D6B6B` (2–3px) for the architectural cue, soft teal-tinted shadow, rounded corners ~12px (squared-but-soft). Clean and bright.
- Featured "Dedicated Desk" card: **solid deep-teal fill** `#0D6B6B` (or subtle teal gradient), white type, no border (or a 1px deeper-teal edge), rounded ~14px, elevated higher than neighbors (`translateY(-14px)` desktop, collapses on mobile), stronger teal shadow. This solid-color-fill featured card on a bright white-card row is the key visual signature — it reads as the "recommended floor" lit up.
- Featured badge: an **amber "MOST POPULAR" tab** — a small solid `#F4A93C` pill/tab sitting on the top edge of the teal card with uppercase ink/dark-teal text (`#10302F`), Space Grotesk 600, wide tracking. Amber-on-teal is the single highest-energy moment on the page.

**Iconography & checklist style:** Clean, modern line/duotone icons (1.75 stroke), workspace-adjacent for plan-name icons: a **laptop / flexible-seat** mark for Hot Desk, a **reserved-desk / chair-with-monitor** mark for the featured Dedicated Desk, and a **door / private-room** mark for Private Office. Feature checklist: teal check glyphs (`#0D6B6B`) on standard cards / amber-or-white checks on the teal featured card, set in a small faint teal-tint rounded square (`rgba(13,107,107,0.10)`) or flat — prefer the subtle tinted chip for the architectural feel. Disabled/excluded amenities: a muted-mineral thin dash/minus with mineral label `#8A9897`. Rows left-aligned within the card, comfortable list gap (~14–15px).

**Button style:** Squared-but-soft (~10px radius) CTA, full-width inside the card. On standard cards: **solid deep-teal fill** `#0D6B6B` with white text, darkening to `#0A5757` on hover (the confident workspace CTA). On the featured teal card: **solid amber fill** `#F4A93C` with dark ink text `#10302F`, darkening to `#E0942A` on hover — amber pops against the teal card and is the most clickable element on the recommended tier. CTA text uses the inherited base `linkIcon` arrow.

## Default sample content
Industry-appropriate so the block looks finished and on-brand on insert. Three tiers, **middle tier (Dedicated Desk) featured**. Billing toggle frames flexibility-vs-commitment (Monthly vs. Annual, ~20% annual saving). Currency `$`, period label `mo` (renders as `/mo`).

**Cycles (billing toggle):** keep the underlying base cycle keys `monthly`/`annual`/`lifetime`; only the visible `label`/`discountText` change. Toggle reads "Monthly ↔ Annual" (Monthly is the default; Annual is committed/discounted).
- `Monthly` (cycle key `monthly`, default, no discount) — label "Monthly"
- `Annual` (cycle key `annual`, hasDiscount true, discountText "Save 20%") — label "Annual"
- lifetime cycle disabled (as in base)

**Plan 1 — "Hot Desk" (intro tier / not featured)**
- Icon: laptop / flexible-seat outline (line)
- Price: Monthly `$199`, Annual `$159` — period `mo`, currency `$`
- Description: "Flexible, first-come seating in the open workspace — ideal for freelancers and hybrid days."
- Features (✓ unless noted): Any open desk, 5 days/week; High-speed WiFi & power; Unlimited coffee & filtered water; Printing — 50 pages/mo; 2 meeting-room credits/mo; ✗ Reserved desk; ✗ Business mail handling
- CTA: "Book a Tour"
- period label "mo"

**Plan 2 — "Dedicated Desk" (mid tier / FEATURED — "MOST POPULAR")**
- Icon: reserved-desk / chair-with-monitor mark (line)
- Price: Monthly `$349`, Annual `$279` — period `mo`, currency `$`
- Description: "Your own reserved desk in a shared studio, ready whenever you are — our most popular plan."
- Features (✓): Your reserved desk, 24/7 access; High-speed WiFi & power; Unlimited coffee & filtered water; Printing — 200 pages/mo; 8 meeting-room credits/mo; Lockable storage; Business mail handling; ✗ Private lockable office
- CTA: "Get Started"
- `isFeatured: true`

**Plan 3 — "Private Office" (top tier / not featured)**
- Icon: door / private-room mark (line)
- Price: Monthly `$899`, Annual `$719` — period `mo`, currency `$`
- Description: "A lockable private office for your team — up to 4 people, fully furnished, fully serviced."
- Features (✓): Private lockable office (up to 4); 24/7 building & door access; High-speed WiFi & power; Unlimited coffee & filtered water; Printing — unlimited; 20 meeting-room credits/mo; Business mail handling; Dedicated phone booth & networking events
- CTA: "Book a Tour"

**Featured plan:** Plan 2 ("Dedicated Desk"). Badge text: "MOST POPULAR".
**Default discount chip text:** "Save 20%" on the Annual toggle (replaces the base "20%").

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

The variant just changes the **default attribute values** (palette/typography/content above) plus a small `style.scss` that layers the decorative treatment the engine does not emit (same approach as `agency-pricing/style.scss`, `restaurant-pricing/style.scss`, `photography-pricing/style.scss`).

## Design-only additions
Keep minimal — almost everything already exists on the base table. Needed only:
- **Default-value changes** in this variant's `block.json` to encode the palette (bright off-white section canvas handled in `style.scss`; standard card `styles.backgroundColor` = `#FFFFFF`, mineral hairline `#DDE5E4` + teal top keyline via `style.scss`; featured card solid teal `#0D6B6B` via the `featured` object + `style.scss`; teal accent on `nameIconColor`, currency, checkmark, standard CTA; amber on the featured CTA + badge + discount chip), the **Space Grotesk** (fallback **Manrope**/Inter) geometric-sans heading/price typo (`nameTypo.fontFamily` / `amountTypo.fontFamily` + featured equivalents, category "sans-serif") and **Inter** body/feature/CTA typo, the center-aligned text (`textAlign: "center"`), comfortable whitespace (card padding ~32–36px, column gap ~24px), and the sample plans/cycles/CTA copy above.
- **`style.scss`** (decorative shim, ~4–5 KB like agency/restaurant/photography): bright off-white section background; teal-outlined pill billing toggle with active-teal fill + amber-tint "Save 20%" chip; crisp white standard cards with mineral hairline + 2–3px teal top keyline + soft teal-tinted shadow; featured card with solid deep-teal fill (or subtle teal gradient) + higher vertical lift + stronger teal shadow + white type mapping; amber "MOST POPULAR" tab on the featured card top edge; teal check rows (faint teal-tint chip) and amber/white checks inside the teal card; solid-teal standard CTA → solid-amber featured CTA; the mobile media query that collapses the featured lift and stacks 1-up.
- **No new attributes** and **no new controls** are required; the look is achieved entirely through default values on the inherited `styles`/`cyclesStyle`/`options`/`featured` objects plus the decorative `style.scss`.

## Editor controls
- **All controls mirror the base `bptb/pricing-table`** (theme, cycles/billing toggle, plan columns, per-plan name/icon/price/period/description/CTA, feature checklist, responsive columns, full styling engine, style variations). No bespoke inspector panels.
- The variant ships **opinionated defaults** (bright off-white canvas, teal + amber accents, geometric-sans headings, solid-teal featured card with amber tab, coworking sample content) so it looks finished on insert; the editor simply re-uses the base panels to tweak.
- All internal controls are **unlocked for Pro** (the block only registers under the Pro guard).

## Acceptance criteria
1. **Registration & gating:** Registered only inside the `if ( BPTB_HAS_PRO && bptbIsPremium() )` block in `index.php` via the `$pro_blocks` map as `'coworking-pricing' => 'bptb/coworking-pricing'`; respects `bptbDisabledBlocks`. Free users never see it.
2. **block.json conventions:** `"name": "bptb/coworking-pricing"`, `"category": "widgets"` (matches base), `"title": "Coworking Space Plans"`, and a `"description"` **≤ 110 characters** (e.g. "Coworking membership pricing table with desk and office tiers, billing toggle, and a featured plan." = 99 chars).
3. **Thin dynamic render:** `render.php` is a ~545-byte shim mirroring the other variants (wrapper div + `data-attributes` + `data-pipecheck`; use a unique id prefix such as `bptbCoworkingPricing-`); all rendering logic lives in `view.js`. No heavy PHP.
4. **Free PHP budget:** Authored free-package PHP stays **under 50 KB** (currently ~46.4 KB; the new render shim adds < 1 KB). No PHP added beyond the shim and the one-line `$pro_blocks` entry — stay VERY lean; keep `style.scss` tight.
5. **Design fidelity (matches Design direction):**
   - Section renders on a bright light-mineral off-white canvas (`#F5F7F7`), NOT pure white, NOT warm ivory, NOT dark.
   - Standard cards (Hot Desk, Private Office) are crisp white `#FFFFFF` with a mineral hairline `#DDE5E4` and a thin teal top keyline `#0D6B6B`; the featured "Dedicated Desk" card is a **solid deep-teal fill** `#0D6B6B` with white type, elevated higher with a stronger teal shadow.
   - **Deep teal `#0D6B6B` is the dominant brand color** and **warm amber `#F4A93C` is the single energy accent** (MOST POPULAR tab, annual discount chip, featured CTA) — no gold, no neon, no indigo.
   - Plan names and prices render in a geometric sans (Space Grotesk / Manrope); body, features, CTA in Inter; text is center-aligned inside cards with the feature list left-aligned in the card body.
   - Featured badge reads "MOST POPULAR" (amber tab, dark text); billing toggle reads "Monthly ↔ Annual" with a "Save 20%" amber chip; CTAs read "Book a Tour / Get Started / Book a Tour".
   - Feature checklist uses teal checks (faint teal-tint chip) on white cards and amber/white checks on the teal card; excluded rows are muted-mineral dashes `#8A9897`.
   - Comfortable whitespace (card padding ~32–36px, column gap ~24px); on mobile, columns stack 1-up and the featured lift collapses.
6. **Looks polished on insert:** With the default coworking sample content (Hot Desk / Dedicated Desk / Private Office, middle featured, per-month pricing, Monthly/Annual toggle) the block looks like a finished WeWork/Industrious-style membership section with no editing required.
7. **Inheritance intact:** Billing toggle, plan columns, feature checklist, CTA, responsive columns, styling engine, and Basic/Standard/Ultimate style variations all function exactly as the base block.
8. **Visual distinctiveness:** Side-by-side with the nine built variants it is unmistakably its own look (bright daylight off-white + dominant deep-teal + warm-amber spark + solid-teal-fill featured card + geometric sans + architectural keylined white cards). It is NOT a recolor of `hosting-pricing` (cyan accent on a DARK canvas), `course-pricing` (rounded friendly emerald+amber), `wellness-pricing` (sage+terracotta earthy), or `saas-pricing` (light indigo). It is the library's first bright teal+amber urban-workspace design.
