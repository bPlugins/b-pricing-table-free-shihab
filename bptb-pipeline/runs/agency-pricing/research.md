# Research: Agency / Service Retainer (Digital Agency Pricing Table)

## Selected variant
- **Block name:** Agency Pricing
- **Slug:** `bptb/agency-pricing`
- **Target industry:** Digital agencies, marketing/creative/SEO/social agencies, studios, and high-end freelancers who sell tiered **monthly retainers / service packages** (deliverables, hours, channels) and route buyers to a sales conversation rather than instant self-serve checkout.
- **Design hook (one line):** A "quiet-luxury" premium B2B retainer table — warm off-white canvas, charcoal/ink cards doing the heavy visual work, a single restrained **metallic-gold** accent, a serif display heading pairing, deliverables-as-features, and "Book a call" CTAs framed as per-month retainers.

## Why this industry now
`agency-pricing` is the next entry on the roadmap (P1, directly behind the four built variants) and the research strongly validates it as the highest-value unbuilt pick:

- **Retainers are the dominant agency model, and they are inherently tiered** — exactly what the base table renders. 2026 guidance puts the meaningful retainer range at ~$1,500–$10,000+/mo, almost always presented as basic / standard / premium packages (e.g. social management at $1,000–$1,500 basic, $2,000–$3,000 mid, $3,000+ premium; comprehensive multi-channel retainers $3,000–$8,000; premium full-service $7,500–$15,000+). That three-tier "good / better / best" structure with a highlighted middle plan maps directly onto the base table's 3-column featured-middle layout. ([NEWMEDIA — Digital Marketing Agency Pricing in 2026](https://newmedia.com/blog/digital-marketing-cost), [ALM Corp — Social Media Management Pricing Guide for Agencies](https://almcorp.com/blog/social-media-management-pricing-guide-for-agencies/), [Feedbird — Digital Marketing Agency Pricing](https://feedbird.com/blog/digital-marketing-agency-pricing))
- **It is a large, high-value B2B niche** that routinely publishes package/retainer pricing pages and is a heavy buyer of WordPress page-builder blocks. Agencies are also the most likely audience to *resell* a polished pre-designed pricing table, so a beautiful on-brand default sells the Pro tier itself.
- **The visual language is mature and points to a register the library does not yet own.** 2026 premium/B2B branding has converged on "quiet luxury": warm neutrals replacing flat white (Pantone's 2026 "Cloud Dancer" off-white with warm undertones), charcoal/deep tones doing **60–70% of the visual work** in luxury branding, paired with **simple serif** typography and generous whitespace for an editorial, intentional feel. Restraint + a single intentional accent is the explicit recommendation — "the right palette sets expectations before a word is read." ([HookAgency — Luxury Website Colors](https://hookagency.com/blog/luxury-website-colors/), [Zoviz — Luxury Brand Colors & Palettes 2026](https://zoviz.com/blog/luxury-brand-colors-meanings), [Webstacks — B2B Website Design Examples](https://www.webstacks.com/blog/b2b-websites))

Crucially this gives the Pro library its **first premium-neutral "quiet-luxury" look** — a sophisticated, restrained B2B register that visually contrasts every built variant: light-**indigo** SaaS (cool tech), dark-**cyan** hosting (cool tech, dark), dark **neon-orange** gym (hot, loud, dark), light **emerald+amber** course (bright, friendly, optimistic). Agency is none of those: it is calm, confident, monochrome-plus-gold, and editorial — broadening the library's range rather than shipping a fifth color-forward table.

## Design direction
Overall mood/adjectives: **premium, confident, editorial, restrained, "quiet luxury," intentional, trustworthy.** A warm off-white section with lots of breathing room; mostly **monochrome** (ink/charcoal/graphite/warm-gray) with a **single** restrained metallic-gold accent used sparingly for the featured plan, the active toggle, check icons, and the CTA. The standard cards are light and airy; the **featured plan is a dark charcoal/ink card** so the recommended retainer reads as the premium, "agency-grade" choice. The page should feel like a confident agency capabilities deck — not a bargain SaaS grid.

### Color palette (hex)
- **Canvas / section background:** warm off-white `#F7F5F1` (Cloud-Dancer-style warm white; NOT pure `#FFFFFF`). Optional barely-there top wash toward `#FBFAF7`.
- **Standard card background:** soft warm white `#FCFBF8` with a 1px hairline border `#E4E0D8`, 14px radius, and a soft natural shadow (`0 12px 32px -16px rgba(28,25,23,0.14)`). Calm, editorial, roomy.
- **Featured card background:** **dark charcoal/ink card** — solid `#1C1917` (warm near-black) OR a subtle vertical wash `#1C1917 → #292524`, with a 1px hairline **gold** border `rgba(196,160,82,0.55)`, 16px radius, a refined elevation shadow (`0 28px 56px -20px rgba(28,25,23,0.45)`), and a slight vertical lift. This is the premium "best value" tier — dark, quiet, gold-trimmed (not glowy/neon; the contrast is sophistication, not loudness).
- **Primary accent (metallic gold — featured trim, active toggle fill, included-check icons, plan-name icons, "RECOMMENDED" badge fill, CTA on the dark featured card):** restrained **antique/champagne gold** `#C4A052`, with deeper `#A8843C` for hover/gradient partner and lighter `#D9BE7E` for fine highlights. Used *sparingly* — gold is the one intentional accent, never a flood.
- **Primary CTA on light/standard cards:** solid **ink** `#1C1917` button with warm-off-white `#F7F5F1` text (a confident dark button on light cards). Hover: `#292524`. (Ink button on light card = premium; gold button is reserved for the dark featured card so gold stays special.)
- **CTA on the dark featured card:** **gold** fill `#C4A052` with ink `#1C1917` text; hover `#D9BE7E`. (Gold pops against the charcoal card — the single moment gold becomes a fill.)
- **Plan name (standard cards):** ink `#1C1917`, serif display. On the featured dark card: warm off-white `#F5F1E8`.
- **Price amount (standard cards):** ink `#1C1917`, large + bold. Currency `$` and period ("/mo" / "/month" / "per month") in warm graphite `#6B6256`. On the featured dark card: amount `#FBFAF7`, currency/period `#C9C0B2`.
- **Retainer/period framing:** period label always reads as a **monthly retainer** — "/mo", "/month", or "per month" (see sample content), reinforcing the retainer model rather than a product price.
- **Discount/savings badge (annual / "billed quarterly"):** a quiet gold-tint chip `rgba(196,160,82,0.16)` background with `#8A6D2E` text (e.g. "SAVE 2 MONTHS") — refined, not a loud red sale tag.
- **Description / muted text:** warm graphite `#6B6256` (warm gray, not cold), ~1.55 line-height. On the dark featured card: `#B7AE9F`.
- **Feature/deliverable text:** dark warm-gray `#3A352E` on light cards; `#E7E1D6` on the dark featured card — high legibility either way.
- **Included check icon:** gold `#C4A052` thin/rounded check (Lucide/Heroicons line aesthetic) set in a soft `rgba(196,160,82,0.14)` chip (on dark card: `rgba(196,160,82,0.22)`). **Excluded/not-included:** muted warm-gray `#A8A095` icon with `#9A9184` text — clearly "not in this retainer," never harsh red.
- **Reassurance microcopy (under CTA):** small warm-graphite `#6B6256` line (e.g. "No long-term contract. Cancel anytime.") with a tiny gold dot/check glyph.
- **Divider lines:** `#ECE8E0` (faint warm hairline) on light cards; `rgba(196,160,82,0.22)` on the dark featured card.

### Typography
- **Type family pairing — serif display heading + clean sans body** (the canonical 2026 quiet-luxury pairing: simple serif + generous whitespace = editorial premium feel).
  - **Plan names & price amount (display):** a refined serif is the design reference — **Playfair Display** (high-contrast editorial serif) or, for a calmer corporate register, a transitional serif such as **Lora / Source Serif**. Implement plan names + price amount with a serif **if one is available in the block's font picker**; otherwise fall back to **Manrope** (the base table's bundled default) at weight 700–800. Mark the serif as the *design reference*; Manrope is the guaranteed dependency-free fallback. **Do NOT add a new font dependency** — if no serif is in the picker, ship Manrope and lean on weight + tracking for the premium feel.
  - **Body / description / features / toggle / CTA (text):** **Manrope** (base default) — clean, neutral, professional. (Inter is an acceptable alternative if already in the picker; default to Manrope.)
