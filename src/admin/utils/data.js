import { __, sprintf } from '@wordpress/i18n';

import blocks from "./blocks";
import { gsIcons } from "../Components/GettingStartedTabs";
import { ReactComponent as BannerArt } from "../assets/banner.svg";

const slug = "b-pricing-table";

export const dashboardInfo = (info) => {
  const {
    version,
  
    adminUrl,
    licenseActiveNonce,
    disabledBlocksNonce,
    bptbDisabledBlocks,
  } = info;

  

  return {
    allBlocks: blocks,
    disabledBlocks: bptbDisabledBlocks || [],
    disabledBlocksNonce,
    adminUrl,
    name: `Pricing Table`,
    displayName: `Pricing Table Block- Display Product Prices in a Beautiful, Responsive Table`,
    description:
      'Create and display professional, responsive pricing tables in WordPress with multiple styles, feature lists, highlighted plans and full styling control — right inside the block editor.',
    slug,
    version,
    displayOurPlugins: true,
    tagline: 'Create beautiful, responsive pricing tables in minutes — no code required.',
    layoutsLabel: 'Styles',
    layouts: ['Basic', 'Standard', 'Ultimate', 'Horizontal', 'Minimal', 'Dark'],
    gettingStartedTabs: [
      {
        key: 'shortcode',
        label: 'ShortCode',
        icon: gsIcons.shortcode,
        steps: [
          {
            num: 1,
            title: 'Create a Pricing Table',
            body: 'Go to <code>Pricing Table &rarr; Add New</code>, build your table with the Pricing Table block, and publish.',
            link: { url: 'post-new.php?post_type=bptb', label: 'Add New Pricing Table' },
          },
          {
            num: 2,
            title: 'Copy the Shortcode',
            body: 'From the ShortCodes list, copy the <code>[bptb id="…"]</code> shortcode for your table.',
            link: { url: 'edit.php?post_type=bptb', label: 'View All Tables' },
          },
          { num: 3, title: 'Paste It Anywhere', body: 'Drop the shortcode into any post, page, widget area, or theme template to render your pricing table.' },
        ],
      },
      {
        key: 'gutenberg',
        label: 'Gutenberg',
        icon: gsIcons.gutenberg,
        steps: [
          { num: 1, title: 'Open the Block Editor', body: 'Edit any post or page where you want your pricing table to appear.', link: { url: 'post-new.php?post_type=page', label: 'Open Editor' } },
          { num: 2, title: 'Insert the Block', body: 'Click <strong>+</strong> (Add block), search for <code>Pricing Table</code>, and insert it.' },
          { num: 3, title: 'Configure Inline', body: 'Pick a style and tune options from the sidebar — every change previews live.' },
        ],
      },
      {
        key: 'elementor',
        label: 'Elementor',
        icon: gsIcons.elementor,
        steps: [
          {
            num: 1,
            title: 'Create a Pricing Table first',
            body: 'Build the table as a ShortCode entry — it carries the design across editors.',
            link: { url: 'post-new.php?post_type=bptb', label: 'Add New Pricing Table' },
          },
          { num: 2, title: 'Open the Elementor Editor', body: 'Edit any page in Elementor where you want the pricing table.' },
          { num: 3, title: 'Use the ShortCode Widget', body: 'Drop Elementor\'s ShortCode widget into a section and paste <code>[bptb id="X"]</code> — your table renders instantly.' },
        ],
      },
      {
        key: 'theme',
        label: 'Theme / PHP',
        icon: gsIcons.theme,
        steps: [
          { num: 1, title: 'Build the Table', body: 'Create the ShortCode entry as usual, then copy its ID.', link: { url: 'edit.php?post_type=bptb', label: 'Manage Tables' } },
          { num: 2, title: 'Drop into a Template File', body: 'In any theme template, call <code>echo do_shortcode(\'[bptb id="123"]\');</code> where you want the table.' },
          { num: 3, title: 'Style if Needed', body: 'Wrap the call in your own container to control width, spacing, or background per template.' },
        ],
      },
    ],
    media: {
      logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
      // Redesigned, fully-editable inline vector banner (src/admin/assets/banner.svg).
      // Rendered inline so it stays crisp and uncropped at any size.
      // `thumbnail` is kept as a raster fallback for any URL-only consumer.
      svg: BannerArt,
      banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
      thumbnail: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
    },
    pages: {
      org: `https://wordpress.org/plugins/${slug}/`,
      landing: `https://bplugins.com/products/${slug}/`,
      docs: `https://bplugins.com/docs/${slug}/`,
      pricing: `https://bplugins.com/products/${slug}/pricing`,
    },
    freemius: {
      product_id: '19836',
      plan_id: '32912',
      public_key: 'pk_b226dd725f9d04a9927e37d9cc77f',
    },
    licenseActiveNonce,
    changelogs,
    proFeatures: [
      '15 professionally designed pricing styles (Basic, Standard, Ultimate, and more).',
      'Responsive device-based controls for desktop, tablet and mobile.',
      'Advanced typography for titles, descriptions and feature lists.',
      'Custom backgrounds, borders, shadows and padding for each table.',
      'Interactive buttons with custom icons, sizes, colors and hover effects.',
      'Flexible layout controls (columns, gaps, container width).',
      'Highlight a popular/featured plan to drive conversions.',
      'Additional premium pricing-table blocks, added regularly.',
    ],
    startButton: {
      label: 'Create Pricing Table',
      url: `wp-admin/post-new.php?post_type=bptb`,
    },
  };
};

