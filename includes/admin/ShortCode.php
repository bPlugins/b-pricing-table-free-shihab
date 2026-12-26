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
			'show_ui'				=> true, //editor a shortcode ui show or not
			'show_in_rest'			=> true, //If true, blocks can be used in Gutenberg. If false, posts will only be displayed in the classic editor.
			'publicly_queryable'	=> false, //mane frontend shortcode aer ui ta dekabe ki na
			'show_in_menu'			=> 'b-pricing-table',
			'exclude_from_search'	=> true,
			'menu_position'			=> 14,
			'has_archive'			=> false, //false
			'hierarchical'			=> false,
			'capability_type'		=> 'page',
			'rewrite'				=> [ 'slug' => 'bptb' ],
			'supports'				=> [ 'title', 'editor' ],
			'template' => [ [ 'bptb/pricing-table' ] ],
			// 'template_lock'			=> 'all', 
		] ); // Register Post Type
	}

	function onAddShortcode( $atts ) {
		$atts = shortcode_atts( [ 'id' => 0 ], $atts, 'bptb' );
		$post_id = absint( $atts['id'] );
		$post = $post_id ? get_post( $post_id ) : null;

		if ( !$post ) {
			return '';
		}

		// Only ShortCode posts. Up to 2.1.7 the ID of a page or post worked too.
		if ( $this->post_type !== $post->post_type ) {
			return $this->wrongIdNotice( $post );
		}

		if ( post_password_required( $post ) ) {
			return get_the_password_form( $post );
		}

		switch ( $post->post_status ) {
			case 'publish':
				return $this->displayContent( $post );

			case 'private':
				if ( current_user_can( 'read_private_posts' ) ) {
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

	// Tells people who can edit the other post why its table is not shown. Visitors see nothing.
	function wrongIdNotice( $post ){
		if ( !current_user_can( 'edit_post', $post->ID ) || !$this->findPricingBlock( parse_blocks( $post->post_content ) ) ) {
			return '';
		}

		return '<p><strong>' . esc_html__( 'Pricing Table: this shortcode has the ID of a page or post. Create a ShortCode under Pricing Table > ShortCodes and use its ID. Only editors see this message.', 'b-pricing-table' ) . '</strong></p>';
	}

	function displayContent( $post ){
		if ( isset( $this->rendering[ $post->ID ] ) ) {
			return '';
		}

		$block = $this->getDisplayBlock( $post );

		if ( !$block ) {
			return '';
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
		if ( $blocks && $this->post_type === $post->post_type
			&& ( 'core/block' === $blocks[0]['blockName'] || $this->findPricingBlock( [ $blocks[0] ] ) ) ) {
			return $blocks[0];
		}

		return $this->findPricingBlock( $blocks );
	}

	// The first block of this plugin, also inside other blocks (Group, Columns).
	function findPricingBlock( $blocks ){
		foreach ( $blocks as $block ) {
			if ( 0 === strpos( (string) ( $block['blockName'] ?? '' ), 'bptb/' ) ) {
				return $block;
			}

			if ( !empty( $block['innerBlocks'] ) ) {
				$inner = $this->findPricingBlock( $block['innerBlocks'] );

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
			echo '<div class="bPlAdminShortcode" id="bPlAdminShortcode-' . esc_attr( $post_ID ) . '">
				<input value="[bptb id=' . esc_attr( $post_ID ) . ']" onclick="bptbCopyShortcode(\'' . esc_attr( $post_ID ) . '\')">
				<span class="tooltip">' . esc_html__( 'Copy To Clipboard', 'b-pricing-table' ) . '</span>
			</div>';
		}
	}

	// তুমি দুইটিই রাখলে—'show_in_rest' => true → Gutenberg স্বাভাবিকভাবে চলবে. use_block_editor_for_post → নিশ্চিত করে যে কোনো conflict থাকলেও Gutenberg এই CPT এর জন্য active থাকবে
	// যদি show_in_rest = true → filter technically লাগবে না, tobe  শুধু safety বা future-proofing জন্য রাখা হতে পারে।

	function useBlockEditorForPost( $use, $post ){
		if ( is_object( $post ) && isset( $post->post_type ) && $this->post_type === $post->post_type ) {
			return true;
		}
		return $use;
	}

  function adminEnqueueScripts( $hook ){
		$screen = get_current_screen();

		if( ( 'edit.php' === $hook || 'post.php' === $hook ) && $screen && $this->post_type === $screen->post_type ){
			wp_enqueue_style( 'bptb-admin-post', BPTB_FREE_DIR_URL . 'build/admin-post.css', [], BPTB_FREE_VERSION );
			wp_enqueue_script( 'bptb-admin-post', BPTB_FREE_DIR_URL . 'build/admin-post.js', [], BPTB_FREE_VERSION, true );
			wp_set_script_translations( 'bptb-admin-post', 'b-pricing-table', BPTB_FREE_DIR_PATH . 'languages' );
	  }
	}

}
new BPTB_Free_Shortcode();