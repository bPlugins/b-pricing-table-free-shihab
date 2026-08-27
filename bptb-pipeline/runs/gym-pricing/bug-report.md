# Bug Report — `bptb/gym-pricing` (Gym & Fitness Membership, v2.8.0)

Phase 3 (Tester / QA) of the /bptb-pipeline run for `b-pricing-table`.
Date: 2026-06-13 · Site: http://localhost:8882/ · PHP 8.4 · WP 7.0 · Premium active.

## Summary
`bptb/gym-pricing` is an industry re-skin of the base `bptb/pricing-table` with ZERO
new functional attributes — differentiation lives entirely in default values + sample
content. All automated checks PASS. No blockers found.

---

## Automated results (with evidence)

### 1. Build integrity — PASS
`npm run build` →
```
webpack 5.99.9 compiled with 4 warnings in 13038 ms
```
0 errors (4 warnings are the usual bundle-size perf notes, identical across siblings).
All expected bundles present in `build/gym-pricing/`:
```
block.json  index.asset.php  index.css  index.js  index.js.LICENSE.txt
render.php  view.asset.php  view.css  view.js
```
Bundle set matches sibling `build/saas-pricing/` 1:1. No partial-build deletions.

### 2. Registration + Pro gate — PASS
`studio wp eval` (premium active):
```
BPTB_HAS_PRO=yes
bptbIsPremium=yes
bptb/pricing-table => OK
bptb/gym-pricing => OK
bptb/saas-pricing => OK
bptb/hosting-pricing => OK
bptb/pricing-comparison => OK
bptb/price-list => OK
bptb/pricing-slider => OK
bptb/coupon-box => OK
```
- Base `bptb/pricing-table` registered unconditionally (`index.php:112`), independent of Pro.
- `gym-pricing` registered ONLY inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` (`index.php:117`)
  via the `$pro_blocks` map (`'gym-pricing' => 'bptb/gym-pricing'`, line 128). Free users never get it.
- Disable list honored (`index.php:132` `in_array($block_name,$disabled,true) → continue`):
  ```
  Set disable list to [bptb/gym-pricing]
  with-disable: gym-pricing => SKIPPED(good)
  with-disable: base pricing-table => OK
  with-disable: saas-pricing => OK
  ```
  Option restored afterward; fresh request → `gym-pricing => OK`. No state left behind.
- All four legacy Pro blocks + the two newer siblings unaffected.

### 3. No PHP fatals — PASS
`studio site set --debug-log`; cleared `wp-content/debug.log`; ran block registration +
`do_blocks("<!-- wp:bptb/gym-pricing /-->")` + live editor/frontend loads.
Final state: **NO `debug.log` was created** → zero PHP fatals / warnings / notices / deprecations.

Server-side render evidence:
```
RENDER_LEN=37675
HAS_WRAPPER=yes        (wp-block-bptb-gym-pricing)
HAS_DATA_ATTR=yes      (data-attributes)
HAS_PIPECHECK=yes      (data-pipecheck)
```

### 4. Editor + frontend enqueue (LIVE, authenticated curl) — PASS
Created QA fixture page `gym-pricing-qa-fixture` (post 51), logged in via `wp-login.php`,
saved cookies, fetched both views, then deleted the fixture.

**Frontend** (`/gym-pricing-qa-fixture/`):
```
gym-pricing/view.js?ver=04712a29afa67f5ed452     (view script enqueued)
gym-pricing/view.css?ver=1.0.0                   (view style enqueued)
wp-block-bptb-gym-pricing                        (mount wrapper present)
data-attributes                                  (present)
data-pipecheck                                   (present)
Oswald in frontend HTML: Oswald (×14)            (font wired in serialized attrs)
Manrope in frontend HTML: Manrope                (present)
```
**Editor** (`/wp-admin/post.php?post=51&action=edit`):
```
gym-pricing/index.js?ver=b834ba09fe945bd606e1    (editor script enqueued)
gym-pricing/index.css?ver=1.0.0                  (editor style enqueued)
bptbpipecheck                                    (inline Pro-unlock global present)
bptb/gym-pricing                                 (block referenced in editor data)
```
Note: Google-Fonts `@import` is built at runtime by the React style engine (`Common/Style`)
from the `fontFamily`/`fontVariant` values in `data-attributes` — not server-printed.
Oswald (×14) + Manrope are present in the serialized attributes, so the request fires
client-side (matches Builder watch-list #1). If a sandbox blocks Google Fonts, headings
fall back to system sans but still render UPPERCASE/heavy.

### 5. block.json description ≤ 110 chars — PASS
```
"Bold dark gym & fitness membership pricing table with neon-orange accents and a highlighted popular plan."
length = 105 (PASS)
```

### 6. FREE-PHP BUDGET ≤ 50 KB — PASS
```
find … -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c | tail -1
→ 37649 total
```
37,649 bytes < 50,000. PASS (budget headroom ~12.3 KB).

### 7. Attribute / options coverage — PASS (full parity, no missing options)
Built `block.json` defaults cross-checked against the brief:
- **Plans (3):** Basic `$29`/mo (annual `$22`), Pro `$59`/mo (annual `$44`, `isFeatured:true`),
  Elite `$99`/mo (annual `$74`). CTAs: "Join Now" / "Start Free Trial" / "Go Elite". Currency `$`, period `mo`.
- **Cycles:** Monthly (default, enabled), Annual (enabled, `hasDiscount:true`, discountText "Save 25%"),
  Lifetime (disabled). Matches brief.
- **Features (benefit checklists):** Basic 4✓/2✗, Pro 6✓, Elite 6✓ — exact label match to research.md.
- **Columns:** desktop 3 / tablet 2 / mobile 1.
- **options.featuredText:** "Most popular".
- **Fonts:** Oswald ×14 (display: names/prices/period/toggle/badge/CTA), Manrope ×4 (body/features).
  All `fontVariant` values are STRINGS ("700" ×12, "600" ×2); zero bare-numeric values
  (would crash `getTypoCSS`). Verified in built block.json.
- Full base attribute set inherited verbatim: `align`, `themeStyle`, `pricingTables` (incl.
  per-plan `nameIcon`/`color`/`isCustomStyle`/`colors`/`hovColors`), `cyclesStyle`,
  `styles.*` deep engine incl. `styles.featured.*`, `featuresColumn`/`columnGap`/`rowGap`,
  `padding`/`shadow`. No promised option missing or non-functional.
- Style variations registered: `basic`, `standard`, `ultimate`.

### 8. Cross-cutting — PASS
- Pro gating correct (free vs premium): block under `BPTB_HAS_PRO && bptbIsPremium()` guard;
  internal controls unlocked via `bptbpipecheck`/`data-pipecheck`.
- `render.php` escapes output: `get_block_wrapper_attributes()`, `esc_attr()` on id /
  `data-attributes` (wp_json_encode) / `data-pipecheck`.
- Responsive sizes present (columns 3/2/1; `style.scss` collapses featured lift < 768px per Builder).
- i18n: `block.json` `"textdomain": "b-pricing-table"` (correct).
- Admin dashboard entry: `bptb/gym-pricing`, title "Gym & Fitness Membership",
  `status: "published"`, `isPremium: true` (locked for free, toggleable for Pro).
- Version: header `Version: 2.8.0`, `BPTB_VERSION` fallback `2.8.0`, readme `Stable tag: 2.8.0`
  with `= 2.8.0 =` changelog + feature bullet.

---

## Issues table

| # | Severity | Area | Description | Status |
|---|----------|------|-------------|--------|
| — | — | — | No blockers found. | — |
| 1 | MINOR (informational) | Fonts | Oswald `@import` is injected at runtime by the JS style engine, not server-printed. In a network-restricted sandbox the condensed-display look degrades to system-sans UPPERCASE/heavy. Expected/acceptable graceful degradation — covered by manual test row 11. | Verify visually |
| 2 | MINOR (informational) | Build warnings | 4 webpack bundle-size perf warnings (identical to saas/hosting siblings). Cosmetic; does not affect correctness. | No action |

---

## Triage
- **BLOCKERS:** none.
- **MINOR:** 2 (both informational; no code change required from Builder).

Description char count: **105** (≤110 PASS).
Free-PHP authored size: **37,649 bytes** (<50,000 PASS).

VERDICT: PASS
