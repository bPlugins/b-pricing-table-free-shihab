import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import PricingTable from './Components/Frontend/PricingTable';
import { getDisplayAttributes } from '../../utils/displayTables';
import { prefix } from '../../utils/data';

// What an editor could have saved wrongly: a card that is empty, or a feature list that is not a list.
const cleanCards = cards => Array.isArray(cards)
	? cards.filter(card => card && 'object' === typeof card).map(card => Array.isArray(card.features) ? card : { ...card, features: [] })
	: [];

// render.php puts a script element into every table. WordPress removes script tags that a Contributor types, so a
// typed copy of a table has none.
const isFromPlugin = tableEl => [...tableEl.children].some(el => 'SCRIPT' === el.tagName);

const showTables = () => {
	const tableEls = [...document.querySelectorAll('.wp-block-bptb-pricing-table')];
	// Without any such element the page comes from a cache of an earlier version, or the theme removes scripts.
	const isMarked = tableEls.some(isFromPlugin);

	tableEls.forEach((tableEl, tableIndex) => {
		let attributes;

		// One broken table must not stop the tables after it.
		try {
			attributes = getDisplayAttributes(JSON.parse(tableEl.dataset.attributes));
			attributes = { ...attributes, pricingTables: cleanCards(attributes.pricingTables) };
		} catch (e) {
			return;
		}

		if (isMarked && !isFromPlugin(tableEl)) {
			attributes.pricingTables = attributes.pricingTables.map(card => ({ ...card, useCustomButton: false }));
		}

		// The id becomes part of the CSS selectors.
		if (!/^[a-z][\w-]*$/i.test(tableEl.id)) {
			tableEl.id = `${prefix}-table-${tableIndex}`;
		}

		// The first table keeps the ids of earlier versions, because custom CSS may use them. An id must be unique, so
		// the cards of other tables get ids of their own.
		const itemId = tableIndex ? `${tableEl.id}-priceItem` : 'priceItem';

		const isBasic = tableEl.className.includes('basic');
		const isStandard = tableEl.className.includes('standard');
		const isUltimate = tableEl.className.includes('ultimate');

		createRoot(tableEl).render(<>
			<Style attributes={attributes} id={tableEl.id} itemId={itemId} isStandard={isStandard} />

			<div className='bBlocksPricingTableSection'>
				<PricingTable attributes={attributes} id={tableEl.id} itemId={itemId} isBasic={isBasic} isStandard={isStandard} isUltimate={isUltimate} />
			</div>
		</>);

		tableEl.removeAttribute('data-attributes');
	});
};

// Some optimisation plugins load the script after the page is ready.
if ('loading' === document.readyState) {
	document.addEventListener('DOMContentLoaded', showTables);
} else {
	showTables();
}
