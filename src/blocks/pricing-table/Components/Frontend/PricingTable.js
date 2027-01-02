import { useEffect } from 'react';

import PriceFeatures from '../Common/PriceFeatures';
import CustomButton, { hasCustomButton } from '../Common/CustomButton';
import { prefix, toText } from '../../../../utils/data';
import { sanitizeURL, sanitizeRichText } from '../../../../utils/sanitize';

// In a closed tab every size is 0, and a turned phone has a new width, so the table is measured again each time its
// width changes. Nothing else starts a new measurement: a table that keeps its width keeps its look.
const onWidthChange = (element, callback) => {
	if (!element || !window.ResizeObserver) {
		return undefined;
	}

	let width = element.clientWidth;
	const observer = new window.ResizeObserver(() => {
		if (element.clientWidth !== width) {
			width = element.clientWidth;
			callback();
		}
	});
	observer.observe(element);

	return () => observer.disconnect();
};

const PricingTable = ({ attributes, id, itemId, isBasic, isStandard, isUltimate }) => {
	const { pricingTables, columns } = attributes;

	useEffect(() => {
		const table = document.querySelector(`#${id} .${prefix}`);
		const items = [...document.querySelectorAll(`#${id} .priceItem`)];
		const lists = [...document.querySelectorAll(`#${id} .priceItem .priceFeatures`)];

		const update = () => {
			lists.forEach(list => { list.style.height = ''; });

			// The turned price label of the Ultimate layout is as long as its card is high.
			isUltimate && items.forEach(item => {
				const label = item.querySelector('.priceAmountWrap');
				const width = item.clientHeight / 100 * 82;

				if (label && width) {
					Object.assign(label.style, { width: `${width}px`, top: `${width / 2}px`, left: `${-width / 2 + 60}px` });
				}
			});

			const height = Math.max(0, ...lists.map(list => list.clientHeight));
			height && lists.forEach(list => { list.style.height = `${height}px`; });
		};

		update();

		return onWidthChange(table, update);
	}, [pricingTables]);

	// When a card is past the edge of the screen, the table scrolls instead of the whole page. The scroll area
	// reaches both screen edges, so everything that was visible before stays visible in the same place.
	useEffect(() => {
		const section = document.querySelector(`#${id} .${prefix}`)?.parentElement;

		if (!section) {
			return undefined;
		}

		const update = () => {
			section.classList.remove('bptbScroll');
			section.removeAttribute('style');

			const screen = document.documentElement.clientWidth;
			const isRTL = 'rtl' === window.getComputedStyle(section).direction;
			const isOffScreen = [...section.querySelectorAll('.priceItem')].some(card => {
				const { left, right } = card.getBoundingClientRect();
				return isRTL ? left < -1 : right > screen + 1;
			});

			if (!isOffScreen) {
				return;
			}

			const { left, right } = section.getBoundingClientRect();
			const start = Math.max(0, left);
			const end = Math.max(0, screen - right);

			section.classList.add('bptbScroll');
			Object.assign(section.style, {
				marginLeft: `-${start}px`,
				marginRight: `-${end}px`,
				paddingLeft: `${start}px`,
				paddingRight: `${end}px`
			});

			// A scrollbar that takes space would lie on the next line of the page.
			if (section.offsetHeight > section.clientHeight) {
				section.style.marginBottom = '0px';
			}
		};

		update();
		window.addEventListener('resize', update);
		const stop = onWidthChange(section.querySelector(`.${prefix}`), update);

		return () => {
			window.removeEventListener('resize', update);
			stop?.();
		};
	}, []);

	// Single Price Table
	const PriceTable = ({ priceTable, index }) => {
		const { name, price, priceCurrency, period, link, linkLabel, isLinkNewTab, features, customButtonCode } = priceTable;

		const priceAmountEl = <span className='priceAmount bptbPriceAmount'>{toText(priceCurrency)}{toText(price)}</span>;
		const pricePeriodEl = <span className='pricePeriod bptbPricePeriod' dangerouslySetInnerHTML={{ __html: sanitizeRichText(period) }} />;

		return <div key={index} id={`${itemId}-${index}`}>
			<div className='priceItem bptbPriceItem'>
				<h3 className='priceName bptbPriceName' dangerouslySetInnerHTML={{ __html: sanitizeRichText(name) }} />

				{isStandard || isUltimate ? <div className='priceAmountWrap bptbPriceAmountWrap'>{priceAmountEl}{period ? ` / ` : ''}{pricePeriodEl}</div> : ''}

				<PriceFeatures features={features} />

				{/* {!isStandard && !isUltimate ? 
				<div className='priceAmountWrap bptbPriceAmountWrap'>{priceAmountEl}{period ? ` /` : ''}{pricePeriodEl}</div> :''} */}

				{!isStandard && !isUltimate ? 
				<div className='priceAmountWrap bptbPriceAmountWrap'>{priceAmountEl}</div> : ""}

				{!isBasic && <br />}

				{hasCustomButton(priceTable)
					? <CustomButton code={customButtonCode} />
					: linkLabel && <a className='priceLink bptbPriceLink' href={sanitizeURL(link)} {...(isLinkNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} dangerouslySetInnerHTML={{ __html: sanitizeRichText(linkLabel) }} />}
			</div>
		</div>;
	}

	return <div className={`${prefix} columns-${columns.desktop} columns-tablet-${columns.tablet} columns-mobile-${columns.mobile}`}>
		{pricingTables?.map((priceTable, index) => <PriceTable key={index} priceTable={priceTable} index={index} />)}
	</div>
}
export default PricingTable;