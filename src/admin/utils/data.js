import { __ } from '@wordpress/i18n';

import blocks from "./blocks";
import { gsIcons } from "../Components/GettingStartedTabs";
import BannerArt from "../Components/BannerArt";
import pluginIcon from "../images/icon-128x128.png";

const slug = "b-pricing-table";

export const dashboardInfo = (info) => {
  const { version, adminUrl = "" } = info;

  return {
    allBlocks: blocks,
    adminUrl,
    name: __('Pricing Table', 'b-pricing-table'),
    displayName: __('Pricing Table Block- Display Product Prices in a Beautiful, Responsive Table', 'b-pricing-table'),
    description:
      __('Create and display professional, responsive pricing tables in WordPress with three layouts, feature lists, and color, spacing and shadow controls — right inside the block editor.', 'b-pricing-table'),
    slug,
    version,
    tagline: __('Create beautiful, responsive pricing tables in minutes — no code required.', 'b-pricing-table'),
    layoutsLabel: __('Styles', 'b-pricing-table'),
    layouts: [__('Basic', 'b-pricing-table'), __('Standard', 'b-pricing-table'), __('Ultimate', 'b-pricing-table')],
    gettingStartedTabs: [
      {
        key: 'shortcode',
        label: __('ShortCode', 'b-pricing-table'),
        icon: gsIcons.shortcode,
        steps: [
          {
            num: 1,
            title: __('Create a Pricing Table', 'b-pricing-table'),
            body: __('Go to <code>Pricing Table → ShortCodes → Add New</code>, build your table with the Pricing Table block, and publish.', 'b-pricing-table'),
            link: { url: `${adminUrl}post-new.php?post_type=bptb`, label: __('Add New Pricing Table', 'b-pricing-table') },
          },
          {
            num: 2,
            title: __('Copy the Shortcode', 'b-pricing-table'),
            body: __('From the ShortCodes list, copy the <code>[bptb id="…"]</code> shortcode for your table.', 'b-pricing-table'),
            link: { url: `${adminUrl}edit.php?post_type=bptb`, label: __('View All Tables', 'b-pricing-table') },
          },
          { num: 3, title: __('Paste It Anywhere', 'b-pricing-table'), body: __('Drop the shortcode into any post, page, widget area, or theme template to render your pricing table.', 'b-pricing-table') },
        ],
      },
      {
        key: 'gutenberg',
        label: __('Gutenberg', 'b-pricing-table'),
        icon: gsIcons.gutenberg,
        steps: [
          { num: 1, title: __('Open the Block Editor', 'b-pricing-table'), body: __('Edit any post or page where you want your pricing table to appear.', 'b-pricing-table'), link: { url: `${adminUrl}post-new.php?post_type=page`, label: __('Open Editor', 'b-pricing-table') } },
          { num: 2, title: __('Insert the Block', 'b-pricing-table'), body: __('Click <strong>+</strong> (Add block), search for <code>Pricing Table</code>, and insert it.', 'b-pricing-table') },
          { num: 3, title: __('Configure Inline', 'b-pricing-table'), body: __('Pick a style and tune options from the sidebar — every change previews live.', 'b-pricing-table') },
        ],
      },
      {
        key: 'elementor',
        label: __('Elementor', 'b-pricing-table'),
        icon: gsIcons.elementor,
        steps: [
          {
            num: 1,
            title: __('Create a Pricing Table first', 'b-pricing-table'),
            body: __('Build the table as a ShortCode entry — it carries the design across editors.', 'b-pricing-table'),
            link: { url: `${adminUrl}post-new.php?post_type=bptb`, label: __('Add New Pricing Table', 'b-pricing-table') },
          },
          { num: 2, title: __('Open the Elementor Editor', 'b-pricing-table'), body: __('Edit any page in Elementor where you want the pricing table.', 'b-pricing-table') },
          { num: 3, title: __('Use the ShortCode Widget', 'b-pricing-table'), body: __('Drop Elementor\'s ShortCode widget into a section and paste <code>[bptb id="X"]</code> — your table renders instantly.', 'b-pricing-table') },
        ],
      },
      {
        key: 'theme',
        label: __('Theme / PHP', 'b-pricing-table'),
        icon: gsIcons.theme,
        steps: [
          { num: 1, title: __('Build the Table', 'b-pricing-table'), body: __('Create the ShortCode entry as usual, then copy its ID.', 'b-pricing-table'), link: { url: `${adminUrl}edit.php?post_type=bptb`, label: __('Manage Tables', 'b-pricing-table') } },
          { num: 2, title: __('Drop into a Template File', 'b-pricing-table'), body: __('In any theme template, call <code>echo do_shortcode(\'[bptb id="123"]\');</code> where you want the table.', 'b-pricing-table') },
          { num: 3, title: __('Style if Needed', 'b-pricing-table'), body: __('Wrap the call in your own container to control width, spacing, or background per template.', 'b-pricing-table') },
        ],
      },
    ],
    media: {
      // Bundled with the plugin (src/admin/images), so the dashboard loads nothing from WordPress.org.
      logo: pluginIcon,
      // Redesigned, fully-editable inline vector banner (src/admin/Components/BannerArt.js).
      // Rendered inline so it stays crisp and uncropped at any size.
      svg: BannerArt,
    },
    pages: {
      org: `https://wordpress.org/plugins/${slug}/`,
      landing: `https://bplugins.com/products/${slug}/`,
      pricing: `https://bplugins.com/products/${slug}/pricing`,
    },
    freemius: {
      product_id: '19836',
      plan_id: '32912',
      public_key: 'pk_b226dd725f9d04a9927e37d9cc77f',
    },
    changelogs,
    // Only what Pro adds. Columns per device, gaps, padding, shadow and the Basic, Standard and
    // Ultimate layouts are in the free plugin.
    proFeatures: [
      __('5 more table designs: Horizontal, Minimal, Dark, Switchable and Dark Minimalist.', 'b-pricing-table'),
      __('14 industry pricing blocks, such as Hosting, Gym, Restaurant and SaaS.', 'b-pricing-table'),
      __('Typography controls for titles, prices, descriptions and features.', 'b-pricing-table'),
      __('Custom backgrounds, borders and corner radius.', 'b-pricing-table'),
      __('Font sizes and spacing per device in the Pro designs.', 'b-pricing-table'),
      __('Custom button code, for example a PayPal Buy Now button.', 'b-pricing-table'),
      __('Highlighted "Popular" plan.', 'b-pricing-table'),
    ],
    startButton: {
      label: __('Create Pricing Table', 'b-pricing-table'),
      url: `${adminUrl}post-new.php?post_type=bptb`,
    },
  };
};

