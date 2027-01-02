<?php
/**
 * One-time removal of data that version 2.1.7 and earlier stored and nothing reads any more.
 */

if ( !defined( 'ABSPATH' ) ) { exit; }

/**
 * Version 2.1.7 and earlier loaded the Freemius Lite SDK, which stored:
 *
 * - option `b-pricing-table-redirect`: whether the opt-in page had already been opened;
 * - this plugin's entries in option `fs_lite_accounts`: `fs_lite_accounts[ <section> ]['b-pricing-table']`,
 *   including the secret key of sites that opted in.
 *
 * `fs_lite_accounts` is shared by every plugin that uses Freemius Lite: only the `b-pricing-table` entries go.
 * The shared `users` section and `unique_id`, tables, ShortCode posts and `bptbDisabledBlocks` (read by Pro)
 * are never touched.
 */
class BPTB_Free_Cleanup {
	// Records which cleanup ran. Raise VERSION to run a new cleanup once more.
	const OPTION = 'bptb_cleanup_version';
	const VERSION = 2;

	// Key of this plugin in fs_lite_accounts.
	const SLUG = 'b-pricing-table';

	function __construct() {
		add_action( 'admin_init', [ $this, 'maybeCleanUp' ] );
	}

	// Runs once per site, for an administrator on a normal wp-admin page.
	function maybeCleanUp() {
		if ( wp_doing_ajax() || !current_user_can( 'manage_options' ) ) {
			return;
		}

		if ( (int) get_option( self::OPTION, 0 ) >= self::VERSION ) {
			return;
		}

		delete_option( self::SLUG . '-redirect' );
		$this->removeFsLiteEntries();
		$this->removeOldAddresses();

		update_option( self::OPTION, self::VERSION );
	}

	// Earlier versions made address rules for ShortCode posts, so /bptb/anything/ showed the home page. WordPress
	// builds the rules again, without them, on the next request.
	private function removeOldAddresses() {
		$rules = get_option( 'rewrite_rules' );

		if ( is_array( $rules ) && preg_grep( '#^bptb/#', array_keys( $rules ) ) ) {
			delete_option( 'rewrite_rules' );
		}
	}

	private function removeFsLiteEntries() {
		$accounts = get_option( 'fs_lite_accounts' );

		if ( !is_array( $accounts ) ) {
			return;
		}

		$changed = false;

		foreach ( $accounts as $section => $entries ) {
			// "users" is keyed by Freemius user id and shared by all plugins.
			if ( 'users' === $section || !is_array( $entries ) || !array_key_exists( self::SLUG, $entries ) ) {
				continue;
			}

			unset( $accounts[ $section ][ self::SLUG ] );
			$changed = true;
		}

		if ( $changed ) {
			update_option( 'fs_lite_accounts', $accounts );
		}
	}
}
new BPTB_Free_Cleanup();
