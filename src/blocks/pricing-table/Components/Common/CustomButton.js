// Renders user-provided button HTML (e.g. a PayPal hosted "Buy Now" form) in place of the default button.
// Scripts, iframes, event handlers and forms that do not send to PayPal are always stripped before rendering.

import { isSafeURL } from '../../../../utils/sanitize';

const ALLOWED_TAGS = [
	'form', 'input', 'button', 'img', 'a', 'span', 'div', 'section', 'p', 'br',
	'strong', 'b', 'i', 'em', 'table', 'tbody', 'tr', 'td', 'select', 'option', 'label', 'center'
];

const ALLOWED_ATTRS = [
	'action', 'method', 'target', 'name', 'value', 'type', 'src', 'alt', 'class', 'style',
	'id', 'href', 'rel', 'width', 'height', 'border', 'checked', 'selected', 'placeholder', 'for', 'title'
];

// A form gives its fields as properties: with <input name="attributes"> inside, form.attributes is that field and
// not the attributes. So everything is read and changed through the prototype, which saved HTML cannot replace.
const { getAttribute, removeAttribute, remove } = Element.prototype;
const getTagName = Object.getOwnPropertyDescriptor(Element.prototype, 'tagName').get;
const getAttributes = Object.getOwnPropertyDescriptor(Element.prototype, 'attributes').get;

// A form may only send to PayPal. Any other address could collect what visitors type.
const isPayPalURL = url => {
	try {
		const { protocol, hostname } = new URL(url, window.location.href);

		return ['http:', 'https:'].includes(protocol) && /(^|\.)paypal\.com$/.test(hostname);
	} catch {
		return false;
	}
};

export const sanitizeCustomButtonHTML = input => {
	if (!input) {
		return '';
	}

	const doc = new DOMParser().parseFromString(input, 'text/html');

	doc.body.querySelectorAll('*').forEach(node => {
		const tagName = getTagName.call(node).toLowerCase();

		// Payment buttons never ask for a password, fake login forms do.
		if (!ALLOWED_TAGS.includes(tagName)
			|| ('input' === tagName && 'password' === node.type)
			|| ('form' === tagName && !isPayPalURL(getAttribute.call(node, 'action') || ''))) {
			remove.call(node);
			return;
		}

		[...getAttributes.call(node)].forEach(attr => {
			const name = attr.name.toLowerCase();

			if (!ALLOWED_ATTRS.includes(name) || name.startsWith('on')) {
				removeAttribute.call(node, attr.name);
				return;
			}

			if (['href', 'src', 'action'].includes(name) && !isSafeURL(attr.value)) {
				removeAttribute.call(node, attr.name);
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
