<?php
if ( !defined( 'ABSPATH' ) ) { exit; }

/*
 * The block editor needs the REST route of the ShortCode posts, visitors do not. The standard controller shows
 * every published post to everyone, also of a post type that is not public.
 */
class BPTB_Free_REST_Controller extends WP_REST_Posts_Controller {
	public function get_items_permissions_check( $request ) {
		if ( !current_user_can( get_post_type_object( $this->post_type )->cap->edit_posts ) ) {
			return new WP_Error( 'rest_forbidden', __( 'Sorry, you are not allowed to view ShortCodes.', 'b-pricing-table' ), [ 'status' => rest_authorization_required_code() ] );
		}

		return parent::get_items_permissions_check( $request );
	}

	public function check_read_permission( $post ) {
		return current_user_can( 'edit_post', $post->ID ) && parent::check_read_permission( $post );
	}
}