- **Plan name:** 22–26px, serif, weight 600–700, title case (e.g. "Growth"). Optional fine gold rule/underline under the featured plan name only.
- **Price amount:** 40–48px desktop, weight 700, line-height ~1.05. Currency `$` 22–24px weight 600; period ("/mo") 14–15px weight 500 warm-graphite. Keep the price feeling like a confident retainer figure, not a discount.
- **Description:** 14–15px, Manrope weight 400, warm-graphite, ~1.55 line-height (one positioning line, e.g. "For growing brands that need consistent output.").
- **Feature/deliverable rows:** 15px, Manrope weight 500, dark warm-gray; rows describe deliverables/scope (channels, hours, reports), not specs.
- **CTA label:** 15–16px, Manrope weight 600–700, title case ("Book a Call", "Get Started", "Talk to Us").
- **Toggle labels:** 14px, weight 600, title case ("Monthly" / "Quarterly").
- **Badge:** 11–12px, weight 700, UPPERCASE, ~0.08em tracking ("RECOMMENDED").
- **Reassurance microcopy:** 12–13px, weight 500, warm-graphite.

### Layout structure
Mirrors the base table's 3-column responsive layout, re-skinned premium-neutral + editorial + whitespace-forward:
- **Billing toggle** centered above the cards as a quiet rounded pill switch ("Monthly | Quarterly"). Active segment = gold `#C4A052` fill with ink text (or ink fill with off-white text — both acceptable; gold-active preferred to introduce the accent early); inactive = warm-graphite on `#ECE8E0`. A quiet gold-tint "SAVE 2 MONTHS" chip sits beside the toggle when Quarterly/annual is active. Uses the base `cycles` + `cyclesStyle` engine verbatim.
- **3 plan columns**, equal width, generous `columnGap` (~28–32px) for an editorial agency feel, internal `cardPadding` ~36–40px (roomier than the base default to read premium). Desktop 3 / tablet 2 / mobile 1 (base defaults).
- Card vertical rhythm: (optional small plan-tier icon) plan name → big retainer price + "/mo" period → short positioning description → divider → "What's included" deliverables checklist → full-width CTA pinned at the bottom → small reassurance microcopy under the CTA. (Bottom-pinned CTA keeps the base order; agency buyers scan deliverables before the CTA, so checklist-above-CTA is the natural read and matches the base layout.)
- Featured (middle) plan is **lifted** with a negative top margin so it sits proud, plus its dark charcoal fill, gold hairline border, and refined elevation shadow. It is the clear "Recommended" premium retainer.

