# Bug Report / QA Results: Coupon Box (`bptb/coupon-box`) — v2.5.0

Phase 3 of the /bptb-pipeline run. Date: 2026-06-12. Site: http://localhost:8882/ (WP 7.0, PHP 8.4, premium active).

## Automated check results

### 1. Build integrity — PASS
`npm run build` completed with **0 errors** (4 warnings, all pre-existing: sass deprecation, webpack size hints, one unused-import lint warning in pricing-slider):

```
✖ 1 problem (0 errors, 1 warning)
webpack 5.99.9 compiled with 4 warnings in 8347 ms
```

All bundles present in `build/coupon-box/` (no partial build):

```
block.json  index.asset.php  index.css  index.js  index.js.LICENSE.txt
render.php  view.asset.php   view.css   view.js
```

### 2. Registration & Pro gating — PASS
With premium active, all five blocks registered (no regression):

```
HAS_PRO: yes
premium: yes
bptb/pricing-table: OK
bptb/pricing-comparison: OK
bptb/price-list: OK
bptb/pricing-slider: OK
bptb/coupon-box: OK
```

Code path verified in `index.php` (lines 117–132): `'coupon-box' => 'bptb/coupon-box'` is in the `$pro_blocks` map registered **only** inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` — free installs never get it. The base block is registered unconditionally above the guard.

Disable-list live test — setting `bptbDisabledBlocks = ["bptb/coupon-box"]` unregisters only coupon-box; option restored to `[]` afterwards:

```
bptb/pricing-table: REGISTERED
bptb/pricing-comparison: REGISTERED
bptb/price-list: REGISTERED
bptb/pricing-slider: REGISTERED
bptb/coupon-box: not-registered
disable list restored: []
```

### 3. No PHP fatals — PASS
Debug log enabled (`studio site set --debug-log`), debug.log cleared, then `do_blocks('<!-- wp:bptb/coupon-box /-->')` and `do_blocks('<!-- wp:bptb/pricing-table /-->')` rendered:

```
render length: 14087
wrapper class OK
data-attributes OK
data-pipecheck OK
unique id OK
base render length: 34064
--- debug.log ---
(no debug.log — no PHP errors logged)
```

No debug.log entries were produced by server render, the authenticated editor load, the frontend page load, or the dashboard page load.

### 4. Editor + frontend enqueue (live, via curl cookie-jar login) — PASS
Test page (post 48) created with the block, fetched authenticated.

**Editor** (`post.php?post=48&action=edit`):

```
1 bptb-coupon-box-editor-script-js
2 bptb-coupon-box-editor-style-css
2 bptb-coupon-box-style-css
build/coupon-box/index.js?ver=4a7e95c83b217bf2b1a7
build/coupon-box/index.css?ver=1.0.0
const bptbpipecheck =  true;
```

REST block-types endpoint confirms server registration is exposed to the editor (`/wp/v2/block-types/bptb/coupon-box` returns the full schema with defaults).

**Frontend** (`/qa-coupon-box-test/`):

```
1 bptb-coupon-box-view-script-js
build/coupon-box/view.js?ver=f040d9aa418fbc183b93
1 bptb-coupon-box-style-inline-css      (style.css inlined by WP — normal for small files)
id='bptbCouponBox-2'
data-attributes=  (1 occurrence, contains SPRING25 defaults)
data-pipecheck='1'
wp-block-bptb-coupon-box wrapper present
```

Mount markup matches the `pricing-slider` hydration pattern; `view.js` mounts `<Style/>` + `<CouponBox/>` via `createRoot` on `.wp-block-bptb-coupon-box`.

### 5. block.json description — PASS
Measured from `build/coupon-box/block.json`:

```
desc(94): Coupon and deal box with click-to-copy code, reveal mode, expiry countdown, and affiliate CTA.
```

**94 chars ≤ 110.**

### 6. Free-PHP budget — PASS

```
find … -name '*.php' -not -path '*/vendor/*' -not -path '*/node_modules/*' | xargs wc -c | tail -1
   33278 total
