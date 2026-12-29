/**
 * Webpack loader (see webpack.config.js) for the shared bpl-tools components.
 *
 * Popovers are rendered outside the sidebar, so their shared class bPlDropdownPopover is the only way to style
 * them. This loader adds the plugin's own class next to it, and clean-shared-css-loader.js styles that one, so
 * popovers of other bPlugins plugins are left alone. bpl-tools itself is not edited.
 */
module.exports = function ownPopoverClass( source ) {
	return source.replace( /contentClassName='bPlDropdownPopover'/g, "contentClassName='bPlDropdownPopover bptbDropdownPopover'" );
};