### Card & featured-plan treatment
- **Standard cards:** soft warm-white `#FCFBF8` fill, 1px `#E4E0D8` hairline border, 14px radius, soft natural shadow (`0 12px 32px -16px rgba(28,25,23,0.14)`), ~36–40px padding. Light, calm, editorial.
- **Featured card (dark charcoal, gold-trimmed):** `#1C1917` (or `#1C1917 → #292524` wash) fill, 1px gold `rgba(196,160,82,0.55)` border, 16px radius, refined elevation (`0 28px 56px -20px rgba(28,25,23,0.45)`), vertical lift (negative top margin ~14px). Inside it: off-white plan name + price, gold checks, and a gold CTA. The featured card is the only dark surface and the only place gold is used as a fill — making the recommended retainer unmistakably the premium pick.
- **"RECOMMENDED" badge:** gold `#C4A052` pill with ink `#1C1917` uppercase text, pinned at the top of the featured card. Uses the base `options.featuredText` mechanism.

### Iconography & checklist style
- **Style:** thin/rounded line icons (Lucide / Heroicons aesthetic) — minimal, premium, never filled/cartoonish.
- **Plan-tier icon (optional, via base `nameIcon`):** a small restrained gold line glyph (e.g. a simple diamond, layers, or rocket) — subtle, not decorative clutter.
- **Included rows:** gold `#C4A052` rounded check in a soft gold-tint chip. **Excluded rows:** muted warm-gray `#A8A095` minus/x with muted `#9A9184` text. Deliverable-style copy ("Dedicated account manager", "2 campaigns / month").

