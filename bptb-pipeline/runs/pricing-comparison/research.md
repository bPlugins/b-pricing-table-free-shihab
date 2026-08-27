# Research: Pricing Comparison Table

## Selected block
- **Name:** Pricing Comparison Table
- **Slug:** `bptb/pricing-comparison`
- **Purpose:** A side-by-side plan comparison (feature matrix) table — rows are
  features organized into collapsible groups with tooltips, columns are plans
  with price, badge and CTA — with a sticky plan header, one highlighted plan,
  and a mobile plan-selector. Built for SaaS/hosting/membership "Compare plans"
  sections.
- **block.json description (104 chars, ≤110):**
  `Side-by-side plan comparison table with sticky header, feature groups, tooltips, and a highlighted plan.`

## Why this one now
1. **It is the proven Pro-tier upsell in this exact niche.** Easy Pricing
   Tables — the market-leading Gutenberg pricing plugin — lists "Comparison
   Tables" as a headline *Premium* feature alongside pricing toggles
   ([fatcatapps.com/easypricingtables/pricing](https://fatcatapps.com/easypricingtables/pricing/),
   [wordpress.org/plugins/easy-pricing-tables](https://wordpress.org/plugins/easy-pricing-tables/)).
   Free users of b-pricing-table who build a real pricing page hit this wall
   immediately: cards answer "what does it cost?", but only a matrix answers
   "which plan should I pick?".
2. **It is the documented conversion pattern.** Modern SaaS pricing-page
   guides converge on the same anatomy: feature comparison matrix with sticky
   plan headers, grouped/expandable feature sections, and tooltips
   ([Webstacks — SaaS Pricing Page Design](https://www.webstacks.com/blog/saas-pricing-page-design),
   [PipelineRoad — SaaS Pricing Page Best Practices](https://pipelineroad.com/agency/blog/saas-pricing-page-best-practices)).
   PipelineRoad cites a 2025 ConvertKit case study where comparison tables
   increased conversion by 18% by reducing decision anxiety. That stat is the
   sales pitch for the Pro tier in one line.
3. **Standalone demand is validated.** Whole plugins (e.g.
   [RioVizual](https://en-gb.wordpress.org/plugins/riovizual/),
   [WBD Pricing Tables](https://wordpress.org/plugins/wbd-pricing-tables/))
   exist primarily to sell comparison/pricing tables.
4. **No internal overlap.** The free base block already ships pricing cards
   and a 3-cycle (monthly/annual/lifetime) switcher, so the other obvious
   candidate — a standalone toggle — would cannibalize the free block. The
   comparison matrix is complementary: same plans, deeper detail, and it can
   reuse the base block's cycle concept so the two blocks feel like one
   system. It beats `price-list` (different audience, weaker upsell) and
   `pricing-slider` (slick but niche) on breadth of demand this run.

## Target use cases
- SaaS / app "Compare all features" section under the pricing cards.
- Web hosting / domain / email plan grids (the classic check/cross matrix).
- Membership and LMS sites comparing tier entitlements.
- Agencies comparing service packages (Basic / Growth / Enterprise scopes).
- Product vendors comparing Free vs Pro vs Agency licenses (dogfooding: the
  plugin's own pricing page is a demo).

## Design direction
Modern, airy SaaS look that matches the base block's defaults (Manrope, soft
shadows, rounded cards) so the two blocks read as one family.

- **Palette (defaults):**
  - Surface: `#ffffff`; table container border `#e5e7eb`; zebra row `#f9fafb`
  - Text: headings `#111827`, body/cells `#374151`, muted `#6b7280`
  - Check icon `#10b981` on `#d1fae5` pill; cross/dash `#9ca3af`
  - Highlighted plan: header gradient `#4f46e5 → #7c3aed` (indigo→violet),
    column wash `rgba(79,70,229,0.06)`, 2px ring `#4f46e5`, badge
    `"RECOMMENDED"` white-on-gradient
  - CTA buttons: `#2563eb` bg / `#1d4ed8` hover (matches base block);
    highlighted plan CTA inverts to white bg / `#4f46e5` text
- **Typography:** Manrope. Plan name 700/18px; price 800/32px with 500/14px
  `#6b7280` period; group header 700/13px uppercase +0.05em letter-spacing;
  feature label 500/15px; cell text 500/14px.
- **Layout:** First column (feature labels) ~30% width, left-aligned; plan
  columns equal width, center-aligned. Generous 16px cell padding, 12px
  container radius, soft shadow `0 10px 30px #6e8faf26`. Group header rows
  span full width on a `#f3f4f6` band with an optional chevron.
- **Key interactions (the "wants Pro" moments):**
  1. **Sticky plan header** — plan name + price + mini CTA stay pinned while
     scrolling long matrices (CSS `position: sticky` + a compact state class
     toggled by view.js).
  2. **Collapsible feature groups** — chevron expands/collapses each category;
     optional "expand all".
  3. **Feature tooltips** — "i" icon next to feature labels reveals a styled
     tooltip on hover/focus.
  4. **Row + column hover highlight** — hovering a cell washes its row and
     column for scannability.
  5. **Mobile plan-selector** — below the tablet breakpoint the matrix
     collapses to 2 columns, each topped by a plan dropdown (the pattern the
     CRO guides recommend over horizontal scroll); alternative modes:
     horizontal scroll or stacked accordion.
- **Default sample content:** 3 plans (Basic $9 / Growth $29 highlighted /
  Enterprise $99, monthly+yearly), 3 groups ("Core features", "Collaboration",
  "Support & security"), 4 rows each, mixing check / cross / text values
  ("5 projects", "Unlimited", "Priority") and 2 tooltips — so it sells itself
  on insert.

## Proposed attributes & options
Grouped; all responsive values follow the plugin's `{desktop, tablet, mobile}`
object shape and styles use the same typo/spacing/shadow object shapes as the
base block so bpl-tools controls drop in unchanged.

**Plans (`plans: []`)**
- `name`, `description` (short subline)
- `badge` `{ enabled, text }` (e.g. RECOMMENDED)
- `prices` `{ monthly: {amount,label}, annual: {...}, lifetime: {...} }` — same
  shape as the base block's `prices`
- `priceCurrency`, `period`, `customPriceText` (e.g. "Let's talk" for
  Enterprise; overrides amount when set)
- `button` `{ label, link, isNewTab, icon, enabled }`
- `isHighlighted` (one plan), `accentColor` (per-plan override)
- `isCustomStyle` + per-plan `colors` override object (mirrors base pattern)

**Billing cycles (`cycles: []`, `enableCycles`)**
- Reuses the base block's cycles shape: `isEnabled, cycle, label, isDefault,
  hasDiscount, discountText` per cycle; `enableCycles` toggles the switcher row

**Feature matrix (`featureGroups: []`)**
- Group: `{ label, icon (optional svg), isCollapsible, isOpenByDefault,
  rows: [] }`
- Row: `{ label, tooltip (text, shown when non-empty), values: [] }` —
  `values[i]` maps to `plans[i]`
- Value: `{ type: 'check' | 'cross' | 'dash' | 'text' | 'textWithCheck',
  text }`
- `showGroupHeaders`, `expandAllButton` (bool)

**Table behavior (`tableOptions`)**
- `stickyHeader` (bool), `stickyOffset` (px, for fixed site headers)
- `rowHover` (bool), `columnHover` (bool), `zebraStripes` (bool)
- `mobileMode`: `'selector' | 'scroll' | 'accordion'`; `mobileVisiblePlans`
  (1–2); `mobileBreakpoint`
- `footerCtaRow` (bool — repeat CTA buttons under the last row)
- `firstColumnWidth` (responsive unit), `cellAlign`, `firstColAlign`

**Styles (`styles` object, same conventions as base block)**
- Container: `backgroundColor`, `border`, `radius`, `shadow`, `padding`
  (responsive), `width`
- Header (plan row): `bg`, `nameTypo`, `nameColor`, `desTypo`, `desColor`,
  `priceTypo` (currency/amount/period split like the base block),
  `priceColor`, `periodColor`, `padding`, `stickyShadow`, `stickyBg`
- Highlighted plan: `gradient` (Gradient object), `columnWash`, `ringColor`,
  `ringWidth`, `badgeBg`, `badgeColor`, `badgeTypo`, `badgeRadius`, `scale`
- Cells: `typo`, `color`, `padding` (responsive), `rowBorder`
  `{color,width,style}`, `zebraColor`, `hoverWash`, `textValueTypo`
- Check/cross icons: `checkIcon` (IconControl), `checkColor`, `checkBg`,
  `checkSize`, `crossIcon`, `crossColor`, `crossSize`, `dashColor`
- Group rows: `bg`, `typo`, `color`, `padding`, `chevronColor`, `iconSize`
- Tooltips: `bg`, `color`, `typo`, `radius`, `maxWidth`, `triggerColor`
- Feature labels (first column): `typo`, `color`, `tooltipIconSize`
- Buttons: full set mirroring the base block's `buttonStyle` (typo, colors,
  hover colors, padding, radius, border, shadow, icon size/gap) + a separate
  `highlightedButtonStyle`
- Cycle switcher: reuse the base block's `cyclesStyle` shape
- `textAlign`, `align` support (`wide`, `full`)

## Editor controls
**General tab**
1. **Plans** — bpl-tools `ItemsPanel`/`SortableControl` list: add/remove/
   reorder/duplicate plans; per-plan fields (name, description, badge, prices
   per cycle, custom price text, button, highlight toggle, accent color).
2. **Billing Cycles** — enable switcher; per-cycle enable/label/default/
   discount text (mirrors base block panel).
3. **Feature Groups & Rows** — nested sortable panel: groups (label, icon,
   collapsible, open-by-default) → rows (label, tooltip, per-plan value type
   `BtnGroup`: check/cross/dash/text + text input).
4. **Table Layout** — first column width (`Device` + `UnitControl`), cell
   alignment, zebra stripes, row/column hover, footer CTA row.
5. **Sticky & Mobile** — sticky header toggle + offset; mobile mode
   (`BtnGroup`: Selector/Scroll/Accordion), visible plans on mobile,
   breakpoint.

**Style tab**
1. Table Container (bg, border, radius, shadow, padding, width)
2. Plan Header (typography set, colors, padding, sticky bg/shadow)
3. Highlighted Plan (gradient, ring, wash, badge, scale)
4. Feature Cells (typo, colors, padding, row borders, zebra, hover wash)
5. Check/Cross Icons (icons, colors, sizes, pill bg)
6. Group Rows (bg, typo, chevron)
7. Tooltips (bg, color, typo, radius, max width)
8. Buttons (normal + highlighted sets)
9. Cycle Switcher (reuse base `cyclesStyle` controls)

Pro gating in-editor follows the house pattern: the block is only registered
for Pro, but controls shared with future free surfaces use `BControlPro` and
the `bptbpipecheck` global, with `AboutProModal` for upsell affordances.

## Frontend markup outline
Thin dynamic block — `render.php` only prints a wrapper and the attributes
payload; all rendering/interaction lives in `view.js` (React, same pattern as
the base block's `render.php` + `Frontend/PricingTable.js`):

```html
<div <?php echo get_block_wrapper_attributes(); ?> id="bptbPricingComparison-<?php echo esc_attr( $uid ); ?>">
  <script type="application/json" class="bptb-comparison-attrs">{...attributes JSON...}</script>
</div>
```

view.js hydrates into:

```
.bptb-comparison
  .bptb-comparison-cycles          (optional switcher, reused styling)
  .bptb-comparison-table[role=table]
    .bptb-comparison-head (sticky) (plan cells: badge, name, desc, price, CTA)
    .bptb-comparison-body
      .bptb-group-row (button, aria-expanded)
      .bptb-feature-row
        .bptb-feature-label (+ tooltip trigger, aria-describedby)
        .bptb-cell[data-plan] (check pill | cross | dash | text)
    .bptb-comparison-footer        (optional repeated CTA row)
  .bptb-mobile-plan-selects        (selector mode, < breakpoint)
```

Accessibility: real table semantics via ARIA roles, keyboard-focusable group
toggles and tooltip triggers, `prefers-reduced-motion` respected for the
collapse animation.

## bpl-tools controls to reuse
From `wp-content/plugins/bpl-tools` (imported relatively, as the base block
does): `ItemsPanel`, `SortableControl`, `ColorControl`, `ColorsControl`,
`Gradient`, `Background`/`SolidBackground`, `Typography`, `BoxControl`,
`Dimension`, `Device`, `Label`, `HelpPanel`, `BtnGroup`/`BButtonGroup`,
`IconControl` + `IconLibrary`, `ShadowControl`, `SeparatorControl`,
`BplBlockPreview`; ProControls: `BControlPro`, `AboutProModal`, `PremiumPanel`;
utils: `updateData`, `pxUnit`/`emUnit`/`perUnit`/`remUnit`, `utils/icons`.
Plugin-local reuse: `utils/function.js` (`updateStyle`), `utils/options.js`
patterns, `Components/Common/Theme/PricingCycles.js` concepts for the
switcher, and the `Style.js` CSS-generation approach.

## Pro-gating notes
- Register only inside the existing guard in `index.php`
  (`BPTBPlugin::onInit`): add `'pricing-comparison' => 'bptb/pricing-comparison'`
  to the `$pro_blocks` map — never registered without
  `BPTB_HAS_PRO && bptbIsPremium()`, and respects the `bptbDisabledBlocks`
  option.
- Editor Pro state comes from the `bptbpipecheck` inline global (already
  printed by `bptbEnqueueBlockEditorAssets`).
- The free package's authored PHP must stay under 50 KB total: `render.php`
  is a ~20-line wrapper-and-JSON shim; zero new PHP classes/files beyond the
  block's build dir.

## Acceptance criteria
1. Block registers ONLY when `BPTB_HAS_PRO && bptbIsPremium()` (entry in the
   `$pro_blocks` map); absent from the inserter in the free build.
2. `block.json` description is the 104-char line above (≤ 110 chars).
3. Free-shipped authored PHP total remains under 50 KB (new `render.php` is a
   thin wrapper; no other PHP added).
4. Inserting the block with defaults renders the polished 3-plan/3-group
   sample (highlighted Growth plan, gradient header, check pills) with no
   configuration — it must look premium instantly.
5. Sticky header, collapsible groups, tooltips, row/column hover, zebra,
   footer CTA row, and all three mobile modes work on the frontend and
   degrade gracefully (no horizontal scroll in selector mode).
6. Billing-cycle switcher updates all plan prices and shows discount badges,
   matching the base block's behavior.
7. Every attribute listed above is exposed through the General/Style tabs
   using the bpl-tools controls named, with responsive (`Device`) support
   where specified.
8. `readme.txt` changelog updated by the builder per project convention.