export const changelogs = [
  {
    version: '2.1.8',
    type: 'update',
    list: [
      __('Security: Fixed stored XSS in icon block attributes. Thanks to Lavish Gangwar for reporting.', 'b-pricing-table'),
      __('Security: Safer shortcode, color, spacing and custom button values.', 'b-pricing-table'),
      __('Privacy: Google Fonts, demo frames and product data are no longer loaded from other servers.', 'b-pricing-table'),
      __('Update: A shortcode with the ID of a page or post shows only its pricing table.', 'b-pricing-table'),
      __('Update: Tables saved with a Pro design are no longer blurred and can be edited.', 'b-pricing-table'),
      __('Update: The Blocks page is now a simple list.', 'b-pricing-table'),
    ],
  },
    {
    version: '2.1.7 - 02 December 2026',
    type: 'new',
    list: [__('New: Added a Black Friday deal page with live sale prices; the promotional banner and plugin action link now open it.', 'b-pricing-table')],
  },
    {
    version: '2.1.6 - 18 November 2026',
    type: 'update',
    list: [__('New: Added Black Friday promotional banner and upgrade link.', 'b-pricing-table')],
  },
  {
    version: '2.1.5 - 10 October 2026',
    type: 'update',
    list: [__('Fix: Fixed stored XSS in Pricing Table Block.', 'b-pricing-table')],
  },
  {
    version: '2.1.4 - 27 August 2026',
    type: 'update',
    list: [
      __("New Feature: Custom Button Code (Pro) - replace any plan's button with your own HTML, e.g. a PayPal Buy Now button.", 'b-pricing-table'),
    ],
  },
  {
    version: '2.1.3 - 04 July 2026',
    type: 'update',
    list: [
      __('Improvement: Restricted block inserter in ShortCode CPT editor to exclusively show Pricing Table blocks.', 'b-pricing-table'),
      __('Update: freemius sdk version updated.', 'b-pricing-table')
    ],
  },
  {
    version: '2.1.2 - 28 June 2026',
    type: 'fix',
    list: [__('Fix: Shortcode Bug Fixed', 'b-pricing-table')],
  },
  {
    version: '2.1.1 - 28 June 2026',
    type: 'new',
    list: [__('Improvement: Admin Dashboard Updated', 'b-pricing-table')],
  },
  {
    version: '2.1.0 - 24 June 2026',
    type: 'new',
    list: [
      __('New: Added 14 new industry-specific Pro Pricing Card blocks (Agency, CouponBox, Course, CoWorking, Gym, Hosting, Photographer, Price-List, Pricing-Comparison, Pricing-Slider, Restaurant, Wellness, Saas-Pricing, Salon).', 'b-pricing-table'),
      __('Improvement: Redesigned the Admin Dashboard with a modern Welcome page and a new Blocks Manager to enable or disable specific cards.', 'b-pricing-table'),
      __("Improvement: Grouped all plugin blocks under a dedicated 'Pricing Table' category in the block inserter.", 'b-pricing-table'),
      __('Fix: Fixed minor styling issues', 'b-pricing-table'),
    ],
  },
  {
    version: '2.0.1 - 4 November 2025',
    type: 'fix',
    list: [__('Text overlap issue fixed', 'b-pricing-table'), __('Currency exchange issue fixed', 'b-pricing-table')],
  },
  {
    version: '2.0.0 - 28 September 2025',
    type: 'new',
    list: [__('Added five new professional pricing styles (Pro)', 'b-pricing-table')],
  },
  { version: '1.0.8', type: 'fix', list: [__('Fix not able to write in RichText', 'b-pricing-table')] },
  { version: '1.0.7', type: 'fix', list: [__('Fix icon size issue', 'b-pricing-table')] },
  { version: '1.0.6', type: 'update', list: [__('Reduce assets load', 'b-pricing-table')] },
  { version: '1.0.5', type: 'update', list: [__('Add translate feature', 'b-pricing-table')] },
  { version: '1.0.4', type: 'fix', list: [__('Fix content render issue', 'b-pricing-table')] },
];

