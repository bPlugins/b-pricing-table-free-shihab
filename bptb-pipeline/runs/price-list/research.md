# Research: Price List / Menu

## Selected block
- **Name:** Price List
- **Slug:** `bptb/price-list`
- **Purpose:** An elegant, filterable list of services/dishes/items — name,
  dotted leader, price (with optional sale price), description, optional image
  and badge — organized into categories with slick filter tabs. Built for
  restaurants, salons, spas, barbers, freelancers, repair shops and every
  local-business "our prices" page.
- **block.json description (104 chars, ≤110):**
  `Elegant price list / menu with dotted leaders, images, badges, and category tabs for service businesses.`

## Why this one now
1. **The gate is already proven by the market leader.** Elementor ships its
   native Price List widget **only in Elementor Pro**
   ([elementor.com/help/price-list-widget-pro](https://elementor.com/help/price-list-widget-pro/))
   — the largest page-builder vendor decided this exact element is worth a paid
   upgrade. Mirroring that gate inside a pricing-focused block plugin is a
   straight conversion play: a free b-pricing-table user with a salon or
   restaurant site has *zero* usable block today (SaaS cards don't work for a
   menu) and sees the Pro block as the only path.
2. **Standalone demand is validated, with a working monetization model.**
   [Stylish Price List](https://wordpress.org/plugins/stylish-price-list/) is an
   entire plugin built on this one element (3,000+ active installs, 4.7★) and
   monetizes by capping free items and selling premium templates + category
   tabs to "spas, salons, restaurants … 50+ other industries". Every major
   suite ships the widget too — [Getwid](https://motopress.com/blog/getwid-wordpress-blocks-price-list-gutenberg-block/),
   [SeedProd](https://www.seedprod.com/wordpress-restaurant-menu-plugins/),
   [Ultimate Addons for Elementor](https://ultimateelementor.com/widgets/price-list/),
   [Stratum](https://motopress.com/blog/price-menu-price-list-elementor-widgets/) —
   so users actively search for it; this plugin currently loses that search
   intent despite literally carrying `"price list"` in its block.json keywords.
3. **It expands the addressable market instead of deepening one niche.** The
   base block + the just-shipped `pricing-comparison` both serve SaaS-style
   plan pages. `price-list` opens the much larger local-business/services
   segment (restaurants, beauty, trades) with an M-complexity build. The
   alternative P1, `pricing-slider`, is L-complexity and competes with
   entrenched calculator-builder plugins
   ([Cost Calculator Builder](https://wordpress.org/plugins/cost-calculator-builder/),
   [Stylish Cost Calculator](https://wordpress.org/plugins/stylish-cost-calculator/))
   whose value is forms/lead-gen, not display — weaker fit and weaker
   win-probability this run.
4. **No internal overlap.** Nothing in `bptb/pricing-table` or
   `bptb/pricing-comparison` renders item-rows with leaders, images, or
   category filtering. Complementary, not cannibalizing.

## Target use cases
- Restaurant / café / bar menus (dishes with images, "Chef's pick" badges,
  category tabs: Starters / Mains / Desserts / Drinks).
- Salon, spa, barber and nail-studio service lists (duration suffix "/60 min",
  "Popular" badges).
- Freelancer / agency à-la-carte service rates ("Logo design — $450",
  "/project", "/hr" suffixes).
- Repair shops, garages, pet groomers, tutors, photographers — any
  "services & prices" page.
- Sale/seasonal pricing: old price struck through next to the new price.

## Design direction
A deliberate aesthetic departure from the SaaS-blue base block: warm,
editorial, "boutique menu" — the kind of look free users screenshot and ask
for. Ships with **4 layout presets** so it sells itself on insert:

- **Presets (`layout.preset`):** `classic` (name … leader … price, the default),
  `card` (image left, soft card per item), `minimal` (no leader, price
  right-aligned, hairline dividers), `elegant` (serif names, centered category
  headings, gold accents).
- **Palette (defaults):**
  - Surface `#fffdf8` (warm paper) on container; item card surface `#ffffff`
  - Ink: item name `#1c1917`, description `#78716c`, category heading `#44403c`
  - Accent / price `#b45309` (amber-700); badge bg `#b45309`, badge text `#fff`
  - Leader dots `#d6d3d1`; dividers `#e7e5e4`; sale old-price `#a8a29e`
    struck through, sale new-price `#b91c1c`
  - Active tab: bg `#1c1917`, text `#fffdf8`, pill radius; inactive tab text
    `#78716c` on transparent
- **Typography:** Item name Manrope 700/18px (preset `elegant` switches names
  and category headings to a serif via the existing Google-fonts Typography
  control); price Manrope 800/18px in accent; description 400/14px;
  category heading 700/13px uppercase +0.08em letter-spacing with short
  accent underline; tabs 600/14px.
- **Layout:** 1-column default, responsive `columns` up to 3; 28px row gap;
  image 64px rounded-xl (circle option) left of text in `card`/`classic+image`;
  leader is a flex-grow dotted border-bottom baseline-aligned between name and
  price; container optional border `#e7e5e4`, radius 16px, soft shadow
  `0 10px 30px #6e8faf1f`, padding 40/32px.
- **Key interactions (the "wants Pro" moments):**
  1. **Category filter tabs** — pill tabs above the list filter items with a
     fade/slide animation (the headline feature; Stylish Price List sells
     exactly this). Optional "All" tab.
  2. **Hover lift** — item row/card lifts with shadow + image subtle zoom;
     whole item optionally links out.
  3. **Sale price** — struck-through old price animates in next to the new
     price; per-item toggle.
  4. **Badges** — per-item pill ("Popular", "New", "Chef's pick") with per-item
     color override.
  5. **Image lightbox-free zoom** — image scales on hover (CSS only,
     `prefers-reduced-motion` respected).
- **Default sample content:** 2 categories ("Hair & Styling", "Spa & Massage"),
  4 items each — e.g. "Signature Cut & Finish — $45" (Popular badge, image),
  "Balayage — ~~$160~~ $120" (sale), "Deep Tissue Massage — $85 /60 min",
  "Hot Stone Ritual — $110" — tabs enabled, classic preset. Polished with zero
  configuration.

## Proposed attributes & options
All responsive values use the plugin's `{desktop, tablet, mobile}` shape;
typo/spacing/shadow/border objects match the base block so bpl-tools controls
drop in unchanged.

**Categories (`categories: []`)**
- `{ id, label, description (optional subline), icon (optional svg) }`
- `showCategoryHeadings` (bool) — render headings inside the list (in addition
  to / instead of tabs)

**Items (`items: []`)**
- `name`, `description`
- `categoryId` (maps to `categories`)
- `price` (number|string), `priceCurrency` (default `$`), `pricePrefix`
  (e.g. "from"), `priceSuffix` (e.g. "/hr", "/60 min")
- `salePrice` `{ enabled, amount }` (old price struck through)
- `image` `{ enabled, url, alt, id }`
- `badge` `{ enabled, text, bg, color }` (per-item override of global badge
  style)
- `link` `{ enabled, url, isNewTab }` (whole item clickable)
- `isHighlighted` (accent ring/wash on one or more items)
- `isVisible` (quickly hide without deleting — "sold out" workflow)

**Layout (`layout`)**
- `preset`: `'classic' | 'card' | 'minimal' | 'elegant'`
- `columns` (responsive 1–3), `rowGap`, `columnGap` (responsive)
- `leader`: `{ style: 'dotted' | 'dashed' | 'solid' | 'none', color,
  thickness, gap }`
- `imagePosition`: `'left' | 'right' | 'top'`; `imageSize` (responsive);
  `imageShape`: `'rounded' | 'circle' | 'square'`
- `pricePosition`: `'inline' | 'under'` (mobile auto-falls back to `under`
  via `mobilePriceUnder` bool)
- `showDescriptions`, `showImages`, `showDividers` (bools)
- `textAlign`

**Tabs (`tabs`)**
- `enabled` (bool), `showAllTab` (bool), `allTabLabel` (default "All")
- `alignment`: `'left' | 'center' | 'right'`
- `animation`: `'fade' | 'slide' | 'none'`
- `defaultCategory` (id or `all`)
- `style`: `'pills' | 'underline' | 'buttons'`

**Header (`header`)**
- `enabled`, `title`, `subtitle` (optional list title block above tabs)

**Styles (`styles` object, base-block conventions)**
- Container: `backgroundColor` (Background/solid+gradient), `border`,
  `radius`, `shadow`, `padding` (responsive), `width`
- Item: `bg` (card presets), `hoverBg`, `radius`, `padding` (responsive),
  `shadow`, `hoverShadow`, `hoverLift` (bool), `divider {color,width,style}`
- Name: `typo`, `color`, `hoverColor`, `margin`
- Description: `typo`, `color`, `margin`
- Price: `typo`, `color`, `prefixSuffixTypo`, `prefixSuffixColor`
- Sale: `oldTypo`, `oldColor`, `newColor`, `gap`
- Leader: `color`, `thickness`, `bottomOffset`
- Image: `size` (responsive), `radius`, `border`, `hoverZoom` (bool)
- Badge: `typo`, `bg`, `color`, `radius`, `padding`, `position`
  (`'inline' | 'onImage'`)
- Highlighted item: `ringColor`, `ringWidth`, `wash`
- Category headings: `typo`, `color`, `accentColor` (underline), `margin`,
  `align`
- Tabs: normal `{typo, color, bg}`, active `{typo, color, bg, shadow}`,
  `radius`, `padding`, `gap`, `margin`
- Header: `titleTypo`, `titleColor`, `subtitleTypo`, `subtitleColor`, `align`,
  `margin`
- `align` support (`wide`, `full`)

## Editor controls
**General tab**
1. **Items** — bpl-tools `ItemsPanel`/`SortableControl`: add/remove/reorder/
   duplicate items; per-item fields (name, description, category select,
   price + currency + prefix/suffix, sale toggle + amount, image MediaUpload,
   badge toggle + text + colors, link, highlight, visibility).
2. **Categories** — sortable list (label, description, icon); toggle category
   headings in-list.
3. **Layout** — preset `BtnGroup` (Classic/Card/Minimal/Elegant), columns
   (`Device`), leader style/none, image position/size/shape, price position,
   show/hide descriptions, images, dividers.
4. **Filter Tabs** — enable, All-tab + label, alignment, tab style, animation,
   default category.
5. **Header** — enable, title, subtitle.

**Style tab**
1. Container (bg, border, radius, shadow, padding, width)
2. Items (card bg/hover, padding, radius, shadow, lift, dividers)
3. Name & Description (typography sets, colors, margins)
4. Price & Sale (typo, colors, prefix/suffix, sale styling)
5. Leader (style, color, thickness, offset)
6. Image (size, radius, border, hover zoom)
7. Badge (typo, colors, radius, padding, position)
8. Category Headings (typo, colors, accent underline)
9. Filter Tabs (normal/active sets, radius, padding, gap)
10. Header (title/subtitle typo + colors)

Pro gating in-editor follows the house pattern: block registered only for Pro;
shared controls use `BControlPro` + the `bptbpipecheck` global with
`AboutProModal` for upsell affordances.

## Frontend markup outline
Thin dynamic block — `render.php` prints only a wrapper and the attributes
payload (same shim pattern as `pricing-comparison`); all rendering and the tab
filter live in `view.js`:

```html
<div <?php echo get_block_wrapper_attributes(); ?> id="bptbPriceList-<?php echo esc_attr( $uid ); ?>">
  <script type="application/json" class="bptb-price-list-attrs">{...attributes JSON...}</script>
</div>
```

view.js hydrates into:

```
.bptb-price-list[data-preset]
  .bptb-pl-header                  (optional title/subtitle)
  .bptb-pl-tabs[role=tablist]      (pill buttons, aria-selected)
  .bptb-pl-body
    .bptb-pl-category              (optional heading band)
    .bptb-pl-item[data-category]   (a.wrapper when linked)
      .bptb-pl-media               (img, optional badge.onImage)
      .bptb-pl-text
        .bptb-pl-titleRow
          .bptb-pl-name (+ .bptb-pl-badge)
          .bptb-pl-leader
          .bptb-pl-price (.old struck, .new, .prefix/.suffix)
        .bptb-pl-desc
```

Accessibility: tabs use `role="tablist"/tab` with keyboard arrow navigation;
filtering toggles `hidden` (not display hacks) so screen readers track state;
images require alt text; `prefers-reduced-motion` disables fade/zoom/lift.

## bpl-tools controls to reuse
From `wp-content/plugins/bpl-tools` (imported as the base block and
`pricing-comparison` do, with the block-local `utils/bpl-tools` alias):
`ItemsPanel`, `SortableControl`, `ColorControl`, `ColorsControl`, `Gradient`,
`Background`/`SolidBackground`, `Typography`, `BoxControl`, `Dimension`,
`Device`, `Label`, `BtnGroup`/`BButtonGroup`, `IconControl` + `IconLibrary`,
`ShadowControl`, `SeparatorControl`, `BplBlockPreview`; ProControls:
`BControlPro`, `AboutProModal`, `PremiumPanel`; utils: `updateData`,
`pxUnit`/`emUnit`/`perUnit`/`remUnit`, `utils/icons`. WordPress `MediaUpload`/
`MediaUploadCheck` for item images. Plugin-local reuse: `utils/function.js`
(`updateStyle`), `utils/options.js` patterns, and the `Style.js`
CSS-generation approach from `src/pricing-comparison/Components/Style.js`.

## Pro-gating notes
- Register only inside the existing guard in `index.php`
  (`BPTBPlugin::onInit`): add `'price-list' => 'bptb/price-list'` to the
  `$pro_blocks` map — never registered without
  `BPTB_HAS_PRO && bptbIsPremium()`, and it must respect the
  `bptbDisabledBlocks` option loop already in place.
- Editor Pro state comes from the `bptbpipecheck` inline global (already
  printed by `bptbEnqueueBlockEditorAssets`).
- The free package's authored PHP must stay under 50 KB total: `render.php` is
  a ~20-line wrapper-and-JSON shim; zero new PHP classes/files beyond the
  block's build dir.

## Acceptance criteria
1. Block registers ONLY when `BPTB_HAS_PRO && bptbIsPremium()` (entry in the
   `$pro_blocks` map); absent from the inserter in the free build.
2. `block.json` description is the 104-char line above (≤ 110 chars).
3. Free-shipped authored PHP total remains under 50 KB (new `render.php` is a
   thin wrapper; no other PHP added).
4. Inserting with defaults renders the polished 2-category salon/spa sample
   (tabs, dotted leaders, one badge, one sale price, one image) with no
   configuration — it must look premium instantly.
5. All four layout presets render correctly; category tabs filter with the
   chosen animation and keyboard navigation; sale price, badges, highlighted
   item, item links, hover lift and image zoom all work on the frontend and
   respect `prefers-reduced-motion`.
6. Responsive: columns collapse per `Device` settings; `pricePosition` falls
   back to `under` on mobile when enabled; no horizontal overflow at 320px.
7. Every attribute listed above is exposed through the General/Style tabs
   using the bpl-tools controls named, with responsive (`Device`) support
   where specified.
8. `readme.txt` changelog updated by the builder per project convention.
