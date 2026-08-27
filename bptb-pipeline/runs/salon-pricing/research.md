# Research: Salon Pricing (Salon & Spa Pricing Table)

## Selected variant
- **Block name:** Salon Pricing
- **Slug:** `bptb/salon-pricing`
- **Target industry:** Hair & beauty salons, day spas, med-spas, nail/lash/brow bars, and skincare/wellness studios that sell tiered **monthly memberships / treatment packages** (a set of services + perks per month) and route clients to a booking action rather than instant self-serve checkout.
- **Design hook (one line):** A soft, feminine "boutique-beauty" membership table — a warm blush/cream canvas, ivory cards, a dusty-rose + rose-gold accent, an elegant serif-display + clean-sans pairing, treatment-credit features, and "Book Appointment" CTAs framed as per-month memberships.

## Why this industry now
`salon-pricing` is the next entry on the roadmap (P1, directly behind the five built variants) and the research strongly validates it as the highest-value unbuilt pick:

- **Beauty/wellness is one of the largest WordPress site segments, and tiered memberships are now standard.** Salons and spas increasingly sell recurring memberships/packages alongside their service menu to generate steady income and loyalty, and these are almost always presented as tiered plans with a clearly highlighted "best value" option — exactly the base table's 3-column featured-middle layout. ([The Salon Business — Salon & Spa Membership Ideas](https://thesalonbusiness.com/salon-membership/), [Mangomint — Salon & spa membership examples](https://www.mangomint.com/blog/salon-spa-membership-examples/))
- **The pricing is well-documented and maps cleanly onto three tiers.** Real-world membership tiers cluster at ~$49–$99 entry (one signature/basic facial + ~10% off retail), ~$149–$199 mid ("VIP" / advanced facial + ~15% off + priority booking), and ~$249–$299 premium (advanced/injectable credits + ~20% off + top booking priority), with the broader range spanning $69–$499/mo and most plans landing $50–$300/mo. That good/better/best structure is precisely what this block renders. ([Spa & salon membership pricing examples](https://www.meevo.com/blog/salon-spa-membership-models/), [SpaSphere — spa membership program examples](https://spasphere.ai/blog/spa-membership-program), [Hiatus Spa — H-Circle Membership ($99/mo, 1 included service)](https://www.hiatusspa.com/membership))
- **The visual language is mature and points to a register the library does not yet own.** 2026 salon/spa web design has converged on a soft, sophisticated, feminine palette: **blush and dusty/powdery rose** tones, **rose-gold** metallic accents, warm cream/ivory backgrounds (not flat white), **elegant serif or script** display type paired with clean body text, and generous whitespace with lifestyle imagery — a calming, indulgent, "treat yourself" mood. ([Colorlib — 22 Best Beauty Salon Website Design Examples 2026](https://colorlib.com/wp/beauty-salon-websites/), [VistaPrint — Color Trends 2026 (dusty rose: romantic, elegant, modern femininity)](https://www.vistaprint.com/hub/color-trends))

Crucially this gives the Pro library its **first soft, feminine, light-pastel look** — clearly distinct from every built variant: light-**indigo** SaaS (cool tech), dark-**cyan** hosting (cool tech, dark), dark **neon-orange** gym (hot, loud, dark), light **emerald+amber** course (bright, optimistic), dark-neutral+**gold** agency (premium "quiet luxury"). Salon is none of those: it is gentle, warm, romantic, blush-and-rose-gold, and indulgent — broadening the library's emotional range toward the beauty/wellness audience.

## Design direction
Overall mood/adjectives: **soft, feminine, elegant, calming, indulgent, "treat-yourself," boutique, refined.** A warm blush/cream section with lots of breathing room; ivory cards with gentle rounded corners and soft diffuse shadows; a **dusty-rose** primary with a **rose-gold** metallic accent used sparingly for the featured plan, active toggle, check icons, plan-tier glyphs, and CTAs. Standard cards are pale ivory; the **featured plan is a deeper blush/rose card** (still light, never dark) so the recommended membership reads as the warm, pampering, "most-loved" choice. The page should feel like a serene spa service menu — not a SaaS grid.

### Color palette (hex)
- **Canvas / section background:** warm blush-cream `#FBF3F1` (soft, NOT pure `#FFFFFF`). Optional barely-there top wash toward `#FDF8F6`.
- **Standard card background:** pale ivory `#FFFBF9` with a 1px hairline border `#F1E2DC`, 18px radius (generously rounded for a soft beauty feel), and a soft diffuse shadow (`0 14px 36px -18px rgba(150,90,90,0.18)`). Gentle, airy, boutique.
- **Featured card background:** **deeper blush card (still light)** — solid `#F6DDD7` OR a subtle vertical wash `#F8E3DE → #F2D2CB`, with a 1px hairline **rose-gold** border `rgba(183,110,110,0.45)`, 20px radius, a slightly warmer/softer elevation shadow (`0 26px 52px -20px rgba(150,90,90,0.28)`), and a slight vertical lift. This is the pampering "most loved" tier — warm, rosy, rose-gold-trimmed (not dark; the contrast is warmth + saturation, not darkness).
- **Primary accent (dusty rose — links, headings emphasis, plan-name icons, divider on featured, standard-card CTA fill):** **dusty rose** `#C97B84`, with deeper `#B5646E` for hover/gradient partner and lighter `#E3AEB2` for fine highlights/tints.
- **Secondary accent (rose-gold metallic — featured trim, active toggle fill, included-check icons, "MOST LOVED" badge fill, featured CTA):** warm **rose-gold** `#C08457` / `#BE8A6E`, with deeper `#A86E4C` for hover and lighter `#E0B79A` for highlights. Used *sparingly* as the metallic moment — never a flood.
- **Primary CTA on standard cards:** solid **dusty-rose** `#C97B84` button with ivory `#FFFBF9` text; hover `#B5646E`. Soft and inviting.
- **CTA on the featured blush card:** solid **rose-gold** `#C08457` fill with ivory `#FFFBF9` text; hover `#A86E4C`. (Rose-gold pops warmly against the blush card — the metallic moment for the recommended plan.)
- **Plan name (standard cards):** deep rosewood/plum-ink `#4A2E32` (warm dark, never cold black), serif display. On the featured blush card: same `#4A2E32` (kept dark-on-light for legibility — the card stays light).
- **Price amount (standard cards):** deep rosewood `#4A2E32`, large + elegant. Currency `$` and period ("/mo" / "/month") in muted mauve-gray `#9B7B7E`. On the featured card: amount `#3E2528`, currency/period `#8A6065`.
- **Membership/period framing:** period label always reads as a **monthly membership** — "/mo", "/month", or "per month" (see sample content), reinforcing the recurring-membership model.
- **Discount/savings badge (annual / prepaid):** a quiet rose-gold-tint chip `rgba(192,132,87,0.16)` background with `#9A5E36` text (e.g. "SAVE 15%") — refined, not a loud red sale tag.
- **Description / muted text:** muted mauve-gray `#9B7B7E`, ~1.55 line-height.
- **Feature/service text:** warm taupe `#5C474A` on light cards (high legibility on both ivory and blush cards).
- **Included check icon:** rose-gold `#C08457` thin/rounded check (Lucide/Heroicons line aesthetic) set in a soft `rgba(192,132,87,0.14)` chip (on featured card: `rgba(192,132,87,0.20)`). **Excluded/not-included:** muted mauve-gray `#C2A9AC` icon with `#A9898C` text — clearly "not in this membership," never harsh red.
- **Reassurance microcopy (under CTA):** small muted-mauve `#9B7B7E` line (e.g. "Cancel anytime. No joining fee.") with a tiny rose-gold dot/check glyph.
- **Divider lines:** `#F1E2DC` (faint blush hairline) on ivory cards; `rgba(192,132,87,0.30)` on the featured blush card.

### Typography
- **Type family pairing — elegant serif display heading + clean sans body** (the canonical 2026 boutique-beauty pairing: refined serif + airy whitespace = elegant, feminine, editorial feel).
  - **Plan names & price amount (display):** a refined serif is the design reference — **Playfair Display** (high-contrast romantic editorial serif) or, for a calmer register, a transitional serif such as **Cormorant Garamond / Lora**. Implement plan names + price amount with a serif **if one is available in the block's font picker**; otherwise fall back to **Manrope** (the base table's bundled default) at weight 600–700. Mark the serif as the *design reference*; Manrope is the guaranteed dependency-free fallback. **Do NOT add a new font dependency** — if no serif is in the picker, ship Manrope and lean on weight + generous letter-spacing for the elegant feel.
  - **Body / description / features / toggle / CTA (text):** **Manrope** (base default) — clean, soft, legible. (Inter acceptable if already in the picker; default to Manrope.)
- **Plan name:** 22–26px, serif, weight 500–700, title case (e.g. "Glow"). Optional fine rose-gold rule/flourish under the featured plan name only.
- **Price amount:** 40–48px desktop, weight 600–700, line-height ~1.05. Currency `$` 22–24px weight 600; period ("/mo") 14–15px weight 500 muted-mauve. Keep the price feeling like an inviting, indulgent figure.
- **Description:** 14–15px, Manrope weight 400, muted-mauve, ~1.55 line-height (one warm positioning line, e.g. "A little glow to keep you radiant every month.").
- **Feature/service rows:** 15px, Manrope weight 500, warm taupe; rows describe services/perks (treatments, % off retail, priority booking), not specs.
- **CTA label:** 15–16px, Manrope weight 600–700, title case ("Book Appointment", "Join Now", "Become a Member").
- **Toggle labels:** 14px, weight 600, title case ("Monthly" / "Annual").
- **Badge:** 11–12px, weight 700, UPPERCASE, ~0.08em tracking ("MOST LOVED").
- **Reassurance microcopy:** 12–13px, weight 500, muted-mauve.

### Layout structure
Mirrors the base table's 3-column responsive layout, re-skinned soft-blush + elegant + whitespace-forward:
- **Billing toggle** centered above the cards as a soft rounded pill switch ("Monthly | Annual"). Active segment = rose-gold `#C08457` fill with ivory text; inactive = muted-mauve `#9B7B7E` on `#F1E2DC`. A quiet rose-gold-tint "SAVE 15%" chip sits beside the toggle when Annual is active. Uses the base `cycles` + `cyclesStyle` engine verbatim.
- **3 plan columns**, equal width, generous `columnGap` (~26–30px) for a roomy boutique feel, internal `cardPadding` ~34–40px (roomier than base default to read elegant). Desktop 3 / tablet 2 / mobile 1 (base defaults).
- Card vertical rhythm: (optional small plan-tier glyph) plan name → big membership price + "/mo" period → short positioning description → divider → "What's included" service checklist → full-width CTA pinned at the bottom → small reassurance microcopy under the CTA. (Bottom-pinned CTA keeps the base order; clients scan included services before the CTA, so checklist-above-CTA is the natural read and matches the base layout.)
- Featured (middle) plan is **lifted** with a negative top margin so it sits proud, plus its deeper blush fill, rose-gold hairline border, and softer elevation shadow. It is the clear "Most Loved" membership.

### Card & featured-plan treatment
- **Standard cards:** pale ivory `#FFFBF9` fill, 1px `#F1E2DC` hairline border, 18px radius, soft diffuse shadow (`0 14px 36px -18px rgba(150,90,90,0.18)`), ~34–40px padding. Gentle, airy, boutique.
- **Featured card (deeper blush, rose-gold-trimmed):** `#F6DDD7` (or `#F8E3DE → #F2D2CB` wash) fill, 1px rose-gold `rgba(183,110,110,0.45)` border, 20px radius, softer elevation (`0 26px 52px -20px rgba(150,90,90,0.28)`), vertical lift (negative top margin ~14px). Inside it: rosewood plan name + price, rose-gold checks, and a rose-gold CTA. The featured card is the only saturated-blush surface and the only place rose-gold is used as a fill — making the recommended membership unmistakably the "most loved" pick.
- **"MOST LOVED" badge:** rose-gold `#C08457` pill with ivory uppercase text, pinned at the top of the featured card. Uses the base `options.featuredText` mechanism.

### Iconography & checklist style
- **Style:** thin/rounded line icons (Lucide / Heroicons aesthetic) — minimal, elegant, never filled/cartoonish.
- **Plan-tier glyph (optional, via base `nameIcon`):** a small refined rose-gold line glyph (e.g. a simple sparkle, flower, or droplet) — subtle, not decorative clutter.
- **Included rows:** rose-gold `#C08457` rounded check in a soft rose-gold-tint chip. **Excluded rows:** muted mauve-gray `#C2A9AC` minus/x with muted `#A9898C` text. Service-style copy ("1 signature facial / month", "15% off all retail").

### Button style
- **Standard cards:** solid dusty-rose `#C97B84` button, ivory text, 12–14px radius (soft), generous padding (~14px/18px), subtle shadow, hover → `#B5646E`. Soft and inviting.
- **Featured blush card:** solid rose-gold `#C08457` button, ivory text, same radius/padding, hover → `#A86E4C`. Rose-gold-on-blush is the warm metallic moment.
- Optional trailing arrow icon (→) on the CTA, inheriting the base `linkIcon`.

## Default sample content
Industry-appropriate membership tiers so the block looks finished and on-brand on insert. Currency `$`, period "/mo" (monthly membership framing). Featured = middle ("Radiance"). Provide an Annual cycle priced ~15% lower per month to justify the savings chip. (Prices are illustrative defaults grounded in the cited $49–$299/mo membership ranges; the user edits them. Mark exact figures as placeholder.)

- **Cycles / billing toggle:** `Monthly` (default) and `Annual` (hasDiscount: true, discountText "SAVE 15%"). Lifetime cycle disabled.
- **Plan 1 — Glow** (not featured)
  - Price: `$59` /mo monthly · `$50` /mo billed annually
  - Description: "A little glow to keep you radiant every month."
  - CTA: "Book Appointment"
  - Reassurance: "Cancel anytime. No joining fee."
  - Features (services): ✓ 1 signature facial / month · ✓ 10% off all retail · ✓ Complimentary brow tidy · ✓ Birthday treat · ✗ Priority booking · ✗ Free guest pass
- **Plan 2 — Radiance** (FEATURED, "MOST LOVED")
  - Price: `$129` /mo monthly · `$110` /mo billed annually
  - Description: "Our most-loved membership for glowing, cared-for skin."
  - CTA: "Become a Member"
  - Reassurance: "Most members start here. Cancel anytime."
  - Features: ✓ 1 advanced facial / month · ✓ 1 express massage / month · ✓ 15% off all retail · ✓ Priority booking · ✓ Birthday treat · ✗ Free guest pass
- **Plan 3 — Indulgence** (not featured)
  - Price: `$249` /mo monthly · `$212` /mo billed annually
  - Description: "The full-pampering tier for total self-care."
  - CTA: "Join Now"
  - Reassurance: "VIP perks. Cancel anytime."
  - Features: ✓ 2 advanced facials / month · ✓ 2 massages / month · ✓ 20% off all retail · ✓ Top priority booking · ✓ Monthly free guest pass · ✓ Exclusive member events

## Inherited from base pricing table
This variant is a **design-only re-skin of `bptb/pricing-table`** — the content model and controls mirror the base block. Reused verbatim:
- **Billing-cycle switcher** — the `cycles` array + `cyclesStyle` deep-styling engine (active/inactive/discount segments, per-cycle `prices`, discount badge). Relabeled Monthly/Annual with membership framing; no functional change.
- **Plan columns** — the `pricingTables` plan array (name, `nameIcon`, `prices` per cycle, `priceCurrency`, `period`, `description`, `link` / `linkLabel` / `linkIcon`, per-plan `color`, per-plan `colors` / `hovColors` custom-style objects).
- **Featured/"popular" plan** — `isFeatured` + the `options.featuredText` badge mechanism and the `styles.featured` deep-styling object (re-skinned to the blush rose-gold-trimmed card).
- **Feature checklist** — `features[]` with `isEnable` check/uncheck rows and the full checkmark/uncheck styling controls.
- **CTA button** — `styles.buttonStyle` (and featured `buttonStyle`) for typography, colors, hover, radius, padding, border, icon.
- **Responsive columns** — `columns`, `featuresColumn`, `columnGap`, `rowGap`, `textAlign`, `padding`.
- **Full deep-styling engine** — the entire `styles` object (card bg, radius, shadow, border, padding; name/currency/amount/period/description typography + color + margin; features typography/icons/spacing; featured overrides) and the `options` popular-badge styling.
- **Built-in block style variations** — `Basic` / `Standard` / `Ultimate` (`styles` array in block.json), kept and re-skinned to the salon palette.
- **Block plumbing** — same `category` (`widgets`), `supports` (align wide/full, html:false), `align` default, thin dynamic `render.php` shim + `view.js` hydration, `themeStyle` (use `switchable` like the SaaS/agency variants so the toggle is active by default).

## Design-only additions
Keep minimal — the base `styles`/`options`/`cyclesStyle` objects already cover everything needed; the variant is achieved almost entirely by **changing the default values** of existing attributes (palette, larger radii, softer shadows, serif name/price typography, blush featured card, dusty-rose & rose-gold accents) plus the on-brand default `cycles`/`pricingTables`/copy above. Only add a new attribute if a look genuinely cannot be expressed by existing ones:
- The blush rose-gold-trimmed featured card is expressed through `styles.featured` defaults (blush `featuredBgColor`/`featuredBackgroundColor` or `gradientColor`, rose-gold `featuredBorder`, rosewood title/amount colors, rose-gold featured `buttonStyle`). **No new attribute required.**
- (Optional) The reassurance microcopy line can reuse the existing per-plan `description` field or a second short line — prefer reusing existing fields. If the build team finds a dedicated reassurance field improves the default, add a single optional string attribute `reassurance` per plan (design-only, defaulting to the copy above). Mark this as optional, not required.
- No new functional attributes, no new controls beyond what the base exposes.

## Editor controls
- **All controls mirror the base `bptb/pricing-table`** Inspector panels (cycles, plans, features, columns, and the full `styles`/`cyclesStyle`/`options` deep-styling sections). All internal controls are **unlocked for Pro** (this is a Pro-only block).
- **Variant-specific presets:** the three built-in style variations (`Basic`/`Standard`/`Ultimate`) are re-skinned to the salon palette so each is on-brand out of the box. No new control types are introduced — the differentiation lives in the **default values** and the re-skinned variations.
- Default `themeStyle.theme` = `switchable` so the Monthly/Annual toggle is visible on insert (matching the SaaS/agency variants' pattern).

## Acceptance criteria
- **On-brand on insert:** with zero edits the block renders the soft boutique-beauty look — warm blush/cream canvas, pale ivory standard cards, a **deeper blush rose-gold-trimmed featured "Radiance" card** with a rose-gold "MOST LOVED" badge, serif (or Manrope-fallback) plan names + prices, rose-gold line check icons, dusty-rose CTAs on standard cards + a rose-gold CTA on the featured card, membership "/mo" framing, the Monthly/Annual toggle with a quiet rose-gold "SAVE 15%" chip on Annual, and the default Glow/Radiance/Indulgence memberships + services + "Book Appointment"/"Become a Member"/"Join Now" copy above.
- **Matches the design direction:** palette hex values, serif-display-heading-with-sans-body pairing, generous whitespace/padding, large soft radii, blush rose-gold-trimmed featured treatment, dusty-rose primary + rose-gold metalic restraint, and bottom-pinned CTA with reassurance microcopy as specified.
- **Distinct from built variants:** clearly reads as soft, feminine, light-pastel boutique-beauty — not the light-indigo SaaS, dark-cyan hosting, dark neon-orange gym, light emerald+amber course, or dark-neutral+gold agency look.
- **Pro-only registration:** registered only inside the `if ( BPTB_HAS_PRO && bptbIsPremium() )` guard via the `$pro_blocks` map in `index.php` (add `'salon-pricing' => 'bptb/salon-pricing'`); respects the `bptbDisabledBlocks` disable list; all internal controls unlocked for Pro.
- **Conventions:** `name` = `bptb/salon-pricing`; `category` matches the base block (`widgets`); `description` ≤ **110 characters**; thin dynamic `render.php` shim (logic in JS, hydrated by `view.js`) mirroring the SaaS/agency variants' shim.
- **Free PHP budget:** authored free PHP stays well under **50 KB** (currently ~40.6 KB) — the variant adds only one `$pro_blocks` line + a thin `render.php` shim; no heavy PHP. Keep it lean.
- **No new font dependency:** ship the serif only if it already exists in the block's font picker; otherwise default to Manrope. No external font is bundled or enqueued.
- **Polished default content:** plans, prices, services, badge, toggle, and CTA copy all present and on-brand; the block looks finished without configuration.

### Suggested block.json description (≤110 chars)
`Soft, elegant salon & spa membership pricing table with monthly/annual toggle and a blush featured plan.` (103 chars)