// Sale page (the "Black Friday" submenu). Dates, discount and coupon come from PHP (BPTB\Admin\Deal).
export const dealPageInfo = (info) => {
  const { version, endTime = 0, discount = 0, upTo = 0, coupon = '', dashboardUrl = '' } = info;
  const { media, freemius } = dashboardInfo({ version });
  const utm = 'utm_source=admin&utm_medium=deal-page&utm_campaign=bfcm2026';

  const endDate = new Date(endTime).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

  return {
    name: 'Pricing Table',
    version,
    media,
    freemius,
    deal: {
      endTime,
      discount,
      upTo,
      coupon,
      label: __('Black Friday · Cyber Monday', 'b-pricing-table'),
      licenses: [1, 3, null],
      featured: 'unlimited',
      cycles: ['lifetime'],
      hero: {
        description: __('You are on the free version. Upgrade at our lowest price of the year and unlock 5 Pro pricing table layouts, device-based responsive controls and custom CTA button designs.', 'b-pricing-table')
      },
      spotlight: {
        licenses: 1,
        cycle: 'lifetime',
        items: [
          { title: __('5 Pro Pricing Table Layouts', 'b-pricing-table'), description: __('Extra professionally designed table styles', 'b-pricing-table') },
          { title: __('Device-Based Responsive Controls', 'b-pricing-table'), description: __('Separate settings for desktop, tablet and mobile', 'b-pricing-table') },
          { title: __('Advanced Styling & Layout Options', 'b-pricing-table'), description: __('Backgrounds, borders, shadows and padding', 'b-pricing-table') },
          { title: __('Advanced Typography Controls', 'b-pricing-table'), description: __('Fonts for titles, descriptions and features', 'b-pricing-table') },
          { title: __('Custom CTA Button Designs', 'b-pricing-table'), description: __('Icons, sizes, colours and hover effects', 'b-pricing-table') },
          { title: __('Flexible Columns & Spacing', 'b-pricing-table'), description: __('Control columns, gaps and container width', 'b-pricing-table') }
        ]
      },
      pricingUrl: `https://bplugins.com/products/b-pricing-table/pricing/?${utm}`,
      supportUrl: 'https://bplugins.com/support/',
      dashboardUrl,
      terms: sprintf(
        /* translators: %s: Last day of the sale. */
        __('Sale ends %s. Prices are in USD.', 'b-pricing-table'),
        endDate
      )
    }
  };
};

export const changelogs = [
    {
    version: '2.1.7 - 02 December 2026',
    type: 'new',
    list: ['New: Added a Black Friday deal page with live sale prices; the promotional banner and plugin action link now open it.'],
  },
    {
    version: '2.1.6 - 18 November 2026',
    type: 'update',
    list: ['New: Added Black Friday promotional banner and upgrade link.'],
  },
  {
    version: '2.1.5 - 10 October 2026',
    type: 'update',
    list: ['Fix: Fixed stored XSS in Pricing Table Block.'],
  },
  {
    version: '2.1.4 - 27 August 2026',
    type: 'update',
    list: [
      "New Feature: Custom Button Code (Pro) - replace any plan's button with your own HTML, e.g. a PayPal Buy Now button.",
      'New: "Getting Started with PayPal" guide included (getting-started-with-paypal.html).'
    ],
  },
  {
    version: '2.1.3 - 04 July 2026',
    type: 'update',
    list: [
      'Improvement: Restricted block inserter in ShortCode CPT editor to exclusively show Pricing Table blocks.',
      'Update: freemius sdk version updated.'
    ],
  },
  {
    version: '2.1.2 - 28 June 2026',
    type: 'fix',
    list: ['Fix: Shortcode Bug Fixed'],
  },
  {
    version: '2.1.1 - 28 June 2026',
    type: 'new',
    list: ['Improvement: Admin Dashboard Updated'],
  },
  {
    version: '2.1.0 - 24 June 2026',
    type: 'new',
    list: [
      'New: Added 14 new industry-specific Pro Pricing Card blocks (Agency, CouponBox, Course, CoWorking, Gym, Hosting, Photographer, Price-List, Pricing-Comparison, Pricing-Slider, Restaurant, Wellness, Saas-Pricing, Salon).',
      'Improvement: Redesigned the Admin Dashboard with a modern Welcome page and a new Blocks Manager to enable or disable specific cards.',
      "Improvement: Grouped all plugin blocks under a dedicated 'Pricing Table' category in the block inserter.",
      'Fix: Fixed minor styling issues',
    ],
  },
  {
    version: '2.0.1 - 4 November 2025',
    type: 'fix',
    list: ['Text overlap issue fixed', 'Currency exchange issue fixed'],
  },
  {
    version: '2.0.0 - 28 September 2025',
    type: 'new',
    list: ['Added five new professional pricing styles'],
  },
  { version: '1.0.8', type: 'fix', list: ['Fix not able to write in RichText'] },
  { version: '1.0.7', type: 'fix', list: ['Fix icon size issue'] },
  { version: '1.0.6', type: 'update', list: ['Reduce assets load'] },
  { version: '1.0.5', type: 'update', list: ['Add translate feature'] },
  { version: '1.0.4', type: 'fix', list: ['Fix content render issue'] },
];

