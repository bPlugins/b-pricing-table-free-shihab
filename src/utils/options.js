import { __ } from '@wordpress/i18n';
import { ToggleControl } from '@wordpress/components';
import { BControlPro } from '../../../bpl-tools/ProControls';

export const generalStyleTabs = [
  { name: 'general', title: __('General', 'b-pricing-table') },
  { name: 'style', title: __('Style', 'b-pricing-table') },
];

// PopularToggle Table
export const PopularToggle = ({ theme, pricingTables, index, setAttributes, premiumProps }) => {
  // Toggle function
  const onToggleChange = () => {
    setAttributes({
      pricingTables: pricingTables.map((item, i) => ({
        ...item,
        isFeatured: i === index, // click kora item ke true korbe
      })),
    });
  };

  // Only the required theme will be rendered properly, otherwise null.
  if (['horizontal', 'minimal', 'dark', 'switchable', 'dark-minimalist'].includes(theme)) {
    return <BControlPro label={__('Make Popular', 'b-pricing-table')} checked={pricingTables[index]?.isFeatured} onChange={onToggleChange} Component={ToggleControl} {...premiumProps} />;
  }
  return null;
};

// Feature Global Icon Function
export function getIconColorConfig(theme, styles, type = 'check') {
  switch (theme) {
    case 'horizontal':
      if (type === 'check') {
        return {
          //any vlaue
          defaultColor: '#10b981',
          value: styles?.features?.checkmarkGlobalColor,
          path: ['features', 'checkmarkGlobalColor'],
          styleKey: 'styles',
        };
      } else if (type === 'uncheck') {
        return {
          defaultColor: '#ed2c49',
          value: styles?.features?.uncheckColor,
          path: ['features', 'uncheckColor'],
          styleKey: 'styles',
        };
      }
      break;

    case 'minimal':
      if (type === 'check') {
        return {
          defaultColor: '#53df55',
          value: styles?.features?.checkmarkGlobalColor,
          path: ['features', 'checkmarkGlobalColor'],
          styleKey: 'styles',
        };
      } else if (type === 'uncheck') {
        return {
          defaultColor: '#ed2c49',
          value: styles?.features?.uncheckColor,
          path: ['features', 'uncheckColor'],
          styleKey: 'styles',
        };
      }
      break;

    case 'dark':
      if (type === 'check') {
        return {
          defaultColor: '#6366f1',
          value: styles?.features?.checkmarkGlobalColor,
          path: ['features', 'checkmarkGlobalColor'],
          styleKey: 'styles',
        };
      } else if (type === 'uncheck') {
        return {
          defaultColor: '#ed2c49',
          value: styles?.features?.uncheckColor,
          path: ['features', 'uncheckColor'],
          styleKey: 'styles',
        };
      }
      break;
    case 'switchable':
      if (type === 'check') {
        return {
          defaultColor: '#ffffff',
          value: styles?.features?.checkmarkGlobalColor,
          path: ['features', 'checkmarkGlobalColor'],
          styleKey: 'styles',
        };
      } else if (type === 'uncheck') {
        return {
          defaultColor: '#ea1938',
          value: styles?.features?.uncheckColor,
          path: ['features', 'uncheckColor'],
          styleKey: 'styles',
        };
      }
      break;

    case 'dark-minimalist':
      if (type === 'check') {
        return {
          defaultColor: '#ffffff',
          value: styles?.features?.checkmarkGlobalColor,
          path: ['features', 'checkmarkGlobalColor'],
          styleKey: 'styles',
        };
      } else if (type === 'uncheck') {
        return {
          defaultColor: '#ea1938',
          value: styles?.features?.uncheckColor,
          path: ['features', 'uncheckColor'],
          styleKey: 'styles',
        };
      }
      break;

    default:
      return null;
  }
}
