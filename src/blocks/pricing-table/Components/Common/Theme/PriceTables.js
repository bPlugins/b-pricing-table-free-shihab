import { prefix } from '../../../../../utils/data';
import PriceTable from '../../Backend/PriceTable';


const PriceTables = ({ attributes, className, activeIndex, setActiveIndex, updatePriceTable }) => {
	const { columns, pricingTables,themeStyle } = attributes;

	return (
		<div className={`${prefix} ${themeStyle?.theme} columns-${columns.desktop} columns-tablet-${columns.tablet} columns-mobile-${columns.mobile}`}>
			{pricingTables?.map((priceTable, index) => (
				<PriceTable
					key={index}
					{...{
						priceTable,
						index,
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

