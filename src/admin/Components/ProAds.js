import { __, sprintf } from '@wordpress/i18n';

import Button from '../../../../bpl-tools/Components/Button/Button';
import { checkIcon } from '../../../../bpl-tools/Admin/utils/icons';
import '../../../../bpl-tools/Admin/Welcome/ProAds/style.scss';

// The bpl-tools ProAds card with a plain heading.
const ProAds = ({ name, proFeatures = [] }) => <div className='bPlDashboardWelcomeProAds bPlDashboardCard'>
	<div className='content'>
		<h3>{sprintf(
			// translators: %s: plugin name
			__('Upgrade to %s Pro', 'b-pricing-table'),
			name
		)}</h3>

		<ul>
			{proFeatures.map((feature, index) => <li key={index}>
				<span>{checkIcon}</span>
				{feature}
			</li>)}
		</ul>

		<Button href='#pricing'>{__('View Pricing Plan', 'b-pricing-table')}</Button>
	</div>
</div>;

export default ProAds;
