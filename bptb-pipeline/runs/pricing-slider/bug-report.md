# Bug report: bptb/pricing-slider (Pricing Slider) — QA run 2026-06-12

Plugin: Pricing Table - Block v2.4.0 · Site: http://localhost:8882/ (WP 7.0, PHP 8.4, Studio/Playground)
Tester: pipeline QA agent (Phase 3). All commands below were actually executed; output quoted verbatim.

## 1. Automated check results

### 1.1 Build integrity — PASS
`npm run build` (plugin root):

```
webpack 5.99.9 compiled with 4 warnings in 7598 ms
```

0 errors; the 4 warnings are the pre-existing entrypoint-size warnings shared by all sibling blocks. `build/pricing-slider/` contains **all** expected bundles:

```
block.json  index.asset.php  index.css (82,043 B)  index.js (1,274,620 B)
index.js.LICENSE.txt  render.php (501 B)  view.asset.php  view.css (7,421 B)  view.js (24,171 B)
```

### 1.2 Registration & Pro gating — PASS
```
$ studio wp eval '...is_registered checks...'
SLIDER_OK | BASE_OK | COMP_OK | LIST_OK | premium=true | haspro=true
```
- `bptb/pricing-slider` registered; `bptb/pricing-table` (base), `bptb/pricing-comparison`, `bptb/price-list` all still registered — no regression.
- Code path verified in `index.php`: the block is added to the `$pro_blocks` map and registered **only** inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` — never in the free build.
- Disable-list path tested live (fixture set then removed):
```
option set → DISABLED_OK | base=OK → option cleaned → RESTORED_OK
```
  With `bptbDisabledBlocks = ["bptb/pricing-slider"]` the block is NOT registered while the base block stays registered; after deleting the option it is registered again.

### 1.3 PHP fatals / debug.log — PASS
`studio site set --debug-log` (already enabled), `debug.log` deleted, then: server render via `do_blocks`, editor page load, frontend page load. Afterwards:
```
ls: /Users/hayat/Studio/business-card/wp-content/debug.log: No such file or directory
```
No log file was created at all — zero new PHP notices/warnings/fatals.

Server render with default attributes:
```
LEN=18503  WRAPPER_OK  DATA_ATTRS_OK  PIPECHECK_OK  BASE_LEN=34064
<div class="wp-block-bptb-pricing-slider" id='bptbPricingSlider-1' data-attributes='{...18.5 KB JSON...}'
```
(An initial `UNIQUE_ID_MISSING` was a false alarm in my own regex — the id attribute uses single quotes; the id `bptbPricingSlider-1` is present, see snippet above.)

### 1.4 Editor + frontend enqueue (live curl checks) — PASS
Authenticated via `wp-login.php` cookie jar (`login_http=302`, `admin_http=200`). Temporary QA page (id 47) containing `bptb/pricing-slider` + `bptb/pricing-table`.

Frontend (`GET /?page_id=47`, 200, 127 KB):
```
pricing-slider/view.js?ver=f25455cfabd4e3ac1daf      ← view script enqueued
bptb-pricing-slider-style-inline-css                  ← view.css enqueued (inlined by WP, normal)
wrapper count: 2 (.wp-block-bptb-pricing-slider)
id='bptbPricingSlider-2'  data-attributes present
wp-block-bptb-pricing-table                           ← base block also rendered
```

Editor (`GET /wp-admin/post.php?post=47&action=edit`, 200, 825 KB):
```
pricing-slider/index.js?ver=1bc0ae9d039a96a4c5ec     ← editor script enqueued
pricing-slider/index.css?ver=1.0.0                    ← editor style enqueued
const bptbpipecheck =  true;                          ← Pro flag inline before base editor script
```

### 1.5 block.json description — PASS
```
desc: Interactive usage slider with live price calculation, tier breakpoints, billing toggle, and plan card.
desc_len: 102
```
**102 chars ≤ 110.** Name `bptb/pricing-slider`, title "Pricing Slider", textdomain `b-pricing-table`, apiVersion 3, render `file:./render.php`, all script/style handles wired.

### 1.6 Free-PHP budget — PASS
```
$ find ... -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c | tail -1
31906 total
```
**31,906 bytes < 50,000.** The new block adds only its 501-byte render shim (×2: src + build).

### 1.7 Attribute / options coverage — PASS
All 9 attribute groups from the brief are present in built block.json:
`unit, tiers, billing, priceFormat, card, slider, overflow, header, layout, styles`.
Settings shell verified in source: **8 General panels** (Unit & Slider, Pricing Tiers, Billing Toggle, Price Format, Plan Card, Enterprise/Overflow, Header, Layout) and **10 Style panels** (Container, Slider, Unit & Readout, Plan Card, Price, Tier Name & Features, CTA Button, Badge, Billing Toggle, Header) — matches the brief 1:1. No promised option missing.

Default content matches the brief exactly (verified from built block.json):
Starter ≤10 @ $5 · Growth ≤50 @ $4 + "Recommended" · Scale ≤200 @ $3 · 20% yearly discount · overflow "Need more than 200 seats?" / "Talk to sales".
Math sanity check (node, same formulas as renderer): 12 users → Growth, monthly **$48**, yearly **$460.80**, yearly-as-monthly **$38.40** — correct.

### 1.8 Cross-cutting / watch-list code review — PASS
- **Escaping**: `render.php` escapes via `esc_attr()` everywhere; all dynamic React output is text nodes (no `dangerouslySetInnerHTML` in the renderer); `Style.js` CSS wrapped in `escapeHTML()`.
- **i18n**: all user-facing fallback strings wrapped in `__()/sprintf()` with the `b-pricing-table` textdomain (incl. translator comments).
- **A11y**: native `<input type="range">` with `aria-label` + `aria-valuetext` ("12 users"; overflow announces the overflow title); switch has `role="switch"`/`aria-checked`; pills are a `radiogroup` with roving tabindex + arrow-key handler.
- **Reduced motion**: count-up checks `matchMedia('(prefers-reduced-motion: reduce)')` and snaps instantly; `style.scss` has a `prefers-reduced-motion` block killing card/thumb/toggle/CTA animations.
- **Pricing modes**: `perUnit`, `flat`, `basePlusUnit` all implemented; explicit yearly overrides win over the discount formula (`hasYearlyOverride`).
- **CTA params**: `?units=&cycle=` appended via `URL.searchParams`; correctly skipped for `#` anchors and for the overflow CTA.
- **Snap points**: parsed/deduped/sorted within [min,max]; slider remaps to stop indexes with one extra overflow stop; the number input snaps typed values to the nearest stop (`snapValue`).
- **Stacking/responsive**: `stack-tablet|mobile` classes emitted; corresponding grid-collapse CSS generated in `Style.js` under `tabBreakpoint`/`mobileBreakpoint` media queries; responsive `{desktop,tablet,mobile}` values used for width/gap/paddings.
- **Multiple instances**: id-scoped styles (`wp_unique_id`, incrementing ids confirmed: -1 server eval, -2 live page); view.js hydrates each `.wp-block-bptb-pricing-slider` independently.
- **readme.txt**: Stable tag 2.4.0 + full 2.4.0 changelog entry present. Dashboard `blocks.js` entry present (`status: "published"`, `isPremium: true`, new icon).

