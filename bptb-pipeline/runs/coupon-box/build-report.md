# Build Report: Coupon Box (`bptb/coupon-box`)

Phase 2 of the /bptb-pipeline run. Implements the brief in `research.md` as a Pro-only
dynamic block mirroring the `pricing-slider` / `price-list` architecture.

## Files created

- `src/coupon-box/block.json` — apiVersion 3, dynamic block, all attribute defaults.
- `src/coupon-box/index.js` — `registerBlockType`, `save: () => null`, block icon.
- `src/coupon-box/view.js` — frontend hydration via `createRoot` on `.wp-block-bptb-coupon-box`, reads `data-attributes`, removes it after mount.
- `src/coupon-box/render.php` — thin shim (identical shape to pricing-slider): `get_block_wrapper_attributes()` + `wp_unique_id('bptbCouponBox-')` + `data-attributes` JSON + `data-pipecheck` from `bptbIsPremium()`. ~0.5 KB; all logic in JS.
- `src/coupon-box/style.scss` — structural CSS (flex layout, perforation/notch geometry driven by CSS variables, reveal-overlay clip-path transition, sr-only helper, reduced-motion).
- `src/coupon-box/editor.scss` — imports style.scss + inspector helpers (`.bptbCbHelp`, `.bptbCbLogoPreview`).
- `src/coupon-box/utils/icons.js` — `couponBoxIcon` (indigo ticket glyph).
- `src/coupon-box/Components/Edit.js` — `useBlockProps`, `withSelect(getDeviceType)`, treats premium as true inside the block (Pro-only registration), and **seeds `expiry.dateTime` to now + 14 days on first insert** so the saved markup is deterministic.
- `src/coupon-box/Components/CouponBox.js` — shared renderer (editor + frontend): copy/reveal/none code modes, clipboard with textarea fallback, live countdown, expiry behaviors, terms `<details>`, CTA with rel control, inline SVG icon set (check/fire/star/copy/scissors/arrow/external/tag).
- `src/coupon-box/Components/Style.js` — scoped `<style>` built from attributes with bpl-tools `getTypoCSS`/`getBackgroundCSS`/`getBorderCSS`/`getBoxCSS`/`getMultiShadowCSS`/`isValidCSS`, wrapped in `escapeHTML(css).replace(/\s+/g, ' ')`. Perforation + notch colors and stub width are emitted as CSS variables (`--bptbCbPerf*`, `--bptbCbNotch`, `--bptbCbStubW`) consumed by style.scss; responsive stacking rules re-stated under tablet/mobile breakpoints per `layout.stackOn`. All `fontVariant` defaults are strings (e.g. `"800"`).
- `src/coupon-box/Components/Settings/Settings.js` — InspectorControls + General/Style `TabPanel` (`generalStyleTabs` from `src/utils/options`), `BBlocksAds` header.
- `src/coupon-box/Components/Settings/General.js` — 6 panels (see below).
- `src/coupon-box/Components/Settings/StyleTab.js` — 10 panels (see below).

## Files changed

- `index.php` — added `'coupon-box' => 'bptb/coupon-box'` to the `$pro_blocks` map inside `if ( BPTB_HAS_PRO && bptbIsPremium() )` (so it also respects the `bptbDisabledBlocks` disable list); bumped Version header and `BPTB_VERSION` 2.4.0 → 2.5.0.
- `src/admin/utils/icons.js` — added `couponBoxIcon` (currentColor variant for the dashboard).
- `src/admin/utils/blocks.js` — added the `bptb/coupon-box` entry (`status: 'published'`, `isPremium: true`).
- `readme.txt` — Stable tag 2.4.0 → 2.5.0, new "Coupon Box Block" Pro feature bullet, full `= 2.5.0 =` changelog entry.

No webpack changes needed — `wp-scripts` auto-discovers `src/coupon-box/block.json`.

## Structural decision

Dynamic Pro block, exact `pricing-slider` pattern: `save: () => null`, thin PHP wrapper
carrying JSON attributes, React hydration in `view.js`, one shared `<CouponBox>`
renderer used by both editor canvas and frontend, and a per-instance scoped `<style>`
component. The ticket perforation/notches are pure CSS (border + radial circles via
`::before/::after`), parameterized through CSS variables so one set of structural rules
serves all orientations (stub left/right/top, card preset, responsive stacking).
Container uses `overflow: hidden` so the notch circles read as punched cutouts and the
radius clips the stub gradient.

Deviation from the brief: title/description editing is inspector-only (no inline canvas
RichText), matching the established convention of the three shipped Pro blocks; terms
content renders as plain text with `white-space: pre-line` (no raw HTML injection).

## Attributes / options exposed

**General tab**
1. *Deal Content* — discount enable/text/subtext; title; description; badge enable/text/icon (check/fire/star/none); brand logo MediaUpload (select/replace/remove with preview) + show-name/name.
2. *Coupon Code* — mode BtnGroup (Copy/Reveal/None); code value; prefix text; uppercase toggle; copy label/copied label/copy-icon toggle (copy mode); reveal label/copied label/reveal-copies-code/reveal-opens-CTA (reveal mode).
3. *Call to Action* — enable; text; URL; new-tab; rel select (None / nofollow / nofollow sponsored); click-copies-code; icon BtnGroup (arrow/external/tag/none).
4. *Expiry & Countdown* — enable; mode BtnGroup (Countdown/Date/Text); prefix label; `DateTimePicker` in a Dropdown (countdown/date modes); expiry text (text mode); show days/seconds toggles; D/H/M/S unit labels; on-expire BtnGroup (Show Expired / Hide Block / Keep Visible); expired text.
5. *Terms* — enable; label; content textarea; open-by-default.
6. *Layout* — preset BtnGroup (Ticket/Card/Strip/Minimal); stub position (Left/Right/Top); stub width (Device); notches toggle + notch color; content width (Device); gap (Device); align (Left/Center); stack-on (Tablet/Mobile).

