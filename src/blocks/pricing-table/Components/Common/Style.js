import { mobileBreakpoint, tabBreakpoint } from '../../../../../../bpl-tools/utils/data';
import { getBoxCSS, getShadowCSS, getSpaceCSS, getTypoCSS, isValidCSS } from '../../../../../../bpl-tools/utils/getCSS';
import { prefix } from '../../../../utils/data';
import { generateGradientTextCSS, getBorderCSS } from '../../../../utils/frontendFunctions';


const Style = ({ attributes, id, isStandard }) => {
	const { pricingTables = [], columnGap, rowGap, textAlign, padding, shadow, styles,featuresColumn, themeStyle, options, cyclesStyle } = attributes ;

	// Default
	const mainSl = `#${id}`;
	const tableSl = `${mainSl} .${prefix}`;
	const blockSl = `${mainSl} .bBlocksPricingTableSection`;
	const bptbPricingCycles = `${blockSl} .bptbPricing-cycles`;
	const toggleContainer = `${blockSl} .toggle-container`;
	const toggleButton = `${toggleContainer} .toggle-button`;
	const discount = `${toggleButton} .discount`;
	const activePlan = `${bptbPricingCycles} .active-plan`;
	const inactivePlan = `${bptbPricingCycles} .inactive-plan`;

	//horizontal theme
	const mainContainer = `${blockSl} .main-container.${themeStyle?.theme}`;
	const pricingContainer = `${mainContainer} .pricing-container`;
	const pricingCard = `${pricingContainer} .pricing-card`;
	const cardSection = `${pricingCard} .card-section`;
	const cardH2 = `${cardSection} .card-h2`;
	const planSubtitle = `${cardSection} .plan-subtitle`;
	const price = `${cardSection} .price`;
	const amount = `${price} .amount`;
	const period = `${price} .period`;
	const description = `${cardSection} .description`;
	const featuresSection = `${pricingCard} .features-section`;
	const featureList = `${featuresSection} .feature-list`;
	const feature = `${featureList} .feature`;
	const disabledIcon = `${feature} .disabledIcon`;
	const checkmark = `${feature} .checkmark`;
	const feaTtem = `${feature} .fea-item`;
	const actionSection = `${pricingCard} .action-section`;
	const linka = `${actionSection} .link-a`;
	const getStarted = `${linka} .get-started`;
	const featured = `${pricingContainer} .featured`;
	const featuredCardSection = `${featured} .card-section`;
	const featuredCardH2 = `${featuredCardSection} .card-h2`;
	const featuredPlanSubtitle = `${featuredCardSection} .plan-subtitle`;
	const featuredPrice = `${featuredCardSection} .price`;
	const featuredAmount = `${featuredPrice} .amount`;
	const featuredPeriod = `${featuredPrice} .period`;
	const featuredDescription = `${featuredCardSection} .description`;
	const featuredSection = `${featured} .features-section`;
	const featuredList = `${featuredSection} .feature-list`;
	const featuredFeature = `${featuredList} .feature`;
	const featuredDisabledIcon = `${featuredFeature} .disabledIcon`;
	const featuredCheckmark = `${featuredFeature} .checkmark`;
	const featuredFeaItem = `${featuredFeature} .fea-item`;
	const featuredActionSection = `${featured} .action-section`;
	const featuredlinka = `${featured} .link-a`;
	const featuredGetStarted = `${featuredlinka} .get-started`;

     // minimal
	const pricingContainerTwo = `${blockSl} .pricing-container-mini.${themeStyle?.theme}`;
	const pricingWrapper = `${pricingContainerTwo} .pricing-wrapper`;
	const pricingGridTwo = `${pricingWrapper} .pricing-grid`;
	const pricingCardTwo = `${pricingGridTwo} .pricing-card`;

	const cardHeader = `${pricingCardTwo} .card-header`;
	const cardH3 = `${cardHeader} .card-h3`;
	const miPlanSubtitle = `${cardHeader} .plan-subtitle`;
	const priceTwo = `${cardHeader} .price`;
	const miPrice = `${priceTwo} .mi-price`;
	const miIcon = `${miPrice} .mi-icon`;
	const amountTwo = `${priceTwo} .amount`;
	const periodTwo = `${priceTwo} .period`;
	const descriptionTwo = `${cardHeader} .description`;
	const btn = `${cardHeader} .btn`;
	const btnOutline = `${cardHeader} .btn-outline`;
	const cardFeatures = `${pricingCardTwo} .card-features`;
	const cardUi = `${cardFeatures} .card-ui`;
	const cardLi = `${cardUi} .card-li`;
	const miDisabledIcon = `${cardLi} .mi-disabledIcon`;
	const icon = `${cardLi} .icon`;

    // mini popular
	const miPopular = `${pricingGridTwo} .popular`;
	const miPopularTag = `${miPopular} .popular-tag`;
	const miCardHeader = `${miPopular} .card-header`;
	const poluarCardH3 = `${miPopular} .card-h3`;
	const miPopularPlanSubtitle = `${miCardHeader} .plan-subtitle`;
	const PopularPriceTwo = `${miCardHeader} .price`;
	const popularMiPrice = `${PopularPriceTwo} .mi-price`;
	const popularAmountTwo = `${popularMiPrice} .amount`;
	const popularPeriodTwo = `${PopularPriceTwo} .period`;
	const popularDescriptionTwo = `${miCardHeader} .description`;
    const popularBtn = `${miCardHeader} .btn`;
	const popularBtnPrimary = `${miCardHeader} .btn-primary`;
	const popularCardFeatures = `${miPopular} .card-features`;
	const popularCardUi = `${popularCardFeatures} .card-ui`;
	const popularCardLi = `${popularCardUi} .card-li`;
	const popularMiDisabledIcon = `${popularCardLi} .mi-disabledIcon`;
	const popularIcon = `${popularCardLi} .icon`;


	//darkPricing dynamicCSS ClassName;
	const darkPricingContainer = `${blockSl} .dark-pricing-container.${themeStyle?.theme}`;
	const pricingTableSection = `${darkPricingContainer} .pricing-table-section`;
	const pricingTableCard = `${pricingTableSection} .pricing-table-card`;
	const darkPricingCard = `${pricingTableCard} .pricing-card`;
	const pricingTitle = `${darkPricingCard} .pricing-title`;
	const darkPlanSubtitle = `${darkPricingCard} .plan-subtitle`;
	const priceRow = `${darkPricingCard} .price-row`;
	const pricing = `${priceRow} .pricing`;
	const darkPrice = `${priceRow} .price`;
	const darkPeriod = `${priceRow} .period`;
	const darkDescription = `${darkPricingCard} .description`;
	const pricingFeature = `${darkPricingCard} .pricing-feature`;
	const pricingFeaIcon = `${pricingFeature} .pricing-fea-icon`;
	const darkDisabledIcon = `${pricingFeaIcon} .dark-disabledIcon`;
	const darkCheckmark = `${pricingFeaIcon} .checkmark`;
	const darkFeature = `${pricingFeaIcon} .feature`;
	const button = `${darkPricingCard} .button`;
	const linkA = `${button} .link-a`;

	// most popular class
	const popular = `${pricingTableCard} .popular`;
	const tag = `${popular} .tag`;
	const popularPricingTitle = `${popular} .pricing-title`;
	const popularDarkPlanSubtitle = `${popular} .plan-subtitle`;
	const popularPriceRow = `${popular} .price-row`;
	const popularPricing = `${popularPriceRow} .pricing`;
	const popularPrice = `${popularPriceRow} .price`;
	const popularPeriod = `${popularPriceRow} .period`;
	const popularDescription = `${popular} .description`;
	const popularPricingFeature = `${popular} .pricing-feature`;
	const popularPricingFeaIcon = `${popularPricingFeature} .pricing-fea-icon`;
	const popularDisabledIcon = `${popularPricingFeaIcon} .dark-disabledIcon`;
	const popularCheckmark = `${popularPricingFeaIcon} .checkmark`;
	const popularfeature = `${popularPricingFeaIcon} .feature`;
	const popularButton = `${popular} .button`;
	const popularButtonn = `${popular} .popularButton`;
	const popularButtonlinkA = `${popularButtonn} .link-a`;


    // switch
	const swPricingContainer = `${blockSl} .pricing-container.${themeStyle?.theme}`;
	const swPricingWrapper = `${swPricingContainer} .pricing-wrapper`;
	const swPricingGrid = `${swPricingWrapper} .pricing-grid-four`;
	// regular
	const pricingCardRegular = `${swPricingGrid} .pricing-card.regular`;
	const swCardHeader = `${pricingCardRegular} .card-header`;
	const planHeader = `${swCardHeader} .plan-header`;
	const planName = `${planHeader} .plan-name`;
	const swPlanSubtitle = `${swCardHeader} .plan-subtitle`;
	const priceContainer = `${swCardHeader} .price-container`;
	const swPricing = `${priceContainer} .pricing`;
	const currency = `${swPricing} .currency`;
	const swPrice = `${swPricing} .price`;
	const pricePeriod = `${priceContainer} .price-period`;
	const joinButton = `${swCardHeader} .join-button`;
	const arrowIcon = `${joinButton} .arrow-icon`;
	const swLinkA = `${joinButton} .link-a`;
	const cardContent = `${pricingCardRegular} .card-content`;
	const featuresTitle = `${cardContent} .features-title`;
	const featuresList = `${cardContent} .features-list`;
	const featureItem = `${featuresList} .feature-item`;
	const checkIconWrapper = `${featureItem} .check-icon-wrapper`;
	const switchDisabledIcon = `${checkIconWrapper} .switch-disabledIcon`;
	const checkIcon = `${checkIconWrapper} .check-icon`;
	const featureText = `${featureItem} .feature-text`;
	// Popular
	const pricingCardPopular = `${swPricingGrid} .pricing-card.popular`;
	const cardHeaderPopular = `${pricingCardPopular} .card-header`;
	const planHeaderPopular = `${cardHeaderPopular} .plan-header`;
	const planNamePopular = `${planHeaderPopular} .plan-name`;
	const swPopularPlanSubtitle = `${cardHeaderPopular} .plan-subtitle`;
	const popularBadge = `${planHeaderPopular} .popular-badge`;
	const priceContainerPopular = `${cardHeaderPopular} .price-container`;
	const pricePopular = `${priceContainerPopular} .price`;
	const pricePeriodPopular = `${priceContainerPopular} .price-period`;

	const joinButtonPopular = `${cardHeaderPopular} .join-button`;
	const arrowIconPopular = `${joinButtonPopular} .arrow-icon`;
	const linkAPopular = `${joinButtonPopular} .link-a`;
	const cardContentPopular = `${pricingCardPopular} .card-content`;
	const featuresTitlePopular = `${cardContentPopular} .features-title`;
	const featuresListPopular = `${cardContentPopular} .features-list`;
	const featureItemPopular = `${featuresListPopular} .feature-item`;
	const checkIconWrapperPopular = `${featureItemPopular} .check-icon-wrapper`;
	const switchDisabledIconPopular = `${checkIconWrapperPopular} .switch-disabledIcon`;
	const checkIconPopular = `${checkIconWrapperPopular} .check-icon`;
	const featureTextPopular = `${featureItemPopular} .feature-text`;

	// generate gradient string function Popular Pricing
	const generateGradientString = (gradient) => {
		if (!gradient) return '';

		const { type, radialType, colors, angel, centerPositions } = gradient;

		const colorStops = colors.map(c => `${c.color} ${c.position}%`).join(', ');

		if (type === 'linear') {
			return `linear-gradient(${angel}deg, ${colorStops})`;
		} else {
			return `radial-gradient(${radialType} at ${centerPositions.x}% ${centerPositions.y}%, ${colorStops})`;
		}
	};

   // darkMinimalist
	const darkMinimalistContainer = `${blockSl} .dark-minimalist-container.${themeStyle?.theme}`;
	const darkMiniPricingWrapper = `${darkMinimalistContainer} .darkMini-pricing-wrapper`;
	const darkMiniPricingGrid = `${darkMiniPricingWrapper} .pricing-grid`;
	const darkMiniPricingCard = `${darkMiniPricingGrid} .pricing-card`;
	const darkMiniCardHeader = `${darkMiniPricingCard} .card-header`;
	const darkMiniIcon = `${darkMiniCardHeader} .icon`;
	const darkMiniPlanName = `${darkMiniCardHeader} .plan-name`;
	const darkMiniPlanSubtitle = `${darkMiniPricingCard} .plan-subtitle`;
	const darkMiniPriceSection = `${darkMiniPricingCard} .price-section`;
	const darkMiniPriceContainer = `${darkMiniPriceSection} .price-container`;
	const darkMiniPriceCurrency = `${darkMiniPriceContainer} .price-currency`;
	const darkMiniCurrency = `${darkMiniPriceCurrency} .currency`;
	const darkMiniPrice = `${darkMiniPriceCurrency} .price`;
	const darkMiniPeriod = `${darkMiniPriceContainer} .period`;
	const darkMiniDescription = `${darkMiniPricingCard} .description`;
	const darkMiniFeatures = `${darkMiniPricingCard} .features`;
	const darkMiniFeature = `${darkMiniFeatures} .feature`;
	const darkminiDisabledIcon = `${darkMiniFeature} .darkmini-disabledIcon`;

	const darkMiniCheckIcons = `${darkMiniFeature} .check-icons`;
	const darkMiniFeatureText = `${darkMiniFeature} .feature-text`;
	const darkMiniBuyButton = `${darkMiniPricingCard} .buy-button`;
	const darkMiniArrowIcon = `${darkMiniBuyButton} .arrow-icon`;
	// popular
	const darkMiniPopular = `${darkMiniPricingGrid} .popular`;
	const darkMiniPopularBadge = `${darkMiniPopular} .popular-badge`;
	const darkMiniPopularCardHeader = `${darkMiniPopular} .card-header`;
	const darkMiniPopularIcon = `${darkMiniPopularCardHeader} .icon`;
	const darkMiniPopularPlanName = `${darkMiniPopularCardHeader} .plan-name`;
	const darkMiniPopularPlanSubtitle = `${darkMiniPopular} .plan-subtitle`;
	const darkMiniPopularPriceSection = `${darkMiniPopular} .price-section`;
	const darkMiniPopularPriceContainer = `${darkMiniPopularPriceSection} .price-container`;
	const darkMiniPopularPriceCurrency = `${darkMiniPopularPriceContainer} .price-currency`;
	const darkMiniPopularCurrency = `${darkMiniPopularPriceCurrency} .currency`;
	const darkMiniPopularPrice = `${darkMiniPopularPriceCurrency} .price`;
	const darkMiniPopularPeriod = `${darkMiniPopularPriceContainer} .period`;
	const darkMiniPopularDescription = `${darkMiniPopular} .description`;

	const darkMiniPopularFeatures = `${darkMiniPopular} .features`;
	const darkMiniPopularFeature = `${darkMiniPopularFeatures} .feature`;
	const darkMiniPopularDisabledIcon = `${darkMiniPopularFeature} .darkmini-disabledIcon`;
	const darkMiniPopularCheckIcons = `${darkMiniPopularFeature} .check-icons`;
	const darkMiniPopularFeatureText = `${darkMiniPopularFeature} .feature-text`;

	const darkMiniPopularBuyButton = `${darkMiniPopular} .buy-button`;
	const darkMiniPopularArrowIcon = `${darkMiniPopularBuyButton} .arrow-icon`;
	const darkMiniPopularButton = `${darkMiniPopular} .popular-button`;

	return <style dangerouslySetInnerHTML={{
		__html: `
	    ${getTypoCSS('', cyclesStyle?.active?.typo)?.googleFontLink}
	    ${getTypoCSS('', cyclesStyle?.inActive?.typo)?.googleFontLink}
	    ${getTypoCSS('', cyclesStyle?.discount?.typo)?.googleFontLink}
	    ${getTypoCSS('', styles?.nameTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.amountTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.periodTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.desTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.features?.typo)?.googleFontLink}
	    ${getTypoCSS('', styles?.buttonStyle?.typo)?.googleFontLink}
	    ${getTypoCSS('', styles?.featured?.titleTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.featured?.amountTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.featured?.periodTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.featured?.desTypo)?.googleFontLink}
        ${getTypoCSS('', styles?.featured?.features?.typo)?.googleFontLink}
	    ${getTypoCSS('', styles?.featured?.buttonStyle?.typo)?.googleFontLink}






		${getTypoCSS('', options?.popularTypo)?.googleFontLink}
		${getTypoCSS('', styles?.nameTypo)?.googleFontLink}
		${getTypoCSS('', styles?.featured?.titleTypo)?.googleFontLink}
		${getTypoCSS('', styles?.amountTypo)?.googleFontLink}
		${getTypoCSS('', styles?.featured?.amountTypo)?.googleFontLink}
		${getTypoCSS('', styles?.periodTypo)?.googleFontLink}
		${getTypoCSS('', styles?.featured?.periodTypo)?.googleFontLink}
		${getTypoCSS('', styles?.desTypo)?.googleFontLink}
		${getTypoCSS('', styles?.featured?.desTypo)?.googleFontLink}
		${getTypoCSS('', styles?.buttonStyle?.typo)?.googleFontLink}
		${getTypoCSS('', styles?.featured?.buttonStyle?.typo)?.googleFontLink}
		${getTypoCSS('', styles?.features?.typo)?.googleFontLink}
		${getTypoCSS('', styles?.featured?.features?.typo)?.googleFontLink}


		${getTypoCSS('', styles?.nameTypo)?.googleFontLink}
		${getTypoCSS('', styles?.featured?.titleTypo)?.googleFontLink}
		${getTypoCSS('', options?.popularTypo)?.googleFontLink}
		${getTypoCSS('', styles?.amountTypo)?.googleFontLink}
		${getTypoCSS('', styles?.featured?.amountTypo)?.googleFontLink}
		${getTypoCSS('', styles?.periodTypo)?.googleFontLink}
		${getTypoCSS('', styles?.featured?.periodTypo)?.googleFontLink}
		${getTypoCSS('', styles?.desTypo)?.googleFontLink}
		${getTypoCSS('', styles?.featured?.desTypo)?.googleFontLink}
		${getTypoCSS('', styles?.featured?.features?.typo)?.googleFontLink}
		${getTypoCSS('', styles?.features?.typo)?.googleFontLink}
		${getTypoCSS('', styles?.buttonStyle?.typo)?.googleFontLink}
		${getTypoCSS('', styles?.featured?.buttonStyle?.typo)?.googleFontLink}



        ${getTypoCSS('', styles?.nameTypo)?.googleFontLink}
        ${getTypoCSS('', styles?.subNameTypo)?.googleFontLink}
        ${getTypoCSS('', styles?.featured?.subTitleTypo)?.googleFontLink}
        ${getTypoCSS('', styles?.amountTypo)?.googleFontLink}
        ${getTypoCSS('', styles?.periodTypo)?.googleFontLink}
        ${getTypoCSS('', styles?.buttonStyle?.typo)?.googleFontLink}
        ${getTypoCSS('', styles?.desTypo)?.googleFontLink}
        ${getTypoCSS('', styles?.features?.typo)?.googleFontLink}
        ${getTypoCSS('', styles?.featured?.titleTypo)?.googleFontLink}
        ${getTypoCSS('', styles?.featured?.amountTypo)?.googleFontLink}
        ${getTypoCSS('', styles?.featured?.periodTypo)?.googleFontLink}
        ${getTypoCSS('', styles?.featured?.buttonStyle?.typo)?.googleFontLink}
        ${getTypoCSS('', styles?.featured?.desTypo)?.googleFontLink}
        ${getTypoCSS('', styles?.featured?.features?.typo)?.googleFontLink}
        ${getTypoCSS('', options?.popularTypo)?.googleFontLink}


	    ${getTypoCSS('', styles?.nameTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.currencyTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.amountTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.periodTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.desTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.features?.typo)?.googleFontLink}
	    ${getTypoCSS('', styles?.buttonStyle?.typo)?.googleFontLink}
	    ${getTypoCSS('', options?.popularTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.featured?.titleTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.featured?.amountTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.featured?.currencyTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.featured?.periodTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.featured?.desTypo)?.googleFontLink}
	    ${getTypoCSS('', styles?.featured?.features?.typo)?.googleFontLink}
	    ${getTypoCSS('', styles?.featured?.buttonStyle?.typo)?.googleFontLink}




        ${getTypoCSS(activePlan, cyclesStyle?.active?.typo)?.styles}
        ${getTypoCSS(inactivePlan, cyclesStyle?.inActive?.typo)?.styles}
        ${getTypoCSS(discount, cyclesStyle?.discount?.typo)?.styles}
        ${getTypoCSS(amount, styles?.amountTypo)?.styles}
        ${getTypoCSS(cardH2, styles?.nameTypo)?.styles}
        ${getTypoCSS(amount, styles?.amountTypo)?.styles}
        ${getTypoCSS(period, styles?.periodTypo)?.styles}
        ${getTypoCSS(description, styles?.desTypo)?.styles}
        ${getTypoCSS(feaTtem, styles?.features?.typo)?.styles}
        ${getTypoCSS(getStarted, styles?.buttonStyle?.typo)?.styles}
        ${getTypoCSS(featuredCardH2, styles?.featured?.titleTypo)?.styles}
        ${getTypoCSS(featuredAmount, styles?.featured?.amountTypo)?.styles}
        ${getTypoCSS(featuredPeriod, styles?.featured?.periodTypo)?.styles}
        ${getTypoCSS(featuredDescription, styles?.featured?.desTypo)?.styles}
		${getTypoCSS(featuredFeaItem, styles?.featured?.features?.typo)?.styles}
        ${getTypoCSS(featuredGetStarted, styles?.featured?.buttonStyle?.typo)?.styles}



		${getTypoCSS(miPopularTag, options?.popularTypo)?.styles}
		${getTypoCSS(cardH3, styles?.nameTypo)?.styles}
		${getTypoCSS(poluarCardH3, styles?.featured?.titleTypo)?.styles}
		${getTypoCSS(amountTwo, styles?.amountTypo)?.styles}
		${getTypoCSS(popularAmountTwo, styles?.featured?.amountTypo)?.styles}
		${getTypoCSS(periodTwo, styles?.periodTypo)?.styles}
		${getTypoCSS(popularPeriodTwo, styles?.featured?.periodTypo)?.styles}
		${getTypoCSS(descriptionTwo, styles?.desTypo)?.styles}
		${getTypoCSS(popularDescriptionTwo, styles?.featured?.desTypo)?.styles}
		${getTypoCSS(btn, styles?.buttonStyle?.typo)?.styles}
		${getTypoCSS(popularBtn, styles?.featured?.buttonStyle?.typo)?.styles}
		${getTypoCSS(cardUi, styles?.features?.typo)?.styles}
		${getTypoCSS(popularCardUi, styles?.featured?.features?.typo)?.styles}


		${getTypoCSS(pricingTitle, styles?.nameTypo)?.styles}
		${getTypoCSS(popularPricingTitle, styles?.featured?.titleTypo)?.styles}
		${getTypoCSS(tag, options?.popularTypo)?.styles}
		${getTypoCSS(darkPrice, styles?.amountTypo)?.styles}
		${getTypoCSS(popularPrice, styles?.featured?.amountTypo)?.styles}
		${getTypoCSS(darkPeriod, styles?.periodTypo)?.styles}
		${getTypoCSS(popularPeriod, styles?.featured?.periodTypo)?.styles}
		${getTypoCSS(darkDescription, styles?.desTypo)?.styles}
		${getTypoCSS(popularDescription, styles?.featured?.desTypo)?.styles}
		${getTypoCSS(popularfeature, styles?.featured?.features?.typo)?.styles}
		${getTypoCSS(darkFeature, styles?.features?.typo)?.styles}
		${getTypoCSS(button, styles?.buttonStyle?.typo)?.styles}
		${getTypoCSS(popularButton, styles?.featured?.buttonStyle?.typo)?.styles}




        ${getTypoCSS(planName, styles?.nameTypo)?.styles}
        ${getTypoCSS(swPrice, styles?.amountTypo)?.styles}
        ${getTypoCSS(pricePeriod, styles?.periodTypo)?.styles}
        ${getTypoCSS(swLinkA, styles?.buttonStyle?.typo)?.styles}
        ${getTypoCSS(featuresTitle, styles?.desTypo)?.styles}
        ${getTypoCSS(featureText, styles?.features?.typo)?.styles}
        ${getTypoCSS(planNamePopular, styles?.featured?.titleTypo)?.styles}
        ${getTypoCSS(pricePopular, styles?.featured?.amountTypo)?.styles}
        ${getTypoCSS(pricePeriodPopular, styles?.featured?.periodTypo)?.styles}
		${getTypoCSS(joinButtonPopular, styles?.featured?.buttonStyle?.typo)?.styles}
		${getTypoCSS(featuresTitlePopular, styles?.featured?.desTypo)?.styles}
		${getTypoCSS(featureTextPopular, styles?.featured?.features?.typo)?.styles}
		${getTypoCSS(popularBadge, options?.popularTypo)?.styles}



		${getTypoCSS(darkMiniPlanName, styles?.nameTypo)?.styles}
		${getTypoCSS(darkMiniCurrency, styles?.currencyTypo)?.styles}
		${getTypoCSS(darkMiniPrice, styles?.amountTypo)?.styles}
		${getTypoCSS(darkMiniPeriod, styles?.periodTypo)?.styles}
		${getTypoCSS(darkMiniDescription, styles?.desTypo)?.styles}
		${getTypoCSS(darkMiniFeatureText, styles?.features?.typo)?.styles}
		${getTypoCSS(darkMiniBuyButton, styles?.buttonStyle?.typo)?.styles}
		${getTypoCSS(darkMiniPopularBadge, options?.popularTypo)?.styles}
		${getTypoCSS(darkMiniPopularPlanName, styles?.featured?.titleTypo)?.styles}
		${getTypoCSS(darkMiniCurrency, styles?.featured?.currencyTypo)?.styles}
		${getTypoCSS(darkMiniPopularPrice, styles?.featured?.amountTypo)?.styles}
		${getTypoCSS(darkMiniPopularPeriod, styles?.featured?.periodTypo)?.styles}
		${getTypoCSS(darkMiniPopularDescription, styles?.featured?.desTypo)?.styles}
		${getTypoCSS(darkMiniPopularFeatureText, styles?.featured?.features?.typo)?.styles}
		${getTypoCSS(darkMiniPopularBuyButton, styles?.featured?.buttonStyle?.typo)?.styles}

		${getTypoCSS(planSubtitle, styles?.subNameTypo)?.styles}
		${getTypoCSS(miPlanSubtitle, styles?.subNameTypo)?.styles}
		${getTypoCSS(darkPlanSubtitle, styles?.subNameTypo)?.styles}
		${getTypoCSS(swPlanSubtitle, styles?.subNameTypo)?.styles}
		${getTypoCSS(darkMiniPlanSubtitle, styles?.subNameTypo)?.styles}

		${getTypoCSS(featuredPlanSubtitle, styles?.featured?.subTitleTypo)?.styles}
		${getTypoCSS(miPopularPlanSubtitle, styles?.featured?.subTitleTypo)?.styles}
		${getTypoCSS(popularDarkPlanSubtitle, styles?.featured?.subTitleTypo)?.styles}
		${getTypoCSS(swPopularPlanSubtitle, styles?.featured?.subTitleTypo)?.styles}
		${getTypoCSS(darkMiniPopularPlanSubtitle, styles?.featured?.subTitleTypo)?.styles}

		${planSubtitle},
		${miPlanSubtitle},
		${darkPlanSubtitle},
		${swPlanSubtitle},
		${darkMiniPlanSubtitle} {
			color: ${styles?.subNameColor || '#000000'};
		}

		${featuredPlanSubtitle},
		${miPopularPlanSubtitle},
		${popularDarkPlanSubtitle},
		${swPopularPlanSubtitle},
		${darkMiniPopularPlanSubtitle} {
			color: ${styles?.featured?.subTitleColor || '#ffffff'};
		}

		${tabBreakpoint}{
			${swPricingContainer}{
			 ${isValidCSS('width',styles?.width?.tablet)}!important;
			}
	        ${swPricingGrid}{
		       grid-template-columns: repeat(${styles?.columns?.tablet}, 1fr) !important;
			   ${isValidCSS('gap',styles?.columnGap?.tablet)}!important;
            }
		    ${priceContainer}{
		       ${isValidCSS("margin", getBoxCSS(styles?.periodMargin?.tablet))}
		    }
	        ${joinButton}{
		      ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.tablet))}
		    }
			${joinButtonPopular}{
			  ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.tablet))}
			}
            ${featuresTitle}{
		      ${isValidCSS("margin", getBoxCSS(styles?.desMargin?.tablet))}
		    }
	        ${featureItem}{
              ${isValidCSS("margin", getBoxCSS(styles?.features?.margin?.tablet))}
            }
			${checkIconWrapper}{
				${isValidCSS("padding", getBoxCSS(styles?.features?.iconPadding?.tablet))}
			}
		    ${priceContainerPopular}{
		        ${isValidCSS("margin", getBoxCSS(styles?.featured?.periodMargin?.tablet))}
		    }
            ${featuresTitlePopular}{
		      ${isValidCSS("margin", getBoxCSS(styles?.featured?.desMargin?.tablet))}
		    }
			${featureItemPopular}{
				${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.margin?.tablet))}
			}
			${checkIconWrapperPopular}{
				${isValidCSS("padding", getBoxCSS(styles?.featured?.features?.iconPadding?.tablet))}
			}
			${popularBadge}{
				${isValidCSS("padding", getBoxCSS(options?.popularPadding?.tablet))};
			}
		}

		${mobileBreakpoint}{
			${swPricingContainer}{
			  ${isValidCSS('width',styles?.width?.mobile)}!important;
			}
		    ${swPricingGrid}{
		        grid-template-columns: repeat(${styles?.columns?.mobile}, 1fr) !important;
				${isValidCSS('gap',styles?.columnGap?.mobile)}!important;
            }
			${priceContainer}{
		      ${isValidCSS("margin", getBoxCSS(styles?.periodMargin?.mobile))}
		    }
		    ${joinButton}{
		      ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.mobile))}
		    }
			${joinButtonPopular}{
			  ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.tablet))}
			}
            ${featuresTitle}{
		      ${isValidCSS("margin", getBoxCSS(styles?.desMargin?.mobile))}
		    }
	        ${featureItem}{
              ${isValidCSS("margin", getBoxCSS(styles?.features?.margin?.mobile))}
            }
			${checkIconWrapper}{
				${isValidCSS("padding", getBoxCSS(styles?.features?.iconPadding?.mobile))}
			}
		    ${priceContainerPopular}{
		        ${isValidCSS("margin", getBoxCSS(styles?.featured?.periodMargin?.mobile))}
		    }
            ${featuresTitlePopular}{
		      ${isValidCSS("margin", getBoxCSS(styles?.featured?.desMargin?.mobile))}
		    }
			${featureItemPopular}{
				${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.margin?.mobile))}
			}
			${checkIconWrapperPopular}{
				${isValidCSS("padding", getBoxCSS(styles?.featured?.features?.iconPadding?.mobile))}
			}
			${popularBadge}{
				${isValidCSS("padding", getBoxCSS(options?.popularPadding?.mobile))}
			}
		}


		${tableSl}{
			grid-gap: ${rowGap} ${columnGap};
			text-align: ${textAlign};
			padding: ${isStandard ? '30px 0' : '0'}
		}

		${tableSl} .priceItem{
			padding: ${getSpaceCSS(padding)};
			box-shadow: ${getShadowCSS(shadow)};
		}

		${pricingTables?.map((priceTable, index) => {
			const { color } = priceTable;

			const defPriceTableSelect = `${tableSl} #priceItem-${index} .priceItem`;
			const priceTableSelect = hasClass => `${mainSl}.is-style-${hasClass} .${prefix} #priceItem-${index} .priceItem`;

			return `
				${defPriceTableSelect} .priceName,
				${priceTableSelect('basic')} .priceAmountWrap,
				${priceTableSelect('standard')} .priceAmountWrap{
					color: ${color};
				}
				${defPriceTableSelect} .priceLink,
				${priceTableSelect('basic')} .priceName,
				${priceTableSelect('standard')}::before,
				${priceTableSelect('ultimate')} .priceAmountWrap{
					color: #fff;
					background-color: ${color};
				}
				${priceTableSelect('basic')} .priceName::before{
					border-top-color: ${color};
				}
			`;
		}).join(' ')}



        ${darkMinimalistContainer}{
		   ${isValidCSS('width',styles?.width?.desktop)};
		}
		${darkMiniPricingGrid}{
			grid-template-columns: repeat(${styles?.columns?.desktop}, 1fr);
			${isValidCSS('row-gap',styles?.rowGap?.desktop)};
			${isValidCSS('column-gap',styles?.columnGap?.desktop)};

		}
		${darkMiniPricingCard}{
		   background: ${styles?.featuresBackgroundColor?.includes('gradient') ? styles?.featuresBackgroundColor : `${styles?.featuresBackgroundColor}`};
		  ${isValidCSS("padding", getBoxCSS(styles?.cardPadding?.desktop))}
		  ${isValidCSS("border-radius", getBoxCSS(styles?.radius))}
		}
		${darkMiniIcon} svg{
		  width: ${styles?.nameIconSize};
		  height: ${styles?.nameIconSize};
		  color: ${styles?.nameIconColor};
		  fill: ${styles?.nameIconColor};
		}
		${darkMiniPlanName}{
		  color: ${styles?.nameColor};
		}
		${darkMiniCurrency}{
		  color: ${styles?.amountColor};
		}
		${darkMiniPrice}{
		   color: ${styles?.amountColor};
		}
		${darkMiniPeriod} {
		  color: ${styles?.periodColor};
		}
		${darkMiniDescription} {
		  color: ${styles?.desColor};
		  ${isValidCSS("margin", getBoxCSS(styles?.desMargin?.desktop))}
		}
		${darkMiniFeatures} {
		  gap: ${styles?.features?.featurelistGap};
		}
		${darkMiniFeature}{
		  gap: ${styles?.features?.featureIconGap};
		}

		${darkMiniCheckIcons} svg{
		  width: ${styles?.features?.checkmarkWidth};
		  height: ${styles?.features?.checkmarkWidth};
		  fill: ${styles?.features?.checkmarkGlobalColor}
		}

		${darkminiDisabledIcon} svg{
			fill:${styles?.features?.uncheckColor};
			color:${styles?.features?.uncheckColor};
			width: ${styles?.features?.uncheckHight};
			height: ${styles?.features?.uncheckHight};
	    }

		${darkMiniFeatureText}{
		  color: ${styles?.features?.color};
		}
		${darkMiniBuyButton}{
		  background: ${styles?.buttonStyle?.bgColor?.includes('gradient') ? styles?.buttonStyle?.bgColor : `${styles?.buttonStyle?.bgColor}`};
		  color: ${styles?.buttonStyle?.color};
		  ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.desktop))}
		  ${isValidCSS("border-radius", getBoxCSS(styles?.buttonStyle?.radius))}
		}
		${darkMiniBuyButton}:hover{
		  background: ${styles?.buttonStyle?.bgHover?.includes('gradient') ? styles?.buttonStyle?.bgHover : `${styles?.buttonStyle?.bgHover}`};
		  color: ${styles?.buttonStyle?.bgHoverTextColor};
		}
		${darkMiniArrowIcon} svg{
		  width: ${styles?.buttonStyle?.iconSize};
		  height: ${styles?.buttonStyle?.iconSize};
		  fill: ${styles?.buttonStyle?.iconColor};
		}
		${darkMiniBuyButton}:hover .arrow-icon svg {
		  fill: ${styles?.buttonStyle?.iconHoverColor};
		}


		${darkMiniPopular}{
		   background: ${generateGradientString(styles?.featured?.gradientColor)};
		   ${isValidCSS("padding", getBoxCSS(styles?.featured?.featuredPadding?.desktop))}
       ${isValidCSS("border-radius", getBoxCSS(styles?.featured?.radius))}
		   border: ${styles?.featured?.featuredBorder?.width} ${styles?.featured?.featuredBorder?.style} ${styles?.featured?.featuredBorder?.color};
		}
		${darkMiniPopularBadge}{
		   background: ${options?.bg?.includes('gradient') ? options?.bg : `${options?.bg}`};
		   color: ${options?.color};
		   ${isValidCSS("border-radius", getBoxCSS(options?.popularRadius))}
		   ${isValidCSS("padding", getBoxCSS(options?.popularPadding?.desktop))}
		}
		${darkMiniPopularIcon} svg{
		  width: ${styles?.featured?.titleIconSize};
		  height: ${styles?.featured?.titleIconSize};
		  color: ${styles?.featured?.titleIconColor};
		  fill: ${styles?.featured?.titleIconColor};
		}
		${darkMiniPopularPlanName}{
		  color: ${styles?.featured?.titleColor};
		}
		${darkMiniPopularCurrency}{
		  color: ${styles?.featured?.amountColor};
		}
		${darkMiniPopularPrice}{
		   color: ${styles?.featured?.amountColor};
		}
    ${darkMiniPopularPeriod}{
		  color: ${styles?.featured?.periodColor};
	    }
		${darkMiniPopularDescription}{
		  color: ${styles?.featured?.desColor};
		  ${isValidCSS("margin", getBoxCSS(styles?.featured?.desMargin?.desktop))}
		}

        ${darkMiniPopularCheckIcons} svg{
		  width: ${styles?.featured?.features?.checkmarkWidth};
		  height: ${styles?.featured?.features?.checkmarkWidth};
		  fill: ${styles?.features?.checkmarkGlobalColor}
		}

		${darkMiniPopularDisabledIcon} svg{
			fill:${styles?.features?.uncheckColor};
			color:${styles?.features?.uncheckColor};
			width: ${styles?.featured?.features?.uncheckHight};
			height: ${styles?.featured?.features?.uncheckHight};
		 }


        ${darkMiniPopularFeature}{
		  gap: ${styles?.featured?.features?.featureIconGap};
		}
		${darkMiniPopularFeatureText}{
		  color: ${styles?.featured?.features?.featureColor};
		}
		${darkMiniPopularFeatures}{
		  gap: ${styles?.featured?.features?.featurelistGap};
		}

        ${darkMiniPopularButton}{
		   color: ${styles?.featured?.buttonStyle?.color};
		   background: ${styles?.featured?.buttonStyle?.bgColor?.includes('gradient') ? styles?.featured?.buttonStyle?.bgColor : `${styles?.featured?.buttonStyle?.bgColor}`};
        }

		${darkMiniPopularButton}:hover{
		  background: ${styles?.featured?.buttonStyle?.bgHover?.includes('gradient') ? styles?.featured?.buttonStyle?.bgHover : `${styles?.featured?.buttonStyle?.bgHover}`};
		  color: ${styles?.featured?.buttonStyle?.bgHoverTextColor};
		}
		${darkMiniPopularButton}{
		 ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.desktop))}
		 ${isValidCSS("border-radius", getBoxCSS(styles?.featured?.buttonStyle?.radius))}
		}
		${darkMiniPopularArrowIcon} svg{
		  width: ${styles?.featured?.buttonStyle?.iconSize};
		  height: ${styles?.featured?.buttonStyle?.iconSize};
		  fill: ${styles?.featured?.buttonStyle?.iconColor};
		}
		${darkMiniPopularButton}:hover .arrow-icon svg {
		  fill: ${styles?.featured?.buttonStyle?.iconHoverColor};
		}

		${tabBreakpoint}{
			${darkMinimalistContainer}{
			  ${isValidCSS('width',styles?.width?.tablet)};
			}
			${darkMiniPricingGrid}{
			  grid-template-columns: repeat(${styles?.columns?.tablet}, 1fr);
			  ${isValidCSS('row-gap',styles?.rowGap?.tablet)};
			  ${isValidCSS('column-gap',styles?.columnGap?.tablet)};
			}
			${darkMiniPricingCard}{
			  ${isValidCSS("padding", getBoxCSS(styles?.cardPadding?.tablet))}
			}
			${darkMiniDescription}{
			  ${isValidCSS("margin", getBoxCSS(styles?.desMargin?.tablet))}
			}
			${darkMiniBuyButton}{
			  ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.tablet))}
			}
		   ${darkMiniPopular}{
		     ${isValidCSS("padding", getBoxCSS(styles?.featured?.featuredPadding?.tablet))}
		   }
		   ${darkMiniPopularBadge}{
			 ${isValidCSS("padding", getBoxCSS(options?.popularPadding?.tablet))}
		    }
		   ${darkMiniPopularDescription}{
		     ${isValidCSS("margin", getBoxCSS(styles?.featured?.desMargin?.tablet))}
		    }
		   ${darkMiniPopularBuyButton}{
		     ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.tablet))}
		    }
		}

		${mobileBreakpoint}{
			${darkMinimalistContainer}{
			   ${isValidCSS('width',styles?.width?.mobile)};
			}
			${darkMiniPricingGrid}{
				grid-template-columns: repeat(${styles?.columns?.mobile}, 1fr);
				${isValidCSS('row-gap',styles?.rowGap?.mobile)};
			    ${isValidCSS('column-gap',styles?.columnGap?.mobile)};
			}
			${darkMiniPricingCard}{
			  ${isValidCSS("padding", getBoxCSS(styles?.cardPadding?.mobile))}
			}
			${darkMiniDescription}{
			  ${isValidCSS("margin", getBoxCSS(styles?.desMargin?.mobile))}
			}
			${darkMiniBuyButton}{
			  ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.mobile))}
			}
		   ${darkMiniPopular}{
		     ${isValidCSS("padding", getBoxCSS(styles?.featured?.featuredPadding?.mobile))}
		   }
		   ${darkMiniPopularBadge}{
			 ${isValidCSS("padding", getBoxCSS(options?.popularPadding?.mobile))}
		    }
		   ${darkMiniPopularDescription}{
		     ${isValidCSS("margin", getBoxCSS(styles?.featured?.desMargin?.mobile))}
		    }
		   ${darkMiniPopularBuyButton}{
		     ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.mobile))}
		    }
		}


		${toggleContainer}{
			${isValidCSS('width', cyclesStyle?.width)}
			${getBorderCSS(cyclesStyle?.border)}
			${isValidCSS("border-radius", getBoxCSS(cyclesStyle?.toggleRadius))}
		 	background: ${cyclesStyle?.normal?.bgColor?.includes('gradient') ? cyclesStyle?.normal?.bgColor : `${cyclesStyle?.normal?.bgColor}`};
		}
		${activePlan}{
			${isValidCSS("border-radius", getBoxCSS(cyclesStyle?.active?.radius))}
			background: ${cyclesStyle?.active?.bgColor?.includes('gradient') ? cyclesStyle?.active?.bgColor : `${cyclesStyle?.active?.bgColor}`};
			color:${cyclesStyle?.active?.color};
			box-shadow: ${getShadowCSS(cyclesStyle?.active?.shadow)};
		}
		${inactivePlan}{
			${isValidCSS("border-radius", getBoxCSS(cyclesStyle?.inActive?.radius))}
			background: ${cyclesStyle?.inActive?.bgColor?.includes('gradient') ? cyclesStyle?.inActive?.bgColor : `${cyclesStyle?.inActive?.bgColor}`};
			color:${cyclesStyle?.inActive?.color};
		}
		${discount}{
		  ${generateGradientTextCSS(cyclesStyle?.discount?.background)};
		}

        ${mainContainer} {
		   ${isValidCSS('width', styles?.width?.desktop)};
		}

		${pricingContainer}{
			${isValidCSS('gap', styles?.rowGap?.desktop)};
		}

		${pricingCard}{
		  background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		  ${isValidCSS("border-radius", getBoxCSS(styles?.radius))}
		  box-shadow: ${getShadowCSS(styles?.shadow)};
		  border: ${styles?.border?.width} ${styles?.border?.style} ${styles?.border?.color};
		}
		${cardSection}{
		  ${isValidCSS("padding", getBoxCSS(styles?.padding?.desktop))}
		}
		${cardH2}{
		  color:${styles?.nameColor};
		  ${isValidCSS("margin", getBoxCSS(styles?.nameMargin?.desktop))}
		}
		${price}{
		  ${isValidCSS("margin", getBoxCSS(styles?.amountMarging?.desktop))}
		}
		${amount}{
		  color:${styles?.amountColor};
		}
		${period}{
		  color:${styles?.periodColor};
		  ${isValidCSS("margin", getBoxCSS(styles?.periodMargin?.desktop))}
		}
		${description}{
		  color:${styles?.desColor};
		}
		${featuresSection}{
		  background: ${styles?.featuresBackgroundColor?.includes('gradient') ? styles?.featuresBackgroundColor : `${styles?.featuresBackgroundColor}`};
		  ${isValidCSS("padding", getBoxCSS(styles?.features?.padding?.desktop))}

		}
		${featureList}{
		  gap:${styles?.features?.featurelistGap};
		  grid-template-columns: repeat(${featuresColumn?.desktop}, 1fr);
		}
        ${feaTtem}{
		 color:${styles?.features?.color};
		}
		${disabledIcon} svg{
		 fill:${styles?.features?.uncheckColor};
		 color:${styles?.features?.uncheckColor};
		 height:${styles?.features?.uncheckHight};
		 width:${styles?.features?.uncheckHight};
		}
		${checkmark} svg{
		  height:${styles?.features?.checkmarkWidth};
		  width:${styles?.features?.checkmarkWidth};
		  fill:${styles?.features?.checkmarkGlobalColor};
		  color:${styles?.features?.checkmarkGlobalColor}
		}

		${actionSection}{
		  background: ${styles?.featuresBackgroundColor?.includes('gradient') ? styles?.featuresBackgroundColor : `${styles?.featuresBackgroundColor}`};
		}
		${getStarted}{
		  color:${styles?.buttonStyle?.color};
		  box-shadow:${getShadowCSS(styles?.buttonStyle?.shadow)};
		  background: ${styles?.buttonStyle?.bgColor?.includes('gradient') ? styles?.buttonStyle?.bgColor : `${styles?.buttonStyle?.bgColor}`};
		  ${isValidCSS("border-radius", getBoxCSS(styles?.buttonStyle?.radius))}
		  ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.desktop))}
		}
		${linka}:hover .get-started{
		  background: ${styles?.buttonStyle?.bgHover?.includes('gradient') ? styles?.buttonStyle?.bgHover : `${styles?.buttonStyle?.bgHover}`};
		}
		${linka}:hover .get-started{
		   color:${styles?.buttonStyle?.bgHoverTextColor};
		}

        ${featured}{
		  background: ${styles?.featured?.featuredBgColor?.includes('gradient') ? styles?.featured?.featuredBgColor : `${styles?.featured?.featuredBgColor}`};
		  ${isValidCSS("border-radius", getBoxCSS(styles?.featured?.featuredRadius))}
		  border: ${styles?.featured?.featuredBorder?.width} ${styles?.featured?.featuredBorder?.style} ${styles?.featured?.featuredBorder?.color};
		  box-shadow:${getShadowCSS(styles?.featured?.featuredShadow)};
		}
		${featuredCardSection}{
		 ${isValidCSS("padding", getBoxCSS(styles?.featured?.featuredPadding?.desktop))}
		}
		${featuredCardH2}{
		 color:${styles?.featured?.titleColor};
		 ${isValidCSS("margin", getBoxCSS(styles?.featured?.titleMargin?.desktop))}
		}
		${featuredPrice}{
           ${isValidCSS("margin", getBoxCSS(styles?.featured?.priceMarging?.desktop))}
		}
        ${featuredAmount}{
		   color:${styles?.featured?.amountColor};
		}
		${featuredPeriod}{
		  color:${styles?.featured?.periodColor};
		  ${isValidCSS("margin", getBoxCSS(styles?.featured?.periodMargin?.desktop))}
		}
		${featuredDescription}{
		  color:${styles?.featured?.desColor};
		}
		${featuredSection}{
		 ${isValidCSS("padding", getBoxCSS(styles?.featured?.features?.padding?.desktop))}
		  background: ${styles?.featured?.featuredBackgroundColor?.includes('gradient') ? styles?.featured?.featuredBackgroundColor : `${styles?.featured?.featuredBackgroundColor}`};
		}
		${featuredList}{
		  gap:${styles?.featured?.features?.featurelistGap};
		  grid-template-columns: repeat(${featuresColumn?.desktop}, 1fr);
		}
		${featuredDisabledIcon} svg{
		 fill:${styles?.features?.uncheckColor};
		 color:${styles?.features?.uncheckColor};
		 height:${styles?.featured?.features?.uncheckHight};
		 width:${styles?.featured?.features?.uncheckHight};
		}

		${featuredCheckmark} svg{
		  height:${styles?.featured?.features?.checkmarkWidth};
		  width:${styles?.featured?.features?.checkmarkWidth};
		  color: ${styles?.features?.checkmarkGlobalColor};
		  fill: ${styles?.features?.checkmarkGlobalColor};
		}
		${featuredFeaItem}{
		 color: ${styles?.featured?.features?.featureColor};
		}
		${featuredActionSection}{
		  background: ${styles?.featured?.featuredBackgroundColor?.includes('gradient') ? styles?.featured?.featuredBackgroundColor : `${styles?.featured?.featuredBackgroundColor}`};
		}
		${featuredGetStarted}{
		 color:${styles?.featured?.buttonStyle?.color};
		 box-shadow:${getShadowCSS(styles?.featured?.buttonStyle?.shadow)};
		 background: ${styles?.featured?.buttonStyle?.bgColor?.includes('gradient') ? styles?.featured?.buttonStyle?.bgColor : `${styles?.featured?.buttonStyle?.bgColor}`};
		 ${isValidCSS("border-radius", getBoxCSS(styles?.featured?.buttonStyle?.radius))}
		 ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.desktop))}
		}
		${featuredlinka}:hover .get-started{
		 background: ${styles?.featured?.buttonStyle?.bgHoverColor?.includes('gradient') ? styles?.featured?.buttonStyle?.bgHoverColor : `${styles?.featured?.buttonStyle?.bgHoverColor}`};
		}
		${featuredlinka}:hover .get-started{
		  color:${styles?.featured?.buttonStyle?.textHoverColor};
		}


	    ${tabBreakpoint} {
		    ${mainContainer} {
			  ${isValidCSS('width', styles?.width?.tablet)};
		    }
			${pricingContainer}{
				${isValidCSS('gap', styles?.rowGap?.tablet)};
			}
			${cardSection}{
			  ${isValidCSS("padding", getBoxCSS(styles?.padding?.tablet))}
			}
			${cardH2}{
			  ${isValidCSS("margin", getBoxCSS(styles?.nameMargin?.tablet))}
			}
			${price}{
			  ${isValidCSS("margin", getBoxCSS(styles?.amountMarging?.tablet))}
			}
			${period}{
			  ${isValidCSS("margin", getBoxCSS(styles?.periodMargin?.tablet))}
			}
			${featuresSection}{
			  ${isValidCSS("padding", getBoxCSS(styles?.features?.padding?.tablet))}
			}
			${getStarted}{
			  ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.tablet))}
			}
			${featuredCardSection}{
			  ${isValidCSS("padding", getBoxCSS(styles?.featured?.featuredPadding?.tablet))}
			}
			${featuredCardH2}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.titleMargin?.tablet))}
			}
			${featuredPrice}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.priceMarging?.tablet))}
			}
			${featuredPeriod}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.periodMargin?.tablet))}
			}
			${featuredSection}{
		      ${isValidCSS("padding", getBoxCSS(styles?.featured?.features?.padding?.tablet))}
			}
			${featuredGetStarted}{
			  ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.tablet))}
			}
			${featureList}{
			  grid-template-columns: repeat(${featuresColumn?.tablet}, 1fr);
			}
			${featuredList}{
			  grid-template-columns: repeat(${featuresColumn?.tablet}, 1fr);
			}
		}
	    ${mobileBreakpoint} {
			${mainContainer} {
			  ${isValidCSS('width', styles?.width?.mobile)};
		    }
			${pricingContainer}{
			  ${isValidCSS('gap', styles?.rowGap?.mobile)};
			}
			${cardSection}{
			  ${isValidCSS("padding", getBoxCSS(styles?.padding?.mobile))}
			}
			${cardH2}{
			  ${isValidCSS("margin", getBoxCSS(styles?.nameMargin?.mobile))}
			}
			${price}{
			  ${isValidCSS("margin", getBoxCSS(styles?.amountMarging?.mobile))}
			}
			${period}{
			  ${isValidCSS("margin", getBoxCSS(styles?.periodMargin?.mobile))}
			}
			${featuresSection}{
			  ${isValidCSS("padding", getBoxCSS(styles?.features?.padding?.mobile))}
			}
			${getStarted}{
			  ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.mobile))}
			}
			${featuredCardSection}{
			  ${isValidCSS("padding", getBoxCSS(styles?.featured?.featuredPadding?.mobile))}
			}
			${featuredCardH2}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.titleMargin?.mobile))}
			}
			${featuredPrice}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.priceMarging?.mobile))}
			}
			${featuredPeriod}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.periodMargin?.mobile))}
			}
			${featuredSection}{
			  ${isValidCSS("padding", getBoxCSS(styles?.featured?.features?.padding?.mobile))}
			}
			${featuredGetStarted}{
			  ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.mobile))}
			}
			${featureList}{
			  grid-template-columns: repeat(${featuresColumn?.mobile}, 1fr);
			}
			${featuredList}{
			  grid-template-columns: repeat(${featuresColumn?.mobile}, 1fr);
			}
	    }


        ${pricingContainerTwo}{
		  ${isValidCSS('width',styles?.width?.desktop)};
		}
		${pricingGridTwo}{
		  grid-template-columns: repeat(${styles?.columns?.desktop}, 1fr);
		  ${isValidCSS('gap',styles?.columnGap?.desktop)};
		}
		${pricingCardTwo}{
		  background: ${styles?.featuresBackgroundColor?.includes('gradient') ? styles?.featuresBackgroundColor : `${styles?.featuresBackgroundColor}`};
		  ${isValidCSS("border-radius", getBoxCSS(styles?.radius))}
		  border: ${styles?.border?.width} ${styles?.border?.style} ${styles?.border?.color};
		  box-shadow: ${getShadowCSS(styles?.shadow)};
		}

		${miPopular}{
		  border: ${styles?.featured?.border?.width} ${styles?.featured?.border?.style} ${styles?.featured?.border?.color};
		  box-shadow: ${getShadowCSS(styles?.featured?.shadow)};
		  ${isValidCSS("border-radius", getBoxCSS(styles?.featured?.featuredRadius))}
		  background: ${styles?.featured?.featuresBackgroundColor?.includes('gradient') ? styles?.featured?.featuresBackgroundColor : `${styles?.featured?.featuresBackgroundColor}`};
		}
		${miPopularTag}{
		  background: ${options?.bg?.includes('gradient') ? options?.bg : `${options?.bg}`};
		  color:${options?.color};
		  ${isValidCSS("border-radius", getBoxCSS(options?.popularRadius))}
		  ${isValidCSS("padding", getBoxCSS(options?.popularPadding?.desktop))}
		}
		${miCardHeader}{
		   ${isValidCSS("padding", getBoxCSS(styles?.featured?.featuredPadding?.desktop))}
		}
		${cardHeader}{
		   ${isValidCSS("padding", getBoxCSS(styles?.padding?.desktop))}
		}
		${cardH3}{
		   ${isValidCSS("margin", getBoxCSS(styles?.nameMargin?.desktop))}
		   color:${styles?.nameColor};
		}
		${poluarCardH3}{
		   ${isValidCSS("margin", getBoxCSS(styles?.featured?.titleMargin?.desktop))}
		   color:${styles?.featured?.titleColor};
		}

		${miIcon}{
           height: 36px;
		   color:${styles?.amountColor};
		}
		${amountTwo}{
		  color:${styles?.amountColor};
		}

		${popularAmountTwo}{
		  color:${styles?.featured?.amountColor};
		}

		${periodTwo}{
		  color:${styles?.periodColor};
		  ${isValidCSS("margin", getBoxCSS(styles?.periodMargin?.desktop))}
		}
		${popularPeriodTwo}{
		  color:${styles?.featured?.periodColor};
		  ${isValidCSS("margin", getBoxCSS(styles?.featured?.periodMargin?.desktop))}
		}

		${descriptionTwo}{
		  color:${styles?.desColor};
		  ${isValidCSS("margin", getBoxCSS(styles?.desMargin?.desktop))}
		}
		${popularDescriptionTwo}{
		  color:${styles?.featured?.desColor};
		  ${isValidCSS("margin", getBoxCSS(styles?.featured?.desMargin?.desktop))}
		}
		${btn}{
		  ${isValidCSS("border-radius", getBoxCSS(styles?.buttonStyle?.radius))}
		  ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.desktop))}
		}
		${popularBtn}{
		  ${isValidCSS("border-radius", getBoxCSS(styles?.featured?.buttonStyle?.radius))}
		  ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.desktop))}
		}
		${btnOutline}{
			color:${styles?.buttonStyle?.color};
			background: ${styles?.buttonStyle?.bgColor?.includes('gradient') ? styles?.buttonStyle?.bgColor : `${styles?.buttonStyle?.bgColor}`};
		}
		${btnOutline}:hover{
			background: ${styles?.buttonStyle?.bgHover?.includes('gradient') ? styles?.buttonStyle?.bgHover : `${styles?.buttonStyle?.bgHover}`};
		}
		${popularBtnPrimary}{
			color:${styles?.featured?.buttonStyle?.color};
			background: ${styles?.featured?.buttonStyle?.bgColor?.includes('gradient') ? styles?.featured?.buttonStyle?.bgColor : `${styles?.featured?.buttonStyle?.bgColor}`};
		}
		${popularBtnPrimary}:hover{
			background: ${styles?.featured?.buttonStyle?.bgHoverColor?.includes('gradient') ? styles?.featured?.buttonStyle?.bgHoverColor : `${styles?.featured?.buttonStyle?.bgHoverColor}`};
		}


		${cardUi}{
		  color:${styles?.features?.color};
		}
		${popularCardUi}{
		  color:${styles?.featured?.features?.featureColor};
		}

		${cardLi}{
		  ${isValidCSS("margin", getBoxCSS(styles?.features?.margin?.desktop))}
		}
		${popularCardLi}{
		  ${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.margin?.desktop))}
		}

		${cardFeatures}{
		  ${isValidCSS("padding", getBoxCSS(styles?.features?.padding?.desktop))}
		}
		${popularCardFeatures}{
		  ${isValidCSS("padding", getBoxCSS(styles?.featured?.features?.padding?.desktop))}
		}

		${icon} svg{
		 fill:${styles?.features?.checkmarkGlobalColor};
		 color:${styles?.features?.checkmarkGlobalColor};
		}
		${icon}{
		  width:${styles?.features?.checkmarkWidth};
		  height:${styles?.features?.checkmarkWidth};
		  ${isValidCSS("margin", getBoxCSS(styles?.features?.iconMargin?.desktop))}
		}

		${popularIcon} svg{
		  fill:${styles?.features?.checkmarkGlobalColor};
		  color:${styles?.features?.checkmarkGlobalColor};
		}
		${popularIcon}{
		  width:${styles?.featured?.features?.checkmarkWidth};
		  height:${styles?.featured?.features?.checkmarkWidth};
		  ${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.iconMargin?.desktop))}
		}

		${miDisabledIcon} svg{
		  fill:${styles?.features?.uncheckColor};
		  color:${styles?.features?.uncheckColor};
		  width:${styles?.features?.uncheckHight};
		  height:${styles?.features?.uncheckHight};
		  ${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.iconMargin?.desktop))}
	    }

		${popularMiDisabledIcon} svg{
		  width:${styles?.featured?.features?.uncheckHight};
		  height:${styles?.featured?.features?.uncheckHight};
		  ${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.iconMargin?.desktop))}
		  fill:${styles?.features?.uncheckColor};
		  color:${styles?.features?.uncheckColor};
	    }

		${tabBreakpoint} {
		    ${pricingContainerTwo}{
			  ${isValidCSS('width',styles?.width?.tablet)};
		    }
            ${miPopularTag} {
	          ${isValidCSS("padding", getBoxCSS(options?.popularPadding?.tablet))}
            }
			${cardHeader}{
		      ${isValidCSS("padding", getBoxCSS(styles?.padding?.tablet))}
		    }
			${miCardHeader}{
			 ${isValidCSS("padding", getBoxCSS(styles?.featured?.featuredPadding?.tablet))}
			}
			${cardH3}{
		      ${isValidCSS("margin", getBoxCSS(styles?.nameMargin?.tablet))}
		    }
			${poluarCardH3}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.titleMargin?.tablet))}
			}
			${periodTwo}{
		      ${isValidCSS("margin", getBoxCSS(styles?.periodMargin?.tablet))}
		    }
			${popularPeriodTwo}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.periodMargin?.tablet))}
			}
			${descriptionTwo}{
		      ${isValidCSS("margin", getBoxCSS(styles?.desMargin?.tablet))}
		    }
			${popularDescriptionTwo}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.desMargin?.tablet))}
			}
			${btn}{
		      ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.tablet))}
		    }
			${popularBtn}{
			  ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.tablet))}
			}
			${cardFeatures}{
		      ${isValidCSS("padding", getBoxCSS(styles?.features?.padding?.tablet))}
		    }
			${popularCardFeatures}{
			 ${isValidCSS("padding", getBoxCSS(styles?.featured?.features?.padding?.tablet))}
			}
			${cardLi}{
		      ${isValidCSS("margin", getBoxCSS(styles?.features?.margin?.tablet))}
		    }
			${popularCardLi}{
			 ${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.margin?.tablet))}
			}
			${icon}{
		      ${isValidCSS("margin", getBoxCSS(styles?.features?.iconMargin?.tablet))}
		    }
			${popularIcon}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.iconMargin?.tablet))}
			}
			${miDisabledIcon} svg{
				${isValidCSS("margin", getBoxCSS(styles?.features?.iconMargin?.tablet))}
			}
			${popularMiDisabledIcon} svg{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.iconMargin?.tablet))}
			}
			${pricingGridTwo}{
			  grid-template-columns: repeat(${styles?.columns?.tablet}, 1fr);
			  ${isValidCSS('gap',styles?.columnGap?.tablet)};
			}
		}

		${mobileBreakpoint} {
		    ${pricingContainerTwo}{
			  ${isValidCSS('width',styles?.width?.mobile)};
		    }
			${miPopularTag} {
	          ${isValidCSS("padding", getBoxCSS(options?.popularPadding?.mobile))}
            }
			${cardHeader} {
	          ${isValidCSS("padding", getBoxCSS(styles?.padding?.mobile))}
            }
			${miCardHeader}{
			 ${isValidCSS("padding", getBoxCSS(styles?.featured?.featuredPadding?.mobile))}
			}
			${cardH3}{
		      ${isValidCSS("margin", getBoxCSS(styles?.nameMargin?.mobile))}
		    }
			${poluarCardH3}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.titleMargin?.mobile))}
			}
			${periodTwo}{
		      ${isValidCSS("margin", getBoxCSS(styles?.periodMargin?.mobile))}
		    }
			${popularPeriodTwo}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.periodMargin?.mobile))}
			}
			${descriptionTwo}{
		      ${isValidCSS("margin", getBoxCSS(styles?.desMargin?.mobile))}
		    }
			${popularDescriptionTwo}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.desMargin?.mobile))};
			}
			${btn}{
		      ${isValidCSS("Padding", getBoxCSS(styles?.buttonStyle?.padding?.mobile))};
		    }
			${popularBtn}{
			  ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.mobile))};
			}
			${cardFeatures}{
		      ${isValidCSS("Padding", getBoxCSS(styles?.features?.padding?.mobile))};
		    }
			${popularCardFeatures}{
			 ${isValidCSS("padding", getBoxCSS(styles?.featured?.features?.padding?.mobile))};
			}
			${cardLi}{
		      ${isValidCSS("margin", getBoxCSS(styles?.features?.margin?.mobile))};
		    }
			${popularCardLi}{
			   ${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.margin?.mobile))};
			}
			${icon}{
		      ${isValidCSS("margin", getBoxCSS(styles?.features?.iconMargin?.mobile))};
		    }
			${popularIcon}{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.iconMargin?.mobile))};
			}
			${miDisabledIcon} svg{
				${isValidCSS("margin", getBoxCSS(styles?.features?.iconMargin?.mobile))};
			}
			${popularMiDisabledIcon} svg{
			  ${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.iconMargin?.mobile))};
			}
		    ${pricingGridTwo}{
			  grid-template-columns: repeat(${styles?.columns?.mobile}, 1fr);
			  ${isValidCSS('gap',styles?.columnGap?.mobile)};
			}
	    }



		${darkPricingContainer} {
		  ${isValidCSS('width',styles?.width?.desktop)};
		}
		${pricingTableSection}{
		  ${isValidCSS("border-radius", getBoxCSS(styles?.radius))};
		}
		${pricingTableCard}{
		   grid-template-columns: repeat(${styles?.columns?.desktop}, minmax(0, 1fr));
		   ${isValidCSS('row-gap',styles?.rowGap?.desktop)};
		   ${isValidCSS('column-gap',styles?.columnGap?.desktop)};
		}
		${darkPricingCard}{
		  background: ${styles?.featuresBackgroundColor?.includes('gradient') ? styles?.featuresBackgroundColor : `${styles?.featuresBackgroundColor}`};
		  ${isValidCSS("padding", getBoxCSS(styles?.padding?.desktop))};

		}
		${pricingTitle}{
		  color: ${styles?.nameColor};
		}
		${pricing} svg{
		  fill:${styles?.currencyIconColor};
		  height: ${styles?.currencyIconHeight};
		}
		${darkPrice}{
		  color: ${styles?.amountColor};
		}
		${darkPeriod}{
		  color: ${styles?.periodColor};
		  ${isValidCSS("margin", getBoxCSS(styles?.periodMargin?.desktop))};
		}
		${darkDescription}{
		  color: ${styles?.desColor};
		}
		${darkDisabledIcon} svg{
		 fill:${styles?.features?.uncheckColor};
		 color:${styles?.features?.uncheckColor};
		 height: ${styles?.features?.uncheckHight};
		 width: ${styles?.features?.uncheckHight};
	    }

		${darkCheckmark} svg{
		  height: ${styles?.features?.checkmarkWidth};
		  width: ${styles?.features?.checkmarkWidth};
		  fill: ${styles?.features?.checkmarkGlobalColor};
		}

		${darkFeature}{
		  color: ${styles?.features?.color};
		}
		${button}{
		  background: ${styles?.buttonStyle?.bgColor?.includes('gradient') ? styles?.buttonStyle?.bgColor : `${styles?.buttonStyle?.bgColor}`};
		  border: ${styles?.buttonStyle?.border?.width} ${styles?.buttonStyle?.border?.style} ${styles?.buttonStyle?.border?.color};
		  ${isValidCSS("border-radius", getBoxCSS(styles?.buttonStyle?.radius))};
		  ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.desktop))};
		}
		${button}:hover{
		  background: ${styles?.buttonStyle?.bgHover?.includes('gradient') ? styles?.buttonStyle?.bgHover : `${styles?.buttonStyle?.bgHover}`};
		}
		${linkA}{
		  color: ${styles?.buttonStyle?.color};
		}
		${linkA}:hover{
		 color: ${styles?.buttonStyle?.bgHoverTextColor};
		}


		${popular}{
		  background: ${styles?.featured?.featuredBgColor?.includes('gradient') ? styles?.featured?.featuredBgColor : `${styles?.featured?.featuredBgColor}`};
		  ${isValidCSS("padding", getBoxCSS(styles?.featured?.featuredPadding?.desktop))};
		}
        ${tag}{
		  color: ${options?.color};
		  background: ${options?.bg?.includes('gradient') ? options?.bg : `${options?.bg}`};
		  ${isValidCSS("border-radius", getBoxCSS(options?.popularRadius))};
		  ${isValidCSS("padding", getBoxCSS(options?.popularPadding?.desktop))};
		  ${isValidCSS("margin", getBoxCSS(options?.popularMargin?.desktop))};
		}

		${popular}{
		  border-left: ${styles?.featured?.featuredBorder?.width} ${styles?.featured?.featuredBorder?.style} ${styles?.featured?.featuredBorder?.color};
          border-right: ${styles?.featured?.featuredBorder?.width} ${styles?.featured?.featuredBorder?.style} ${styles?.featured?.featuredBorder?.color};
		}

		${popularPricingTitle}{
		  color: ${styles?.featured?.titleColor};
		}
		${popularPricing} svg{
		  fill:${styles?.mostPopularStyle?.mostCurrencyIconColor};
		  height: ${styles?.mostPopularStyle?.mostCurrencyIconHeight};
		}
		${popularPrice}{
		  color: ${styles?.featured?.amountColor};
		}
		${popularPeriod}{
		  color: ${styles?.featured?.periodColor};
		  ${isValidCSS("margin", getBoxCSS(styles?.featured?.periodMargin?.desktop))};
		}
		${popularDescription}{
		  color: ${styles?.featured?.desColor};
		}
		${popularCheckmark} svg{
		  height: ${styles?.featured?.features?.checkmarkWidth};
		  width: ${styles?.featured?.features?.checkmarkWidth};
		  fill: ${styles?.features?.checkmarkGlobalColor};
		}
		${popularDisabledIcon} svg{
		  height:${styles?.featured?.features?.uncheckHight};
		  width:${styles?.featured?.features?.uncheckHight};
		  fill:${styles?.features?.uncheckColor};
		  color:${styles?.features?.uncheckColor};
	    }
		${popularfeature}{
		  color: ${styles?.featured?.features?.featureColor};
	    }
		${popularButtonlinkA}{
		  color: ${styles?.featured?.buttonStyle?.color};
		}
		${popularButtonlinkA}:hover{
		 color: ${styles?.featured?.buttonStyle?.textHoverColor};
		}

		${popularButtonn}{
		  background: ${styles?.featured?.buttonStyle?.bgColor?.includes('gradient') ? styles?.featured?.buttonStyle?.bgColor : `${styles?.featured?.buttonStyle?.bgColor}`};
		  ${isValidCSS("border-radius", getBoxCSS(styles?.featured?.buttonStyle?.radius))};
		  ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.desktop))};
		  border: ${styles?.featured?.buttonStyle?.border?.width} ${styles?.featured?.buttonStyle?.border?.style} ${styles?.featured?.buttonStyle?.border?.color};
		}

		${popularButtonn}:hover{
		  background: ${styles?.featured?.buttonStyle?.bgHoverColor?.includes('gradient') ? styles?.featured?.buttonStyle?.bgHoverColor : `${styles?.featured?.buttonStyle?.bgHoverColor}`};
		}


		${tabBreakpoint} {
		  ${darkPricingContainer} {
			 ${isValidCSS('width',styles?.width?.tablet)};
		    }
		  ${pricingTableCard}{
		     grid-template-columns: repeat(${styles?.columns?.tablet}, minmax(0, 1fr));
			 ${isValidCSS('row-gap',styles?.rowGap?.tablet)};
		     ${isValidCSS('column-gap',styles?.columnGap?.tablet)};
		    }
		  ${darkPricingCard}{
		     ${isValidCSS("padding", getBoxCSS(styles?.padding?.tablet))}
		    }
		  ${popular}{
		     ${isValidCSS("padding", getBoxCSS(styles?.featured?.featuredPadding?.tablet))}
		    }
		  ${tag}{
		     ${isValidCSS("padding", getBoxCSS(options?.popularPadding?.tablet))}
			 ${isValidCSS("margin", getBoxCSS(options?.popularMargin?.tablet))}
		    }
		 ${darkPeriod}{
		     ${isValidCSS("margin", getBoxCSS(styles?.periodMargin?.tablet))}
		    }
		 ${popularPeriod}{
		     ${isValidCSS("margin", getBoxCSS(styles?.featured?.periodMargin?.tablet))}
		   }
		 ${button}{
             ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.tablet))}
		    }
		 ${popularButtonn}{
		     ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.tablet))}
		    }
		 ${popular}{
		     border-top: ${styles?.mostPopularStyle?.mostPricingBorderWidth} solid ${styles?.mostPopularStyle?.mostPricingBorderColor};
             border-bottom: ${styles?.mostPopularStyle?.mostPricingBorderWidth} solid ${styles?.mostPopularStyle?.mostPricingBorderColor};
		    }
		}

		${mobileBreakpoint} {
		  ${darkPricingContainer} {
			  ${isValidCSS('width',styles?.width?.mobile)};
		    }
		  ${pricingTableCard}{
		     grid-template-columns: repeat(${styles?.columns?.mobile}, minmax(0, 1fr));
			 ${isValidCSS('row-gap',styles?.rowGap?.mobile)};
		     ${isValidCSS('column-gap',styles?.columnGap?.mobile)};
		    }
		  ${darkPricingCard}{
		     ${isValidCSS("padding", getBoxCSS(styles?.padding?.mobile))}
		    }
		  ${popular}{
		     ${isValidCSS("padding", getBoxCSS(styles?.featured?.featuredPadding?.mobile))}
		    }
		  ${tag}{
		     ${isValidCSS("padding", getBoxCSS(options?.popularPadding?.mobile))}
			 ${isValidCSS("margin", getBoxCSS(options?.popularMargin?.mobile))}
		    }
		  ${darkPeriod}{
		     ${isValidCSS("margin", getBoxCSS(styles?.periodMargin?.mobile))}
		    }
		 ${popularPeriod}{
		     ${isValidCSS("margin", getBoxCSS(styles?.featured?.periodMargin?.mobile))}
		   }
		 ${button}{
             ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.mobile))}
		    }
		 ${popularButtonn}{
		     ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.buttonStyle?.mobile))}
		    }
		 ${popular}{
		     border-top: ${styles?.mostPopularStyle?.mostPricingBorderWidth} solid ${styles?.mostPopularStyle?.mostPricingBorderColor};
             border-bottom: ${styles?.mostPopularStyle?.mostPricingBorderWidth} solid ${styles?.mostPopularStyle?.mostPricingBorderColor};
		    }
		}



		${swPricingContainer}{
		  ${isValidCSS('width',styles?.width?.desktop)};
		}

        ${swPricingGrid}{
		  grid-template-columns: repeat(${styles?.columns?.desktop}, 1fr);
		  ${isValidCSS('gap',styles?.columnGap?.desktop)};
        }

		${pricingCardRegular}{
		   background: ${styles?.featuresBackgroundColor?.includes('gradient') ? styles?.featuresBackgroundColor : `${styles?.featuresBackgroundColor}`};
	       ${isValidCSS("border-radius", getBoxCSS(styles?.radius))};
		   color:${styles?.cardStyle?.priceColor};
		}
		${planName}{
		   color:${styles?.nameColor};
		}
        ${currency}{
			color:${styles?.amountColor};
		}
        ${currency} svg{
		  height:${styles?.cardStyle?.currencySize};
		}

		${swPrice}{
		 color:${styles?.amountColor};
		}
		${priceContainer}{
		   ${isValidCSS("margin", getBoxCSS(styles?.periodMargin?.desktop))}
		   gap:${styles?.periodGap};
		}
        ${pricePeriod}{
		 color:${styles?.periodColor};
		}
        ${joinButton}{
		   background: ${styles?.buttonStyle?.bgColor?.includes('gradient') ? styles?.buttonStyle?.bgColor : `${styles?.buttonStyle?.bgColor}`};
		   ${isValidCSS("padding", getBoxCSS(styles?.buttonStyle?.padding?.desktop))}
		   ${getBorderCSS(styles?.buttonStyle?.borderAndRadius)};
		   box-shadow: ${getShadowCSS(styles?.buttonStyle?.shadow)};
		}
		${swLinkA}{
          color:${styles?.buttonStyle?.color};
	      gap:${styles?.buttonStyle?.iconGap};
		}
		${swLinkA}:hover{
          color:${styles?.buttonStyle?.hoverTextColor};
		}
        ${joinButton}:hover{
		   background: ${styles?.buttonStyle?.bgHover?.includes('gradient') ? styles?.buttonStyle?.bgHover : `${styles?.buttonStyle?.bgHover}`};
		   fill:${styles?.buttonStyle?.iconHoverColor};
		}
		${arrowIcon}{
		 height:${styles?.buttonStyle?.iconSize};
		 width:${styles?.buttonStyle?.iconSize};
		 fill:${styles?.buttonStyle?.iconColor};
		}

		${joinButton}:hover .arrow-icon{
		 fill:${styles?.buttonStyle?.iconHoverColor};
		}
        ${featuresTitle}{
		 color: ${styles?.desColor};
		 ${isValidCSS("margin", getBoxCSS(styles?.desMargin?.desktop))}
		}
        ${featureItem}{
          ${isValidCSS("margin", getBoxCSS(styles?.features?.margin?.desktop))}
		  gap:${styles?.features?.featurelistGap};
        }
       ${checkIconWrapper}{
	      ${isValidCSS("padding", getBoxCSS(styles?.features?.iconPadding?.desktop))}
		  background: ${styles?.features?.iconBg?.includes('gradient') ? styles?.features?.iconBg : `${styles?.features?.iconBg}`};
          ${getBorderCSS(styles?.features?.iconBorder)};
	    }
		${checkIcon}{
		  fill: ${styles?.features?.checkmarkGlobalColor};
		}
		${checkIcon} svg{
	      height:${styles?.features?.checkmarkWidth};
		  width:${styles?.features?.checkmarkWidth};
	    }
		${switchDisabledIcon} svg{
		  fill:${styles?.features?.uncheckColor};
		  color:${styles?.features?.uncheckColor};
	      height: 15px;
		  width:${styles?.features?.uncheckHight};
	    }
		${featureText}{
			color:${styles?.features?.color}
		}
		${pricingCardPopular}{
		   background: ${styles?.featured?.featuredBackgroundColor?.includes('gradient') ? styles?.featured?.featuredBackgroundColor : `${styles?.featured?.featuredBackgroundColor}`};
	       ${isValidCSS("border-radius", getBoxCSS(styles?.featured?.featuredRadius))};
		}
		${planNamePopular}{
		 color:${styles?.featured?.titleColor};
		}
		${popularBadge}{
		  background: ${options?.bg?.includes('gradient') ? options?.bg : `${options?.bg}`};
		  color:${options?.color};
		  ${isValidCSS("border-radius", getBoxCSS(options?.popularRadius))};
		  ${isValidCSS("padding", getBoxCSS(options?.popularPadding?.desktop))}
		}
		${pricePopular}{
		 color:${styles?.featured?.amountColor};
		}
		${priceContainerPopular}{
		   ${isValidCSS("margin", getBoxCSS(styles?.featured?.periodMargin?.desktop))}
		   gap:${styles?.featured?.periodGap};
		}
        ${pricePeriodPopular}{
		 color:${styles?.featured?.periodColor};
		}
        ${joinButtonPopular}{
		    background: ${styles?.featured?.buttonStyle?.bgColor?.includes('gradient') ? styles?.featured?.buttonStyle?.bgColor : `${styles?.featured?.buttonStyle?.bgColor}`};
		    ${isValidCSS("padding", getBoxCSS(styles?.featured?.buttonStyle?.padding?.desktop))}
		    ${getBorderCSS(styles?.featured?.buttonStyle?.borderAndRadius)};
		    box-shadow: ${getShadowCSS(styles?.featured?.buttonStyle?.shadow)};
		}

        ${joinButtonPopular}:hover{
		   background: ${styles?.featured?.buttonStyle?.bgHover?.includes('gradient') ? styles?.featured?.buttonStyle?.bgHover : `${styles?.featured?.buttonStyle?.bgHover}`};
		   color:${styles?.featured?.buttonStyle?.hoverTextColor};
		   fill:${styles?.featured?.buttonStyle?.hoverTextColor};
		}
		${arrowIconPopular}{
		 height:${styles?.featured?.buttonStyle?.iconSize};
		 width:${styles?.featured?.buttonStyle?.iconSize};
		 fill:${styles?.featured?.buttonStyle?.iconColor};
		}

        ${joinButtonPopular}:hover .arrow-icon{
		 fill:${styles?.featured?.buttonStyle?.iconHoverColor};
		}
		${linkAPopular}{
		  gap:${styles?.featured?.buttonStyle?.iconGap};
		  color:${styles?.featured?.buttonStyle?.color} ;
		}
        ${featuresTitlePopular}{
		 color: ${styles?.featured?.desColor};
		 ${isValidCSS("margin", getBoxCSS(styles?.featured?.desMargin?.desktop))}
		}
        ${featureItemPopular}{
          ${isValidCSS("margin", getBoxCSS(styles?.featured?.features?.margin?.desktop))}
		  gap:${styles?.featured?.features?.featurelistGap};
        }
		${featureTextPopular}{
		 color:${styles?.featured?.features?.color};
		}
       ${checkIconWrapperPopular}{
	      ${isValidCSS("padding", getBoxCSS(styles?.featured?.features?.iconPadding?.desktop))}
		  background: ${styles?.featured?.features?.iconBg?.includes('gradient') ? styles?.featured?.features?.iconBg : `${styles?.featured?.features?.iconBg}`};
          ${getBorderCSS(styles?.featured?.features?.iconBorder)};
	    }
		${checkIconPopular}{
		  fill:${styles?.features?.checkmarkGlobalColor};;
		}

		${checkIconPopular} svg{
	      height:${styles?.featured?.features?.checkmarkWidth};
		  width:${styles?.featured?.features?.checkmarkWidth};
	    }

		${switchDisabledIconPopular} svg{
		 fill:${styles?.features?.uncheckColor};
		 color:${styles?.features?.uncheckColor};
	     height: 15px;;
		 width:${styles?.featured?.features?.uncheckHight};



		`.replace(/\s+/g, ' ')
	}} />
}
export default Style;