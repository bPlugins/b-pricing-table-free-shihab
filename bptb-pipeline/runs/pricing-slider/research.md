# Research: Usage-Based Pricing Slider

## Selected block

- **Name:** Usage-Based Pricing Slider
- **Slug:** `bptb/pricing-slider`
- **Purpose (one line):** An interactive slider (users / GB / seats / API calls) that live-updates a displayed price as the visitor drags, snapping through tier breakpoints, with an optional monthly↔yearly billing toggle and a "recommended plan" card that swaps name, features, and CTA per tier.
- **Primary use case:** Usage-priced SaaS, hosting, API, and agency pricing pages where the visitor's price depends on a quantity ("How many team members?", "How much storage?").

## Why this one now

1. **Proven paid gate, zero Gutenberg competition.** Essential Addons for Elementor ships its [Pricing Slider as a PRO-only element](https://essential-addons.com/pricing-slider/) ("silky slider movement with real-time price update on every step", monthly/yearly billing, plan badges, feature lists, CTAs — see also their [docs](https://essential-addons.com/docs/ea-pricing-slider/)), and [Qi Addons sells the same widget](https://qodeinteractive.com/qi-addons-for-elementor/pricing-slider/); Common Ninja monetizes it as a SaaS embed. Meanwhile **no major Gutenberg block suite (Stackable, Kadence, Otter, Essential Blocks, Spectra) ships a pricing slider** — this is a genuine block-editor gap the Elementor ecosystem has already validated as a paid feature.
2. **Riding a real pricing trend.** Usage-based pricing adoption in SaaS keeps growing (~+26% YoY per 2025 SaaS benchmarks cited in the roadmap), and CRO guides (Userpilot, Webstacks) explicitly recommend live price estimators for usage-priced products because they reduce pricing anxiety and qualify leads.
3. **The strongest conversion lever in the backlog.** This is the most demo-able block we can build: a free user sees a buttery slider with a count-up price, gradient track fill, tier zone colors, and a card that morphs between plans — an interaction they *cannot* fake with the free static pricing table. Static cards feel instantly "free tier" next to it. `pricing-comparison` and `price-list` are already built; the remaining P1 item is this one, and it beats the P2s (`pricing-card`, `coupon-box`) because they're static layouts a determined free user could approximate, while a tiered calculator with a billing toggle is not.

## Target use cases

- SaaS with per-seat/per-user pricing ("How many team members?") and volume discounts at breakpoints.
- Hosting / storage / bandwidth plans priced per GB with tier jumps.
- API products priced per 1k requests with a free allowance.
- Email/SMS marketing tools priced by contacts or sends.
- Agencies/freelancers offering scaled retainers ("hours per month").
- Membership sites pricing by number of members/licenses.
- Overflow/enterprise capture: slider maxes out into a "Let's talk" contact CTA — a lead-gen moment.

## Design direction

Modern SaaS "calculator" aesthetic — should look like a Vercel/Linear-era pricing estimator out of the box.

- **Palette:**
  - Ink / headings: `#0f172a` (slate-900)
  - Body / muted: `#64748b` (slate-500)
  - Surface: `#ffffff` card on `#f8fafc` (slate-50) container
  - Accent gradient (track fill, CTA, badge): `#6366f1` → `#8b5cf6` (indigo → violet)
  - Accent solid: `#6366f1`; success/save badge: `#10b981`
  - Borders: `#e2e8f0`; soft colored shadow: `#6366f126`
- **Typography:** Manrope (matches sibling blocks). Computed price huge and confident — 44–56px, weight 800, `font-variant-numeric: tabular-nums` so digits don't jitter during count-up. Unit value label 600; tier name uppercase 12px letter-spaced.
- **Layout:** default preset is a split card — slider panel left (unit question, big value readout, slider with tick marks and tier-zone labels under the track), recommended-plan card right (tier badge, plan name, animated price + "/mo", feature checklist, gradient CTA, "billed yearly, save 20%" microcopy). Stacked and centered presets for narrow columns. Card has 16px radius, 1px `#e2e8f0` border, soft drop shadow; active tier gets an indigo ring + faint wash (mirrors the `highlight` convention in `price-list`).
- **Key interactions:**
  - Drag/keyboard the slider → fill gradient grows, a value bubble follows the thumb, price counts up/down (~350ms ease-out, respects `prefers-reduced-motion`).
  - Crossing a tier breakpoint → plan card cross-fades to the new tier (name, features, badge), tick mark of the active tier lights up.
  - Billing toggle (pill switch with "Save 20%" badge) → prices re-animate; toggle styled like the base block's cycle switcher so the family feels coherent.
  - Past the max ("200+") → card swaps to the enterprise/overflow state: "Custom" price text + "Talk to sales" CTA.
  - Optional: CTA URL gets `?units=<n>&cycle=<monthly|yearly>` appended so the choice carries into checkout/signup.
- **Default sample content:** Header "Pricing that scales with you" / "Drag the slider — pay only for the seats you use." Unit: team members, 1–200, step 1, default 12. Tiers: **Starter** ≤10 @ $5/user ("Up to 10 users", "Community support", "Core features"), **Growth** ≤50 @ $4/user + Recommended badge ("Everything in Starter", "Priority support", "Advanced analytics", "API access"), **Scale** ≤200 @ $3/user ("Everything in Growth", "SSO & audit logs", "Dedicated CSM"). Yearly saves 20%. Overflow: "Need more than 200 seats?" → "Talk to sales".

## Proposed attributes & options

Follow the sibling convention: a small set of top-level object/array attributes (`unit`, `tiers`, `billing`, `card`, `slider`, `overflow`, `header`, `layout`, `styles`), all edited via `updateData()` paths. Responsive values use the `{ desktop, tablet, mobile }` shape.

### `unit` (object) — what the slider measures
- `label` — question text above slider ("How many team members?")
- `nameSingular` / `namePlural` — "user" / "users" (used in readout: "12 users")
- `min`, `max`, `step` — numeric range (defaults 1 / 200 / 1)
- `defaultValue` — initial slider position (12)
- `valuePrefix` / `valueSuffix` — e.g. "" / " GB"
- `showInput` (bool) — editable number field next to the readout, synced with slider
- `snapPoints` (array, optional) — explicit non-linear stops (e.g. 1, 5, 10, 25, 50, 100, 200); when set, slider snaps between them instead of linear steps

### `tiers` (array of objects) — breakpoints + pricing (repeater, "active item" pattern like `price-list` items)
Each tier:
- `name` — "Growth"
- `upTo` (number) — tier applies while value ≤ upTo (last tier's upTo = unit.max)
- `pricingMode` — `perUnit` | `flat` | `basePlusUnit`
- `pricePerUnit` (number) — used by `perUnit` / `basePlusUnit`
- `flatPrice` (number) — used by `flat` / as base in `basePlusUnit`
- `yearlyPricePerUnit` / `yearlyFlatPrice` (numbers, optional) — explicit yearly overrides; when empty, computed from `billing.yearlyDiscount`
- `description` — one-liner under the plan name
- `features` (array of strings) — checklist shown in the card for this tier
- `badge` — `{ enabled, text }` (e.g. "Recommended")
- `cta` — `{ text, url, isNewTab }` (per-tier override; empty = use `card.cta`)
- `accentColor` (optional) — per-tier accent override for the zone/badge
- `isVisible` (bool)

### `billing` (object) — cycle toggle
- `enabled` (bool, default true)
- `monthlyLabel` / `yearlyLabel` — "Monthly" / "Yearly"
- `yearlyDiscount` (number, %) — default 20; used when tiers don't set explicit yearly prices
- `saveBadge` — `{ enabled, text }` — "Save 20%" pill on the yearly side
- `defaultCycle` — `monthly` | `yearly`
- `style` — `switch` | `pills`
- `yearlyAsMonthly` (bool) — show yearly price divided by 12 with "billed annually" note vs. full annual figure

### `priceFormat` (object) — number rendering
- `currency` — symbol ("$"), `currencyPosition` — `before` | `after`
- `decimals` (0–2), `decimalSeparator`, `thousandsSeparator`
- `suffixMonthly` / `suffixYearly` — "/mo" / "/yr"
- `note` — microcopy under price ("per workspace, billed yearly")
- `countUp` — `{ enabled, duration }` — animated number transition

### `card` (object) — recommended-plan card
- `enabled` (bool, default true)
- `showTierName`, `showDescription`, `showFeatures`, `showBadge`, `showUnitSummary` (bool each; unit summary = "12 users × $4")
- `featureIcon` — `check` | `arrow` | `dot` | `none`
- `cta` — `{ enabled, text, url, isNewTab, appendParams }` — default CTA; `appendParams` adds `?units=&cycle=`
- `position` — `right` | `left` | `below` (relative to slider panel)

### `slider` (object) — control behavior/anatomy
- `showTicks` (bool) — tick marks at tier breakpoints (and snapPoints)
- `showTierZones` (bool) — colored segments on the track per tier
- `showTierLabels` (bool) — tier names under the track at their zones
- `showMinMaxLabels` (bool)
- `bubble` — `{ enabled, style: value | valueUnit }` — floating value above the thumb
- `thumbStyle` — `circle` | `square` | `pill`

### `overflow` (object) — enterprise capture past max
- `enabled` (bool, default true)
- `triggerLabel` — appended to max label ("200+")
- `title` — "Need more than 200 seats?"
- `priceText` — "Custom"
- `cta` — `{ text, url, isNewTab }`

### `header` (object) — same shape as `price-list`
- `enabled`, `title`, `subtitle`

### `layout` (object)
- `preset` — `split` | `stacked` | `centered`
- `contentWidth` (responsive), `gap` (responsive)
- `align` — `left` | `center`
- `stackOn` — `tablet` | `mobile` (when split collapses)

### `styles` (object) — mirrors sibling blocks' nesting (typo objects, responsive sizes, shadow arrays, radius/padding box objects)
- `container` — width (responsive), bg (Background), border, radius, shadow, padding (responsive box)
- `panel` — slider-panel bg, radius, padding
- `track` — height, bg color, fill (solid color or gradient via Background), radius
- `thumb` — size, bg, border, shadow, hover/active ring color
- `bubble` — bg, color, typo, radius, shadow
- `ticks` — color, activeColor, size; `tierLabels` — typo, color, activeColor
- `unitLabel` — typo, color; `valueReadout` — typo, color; `inputField` — bg, border, color
- `cardStyle` — bg (Background), border, radius, shadow, hoverShadow, padding (responsive box), highlight ring (color/width/wash — reuse `highlight` convention)
- `tierName` — typo (uppercase/letterSpace), color; `tierDesc` — typo, color
- `price` — typo (large), color; `priceSuffix` — typo, color; `priceNote` — typo, color; `oldPrice` (struck monthly price when yearly active) — typo, color
- `features` — typo, color, iconColor, rowGap
- `ctaBtn` — typo, color, bg (Background, supports gradient), hoverColor, hoverBg, border, radius, padding, shadow, hoverShadow, fullWidth (bool)
- `badge` — typo, bg, color, radius, padding (mirror `price-list` badge)
- `toggle` — normal/active label typo + colors, track/knob colors, saveBadge bg/color, margin
- `headerStyle` — titleTypo/titleColor/subtitleTypo/subtitleColor/align/margin (mirror `price-list`)

## Editor controls

Reuse the exact `Settings.js` shell: `InspectorControls` → `BBlocksAds` → `TabPanel` (`generalStyleTabs` from local `utils/options`) → `General` / `StyleTab`, with `device`, `activeItem`/`setActiveItem` props for the tier repeater.

**General tab panels** (`PanelBody className="bPlPanelBody"`):
1. **Unit & Slider** (initialOpen) — label, singular/plural, min/max/step (`RangeControl`/`TextControl`), default value, prefix/suffix, show input toggle, snap points editor, thumb style + bubble (`BtnGroup`), ticks/zones/labels/min-max toggles.
2. **Pricing Tiers** — repeater with add/duplicate/remove/reorder + active-item editing (same UX as `price-list` Items): name, upTo, pricing mode (`BtnGroup`), prices, yearly overrides, description, features list (add/remove rows), badge, per-tier CTA, accent color (`ColorControl`), visibility.
3. **Billing Toggle** — enable, labels, yearly discount %, save badge, default cycle, style, yearly-as-monthly toggle.
4. **Price Format** — currency + position, decimals, separators, suffixes, note, count-up enable + duration.
5. **Plan Card** — enable, position, show toggles, feature icon, default CTA (text/url/new tab/append params).
6. **Enterprise / Overflow** — enable, trigger label, title, price text, CTA.
7. **Header** — enable, title, subtitle.
8. **Layout** — preset (`BtnGroup`), content width (`Device` + `UnitControl`), gap, align, stack breakpoint.

**Style tab panels:**
1. **Container** (initialOpen) — Background, BorderControl, BoxControl radius/padding, ShadowControl, width per Device.
2. **Slider** — track height/bg/fill (Background for gradient), thumb size/colors/shadow, bubble, ticks + tier labels colors/typo.
3. **Unit & Readout** — unit label typo/color, value readout typo/color, input field colors.
4. **Plan Card** — bg, border, radius, padding, shadow + hover, highlight ring/wash.
5. **Price** — price Typography/color, suffix, note, struck old price.
6. **Tier Name & Features** — tier name typo/color, description, features typo/color/icon color/gap.
7. **CTA Button** — typo, colors + hover, bg/hoverBg (gradient-capable), border, radius, padding, shadows, full width.
8. **Badge** — typo, bg, color, radius, padding.
9. **Billing Toggle** — normal/active typo + colors, track/knob, save badge colors, margin.
10. **Header** — title/subtitle typo + colors, align, margin.

## Frontend markup outline

`render.php` is the thin shim, byte-for-byte the `price-list` pattern (~12 lines): wrapper div with `get_block_wrapper_attributes()`, `wp_unique_id('bptbPricingSlider-')`, `data-attributes` JSON, `data-pipecheck`. `view.js` hydrates with `createRoot` rendering `<Style>` + `<PricingSlider>`, then removes `data-attributes`. The same `<PricingSlider>` component renders inside `Edit.js`.

Hydrated structure:

```
.wp-block-bptb-pricing-slider > #bptbPricingSlider-N
  .bptbPsHeader            — h2 title, p subtitle (optional)
  .bptbPsToggle            — role="radiogroup": Monthly | switch | Yearly + .bptbPsSaveBadge
  .bptbPsBody[data-preset=split]
    .bptbPsPanel
      .bptbPsUnitLabel     — "How many team members?"
      .bptbPsReadout       — value + plural unit (+ optional <input type=number>)
      .bptbPsSlider
        input[type=range]  — visually-hidden native input (a11y: aria-valuetext="12 users")
        .bptbPsTrack > .bptbPsZones > .bptbPsFill > .bptbPsThumb > .bptbPsBubble
        .bptbPsTicks / .bptbPsTierLabels / .bptbPsMinMax
    .bptbPsCard[data-tier=growth][data-overflow=false]
      .bptbPsBadge — "Recommended"
      .bptbPsTierName / .bptbPsTierDesc
      .bptbPsPrice — currency + animated value + suffix (+ struck old price)
      .bptbPsPriceNote / .bptbPsUnitSummary
      ul.bptbPsFeatures > li (icon + text)
      a.bptbPsCta — href with optional ?units=&cycle=
```

Implementation notes: drive interaction off the native `<input type="range">` (keyboard + touch a11y for free) and style the custom track on top; price math is pure JS (`getActiveTier(value)` → compute by mode → format); count-up via rAF, skipped under `prefers-reduced-motion`; card swap via CSS cross-fade keyed on `data-tier`.

## bpl-tools controls to reuse

- **Components:** `Background`, `BoxControl`, `BtnGroup`, `ColorControl`, `Device`, `Label`, `ShadowControl`, `Typography` from `bpl-tools/Components`; `BorderControl` from `bpl-tools/Components/Deprecated`; `BBlocksAds` in the inspector header.
- **Utils:** `updateData` from `bpl-tools/utils/functions`; `pxUnit, emUnit, remUnit, perUnit` from `bpl-tools/utils/options`; CSS generation helpers from `bpl-tools/utils/getCSS` (via the block's `Style.js`, mirroring `price-list`); shared helpers from `bpl-tools/utils/data` / `utils/common` as the siblings use them.
- **Local plugin utils:** `generalStyleTabs` pattern in `src/pricing-slider/utils/options.js`; `immer` `produce` for repeater edits; `@wordpress/components` (`PanelBody`, `RangeControl`, `ToggleControl`, `TextControl`, `SelectControl`, `UnitControl`, etc.).

## Acceptance criteria

1. **Pro-only registration:** built to `build/pricing-slider/` and registered ONLY inside the `if ( BPTB_HAS_PRO && bptbIsPremium() )` guard in `index.php` by adding `'pricing-slider' => 'bptb/pricing-slider'` to the `$pro_blocks` map (so the dashboard disable list works); never registered in the free build. Editor Pro state read from the `bptbpipecheck` global.
2. **block.json:** name `bptb/pricing-slider`, title "Pricing Slider", description ≤110 chars — use: `"Interactive usage slider with live price calculation, tier breakpoints, billing toggle, and plan card."` (103 chars); keywords like "pricing slider", "price calculator", "usage based", "cost estimator", "saas pricing".
3. **Free PHP budget:** `render.php` stays a thin shim (≈12 lines, no logic); total authored free PHP remains under 50 KB (currently ~30.5 KB — this block should add well under 1 KB of PHP).
4. **Sells itself on insert:** default sample content (team-members slider, 3 tiers + Recommended badge, yearly save 20%, overflow CTA) renders polished with zero configuration; smooth drag, count-up price, tier cross-fade.
5. **All options implemented:** every attribute above wired to General/Style controls following the `price-list`/`pricing-comparison` Settings structure; responsive via `Device`; styles emitted through `Style.js`.
6. **Accessibility & robustness:** native range input with `aria-valuetext`, keyboard operable toggle, `prefers-reduced-motion` respected, no layout shift from tabular-nums price; works with multiple instances on one page (id-scoped CSS like siblings).
7. **readme.txt changelog** updated for the new Pro block.
