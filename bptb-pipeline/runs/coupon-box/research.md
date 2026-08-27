# Research: Coupon / Deal Box

## Selected block
- **Name:** Coupon / Deal Box
- **Slug:** `bptb/coupon-box` (build dir `src/coupon-box/`, registered as `'coupon-box' => 'bptb/coupon-box'`)
- **Purpose:** A ticket-style coupon/deal box with a discount ribbon, brand logo, dashed
  code chip featuring **click-to-copy** or **click-to-reveal**, a live expiry countdown,
  an affiliate-friendly CTA, and a terms disclosure.
- **Use case:** Affiliate/deal sites, product promos, seasonal sales (Black Friday,
  lifetime deals), newsletters-to-landing-page promos.

## Why this one now
1. **Proven, monetized demand in a niche the plugin doesn't touch yet.** Dedicated
   coupon plugins thrive on exactly this artifact: [WP Coupons and Deals](https://wpcouponsdeals.com/wp-coupons-and-deals-features/)
   gates **click-to-reveal** (visitor must open your affiliate link to see the code) and
   **expiry countdown** behind its Premium tier — direct proof these two interactions
   convert free users to paid. [Couprix](https://wordpress.org/plugins/couprix/) is an
   entire Gutenberg plugin built on "beautiful coupon boxes" with 5 styles, and
   [Affiliate Coupons](https://wplift.com/affiliate-coupons-review/) sells on
   click-to-copy/click-to-reveal. Roundups like
   [Ultimate Blocks' affiliate coupon guide](https://ultimateblocks.com/best-wordpress-coupon-code-plugins-affiliates/)
   show this is a standing category, not a fad.
2. **A genuine Gutenberg gap.** No major block suite (Stackable, Kadence, Otter,
   Essential Blocks) ships a coupon block; the demand is served by single-purpose
   plugins. A polished coupon box inside a pricing suite is a differentiator.
3. **Audience expansion, like `price-list` was.** It pulls in affiliate marketers and
   deal-site owners — a large WP segment that would never install a SaaS pricing plugin
   otherwise, but will keep Pro for this one block.
4. **Right-sized after three M/L builds.** S complexity, no overlap with the base block
   or the three shipped Pro blocks. The alternatives lost on merit this run:
   `pricing-card` overlaps a 1-column base table (soft gate), `pricing-tabs` is layout
   glue competitors serve with generic switchers, `price-estimator` is L and adjacent to
   the just-shipped `pricing-slider`.

Conversion story on insert: the visitor-facing interactions (code copies with a
"Copied!" flash; reveal mode peels the mask and opens the affiliate link in a new tab;
countdown ticks live) are visible in one glance and impossible to fake with core blocks.

## Target use cases
- Affiliate/deal sites listing partner discount codes (reveal mode + `nofollow sponsored` CTA).
- SaaS/plugin/theme vendors running launch or seasonal promos under their pricing table.
- E-commerce promo pages and email-landing pages ("use code SAVE25 at checkout").
- Course/ebook/LTD sellers pairing a coupon with a single offer.
- Agencies embedding partner discount perks on resources pages.

## Design direction
Modern "ticket" aesthetic that matches the plugin's existing Manrope + slate/indigo
language but reads unmistakably like a deal:

- **Palette:** surface `#ffffff` on section bg `#f8fafc`; ink `#0f172a`; muted
  `#64748b`; accent gradient `linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)`
  (default), with one-click accent presets: Emerald deal `#10b981`, Amber sale
  `#f59e0b`, Rose hot deal `#f43f5e`. Code chip bg `#eef2ff` with dashed `#6366f1`
  border; countdown digits on `#0f172a` with white text; expiry/urgency text `#e11d48`.
- **Typography:** Manrope throughout — discount ribbon 800/28px, title 800/20px,
  description 400/14px, code chip 700/16px with `letter-spacing: 0.12em` monospace-feel
  (`textTransform: uppercase`), countdown digits 800/18px, labels 600/10px uppercase.
- **Layout (default `ticket` preset):** horizontal split card, radius 16px, soft indigo
  shadow. Left stub (~30%) carries the accent gradient with the big discount label
  ("25% OFF") and optional brand logo, separated from the body by a **vertical dashed
  perforation line with two punched semicircle notches** (CSS radial-gradient cutouts
  colored via a `notchColor` control so they blend with any page bg). Right body:
  badge ("Verified" pill) + title + description, then the dashed code chip with copy
  button, CTA button, countdown row, and a small terms disclosure link at the foot.
  Stacks vertically (stub on top) below the `stackOn` breakpoint.
- **Key interactions:**
  - *Copy mode:* click chip or copy button → `navigator.clipboard` (with textarea
    fallback) → chip flashes success green, label swaps to "Copied!" for ~1.6 s.
  - *Reveal mode:* code is masked by an accent overlay ("Click to Reveal Code" + scissor
    icon); click peels the overlay (CSS clip-path/translate transition), copies the code,
    and optionally opens the CTA URL in a new tab — the WP Coupons and Deals premium
    pattern.
  - *Countdown:* live D/H/M/S flip every second; on expiry show `expiredText`
    ("Deal expired") or hide the whole block (`hideOnExpire`).
  - *Terms:* chevron disclosure expands small-print below the card body.
- **Default sample content:** discount "25% OFF", badge "Verified", title
  "Spring Sale — 25% off all annual plans", description "Applies to first-year billing
  on any annual plan. Stack with student pricing.", code "SPRING25", CTA
  "Redeem at checkout", expiry 14 days out, terms one sentence. Looks sellable the
  second it is inserted.

## Proposed attributes & options
Follow the established object-grouped pattern (`unit`/`tiers`/`styles` style from
`pricing-slider`). All style objects use the shared shapes (Device-responsive sizes,
`{type, color, gradient}` backgrounds, BoxControl radius/padding, ShadowControl arrays,
Typography objects).

**`deal`** (object)
- `discount`: { `enabled`, `text` ("25% OFF"), `subText` ("Limited time") }
- `title`, `description`
- `badge`: { `enabled`, `text` ("Verified"), `icon` ('check'|'fire'|'star'|'none') }
- `brand`: { `showLogo`, `logoId`, `logoUrl`, `logoAlt`, `name`, `showName` }

**`code`** (object)
- `value` ("SPRING25")
- `mode`: 'copy' | 'reveal' | 'none' (deal-only box, CTA still shows)
- `copyLabel` ("Copy"), `copiedLabel` ("Copied!"), `showCopyIcon`
- `revealLabel` ("Click to Reveal Code"), `revealCopiesCode`, `revealOpensCta`
- `uppercase`, `prefixText` ("Use code:")

**`cta`** (object)
- `enabled`, `text` ("Redeem at checkout"), `url`, `isNewTab`
- `rel` ("nofollow sponsored" default — affiliate-friendly)
- `clickCopiesCode` (copy code when CTA clicked)
- `icon` ('arrow'|'external'|'tag'|'none')

**`expiry`** (object)
- `enabled`, `mode`: 'countdown' | 'date' | 'text'
- `dateTime` (ISO string), `text` ("Ends Sunday")
- `countdown`: { `showDays`, `showSeconds`, `labels`: { `days`, `hours`, `minutes`, `seconds` } }
- `onExpire`: 'showExpired' | 'hideBlock' | 'keepVisible', `expiredText` ("Deal expired")
- `prefixLabel` ("Hurry — offer ends in:")

**`terms`** (object)
- `enabled`, `label` ("Terms & Conditions"), `content` (RichText string), `defaultOpen`

**`layout`** (object)
- `preset`: 'ticket' | 'card' | 'strip' | 'minimal'
- `notches`: { `enabled`, `color` } (page-bg blend control)
- `stubPosition`: 'left' | 'right' | 'top'
- `stubWidth` (Device), `contentWidth` (Device), `align`, `gap` (Device), `stackOn`

**`styles`** (object — one key per visual region, same shapes as `pricing-slider.styles`)
- `container`: width (Device), bg, border, radius, shadow, hoverShadow, padding (Device)
- `stub`: bg ({type,color,gradient} — default the indigo→violet gradient), perforation
  { color, style ('dashed'|'dotted'), width }
- `discountText`: typo (Device), color, subTextTypo, subTextColor
- `badge`: typo, bg, color, radius, padding
- `title`: typo (Device), color
- `description`: typo (Device), color
- `brandLogo`: size (Device), radius, bg
- `codeChip`: typo, color, bg, border (dashed default), radius, padding,
  successBg, successColor
- `copyBtn`: typo, color, bg, hoverColor, hoverBg, radius, padding
- `revealOverlay`: bg ({type,color,gradient}), color, typo
- `ctaBtn`: typo, color, bg, hoverColor, hoverBg, border, radius, padding, shadow,
  hoverShadow, fullWidth
- `countdown`: digitTypo (Device), digitColor, digitBg, digitRadius, digitPadding,
  labelTypo, labelColor, separatorColor, prefixTypo, prefixColor, expiredColor
- `termsStyle`: labelTypo, labelColor, contentTypo, contentColor, dividerColor

## Editor controls
**General tab** (panels, `PanelBody` order):
1. **Deal Content** — discount text/subtext toggles + inputs, title/description (also
   inline-editable RichText in canvas), badge toggle/text/icon BtnGroup, brand logo
   MediaUpload + name.
2. **Coupon Code** — code input, mode BtnGroup (Copy / Reveal / None), labels
   (copy/copied/reveal/prefix), reveal behaviors (copies code, opens CTA), uppercase toggle.
3. **Call to Action** — enable, text, URL + new-tab, rel select (None / nofollow /
   nofollow sponsored), click-copies-code toggle, icon BtnGroup.
4. **Expiry & Countdown** — enable, mode BtnGroup, date-time picker
   (`DateTimePicker` from `@wordpress/components`), unit labels, show days/seconds
   toggles, on-expire behavior BtnGroup, expired text.
5. **Terms** — enable, label, content textarea, default-open toggle.
6. **Layout** — preset BtnGroup (Ticket/Card/Strip/Minimal), stub position, notches
   toggle + color, stub width / gap / content width (Device), align, stackOn.

**Style tab** (panels): Container · Discount Stub & Perforation · Badge ·
Title & Description · Brand Logo · Code Chip & Copy Button · Reveal Overlay ·
CTA Button · Countdown · Terms. Each composed from the shared bpl-tools controls
(below), with Device-responsive typo/spacing exactly as in
`src/pricing-slider/Components/Settings/StyleTab.js`.

## Frontend markup outline
`render.php` stays a thin shim identical in shape to `src/pricing-slider/render.php`
(~0.5 KB): `get_block_wrapper_attributes()`, `wp_unique_id('bptbCouponBox-')`,
`data-attributes` JSON, `data-pipecheck` from `bptbIsPremium()`. `view.js` hydrates a
shared `<CouponBox attributes={...}/>` React component (also used by `Edit.js`).

```
.bptb-coupon-box.preset-ticket
├─ .bptb-cb-stub                  (accent gradient; perforation + notches)
│   ├─ .bptb-cb-brand-logo
│   ├─ .bptb-cb-discount          ("25% OFF")
│   └─ .bptb-cb-discount-sub      ("Limited time")
└─ .bptb-cb-body
    ├─ .bptb-cb-badge             ("Verified" pill + icon)
    ├─ h3.bptb-cb-title
    ├─ p.bptb-cb-desc
    ├─ .bptb-cb-code-row
    │   ├─ .bptb-cb-code-chip     (dashed; <button> for a11y; aria-live "Copied!")
    │   │   └─ .bptb-cb-reveal-overlay   (mode=reveal; peels on click)
    │   └─ button.bptb-cb-copy-btn
    ├─ a.bptb-cb-cta              (rel from attrs)
    ├─ .bptb-cb-countdown         (prefix + digit groups D:H:M:S, aria-live polite)
    └─ details.bptb-cb-terms      (summary label + small-print)
```

Accessibility: code chip and copy button are real `<button>`s; copied state announced
via `aria-live`; countdown container `aria-live="polite"` with throttled announcements;
terms uses native `<details>/<summary>`. Clipboard uses `navigator.clipboard.writeText`
with a hidden-textarea `execCommand` fallback.

## bpl-tools controls to reuse
Imported from the sibling `bpl-tools` package (paths as in
`src/pricing-slider/Components/Settings/`):
- `bpl-tools/Components`: `BtnGroup`, `ColorControl`, `Device`, `Label`, `Background`,
  `BoxControl`, `ShadowControl`, `Typography`
- `bpl-tools/Components/Deprecated`: `BorderControl`
- `bpl-tools/utils/functions`: `updateData` (with `immer` `produce`, per convention)
- `bpl-tools/utils/options`: `pxUnit`, `emUnit`, `remUnit`, `perUnit`
- WP core: `DateTimePicker`, `MediaUpload`/`MediaUploadCheck`, `RichText`,
  `__experimentalLinkControl` (or plain URL `TextControl`, matching existing CTA panels)
- New per-block `utils/icons.js` exporting `couponBoxIcon` (ticket glyph) + small UI
  icons (scissors, copy, fire, tag), following `pricing-slider/utils/icons.js`.

## Acceptance criteria
- [ ] Registered **Pro-only**: added to the `$pro_blocks` map inside the
      `if ( BPTB_HAS_PRO && bptbIsPremium() )` guard in `index.php`; respects the
      disabled-blocks check; never registered for free installs.
- [ ] `block.json` description ≤110 chars. Use:
      `"Coupon and deal box with click-to-copy code, reveal mode, expiry countdown, and affiliate CTA."` (95 chars).
- [ ] Free-package authored PHP stays lean: only the ~0.5 KB `render.php` shim is added
      (authored PHP currently ~31.9 KB of the 50 KB budget); all logic in JS.
- [ ] Inserting the block with zero configuration shows the polished default ticket
      (gradient stub, notches, SPRING25 chip, live countdown, CTA) — it sells itself.
- [ ] Copy mode: clicking chip/copy button copies the code and shows "Copied!" feedback
      in editor preview and frontend.
- [ ] Reveal mode: overlay peels on click, copies the code, and (when enabled) opens the
      CTA URL in a new tab.
- [ ] Countdown ticks live, honors show-days/seconds and labels, and applies the
      configured on-expire behavior.
- [ ] All four layout presets, terms disclosure, brand logo, rel control, and every
      Style-tab panel listed above are implemented with Device-responsive controls.
- [ ] `save: () => null` dynamic block; frontend hydrated by `view.js` from
      `data-attributes`, matching the `pricing-slider` pattern.
- [ ] readme.txt changelog updated when the block ships.
