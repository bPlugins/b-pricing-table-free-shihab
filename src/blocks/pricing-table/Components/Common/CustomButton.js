// Renders user-provided button HTML (e.g. a PayPal hosted "Buy Now" form) in place of the default button.
// Scripts, iframes, event handlers and forms that do not send to PayPal are always stripped before rendering.

import { cleanStyle } from '../../../../utils/css';
import { isSafeURL } from '../../../../utils/sanitize';

const ALLOWED_TAGS = [
	'form', 'input', 'button', 'img', 'a', 'span', 'div', 'section', 'p', 'br',
	'strong', 'b', 'i', 'em', 'table', 'tbody', 'tr', 'td', 'select', 'option', 'label', 'center'
];

const ALLOWED_ATTRS = [
	'action', 'method', 'target', 'name', 'value', 'type', 'src', 'alt', 'class', 'style',
	'id', 'href', 'rel', 'width', 'height', 'border', 'checked', 'selected', 'placeholder', 'for', 'title'
];

// Elements that providers use for a payment button. Without them the code has no button left.
const PAYMENT_TAGS = ['form', 'iframe', 'object', 'embed'];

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

// The code to show, and whether a visitor can still use it. When cleaning took the form or link away, isUsable is
// false and the card shows its normal button instead, so it never ends up without one.
export const cleanCustomButton = input => {
	const doc = new DOMParser().parseFromString(String(input ?? ''), 'text/html');
	let isRemoved = false;

	doc.body.querySelectorAll('*').forEach(node => {
		const tagName = getTagName.call(node).toLowerCase();

		// Payment buttons never ask for a password, fake login forms do.
		if (!ALLOWED_TAGS.includes(tagName)
			|| ('input' === tagName && 'password' === node.type)
			|| ('form' === tagName && !isPayPalURL(getAttribute.call(node, 'action') || ''))) {
			remove.call(node);
			isRemoved = isRemoved || PAYMENT_TAGS.includes(tagName) || tagName.includes('-');
			return;
		}

		[...getAttributes.call(node)].forEach(attr => {
			const name = attr.name.toLowerCase();

			if ('style' === name) {
				cleanStyle(node);
				return;
			}

			if (!ALLOWED_ATTRS.includes(name) || name.startsWith('on')) {
				removeAttribute.call(node, attr.name);
				return;
			}

			if (['href', 'src', 'action'].includes(name) && !isSafeURL(attr.value)) {
				removeAttribute.call(node, attr.name);
				isRemoved = true;
			}
		});
	});

	const { body } = doc;
	const isVisible = !!body.textContent.trim() || !!body.querySelector('form, a, img, input, button');

	return { html: body.innerHTML, isUsable: isVisible && (!isRemoved || !!body.querySelector('form, a[href]')) };
};

export const hasCustomButton = ({ useCustomButton, customButtonCode }) => !!(useCustomButton && customButtonCode) && cleanCustomButton(customButtonCode).isUsable;

const CustomButton = ({ code, isBackend, className = '' }) => {
	const { html } = cleanCustomButton(code);

	return <div
		className={`bptbCustomButton ${className}`.trim()}
		onClickCapture={isBackend ? e => e.preventDefault() : undefined}
		dangerouslySetInnerHTML={{ __html: html }}
	/>;
};

export default CustomButton;
