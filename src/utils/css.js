// Saved values may only become one plain CSS value. Comments, quotes, escapes, brackets that are not closed and
// everything the browser does not accept for the property are refused, so one bad value cannot change another rule.
const isPlainValue = value => {
	if (/\/\*|\*\/|["'\\{}<>;]/.test(value)) {
		return false;
	}

	let open = 0;

	for (const char of value) {
		if ('(' === char) {
			open++;
		} else if (')' === char && 0 > --open) {
			return false;
		}
	}

	return 0 === open;
};

export const isValidCSS = (property, value) => {
	const text = String(value ?? '').trim();

	return '' !== text && isPlainValue(text) && window.CSS.supports(property, text.replace(/\s*!\s*important$/i, ''));
};

// The declaration, or nothing for a value that is not valid. The browser ignored such a declaration too.
export const getDeclaration = (property, value) => isValidCSS(property, value) ? `${property}: ${value};` : '';

// Styles that text and buttons may bring along. Nothing that takes an element out of its place in the card.
const STYLE_PROPERTIES = new RegExp(`^(${[
	'color', 'opacity', 'background(-.+)?', 'font(-.+)?', 'text-.+', '(letter|word)-spacing', 'word-break', 'overflow-wrap',
	'white-space(-.+)?', 'line-height', 'vertical-align', 'direction', '(padding|margin)(-.+)?',
	'border(-(?!image).+)?', 'box-sizing', 'box-shadow', 'display', '(min-|max-)?(width|height|inline-size|block-size)',
	'(row-|column-)?gap', '(justify|align|place)-.+', 'flex(-.+)?', 'grid(-.+)?', 'order', 'list-style(-.+)?',
	'float', 'clear', 'cursor', 'object-(fit|position)', 'transition(-.+)?', 'position'
].join('|')})$`);

const isSafeStyle = (property, value) => STYLE_PROPERTIES.test(property)
	// Nothing that loads a file.
	&& !/(url|image|image-set|src|cross-fade|element|paint)\(/i.test(value)
	// A negative margin moves an element over others, and a huge shadow or size covers them.
	&& !(property.startsWith('margin') && /(^|[\s(,])-\s*[\d.]/.test(value))
	&& !('box-shadow' === property && /\d{3,}(\.\d+)?(px|r?em|v\w+)|calc|var/i.test(value))
	&& (/^max-|radius$/.test(property) || !/(?<![\d.])\d{4,}(\.\d+)?(px|r?em|%|v\w+)/i.test(value))
	&& !('position' === property && !['static', 'relative'].includes(value));

const getStyle = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'style').get;

// Removes the other styles from an element. A style attribute without such styles stays exactly as it was saved.
export const cleanStyle = node => {
	const style = getStyle.call(node);

	[...style].forEach(property => {
		if (!isSafeStyle(property, style.getPropertyValue(property))) {
			style.removeProperty(property);
		}
	});
};
