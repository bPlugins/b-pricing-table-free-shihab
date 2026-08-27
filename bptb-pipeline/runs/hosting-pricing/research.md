# Research: Web Hosting Pricing (Web Hosting / Domains Pricing Table)

## Selected variant
- **Block name:** Web Hosting Pricing
- **Slug:** `bptb/hosting-pricing`
- **Target industry:** Web hosting & domains (shared/WordPress/cloud/VPS hosting, registrars, managed-WP hosts)
- **Design hook (one line):** A techy, trust-forward dark-slate hosting pricing table with an electric-cyan accent, big discounted intro prices paired with an honest "Renews at $X/mo" note, spec-style feature rows (storage, bandwidth, websites, free SSL/domain), and a "Most popular" middle plan lifted on a glowing cyan-bordered card.

## Why this industry now
Web hosting is, alongside SaaS, the single highest-volume buyer of multi-column tiered pricing tables on the web — every shared/WordPress/cloud host (Hostinger, Bluehost, SiteGround, Cloudways, Kinsta, WP Engine) fronts its sales funnel with a 3–4 tier pricing table, and hosting is one of the most affiliate-driven, highest-traffic verticals where review/comparison sites also constantly rebuild these tables. It sits at P0 in the roadmap directly behind SaaS, and with `saas-pricing` now built it is the clear next pick: it is the second-broadest pricing-table audience and maps onto the base table's content model with essentially zero new plumbing. Notably, the base `bptb/pricing-table` block already ships *hosting specs as its default features* ("25GB Disk Space", "25 Email Accounts", "50GB Bandwidth", "25 Subdomains"), confirming hosting is the table's native content shape — this variant just gives that content a modern, opinionated, on-brand skin.

