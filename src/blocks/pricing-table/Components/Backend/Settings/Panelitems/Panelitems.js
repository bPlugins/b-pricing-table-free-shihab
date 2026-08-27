import { __ } from '@wordpress/i18n';
import {
  TextControl,
  __experimentalSpacer as Spacer,
  PanelBody,
  ToggleControl,
  TextareaControl,
  __experimentalNumberControl as NumberControl,
  SelectControl,
  PanelRow,
} from '@wordpress/components';
import { ColorControl, Device, IconLibrary, Label } from '../../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../../../../../bpl-tools/utils/functions';
import { getIconColorConfig, PopularToggle } from '../../../../../../utils/options';
import { BControlPro } from '../../../../../../../../bpl-tools/ProControls';

const Panelitems = ({ attributes, setAttributes, arrKey, index, device, premiumProps }) => {
  const { styles, featuresColumn, themeStyle, cycles, options} = attributes;
  const pricingTables = attributes[arrKey];

  const selectedPlan = cycles.find(c => c.isDefault && c.isEnabled)?.cycle || 'monthly';

  // Feature gobal icon color config
  const iconConfig = getIconColorConfig(themeStyle?.theme, styles, "check");

  const uncheckIconConfig = getIconColorConfig(themeStyle?.theme, styles, "uncheck");

  // addFeature Function
  const addFeature = index => {
    const updatedPlans = JSON.parse(JSON.stringify(pricingTables));

    const style = themeStyle?.theme || 'horizontal';
    let icon = '';

    if (
      style === 'horizontal' ||
      style === 'minimal' ||
      style === 'dark' ||
      style === 'switchable' ||
      style === 'dark-minimalist'
    ) {
      icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="m175.1 360.6l280.6-280.7q9.9-9.9 23.2-9.9 13.2 0 23.2 9.9 9.9 10 9.9 23.6 0 13.7-9.9 23.6l-303.8 304.6q-10 10-23.2 10-13.3 0-23.2-10l-142.4-142.3q-9.9-10-9.5-23.6 0.4-13.7 10.4-23.6 9.9-10 23.6-10 13.6 0 23.5 10z"/></svg>`;
    }
    const newFeature = { label: 'New Feature of Price',  isEnable: true, iconColor: '#10b981',icon};

    updatedPlans[index].features.push(newFeature);

    setAttributes({ [arrKey]: updatedPlans });
  };

  // Duplicate Function
  const duplicateFeature = (index, featureIndex) => {
    const updatedPlans = JSON.parse(JSON.stringify(pricingTables));

    const featureToDuplicate = updatedPlans[index].features[featureIndex];
    const duplicatedFeature = { ...featureToDuplicate };
    updatedPlans[index].features.splice(featureIndex + 1, 0, duplicatedFeature);
    setAttributes({ [arrKey]: updatedPlans });
  };

  // Remove Function
  const removeFeature = (index, featureIndex) => {
    const updatedPlans = JSON.parse(JSON.stringify(pricingTables));
    updatedPlans[index].features.splice(featureIndex, 1);
    setAttributes({ [arrKey]: updatedPlans });
  };


  return (
    <div>
      <Spacer />
      {/* Make A Popular Component horizontal-dark-minimalist*/}
      <PopularToggle theme={themeStyle?.theme} pricingTables={pricingTables} index={index} setAttributes={setAttributes} premiumProps={premiumProps} />
      <Spacer />

      {/* Button Highlight Control minimal style -2 */}
      {themeStyle?.theme === 'minimal' && (
        <>
          {pricingTables[index]?.isFeatured === false && (
            <BControlPro
              label={__('Button Highlight', 'section-collection')}
              checked={pricingTables[index]?.id || false}
              onChange={value => setAttributes({ pricingTables: updateData(pricingTables, value, index, 'id') })}
              Component={ToggleControl}
              {...premiumProps}
            />
          )}
        </>
      )}
      <Spacer />

      {/* highlightText minimal-3-4-5 */}
      {(themeStyle?.theme === 'minimal' || themeStyle?.theme === 'dark' || themeStyle?.theme === 'switchable' || themeStyle?.theme === 'dark-minimalist') && pricingTables[index]?.isFeatured && (
        <BControlPro
          value={(options?.featuredText || '').replace(/<[^>]*>/g, '')}
          label={__('Popular Name :', 'b-pricing-table')}
          placeholder="Enter Your Popular Text"
          onChange={val => setAttributes({ options: updateData(options, val, 'featuredText') })}
          Component={TextControl}
          {...premiumProps}
        />
      )}

      <Spacer />
      {themeStyle?.theme === 'dark-minimalist' && (
        <>
          {/* Title Icon Toggle */}
          <BControlPro
            label={__('Show Title Icon', 'b-pricing-table')}
            checked={pricingTables[index]?.nameIcon?.enabled}
            onChange={val =>
              setAttributes({
                pricingTables: updateData(pricingTables, val, index, 'nameIcon', 'enabled'),
              })
            }
            Component={ToggleControl}
            {...premiumProps}
          />

          <Spacer />

          {/* Title Icon Selector */}
          {pricingTables[index]?.nameIcon?.enabled && (
            <BControlPro
              label={__('Select Title Icon', 'b-pricing-table')}
              value={pricingTables[index]?.nameIcon?.icon}
              onChange={val =>
                setAttributes({
                  pricingTables: updateData(pricingTables, val, index, 'nameIcon', 'icon'),
                })
              }
              Component={IconLibrary}
              {...premiumProps}
            />
          )}
        </>
      )}

      <Spacer />

      {/* Name input 1-2-3-4-5 */}
      <BControlPro
        value={(pricingTables[index]?.name || '').replace(/<[^>]*>/g, '')}
        label={__('Name :', 'b-pricing-table')}
        placeholder="Enter Name"
        onChange={val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'name') })}
        Component={TextControl}
        {...premiumProps}
      />
      <Spacer />

      {(themeStyle?.theme === 'horizontal' || themeStyle?.theme === 'minimal' || themeStyle?.theme === 'dark' || themeStyle?.theme === 'switchable' || themeStyle?.theme === 'dark-minimalist') && (
        <>
          <Spacer />
          <BControlPro
            label={__('Subtitle Show/hidden', 'b-pricing-table')}
            checked={pricingTables[index]?.isSubtitle}
            onChange={val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'isSubtitle') })}
            Component={ToggleControl}
            {...premiumProps}
          />
          <Spacer style={{ marginBottom: '15px' }} />
          {pricingTables[index]?.isSubtitle && (
            <BControlPro
              value={(pricingTables[index]?.nameSubtitle ?? 'Perfect for beginners').replace(/<[^>]*>/g, '')}
              label={__('Sub Title :', 'b-pricing-table')}
              placeholder="Enter Sub Title"
              onChange={val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'nameSubtitle') })}
              Component={TextControl}
              {...premiumProps}
            />
          )}
          <Spacer />
        </>
      )}

      {/* Pricing Toggle for Minimal Theme */}
      {themeStyle?.theme === 'minimal' && (
        <>
          <BControlPro
            label={__('Show Pricing', 'b-pricing-table')}
            checked={pricingTables[index]?.isPriceEnable ?? true}
            onChange={val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'isPriceEnable') })}
            Component={ToggleControl}
            {...premiumProps}
          />
          <Spacer />
        </>
      )}

      {(pricingTables[index]?.isPriceEnable !== false || themeStyle?.theme !== 'minimal') && (
        <>
          {/* Price Currency horizontal-2-3-4-5  */}
          {(themeStyle?.theme === 'horizontal' || themeStyle?.theme === 'minimal' || themeStyle?.theme === 'dark' || themeStyle?.theme === 'switchable' || themeStyle?.theme === 'dark-minimalist') && (
            <BControlPro
              label={__('Currency :', 'b-pricing-table')}
              value={pricingTables[index]?.priceCurrency}
              onChange={val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'priceCurrency') })}
              Component={TextControl}
              {...premiumProps}
            />
          )}
          <Spacer />

          {/* Price Input 1-2-3-5 */}
          {(themeStyle?.theme === 'horizontal' || themeStyle?.theme === 'minimal' || themeStyle?.theme === 'dark' || themeStyle?.theme === 'switchable' || themeStyle?.theme === 'dark-minimalist') && (
            <BControlPro
              min={0}
              step={0.01}
              value={pricingTables[index]?.prices?.[selectedPlan]?.amount ?? 0}
              label={__('Price :', 'b-pricing-table')}
              placeholder="Enter Your Price"
              onChange={val => {
                const path = ['prices', selectedPlan, 'amount'];
                setAttributes({
                  pricingTables: updateData(pricingTables, Number(val), index, ...path),
                });
              }}
              Component={NumberControl}
              {...premiumProps}
            />
          )}
          <Spacer />

          {/* Period Input 1-2-3-4-5 */}
          {(themeStyle?.theme === 'horizontal' || themeStyle?.theme === 'minimal' || themeStyle?.theme === 'dark' || themeStyle?.theme === 'dark-minimalist' || themeStyle?.theme === 'switchable') && (
            <BControlPro
              value={(pricingTables[index]?.prices?.[selectedPlan]?.label || '').replace(/<[^>]*>/g, '')}
              label={__('Period :', 'b-pricing-table')}
              placeholder="Enter Your Period"
              onChange={val => {
                const path = ['prices', selectedPlan, 'label'];
                setAttributes({
                  pricingTables: updateData(pricingTables, val, index, ...path),
                });
              }}
              Component={TextControl}
              {...premiumProps}
            />
          )}
        </>
      )}
      <Spacer />

      {/* Description 1-2-3-4-5 */}
      <BControlPro
        label={__('Description :', 'b-pricing-table')}
        value={(pricingTables[index]?.description || '').replace(/<[^>]*>/g, '')}
        onChange={dec => setAttributes({ pricingTables: updateData(pricingTables, dec, index, 'description') })}
        placeholder="Enter Your Description"
        Component={TextareaControl}
        {...premiumProps}
      />
      <Spacer />

      {/* Button Icon switchable-4-5 */}
      {(themeStyle?.theme === 'switchable' || themeStyle?.theme === 'dark-minimalist') && (
        <BControlPro
          label={__('Button Icon :', 'b-pricing-table')}
          value={pricingTables[index]?.linkIcon}
          onChange={val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'linkIcon') })}
          Component={IconLibrary}
          {...premiumProps}
        />
      )}
      <Spacer />

      {/* Button text */}
      <BControlPro
        value={(pricingTables[index]?.linkLabel || '').replace(/<[^>]*>/g, '')}
        label={__('Button Text :', 'b-pricing-table')}
        placeholder="Enter Button Name"
        onChange={val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'linkLabel') })}
        Component={TextControl}
        {...premiumProps}
      />
      <Spacer />

      {/* Button URL */}
      <BControlPro
        label={__('Button URL :', 'b-pricing-table')}
        value={pricingTables[index]?.link || '#'}
        onChange={url => setAttributes({ pricingTables: updateData(pricingTables, url, index, 'link') })}
        placeholder="Enter URL"
        Component={TextControl}
        {...premiumProps}
      />
      <Spacer />

      {/* Button Open In New Tab */}
      <BControlPro
        label={__('Open In New Tab ', 'b-pricing-table')}
        checked={pricingTables[index]?.isLinkNewTab || false}
        onChange={value => setAttributes({ pricingTables: updateData(pricingTables, value, index, 'isLinkNewTab') })}
        Component={ToggleControl}
        {...premiumProps}
      />
      <Spacer />

      {/* Custom Button Code (PayPal etc.) */}
      <BControlPro
        label={__('Use Custom Button Code', 'b-pricing-table')}
        help={__('Replace the default button with your own HTML, e.g. a PayPal "Buy Now" button.', 'b-pricing-table')}
        checked={pricingTables[index]?.useCustomButton || false}
        onChange={value => setAttributes({ pricingTables: updateData(pricingTables, value, index, 'useCustomButton') })}
        Component={ToggleControl}
        {...premiumProps}
      />
      <Spacer />

      {pricingTables[index]?.useCustomButton && (
        <>
          <BControlPro
            label={__('Custom Button HTML :', 'b-pricing-table')}
            value={pricingTables[index]?.customButtonCode || ''}
            onChange={val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'customButtonCode') })}
            placeholder={__('Paste your PayPal button code here…', 'b-pricing-table')}
            help={__('Paste the HTML from PayPal\'s button generator (paypal.com/buttons). Scripts and event handlers are removed automatically for security.', 'b-pricing-table')}
            rows={7}
            Component={TextareaControl}
            {...premiumProps}
          />
          <Spacer />
        </>
      )}

      {/* Features Panel Body */}
      <PanelBody className="bPlPanelBody" title={__('Features', 'b-pricing-table')} initialOpen={false}>
        {themeStyle?.theme === 'horizontal' && (
          <>
            <PanelRow>
              <Label className="">{__(' Feature Column :', 'b-pricing-table')}</Label>
              <Device />
            </PanelRow>
            <BControlPro
              options={[
                { label: __('Select Feature Column', 'b-pricing-table'), disabled: true },
                { label: __('Two Column', 'b-pricing-table'), value: '2' },
                { label: __('One Column', 'b-pricing-table'), value: '1' },
              ]}
              value={featuresColumn?.[device]}
              onChange={val => {
                setAttributes({ featuresColumn: updateData(featuresColumn, parseInt(val), device) });
              }}
              Component={SelectControl}
              {...premiumProps}
            />
            <Spacer />
          </>
        )}
        <Spacer />

        {/* Check Global Icon Color */}
        {iconConfig && (
          <BControlPro
            label={__('Icon Color', 'b-pricing-table')}
            defaultColor={iconConfig?.defaultColor}
            value={iconConfig?.value}
            onChange={color =>
              setAttributes({
                [iconConfig.styleKey]: updateData(attributes[iconConfig.styleKey], color, ...iconConfig.path),
              })
            }
            Component={ColorControl}
            {...premiumProps}
          />
        )}
        <Spacer />
        {/* UnCheck Global Icon Color */}
        {uncheckIconConfig && (
          <BControlPro
            label={__('UnCheck Icon Color', 'b-pricing-table')}
            defaultColor={uncheckIconConfig?.defaultColor}
            value={uncheckIconConfig?.value}
            onChange={color =>
              setAttributes({
                [uncheckIconConfig.styleKey]: updateData(attributes[uncheckIconConfig.styleKey], color, ...uncheckIconConfig.path),
              })
            }
            Component={ColorControl}
            {...premiumProps}
          />
        )}

        {/* Feature UnCheck Color */}
        {/* {getFeatureJSX(pricingTables[index]?.features, unCheckIconColor, setAttributes, premiumProps)} */}

        <Spacer />
        {/* Feature  Single Icon */}

        {pricingTables[index]?.features?.map((feature, featureIndex) => {
          const { label } = feature;
          return (
            <div key={featureIndex} className="">
              <Spacer style={{ marginBottom: '20px' }} />
              {/* {feature?.isEnable && (
                <BControlPro
                  label={__('Icon :', 'b-pricing-table')}
                  value={icon}
                  onChange={val =>
                    setAttributes({
                      pricingTables: updateData(pricingTables, val, index, 'features', featureIndex, 'icon'),
                    })
                  }
                  Component={IconLibrary}
                  {...premiumProps}
                />
              )} */}

              <Spacer />
              {feature?.isEnable && (
                <BControlPro
                  label={__('Check Icon :', 'b-pricing-table')}
                  value={feature?.icon || ''}
                  onChange={val =>
                    setAttributes({
                      pricingTables: updateData(pricingTables, val, index, 'features', featureIndex, 'icon'),
                    })
                  }
                  Component={IconLibrary}
                  {...premiumProps}
                />
              )}
              {!feature?.isEnable && (
                <BControlPro
                  label={__('UnCheck Icon:', 'b-pricing-table')}
                  value={feature?.icon || ''}
                  onChange={val =>
                    setAttributes({
                      pricingTables: updateData(pricingTables, val, index, 'features', featureIndex, 'icon'),
                    })
                  }
                  Component={IconLibrary}
                  {...premiumProps}
                />
              )}

              <Spacer />

              <BControlPro
                key={featureIndex}
                label={__(`Icon ${feature?.isEnable ? 'Check' : 'UnCheck'}`, 'b-pricing-table')}
                checked={feature?.isEnable}
                onChange={vl =>
                  setAttributes({
                    pricingTables: updateData(pricingTables, vl, index, 'features', featureIndex, 'isEnable'),
                  })
                }
                Component={ToggleControl}
                {...premiumProps}
              />

              <Spacer />
              {/* Feature Label */}
              <BControlPro
                value={label}
                placeholder="Enter Feature"
                onChange={vl =>
                  setAttributes({
                    pricingTables: updateData(pricingTables, vl, index, 'features', featureIndex, 'label'),
                  })
                }
                Component={TextControl}
                {...premiumProps}
              />
              <Spacer />

              <div className="featuresButton">
                {/* Features Duplicate Button */}
                <button className="duplicate" onClick={() => duplicateFeature(index, featureIndex)}>
                  Duplicate
                </button>
                {/* Features Remove Button */}
                <button className="remove" onClick={() => removeFeature(index, featureIndex)}>
                  Delete
                </button>
              </div>
            </div>
          );
        })}

        <Spacer />
        {/* New Features Added */}
        <div className="button-wrapper">
          <button className="addButton" onClick={() => addFeature(index)}>
            + Add Feature
          </button>
        </div>
      </PanelBody>
    </div>
  );
};
export default Panelitems;
