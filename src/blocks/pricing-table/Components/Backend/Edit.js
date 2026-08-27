import { useEffect, useState } from 'react';
import { RichText, useBlockProps } from '@wordpress/block-editor';
import { produce } from 'immer';
import Settings from './Settings/Settings';
import Style from '../Common/Style';
import { prefix } from '../../../../utils/data';
import {withSelect } from '@wordpress/data';
import Theme from './Theme';
import { registerBlockStyle, unregisterBlockStyle } from '@wordpress/blocks';
import { BControlPro } from '../../../../../../bpl-tools/ProControls';
import ClipBoard from '../../../../admin/ClipBoard/shortCodeUI/ClipBoard';


const Edit = props => {
  const { attributes, setAttributes, clientId, device, currentPostId, bptbType} = props;
  // const theme = attributes?.themeStyle?.theme;
  const { pricingTables, themeStyle} = attributes;

  const blockProps = useBlockProps({ draggable: false });
  const { className } = blockProps;



  const styles = [
    { name: 'basic', label: 'Basic', isDefault:true },
    { name: 'standard', label: 'Standard' },
    { name: 'ultimate', label: 'Ultimate' },
  ];

  useEffect(() => {
    if (themeStyle?.theme === 'default') {
      // Unregister the default style if it's there
      try {
        unregisterBlockStyle('bptb/pricing-table', 'default');
      } catch (e) {
        // Already unregistered, no problem
      }

      // Register the 3 styles
      styles.forEach(style => {
        try {
          registerBlockStyle('bptb/pricing-table', style);
        } catch (e) {
          // Already registered, ignore
        }
      });
    } else {
      // Unregister all custom styles
      styles.forEach(style => {
        try {
          unregisterBlockStyle('bptb/pricing-table', style.name);
        } catch (e) {
          // Already unregistered, ignore
        }
      });
    }
  }, [themeStyle?.theme]);


  const [activeIndex, setActiveIndex] = useState(0);

  const id = `${prefix}-${clientId}`;

  // Upgrading from the old data structure to the new data structure so that there are no problems with the old user.
  useEffect(() => {
    let needsUpdate = false;
    // Check for new top-level attributes
    if (!('themeStyle' in attributes)) needsUpdate = true;
    if (!('featuresColumn' in attributes)) needsUpdate = true;
    // Check for new nested attributes
    const hasMissingPricingTableAttributes = pricingTables.some(
      table =>
        !('nameIcon' in table) ||
        !('prices' in table) ||
        !('isFeatured' in table) ||
        !('linkIcon' in table) ||
        !('isLinkNewTab' in table) ||
        !('description' in table) ||
        !('highlightText' in table) ||
        !('pricesCurrency' in table) ||
        !('id' in table)
    );
    if (hasMissingPricingTableAttributes) needsUpdate = true;

    //Check if any card is featured"
    const hasFeaturedCard = pricingTables.find(card => card.isFeatured);
    if (!hasFeaturedCard) {
      needsUpdate = true;
    }

    if (needsUpdate) {
      const newAttributes = produce(attributes, draft => {
        // Set default values for new top-level attributes
        if (!('themeStyle' in draft)) {
          draft.themeStyle = { theme: 'default' };
        }
        if (!('featuresColumn' in draft)) {
          draft.featuresColumn = { desktop: 2, tablet: 2, mobile: 1 };
        }

        // Set default values for new nested attributes
        if (draft.pricingTables) {
          draft.pricingTables.forEach(table => {
            if (!('nameIcon' in table)) {
              table.nameIcon = {
                enabled: true,
                icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 0 0 .95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 0 0-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 0 0-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 0 0-.363-1.118L2.576 10.1c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 0 0 .951-.69l1.519-4.674z"/></svg>',
              };
            }
            if (!('prices' in table)) {
              table.prices = {
                monthly: {
                  amount: 20.99,
                  label: 'Monthly',
                },
                annual: {
                  amount: 40.99,
                  label: 'Yearly',
                },
                lifetime: {
                  amount: 60.99,
                  label: 'Lifetime',
                },
              };
            }
            if (!('isFeatured' in table)) {
              table.isFeatured = false;
            }
            if (!('id' in table)) {
              table.id = false;
            }
            if (!('description' in table)) {
              table.description = 'Essential features for individuals';
            }
            if (!('linkIcon' in table)) {
              table.linkIcon = '<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M17.707 9.293l-5-5a.999.999 0 10-1.414 1.414L14.586 9H3a1 1 0 100 2h11.586l-3.293 3.293a.999.999 0 101.414 1.414l5-5a.999.999 0 000-1.414z"></path></svg>';
            }
            if (!('isLinkNewTab' in table)) {
              table.isLinkNewTab = false;
            }
          });


          // If no cards are featured, show the middle card.
          const hasFeaturedCard = draft.pricingTables.some(card => card.isFeatured);
          if (!hasFeaturedCard) {
            // If there are at least 2 cards in the array, feature the middle card (index 1)
            if (draft.pricingTables.length > 1) {
              draft.pricingTables[1].isFeatured = true;
            }
          }
        }
      });
      setAttributes(newAttributes);
    }
  }, [attributes]);



  const updatePriceTable = (type, val, otherIndex = false, otherType = false) => {
    const newPricingTable = produce(pricingTables, draft => {
      if (false !== otherIndex && otherType) {
        draft[activeIndex][type][otherIndex][otherType] = val;
      } else {
        draft[activeIndex][type] = val;
      }
    });
    setAttributes({ pricingTables: newPricingTable });
  };

  const isStandard = className.includes('standard');
  const isUltimate = className.includes('ultimate');

  const isBackend = true;

  //shortCode
  const isBlockEditor = window?.wp?.blockEditor;

  return (
    <>
      <Settings
        attributes={attributes}
        setAttributes={setAttributes}
        updatePriceTable={updatePriceTable}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
        device={device}
      />

      <div
        {...blockProps}
        className={`${className} ${
          !isStandard && !isUltimate ? "is-style-basic" : ""
        }`}
        id={id}
      >
        <Style
          attributes={attributes}
          id={id}
          isStandard={isStandard}
          device={device}
        />

        {/* show cliptocopy */}
        {isBlockEditor && bptbType === "bptb" && (
          <ClipBoard shortCode={`[bptb id=${currentPostId}]`} />
        )}
        <div className="bBlocksPricingTableSection">
          <Theme
            {...{
              attributes,
              setAttributes,
              className,
              activeIndex,
              setActiveIndex,
              updatePriceTable,
              device,
              RichTextEl,
              isBackend,
            }}
          />
        </div>
      </div>
    </>
  );
};
export default withSelect(select => {
  const { getDeviceType } = select('core/editor');
  const currentPostId = select('core/editor').getCurrentPostId();
  const bptbType = select('core/editor').getCurrentPostType?.();
  return {
    device: getDeviceType()?.toLowerCase(),
    currentPostId,
    bptbType
  };
})(Edit);

// Reusable rich text is linked to all themes and passed to theme components.
const RichTextEl = props => {
  const { className, tagName,value, placeholder, onChange, allowedFormats, premiumProps, isPro, } = props;
  return (isPro ?<BControlPro className={className} tagName={tagName} value={value}  placeholder={placeholder} onChange={onChange} allowedFormats={allowedFormats} Component={RichText}{...premiumProps} />
  
  : <RichText className={className} tagName={tagName} value={value}  placeholder={placeholder} onChange={onChange}  allowedFormats={allowedFormats} />
  )
}






