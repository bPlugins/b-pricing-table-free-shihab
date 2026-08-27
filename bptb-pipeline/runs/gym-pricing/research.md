# Research: Gym & Fitness Membership (Gym & Fitness Pricing Table)

## Selected variant
- **Block name:** Gym & Fitness Membership
- **Slug:** `bptb/gym-pricing`
- **Target industry:** Gyms, fitness studios, CrossFit boxes, boutique fitness (HIIT/spin/boxing), and personal trainers selling membership tiers.
- **Design hook (one line):** A bold, high-energy dark gym membership table with a neon-orange accent, big condensed UPPERCASE plan names and prices, an angled energetic featured tier "lit up" in orange, motivational benefit checklists, and punchy "JOIN NOW" CTAs.

## Why this industry now
Membership-tier pricing pages are universal for the fitness vertical — every gym, studio, CrossFit box, and boutique chain fronts its join funnel with a 3-tier membership table, and modern guidance is explicit that hiding pricing behind a "Contact Us" form kills conversions: the recommended pattern is a side-by-side two/three-tier layout with the most popular option highlighted, monthly and annual options shown, and clear what's-included lists — exactly the base table's content model. Gym memberships cluster into three recognizable price bands (budget chains $10–$30/mo, mid-market $50–$90/mo, boutique/premium $100–$200+/mo), which maps perfectly onto a 3-tier table with a highlighted middle plan. ([nanoglobals — gym website examples 2026](https://nanoglobals.com/gym-websites/), [WodGuru — how gym memberships work 2026](https://wod.guru/blog/how-do-gym-memberships-work/), [membersolutions — 2026 membership pricing strategy](https://membersolutions.com/membership-pricing-strategy-2026/))

The industry's visual language is mature, instantly recognizable, and de-risks the design:
- **Dark backgrounds + high-contrast energy accents dominate.** Energy-focused gyms use oranges and reds (which trigger excitement/urgency); luxury/premium positioning leans into black backgrounds with a single minimal accent. Reference brands: OrangeTheory (orange branding), F45 (dark blue + red, "edgy and intense"), Barry's and Rumble Boxing (dark + bold accent), GoodLife (bold red/white). ([mypersonaltrainerwebsite — 20 best gym website designs](https://mypersonaltrainerwebsite.com/blog/the-20-best-gym-website-designs), [muffingroup — gym website examples](https://muffingroup.com/blog/gym-websites/))
- **Typography leans heavy and condensed.** Oswald, Bebas Neue, and Montserrat appear across Barry's, F45, and CrossFit affiliate sites because they convey strength, motion, and energy; uppercase headlines are common. ([ILOVEWP — most-used Google fonts on gym websites 2026](https://www.ilovewp.com/resources/wordpress-for-gyms/most-used-google-fonts-on-gym-websites/), [justcreative — best gym fonts](https://justcreative.com/best-gym-fonts/))
- **Conversion conventions:** primary CTA above the fold, free-trial offers, prominent action buttons (book/join) instead of phone numbers, and a clearly highlighted "most popular" tier. ([leadpages — fitness membership pricing page template](https://www.leadpages.com/templates/landing-page-template/fitness-membership-pricing-page))

This is the correct next pick (it sits at P1 directly behind the two built P0 tech variants). Critically, it gives the Pro library its **first high-energy, warm, dark + neon-orange look** — a sharp visual contrast to the already-built light indigo SaaS and dark cyan hosting variants. Where SaaS is calm-modern and hosting is cool-tech, gym is loud, athletic, and motivational, broadening the library's stylistic range rather than shipping a third cool-palette tech table.

## Design direction
Overall mood/adjectives: **bold, athletic, high-energy, motivational, premium-dark, urgent.** A near-black canvas with one electric-orange accent that reads "intensity," oversized condensed UPPERCASE plan names and prices, tight muscular rhythm, and a featured tier that looks "lit up / on fire." The page should feel like a Barry's / OrangeTheory / F45 membership page — it should make you want to commit, not casually browse.

### Color palette (hex)
- **Canvas / section background:** near-black `#0A0A0B` (rich black) — the premium dark gym backdrop. Optional very subtle dark radial vignette behind the cards.
- **Standard card background:** `#141416` (off-black) with a 1px `#26262B` border; subtle top inner highlight (`rgba(255,255,255,0.04)`).
- **Featured card background:** energetic orange treatment — a diagonal orange gradient `#FF6A00 → #FF3D00` (top-left to bottom-right) filling the card, OR a dark `#1A1411` card with a **2px neon-orange `#FF6A00` border + warm outer glow**. **Default to the bold filled-orange featured card** (it carries the gym energy best and contrasts the dark siblings hardest); the dark+orange-border treatment is the alternative.
- **Primary accent (CTA, featured fill/border, toggle active, included check icons, plan-name icons):** electric/neon orange `#FF6A00` (signal orange), with deeper `#FF3D00` for hover and gradient partner. Secondary warm accent (badge gradient end / energy red): `#FF2D55`.
- **CTA gradient (featured + standard primary):** orange→red `#FF6A00 → #FF2D55` left-to-right.
- **Plan name:** `#FFFFFF` (on dark cards); `#0A0A0B` near-black on the filled-orange featured card for max punch.
- **Price amount:** `#FFFFFF` huge + heavy on dark cards; `#0A0A0B` on the orange featured card. Currency + period in `#9CA3AF` (cool gray) on dark / `rgba(10,10,11,0.7)` on orange.
- **Discount/savings badge (annual):** orange `#FF6A00` text or fill chip ("SAVE 25%") — warm = deal/urgency.
- **Description / muted text:** `#9CA3AF` (gray-400) on dark; `rgba(10,10,11,0.72)` on the orange featured card.
- **Feature/benefit text:** `#E5E7EB` (gray-200) on dark cards; `#1A1209` on the orange featured card.
- **Included check icon:** neon orange `#FF6A00` (line/rounded SVG) on dark cards, set in a soft `rgba(255,106,0,0.14)` rounded chip; on the orange featured card use a solid dark `#0A0A0B` check in a translucent white chip. **Excluded/not-included:** muted `#52525B` (gray-600) icon with `#71717A` strikethrough-feel text.
- **Divider lines:** `#26262B` on dark cards; `rgba(10,10,11,0.18)` on the orange card.

### Typography
- **Type family pairing:** condensed/strong display for the loud elements + clean grotesque for body.
  - **Plan names & price amount (display):** a condensed heavy uppercase sans — **Oswald** is the canonical gym choice (Bebas Neue / Anton are alternatives). Implement plan names + price with **Oswald** if it is available in the block's font picker; otherwise fall back to **Manrope** (the base table's bundled default) at weight 800 with ~0.02em tracking and `textTransform: uppercase` to approximate the condensed-athletic feel dependency-free. Mark Oswald as the design reference; Manrope-uppercase is the guaranteed fallback so the variant stays dependency-free.
  - **Body / description / features (text):** **Manrope** (base default), clean and legible.
- **Plan name:** 22–26px, weight 700–800, UPPERCASE, ~0.04em tracking.
- **Price amount:** 48–58px desktop, weight 800, tight line-height (~0.95), UPPERCASE-numeral feel. Currency `$` 24–28px weight 700; period ("/MO") 14px weight 600 UPPERCASE gray.
- **Description:** 14–15px, weight 400, gray-400, ~1.5 line-height. (Often a short motivational line, e.g. "Train when you want.")
- **Feature/benefit rows:** 15px, weight 500, gray-200.
- **CTA label:** 15–16px, weight 700, UPPERCASE, ~0.04em tracking ("JOIN NOW", "START FREE TRIAL").
- **Toggle labels:** 14px, weight 700, UPPERCASE.
- **Badge:** 12px, weight 800, UPPERCASE, ~0.06em tracking.

### Layout structure
Mirrors the base table's 3-column responsive layout, re-skinned dark + athletic:
- **Billing toggle** centered above the cards as a dark pill switch ("MONTHLY | ANNUAL", UPPERCASE). Active segment = orange `#FF6A00` fill with dark `#0A0A0B` text; inactive = gray-400 on `#1C1C1F`. A warm "SAVE 25%" chip sits beside the toggle when ANNUAL is active. Uses the base `cycles` + `cyclesStyle` engine verbatim.
- **3 plan columns**, equal width, `columnGap` ~24px, internal `cardPadding` ~32px. Desktop 3 / tablet 2 / mobile 1 (base defaults).
- Card vertical rhythm: plan name (UPPERCASE) → big price → short motivational description → divider → benefit checklist → full-width UPPERCASE CTA pinned at the bottom.
- Featured (middle) plan is **lifted** with a negative top margin so it sits proud and "stronger" than its neighbors, plus its warm orange glow. This carries the photo-friendly / hero-tier energy noted in the roadmap hook without requiring an image (the featured card itself is the visual hero).

### Card & featured-plan treatment
- **Standard cards:** `#141416` fill, 1px `#26262B` border, 14px radius, soft dark shadow (`0 2px 8px rgba(0,0,0,0.5)`), 32px padding.
- **Featured card (default = filled orange):** orange→red diagonal gradient fill (`#FF6A00 → #FF3D00`), near-black text/checks, 18px radius, strong warm elevation glow (`0 24px 48px -12px rgba(255,106,0,0.45)`), vertical lift (negative top margin ~14px). It should look energetic and "on fire," clearly the recommended commitment.
- **Badge:** small pill reading **"MOST POPULAR"** anchored top-center of the featured card (overlapping the top edge). On the filled-orange card, use a dark `#0A0A0B` pill with orange/white text for contrast; UPPERCASE, ~0.06em tracking, 12px. Maps to base `options.featuredText` + popular badge styling.
- The featured CTA is a solid dark `#0A0A0B` button with orange text (or white) so it pops on the orange card; standard-plan CTAs are the orange→red gradient (or orange outline) so every card still drives action while the featured plan reads as the hero.

### Iconography & checklist style
- Benefit rows: neon-orange `#FF6A00` check (line/rounded SVG, Heroicons/Lucide aesthetic) for included benefits, ~16–18px, optional soft orange chip behind the check on dark cards; muted gray-600 icon for excluded/not-included items with gray-500 text. ~12px icon→label gap, ~16px row gap.
- Plan-name icons: a minimal athletic line glyph per tier reading "fitness" — e.g. a dumbbell / lightning-bolt / flame / barbell line icon in orange `#FF6A00` (dark `#0A0A0B` on the featured orange card). Default: name-icon enabled, orange-tinted, sized ~22px so it reads as energetic but not busy.

### Button style
- **Featured CTA:** solid dark `#0A0A0B` fill with orange `#FF6A00` (or white) UPPERCASE text, 10px radius, 14px vertical padding, full card width, hover lifts text/border to brighter orange, weight 700. Sits on the orange card.
- **Standard CTAs:** orange→red gradient (`#FF6A00 → #FF2D55`) fill, white UPPERCASE text, 10px radius, full card width, hover deepens to `#FF3D00`. (Alternative: orange outline on transparent for a quieter standard button — but the gym vibe favors the bright gradient on every card with the featured plan distinguished by its card, not a dimmer button.)
- Optional trailing arrow icon on the CTA (base `linkIcon` already supports it).

## Default sample content
Industry-appropriate finished-on-insert content (three tiers, middle = featured). Prices use the mid-market gym band so the table reads as a real studio membership page.

- **Billing cycles:** Monthly (default) + Annual (discount badge "SAVE 25%"); Lifetime disabled. Period label "/MO". Annual cycle shows the discounted monthly-equivalent amounts.

1. **BASIC** — `$29`/mo (Annual: `$22`/mo) — description: "Train on your own schedule." Benefits: ✓ Full gym floor access, ✓ Locker room & showers, ✓ Free fitness assessment, ✓ Mobile app workout tracking, ✗ Group classes, ✗ Personal training sessions. CTA: **"JOIN NOW"** (orange→red gradient).
2. **PRO** *(FEATURED — "MOST POPULAR")* — `$59`/mo (Annual: `$44`/mo) — description: "Everything you need to level up." Benefits: ✓ Everything in Basic, ✓ Unlimited group classes (HIIT, spin, yoga), ✓ 2 personal training sessions / mo, ✓ InBody composition scans, ✓ Guest passes (2 / mo), ✓ Nutrition guidance. CTA: **"START FREE TRIAL"** (dark button on orange card).
3. **ELITE** — `$99`/mo (Annual: `$74`/mo) — description: "The complete all-access experience." Benefits: ✓ Everything in Pro, ✓ Unlimited personal training, ✓ 24/7 all-locations access, ✓ Recovery zone (sauna, ice bath), ✓ Branded gym kit + bottle, ✓ Priority class booking. CTA: **"GO ELITE"** (orange→red gradient).

Currency `$`. Featured plan = **PRO** (`isFeatured: true`). Featured badge text = "MOST POPULAR". Annual cycle shows discounted equivalents with a "SAVE 25%" chip.

## Inherited from base pricing table
The content model and all controls mirror `bptb/pricing-table` and are reused **verbatim** — this variant adds no new functionality:
- **Billing-cycle switcher** (`cycles` array: monthly/annual/lifetime, isEnabled/isDefault/hasDiscount/discountText) and its styling (`cyclesStyle`: normal/active/inActive/discount).
- **Plan columns** (`pricingTables` array): per-plan `name`, `nameIcon`, `price`/`prices` per cycle, `priceCurrency`, `period`, `description`, `link`/`linkLabel`/`linkIcon`/`isLinkNewTab`, `isFeatured`, per-plan `color`, and per-plan custom-style overrides (`isCustomStyle`/`colors`/`hovColors`).
- **Feature/benefit checklist** (`features` array with `isEnable` + `label` → check/uncheck rows) — used for membership benefits.
- **Featured/popular plan treatment** via `options` (`featuredText`, `bg`, `color`, popular badge typo/radius/padding/margin) and `styles.featured.*` (featured bg/gradient/border/radius/shadow/padding + per-element typo/color).
- **Responsive columns** (`columns`, `featuresColumn`, `columnGap`, `rowGap`) desktop/tablet/mobile.
- **Full deep-styling engine** (`styles.*`): card/featured backgrounds, radius, shadow, border, paddings, name/currency/amount/period/description typography + colors + margins, feature typography/icon styling (`styles.features`), button styling normal + featured (`styles.buttonStyle`, `styles.featured.buttonStyle`). The featured orange fill uses `styles.featured.gradientColor`/`featuredBackgroundColor`; the warm glow uses the existing shadow fields.
- **Block style variations** Basic / Standard / Ultimate (registered in block.json `styles`), and the same `themeStyle`/render approach (thin dynamic block hydrated by `view.js`).

The variant simply ships the above attributes with **gym-tuned default values** (the dark + neon-orange palette, condensed-uppercase type, filled-orange featured treatment, and the sample membership tiers/benefits above).

## Design-only additions
Keep additions to **zero new functional attributes**. Everything visual is achievable by setting new defaults on the existing schema:
- Dark backgrounds, neon-orange accents, the filled-orange featured card via `styles.featured.gradientColor`/`featuredBackgroundColor`, the warm glow via the existing shadow fields, and UPPERCASE display type via the existing typography controls (`textTransform: uppercase`, weight, tracking on `nameTypo`/`amountTypo`/`buttonStyle.typo`/`cyclesStyle`).
- The condensed-athletic look is approximated with the existing font-family picker (Oswald if present, else Manrope-uppercase). **Do NOT add a new font dependency** — if Oswald is not in the picker, ship Manrope at weight 800 + uppercase + tracking as the default.
- No coupon/slider/calculator/menu mechanics — out of scope.

The gym look should be the block's **default attribute set** so it looks finished on insert; retain Basic/Standard/Ultimate variations for parity. An optional second style variation (e.g. "Gym Dark Outline" — the dark card + orange-border featured treatment instead of the filled-orange card) is allowed but not required — default to the bold filled-orange treatment.

## Editor controls
- All controls mirror the base `bptb/pricing-table` Inspector (General / Style / Panel items): cycles editor, plan/benefit editors, columns, typography, colors, featured settings, button styling, etc. **All internal controls are unlocked for Pro** (this block only registers under the Pro guard).
- No variant-specific custom controls are required. Differentiation lives entirely in the **default attribute values** (dark + neon-orange palette, condensed-uppercase type, filled-orange featured treatment, sample membership tiers + benefits).
- If the optional "Gym Dark Outline" preset is added, it appears only as a block style variation in the Styles panel.

## Acceptance criteria
- Renders a near-black, neon-orange gym membership table matching the **Design direction** (palette hexes, condensed UPPERCASE Oswald/Manrope display type, dark pill billing toggle with warm "SAVE 25%" chip, orange check benefit rows, dark-on-orange featured CTA vs. orange→red gradient standard CTAs).
- The **PRO (middle) plan is visually highlighted** as "MOST POPULAR": filled orange→red gradient card, near-black text/checks, warm outer glow, vertical lift, and top-center badge — clearly the recommended commitment.
- Ships the **default sample content** above so the block looks finished and on-brand immediately on insert (3 tiers — Basic/Pro/Elite, Pro featured, membership benefits, monthly + annual cycles).
- **Pro-only registration:** added to the `$pro_blocks` map inside the `if ( BPTB_HAS_PRO && bptbIsPremium() )` guard in `index.php` as `'gym-pricing' => 'bptb/gym-pricing'`, respecting `bptbDisabledBlocks`. Free users keep only the base block.
- block.json conventions: `"name": "bptb/gym-pricing"`, `"category"` matches the base block (`widgets`), and `"description"` ≤ 110 characters (e.g. "Bold dark gym & fitness membership pricing table with neon-orange accents and a highlighted popular plan." = 104 chars).
- **Thin dynamic block:** minimal `render.php` shim (same shape as the base block's render — emit `get_block_wrapper_attributes()` wrapper + `data-attributes` + `data-pipecheck`, logic in JS hydrated by `view.js`). Authored free PHP currently ~36.2 KB of the 50 KB budget; the new render shim is ~0.7 KB — stay lean, no new server logic.
- Fully responsive: desktop 3 / tablet 2 / mobile 1 columns; the toggle, cards, big prices, benefit rows, and UPPERCASE CTAs remain legible and tappable on mobile (dark + orange contrast verified for accessibility — body text on dark cards uses gray-200, not pure orange).
- Inherits all base-table functionality verbatim; no new functional attributes introduced.

## Sources
- https://nanoglobals.com/gym-websites/
- https://wod.guru/blog/how-do-gym-memberships-work/
- https://membersolutions.com/membership-pricing-strategy-2026/
- https://mypersonaltrainerwebsite.com/blog/the-20-best-gym-website-designs
- https://muffingroup.com/blog/gym-websites/
- https://www.ilovewp.com/resources/wordpress-for-gyms/most-used-google-fonts-on-gym-websites/
- https://justcreative.com/best-gym-fonts/
- https://www.leadpages.com/templates/landing-page-template/fitness-membership-pricing-page
