import { __, sprintf } from '@wordpress/i18n';
import {
  PanelBody,
  PanelRow,
  TextControl,
  RangeControl,
  __experimentalUnitControl as UnitControl,
  Button,
  Dashicon,
  __experimentalNumberControl as NumberControl,
  CheckboxControl,
  ToggleControl,
  Tooltip
} from '@wordpress/components';

import { emUnit, perUnit, pxUnit } from '../../../../../../../../bpl-tools/utils/options';
import { gearIcon } from '../../../../../../../../bpl-tools/utils/icons';
import {
  ColorControl,
  Device,
  Label
} from '../../../../../../../../bpl-tools/Components';
import { sanitizeCSSValue } from '../../../../../../../../bpl-tools/utils/common';
import ProCard from '../ProCard';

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
    isLinkNewTab,
    isCodeHidden,
    isBasic,
    color,
    device,
    updatePriceTable,
    addFeature,
    removePricingTable,
    duplicatePricingTable,
    addPricingTable,
    setAttributes,
  } = props;

  return (
    <>
      <PanelBody
        className="bPlPanelBody addRemoveItems editItem"
        title={__('Add or Remove Prices', 'b-pricing-table')}
        initialOpen={false}
      >
        {null !== activeIndex && (
          <>
            <h3 className="bplItemTitle">{
              // translators: %d: position of the pricing card.
              sprintf(__('Price No %d:', 'b-pricing-table'), activeIndex + 1)
            }</h3>

            <TextControl
              label={__('Plan Name:', 'b-pricing-table')}
              value={name}
              onChange={val => updatePriceTable('name', val)}
            />

            <NumberControl
              step={0.01}
              className="bPlMT10"
              label={__('Price:', 'b-pricing-table')}
              labelPosition="left"
              value={price}
              onChange={val => updatePriceTable('price', parseFloat(val) || 0)}
            />

            <PanelRow className="bPlMT10">
              <Label className="">{__('Currency:', 'b-pricing-table')}</Label>
              <TextControl value={priceCurrency} onChange={val => updatePriceTable('priceCurrency', val)} />
            </PanelRow>

            <PanelRow className="bPlMT10">
              <Label className="">{__('Period:', 'b-pricing-table')}</Label>
              <TextControl value={period} onChange={val => updatePriceTable('period', val)} />
            </PanelRow>
            {isBasic && <small>{__('The Basic layout does not show the period.', 'b-pricing-table')}</small>}

            <Label>{__('Features:', 'b-pricing-table')}</Label>
            {features?.map((feature, featureIndex) => {
              const { isEnable, label } = feature || {};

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

            <div className="addItem addFeature bPlMT5">
              <Button className="addItem" label={__('Add New Feature', 'b-pricing-table')} onClick={addFeature}>
                <Dashicon icon="plus" />
                {__('Add New Feature', 'b-pricing-table')}
              </Button>
            </div>

            <PanelRow className="bPlMT20">
              <Label className="">{__('Button Label: ', 'b-pricing-table')}</Label>
              <TextControl value={linkLabel} onChange={val => updatePriceTable('linkLabel', val)} />
            </PanelRow>

            {isCodeHidden && <small>{__('This plan has custom button code that is not shown: only links and PayPal forms are. Visitors see the normal button, so set its label and link here.', 'b-pricing-table')}</small>}

            <Label>{__('Link:', 'b-pricing-table')}</Label>
            <TextControl value={link} onChange={val => updatePriceTable('link', val)} />

            <ToggleControl
              className="bPlMT10"
              label={__('Open link in a new tab', 'b-pricing-table')}
              checked={!!isLinkNewTab}
              onChange={val => updatePriceTable('isLinkNewTab', val)}
            />

            <ColorControl
              label={__('Color:', 'b-pricing-table')}
              value={sanitizeCSSValue(color)}
              onChange={val => updatePriceTable('color', val)}
              defaultColor="#f00025"
            />

            <PanelRow className="itemAction bPlMT20 bPlMB15">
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
        <PanelRow className="bPlMT20">
          <Label className="bPlMB5">{__('Columns:', 'b-pricing-table')}</Label>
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
          className="bPlMT20"
          label={__('Column Gap:', 'b-pricing-table')}
          labelPosition="left"
          value={columnGap}
          onChange={val => setAttributes({ columnGap: val })}
          units={[pxUnit(), perUnit(), emUnit()]}
        />

        <UnitControl
          className="bPlMT20"
          label={__('Row Gap:', 'b-pricing-table')}
          labelPosition="left"
          value={rowGap}
          onChange={val => setAttributes({ rowGap: val })}
          units={[pxUnit(), perUnit(), emUnit()]}
        />
      </PanelBody>

      <ProCard
        title={__('More Table Designs', 'b-pricing-table')}
        text={__('Pro adds 5 more table designs, a billing switch and 14 ready-made pricing blocks.', 'b-pricing-table')}
      />
    </>
  );
};

export default General;