export const demoInfo = {
  allInOneLabel: __('See All Demos', 'b-pricing-table'),
  allInOneLink: 'https://bblockswp.com/demo/pricing-table/',
  demos: [
    { icon: '', title: __('Default Style', 'b-pricing-table'), url: 'https://bblockswp.com/demo/pricing-table-default-style/' },
    { icon: '', title: __('Default Style Two', 'b-pricing-table'), url: 'https://bblockswp.com/demo/pricing-table-default-style-two/' },
    { icon: '', title: __('Default Style Three', 'b-pricing-table'), url: 'https://bblockswp.com/demo/pricing-table-default-style-three/' },
    { icon: '', title: __('Horizontal Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/pricing-table-horizontal-style/' },
    { icon: '', title: __('Minimal Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/pricing-table-minimal-style/' },
    { icon: '', title: __('Dark Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/pricing-table-dark-style/' },
    { icon: '', title: __('Switchable Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/pricing-table-switchable-style/' },
    { icon: '', title: __('Dark Minimalist Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/pricing-table-darkminimalist-style/' },

    { icon: '', title: __('Pricing Comparison Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/pricing-comparison-style/' },
    { icon: '', title: __('Price List Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/pricing-list-style/' },
    { icon: '', title: __('Pricing Slider Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/pricing-slider-style/' },
    { icon: '', title: __('Coupon Box Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/coupon-box-style/' },
    { icon: '', title: __('SaaS Pricing Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/saas-pricing-style/' },
    { icon: '', title: __('Web Hosting Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/web-hosting-style/' },
    { icon: '', title: __('Gym & Fitness Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/gym-fitness-style/' },
    { icon: '', title: __('Online Course Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/online-course-style/' },
    { icon: '', title: __('Agency Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/agency-style/' },

    { icon: '', title: __('Salon & Spa Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/salon-spa-style/' },
    { icon: '', title: __('Yoga & Wellness Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/yoga-wellness-style/' },
    { icon: '', title: __('Restaurant & Catering Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/restaurant-catering-style/' },
    { icon: '', title: __('Photography Packages Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/photographer-style/' },
    { icon: '', title: __('Co-Working Space Style (Pro)', 'b-pricing-table'), url: 'https://bblockswp.com/demo/coworking-style/' },
  ],
};

// The free plugin gets updates too, so they are not a Pro benefit.
export const compareBanner = {
  description: __('Upgrade to Pro and get all Pro features and priority support, backed by a 14 days money-back guarantee.', 'b-pricing-table'),
};

export const pricingInfo = {
  pluginId: 19836,
  planId: 32912,
  licenses: [1, 3, null],
  button: {
    label: __("Buy Now ➜", "b-pricing-table"),
  },
  featured: {
    selected: 3,
  },
  hero: {
    description: __('Same features on every plan. Choose how many sites you need.', 'b-pricing-table'),
  },
  // Every plan is a lifetime plan.
  faqs: [
    {
      q: __('Will I receive updates if I purchase a lifetime license?', 'b-pricing-table'),
      a: __('Yes, a lifetime license holds lifetime updates and never expires, ensuring you always have access to the latest features and bug fixes without recurring fees.', 'b-pricing-table'),
    },
    {
      q: __('Do you offer refunds?', 'b-pricing-table'),
      a: __('Absolutely. Every plan is backed by a 14 days no-questions-asked money-back guarantee.', 'b-pricing-table'),
    },
  ],
};
