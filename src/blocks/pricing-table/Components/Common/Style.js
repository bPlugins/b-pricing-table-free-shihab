import { getMultiShadowCSS, getShadowCSS, getSpaceCSS } from '../../../../../../bpl-tools/utils/getCSS';
import { sanitizeCSSValue } from '../../../../../../bpl-tools/utils/common';
import { prefix } from '../../../../utils/data';

const Style = ({ attributes, id, isStandard }) => {
	const { pricingTables = [], columnGap, rowGap, textAlign, padding, shadow } = attributes;

	const mainSl = `#${id}`;
	const tableSl = `${mainSl} .${prefix}`;

	// Several shadows: a list, or one object with the others in `more`.
	const shadows = Array.isArray(shadow) ? shadow : [shadow, ...(Array.isArray(shadow?.more) ? shadow.more : [])];
	const shadowCSS = 1 < shadows.length ? getMultiShadowCSS(shadows) : getShadowCSS(shadows[0]);

	return <style dangerouslySetInnerHTML={{
		__html: `
		${tableSl}{
			grid-gap: ${sanitizeCSSValue(rowGap)} ${sanitizeCSSValue(columnGap)};
			text-align: ${sanitizeCSSValue(textAlign)};
			padding: ${isStandard ? '30px 0' : '0'}
		}

		${tableSl} .priceItem{
			padding: ${getSpaceCSS(padding)};
			box-shadow: ${shadowCSS};
		}

		${pricingTables?.map((priceTable, index) => {
			const color = sanitizeCSSValue(priceTable.color);

			const defPriceTableSelect = `${tableSl} #priceItem-${index} .priceItem`;
			const priceTableSelect = hasClass => `${mainSl}.is-style-${hasClass} .${prefix} #priceItem-${index} .priceItem`;

			return `
				${defPriceTableSelect} .priceName,
				${priceTableSelect('basic')} .priceAmountWrap,
				${priceTableSelect('standard')} .priceAmountWrap{
					color: ${color};
				}
				${defPriceTableSelect} .priceLink,
				${priceTableSelect('basic')} .priceName,
				${priceTableSelect('standard')}::before,
				${priceTableSelect('ultimate')} .priceAmountWrap{
					color: #fff;
					background-color: ${color};
				}
				${priceTableSelect('basic')} .priceName::before{
					border-top-color: ${color};
				}
			`;
		}).join(' ')}
		`
	}} />;
};

export default Style;