### 1.9 Fixtures cleaned
QA page deleted (`Success: Deleted post 47.`), `/tmp` cookie/html files removed, `bptbDisabledBlocks` option confirmed absent (`disable-option clean`), debug.log left clean.

## 2. Issues found

| # | Severity | Issue | Detail / suggested action |
|---|----------|-------|---------------------------|
| 1 | MINOR | `aria-live="polite"` may not announce tier changes | `renderCard()` sets `aria-live` on the card but also remounts it (`key={tierKey}`) on every tier change. Replacing a live region wholesale (rather than mutating its content) is announced inconsistently by screen readers. Cosmetic a11y nicety; the slider's own `aria-valuetext` still announces correctly. Suggestion for a future pass: keep a stable live region and swap children, or move `aria-live` to a persistent wrapper. |
| 2 | MINOR | Hit-area alignment at extreme track heights | The invisible native range is absolutely positioned with fixed offsets tuned for ~10 px tracks (builder watch-list item 1). Could not be exercised headlessly; covered by manual test row 20. Not a blocker — default and reasonable heights are aligned by construction. |
| 3 | MINOR (informational) | Editor entry bundles are large (~1.29 MiB) | Same pre-existing webpack pattern as `price-list`/`pricing-comparison` (bpl-tools statically bundled). Not a regression introduced by this block. |

No BLOCKER-class issues: build clean, registration and gating correct, no PHP errors, server + frontend + editor all wired, description 102 chars, free PHP 31,906 B.

## 3. Manual follow-up
Interactive items that require a human (drag feel, screen reader, reduced-motion OS toggle, dashboard UI): see
`wp-content/plugins/b-pricing-table/bptb-pipeline/runs/pricing-slider/test-instructions.html` (30-row matrix incl. regression checks for the base block, sibling Pro blocks, and the dashboard).

VERDICT: PASS