### Button style
- **Standard cards:** solid ink `#1C1917` button, off-white text, 10–12px radius, generous padding (~14px/18px), subtle shadow, hover → `#292524`. Confident dark button on a light card = premium.
- **Featured dark card:** solid gold `#C4A052` button, ink text, same radius/padding, hover → `#D9BE7E`. Gold-on-charcoal is the single high-contrast moment.
- Optional trailing arrow icon (→) on the CTA, inheriting the base `linkIcon`.

## Default sample content
Industry-appropriate retainer packages so the block looks finished and on-brand on insert. Currency `$`, period "/mo" (monthly retainer framing). Featured = middle ("Growth"). Provide a Quarterly cycle priced ~16–17% lower per month (≈ "2 months free") to justify the savings chip.

- **Cycles / billing toggle:** `Monthly` (default) and `Quarterly` (hasDiscount: true, discountText "SAVE 2 MONTHS"). Lifetime cycle disabled.
- **Plan 1 — Starter** (not featured)
  - Price: `$1,500` /mo monthly · `$1,250` /mo billed quarterly
  - Description: "For brands getting started with consistent marketing."
  - CTA: "Book a Call"
  - Reassurance: "No long-term contract. Cancel anytime."
  - Features (deliverables): ✓ 1 channel managed · ✓ 8 content pieces / month · ✓ Monthly performance report · ✓ Email + chat support · ✗ Dedicated account manager · ✗ Paid ad management
- **Plan 2 — Growth** (FEATURED, "RECOMMENDED")
  - Price: `$3,500` /mo monthly · `$2,900` /mo billed quarterly
  - Description: "For growing brands that need consistent output across channels."
  - CTA: "Book a Call"
  - Reassurance: "Most clients start here. Cancel anytime."
  - Features: ✓ 3 channels managed · ✓ 20 content pieces / month · ✓ Paid ad management · ✓ Bi-weekly strategy calls · ✓ Dedicated account manager · ✗ Custom creative production
- **Plan 3 — Scale** (not featured)
  - Price: `$7,500` /mo monthly · `$6,250` /mo billed quarterly
  - Description: "For established brands that need a full-service partner."
  - CTA: "Talk to Us"
  - Reassurance: "Tailored scope. Quarterly business reviews."
  - Features: ✓ Unlimited channels · ✓ Custom content volume · ✓ Paid ad management · ✓ Weekly strategy calls · ✓ Dedicated account manager · ✓ Custom creative production

(Prices are illustrative defaults grounded in the cited 2026 retainer ranges; the user edits them. Mark exact figures as placeholder.)

## Inherited from base pricing table
This variant is a **design-only re-skin of `bptb/pricing-table`** — the content model and controls mirror the base block. Reused verbatim:
- **Billing-cycle switcher** — the `cycles` array + `cyclesStyle` deep-styling engine (active/inactive/discount segments, per-cycle `prices`, discount badge). Relabeled Monthly/Quarterly with retainer framing; no functional change.
- **Plan columns** — the `pricingTables` plan array (name, `nameIcon`, `prices` per cycle, `priceCurrency`, `period`, `description`, `link` / `linkLabel` / `linkIcon`, per-plan `color`, per-plan `colors` / `hovColors` custom-style objects).
- **Featured/"popular" plan** — `isFeatured` + the `options.featuredText` badge mechanism and the `styles.featured` deep-styling object (re-skinned to the dark gold-trimmed card).
- **Feature checklist** — `features[]` with `isEnable` check/uncheck rows and the full checkmark/uncheck styling controls.
- **CTA button** — `styles.buttonStyle` (and featured `buttonStyle`) for typography, colors, hover, radius, padding, border, icon.
- **Responsive columns** — `columns`, `featuresColumn`, `columnGap`, `rowGap`, `textAlign`, `padding`.
- **Full deep-styling engine** — the entire `styles` object (card bg, radius, shadow, border, padding; name/currency/amount/period/description typography + color + margin; features typography/icons/spacing; featured overrides) and the `options` popular-badge styling.
- **Built-in block style variations** — `Basic` / `Standard` / `Ultimate` (`styles` array in block.json), kept and re-skinned to the agency palette.
- **Block plumbing** — same `category` (`widgets`), `supports` (align wide/full, html:false), `align` default, thin dynamic `render.php` shim + `view.js` hydration, `themeStyle` (use `switchable` like the SaaS variant so the toggle is active by default).