export const demoInfo = {
  allInOneLabel: 'See All Demos',
  allInOneLink: 'https://bblockswp.com/demo/pricing-table/',
  demos: [
    { icon: '', title: 'Default Style', type: 'iframe', url: 'https://bblockswp.com/demo/pricing-table-default-style/' },
    { icon: '', title: 'Default Style Two', type: 'iframe', url: 'https://bblockswp.com/demo/pricing-table-default-style-two/' },
    { icon: '', title: 'Default Style Three', type: 'iframe', url: 'https://bblockswp.com/demo/pricing-table-default-style-three/' },
    { icon: '', title: 'Horizontal Style', type: 'iframe', url: 'https://bblockswp.com/demo/pricing-table-horizontal-style/' },
    { icon: '', title: 'Minimal Style', type: 'iframe', url: 'https://bblockswp.com/demo/pricing-table-minimal-style/' },
    { icon: '', title: 'Dark Style', type: 'iframe', url: 'https://bblockswp.com/demo/pricing-table-dark-style/' },
    { icon: '', title: 'Switchable Style', type: 'iframe', url: 'https://bblockswp.com/demo/pricing-table-switchable-style/' },
    { icon: '', title: 'Dark Minimalist Style', type: 'iframe', url: 'https://bblockswp.com/demo/pricing-table-darkminimalist-style/' },

    { icon: '', title: 'Pricing Comparison Style', type: 'iframe', url: 'https://bblockswp.com/demo/pricing-comparison-style/' },
    { icon: '', title: 'Price List Style', type: 'iframe', url: 'https://bblockswp.com/demo/pricing-list-style/' },
    { icon: '', title: 'Pricing Slider Style', type: 'iframe', url: 'https://bblockswp.com/demo/pricing-slider-style/' },
    { icon: '', title: 'Coupon Box Style', type: 'iframe', url: 'https://bblockswp.com/demo/coupon-box-style/' },
    { icon: '', title: 'SaaS Pricing Style', type: 'iframe', url: 'https://bblockswp.com/demo/saas-pricing-style/' },
    { icon: '', title: 'Web Hosting Style', type: 'iframe', url: 'https://bblockswp.com/demo/web-hosting-style/' },
    { icon: '', title: 'Gym & Fitness Style', type: 'iframe', url: 'https://bblockswp.com/demo/gym-fitness-style/' },
    { icon: '', title: 'Online Course Style', type: 'iframe', url: 'https://bblockswp.com/demo/online-course-style/' },
    { icon: '', title: 'Agency Style', type: 'iframe', url: 'https://bblockswp.com/demo/agency-style/' },

    { icon: '', title: 'Salon & Spa Style', type: 'iframe', url: 'https://bblockswp.com/demo/salon-spa-style/' },
    { icon: '', title: 'Yoga & Wellness Style', type: 'iframe', url: 'https://bblockswp.com/demo/yoga-wellness-style/' },
    { icon: '', title: 'Restaurant & Catering Style', type: 'iframe', url: 'https://bblockswp.com/demo/restaurant-catering-style/' },
    { icon: '', title: 'Photography Packages Style', type: 'iframe', url: 'https://bblockswp.com/demo/photographer-style/' },
    { icon: '', title: 'Co-Working Space Style', type: 'iframe', url: 'https://bblockswp.com/demo/coworking-style/' },
  ],
};

export const pricingInfo = {
  logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
  pluginId: 19836,
  planId: 32912,
  licenses: [1, 3, null],
  button: {
    label: "Buy Now ➜",
  },
  featured: {
    selected: 3,
  },
};
