<?php

if ( !defined( 'ABSPATH' ) ) { exit; }

// Named differently from Pro's BPTB_Shortcode, so Pro can load in the request that activates it.
class BPTB_Free_Shortcode {
    private $post_type = 'bptb';
    private $rendering = []; // IDs of the posts being rendered: a post that includes itself renders once.
    public function __construct() {
			add_action( 'init', [$this, 'onInit'] );
			add_shortcode( 'bptb', [$this, 'onAddShortcode'] );
			add_filter( 'manage_bptb_posts_columns', [$this, 'manageBPTBPostsColumns'], 10 );
			add_action( 'manage_bptb_posts_custom_column', [$this, 'manageBPTBPostsCustomColumns'], 10, 2 );
			add_action( 'use_block_editor_for_post', [$this, 'useBlockEditorForPost'], 999, 2 );
		  add_action( 'admin_enqueue_scripts', [$this, 'adminEnqueueScripts'] );
	}

	function onInit(){

		register_post_type( 'bptb', [
			'labels'				=> [
				'name'			=> __( 'ShortCodes', 'b-pricing-table' ),
				'singular_name'	=> __( 'ShortCode', 'b-pricing-table' ),
				'add_new'		=> __( 'Add New ', 'b-pricing-table' ),
				'add_new_item'	=> __( 'Add New ShortCode', 'b-pricing-table' ),
				'edit_item'		=> __( 'Edit ShortCode', 'b-pricing-table' ),
				'new_item'		=> __( 'New ShortCode', 'b-pricing-table' ),
				'view_item'		=> __( 'View ShortCode', 'b-pricing-table' ),
				'search_items'	=> __( 'Search ShortCodes', 'b-pricing-table' ),
				'not_found'		=> __( 'Sorry, we couldn\'t find the ShortCode you are looking for.', 'b-pricing-table' )
			],
			'public'				=> false,
			'show_ui'				=> true,
			'show_in_rest'			=> true, // Needed for the block editor.
			'rest_controller_class'	=> 'BPTB_Free_REST_Controller', // Only for people who can edit ShortCodes.
			'publicly_queryable'	=> false,
			// Only administrators can open the Pricing Table menu. Under a parent page they cannot open, WordPress would
			// refuse the list to Editors too, so they get a menu of its own.
			'show_in_menu'			=> current_user_can( 'manage_options' ) ? 'b-pricing-table' : true,
			'menu_icon'				=> 'dashicons-editor-table',
			'exclude_from_search'	=> true,
			'has_archive'			=> false,
			'hierarchical'			=> false,
			'capability_type'		=> 'page',
			'rewrite'				=> false, // ShortCode posts have no page of their own.
			'supports'				=> [ 'title', 'editor' ],
			'template'				=> [ [ 'bptb/pricing-table' ] ],
		] ); // Register Post Type
	}

	function onAddShortcode( $atts ) {
		$atts = shortcode_atts( [ 'id' => 0 ], $atts, 'bptb' );
		$post_id = absint( $atts['id'] );
		$post = $post_id ? get_post( $post_id ) : null;

		if ( !$post ) {
			return '';
		}

		// The ID of a page or post worked up to 2.1.7. It still shows the first pricing table of a post that everyone
		// can open, and never any other content.
		if ( $this->post_type !== $post->post_type ) {
			if ( 'publish' === $post->post_status && is_post_type_viewable( $post->post_type ) && !post_password_required( $post ) ) {
				return $this->displayContent( $post );
			}

			return $this->emptyNotice( $post );
		}

		if ( post_password_required( $post ) ) {
			return get_the_password_form( $post );
		}

		switch ( $post->post_status ) {
			case 'publish':
				return $this->displayContent( $post );

			case 'private':
				if ( current_user_can( 'read_post', $post_id ) ) {
					return $this->displayContent( $post );
				}
				return '';

			case 'draft':
			case 'pending':
			case 'future':
				if ( current_user_can( 'edit_post', $post_id ) ) {
					return $this->displayContent( $post );
				}
				return '';

			default:
				return '';
		}
	}

	// Tells people who can edit the post why its shortcode shows nothing. Visitors see nothing.
	function emptyNotice( $post ){
		if ( !current_user_can( 'edit_post', $post->ID ) ) {
			return '';
		}

		return '<p><strong>' . esc_html( sprintf(
			// translators: %d: ID of the post in the shortcode.
			__( 'Pricing Table: the shortcode with ID %d shows nothing, because that post has no pricing table or is not public. Only people who can edit it see this message.', 'b-pricing-table' ),
			$post->ID
		) ) . '</strong></p>';
	}

