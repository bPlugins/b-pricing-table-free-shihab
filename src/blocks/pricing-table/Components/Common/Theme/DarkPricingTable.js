import { updateData } from '../../../../../../../bpl-tools/utils/functions';
import { disabledIcon, enabledIcon } from '../../../../../utils/icons';
import { useState } from 'react';
import ToggleButton from './ToggleButton';
import CustomButton from '../CustomButton';
import { sanitizeURL } from '../../../../../utils/sanitize';

const DarkPricingTable = ({ attributes, setAttributes, premiumProps, isBackend = false, RichTextEl }) => {
  const { pricingTables = [], themeStyle, options, cycles } = attributes;

  const [selectedPlanFront, setSelectedPlanFront] = useState();
  const activeCycle = cycles.find(c => c?.isEnabled && c?.isDefault)?.cycle;
  return (
    <>
      {/* toggle button */}
      <ToggleButton setFront={setSelectedPlanFront} attributes={attributes} setAttributes={setAttributes} isBackend={isBackend} RichTextEl={RichTextEl} premiumProps={premiumProps} />

      <div className={`dark-pricing-container ${themeStyle?.theme}`}>
        <div className="pricing-table-section">
          <div className="pricing-table-card">
            {pricingTables?.map((data, index) => (
              <div key={index} className={`pricing-card-${index} ${data?.isFeatured ? 'popular' : 'pricing-card'}`}>
                {data.isFeatured && (
                  <RichTextEl
                    className="tag"
                    tagName="span"
                    value={options?.featuredText}
                    placeholder="Enter Your Name "
                    onChange={
                      isBackend
                        ? val => {
                            setAttributes({ options: updateData(options, val, 'featuredText') });
                          }
                        : () => {}
                    }
                    allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                    premiumProps={premiumProps}
                    isPro={true}
                  />
                )}
                <RichTextEl
                  className="pricing-title"
                  tagName="h3"
                  value={data?.name}
                  placeholder="Plan Name"
                  onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'name') }) : () => {}}
                  allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                  premiumProps={premiumProps}
                  isPro={true}
                />
                {/* subtitle */}
                {data?.isSubtitle && (
                  <RichTextEl
                    className="plan-subtitle"
                    tagName="p"
                    value={data?.nameSubtitle || 'Perfect for beginners'}
                    placeholder="Enter Sub Title "
                    onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'nameSubtitle') }) : () => {}}
                    allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                    premiumProps={premiumProps}
                    isPro={true}
                  />
                )}

                <div className="price-row">
                  <div className="pricing">
                    <RichTextEl
                      className="icon price"
                      tagName="p"
                      value={data?.priceCurrency}
                      placeholder="Price"
                      onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'priceCurrency') }) : () => {}}
                      premiumProps={premiumProps}
                      isPro={true}
                    />
                    <RichTextEl
                      className="price"
                      tagName="span"
                      value={isBackend ? String(data?.prices?.[activeCycle]?.amount || 0) : String(data?.prices?.[selectedPlanFront]?.amount || 0)}
                      onChange={val => {
                        const path = ['prices', activeCycle, 'amount'];
                        setAttributes({
                          pricingTables: updateData(pricingTables, val, index, ...path),
                        });
                      }}
                      allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                      premiumProps={premiumProps}
                      isPro={true}
                    />
                  </div>
                  <RichTextEl
                    className="period"
                    tagName="span"
                    placeholder="Period"
                    value={
                      isBackend
                        ? data?.prices?.[activeCycle]?.label
                          ? `/ ${data.prices[activeCycle].label}`
                          : ''
                        : data?.prices?.[selectedPlanFront]?.label
                        ? `/ ${data.prices[selectedPlanFront].label}`
                        : ''
                    }
                    onChange={
                      isBackend
                        ? val => {
                            const cleanedVal = val.replace(/^\s*\/\s*/, '');
                            const path = ['prices', activeCycle, 'label'];
                            setAttributes({
                              pricingTables: updateData(pricingTables, cleanedVal, index, ...path),
                            });
                          }
                        : () => {}
                    }
                    allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                    premiumProps={premiumProps}
                    isPro={true}
                  />
                </div>
                <RichTextEl
                  className="description"
                  tagName="p"
                  value={data?.description}
                  placeholder="Enter Your Description "
                  onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'description') }) : () => {}}
                  allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                  premiumProps={premiumProps}
                  isPro={true}
                />
                {/* features */}
                <ul className="pricing-feature">
                  {data?.features?.map((feature, idx) => (
                    <div className="pricing-fea-icon" key={idx}>
                      {feature?.label && feature?.isEnable ? (
                        <span className={`checkmark icon-${idx}`}>{feature?.icon ? <span dangerouslySetInnerHTML={{ __html: feature.icon }} /> : enabledIcon}</span>
                      ) : feature?.label && !feature?.isEnable ? (
                        <div className="dark-disabledIcon">{feature?.icon ? <span dangerouslySetInnerHTML={{ __html: feature.icon }} /> : disabledIcon}</div>
                      ) : null}
                      <RichTextEl
                        className="feature"
                        tagName="li"
                        value={feature?.label}
                        placeholder="Enter Feature"
                        onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'features', idx, 'label') }) : () => {}}
                        allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                        premiumProps={premiumProps}
                        isPro={true}
                      />
                    </div>
                  ))}
                </ul>
                {/* button */}
                {data?.useCustomButton && data?.customButtonCode ? (
                  <div className={`button ${data?.isFeatured ? 'popularButton' : ''}`}>
                    <CustomButton code={data?.customButtonCode} isBackend={isBackend} />
                  </div>
                ) : data?.linkLabel && (
                  <div className={`button ${data?.isFeatured ? 'popularButton' : ''}`}>
                    <a
                      href={sanitizeURL(data?.link || '#')}
                      className="link-a"
                      target={data?.isLinkNewTab ? '_blank' : '_self'}
                      rel={data?.isLinkNewTab ? 'noopener noreferrer' : undefined}
                      onClick={isBackend ? e => e.preventDefault() : undefined}
                    >
                      <RichTextEl
                        value={data?.linkLabel || ''}
                        placeholder="Button Name"
                        tagName="div"
                        onChange={
                          isBackend
                            ? val =>
                                setAttributes({
                                  pricingTables: updateData(pricingTables, val, index, 'linkLabel'),
                                })
                            : () => {}
                        }
                        allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                        premiumProps={premiumProps}
                        isPro={true}
                      />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default DarkPricingTable;
