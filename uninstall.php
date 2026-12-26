<?php
/**
 * WordPress runs this file (instead of an uninstall callback) when the plugin is deleted. Version 2.1.7 and
 * earlier registered an uninstall callback (FSActivate::_uninstall_plugin) on sites that opted in to its SDK.
 * That class is no longer shipped, so the callback would make deleting the plugin fail. When this file exists,
 * WordPress removes the stale callback itself and runs this file instead.
 *
 * No data is deleted: tables, ShortCode posts and options stay, as in every earlier version.
 */

if ( !defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}
