import { __ } from '@wordpress/i18n';
import { agencyPricingIcon, couponBoxIcon, coursePricingIcon, coworkingPricingIcon, gymPricingIcon, hostingPricingIcon, photographyPricingIcon, priceListIcon, pricingComparisonIcon, pricingSliderIcon, pricingTableIcon, restaurantPricingIcon, saasPricingIcon, salonPricingIcon, wellnessPricingIcon } from "./icons";

// const docs = "https://bplugins.com/docs/b-pricing-table/";
const allDemos = "https://bblockswp.com/demo/pricing-table/";

/**
 * The Pricing Table blocks, shown on the dashboard Blocks page.
 *
 * `bptb/pricing-table` is the free block. Blocks with `isPremium` come with the Pro version and
 * are listed in a group of their own. The list is information only: blocks are not switched on or off here.
 */
export default [
  {
    name: 'bptb/pricing-table',
    title: __('Pricing Table', 'b-pricing-table'),
    icon: pricingTableIcon,
    demo: allDemos,
    // docs,
    status: 'published',
  },
  {
    name: 'bptb/pricing-comparison',
    title: __('Pricing Comparison Table', 'b-pricing-table'),
    icon: pricingComparisonIcon,
    demo: 'https://bblockswp.com/demo/pricing-comparison-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/price-list',
    title: __('Price List', 'b-pricing-table'),
    icon: priceListIcon,
    demo: 'https://bblockswp.com/demo/pricing-list-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/pricing-slider',
    title: __('Pricing Slider', 'b-pricing-table'),
    icon: pricingSliderIcon,
    demo: 'https://bblockswp.com/demo/pricing-slider-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/coupon-box',
    title: __('Coupon Box', 'b-pricing-table'),
    icon: couponBoxIcon,
    demo: 'https://bblockswp.com/demo/coupon-box-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/saas-pricing',
    title: __('SaaS Pricing', 'b-pricing-table'),
    icon: saasPricingIcon,
    demo: 'https://bblockswp.com/demo/saas-pricing-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/hosting-pricing',
    title: __('Web Hosting Pricing', 'b-pricing-table'),
    icon: hostingPricingIcon,
    demo: 'https://bblockswp.com/demo/web-hosting-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/gym-pricing',
    title: __('Gym & Fitness Membership', 'b-pricing-table'),
    icon: gymPricingIcon,
    demo: 'https://bblockswp.com/demo/gym-fitness-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/course-pricing',
    title: __('Online Course Pricing', 'b-pricing-table'),
    icon: coursePricingIcon,
    demo: 'https://bblockswp.com/demo/online-course-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/agency-pricing',
    title: __('Agency Pricing', 'b-pricing-table'),
    icon: agencyPricingIcon,
    demo: 'https://bblockswp.com/demo/agency-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/salon-pricing',
    title: __('Salon & Spa Pricing', 'b-pricing-table'),
    icon: salonPricingIcon,
    demo: 'https://bblockswp.com/demo/salon-spa-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/wellness-pricing',
    title: __('Yoga & Wellness Pricing', 'b-pricing-table'),
    icon: wellnessPricingIcon,
    demo: 'https://bblockswp.com/demo/yoga-wellness-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/restaurant-pricing',
    title: __('Restaurant & Catering Pricing', 'b-pricing-table'),
    icon: restaurantPricingIcon,
    demo: 'https://bblockswp.com/demo/restaurant-catering-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/photography-pricing',
    title: __('Photography Packages', 'b-pricing-table'),
    icon: photographyPricingIcon,
    demo: 'https://bblockswp.com/demo/photographer-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
  {
    name: 'bptb/coworking-pricing',
    title: __('Coworking Space Plans', 'b-pricing-table'),
    icon: coworkingPricingIcon,
    demo: 'https://bblockswp.com/demo/coworking-style/',
    // docs,
    status: 'published',
    isPremium: true,
  },
];
