# QA / Bug Report — Web Hosting Pricing (`bptb/hosting-pricing`)

Phase 3 (Tester) of the `/bptb-pipeline` run. Plugin: Pricing Table - Block v2.7.0.
Environment: Studio site `http://localhost:8882/`, PHP 8.4, WP 7.0, Pro licensed (`bptbIsPremium=true`).
Date: 2026-06-13.

---

## Automated check results

### 1. Build integrity — PASS
`npm run build` finished with **0 errors** (4 warnings, entrypoint-size only — identical to existing blocks):

```
webpack 5.99.9 compiled with 4 warnings in 11744 ms
```

All expected bundles present in `build/hosting-pricing/`:

```
OK   block.json (38449 bytes)
OK   index.js (4706904 bytes)
OK   index.css (131433 bytes)
OK   view.js (91445 bytes)
OK   view.css (54745 bytes)
OK   render.php (546 bytes)
OK   index.asset.php (214 bytes)
OK   view.asset.php (104 bytes)
```

No partial-build symptoms: all bundles share the same build timestamp (17:42) and all are non-empty. `build/hosting-pricing/render.php` is byte-identical to `src/hosting-pricing/render.php` (`diff -q` = IDENTICAL).

### 2. Registration + Pro gate + disable-list — PASS
With premium active:

```
bptb/hosting-pricing => OK
bptb/pricing-table => OK
bptb/saas-pricing => OK
bptb/pricing-comparison => OK
bptb/price-list => OK
bptb/pricing-slider => OK
bptb/coupon-box => OK
```

The base block and all four legacy Pro blocks plus saas are unaffected — no regression.

Gate logic verified in `index.php`: the new block is registered ONLY inside the
`if ( BPTB_HAS_PRO && bptbIsPremium() )` guard, via the `$pro_blocks` map
(`'hosting-pricing' => 'bptb/hosting-pricing'`), and the loop honours the disable list
(`if ( in_array( $block_name, $disabled, true ) ) { continue; }`). Disable-list simulated with the
real `bptbDisabledBlocks` option set to `["bptb/hosting-pricing"]`:

```
disabled option = ["bptb\/hosting-pricing"]
bptb/pricing-comparison => would register
...
bptb/hosting-pricing => SKIPPED (would not register)
```

Option restored to `NOT_SET` afterwards (no test residue).

### 3. No PHP fatals / no new debug.log — PASS
Debug logging is enabled (`studio site set --debug-log`). After clearing `wp-content/debug.log`,
rendering the block server-side with full default attributes produced clean markup and **no log file**:

```
RENDER LENGTH: 36764
HAS WRAPPER CLASS: YES
HAS data-attributes: YES
HAS data-pipecheck: YES
...
NO debug.log created (no errors written)
```

Regression render of base + saas + hosting in one pass — all clean, no debug.log:

```
bptb/pricing-table => rendered 34064 bytes, wrapper=OK
bptb/saas-pricing => rendered 35139 bytes, wrapper=OK
bptb/hosting-pricing => rendered 36764 bytes, wrapper=OK
NO debug.log (clean)
```

### 4. Editor + frontend enqueue (live, authenticated curl) — PASS
Logged in via `wp-login.php` (cookie jar), confirmed admin access.

**Frontend** (published fixture page with the block):

```
wp-block-bptb-hosting-pricing occurrences: 1
data-attributes occurrences: 1
data-pipecheck occurrences: 1
<script ... id="bptb-hosting-pricing-view-script-js" src=".../build/hosting-pricing/view.js?ver=...">
<link rel='stylesheet' id='bptb-hosting-pricing-style-css' href='.../build/hosting-pricing/view.css?ver=1.0.0' ... />
```

Default content present in the wrapper (`data-attributes`): `'Renews at'` × 3, plan names (Starter/Business/Cloud Pro/MOST POPULAR) × 4. Wrapper markup: `class="alignwide wp-block-bptb-hosting-pricing"`.

**Editor** (post.php edit screen):

```
EDITOR PAGE LOADED
hosting-pricing/index.js?ver=...   (editor script enqueued, 2 refs)
hosting-pricing/index.css?ver=1.0.0   (editor style enqueued)
const bptbpipecheck =  true;   (Pro gate inline var present)
"bptb/hosting-pricing" in editor HTML: 1   |   "Web Hosting Pricing": 1
```

