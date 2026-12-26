import { __ } from '@wordpress/i18n';
import { useSelect } from '@wordpress/data';

import Button from '../../../../../../../bpl-tools/Components/Button/Button';
import '../../../../../../../bpl-tools/ProControls/AdvertiseCard/style.scss';

// Relative to the current wp-admin screen, so it is also right on subdirectory installs.
const PRICING_PAGE = 'admin.php?page=b-pricing-table#/pricing';

// Card at the end of a sidebar tab. Opens the Pricing page of the plugin dashboard.
const ProCard = ({ title, text }) => {
  // Only administrators can open the dashboard, so nobody else gets a link that ends in an error.
  const isAdmin = useSelect(select => select('core').canUser('read', 'settings'), []);

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="bPlAdvertiseCard getPro">
      <div className="badge">{__('Pro', 'b-pricing-table')}</div>

      <h4>{title}</h4>
      <p>{text}</p>

      <Button variant="primary" href={PRICING_PAGE} target="_blank" rel="noopener noreferrer">
        {__('Upgrade to Pro', 'b-pricing-table')}
      </Button>
    </div>
  );
};

export default ProCard;
