// Themes that are part of Pro. Tables saved with one of them show the Free layout here, but keep
// their price in `prices[cycle]` instead of `price`/`period`.
const PRO_THEMES = ['horizontal', 'minimal', 'dark', 'switchable', 'dark-minimalist'];

export const isProTheme = attributes => PRO_THEMES.includes(attributes?.themeStyle?.theme);

// The billing cycle the theme shows first: the enabled default one, else the first enabled one.
const getActiveCycle = ({ cycles }, prices) => {
	const enabled = Array.isArray(cycles) ? cycles.filter(c => c?.isEnabled) : [];

	return (enabled.find(c => c?.isDefault) || enabled[0])?.cycle || Object.keys(prices)[0];
};

// The `prices` key that holds the shown price of a card, or null when the card shows `price`/`period`.
export const getPriceCycle = (attributes, table) => {
	const prices = table?.prices;

	if (!isProTheme(attributes) || !prices || 'object' !== typeof prices) {
		return null;
	}

	const cycle = getActiveCycle(attributes, prices);

	return undefined !== prices[cycle]?.amount ? cycle : null;
};

// The price was editable as rich text in the themes, the Free layouts print plain text.
const toPlainText = value => 'string' === typeof value && /[<&]/.test(value) ?
	(new DOMParser().parseFromString(value, 'text/html').body.textContent || '').trim() :
	value;

// Render-time only, never save the result. Attributes of all other tables are returned as they are.
export const getDisplayAttributes = attributes => {
	if (!isProTheme(attributes) || !Array.isArray(attributes.pricingTables)) {
		return attributes;
	}

	return {
		...attributes,
		pricingTables: attributes.pricingTables.map(table => {
			const cycle = getPriceCycle(attributes, table);

			if (null === cycle) {
				return table;
			}

			const { amount, label } = table.prices[cycle];

			return { ...table, price: toPlainText(amount) || 0, period: label || '' };
		})
	};
};

// Same rule as render.php: such a table uses the Standard layout unless a block style is saved,
// because Basic does not show the period.
export const needsStandardStyle = attributes => isProTheme(attributes) && !/(^|\s)is-style-/.test(attributes.className || '');
