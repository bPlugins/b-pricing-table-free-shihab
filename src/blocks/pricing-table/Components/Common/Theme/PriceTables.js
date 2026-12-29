import { prefix } from '../../../../../utils/data';
import PriceTable from '../../Backend/PriceTable';


const PriceTables = ({ attributes, itemId, className, device, activeIndex, setActiveIndex, updatePriceTable }) => {
	const { columns, pricingTables,themeStyle } = attributes;

	// The tablet preview is a little wider than the 768px where the tablet columns start on the site.
	const style = 'tablet' === device ? { gridTemplateColumns: `repeat(${columns.tablet}, minmax(240px, 1fr))` } : undefined;

	return (
		<div style={style} className={`${prefix} ${themeStyle?.theme} columns-${columns.desktop} columns-tablet-${columns.tablet} columns-mobile-${columns.mobile}`}>
			{pricingTables?.map((priceTable, index) => (
				<PriceTable
					key={index}
					{...{
						priceTable,
						index,
						itemId,
						className,
						activeIndex,
						setActiveIndex,
						updatePriceTable
					}}
				/>
			))}
		</div>
	);
};

export default PriceTables;

