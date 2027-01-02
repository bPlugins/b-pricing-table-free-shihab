import { enabledIcon, disabledIcon } from '../../../../utils/icons';
import { sanitizeRichText } from '../../../../utils/sanitize';

const PriceFeatures = ({ features }) => {
	return <div className='priceFeatures bptbPriceFeatures'>
		{features?.filter(feature => feature && 'object' === typeof feature).map((feature, index) => {
			const { isEnable, label } = feature;

			return <div key={index} className='priceFeature bptbPriceFeature'>
				{isEnable ? enabledIcon : disabledIcon}

				<span className='priceFeatureLabel bptbPriceFeatureLabel' dangerouslySetInnerHTML={{ __html: sanitizeRichText(label) }} />
			</div>;
		})}
	</div>
}
export default PriceFeatures;