## Design-only additions
Keep minimal — the base `styles`/`options`/`cyclesStyle` objects already cover everything needed; the variant is achieved almost entirely by **changing the default values** of existing attributes (palette, radii, shadows, serif name/price typography, dark featured card, gold accents) plus the on-brand default `cycles`/`pricingTables`/copy above. Only add a new attribute if a look genuinely cannot be expressed by existing ones:
- (Optional) A small design-only **preset/toggle** for the featured-card treatment is NOT required — the dark gold-trimmed featured card is expressed through `styles.featured` defaults (dark `featuredBgColor`/`featuredBackgroundColor` or `gradientColor`, gold `featuredBorder`, off-white title/amount/feature colors, gold featured `buttonStyle`).
- (Optional) The reassurance microcopy line can reuse the existing per-plan `description` field or a second short line — prefer reusing existing fields over adding a new attribute. If the build team finds a dedicated reassurance field improves the default, add a single optional string attribute `reassurance` per plan (design-only, defaulting to the copy above). Mark this as optional, not required.
- No new functional attributes, no new controls beyond what the base exposes.

## Editor controls
- **All controls mirror the base `bptb/pricing-table`** Inspector panels (cycles, plans, features, columns, and the full `styles`/`cyclesStyle`/`options` deep-styling sections). All internal controls are **unlocked for Pro** (this is a Pro-only block).
- **Variant-specific presets:** the three built-in style variations (`Basic`/`Standard`/`Ultimate`) are re-skinned to the agency palette so each is on-brand out of the box. No new control types are introduced — the differentiation lives in the **default values** and the re-skinned variations.
- Default `themeStyle.theme` = `switchable` so the Monthly/Quarterly toggle is visible on insert (matching the SaaS variant's pattern).

## Acceptance criteria
- **On-brand on insert:** with zero edits the block renders the quiet-luxury agency look — warm off-white canvas, light standard cards, a **dark charcoal gold-trimmed featured "Growth" card** with a gold "RECOMMENDED" badge, serif (or Manrope-fallback) plan names + prices, gold line check icons, ink CTAs on light cards + a gold CTA on the dark card, retainer "/mo" framing, the Monthly/Quarterly toggle with a quiet gold "SAVE 2 MONTHS" chip on Quarterly, and the default Starter/Growth/Scale packages + deliverables + "Book a Call" copy above.
- **Matches the design direction:** palette hex values, serif-display-heading-with-sans-body pairing, generous whitespace/padding, dark gold-trimmed featured treatment, gold-as-single-accent restraint, and bottom-pinned CTA with reassurance microcopy as specified.
- **Distinct from built variants:** clearly reads as premium-neutral "quiet luxury" — not the light indigo SaaS, dark cyan hosting, dark neon-orange gym, or light emerald+amber course look.
- **Pro-only registration:** registered only inside the `if ( BPTB_HAS_PRO && bptbIsPremium() )` guard via the `$pro_blocks` map in `index.php` (add `'agency-pricing' => 'bptb/agency-pricing'`); respects the `bptbDisabledBlocks` disable list; all internal controls unlocked for Pro.
- **Conventions:** `name` = `bptb/agency-pricing`; `category` matches the base block (`widgets`); `description` ≤ **110 characters**; thin dynamic `render.php` shim (logic in JS, hydrated by `view.js`) mirroring the SaaS variant's shim.
- **Free PHP budget:** authored free PHP stays well under **50 KB** (currently ~39 KB) — the variant adds only one `$pro_blocks` line + a thin `render.php` shim; no heavy PHP. Keep it lean.
- **No new font dependency:** ship the serif only if it already exists in the block's font picker; otherwise default to Manrope. No external font is bundled or enqueued.
- **Polished default content:** plans, prices, deliverables, badge, toggle, and CTA copy all present and on-brand; the block looks finished without configuration.

### Suggested block.json description (≤110 chars)
`Premium quiet-luxury agency retainer pricing table with monthly/quarterly toggle and a dark featured plan.` (105 chars)