```

**33,278 bytes < 50,000.** The block adds only the ~0.5 KB `render.php` shim (counted twice: src + build copy).

### 7. Attribute / options coverage — PASS
Scripted cross-check of all 64 promised attribute paths from the brief against `block.json` defaults:

```
all 64 promised attribute paths present in block.json defaults
cta.rel default: nofollow sponsored
layout.preset default: ticket
expiry.onExpire default: showExpired
```

Inspector controls spot-checked in source: `General.js` surfaces `DateTimePicker`, `MediaUpload`, `stackOn`, `notches`, `onExpire`, `preset`, `stubPosition`, `rel`, `revealOpensCta`, `clickCopiesCode`, `defaultOpen`, `uppercase` across 6 General panels; `StyleTab.js` implements the 10 promised Style panels; `Style.js` emits Device-responsive CSS (`getTypoCSS` + tablet/mobile breakpoints, 51 hits) wrapped in `escapeHTML()`.

### 8. Cross-cutting — PASS
- **Escaping**: `render.php` escapes everything (`esc_attr` on id, JSON attributes, pipecheck). No `dangerouslySetInnerHTML` in the renderer (only the escaped scoped `<style>` in Style.js); terms content renders as plain text. CTA `rel` adds `noopener noreferrer` when new-tab is on.
- **i18n**: 207 translatable strings, all with the `b-pricing-table` textdomain; no stray domains found.
- **a11y**: real `<button>`s for chip/copy, `role="status"` + `aria-live="polite"` copy announcement, `role="timer"` countdown with throttled live region, native `<details>/<summary>` terms — all present in `CouponBox.js` (lines 309, 343–352).
- **Dashboard regression**: `admin.php?page=b-pricing-table` returns 200, dashboard.js enqueued, 0 error strings; `blocks.js` lists `bptb/coupon-box` with `isPremium: true`.
- **readme.txt**: Stable tag 2.5.0, full `= 2.5.0 =` changelog entry present.

## Builder watch-list disposition

| # | Watch item | Automated finding |
| --- | --- | --- |
| 1 | Clipboard secure-context fallback | `navigator.clipboard.writeText` + `document.execCommand('copy')` textarea fallback both present (CouponBox.js:78, 93). Behavior on plain-HTTP → **manual test #6/#9**. |
| 2 | Countdown seed | `expiry.dateTime` seeded on first insert in Edit.js; demo fallback documented. Picker overwrite → **manual test #17**. |
| 3 | Timezone display | Client-local epoch math; locale display in date mode → **manual test #22** (judged acceptable, MINOR note below). |
| 4 | Reveal popup blocking | `window.open(cta.url,'_blank','noopener')` inside the click handler (CouponBox.js:150) — synchronous user gesture, should not be blocked → **manual test #10** (Safari/Firefox). |
| 5 | Notch color on white themes | By-design; control default `#f8fafc` → **manual test #27**, MINOR note below. |
| 6 | hideBlock leaves empty wrapper div | Frontend-only hide via React; empty wrapper remains. Acceptable (no visual impact) → **manual test #20**. |
| 7 | Presets / stub positions | Attributes + controls verified → **manual tests #25–26**. |
| 8 | Per-second re-render jank | Cannot verify headlessly → **manual test #23**. |
| 9 | Dashboard disable | **Verified live** (check 2) plus UI flow in **manual test #39**. |

## Issues found

| # | Severity | Issue | Notes |
| --- | --- | --- | --- |
| 1 | MINOR | Notches are invisible on pure-white page backgrounds until `layout.notches.color` is changed from the `#f8fafc` default. | By design per the brief (page-bg blend control); inspector exposes the color. Documented in the manual guide (test #27). No action required. |
| 2 | MINOR | `onExpire: hideBlock` leaves an empty `<div class="wp-block-bptb-coupon-box">` wrapper in the DOM (PHP renders it; React hides content client-side). | No visual footprint; only a CSS-margin edge case if a theme adds block-gap margins to empty blocks. Acceptable for a dynamic hydrated block. |
| 3 | MINOR | Deviation from brief: title/description are inspector-only (no inline canvas RichText), and terms content is plain text (`white-space: pre-line`), not rich text. | Intentional, consistent with the three shipped Pro blocks; declared in the build report. Not a defect. |
| 4 | MINOR | Date-mode expiry and the inspector date label render in the viewer's locale/timezone (UTC ISO stored, client-local display). | Countdown math is epoch-based and correct; only the textual display varies by viewer. Matches common practice. |

**BLOCKERS: none.**

## Deliverables

- Manual test guide: `bptb-pipeline/runs/coupon-box/test-instructions.html` (39 matrix rows + 4 regression rows + sign-off).
- Test fixtures cleaned up: QA page (post 48) deleted, `bptbDisabledBlocks` restored to `[]`, debug.log removed, curl cookie jar/HTML dumps deleted.

## Summary

| Check | Result |
| --- | --- |
| Build (0 errors, all bundles) | PASS |
| Registration + Pro gate + disable list | PASS |
| No PHP fatals (editor, frontend, render, dashboard) | PASS |
| Editor + frontend enqueues & mount markup | PASS |
| block.json description (94 chars) | PASS |
| Free-PHP budget (33,278 / 50,000 bytes) | PASS |
| Attribute/options coverage (64/64) | PASS |
| Escaping / i18n / a11y / dashboard regression | PASS |

VERDICT: PASS