	function displayContent( $post ){
		if ( isset( $this->rendering[ $post->ID ] ) ) {
			return '';
		}

		$block = $this->getDisplayBlock( $post );

		if ( !$block ) {
			return $this->emptyNotice( $post );
		}

		$this->rendering[ $post->ID ] = true;

		try {
			return render_block( $block );
		} finally {
			unset( $this->rendering[ $post->ID ] );
		}
	}

	function getDisplayBlock( $post ){
		$blocks = array_values( array_filter( parse_blocks( $post->post_content ), function( $block ) {
			return !empty( $block['blockName'] );
		} ) );

		// Before 2.1.3 a ShortCode post could hold any block. A first block that wraps the table (Group, Columns,
		// synced pattern) is shown whole, as in every earlier version.
		if ( $blocks && $this->post_type === $post->post_type && $this->findPricingBlock( [ $blocks[0] ] ) ) {
			return $blocks[0];
		}

		$block = $this->findPricingBlock( $blocks );

		// Without any table, a synced pattern at the start is still shown, as in every earlier version.
		if ( !$block && $blocks && $this->post_type === $post->post_type && 'core/block' === $blocks[0]['blockName'] ) {
			return $blocks[0];
		}

		return $block;
	}

	// The first block of this plugin, also inside other blocks (Group, Columns) and published synced patterns.
	function findPricingBlock( $blocks, $patterns = [] ){
		foreach ( $blocks as $block ) {
			// Hidden by the author in the editor.
			if ( false === ( $block['attrs']['metadata']['blockVisibility'] ?? null ) ) {
				continue;
			}

			if ( 0 === strpos( (string) ( $block['blockName'] ?? '' ), 'bptb/' ) ) {
				// Not a Pro block: without Pro it is not registered and shows nothing.
				if ( WP_Block_Type_Registry::get_instance()->is_registered( $block['blockName'] ) ) {
					return $block;
				}

				continue;
			}

			$pattern_id = 'core/block' === $block['blockName'] ? absint( $block['attrs']['ref'] ?? 0 ) : 0;

			if ( $pattern_id && !in_array( $pattern_id, $patterns, true ) ) {
				$pattern = get_post( $pattern_id );

				if ( $pattern && 'wp_block' === $pattern->post_type && 'publish' === $pattern->post_status && !$pattern->post_password ) {
					$inner = $this->findPricingBlock( parse_blocks( $pattern->post_content ), array_merge( $patterns, [ $pattern_id ] ) );

					if ( $inner ) {
						return $inner;
					}
				}
			}

			if ( !empty( $block['innerBlocks'] ) ) {
				$inner = $this->findPricingBlock( $block['innerBlocks'], $patterns );

				if ( $inner ) {
					return $inner;
				}
			}
		}

		return null;
	}

	//*shortcode list create this function
	function manageBPTBPostsColumns( $defaults ) {
		unset( $defaults['date'] );
		$defaults['shortcode'] = __( 'ShortCode', 'b-pricing-table' );
		$defaults['date'] = __( 'Date', 'b-pricing-table' );
		return $defaults;
	}

	// *Adjusted with post.js  //And the short code copies it with this function.
	function manageBPTBPostsCustomColumns( $column_name, $post_ID ) {
		if ( $column_name == 'shortcode' ) {
			echo '<div class="bptbAdminShortcode" id="bptbAdminShortcode-' . esc_attr( $post_ID ) . '">
				<input value="[bptb id=' . esc_attr( $post_ID ) . ']" onclick="bptbCopyShortcode(\'' . esc_attr( $post_ID ) . '\')">
				<span class="bptbTooltip">' . esc_html__( 'Copy To Clipboard', 'b-pricing-table' ) . '</span>
			</div>';
		}
	}

	// Keeps the block editor for ShortCode posts, also when another plugin turns it off.
	function useBlockEditorForPost( $use, $post ){
		if ( is_object( $post ) && isset( $post->post_type ) && $this->post_type === $post->post_type ) {
			return true;
		}
		return $use;
	}

  function adminEnqueueScripts( $hook ){
		$screen = get_current_screen();

		if( 'edit.php' === $hook && $screen && $this->post_type === $screen->post_type ){
			wp_enqueue_style( 'bptb-admin-post', BPTB_FREE_DIR_URL . 'build/admin-post.css', [], BPTB_FREE_VERSION );
			$asset = require BPTB_FREE_DIR_PATH . 'build/admin-post.asset.php';
			wp_enqueue_script( 'bptb-admin-post', BPTB_FREE_DIR_URL . 'build/admin-post.js', $asset['dependencies'], $asset['version'], true );
			wp_set_script_translations( 'bptb-admin-post', 'b-pricing-table', BPTB_FREE_DIR_PATH . 'languages' );
	  }
	}

}
new BPTB_Free_Shortcode();