import { agencyPricingIcon, couponBoxIcon, coursePricingIcon, coworkingPricingIcon, gymPricingIcon, hostingPricingIcon, photographyPricingIcon, priceListIcon, pricingComparisonIcon, pricingSliderIcon, pricingTableIcon, restaurantPricingIcon, saasPricingIcon, salonPricingIcon, wellnessPricingIcon } from "./icons";

// const docs = "https://bplugins.com/docs/b-pricing-table/";
const allDemos = "https://bblockswp.com/demo/pricing-table/";

/**
 * Blocks shipped by this plugin, shown on the dashboard Blocks page.
 *
 * `bptb/pricing-table` is the free, required base block (always on). `name` MUST
 * match the registered block name so any future enable/disable persistence
 * (bptbDisabledBlocks) lines up with registration in index.php.
 */
export default [
  {
    name: 'bptb/pricing-table',
    title: 'Pricing Table',
    icon: pricingTableIcon,
    demo: allDemos,
    // docs,
    status: 'published',
    required: true,
  },
  {
    name: 'bptb/pricing-comparison',
    title: 'Pricing Comparison Table',
    icon: pricingComparisonIcon,
    demo: 'https://bblockswp.com/demo/pricing-comparison-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/price-list',
    title: 'Price List',
    icon: priceListIcon,
    demo: 'https://bblockswp.com/demo/pricing-list-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/pricing-slider',
    title: 'Pricing Slider',
    icon: pricingSliderIcon,
    demo: 'https://bblockswp.com/demo/pricing-slider-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/coupon-box',
    title: 'Coupon Box',
    icon: couponBoxIcon,
    demo: 'https://bblockswp.com/demo/coupon-box-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/saas-pricing',
    title: 'SaaS Pricing',
    icon: saasPricingIcon,
    demo: 'https://bblockswp.com/demo/saas-pricing-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/hosting-pricing',
    title: 'Web Hosting Pricing',
    icon: hostingPricingIcon,
    demo: 'https://bblockswp.com/demo/web-hosting-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/gym-pricing',
    title: 'Gym & Fitness Membership',
    icon: gymPricingIcon,
    demo: 'https://bblockswp.com/demo/gym-fitness-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/course-pricing',
    title: 'Online Course Pricing',
    icon: coursePricingIcon,
    demo: 'https://bblockswp.com/demo/online-course-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/agency-pricing',
    title: 'Agency Pricing',
    icon: agencyPricingIcon,
    demo: 'https://bblockswp.com/demo/agency-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/salon-pricing',
    title: 'Salon & Spa Pricing',
    icon: salonPricingIcon,
    demo: 'https://bblockswp.com/demo/salon-spa-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/wellness-pricing',
    title: 'Yoga & Wellness Pricing',
    icon: wellnessPricingIcon,
    demo: 'https://bblockswp.com/demo/yoga-wellness-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/restaurant-pricing',
    title: 'Restaurant & Catering Pricing',
    icon: restaurantPricingIcon,
    demo: 'https://bblockswp.com/demo/restaurant-catering-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/photography-pricing',
    title: 'Photography Packages',
    icon: photographyPricingIcon,
    demo: 'https://bblockswp.com/demo/photographer-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/coworking-pricing',
    title: 'Coworking Space Plans',
    icon: coworkingPricingIcon,
    demo: 'https://bblockswp.com/demo/coworking-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
];
