import { __ } from '@wordpress/i18n';

import product from './product-19836.json';

// Translations of the plan and feature names in product-19836.json. A name that is missing here shows in English.
const titles = {
	'Free': __('Free', 'b-pricing-table'),
	'3 Layouts: Basic, Standard and Ultimate': __('3 Layouts: Basic, Standard and Ultimate', 'b-pricing-table'),
	'Unlimited Plans and Features': __('Unlimited Plans and Features', 'b-pricing-table'),
	'Columns per Device, Column and Row Gap': __('Columns per Device, Column and Row Gap', 'b-pricing-table'),
	'Card Colors, Padding and Shadow': __('Card Colors, Padding and Shadow', 'b-pricing-table'),
	'Feature List with Icons': __('Feature List with Icons', 'b-pricing-table'),
	'CTA Button Support': __('CTA Button Support', 'b-pricing-table'),
	'ShortCode to Use Tables Anywhere': __('ShortCode to Use Tables Anywhere', 'b-pricing-table'),
	'Pro': __('Pro', 'b-pricing-table'),
	'5 Pro Pricing Table Layouts': __('5 Pro Pricing Table Layouts', 'b-pricing-table'),
	'14 Industry Pricing Blocks': __('14 Industry Pricing Blocks', 'b-pricing-table'),
	'Typography Controls': __('Typography Controls', 'b-pricing-table'),
	'Custom Backgrounds, Borders and Radius': __('Custom Backgrounds, Borders and Radius', 'b-pricing-table'),
	'Font Sizes and Spacing per Device in Pro Layouts': __('Font Sizes and Spacing per Device in Pro Layouts', 'b-pricing-table'),
	'Custom Button Code (PayPal etc.)': __('Custom Button Code (PayPal etc.)', 'b-pricing-table'),
	'Highlighted Popular Plan': __('Highlighted Popular Plan', 'b-pricing-table')
};

const translate = item => ({ ...item, title: titles[item.title] || item.title });

// The bundled product data with translated names. IDs, prices and the order stay the same.
export default {
	...product,
	plans: product.plans.map(plan => ({ ...translate(plan), features: plan.features.map(translate) }))
};
