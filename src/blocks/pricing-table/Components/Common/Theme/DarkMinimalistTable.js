import { updateData } from '../../../../../../../bpl-tools/utils/functions';
import { disabledIcon, enabledIcon } from '../../../../../utils/icons';
import { useState } from 'react';
import ToggleButton from './ToggleButton';
import CustomButton from '../CustomButton';
import { sanitizeURL } from '../../../../../utils/sanitize';

const DarkMinimalistTable = ({ attributes, setAttributes, premiumProps ,isBackend = false, RichTextEl}) => {
  const { pricingTables = [], themeStyle, options, cycles } = attributes;

  const [selectedPlanFront, setSelectedPlanFront] = useState();
  const activeCycle = cycles.find(c => c?.isEnabled && c?.isDefault)?.cycle;

  return (
    <>
      {/* toggle button */}
      <ToggleButton setFront={setSelectedPlanFront} attributes={attributes} setAttributes={setAttributes} isBackend={isBackend} RichTextEl={RichTextEl} premiumProps={premiumProps} />

      <div className={`dark-minimalist-container ${themeStyle?.theme}`}>
        <div className="darkMini-pricing-wrapper">
          <div className="pricing-grid">
            {pricingTables.map((data, index) => (
              <div className={`card-${index} ${data?.isFeatured ? 'popular' : 'pricing-card'}`} key={index}>
                {/* Card Header */}
                <div className="card-header">
                  {/* Title Icon and Name */}
                  {data?.nameIcon?.enabled && <span className="icon" dangerouslySetInnerHTML={{ __html: data?.nameIcon?.icon }} />}
                  <RichTextEl
                    className="plan-name"
                    tagName="h3"
                    value={data?.name}
                    placeholder="Plan Name "
                    onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'name') }) : () => {}}
                    allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                    premiumProps={premiumProps}
                    isPro={true}
                  />
                  {/* popular button */}
                  {data.isFeatured && (
                    <>
                      <RichTextEl
                        className="popular-badge"
                        tagName="span"
                        value={options?.featuredText}
                        placeholder="Enter PopularText"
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
                    </>
                  )}
                </div>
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
                {/* Price Section */}
                <div className="price-section">
                  <div className="price-container">
                    <div className="price-currency">
                      {/* <p className="currency ">{data?.priceCurrency}</p> */}
                      <RichTextEl
                        className="currency"
                        tagName="span"
                        value={data?.priceCurrency}
                        placeholder="Price"
                        onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'priceCurrency') }) : () => {}}
                        premiumProps={premiumProps}
                        isPro={true}
                      />
                      <RichTextEl
                        className="price"
                        tagName="span"
                        placeholder="Price"
                        value={isBackend ? String(data?.prices?.[activeCycle]?.amount || 0) : String(data?.prices?.[selectedPlanFront]?.amount || 0)}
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
                </div>

                {/* Description */}
                <RichTextEl
                  className="description"
                  tagName="span"
                  value={data?.description}
                  placeholder="Enter Your Description"
                  onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'description') }) : () => {}}
                  allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                  premiumProps={premiumProps}
                  isPro={true}
                />
                {/* Features List */}
                <div className="features">
                  {data?.features?.map((feature, i) => (
                    <div className="feature" key={i}>
                      <>
                        {feature?.label && feature?.isEnable ? (
                          <span className={`check-icons icon-${index}`}>{feature?.icon ? <span dangerouslySetInnerHTML={{ __html: feature.icon }} /> : enabledIcon}</span>
                        ) : feature?.label && !feature?.isEnable ? (
                          <div className={`darkmini-disabledIcon disableIcon-${index}`}>{feature?.icon ? <span dangerouslySetInnerHTML={{ __html: feature.icon }} /> : disabledIcon}</div>
                        ) : null}

                        <RichTextEl
                          className="feature-text"
                          tagName="span"
                          value={feature?.label}
                          placeholder="Enter Feature"
                          onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'features', i, 'label') }) : () => {}}
                          allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                          premiumProps={premiumProps}
                          isPro={true}
                        />
                      </>
                    </div>
                  ))}
                </div>

                {/* Button */}
                {data?.useCustomButton && data?.customButtonCode ? (
                  <CustomButton code={data?.customButtonCode} isBackend={isBackend} />
                ) : (
                <a
                  href={sanitizeURL(data?.link || '#')}
                  target={data?.isLinkNewTab ? '_blank' : '_self'}
                  rel={data?.isLinkNewTab ? 'noopener noreferrer' : undefined}
                  onClick={isBackend && (e => e.preventDefault())}
                  className={`buy-button ${data.isFeatured ? 'popular-button' : ''}`}
                >
                  <RichTextEl
                    value={data?.linkLabel}
                    tagName="div"
                    placeholder="Button Name"
                    onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'linkLabel') }) : () => {}}
                    allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                    premiumProps={premiumProps}
                    isPro={true}
                  />
                  {data?.linkLabel && <span className="arrow-icon" dangerouslySetInnerHTML={{ __html: data?.linkIcon }} />}
                </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default DarkMinimalistTable;
