// Renders user-provided button HTML (e.g. a PayPal hosted "Buy Now" form) in place of the default button.
// Scripts, iframes and event handlers are always stripped before rendering.

const ALLOWED_TAGS = [
	'form', 'input', 'button', 'img', 'a', 'span', 'div', 'section', 'p', 'br',
	'strong', 'b', 'i', 'em', 'table', 'tbody', 'tr', 'td', 'select', 'option', 'label', 'center'
];

const ALLOWED_ATTRS = [
	'action', 'method', 'target', 'name', 'value', 'type', 'src', 'alt', 'class', 'style',
	'id', 'href', 'rel', 'width', 'height', 'border', 'checked', 'selected', 'placeholder', 'for', 'title'
];

const isSafeURL = url => {
	const value = (url || '').trim().toLowerCase();
	return !value.startsWith('javascript:') && !value.startsWith('data:') && !value.startsWith('vbscript:');
};

export const sanitizeCustomButtonHTML = input => {
	if (!input) {
		return '';
	}

	const doc = new DOMParser().parseFromString(input, 'text/html');

	doc.body.querySelectorAll('*').forEach(node => {
		if (!ALLOWED_TAGS.includes(node.tagName.toLowerCase())) {
			node.remove();
			return;
		}

		[...node.attributes].forEach(attr => {
			const name = attr.name.toLowerCase();

			if (!ALLOWED_ATTRS.includes(name) || name.startsWith('on')) {
				node.removeAttribute(attr.name);
				return;
			}

			if (['href', 'src', 'action'].includes(name) && !isSafeURL(attr.value)) {
				node.removeAttribute(attr.name);
			}
		});
	});

	return doc.body.innerHTML;
};

const CustomButton = ({ code, isBackend, className = '' }) => {
	const html = sanitizeCustomButtonHTML(code);

	if (!html) {
		return null;
	}

	return <div
		className={`bptbCustomButton ${className}`.trim()}
		onClickCapture={isBackend ? e => e.preventDefault() : undefined}
		dangerouslySetInnerHTML={{ __html: html }}
	/>;
};

export default CustomButton;
