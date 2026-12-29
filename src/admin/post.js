// !Adjusted with post.scss
import { __ } from '@wordpress/i18n';

import './post.scss';

window.bptbCopyShortcode = id => {
	const input = document.querySelector(`#bptbAdminShortcode-${id} input`);
	const tooltip = document.querySelector(`#bptbAdminShortcode-${id} .bptbTooltip`);

	input.select();
	input.setSelectionRange(0, 30);
	document.execCommand('copy');

	tooltip.textContent = __('Copied Successfully!', 'b-pricing-table');
	setTimeout(() => {
		tooltip.textContent = __('Copy To Clipboard', 'b-pricing-table');
	}, 1500);
};
