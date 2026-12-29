/**
 * Webpack loader (see webpack.config.js) for shared bpl-tools modules.
 *
 * It lets the minifier leave out what this plugin does not use: icon constants are marked as free of side
 * effects, and so is the shared SVG sanitizer object, which also loses its file loader sanitizeFile().
 * On the Pricing page the checkout badge gets the shield icon, and the --accent variable of the Demos page gets
 * the plugin's prefix (see clean-shared-css-loader.js). bpl-tools itself is not edited.
 */
module.exports = function dropUnusedCode( source ) {
	const file = this.resourcePath.replace( /\\/g, '/' );
	let out = source;

	if ( file.endsWith( '/utils/icons.js' ) ) {
		out = source.replace( /export const (\w+) = (<svg[\s\S]*?<\/svg>);?/g, 'export const $1 = /*#__PURE__*/(() => $2)();' );
	} else if ( file.endsWith( '/utils/common.js' ) ) {
		out = source
			.replace( /\n\s*\/\/ Sanitize from a File[^\n]*\n\tasync sanitizeFile\([\s\S]*?\n\t\}(?=\r?\n)/, '' )
			.replace( '= new SVGSanitizer()', '= /*#__PURE__*/ new SVGSanitizer()' );
	} else if ( file.endsWith( '/Demos/index.js' ) ) {
		out = source.replace( /'--accent'/g, "'--bptb-accent'" );
	} else {
		out = source.replace( /\blockIcon\b/g, 'shieldIcon' );
	}

	if ( out === source ) {
		this.emitWarning( new Error( `${ file } has changed: its unused code is not removed.` ) );
	}

	return out;
};
