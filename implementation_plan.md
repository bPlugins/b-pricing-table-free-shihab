# Implementation Plan - 100% Decoupled Hosting Pricing Block

To make `hosting-pricing` completely independent and separate (matching the patterns of `saas-pricing` and `coupon-box`), we will copy and isolate all shared general/style panels and helper scripts into local files inside `src/hosting-pricing`.

## User Review Required

> [!NOTE]
> Like SaaS Pricing, Web Hosting Pricing will have completely local settings, components, and helper utilities. 
> This isolates the Web Hosting Pricing block from any core edits, allowing independent style customizations.

## Proposed Changes

### 1. Local Utilities and Constants

#### [NEW] [options.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/utils/options.js)
Create a local options file containing:
- `generalStyleTabs` (general/style tab titles)
- `docsLink` and `pluginSlug` (docs link & slug constants)
- Reset values used in style panels:
  - `resetcardRadius`, `resetPeriodMargin`, `resetButtonRadius`, `resetfeatureTitleMargin`, `resetfeatureItemMargin`, `resetgetStartedPadding`
  - `resetFeaturedRadius`, `resetFeaturedPadding`, `featuredTitleMargin`, `featuredPriceingMargin`, `popularResetfeatureCheckIconPadding`
- Helper functions & components:
  - `getIconColorConfig()` (returns default check/uncheck colors)
  - `PopularToggle` (displays "Make Popular" control)
  - `getNewItem()` (returns the template structure for a new column)

#### [NEW] [frontendFunctions.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/utils/frontendFunctions.js)
Create a local CSS generator utility containing:
- `getBorderCSS()`
- `generateGradientCSS()`
- `generateGradientTextCSS()`

#### [NEW] [icons.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/utils/icons.js)
Add local SVGs for:
- `enabledIcon` (checkmark icon)
- `disabledIcon` (cross icon)

### 2. Local Sidebar Components

#### [NEW] [ShadowControl.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/Components/Settings/ShadowControl.js)
Copy the shadow control dropdown panel component locally so it does not load from `src/utils/function.js`.

#### [NEW] [Panelitems.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/Components/Settings/Panelitems.js)
Copy and clean up the `Panelitems` column details editor locally. Tailor it specifically to Hosting Pricing and import local helpers.

#### [NEW] [General.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/Components/Settings/General.js)
Copy `General.js` settings sub-panel from `saas-pricing` and update relative import paths.

#### [NEW] [StyleTab.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/Components/Settings/StyleTab.js)
Copy `StyleTab.js` settings sub-panel from `saas-pricing` and update relative import paths.

#### [NEW] [Settings.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/Components/Settings/Settings.js)
Copy `Settings.js` panel wrapper from `saas-pricing` and update relative import paths.

### 3. Local Layout and Renderer Components

#### [NEW] [HostingPricing.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/Components/HostingPricing.js)
Create a local layout rendering grid for the pricing cards (based on `saas-pricing`'s SaasPricing layout).

#### [NEW] [ToggleButton.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/Components/ToggleButton.js)
Copy cycle switcher toggle button locally.

#### [NEW] [Style.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/Components/Style.js)
Create local stylesheet generator specifically for `hosting-pricing` targeting class containers (derived from `saas-pricing`'s Style).

### 4. Update Main Files

#### [MODIFY] [Edit.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/Components/Edit.js)
Update imports to reference local `Settings`, `Style`, and `HostingPricing` components.

#### [MODIFY] [view.js](file:///C:/Users/tomor/Studio/b-pricing-table/wp-content/plugins/b-pricing-table/src/hosting-pricing/view.js)
Update imports to point to local `Style` and `HostingPricing`.

---

## Verification Plan

### Build & Compilation
- Run `npm run build` to verify clean compilation.

### Manual Verification
- Test Web Hosting Pricing block editor rendering and frontend styling.
