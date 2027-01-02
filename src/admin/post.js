// !Adjusted with post.scss
import { __ } from '@wordpress/i18n';

import './post.scss';

window.bptbCopyShortcode = id => {
	const input = document.querySelector(`#bptbAdminShortcode-${id} input`);
	const tooltip = document.querySelector(`#bptbAdminShortcode-${id} .bptbTooltip`);

	input.select();
	input.setSelectionRange(0, 30);
	const isCopied = document.execCommand('copy');

	tooltip.textContent = isCopied ? __('Copied Successfully!', 'b-pricing-table') : __('Press Ctrl+C or Cmd+C to copy', 'b-pricing-table');
	setTimeout(() => {
		tooltip.textContent = __('Copy To Clipboard', 'b-pricing-table');
	}, 1500);
};
