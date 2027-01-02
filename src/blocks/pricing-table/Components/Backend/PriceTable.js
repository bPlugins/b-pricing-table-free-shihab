import { useEffect, useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { RichText } from '@wordpress/block-editor';

import PriceFeatures from '../Common/PriceFeatures';
import CustomButton, { hasCustomButton } from '../Common/CustomButton';
import { toText } from '../../../../utils/data';
import { sanitizeURL } from '../../../../utils/sanitize';

const PriceTable = ({ priceTable, index, itemId, className, activeIndex, setActiveIndex, updatePriceTable }) => {
    const { name, price, priceCurrency, period, link, linkLabel, features, customButtonCode } = priceTable;

    const isStandard = className.includes('standard');
    const isUltimate = className.includes('ultimate');
    const isBasic = !isStandard && !isUltimate;
        
    const priceItem = useRef(null);
    const priceAmountWrap = useRef(null);

    useEffect(() => {
        if (isUltimate) {
            const widthOfPriceWrap = priceItem?.current?.clientHeight / 100 * 82;

            priceAmountWrap.current.style.width = `${widthOfPriceWrap}px`;
            priceAmountWrap.current.style.top = `${widthOfPriceWrap / 2}px`;
            priceAmountWrap.current.style.left = `${-widthOfPriceWrap / 2 + 60}px`;
        }
    }, [className, priceItem, priceAmountWrap]);

    const priceAmountEl = <span className='priceAmount bptbPriceAmount'>{toText(priceCurrency)}{toText(price) || 0}</span>;
    const pricePeriodEl = <RichText className='pricePeriod bptbPricePeriod' tagName='span' value={period} onChange={val => updatePriceTable('period', val)} placeholder={__('Period', 'b-pricing-table')} />;

    return <div key={index} onClick={() => setActiveIndex(index)} className={`${index === activeIndex ? 'bPlNowEditing' : ''}`} id={`${itemId}-${index}`}>
        <div className='priceItem bptbPriceItem' ref={priceItem}>
            <RichText className='priceName bptbPriceName' tagName='h3' value={name} onChange={val => updatePriceTable('name', val)} placeholder={__('Plan Name', 'b-pricing-table')} />

            {isStandard || isUltimate ? <div className='priceAmountWrap bptbPriceAmountWrap' ref={priceAmountWrap}>{priceAmountEl}{period ? ` / ` : ''}{pricePeriodEl}</div> : ''}

            <PriceFeatures features={features} />

            {!isStandard && !isUltimate ? <div className='priceAmountWrap bptbPriceAmountWrap'>{priceAmountEl}</div> : ''}
            {!isBasic && <br />}

            {/* {!isStandard && !isUltimate ? <div className='priceAmountWrap bptbPriceAmountWrap'>{priceAmountEl}{period ? ` /` : ''}{pricePeriodEl}</div> : ''}
            {!isBasic && <br />} */}

            {hasCustomButton(priceTable)
                ? <CustomButton code={customButtonCode} isBackend={true} />
                : linkLabel && <RichText className='priceLink bptbPriceLink' tagName='a' value={linkLabel} href={sanitizeURL(link)} onChange={val => updatePriceTable('linkLabel', val)} placeholder={__('Link Label', 'b-pricing-table')} />}
        </div>

    </div>;
}
export default PriceTable;