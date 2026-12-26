import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import PricingTable from './Components/Frontend/PricingTable';
import { getDisplayAttributes } from '../../utils/displayTables';

document.addEventListener('DOMContentLoaded', () => {
	const pricingTableEls = document.querySelectorAll('.wp-block-bptb-pricing-table');
	pricingTableEls.forEach(tableEl => {
		let attributes;

		// One broken table must not stop the tables after it.
		try {
			attributes = getDisplayAttributes(JSON.parse(tableEl.dataset.attributes));
		} catch (e) {
			return;
		}

		const isBasic = tableEl.className.includes('basic');
		const isStandard = tableEl.className.includes('standard');
		const isUltimate = tableEl.className.includes('ultimate');

		createRoot(tableEl).render(<>
			<Style attributes={attributes} id={tableEl.id} isStandard={isStandard} />

			<div className='bBlocksPricingTableSection'>
				<PricingTable attributes={attributes} id={tableEl.id} isBasic={isBasic} isStandard={isStandard} isUltimate={isUltimate} />
			</div>
		</>);

		tableEl?.removeAttribute('data-attributes');
	});
});
