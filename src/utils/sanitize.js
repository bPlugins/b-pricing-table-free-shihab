import { cleanStyle } from './css';

// Protocols allowed in user-provided URLs. Mirrors WordPress's default wp_allowed_protocols().
const ALLOWED_PROTOCOLS = [
	'http', 'https', 'ftp', 'ftps', 'mailto', 'news', 'irc', 'irc6', 'ircs', 'gopher', 'nntp', 'feed',
	'telnet', 'mms', 'rtsp', 'sms', 'svn', 'tel', 'fax', 'xmpp', 'webcal', 'urn'
];

// Reads the scheme the same way browsers do: leading/trailing control characters and spaces are
// ignored and tabs/newlines are removed anywhere, so "java\tscript:" is still treated as "javascript:".
const getURLScheme = url => {
	const normalized = String(url)
		// eslint-disable-next-line no-control-regex -- control characters are matched on purpose
		.replace(/^[\u0000- ]+|[\u0000- ]+$/g, '')
		.replace(/[\t\n\r]/g, '');
	const match = normalized.match(/^([a-z][a-z0-9+.-]*):/i);

	return match ? match[1].toLowerCase() : null;
};

// Relative URLs (#, /path, ?query, page) have no scheme and are always safe.
export const isSafeURL = url => {
	if (!url) {
		return true;
	}

	const scheme = getURLScheme(url);
	return !scheme || ALLOWED_PROTOCOLS.includes(scheme);
};

// Returns the URL unchanged when safe, otherwise the fallback (e.g. a "javascript:" link becomes "#").
export const sanitizeURL = (url, fallback = '#') => isSafeURL(url) ? url : fallback;

// Tags that can run scripts or load active content; removed together with their content.
const BLOCKED_TAGS = [
	'script', 'style', 'iframe', 'frame', 'frameset', 'object', 'embed', 'applet', 'base', 'link', 'meta',
	'form', 'input', 'button', 'textarea', 'select', 'svg', 'math', 'template', 'noscript', 'title', 'param'
];

const ALLOWED_ATTRS = ['class', 'style', 'title', 'href', 'target', 'rel', 'src', 'alt', 'width', 'height', 'lang', 'dir'];

const URL_ATTRS = ['href', 'src'];

// Sanitizes rich text (plan name, period, feature and button labels). Formatting markup is kept as is;
// only script-capable tags, event handlers and unsafe URLs are removed.
export const sanitizeRichText = input => {
	if (!input) {
		return input;
	}

	// innerHTML turns every value into a string, an array too, so a value of any type has to be cleaned.
	const doc = new DOMParser().parseFromString(String(input), 'text/html');

	doc.body.querySelectorAll('*').forEach(node => {
		if (BLOCKED_TAGS.includes(node.tagName.toLowerCase())) {
			node.remove();
			return;
		}

		[...node.attributes].forEach(attr => {
			const name = attr.name.toLowerCase();

			if ('style' === name) {
				cleanStyle(node);
				return;
			}

			if ((!ALLOWED_ATTRS.includes(name) && !name.startsWith('aria-')) || (URL_ATTRS.includes(name) && !isSafeURL(attr.value))) {
				node.removeAttribute(attr.name);
			}
		});
	});

	return doc.body.innerHTML;
};
