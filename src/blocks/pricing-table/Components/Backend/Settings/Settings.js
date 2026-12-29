import { __ } from '@wordpress/i18n';
import { InspectorControls, AlignmentToolbar, BlockControls } from '@wordpress/block-editor';
import { TabPanel, ToolbarGroup, ToolbarButton, Dashicon } from '@wordpress/components';
import {  generalStyleTabs } from '../../../../../utils/options';
import General from './General/General';
import Style from './Style/Style';
import { hasCustomButton } from '../../Common/CustomButton';

const Settings = ({ attributes, displayTables, setAttributes, updatePriceTable, activeIndex, setActiveIndex, device, isBasic }) => {

  const { pricingTables, columns, columnGap, rowGap, textAlign } = attributes;

  const addPricingTable = () => {
    setAttributes({
      pricingTables: [
        ...pricingTables,
        {
          name: __('Ultimate', 'b-pricing-table'),
          nameIcon: {
            enabled: false,
            icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 0 0 .95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 0 0-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 0 0-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 0 0-.363-1.118L2.576 10.1c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 0 0 .951-.69l1.519-4.674z"/></svg>',
          },
          price: 10.99,
          prices: {
            monthly: {
              amount: 20.99,
              label: __('Monthly', 'b-pricing-table'),
            },
            annual: {
              amount: 40.99,
              label: __('Yearly', 'b-pricing-table'),
            },
            lifetime: {
              amount: 60.99,
              label: __('Lifetime', 'b-pricing-table'),
            },
          },
          isFeatured: false,
          id: false,
          priceCurrency: '$',
          isCustomStyle: false,
          period: __('Month', 'b-pricing-table'),
          description: __('Advanced tools for teams', 'b-pricing-table'),
          link: '#',
          linkLabel: __('Enroll Now', 'b-pricing-table'),
          linkIcon:
            '<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M17.707 9.293l-5-5a.999.999 0 10-1.414 1.414L14.586 9H3a1 1 0 100 2h11.586l-3.293 3.293a.999.999 0 101.414 1.414l5-5a.999.999 0 000-1.414z"></path></svg>',
          isLinkNewTab: false,
          color: '#4527a4',
          features: [
            {
              isEnable: true,
              label: __('25GB Disk Space', 'b-pricing-table'),
            },
            {
              isEnable: true,
              label: __('25 Email Accounts', 'b-pricing-table'),
            },
            {
              isEnable: true,
              label: __('50GB Bandwidth', 'b-pricing-table'),
            },
            {
              isEnable: true,
              label: __('25 Subdomains', 'b-pricing-table'),
            },
            {
              isEnable: false,
              label: __('Maintenance', 'b-pricing-table'),
            },
          ],
        },
      ],
    });
    setActiveIndex(pricingTables.length);
  };

  const duplicatePricingTable = e => {
    e.preventDefault();

    if (!pricingTables[activeIndex]) {
      return;
    }

    setAttributes({ pricingTables: [...pricingTables.slice(0, activeIndex), { ...pricingTables[activeIndex] }, ...pricingTables.slice(activeIndex)] });

    setActiveIndex(activeIndex + 1);
  };

  const removePricingTable = e => {
    e.preventDefault();

    setAttributes({ pricingTables: [...pricingTables.slice(0, activeIndex), ...pricingTables.slice(activeIndex + 1)] });

    setActiveIndex(0 === activeIndex ? 0 : activeIndex - 1);
  };

  const { name = '', price = 0, priceCurrency = '', period = '', features = [], linkLabel = '', link = '', isLinkNewTab = false, color = '', useCustomButton, customButtonCode } = displayTables[activeIndex] || {};
  const isCodeHidden = !!(useCustomButton && customButtonCode) && !hasCustomButton({ useCustomButton, customButtonCode });

  const addFeature = e => {
    e.preventDefault();
    updatePriceTable('features', [
      ...features,
      {
        isEnable: true,
        label: __('New Feature of Price', 'b-pricing-table'),
      },
    ]);
  };

  return (
    <>
      <InspectorControls>

        <TabPanel className="bPlTabPanel bptbInspector" activeClass="activeTab" tabs={generalStyleTabs}>
          {tab => (
            <>
              {'general' === tab.name && (
                <General
                  {...{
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
                  }}
                  device={device}
                />
              )}
              {'style' === tab.name && <Style attributes={attributes} setAttributes={setAttributes} device={device} />}
            </>
          )}
        </TabPanel>
      </InspectorControls>

      <BlockControls>
        <ToolbarGroup className="bPlToolbar">
          <ToolbarButton label={__('Add New Price', 'b-pricing-table')} onClick={addPricingTable}>
            <Dashicon icon="plus" />
          </ToolbarButton>
        </ToolbarGroup>

        <AlignmentToolbar value={textAlign} onChange={val => setAttributes({ textAlign: val })} />
      </BlockControls>

      
    </>
  );
};
export default Settings;
