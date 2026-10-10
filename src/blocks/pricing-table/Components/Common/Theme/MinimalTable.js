import { updateData } from '../../../../../../../bpl-tools/utils/functions';
import { disabledIcon, enabledIcon } from '../../../../../utils/icons';
import ToggleButton from './ToggleButton';
import CustomButton from '../CustomButton';
import { sanitizeURL } from '../../../../../utils/sanitize';
import { useState } from 'react';

const MinimalTable = ({ attributes, setAttributes, premiumProps, isBackend = false, RichTextEl }) => {
  const { pricingTables = [], themeStyle, options, cycles,  } = attributes;

  const [selectedPlanFront, setSelectedPlanFront] = useState();
  const activeCycle = cycles.find(c => c?.isEnabled && c?.isDefault)?.cycle;

  return (
    <>
      {/* toggle button */}
      <ToggleButton setFront={setSelectedPlanFront} attributes={attributes} setAttributes={setAttributes} isBackend={isBackend} RichTextEl={RichTextEl} premiumProps={premiumProps} />
      <div className={`pricing-container-mini ${themeStyle?.theme}`}>
        <div className="pricing-wrapper">
          {/* Pricing Content */}
          <div className="pricing-grid">
            {pricingTables?.map((data, index) => (
              <>
                <div key={index} className={` mi-pricing-card-${index} ${data?.isFeatured ? 'popular' : 'pricing-card'}`}>
                  {/* hightlight */}

                  <>
                    {data?.isFeatured && (
                      <RichTextEl
                        className={`${options?.featuredText ? 'popular-tag' : ''}`}
                        tagName="div"
                        value={options?.featuredText || ''}
                        placeholder="Popular Name"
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
                  </>

                  {/* Pricing table header Content */}
                  <div className="card-header">
                    <RichTextEl
                      className="card-h3"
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

                    {(data?.isPriceEnable !== false) && (
                      <div className="price">
                        <>
                          <div className="mi-price">
                            <RichTextEl
                              className="amount"
                              tagName="span"
                              value={data?.priceCurrency || ''}
                              placeholder="Price"
                              onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'priceCurrency') }) : () => {}}
                              premiumProps={premiumProps}
                              isPro={true}
                            />

                            <RichTextEl
                              className="amount"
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
                        </>
                      </div>
                    )}

                    <RichTextEl
                      className="description"
                      tagName="p"
                      value={data?.description}
                      onChange={isBackend ? dec => setAttributes({ pricingTables: updateData(pricingTables, dec, index, 'description') }) : () => {}}
                      placeholder="Enter Your Description"
                      allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                      premiumProps={premiumProps}
                      isPro={true}
                    />

                    {data?.useCustomButton && data?.customButtonCode ? (
                      <CustomButton code={data?.customButtonCode} isBackend={isBackend} />
                    ) : (
                    <a
                      href={sanitizeURL(data?.link || '#')}
                      className="link"
                      target={data.isLinkNewTab ? '_blank' : '_self'}
                      rel={data?.isLinkNewTab ? 'noopener noreferrer' : undefined}
                      onClick={isBackend && (e => e.preventDefault())}
                    >
                      <RichTextEl
                        className={`btn ${data?.isFeatured || data?.id === true ? 'btn-primary' : 'btn-outline'}`}
                        tagName="p"
                        value={data?.linkLabel}
                        placeholder="Button Name"
                        onChange={isBackend ? val => setAttributes({ pricingTables: updateData(pricingTables, val, index, 'linkLabel') }) : () => {}}
                        allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                        premiumProps={premiumProps}
                        isPro={true}
                      />
                    </a>
                    )}
                  </div>

                  {/* features */}
                  <div className="card-features">
                    <ul className="card-ui">
                      {data?.features.map((feature, inx) => (
                        <>
                          <li className="card-li" key={inx}>
                            {feature?.label && feature?.isEnable ? (
                              <div className={`icon icon-${inx}`}> {feature?.icon ? <span dangerouslySetInnerHTML={{ __html: feature.icon }} /> : enabledIcon} </div>
                            ) : feature?.label && !feature?.isEnable ? (
                              <div className="mi-disabledIcon">{feature?.icon ? <span dangerouslySetInnerHTML={{ __html: feature.icon }} /> : disabledIcon}</div>
                            ) : (
                              ''
                            )}
                            <RichTextEl
                              className="card-feature"
                              tagName="span"
                              value={feature?.label}
                              placeholder="Enter Feature"
                              onChange={isBackend ? vl => setAttributes({ pricingTables: updateData(pricingTables, vl, index, 'features', inx, 'label') }) : () => {}}
                              allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                              premiumProps={premiumProps}
                              isPro={true}
                            />
                          </li>
                        </>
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
export default MinimalTable;



