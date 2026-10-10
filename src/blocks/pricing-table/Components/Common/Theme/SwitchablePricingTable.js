import { useState } from 'react';
import { updateData } from '../../../../../../../bpl-tools/utils/functions';
import { disabledIcon, enabledIcon } from '../../../../../utils/icons';
import ToggleButton from './ToggleButton';
import CustomButton from '../CustomButton';
import { sanitizeURL } from '../../../../../utils/sanitize';

const SwitchablePricingTable = ({ attributes, setAttributes, premiumProps,isBackend = false, RichTextEl }) => {
  const { pricingTables = [], themeStyle, options, cycles } = attributes;

  const [selectedPlanFront, setSelectedPlanFront] = useState();
  const activeCycle = cycles.find(c => c?.isEnabled && c?.isDefault)?.cycle;

  return (
    <>
      {/* toggle  */}
      <ToggleButton setFront={setSelectedPlanFront} attributes={attributes} setAttributes={setAttributes} isBackend={isBackend} RichTextEl={RichTextEl} premiumProps={premiumProps} />

      <div className={`pricing-container ${themeStyle?.theme}`}>
        <div className="pricing-wrapper">
          {/* Pricing Cards */}
          <div className="pricing-grid-four">
            {pricingTables.map((plan, index) => (
              <>
                <div className={`pricing-card card-${index} ${plan.isFeatured ? 'popular' : 'regular'}`}>
                  <div className="card-header">
                    <div className="plan-header">
                      <RichTextEl
                        className="plan-name"
                        tagName="h3"
                        value={plan?.name}
                        placeholder="Plan Name"
                        onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'name') }) : () => {}}
                        allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                        premiumProps={premiumProps}
                        isPro={true}
                      />

                      {plan.isFeatured && (
                        <RichTextEl
                          className="popular-badge"
                          tagName="div"
                          placeholder="PopularText"
                          value={options?.featuredText}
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
                    </div>

                    {/* subtitle */}
                    {plan?.isSubtitle && (
                      <RichTextEl
                        className="plan-subtitle"
                        tagName="p"
                        value={plan?.nameSubtitle || 'Perfect for beginners'}
                        placeholder="Enter Sub Title "
                        onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'nameSubtitle') }) : () => {}}
                        allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                        premiumProps={premiumProps}
                        isPro={true}
                      />
                    )}

                    <div className="price-container">
                      {/* price */}
                      <div className="pricing">
                        <RichTextEl
                          className="currency price"
                          tagName="span"
                          value={plan?.priceCurrency || ''}
                          placeholder="Price"
                          onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'priceCurrency') }) : () => {}}
                          premiumProps={premiumProps}
                          isPro={true}
                        />
                        <RichTextEl
                          className="price"
                          tagName="span"
                          value={isBackend ? String(plan?.prices?.[activeCycle]?.amount || 0) : String(plan?.prices?.[selectedPlanFront]?.amount || 0)}
                          placeholder="Price"
                          onChange={
                            isBackend
                              ? val => {
                                  const path = ['prices', activeCycle, 'amount'];
                                  setAttributes({
                                    pricingTables: updateData(pricingTables, val, index, ...path),
                                  });
                                }
                              : () => {}
                          }
                          allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                          premiumProps={premiumProps}
                          isPro={true}
                        />
                      </div>

                      {/* period */}
                      <RichTextEl
                        className={`price-period ${plan.isFeatured ? 'popular' : 'regular'}`}
                        tagName="span"
                        value={
                          isBackend
                            ? plan?.prices?.[activeCycle]?.label
                              ? `/ ${plan?.prices?.[activeCycle].label}`
                              : ''
                            : plan?.prices?.[selectedPlanFront]?.label
                            ? `/ ${plan?.prices?.[selectedPlanFront].label}`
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
                        placeholder="Period"
                        allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                        premiumProps={premiumProps}
                        isPro={true}
                      />
                    </div>

                    <div className={`join-button ${plan.isFeatured ? 'popular' : 'regular'}`}>
                      {plan?.useCustomButton && plan?.customButtonCode ? (
                        <CustomButton code={plan?.customButtonCode} isBackend={isBackend} />
                      ) : (
                      <a
                        className="link-a"
                        href={sanitizeURL(plan?.link || '#')}
                        target={plan?.isLinkNewTab ? '_blank' : '_self'}
                        rel={plan?.isLinkNewTab ? 'noopener noreferrer' : undefined}
                        onClick={isBackend && (e => e.preventDefault())}
                      >
                        <RichTextEl
                          tagName="span"
                          value={plan?.linkLabel}
                          placeholder="Button Name"
                          onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'linkLabel') }) : () => {}}
                          allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                          premiumProps={premiumProps}
                          isPro={true}
                        />
                        {plan?.linkLabel && <span className="arrow-icon" dangerouslySetInnerHTML={{ __html: plan?.linkIcon }} />}
                      </a>
                      )}
                    </div>
                  </div>

                  <div className="card-content">
                    <RichTextEl
                      className="features-title"
                      tagName="h4"
                      value={plan?.description}
                      placeholder="Enter Your Description"
                      onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'description') }) : () => {}}
                      allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                      premiumProps={premiumProps}
                      isPro={true}
                    />
                    {/* feature list */}
                    <ul className="features-list">
                      {plan.features?.map((feature, featureIndex) => (
                        <li key={featureIndex} className="feature-item">
                          <div className={`check-icon-wrapper icon-${featureIndex} ${plan.isFeatured ? 'popular' : 'regular'}`}>
                            {feature?.label?.trim() ? (
                              feature?.isEnable ? (
                                <span className={`check-icon icon-${index}`}>{feature?.icon ? <span dangerouslySetInnerHTML={{ __html: feature.icon }} /> : enabledIcon}</span>
                              ) : (
                                <div className={`switch-disabledIcon disableIcon-${index}`}>{feature?.icon ? <span dangerouslySetInnerHTML={{ __html: feature.icon }} /> : disabledIcon}</div>
                              )
                            ) : null}
                          </div>
                          <RichTextEl
                            tagName="span"
                            className="feature-text"
                            value={feature.label}
                            placeholder="Enter Feature"
                            onChange={
                              isBackend
                                ? val =>
                                    setAttributes({
                                      pricingTables: updateData(pricingTables, val, index, 'features', featureIndex, 'label'),
                                    })
                                : () => {}
                            }
                            allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                            premiumProps={premiumProps}
                            isPro={true}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SwitchablePricingTable;