**Style tab**
1. *Container* — width (Device), Background, Border, Radius, Shadow, Hover Shadow, Padding (Device).
2. *Discount Stub & Perforation* — stub Background (gradient default), discount typo+color, subtext typo+color, perforation color/style (dashed/dotted/solid)/width.
3. *Badge* — typo, bg, color, radius, padding.
4. *Title & Description* — typo + color each.
5. *Brand Logo* — size (Device), radius, bg, brand-name typo + color.
6. *Code Chip & Copy Button* — chip typo/color/bg/border/radius/padding, success bg+color, prefix typo+color, copy button typo/color/bg/hover color/hover bg/radius/padding.
7. *Reveal Overlay* — Background (gradient default), text color, typo.
8. *CTA Button* — typo, color, Background, hover color, hover Background, border, radius, padding, shadow, hover shadow, full-width toggle.
9. *Countdown* — digit typo/color/bg/radius/padding, unit-label typo+color, separator color, prefix typo+color, expired color.
10. *Terms* — label typo+color, content typo+color, divider color.

All typography is Device-responsive via `getTypoCSS`; container width/padding, stub
width, gap, content width and logo size have explicit desktop/tablet/mobile values.

## Gating

- **Pro registration**: registered only inside `BPTB_HAS_PRO && bptbIsPremium()` in `BPTBPlugin::onInit()`; free installs never see it. Base `bptb/pricing-table` remains registered unconditionally — verified.
- **Disable list**: registered through the `$pro_blocks` loop → respects `bptbDisabledBlocks`.
- **Inside the block**: premium treated as true (`bptbpipecheck` fallback `true`), consistent with pricing-slider — no dead upsell gates.
- **Dashboard**: appears on the Blocks tab (locked for free users) via `blocks.js` `isPremium: true`.

## Accessibility

- Code chip and copy button are real `<button>`s with descriptive `aria-label`s; copy success/failure announced via a visually-hidden `role="status"` `aria-live="polite"` node (failure announcement includes the code itself).
- Reveal overlay sits inside the chip button; gets `aria-hidden` once revealed and `pointer-events: none`; transition is clip-path only and disabled under `prefers-reduced-motion`.
- Countdown: `role="timer"` with an `aria-label`, digits `aria-hidden`, plus a hidden `aria-live="polite"` announcement throttled to once per minute.
- Terms use native `<details>/<summary>`.
- On-expiry hideBlock only hides on the frontend; the editor always keeps the block visible.

## Checks

| Check | Result |
| --- | --- |
| block.json description | 94 chars / 94 bytes (≤ 110) — "Coupon and deal box with click-to-copy code, reveal mode, expiry countdown, and affiliate CTA." |
| `npm run build` | 0 errors (4 warnings: pre-existing sass deprecation, webpack size hints, one pre-existing unused-import warning in pricing-slider) |
| Bundles in `build/coupon-box/` | block.json, index.js, index.css, index.asset.php, view.js, view.css, view.asset.php, render.php — all present |
| Registration (premium active) | `bptb/coupon-box` OK; `bptb/pricing-table`, `bptb/pricing-comparison`, `bptb/price-list`, `bptb/pricing-slider` all still OK |
| Server render | `do_blocks('<!-- wp:bptb/coupon-box /-->')` outputs the wrapper with `data-attributes`; no debug.log entries |
| **Free PHP budget** | **33,278 bytes** total authored PHP (28,687 excluding build copies) — under the 50,000-byte hard limit |

## Tester watch-list

1. **Clipboard**: `navigator.clipboard` requires a secure context — on plain-HTTP local sites the textarea/`execCommand` fallback path is exercised; verify the "Copied!" flash and the sr announcement in both copy and reveal modes, editor and frontend.
2. **Countdown seed**: on first insert Edit.js writes `expiry.dateTime = now + 14 days` (ISO). If the block is rendered on the frontend without ever opening the editor (e.g. programmatic insertion), the renderer falls back to a per-pageview 14-day demo countdown — expected, but worth confirming the inspector picker overwrites it correctly.
3. **Timezone**: `dateTime` is a UTC ISO string from `DateTimePicker`; countdown math is client-local epoch-based (correct), but the inspector button label and "date" display mode use the viewer's locale/timezone — confirm acceptable.
4. **Reveal + popup**: "Reveal Opens CTA Link" calls `window.open` from a click handler (should not be popup-blocked); verify on Safari/Firefox. In the editor it intentionally does nothing.
5. **Notches**: notch color must match the page background (control default `#f8fafc`); on a pure-white theme the punched circles are invisible until recolored — by design. Verify stacked (mobile) orientation flips the perforation to horizontal with notches at the line ends.
6. **`hideBlock` on expire**: hides via React on the frontend only (the PHP wrapper div remains in the DOM, empty). Confirm acceptable; the editor keeps showing the expired state.
7. **Presets**: cycle Ticket → Card → Strip → Minimal and stub Left/Right/Top; Minimal renders the discount as an inline accent pill (stub bg reused) and hides stub-specific layout controls.
8. **Per-second re-render**: countdown re-renders the component every second on the frontend — verify no visible jank with multiple coupon boxes on one page.
9. Disable the block from the dashboard Blocks page and confirm it unregisters while the other four blocks stay.
