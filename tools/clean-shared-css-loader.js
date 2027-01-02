/**
 * Webpack loader (see webpack.config.js). It runs on the CSS that sass-loader compiled.
 *
 * The shared bpl-tools stylesheets hold rules for parts this plugin does not use, and rules and names that
 * also reach other blocks and plugins in the editor. This loader
 *  - removes rules whose element never exists here (UNUSED),
 *  - limits the remaining global editor rules to this plugin (SCOPE). :where() adds no weight to a selector,
 *  - gives keyframes and the --accent variable the plugin's own prefix.
 * bpl-tools itself is not edited.
 */
const postcss = require( 'postcss' );

const UNUSED = new RegExp( '\\.(?:' + [
	// Editor
	'components-datetime', 'CalendarDay', 'DayPickerNavigation', 'css-[a-z0-9]+-', 'helpTooltip', 'helpItem\\b', 'rateUs\\b', 'bPlInspectorInfo', 'onSale\\b',
	'bPlAutoTab', 'bPlColorPopover', 'bPlCustomPopover', 'flex[1-6]\\b', '(?:gap|ml|mr)\\d+\\b', '(?:mt|mb)(?:0|3|30|35)\\b',
	// Dashboard
	'bPlVideoModal', 'playButton\\b', 'closeModal\\b', 'toggleSwitch', 'blockRequiredBadge', 'blockBadge', 'bPlDashboardBlocksToast', 'blocksGroup', 'groupTitle\\b',
	'activeAllBtn', 'deActiveAllBtn', 'fcSpinner', 'pricingLoadingSpinner', 'bPlDashboardPricingLoading', 'bPlDashboardFeatureCompareLoading',
	'pricingLicenseBtn', 'pricingLicenseSwitcher', 'pricingMultiPlanFeatures', 'pricingFeatureCheck', 'bPlDashboardDemosGallery',
	'bPlDashboardButtons', 'bPlDashboardContainer', 'linkButton\\b'
].join( '|' ) + ')' );

const EDITOR = "[data-type^='bptb/']";
const SCOPE = [
	[ /^\.edit-post-visual-editor \.editor-styles-wrapper$/, () => null ],
	[ /^(\.block-editor-block-list__block|\.wp-block)(\[data-align=['"]?full['"]?\])$/, ( m, block, align ) => `${ block }:where(${ EDITOR })${ align }` ],
	[ /^\.components-button\.has-icon \.dashicon$/, m => `:where(.bptbInspector, .bPlToolbar, .bptbDropdownPopover) ${ m }` ],
	[ /^\.bPlPanelBody/, m => `:where(.bptbInspector) ${ m }` ],
	// Only this block's icon, not the icons of other plugins.
	[ /svg\.bPlBlockIcon/g, () => 'svg.bptbBlockIcon' ],
	[ /^\.bPlTabPanel/, m => `${ m }:where(.bptbInspector)` ],
	[ /^\.bPlDeviceControl/, m => `:where(.bptbInspector) ${ m }` ],
	// See own-popover-class-loader.js.
	[ /\.bPlDropdownPopover/g, () => '.bptbDropdownPopover' ]
];

const ownName = name => name.replace( /^bpl/i, 'bptb' );

const scope = selector => SCOPE.reduce( ( result, [ find, replace ] ) => {
	if ( null === result || ! result.match( find ) ) {
		return result;
	}
	return null === replace( '' ) ? null : result.replace( find, replace );
}, selector );

const isUsed = selector => ! UNUSED.test( selector.replace( /:not\([^)]*\)/g, '' ) );

const inKeyframes = rule => 'atrule' === rule.parent.type && /keyframes$/.test( rule.parent.name );

module.exports = function cleanSharedCSS( source, sourceMap, meta ) {
	const root = postcss.parse( source );

	root.walkRules( rule => {
		if ( inKeyframes( rule ) ) {
			return;
		}
		const selectors = rule.selectors.filter( isUsed ).map( scope ).filter( Boolean );

		if ( ! selectors.length ) {
			rule.remove();
		} else {
			rule.selectors = selectors;
		}
	} );

	root.walkDecls( decl => {
		decl.prop = decl.prop.replace( /^--accent$/, '--bptb-accent' );
		decl.value = decl.value.replace( /var\(--accent\b/g, 'var(--bptb-accent' );
		if ( /^animation(-name)?$/.test( decl.prop ) ) {
			decl.value = decl.value.replace( /\bbpl\w+/gi, ownName );
		}
	} );

	root.walkAtRules( /keyframes$/, rule => {
		rule.params = ownName( rule.params );
		if ( ! new RegExp( `animation(-name)?:[^;}]*\\b${ rule.params }\\b` ).test( root.toString() ) ) {
			rule.remove();
		}
	} );

	root.walkAtRules( /^(media|supports)$/, rule => {
		if ( ! rule.nodes?.length ) {
			rule.remove();
		}
	} );

	this.callback( null, root.toString(), sourceMap, meta );
};
