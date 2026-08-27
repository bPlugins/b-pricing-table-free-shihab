# Research: SaaS Pricing (SaaS / Software Subscriptions Pricing Table)

## Selected variant
- **Block name:** SaaS Pricing
- **Slug:** `bptb/saas-pricing`
- **Target industry:** SaaS / software subscriptions (B2B and prosumer apps, dev tools, productivity software)
- **Design hook (one line):** A clean, modern, indigo-accented SaaS pricing table with a crisp geometric sans, a prominent monthly↔yearly toggle that shows annual savings, and one "Most popular" plan lifted above the rest with an accent border, a soft gradient wash, and an elevation shadow.

## Why this industry now
Pricing tables are the single most canonical element of a SaaS marketing site — every SaaS template, theme, and landing-page builder ships a tiered pricing block, and it is the highest-intent conversion surface on the site. This is the archetypal buyer for a pricing-table block, which is why it sits at P0 in the roadmap.

The visual conventions are mature and well documented, which de-risks the design: 3–4 tiers, one visually highlighted "recommended/most popular" plan, a monthly/yearly billing toggle that surfaces annual savings, transparent per-seat/per-month pricing, green checkmark feature lists, and strong primary-colored CTAs. A 2025 UX study cited across the design press found pricing pages **without** a highlighted recommended tier convert ~22% worse, and tiered pricing with a highlighted plan + billing toggle remains the dominant 2026 pattern; mobile now accounts for ~58% of SaaS pricing-page visits, so the responsive column behavior the base table already provides is essential. ([webstacks](https://www.webstacks.com/blog/saas-pricing-page-design), [influenceflow](https://influenceflow.io/resources/saas-pricing-page-best-practices-complete-guide-for-2026/))

Reference pages set the look-and-feel target: Linear and Notion favor generous whitespace, restrained neutral typography, and a single accent for the recommended tier; Stripe/Vercel lean cleaner-modern with a primary color for CTAs and savings shown in green. The recurring recommended-plan techniques are: slightly larger/elevated card, accent border or background shift, and a "Most popular / Best value" badge at the top — guiding selection without hiding the alternatives. ([veza digital](https://www.vezadigital.com/post/best-saas-pricing-page-examples), [925studios](https://www.925studios.co/blog/saas-pricing-page-examples-convert-2026))

This beats the other P0 candidate (`hosting-pricing`) for the first run because SaaS is the broadest, most generic pricing-table audience (hosting is a narrower spec-comparison variant best built second once the SaaS look is proven), and it maps 1:1 onto the base table's existing content model with zero new plumbing.

## Design direction
Overall mood/adjectives: **clean, modern, trustworthy, software-native, calm-but-confident.** Lots of whitespace, soft rounded cards, one decisive accent color, restrained type. The page should read like a current product-led SaaS pricing page (Linear/Notion/Stripe energy), not a flashy promo.

### Color palette (hex)
- **Primary accent (CTA, featured highlight, toggle active, links):** Indigo `#6366F1` (Indigo-500), with a deeper `#4F46E5` (Indigo-600) for hover.
- **Featured-plan gradient wash:** subtle vertical/diagonal gradient from `#EEF2FF` (Indigo-50) at the top fading to `#FFFFFF` at the bottom on a light card; OR for the featured card itself, a violet→indigo gradient `#7C3AED → #6366F1` when the team wants a bold filled featured card. Default to the **light card + accent border + Indigo-50 wash** treatment (cleaner, more on-trend).
- **Card background (standard plans):** `#FFFFFF`.
- **Page/section background:** `#F8FAFC` (Slate-50) so white cards lift off it.
- **Card border (standard):** `#E5E7EB` (Gray-200), 1px solid.
- **Featured card border:** `#6366F1` (Indigo-500), 2px solid.
- **Plan name:** `#0F172A` (Slate-900).
- **Price amount:** `#0F172A` (Slate-900), currency + period `#64748B` (Slate-500).
- **Description / period / muted text:** `#64748B` (Slate-500).
- **Feature text:** `#334155` (Slate-700).
- **Checkmark (included):** `#22C55E` (Green-500) on a soft `#DCFCE7` (Green-100) chip, or plain green check. Disabled/unchecked feature: `#CBD5E1` (Slate-300) with muted `#94A3B8` text.
- **"Most popular" badge:** Indigo `#6366F1` fill, white text (or Indigo-100 `#E0E7FF` chip with Indigo-700 `#4338CA` text for the softer variant).
- **Discount/savings badge on yearly toggle:** Green `#16A34A` text on `#DCFCE7` chip (e.g. "Save 20%").

### Typography
- **Type family:** Geometric/grotesque sans throughout — **Inter** is the canonical SaaS choice; **Manrope** (already the base table's default and bundled) is an excellent, on-brand substitute and keeps the variant dependency-free. Use **Manrope** as the implemented default and note Inter as the design reference.
- **Plan name:** 18–20px, weight 600 (SemiBold), Slate-900.
- **Price amount:** 44–48px desktop, weight 800 (ExtraBold), tight line-height (~1.0), Slate-900. Currency `$` 22–24px weight 700 superscript-ish, period ("/mo", "/user/mo") 15px weight 500 Slate-500.
- **Description:** 14–15px, weight 400, Slate-500, ~1.5 line-height.
- **Features:** 15px, weight 400–500, Slate-700.
- **CTA button label:** 15–16px, weight 600.
- **Toggle labels:** 14–15px, weight 600.
- Generous letter-spacing OFF for body; the badge text may use uppercase + ~0.04em tracking.

### Layout structure
Mirrors the base table's 3-column responsive layout, refined for SaaS:
- **Billing toggle** centered above the cards (pill switch: "Monthly | Yearly"), with the active segment filled in Indigo `#6366F1`/white and the inactive segment Slate. A green "Save 20%" chip sits to the right of / above the toggle when "Yearly" is selected. (Uses the base `cycles` + `cyclesStyle` engine verbatim.)
- **3 plan columns**, equal width, `columnGap` ~24px, generous internal `cardPadding` ~32px. Desktop 3 / tablet 2 / mobile 1 (base defaults).
- Card vertical rhythm: plan name → price (large) → short description → divider → feature checklist → full-width CTA pinned at the bottom.
- Featured (middle) plan is **lifted**: slightly taller / negative top margin so it pops above neighbors, plus elevation shadow.

### Card & featured-plan treatment
- **Standard cards:** white, 1px `#E5E7EB` border, 16px radius, soft shadow (`0 1px 2px rgba(15,23,42,0.06)`), 32px padding.
- **Featured card:** the default "most popular" treatment is a **white card with a 2px Indigo `#6366F1` border, an Indigo-50 `#EEF2FF`→white top-to-bottom gradient wash, a stronger elevation shadow** (`0 20px 40px -12px rgba(99,102,241,0.28)`), 20px radius, and a slight vertical lift (negative top margin ~12px / increased padding) so it sits proud of the siblings.
- **Badge:** small pill reading **"Most popular"** anchored top-center of the featured card (overlapping the top border) — Indigo fill, white text, uppercase, ~0.04em tracking, 12px. This maps to the base `options.featuredText` + popular badge styling.
- Keep contrast clean: the featured CTA stays the solid indigo primary; standard-plan CTAs can be the secondary/outline style (see button style) so the recommended action visually wins.

### Iconography & checklist style
- Feature rows: green check `#22C55E` for included, muted gray for excluded — line-style/rounded SVG checks (Heroicons/Lucide aesthetic), small (16–18px), ~12px gap to the label, ~14px row gap. Optional soft green chip behind the check for the included state.
- Plan-name icons: keep subtle/optional. For SaaS, a minimal line icon per tier (e.g., simple geometric mark) in Slate `#94A3B8`, or no icon for the cleanest Linear-style look. Default: name-icon enabled but understated.

### Button style
- **Featured CTA:** solid indigo `#6366F1` fill, white text, 10px radius, 12–14px vertical padding, full card width, hover deepen to `#4F46E5`, weight 600. Subtle shadow.
- **Standard CTAs:** secondary/outline — white fill, 1px Indigo `#6366F1` (or Slate-200) border, Indigo text, hover fills to Indigo-50 `#EEF2FF`. This pushes the eye to the featured plan's solid button.
- Optional trailing arrow icon on the CTA (already supported by the base `linkIcon`).

## Default sample content
Industry-appropriate finished-on-insert content (three tiers, middle = featured):

- **Billing cycles:** Monthly (default) + Yearly (discount badge "Save 20%"); Lifetime disabled. Period label "/mo" (monthly) and "/mo billed yearly" or "/yr" for yearly.

1. **Starter** — `$0`/mo (Free) — description: "For individuals getting started." Features: ✓ Up to 3 projects, ✓ 1 GB storage, ✓ Community support, ✗ Advanced analytics, ✗ Priority support. CTA: **"Get started"** (outline).
2. **Pro** *(FEATURED — "Most popular")* — `$29`/mo (Yearly: `$23`/mo) per user — description: "For growing teams that need more power." Features: ✓ Unlimited projects, ✓ 100 GB storage, ✓ Advanced analytics, ✓ Priority email support, ✓ Team roles & permissions. CTA: **"Start free trial"** (solid indigo).
3. **Business** — `$79`/mo (Yearly: `$63`/mo) per user — description: "For organizations that need scale & control." Features: ✓ Everything in Pro, ✓ SSO & SAML, ✓ Unlimited storage, ✓ Dedicated support manager, ✓ 99.9% uptime SLA. CTA: **"Contact sales"** (outline).

Currency `$`. Featured plan = **Pro** (`isFeatured: true`). Featured badge text = "Most popular".

## Inherited from base pricing table
The content model and all controls mirror `bptb/pricing-table` and are reused **verbatim** — this variant adds no new functionality:
- **Billing-cycle switcher** (`cycles` array: monthly/annual/lifetime, isEnabled/isDefault/hasDiscount/discountText) and its styling (`cyclesStyle`: normal/active/inActive/discount).
- **Plan columns** (`pricingTables` array): per-plan `name`, `nameIcon`, `price`/`prices` per cycle, `priceCurrency`, `period`, `description`, `link`/`linkLabel`/`linkIcon`/`isLinkNewTab`, `isFeatured`, per-plan `color`, and per-plan custom-style overrides (`isCustomStyle`/`colors`/`hovColors`).
- **Feature checklist** (`features` array with `isEnable` + `label` → check/uncheck rows).
- **Featured/popular plan treatment** via `options` (`featuredText`, badge typo/radius/padding/margin) and `styles.featured.*`.
- **Responsive columns** (`columns`, `featuresColumn`, `columnGap`, `rowGap`) desktop/tablet/mobile.
- **Full deep-styling engine** (`styles.*`): card/featured backgrounds, radius, shadow, border, paddings, name/currency/amount/period/description typography + colors + margins, feature typography/icon styling, button styling (normal + featured).
- **Block style variations** Basic / Standard / Ultimate (registered in block.json `styles`), and the same `themeStyle`/render approach (thin dynamic block hydrated by `view.js`).

The variant simply ships the above attributes with **SaaS-tuned default values** (the palette, typography, featured treatment, and sample plans specified above).

## Design-only additions
Keep additions to **zero new functional attributes**. Everything is achievable by setting new defaults on the existing attribute schema. The only "additions" are:
- A new **block style variation** is optional, not required — the SaaS look should be the block's *default* attribute set, so it looks finished on insert without the user touching style variations. Retain Basic/Standard/Ultimate for parity.
- (Optional, design-only) If a bolder filled-featured look is wanted as an alternative, expose it as a preset by shipping a second style variation (e.g. "SaaS Gradient") that flips `styles.featured` to the violet→indigo gradient fill with white text. Mark as optional; the default light/accent-border treatment is primary.

No new attributes beyond the base schema. Do not add coupon/slider/calculator mechanics — out of scope.

## Editor controls
- All controls mirror the base `bptb/pricing-table` Inspector (General / Style / Panel items): cycles editor, plan/feature editors, columns, typography, colors, featured settings, button styling, etc. **All internal controls are unlocked for Pro** (this block only registers under the Pro guard).
- No variant-specific custom controls are required. The differentiation lives entirely in the **default attribute values** (palette, type, featured treatment, sample plans). If the optional "SaaS Gradient" preset is added, it appears only as a block style variation in the Styles panel.

## Acceptance criteria
- Renders an indigo-accented, white-card, whitespace-generous SaaS pricing table matching the **Design direction** (palette hexes, Manrope/Inter type, prominent monthly↔yearly toggle with green "Save 20%" chip, green checkmark features, solid-indigo featured CTA vs. outline standard CTAs).
- The **Pro (middle) plan is visually highlighted** as "Most popular": 2px indigo border, Indigo-50 gradient wash, elevation shadow, vertical lift, and top-center badge.
- Ships the **default sample content** above so the block looks finished and on-brand immediately on insert (3 tiers, Pro featured, monthly + yearly cycles).
- **Pro-only registration:** added to the `$pro_blocks` map inside the `if ( BPTB_HAS_PRO && bptbIsPremium() )` guard in `index.php` as `'saas-pricing' => 'bptb/saas-pricing'`, respecting `bptbDisabledBlocks`. Free users keep only the base block.
- block.json conventions: `"name": "bptb/saas-pricing"`, `"category"` matches the base block (`widgets`), and `"description"` ≤ 110 characters.
- **Thin dynamic block:** minimal `render.php` shim (same shape as the base block's render — emit wrapper + `data-attributes` + `data-pipecheck`, logic in JS hydrated by `view.js`). Authored free PHP stays lean (base + 4 legacy shims currently ~33 KB of the 50 KB budget; the new render shim is ~0.7 KB, well within budget).
- Fully responsive: desktop 3 / tablet 2 / mobile 1 columns; the toggle, cards, and CTAs remain legible and tappable on mobile.
- Inherits all base-table functionality verbatim; no new functional attributes introduced.

## Sources
- https://www.webstacks.com/blog/saas-pricing-page-design
- https://influenceflow.io/resources/saas-pricing-page-best-practices-complete-guide-for-2026/
- https://www.vezadigital.com/post/best-saas-pricing-page-examples
- https://www.925studios.co/blog/saas-pricing-page-examples-convert-2026
