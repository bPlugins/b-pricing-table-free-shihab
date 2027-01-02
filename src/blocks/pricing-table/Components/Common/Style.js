import { getMultiShadowCSS, getShadowCSS, getSpaceCSS } from '../../../../../../bpl-tools/utils/getCSS';
import { sanitizeCSSValue } from '../../../../../../bpl-tools/utils/common';
import { prefix } from '../../../../utils/data';
import { getDeclaration, isValidCSS } from '../../../../utils/css';

const Style = ({ attributes, id, itemId, isStandard }) => {
	const { pricingTables = [], columnGap, rowGap, textAlign, padding, shadow } = attributes;

	const mainSl = `#${id}`;
	const tableSl = `${mainSl} .${prefix}`;

	// Several shadows: a list, or one object with the others in `more`.
	const shadows = Array.isArray(shadow) ? shadow : [shadow, ...(Array.isArray(shadow?.more) ? shadow.more : [])];
	const shadowCSS = 1 < shadows.length ? getMultiShadowCSS(shadows) : getShadowCSS(shadows[0]);

	const gaps = [rowGap, columnGap].map(sanitizeCSSValue);
	// One empty field: the other gap counts for both, as in every earlier version.
	const filledGaps = gaps.filter(gap => '' !== gap.trim());
	const isGaps = !!filledGaps.length && filledGaps.every(gap => isValidCSS('row-gap', gap));

	return <style dangerouslySetInnerHTML={{
		__html: `
		${tableSl}{
			${isGaps ? `grid-gap: ${filledGaps.join(' ')};` : ''}
			${getDeclaration('text-align', sanitizeCSSValue(textAlign))}
			padding: ${isStandard ? '30px 0' : '0'}
		}

		${tableSl} .priceItem{
			${getDeclaration('padding', getSpaceCSS(padding))}
			${getDeclaration('box-shadow', shadowCSS)}
		}

		${pricingTables?.map((priceTable, index) => {
			const savedColor = sanitizeCSSValue(priceTable?.color);
			const color = isValidCSS('color', savedColor) ? savedColor : '';

			const defPriceTableSelect = `${tableSl} #${itemId}-${index} .priceItem`;
			const priceTableSelect = hasClass => `${mainSl}.is-style-${hasClass} .${prefix} #${itemId}-${index} .priceItem`;

			return `
				${defPriceTableSelect} .priceName,
				${priceTableSelect('basic')} .priceAmountWrap,
				${priceTableSelect('standard')} .priceAmountWrap{
					${color && `color: ${color};`}
				}
				${defPriceTableSelect} .priceLink,
				${priceTableSelect('basic')} .priceName,
				${priceTableSelect('standard')}::before,
				${priceTableSelect('ultimate')} .priceAmountWrap{
					color: #fff;
					${color && `background-color: ${color};`}
				}
				${priceTableSelect('basic')} .priceName::before{
					${color && `border-top-color: ${color};`}
				}
			`;
		}).join(' ')}
		`
	}} />;
};

export default Style;
