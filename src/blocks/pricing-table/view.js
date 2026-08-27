import { createRoot } from 'react-dom/client';
import Theme from './Components/Frontend/Theme';
import './style.scss';
import Style from './Components/Common/Style';
import { sanitizeHTML } from '../../../../bpl-tools/utils/common';


// import PricingTable from './Components/Frontend/PricingTable';

document.addEventListener('DOMContentLoaded', () => {
	const pricingTableEls = document.querySelectorAll('.wp-block-bptb-pricing-table');
	pricingTableEls.forEach(tableEl => {
		const attributes = JSON.parse(tableEl.dataset.attributes);
		const isPremium = tableEl.dataset.pipecheck;

		const isBasic = tableEl.className.includes('basic');
		const isStandard = tableEl.className.includes('standard');
		const isUltimate = tableEl.className.includes('ultimate');

		createRoot(tableEl).render(<>
	
			<Style attributes={attributes} id={tableEl.id} isStandard={isStandard} />
			
			{/* <PricingTable attributes={attributes} id={tableEl.id} isBasic={isBasic} isStandard={isStandard} isUltimate={isUltimate} /> */}
			<div className='bBlocksPricingTableSection'>
				<Theme {...{attributes, isBasic, isStandard, isUltimate, id:tableEl.id, isPremium,RichTextEl}} />
			</div>
				
		</>);

		tableEl?.removeAttribute('data-attributes');
	});
});

const RichTextEl = ({ tagName, className, value }) => {
  const Tag = tagName;
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: sanitizeHTML(value) }} />;
};