Block metadata is delivered to the editor (inserter) alongside base + saas. Editor enqueue confirmed independently of the server-side render.

### 5. block.json description ≤ 110 chars — PASS
```
description: "Dark, tech-forward web hosting pricing table with cyan accent, billing toggle and a glowing popular plan."
description length: 105
```
**105 chars** (≤ 110). `name`: `bptb/hosting-pricing`; `category`: `widgets` (matches base); `textdomain`: `b-pricing-table`. Build block.json matches.

### 6. Free-PHP budget < 50 KB — PASS
```
find ... -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' -print0 | xargs -0 wc -c | tail -1
   36197 total
```
**36,197 bytes** (< 50,000). The new `render.php` shim is 546 bytes. Comfortable margin.

### 7. Attribute / options coverage — PASS
Cross-checked the brief's promised content/options against `build/hosting-pricing/block.json` defaults:

| Promised | Default value | Status |
|---|---|---|
| Billing cycles Monthly(default)+Yearly, Lifetime off | monthly default+enabled; annual enabled, discount "Save 20%"; lifetime disabled | OK |
| Starter $2.99 / Business $5.99 (featured) / Cloud Pro $11.99 | monthly amounts exact | OK |
| Yearly discounted equivalents | annual 2.39 / 4.79 / 9.59 | OK |
| Renewal note "Renews at $X/mo." | folded into each plan `description` (7.99 / 12.99 / 24.99) | OK |
| Featured = Business, badge "MOST POPULAR" | `isFeatured:true` on Business; `options.featuredText="Most popular"` + `popularTypo.textTransform="uppercase"` | OK |
| Featured CTA gradient cyan→blue | `styles.featured.buttonStyle.bgColor = "linear-gradient(90deg, #22D3EE 0%, #2563EB 100%)"` | OK |
| Specs-as-features (✓/✗) | 7 feature rows/plan; Starter 5 enabled, Business/Cloud Pro 7 enabled | OK |
| CTAs "Get started" / "Choose plan" / "Choose plan" | exact | OK |
| Responsive desktop3/tablet2/mobile1, gap 24px | `columns:{desktop:3,tablet:2,mobile:1}`, `columnGap:"24px"` | OK |
| Style variations Basic/Standard/Ultimate | present (Basic default) | OK |

No promised option missing or non-functional. No new functional attributes were added (renewal note uses the existing `description`).

### 8. Cross-cutting — PASS
- Pro gating correct for free vs premium (block only under the premium guard; `bptbpipecheck=true` injected).
- `render.php` output escaped: `get_block_wrapper_attributes()` (WP-escaped), `esc_attr()` on id, `esc_attr(wp_json_encode(...))` on data-attributes, `esc_attr()` on data-pipecheck.
- Responsive sizes present (desktop/tablet/mobile in columns + typography).
- Textdomain `b-pricing-table` on block.json; render.php has no translatable strings (thin shim) — strings live in shared JS components reused verbatim from the base block.
- Base block `build/block.json` unchanged (`name: bptb/pricing-table`, shared components untouched).

---

## Issues

| # | Severity | Area | Description |
|---|----------|------|-------------|
| — | — | — | No BLOCKER or MINOR issues found during automated verification. |

### Notes (informational, not bugs)
- **Currency colour:** in the `switchable` theme the `$` symbol uses `amountColor` (white), not a separate `currencyColor`. Documented by the Builder and confirmed expected/acceptable; the watch-list calls this out. Flag only if the design owner rejects it. Not a defect.
- Webpack entrypoint-size warnings are pre-existing across all blocks (the shared bundle is large); not introduced by this block.

---

## Verdict

- Description char count: **105** (≤ 110) — PASS
- Free authored PHP: **36,197 bytes** (< 50,000) — PASS
- Build: 0 errors, all bundles present — PASS
- Registration + gate + disable-list — PASS
- PHP fatals / debug.log — PASS (clean)
- Editor + frontend enqueue (live) — PASS
- Attribute/options coverage — PASS
- No regression to base / saas / 4 legacy Pro blocks — PASS

VERDICT: PASS
