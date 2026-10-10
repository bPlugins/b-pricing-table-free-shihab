import { updateData } from '../../../../../../../bpl-tools/utils/functions';
import { disabledIcon, enabledIcon } from '../../../../../utils/icons';
import { useState } from 'react';
import ToggleButton from './ToggleButton';
import CustomButton from '../CustomButton';
import { sanitizeURL } from '../../../../../utils/sanitize';

const HorizontalTable = ({ attributes, setAttributes, isBackend = false, device, premiumProps, RichTextEl }) => {
  const { pricingTables = [], featuresColumn = {}, themeStyle, cycles } = attributes;

  const currentDevice = device || 'desktop';
  const colCount = featuresColumn?.[currentDevice] || 0;

  const [selectedPlanFront, setSelectedPlanFront] = useState();
  const activeCycle = cycles.find(c => c?.isEnabled && c?.isDefault)?.cycle;

  return (
    <>
      {/* toggle button */}
      <ToggleButton setFront={setSelectedPlanFront} attributes={attributes} setAttributes={setAttributes} isBackend={isBackend} RichTextEl={RichTextEl} premiumProps={premiumProps}/>

      {/* HorizontalTable */}
      <div className={`main-container ${themeStyle?.theme}`}>
        {/* main contener */}
        <div className="pricing-container">
          {pricingTables?.map((singleData, idx) => {
            return (
              <div className={`${singleData.isFeatured ? 'featured' : 'pricing-card'} pricing-card-${idx} `} key={idx}>
                {/* Title */}
                <div className={`card-section ${colCount === 1 ? 'card-section-oneCol' : ''}`}>
                  <RichTextEl
                    className="card-h2"
                    tagName="h2"
                    value={singleData?.name}
                    placeholder="Plan Name"
                    onChange={
                      isBackend
                        ? val =>
                            setAttributes({
                              pricingTables: updateData(pricingTables, val, idx, 'name'),
                            })
                        : () => {}
                    }
                    allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                    premiumProps={premiumProps}
                    isPro={true}
                  />
                  {/* subtitle */}
                  {singleData?.isSubtitle && (
                    <RichTextEl
                      className="plan-subtitle"
                      tagName="p"
                      value={singleData?.nameSubtitle || 'Perfect for beginners'}
                      placeholder="Enter Sub Title "
                      onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, idx, 'nameSubtitle') }) : () => {}}
                      allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                      premiumProps={premiumProps}
                      isPro={true}
                    />
                  )}

                  {/* price /period */}
                  <div className="price">
                    <RichTextEl
                      className="amount price-currency"
                      tagName="span"
                      value={singleData?.priceCurrency || ''}
                      placeholder="Price"
                      onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, idx, 'priceCurrency') }) : () => {}}
                      premiumProps={premiumProps}
                      isPro={true}
                    />
                    <RichTextEl
                      className="amount"
                      tagName="span"
                      placeholder="Price "
                      value={isBackend ? String(singleData?.prices?.[activeCycle]?.amount || 0) : String(singleData?.prices?.[selectedPlanFront]?.amount || 0)}
                      onChange={
                        isBackend
                          ? val => {
                              const path = ['prices', activeCycle, 'amount'];
                              setAttributes({
                                pricingTables: updateData(pricingTables, val, idx, ...path),
                              });
                            }
                          : () => {}
                      }
                      allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                      premiumProps={premiumProps}
                      isPro={true}
                    />

                    <RichTextEl
                      className="period"
                      tagName="span"
                      placeholder="Period "
                      value={
                        isBackend
                          ? singleData?.prices?.[activeCycle]?.label
                            ? `/ ${singleData.prices[activeCycle].label}`
                            : ''
                          : singleData?.prices?.[selectedPlanFront]?.label
                          ? `/ ${singleData.prices[selectedPlanFront].label}`
                          : ''
                      }
                      onChange={
                        isBackend
                          ? val => {
                              const cleanedVal = val.replace(/^\s*\/\s*/, '');
                              const path = ['prices', activeCycle, 'label'];
                              setAttributes({
                                pricingTables: updateData(pricingTables, cleanedVal, idx, ...path),
                              });
                            }
                          : () => {}
                      }
                      allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                      {...premiumProps}
                      premiumProps={premiumProps}
                      isPro={true}
                    />
                  </div>
                  <RichTextEl
                    className="description"
                    tagName="p"
                    value={singleData?.description}
                    placeholder="Enter Your description "
                    onChange={
                      isBackend
                        ? val =>
                            setAttributes({
                              pricingTables: updateData(pricingTables, val, idx, 'description'),
                            })
                        : () => {}
                    }
                    allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                    premiumProps={premiumProps}
                    isPro={true}
                  />
                </div>
                {/* feature */}
                <div className={`features-section ${colCount === 1 ? 'featuresOneCol' : ''}`}>
                  <div className="feature-list">
                    {singleData?.features?.map((feature, index) => (
                      <>
                        <div className="feature">
                          <>
                            {/* {feature?.label && feature?.isEnable ? (
                              <span className={`checkmark icon-${index}`}>{enabledIcon}</span>
                            ) : feature?.label && !feature?.isEnable ? (
                              <span className={`disabledIcon disableIcon-${index}`}>{disabledIcon}</span>
                            ) : (
                              ''
                            )} */}

                            {feature?.label && feature?.isEnable ? (
                              <span className={`checkmark icon-${index}`}>{feature?.icon ? <span dangerouslySetInnerHTML={{ __html: feature.icon }} /> : enabledIcon}</span>
                            ) : feature?.label && !feature?.isEnable ? (
                              <span className={`disabledIcon disableIcon-${index}`}>{feature?.icon ? <span dangerouslySetInnerHTML={{ __html: feature.icon }} /> : disabledIcon}</span>
                            ) : (
                              ''
                            )}

                            <RichTextEl
                              className="fea-item"
                              tagName="span"
                              value={feature?.label}
                              placeholder="Enter Feature"
                              onChange={
                                isBackend
                                  ? val =>
                                      setAttributes({
                                        pricingTables: updateData(pricingTables, val, idx, 'features', index, 'label'),
                                      })
                                  : () => {}
                              }
                              allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                              premiumProps={premiumProps}
                              isPro={true}
                            />
                          </>
                        </div>
                      </>
                    ))}
                  </div>
                </div>
                {/* button */}
                <div className="action-section">
                  {singleData?.useCustomButton && singleData?.customButtonCode ? (
                    <CustomButton code={singleData?.customButtonCode} isBackend={isBackend} />
                  ) : (
                  <a
                    href={sanitizeURL(singleData?.link || '#')}
                    className="link-a"
                    target={singleData?.isLinkNewTab ? '_blank' : '_self'}
                    rel={singleData?.isLinkNewTab ? 'noopener noreferrer' : undefined}
                    onClick={isBackend && (e => e.preventDefault())}
                  >
                    <RichTextEl
                      className="get-started"
                      tagName="div"
                      value={singleData.linkLabel}
                      placeholder="Button Name "
                      onChange={
                        isBackend
                          ? val =>
                              setAttributes({
                                pricingTables: updateData(pricingTables, val, idx, 'linkLabel'),
                              })
                          : () => {}
                      }
                      allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                      premiumProps={premiumProps}
                      isPro={true}
                    />
                  </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default HorizontalTable;
