import { __ } from '@wordpress/i18n';
import {
  PanelBody,
  __experimentalSpacer as Spacer,
  PanelRow,
  TextControl,
  RangeControl,
  __experimentalUnitControl as UnitControl,
  Button,
  Dashicon,
  __experimentalNumberControl as NumberControl,
  CheckboxControl,
  Tooltip
} from '@wordpress/components';

import { emUnit, perUnit, pxUnit } from '../../../../../../../../bpl-tools/utils/options';
import { gearIcon } from '../../../../../../../../bpl-tools/utils/icons';
import {
  ColorControl,
  Device,
  Label
} from '../../../../../../../../bpl-tools/Components';
import { AdvertiseCard,} from '../../../../../../../../bpl-tools/ProControls';

const General = props => {
  const {
    activeIndex,
    pricingTables,
    columns,
    columnGap,
    rowGap,
    name,
    price,
    priceCurrency,
    period,
    features,
    linkLabel,
    link,
    color,
    device,
    updatePriceTable,
    addFeature,
    removePricingTable,
    duplicatePricingTable,
    addPricingTable,
    setAttributes,
    attributes,
  } = props;

  const {
    themeStyle,
   
  } = attributes;


  return (
    <>
      {/* theme SelectControl */}

      
      {/* Choose Style */}
      <PanelBody className="bPlPanelBody" title={__('Choose Style', 'section-collection')} initialOpen={true}>
                        <AdvertiseCard planLink="/wp-admin/admin.php?page=b-pricing-table#/pricing" />

      </PanelBody>

      {/* Default */}
       {themeStyle?.theme === 'default' && (
        <>
          {/* <HelpPanel slug={pluginSlug} docsLink={docsLink} /> */}
          <PanelBody
            className="bPlPanelBody addRemoveItems editItem"
            title={__('Add or Remove Prices', 'b-pricing-table')}
            initialOpen={false}
          >
            {null !== activeIndex && (
              <>
                <h3 className="bplItemTitle">{__(`Price No ${activeIndex + 1}:`, 'b-pricing-table')}</h3>

                <TextControl
                  label={__('Plan Name:', 'b-pricing-table')}
                  value={name}
                  onChange={val => updatePriceTable('name', val)}
                />

                <NumberControl
                  step={0.01}
                  className="mt10"
                  label={__('Price:', 'b-pricing-table')}
                  labelPosition="left"
                  value={price}
                  onChange={val => updatePriceTable('price', parseFloat(val))}
                />

                <PanelRow className="mt10">
                  <Label className="">{__('Currency:', 'b-pricing-table')}</Label>
                  <TextControl value={priceCurrency} onChange={val => updatePriceTable('priceCurrency', val)} />
                </PanelRow>

                <PanelRow className="mt10">
                  <Label className="">{__('Period:', 'b-pricing-table')}</Label>
                  <TextControl value={period} onChange={val => updatePriceTable('period', val)} />
                </PanelRow>

                <Label>{__('Features:', 'b-pricing-table')}</Label>
                {features?.map((feature, featureIndex) => {
                  const { isEnable, label } = feature;

                  const removeFeature = e => {
                    e.preventDefault();
                    updatePriceTable('features', [
                      ...features.slice(0, featureIndex),
                      ...features.slice(featureIndex + 1),
                    ]);
                  };

                  return (
                    <PanelRow key={featureIndex} className="editPriceFeature">
                      <CheckboxControl
                        className="priceFeatureIsEnable"
                        checked={isEnable}
                        onChange={val => updatePriceTable('features', val, featureIndex, 'isEnable')}
                      />

                      <TextControl
                        value={label}
                        onChange={val => updatePriceTable('features', val, featureIndex, 'label')}
                      />

                      <Tooltip text={__('Remove the feature', 'b-pricing-table')} placement="top" position="top">
                        <a className="removeItem" onClick={removeFeature}>
                          <Dashicon icon="no" />
                        </a>
                      </Tooltip>
                    </PanelRow>
                  );
                })}

                <div className="addItem addFeature mt5">
                  <Button className="addItem" label={__('Add New Feature', 'b-pricing-table')} onClick={addFeature}>
                    <Dashicon icon="plus" />
                    {__('Add New Feature', 'b-pricing-table')}
                  </Button>
                </div>

                <PanelRow className="mt20">
                  <Label className="">{__('Button Label: ', 'b-pricing-table')}</Label>
                  <TextControl value={linkLabel} onChange={val => updatePriceTable('linkLabel', val)} />
                </PanelRow>

                <Label>{__('Link:', 'b-pricing-table')}</Label>
                <TextControl value={link} onChange={val => updatePriceTable('link', val)} />

                {/* Custom Button Code (PayPal etc.) */}
                <Spacer />
                <AdvertiseCard planLink="/wp-admin/admin.php?page=b-pricing-table#/pricing" />

                <ColorControl
                  label={__('Color:', 'b-pricing-table')}
                  value={color}
                  onChange={val => updatePriceTable('color', val)}
                  defaultColor="#f00025"
                />

                <PanelRow className="itemAction mt20 mb15">
                  {1 < pricingTables?.length && (
                    <Button className="removeItem" label={__('Remove', 'b-pricing-table')} onClick={removePricingTable}>
                      <Dashicon icon="no" />
                      {__('Remove', 'b-pricing-table')}
                    </Button>
                  )}

                  <Button
                    className="duplicateItem"
                    label={__('Duplicate', 'b-pricing-table')}
                    onClick={duplicatePricingTable}
                  >
                    {gearIcon}
                    {__('Duplicate', 'b-pricing-table')}
                  </Button>
                </PanelRow>
              </>
            )}

            <div className="addItem">
              <Button label={__('Add New Price', 'b-pricing-table')} onClick={addPricingTable}>
                <Dashicon icon="plus" />
                {__('Add New Price', 'b-pricing-table')}
              </Button>
            </div>
          </PanelBody>
          <PanelBody className="bPlPanelBody" title={__('Layout Settings', 'b-pricing-table')} initialOpen={false}>
            <PanelRow className="mt20">
              <Label className="mb5">{__('Columns:', 'b-pricing-table')}</Label>
              <Device />
            </PanelRow>
            <RangeControl
              value={columns[device]}
              onChange={val => {
                setAttributes({ columns: { ...columns, [device]: val } });
              }}
              min={1}
              max={6}
              step={1}
              beforeIcon="grid-view"
            />

            <UnitControl
              className="mt20"
              label={__('Column Gap:', 'b-pricing-table')}
              labelPosition="left"
              value={columnGap}
              onChange={val => setAttributes({ columnGap: val })}
              units={[pxUnit(), perUnit(), emUnit()]}
            />

            <UnitControl
              className="mt20"
              label={__('Row Gap:', 'b-pricing-table')}
              labelPosition="left"
              value={rowGap}
              onChange={val => setAttributes({ rowGap: val })}
              units={[pxUnit(), perUnit(), emUnit()]}
            />
          </PanelBody>
        </>
       )}

      
    </>
  );
};

export default General;
