=== Pricing Table - Block ===
Contributors: bplugins, abuhayat, shihabshamim
Donate link: https://www.buymeacoffee.com/abuhayat
Tags: block, pricing table, price list, gutenberg-blocks, product pricing
Requires at least: 6.5
Tested up to: 7.2
Stable tag: 2.1.8
Requires PHP: 7.4
License: GPLv3 or later
License URI: http://www.gnu.org/licenses/gpl-3.0.html 

Create and display a professional-looking product pricing table in WordPress.

== Description ==

Pricing Table Block is a modern and lightweight WordPress plugin that allows you to design and display fully customizable pricing tables directly within the Gutenberg editor. Perfect for SaaS, product pages, service-based websites, freelancers, and agencies, this plugin helps you create transformative pricing tables.


**[Pricing Table](https://bplugins.com/products/b-pricing-table/) | [Live Demo](https://bblockswp.com/demo/pricing-table-block-all-demos/) | [Support](https://bplugins.com/support/)**


### Key Features – Free Version

- **Unlimited Pricing Tables**: Add as many tables and price cards as you need.

- **Three Layouts**: Basic, Standard and Ultimate.

- **Card Color**: Set a color for each price card.

- **Feature List with Icons**: Show what is included and what is not with check and cross icons.

- **Button Support**: Add a button with your own text and link to each card.

- **Responsive Columns**: Choose the number of columns for desktop, tablet and mobile.

- **Spacing and Shadow**: Set the column gap, row gap, padding, shadow and text alignment.

- **Shortcode**: Build a table once and place it anywhere with a shortcode.

- **Gutenberg Block Support**: Build pricing tables visually in the WordPress block editor.


### Pricing Table Pro

[Pricing Table Pro](https://bplugins.com/products/b-pricing-table/) is a separate plugin that adds:

- **5 More Table Designs**: Horizontal, Minimal, Dark, Switchable and Dark Minimalist.

- **14 Ready-Made Pricing Blocks**: Agency, Coupon Box, Course, Coworking, Gym, Hosting, Photography, Price List, Comparison, Slider, Restaurant, Wellness, SaaS and Salon.

- **Billing Switch**: Let visitors switch between monthly, yearly and lifetime prices.

- **Typography**: Control the font, size and weight of titles, descriptions and features.

- **Button Design and Custom Button Code**: Style buttons, or replace them with your own HTML such as a PayPal button.


= How to use =
- First, install the B Pricing Table plugin
- Add the B Pricing Table from the block category called "Widgets" in the Gutenberg editor.
- You can change block settings from the right-side settings sidebar.
- Enjoy!

* For installation help click on Installation Tab.


= Feedback =
- Did you like this plugin? Dislike it? Do you have a feature request? [Please share your feedback with us](mailto:support@bplugins.com 'Send feedback')


### Check out the Parent Plugin of this plugin-

[**B Blocks**](https://bblockswp.com) – A blocks collection and page building tool for Gutenberg.


### Check out our other WordPress Plugins-

[**Html5 Video Player**](https://bplugins.com/products/html5-video-player/) – Display videos as single and playlist in multiple skins.

[**PDF Poster**](https://bplugins.com/products/pdf-poster/) – Display/Embed PDF files with different styles.

[**Html5 Audio Player**](https://bplugins.com/products/html5-audio-player/) – Listen audios with awesome visuals.

[**StreamCast**](https://bplugins.com/products/streamcast-radio-player/) – Customizable radio player with different skins.

[**3D Viewer**](https://bplugins.com/products/3d-viewer/) – Embed 3D models and 3D products with interaction.

[**Advanced Post Block**](https://bplugins.com/products/advanced-post-block/) – Show posts and custom posts in different layouts.


== External Services ==

The plugin itself does not contact any other server, neither on your site nor in the admin area. These are the cases in which a browser connects to another service:

= PayPal =
Only if a table was saved with custom button code from PayPal (made with Pricing Table Pro or an earlier version). The page then shows that code: a visitor's browser loads the button image from the address in the code (usually paypalobjects.com), which receives the usual connection data such as the IP address. When the visitor clicks the button, the form with your button ID or item and price is sent to paypal.com. Tables without such code never contact PayPal.
[Terms](https://www.paypal.com/us/legalhub/useragreement-full), [Privacy](https://www.paypal.com/us/legalhub/privacy-full)

= Freemius Checkout =
When an administrator clicks: a purchase button on the plugin's Pricing or Feature Comparison page opens the Freemius checkout (checkout.freemius.com) to buy Pricing Table Pro. Your browser then sends its usual connection data, the product and plan you chose, and what you enter in the checkout form.
[Terms](https://freemius.com/terms/), [Privacy](https://freemius.com/privacy/)

= bPlugins Websites =
When an administrator clicks: demo, documentation, support and pricing links open pages on bblockswp.com and bplugins.com in a new tab. The browser sends its usual connection data.
[Terms](https://bplugins.com/terms-of-service/), [Privacy](https://bplugins.com/privacy-policy/)

= Facebook and WordPress.org =
When an administrator clicks: "Join Now" on the Welcome page opens our user group on facebook.com, and "Leave a Review" opens the plugin's review page on wordpress.org. The browser sends its usual connection data.
Facebook: [Terms](https://www.facebook.com/legal/terms), [Privacy](https://www.facebook.com/privacy/policy/). WordPress.org: [Privacy](https://wordpress.org/about/privacy/)

== Source Code and Build ==

The files in the `build` folder are compiled from source code that is not included in the plugin zip. The source is public:

* Plugin: https://github.com/bPlugins/b-pricing-table-free-shihab/tree/v2.1.8
* bpl-tools, the shared bPlugins library: https://github.com/bPlugins/bpl-tools/tree/v3.1.2

To build:

1. Place both repositories side by side in the same parent folder and name the second one `bpl-tools`.
2. In `bpl-tools`: `npm install --legacy-peer-deps`
3. In the plugin folder: `npm ci && npm run build`

Bundled libraries and fonts:

* bpl-tools 3.1.2, GPL-2.0-or-later
* Immer 11.2.26, MIT, licence text in `build/licenses`: https://github.com/immerjs/immer
* React Router 7.18.8, MIT, licence text in `build/licenses`: https://github.com/remix-run/react-router
* Lato and Roboto (dashboard only), SIL Open Font License 1.1, licence texts in `build/fonts`

== Installation ==

= From Gutenberg Editor: =
1. Go to the WordPress Block/Gutenberg Editor
2. Search For **B Pricing Table**
3. Click on the **Pricing Table** to add the block

= Download & Upload: =
1. Download the **B Pricing Table** plugin (*.zip file*)
2. In your admin area, go to the Plugins menu and click on **Add New**
3. Click on **Upload Plugin** and choose the **`b-pricing-table.zip`** file and click on **Install Now**
4. Activate the plugin and Enjoy!

= Manually: =
1. Download and upload the **B Pricing Table** plugin to the **`/wp-content/plugins/`** directory
2. Activate the plugin through the Plugins menu in WordPress


== Frequently Asked Questions ==


= Does it work with any WordPress theme? =

Yes, it will work with any standard WordPress theme.

= Can I change block settings? =

Yes, you can change block settings from the Gutenberg block editor's right sidebar.

= Can I add unlimited pricing tables? =

Yes. There is no restriction on the number of pricing tables you can add.

= How many times can I reuse a block? =

You can use unlimited times as you want.

= Is the plugin translation-ready? =

Yes, the texts of the plugin screens can be translated. A template file is in the `languages` folder. The sample texts of a new table are in English; you change them in the editor.

= Where can I get support? =

You can post your questions on the [support forum here](https://wordpress.org/support/plugin/b-pricing-table/)

== Screenshots ==

1. Default Basic Preview
2. Default Standard Preview
3. Default Ultimate Preview
4. Horizontal Preview (Pro)
5. Minimal Preview (Pro)
6. Dark Preview (Pro)
7. Switchable Preview (Pro)
8. Dark Minimalist Preview (Pro)
9. Gutenberg Block
10. Gutenberg Block General Settings (Pro)
11. Gutenberg Block Style Settings
12. Pricing Comparison Table (Pro)
13. Price List Table (Pro)
14. Pricing Slider Table (Pro)
15. Coupon Box Table (Pro)
16. SaaS Pricing Table (Pro)
17. Web Hosting Pricing Table (Pro)
18. Gym & Fitness Table (Pro)
19. Online Course Pricing Table (Pro)
20. Agency Pricing Table (Pro)
21. Salon & Spa Pricing Table (Pro)
22. Wellness Pricing Table (Pro)
23. Restaurant & Catering Table (Pro)
24. Photography Packages Table (Pro)
25. Coworking Space Plans Table (Pro)


== Changelog ==

= 2.1.8 =
* Security: Safer shortcode, color and spacing values, and block output.
* Security: A shortcode with the ID of a page or post shows only its first pricing table, and only if everyone can open that page. Other content of the page is not shown.
* Security: Forms in custom button code are shown only when they send to PayPal. A card with a form of another provider shows its normal button.
* Security: Fixed positions and negative margins are removed from texts and buttons in a table, and a wrong color no longer changes other styles.
* Security: Visitors can no longer read the list of ShortCode posts, and a shortcode does not show a table that its author has hidden.
* Privacy: Google Fonts, demo frames and product data are no longer loaded from other servers.
* Update: Removed the Freemius opt-in, the sale page, the promotional banner and the Our Plugins page.
* Update: Tables saved with a Pro design are no longer blurred. They show in the Standard layout with their own price and can be edited. The Pro design is kept and returns when Pricing Table Pro is active.
* Update: The dashboard Blocks page is now a simple list. The on/off switches, which did not work, are gone.
* Update: A ShortCode post without a pricing table shows nothing, unless it starts with a synced pattern. If it holds several tables, the first one shows.
* Update: The ShortCode editor allows all blocks again.
* Update: Immer 11.2.26 and React Router 7.18.8.
* Fix: Editors can open the ShortCodes list. It is a menu of its own for them.
* Fix: Text in square brackets in a plan name no longer hides the table.
* Fix: "Add New Price" selects the new card, and its button no longer links to our website.
* Fix: The dashboard Welcome page opens on WordPress 6.5.
* Fix: The block works on the Widgets screen.
* Fix: "Open link in a new tab" setting for the plan button.
* Fix: Several shadows can be added.
* Fix: Clearing a price gives 0 instead of an empty price.
* Fix: The tablet preview in the editor uses the tablet columns.
* Fix: The text toolbar no longer covers the block toolbar.
* Fix: In most themes a table wider than the screen scrolls by itself instead of the whole page.
* Fix: Plan names, prices and features are readable without JavaScript.
* Fix: Opening a post no longer marks it as changed.
* Fix: A table in a closed tab or on a turned phone gets the right height.
* Fix: A click on the active padding button keeps the padding, and units are kept.
* Fix: An emptied shadow or padding field is saved as its default and no longer moves the other values.
* Fix: Space between icon and text on right-to-left pages.
* Fix: One damaged card no longer empties the whole table.
* Fix: Addresses with /bptb/ no longer show the home page.
* Fix: No PHP warning when a shortcode has no id or points to an empty post.

= 2.1.7 - 02 December 2026 =
* New: Added a Black Friday deal page with live sale prices; the promotional banner and plugin action link now open it.

= 2.1.6 - 18 November 2026 =
* New: Added Black Friday promotional banner and upgrade link.

= 2.1.5 - 10 October 2026 =  
* Fix:Fixed stored XSS in Pricing Table Block.
= 2.1.4 - 27 August 2026 =  
* New Feature: Custom Button Code (Pro) - replace any plan's button with your own HTML, e.g. a PayPal "Buy Now" button.

= 2.1.3 - 4 July 2026 =  
* Improvement: Optimized the ShortCode editor to exclusively support B-Pricing Table blocks.
* Update: freemius sdk version updated.

= 2.1.2 - 28 June 2026 =  
* Fix: Shortcode Bug Fixed

= 2.1.1 - 28 June 2026 =   
* Improvement: Admin Dashboard Updated

= 2.1.0 - 24 June 2026 =
* New: Added 14 new industry-specific Pro Pricing Card blocks (Agency, CouponBox, Course, CoWorking, Gym, Hosting, Photographer, Price-List, Pricing-Comparison, Pricing-Slider, Restaurant, Wellness, Saas-Pricing, Salon).
* Improvement: Redesigned the Admin Dashboard with a modern Welcome page and a new Blocks Manager to enable or disable specific cards.
* Improvement: Grouped all plugin blocks under a dedicated "Pricing Table" category in the block inserter.
* Fix: Fixed minor styling issues
    
= 2.0.4 – 9 June 2026 =
* Bug fixes and performance improvements.
* Admin dashborad ui updated

= 2.0.3 – 22 May 2026 =
* Admin dashborad updated
* Card style bug fixed
* Toggle new style added (Pro)
* Shotcode ui updated

= 2.0.2 =
* Card bug fixed
* Updated freemius sdk

= 2.0.1 =
* Text overlap issue fixed
* Currency exchange issue fixed

= 2.0.0 =
* Added New Five Style (Pro)

= 1.0.8 =
* Fix not able to write in RichText

= 1.0.7 =
* Fix icon size issue

= 1.0.6 =
* Reduce assets load

= 1.0.5 =
* Add translate feature

= 1.0.4 =
* Fix content render issue

= 1.0.3 =
* Reduce PHP Code
* Performance Improvement

= 1.0.2 =
* Reduce PHP Code

= 1.0.1 =
* performance improvement

= 1.0.0 =
* Initial Release


== Upgrade Notice ==

= 2.1.8 =
WordPress.org guideline and security update. Your saved tables stay as they are. A shortcode with a page or post ID now shows only the first pricing table of that page, and button forms that do not go to PayPal are replaced by the normal button.

= 2.1.3 - 4 July 2026 =  
* Improvement: Optimized the ShortCode editor to exclusively support B-Pricing Table blocks.

= 2.1.2 - 28 June 2026 =  
* Fix: Shortcode Bug Fixed

= 2.1.1 - 28 June 2026 =  
* Improvement: Admin Dashboard Updated

= 2.1.0 - 24 June 2026 =
* New: Added 14 new Pro pricing cards, a new Blocks Manager, dashboard improvements, and several bug fixes.


= 2.0.4 – 9 June 2026 =
* Bug fixes and performance improvements.
* Admin dashborad ui updated