Hosting pricing pages have a mature, instantly recognizable visual language that de-risks the design:
- **3–4 tiers** with a clearly highlighted middle "MOST POPULAR" / "Recommended" plan. Hostinger highlights its **Business** tier as "MOST POPULAR"; SiteGround positions **GrowBig** as the recommended middle tier. ([Hostinger web hosting page](https://www.hostinger.com/web-hosting), [SiteGround vs Bluehost feature breakdown](https://allaboutcookies.org/siteground-vs-bluehost))
- **A discounted intro price + an explicit renewal-price note** is the defining hosting convention — Hostinger shows "$2.99/mo" with "Renews at $10.99/mo" directly beneath; Bluehost shows "$1.99/mo" intro renewing to "$9.99/mo". No other industry foregrounds the renewal price like hosting does, so it is the variant's most differentiating design element. ([Hostinger pricing breakdown](https://www.sitebuilderreport.com/hostinger-website-builder-pricing), [Bluehost pricing review](https://wpblogging101.com/bluehost-pricing/))
- **Specs-as-features**: storage (NVMe/SSD GB), bandwidth, number of websites, email accounts/mailboxes, free domain, free SSL, free CDN, daily backups, uptime/visits. ([SiteGround/Bluehost tier features](https://allaboutcookies.org/siteground-vs-bluehost))
- **Tech-forward palette**: 2026 hosting/pricing design trends favor dark-mode, high-contrast layouts with a vivid accent for tech audiences and strong visual hierarchy on plan name → price → CTA. ([Muzli pricing page inspiration 2026](https://muz.li/inspiration/pricing-and-plan-page-inspiration/), [Khod pricing page examples 2026](https://www.khod.io/resource-center/articles/pricing-page-examples))

This beats the next candidates (`gym-pricing` P1, `course-pricing` P1) because hosting is a far larger, more universal pricing-table audience, has the most codified visual conventions, and — unlike a softer lifestyle vertical — leans into a distinct dark/electric look that visually contrasts the already-built light indigo SaaS variant, giving the Pro library two clearly differentiated flagship tech styles.

## Design direction
Overall mood/adjectives: **techy, fast, trustworthy, high-contrast, server-room confident.** Dark slate canvas, one electric accent that reads "speed/uptime," dense-but-legible spec rows, big bold prices with an honest renewal note. The page should feel like a modern managed-host (Hostinger/Cloudways energy) — performant and transparent, not flashy.

### Color palette (hex)
- **Canvas / section background:** deep slate `#0B1120` (near-black navy) — the dark-mode hosting backdrop.
- **Standard card background:** `#111827` (Slate-900) with a 1px `#1F2937` (Slate-800) border; subtle inner top highlight.
- **Featured card background:** slightly raised `#0F1B2D` panel with a **2px electric-cyan `#22D3EE` border** and a soft outer glow (`0 0 0 1px rgba(34,211,238,0.4), 0 24px 48px -16px rgba(34,211,238,0.35)`); optional faint cyan→transparent top wash (`#0B2A33`→transparent).
- **Primary accent (CTA, featured border/glow, toggle active, included spec icons):** electric cyan `#22D3EE` (Cyan-400), with `#06B6D4` (Cyan-500) for hover. Secondary tech accent (gradient partner / link hover): `#3B82F6` (Blue-500).
- **CTA gradient (featured):** cyan→blue `#22D3EE → #2563EB` left-to-right.
- **Plan name:** `#F8FAFC` (Slate-50).
- **Price amount:** `#FFFFFF`, large + bold; currency + period `#94A3B8` (Slate-400).
- **Renewal note:** `#64748B` (Slate-500), small, sits directly under the price ("Renews at $X/mo").
- **Discount/savings badge:** lime/green `#A3E635` (Lime-400) text or `#16A34A` fill chip on the price area ("SAVE 75%") — green = deal, mirrors host sites.
- **Description / muted text:** `#94A3B8` (Slate-400).
- **Feature/spec text:** `#CBD5E1` (Slate-300).
- **Included spec icon (check):** cyan `#22D3EE`, often a check in a soft `rgba(34,211,238,0.12)` rounded chip. **Excluded/limit spec:** muted `#475569` (Slate-600) icon with `#64748B` text.
- **"Most popular" badge:** cyan→blue gradient (`#22D3EE → #2563EB`) fill, `#0B1120` dark text (or white), uppercase.
- **Divider lines:** `#1E293B` (Slate-800).

### Typography
- **Type family:** Modern geometric/grotesque sans. **Manrope** (the base table's bundled default) is the implemented default and keeps the variant dependency-free; **Inter** is the design reference. For a slightly more "infra/tech" feel, plan names and the price can use heavier weights; spec rows may optionally use a tabular/mono-leaning treatment for numbers (achievable via weight + tracking on the existing typo controls — do NOT add a font dependency).
- **Plan name:** 18–20px, weight 700 (Bold), Slate-50, optional ~0.01em tracking.
- **Price amount:** 44–52px desktop, weight 800 (ExtraBold), tight line-height (~1.0), white. Currency `$` 22–24px weight 700, period ("/mo") 15px weight 500 Slate-400.
- **Renewal note:** 12–13px, weight 500, Slate-500, sits under the price.
- **Discount badge:** 12px, weight 700, uppercase, ~0.05em tracking, lime/green.
- **Description:** 14px, weight 400, Slate-400, ~1.5 line-height.
- **Feature/spec rows:** 14–15px, weight 500, Slate-300.
- **CTA label:** 15–16px, weight 700.
- **Toggle labels:** 14px, weight 600.

### Layout structure
Mirrors the base table's 3-column responsive layout, re-skinned dark:
- **Billing toggle** centered above the cards as a dark pill switch ("Monthly | Yearly" — or for hosting authenticity the team may relabel to term lengths). Active segment = cyan `#22D3EE` fill with dark `#0B1120` text; inactive = Slate-400 on transparent. A green "SAVE 75%" / "SAVE 20%" chip sits beside the toggle when the longer term is active. Uses the base `cycles` + `cyclesStyle` engine verbatim.
- **3 plan columns**, equal width, `columnGap` ~24px, internal `cardPadding` ~28–32px. Desktop 3 / tablet 2 / mobile 1 (base defaults).
- Card vertical rhythm: plan name → **price (large) → renewal note (small) → discount chip** → short description → divider → spec/feature checklist → full-width CTA pinned at the bottom.
- Featured (middle) plan is **lifted** with a negative top margin so it sits proud of neighbors, plus its cyan glow.

### Card & featured-plan treatment
- **Standard cards:** `#111827` fill, 1px `#1F2937` border, 14px radius, soft dark shadow (`0 1px 2px rgba(0,0,0,0.4)`), 28–32px padding.
- **Featured card:** `#0F1B2D` fill, **2px electric-cyan `#22D3EE` border + cyan outer glow**, optional faint cyan top wash, 16px radius, vertical lift (negative top margin ~12px). It should look like it's "lit up" / running.
- **Badge:** small pill reading **"MOST POPULAR"** anchored top-center of the featured card (overlapping the top border), cyan→blue gradient fill, dark/white text, uppercase, ~0.05em tracking, 12px. Maps to base `options.featuredText` + popular badge styling.
- The featured CTA is the bright cyan→blue gradient button; standard-plan CTAs are dark outline (transparent fill, 1px Slate-700 / cyan border) so the recommended plan's button wins.

### Iconography & checklist style
- Spec/feature rows: cyan check `#22D3EE` (line/rounded SVG, Heroicons/Lucide aesthetic) for included specs, ~16–18px, optional soft cyan chip behind the check; muted Slate-600 icon for excluded/limited specs with Slate-500 text. ~12px icon→label gap, ~14px row gap.
- Plan-name icons: a minimal line icon per tier reading "infra" — e.g. a simple server/stack/cloud/rocket line glyph in Slate-400 / cyan. Default: name-icon enabled, understated, cyan-tinted on the featured plan.

### Button style
- **Featured CTA:** cyan→blue gradient (`#22D3EE → #2563EB`) fill, dark `#0B1120` or white text, 10px radius, 12–14px vertical padding, full card width, subtle cyan glow on hover, weight 700.
- **Standard CTAs:** dark outline — transparent fill, 1px `#334155` (Slate-700) or cyan border, Slate-100/cyan text, hover fills to `rgba(34,211,238,0.08)` with cyan border. Optional trailing arrow icon (base `linkIcon` already supports it).

## Default sample content
Industry-appropriate finished-on-insert content (three tiers, middle = featured). Prices reflect the discounted-intro + renewal convention.

- **Billing cycles:** Monthly (default) + Yearly (discount badge "SAVE 20%"); Lifetime disabled. Period label "/mo". Renewal note lives in each plan's description-adjacent text (see Design-only additions).

1. **Starter** — `$2.99`/mo — renewal note: "Renews at $7.99/mo." — description: "Everything you need to launch your first website." Specs: ✓ 1 website, ✓ 25 GB NVMe storage, ✓ 100 GB bandwidth, ✓ Free SSL certificate, ✓ Free domain for 1 year, ✗ Daily backups, ✗ Priority support. CTA: **"Get started"** (outline).
2. **Business** *(FEATURED — "MOST POPULAR")* — `$5.99`/mo — renewal note: "Renews at $12.99/mo." — description: "More power and speed for growing sites." Specs: ✓ 25 websites, ✓ 100 GB NVMe storage, ✓ Unmetered bandwidth, ✓ Free SSL & domain, ✓ Daily backups, ✓ Free CDN, ✓ 99.9% uptime guarantee. CTA: **"Choose plan"** (gradient cyan→blue).
3. **Cloud Pro** — `$11.99`/mo — renewal note: "Renews at $24.99/mo." — description: "Dedicated cloud resources for high-traffic sites." Specs: ✓ 100 websites, ✓ 200 GB NVMe storage, ✓ Unmetered bandwidth, ✓ Dedicated IP, ✓ Daily backups + staging, ✓ Priority 24/7 support, ✓ 99.99% uptime SLA. CTA: **"Choose plan"** (outline).

Currency `$`. Featured plan = **Business** (`isFeatured: true`). Featured badge text = "MOST POPULAR". Yearly cycle shows discounted equivalents with a "SAVE 20%" chip.

## Inherited from base pricing table
The content model and all controls mirror `bptb/pricing-table` and are reused **verbatim** — this variant adds no new functionality:
- **Billing-cycle switcher** (`cycles` array: monthly/annual/lifetime, isEnabled/isDefault/hasDiscount/discountText) and its styling (`cyclesStyle`: normal/active/inActive/discount).
- **Plan columns** (`pricingTables` array): per-plan `name`, `nameIcon`, `price`/`prices` per cycle, `priceCurrency`, `period`, `description`, `link`/`linkLabel`/`linkIcon`/`isLinkNewTab`, `isFeatured`, per-plan `color`, and per-plan custom-style overrides (`isCustomStyle`/`colors`/`hovColors`).
- **Feature/spec checklist** (`features` array with `isEnable` + `label` → check/uncheck rows) — used for hosting specs.
- **Featured/popular plan treatment** via `options` (`featuredText`, `bg`, `color`, popular badge typo/radius/padding/margin) and `styles.featured.*` (featured bg/gradient/border/radius/shadow/padding + per-element typo/color).
- **Responsive columns** (`columns`, `featuresColumn`, `columnGap`, `rowGap`) desktop/tablet/mobile.
- **Full deep-styling engine** (`styles.*`): card/featured backgrounds, radius, shadow, border, paddings, name/currency/amount/period/description typography + colors + margins, feature typography/icon styling (`styles.features`), button styling normal + featured (`styles.buttonStyle`, `styles.featured.buttonStyle`).
- **Block style variations** Basic / Standard / Ultimate (registered in block.json `styles`), and the same `themeStyle`/render approach (thin dynamic block hydrated by `view.js`).

The variant simply ships the above attributes with **hosting-tuned default values** (the dark/cyan palette, Manrope type, glowing featured treatment, and the sample plans/specs above).

## Design-only additions
Keep additions to **near-zero new functional attributes**. Everything visual is achievable by setting new defaults on the existing schema (dark backgrounds, cyan accents, gradient featured CTA via `styles.featured.gradientColor`/`buttonStyle`, glow via the existing shadow fields).

The one genuinely hosting-specific content element is the **renewal-price note** under each price. Prefer reusing existing fields before adding any attribute:
- **Preferred (no new attribute):** fold the renewal line into each plan's existing `description` (e.g. "Renews at $7.99/mo · Everything you need to launch…"), OR render it as the first row of the existing `features` list styled as muted text. This keeps the free PHP footprint and attribute schema untouched.
- **Only if the Builder finds the above visually unacceptable:** add a single optional per-plan string attribute `renewalNote` (default `""`), rendered as small muted text directly beneath the price. This is a design-only string with no logic — no toggle, no calculation. Keep it minimal; do NOT add pricing math, multi-year calculators, or any element-type mechanics (out of scope).

No other new attributes. The hosting look should be the block's **default attribute set** so it looks finished on insert; retain Basic/Standard/Ultimate variations for parity. An optional second style variation (e.g. "Hosting Light") is allowed but not required — default to the dark treatment.

## Editor controls
- All controls mirror the base `bptb/pricing-table` Inspector (General / Style / Panel items): cycles editor, plan/feature editors, columns, typography, colors, featured settings, button styling, etc. **All internal controls are unlocked for Pro** (this block only registers under the Pro guard).
- No variant-specific custom controls are required. Differentiation lives entirely in the **default attribute values** (dark/cyan palette, type, glowing featured treatment, sample hosting plans + specs).
- If the optional `renewalNote` string is added, surface it as a simple text field within the existing per-plan editor row — no new panel.

## Acceptance criteria
- Renders a dark-slate, electric-cyan hosting pricing table matching the **Design direction** (palette hexes, Manrope/Inter type, dark pill billing toggle with green savings chip, cyan check spec rows, gradient cyan→blue featured CTA vs. dark-outline standard CTAs).
- The **Business (middle) plan is visually highlighted** as "MOST POPULAR": 2px cyan border, cyan outer glow, vertical lift, and top-center gradient badge.
- Each plan shows the **discounted price plus a muted "Renews at $X/mo" note** (via reused `description`/`features` or the optional `renewalNote` string) — the defining hosting convention.
- Ships the **default sample content** above so the block looks finished and on-brand immediately on insert (3 tiers, Business featured, hosting specs, monthly + yearly cycles).
- **Pro-only registration:** added to the `$pro_blocks` map inside the `if ( BPTB_HAS_PRO && bptbIsPremium() )` guard in `index.php` as `'hosting-pricing' => 'bptb/hosting-pricing'`, respecting `bptbDisabledBlocks`. Free users keep only the base block.
- block.json conventions: `"name": "bptb/hosting-pricing"`, `"category"` matches the base block (`widgets`), and `"description"` ≤ 110 characters.
- **Thin dynamic block:** minimal `render.php` shim (same shape as the base block's render — emit `get_block_wrapper_attributes()` wrapper + `data-attributes` + `data-pipecheck`, logic in JS hydrated by `view.js`). Authored free PHP currently ~34.7 KB of the 50 KB budget; the new render shim is ~0.7 KB — stay lean, no new server logic.
- Fully responsive: desktop 3 / tablet 2 / mobile 1 columns; the toggle, cards, prices, renewal notes, and CTAs remain legible and tappable on mobile (dark contrast verified).
- Inherits all base-table functionality verbatim; no new functional attributes (at most one optional design-only `renewalNote` string).

## Sources
- https://www.hostinger.com/web-hosting
- https://www.sitebuilderreport.com/hostinger-website-builder-pricing
- https://wpblogging101.com/bluehost-pricing/
- https://allaboutcookies.org/siteground-vs-bluehost
- https://muz.li/inspiration/pricing-and-plan-page-inspiration/
- https://www.khod.io/resource-center/articles/pricing-page-examples
