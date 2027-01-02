<?php
/**
 * Plugin Name: Pricing Table - Block
 * Description: Display product prices as a table
 * Version: 2.1.8
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: b-pricing-table
 */
 
// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

/*
 * Whether Pricing Table Pro is active on this site (single site or network-wide).
 * Pro registers the same block, post type and shortcode, so while it is active the free code does not load.
 * Pro defines bptb_fs() when it loads first; the folder check covers every other load order. The file must
 * exist: a Pro folder deleted by hand can stay in the active list, and the tables must still show then.
 */
$bptb_free_pro_active = ( static function () {
	if ( function_exists( 'bptb_fs' ) ) {
		return true;
	}

	$active = (array) get_option( 'active_plugins', [] );

	if ( is_multisite() ) {
		$active = array_merge( $active, array_keys( (array) get_site_option( 'active_sitewide_plugins', [] ) ) );
	}

	foreach ( $active as $plugin ) {
		if ( is_string( $plugin ) && 0 === strpos( $plugin, 'b-pricing-table-pro/' ) && file_exists( WP_PLUGIN_DIR . '/' . $plugin ) ) {
			return true;
		}
	}

	return false;
} )();

// BPTB_FREE_VERSION is already defined when a second copy of this free plugin is active.
if ( !$bptb_free_pro_active && !defined( 'BPTB_FREE_VERSION' ) ) {
	// Not BPTB_VERSION, BPTB_DIR_URL and BPTB_DIR_PATH: Pro defines those. If they were taken when Pro is
	// activated, Pro would look for its files in this folder and stop with a fatal error.
	define( 'BPTB_FREE_VERSION', '2.1.8' );
	define( 'BPTB_FREE_DIR_URL', plugin_dir_url( __FILE__ ) );
	define( 'BPTB_FREE_DIR_PATH', plugin_dir_path( __FILE__ ) );

	require_once BPTB_FREE_DIR_PATH . 'includes/class-bptb-rest-controller.php';
	require_once BPTB_FREE_DIR_PATH . 'includes/admin/ShortCode.php';
	require_once BPTB_FREE_DIR_PATH . 'includes/admin/AdminMenu.php';
	require_once BPTB_FREE_DIR_PATH . 'includes/class-bptb-cleanup.php';

	class BPTB_Free_Plugin {
		function __construct() {
			add_action( 'init', [ $this, 'onInit' ] );
			add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), [ $this, 'pluginActionLinks' ] );
		}

		function onInit() {
			register_block_type( __DIR__ . '/build/blocks/pricing-table' );
		}

		function pluginActionLinks( $links ) {
			$goProLink = 'https://bplugins.com/products/b-pricing-table/pricing/?utm_source=admin&utm_medium=plugins';

			$links['help-and-demos'] = sprintf(
				'<a href="%s" target="_blank" rel="noopener noreferrer" style="%s">%s</a>',
				esc_url( $goProLink ),
				'color:#d63638;font-weight:bold;',
				esc_html__( 'Upgrade to Pro', 'b-pricing-table' )
			);

			return $links;
		}
	}
	new BPTB_Free_Plugin();
}
