<?php
if ( !defined( 'ABSPATH' ) ) { exit; }

// Named differently from Pro's BPTBAdminMenu, so Pro can load in the request that activates it.
class BPTB_Free_Admin_Menu {
	function __construct() {
		add_action( 'admin_menu', [ $this, 'bptbAdminMenu' ] );
		add_action( 'admin_enqueue_scripts', [$this, 'bptbAdminEnqueueScripts'] );
	}

	function bptbAdminMenu() {
		// Top-level "Pricing Table" menu in the WordPress dashboard (not under
		// Tools). The "ShortCodes" CPT attaches here via show_in_menu.
		add_menu_page(
			__('Pricing Table - bPlugins', 'b-pricing-table'),
			__('Pricing Table', 'b-pricing-table'),
			'manage_options',
			'b-pricing-table',
			[$this, 'renderDashboardPage'],
			'dashicons-editor-table',
			20.7 // Right below Pages (20), without taking its position.
		);

		add_submenu_page(
			'b-pricing-table',
			__('Help - bPlugins', 'b-pricing-table'),
			__('Help And Demo', 'b-pricing-table'),
			'manage_options',
			'b-pricing-table',
			[$this, 'renderDashboardPage']
		);
	}

	function renderDashboardPage(){ ?>
		<div
			id='bptbDashboard'
			data-info='<?php echo esc_attr( wp_json_encode( [
				'version' => BPTB_FREE_VERSION,
				'adminUrl' => admin_url(),
			] ) ); ?>'
		></div>
	<?php }

	function bptbAdminEnqueueScripts( $hook ) {
		if( strpos( $hook, 'b-pricing-table' ) ){
			wp_enqueue_style( 'bptb-admin-dashboard', BPTB_FREE_DIR_URL . 'build/admin/dashboard.css', [], BPTB_FREE_VERSION );
			$asset = require BPTB_FREE_DIR_PATH . 'build/admin/dashboard.asset.php';
			wp_enqueue_script( 'bptb-admin-dashboard', BPTB_FREE_DIR_URL . 'build/admin/dashboard.js', array_merge( $asset['dependencies'], [ 'wp-util', 'wp-core-data' ] ), $asset['version'], true );
			wp_set_script_translations( 'bptb-admin-dashboard', 'b-pricing-table', BPTB_FREE_DIR_PATH . 'languages' );
		}
	}
}
new BPTB_Free_Admin_Menu();


