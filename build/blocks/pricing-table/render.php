<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$id = wp_unique_id( 'bptbPricingTables-' );

// Replace button links that use a disallowed protocol (e.g. javascript:) with "#". Safe links are left untouched.
if ( ! empty( $attributes['pricingTables'] ) && is_array( $attributes['pricingTables'] ) ) {
	foreach ( $attributes['pricingTables'] as $index => $table ) {
		if ( empty( $table['link'] ) || ! is_string( $table['link'] ) ) {
			continue;
		}

		// Read the scheme the way browsers do: ignore surrounding control characters/spaces and inner tabs/newlines.
		$normalizedLink = preg_replace( '/[\t\n\r]/', '', trim( $table['link'], "\x00..\x20" ) );

		if ( preg_match( '/^([a-z][a-z0-9+.\-]*):/i', $normalizedLink, $matches ) && ! in_array( strtolower( $matches[1] ), wp_allowed_protocols(), true ) ) {
			$attributes['pricingTables'][ $index ]['link'] = '#';
		}
	}
}

// The JSON below is escaped completely, so text such as &quot; cannot end a string and add its own keys.
// Entities in saved text (&amp; in a link, &euro; as currency) are decoded here instead, exactly as the
// browser did when it read them from the data attribute.
$viewAttributes = map_deep( $attributes, static function ( $value ) {
	return is_string( $value ) ? html_entity_decode( esc_attr( $value ), ENT_QUOTES | ENT_HTML5, 'UTF-8' ) : $value;
} );

$className = $attributes['className'] ?? 'is-style-basic';

$isStandard = false !== strpos($className, 'standard');
$isUltimate = false !== strpos($className, 'ultimate');

$basicClass = !$isStandard && !$isUltimate ? ' is-style-basic': '';

// Tables saved with a Pro theme show the Standard layout (it shows the period) unless a layout was chosen.
if ( $basicClass && false === strpos( $attributes['className'] ?? '', 'is-style-' ) && in_array( $attributes['themeStyle']['theme'] ?? '', [ 'horizontal', 'minimal', 'dark', 'switchable', 'dark-minimalist' ], true ) ) {
	$basicClass = ' is-style-standard';
}

// Plain content for visitors and search engines without JavaScript. Text only: no saved HTML inside <noscript>.
$plainText = static function ( $value ) {
	return is_scalar( $value ) ? esc_html( wp_strip_all_tags( (string) $value ) ) : '';
};
$plainTables = '';
$plainTheme = $viewAttributes['themeStyle']['theme'] ?? '';

foreach ( (array) ( $viewAttributes['pricingTables'] ?? [] ) as $table ) {
	if ( ! is_array( $table ) ) {
		continue;
	}

	$price = $table['price'] ?? '';

	// The same price as displayTables.js shows for a table saved with a Pro theme.
	if ( in_array( $plainTheme, [ 'horizontal', 'minimal', 'dark', 'switchable', 'dark-minimalist' ], true ) && ! empty( $table['prices'] ) && is_array( $table['prices'] ) ) {
		$enabledCycles = array_values( array_filter( (array) ( $viewAttributes['cycles'] ?? [] ), static function ( $cycle ) {
			return ! empty( $cycle['isEnabled'] );
		} ) );
		$defaultCycles = array_values( array_filter( $enabledCycles, static function ( $cycle ) {
			return ! empty( $cycle['isDefault'] );
		} ) );
		$cycleName = $defaultCycles[0]['cycle'] ?? $enabledCycles[0]['cycle'] ?? key( $table['prices'] );
		$price = is_scalar( $cycleName ) ? ( $table['prices'][ $cycleName ]['amount'] ?? $price ) : $price;
	}

	$plainTables .= '<div><h3>' . $plainText( $table['name'] ?? '' ) . '</h3><p>' . $plainText( $table['priceCurrency'] ?? '' ) . $plainText( $price ) . '</p><ul>';

	foreach ( (array) ( $table['features'] ?? [] ) as $feature ) {
		if ( is_array( $feature ) && ! empty( $feature['isEnable'] ) ) {
			$plainTables .= '<li>' . $plainText( $feature['label'] ?? '' ) . '</li>';
		}
	}

	$plainTables .= '</ul>';

	if ( empty( $table['useCustomButton'] ) && ! empty( $table['linkLabel'] ) && is_string( $table['link'] ?? null ) ) {
		$plainTables .= '<p><a href="' . esc_url( $table['link'] ) . '">' . $plainText( $table['linkLabel'] ) . '</a></p>';
	}

	$plainTables .= '</div>';
}

?>
<div
    <?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes() is properly escaped ?>
    <?php echo get_block_wrapper_attributes( [ 'class' => "$basicClass" ] ); ?>
    id='<?php echo esc_attr( $id ); ?>'
    data-attributes='<?php echo esc_attr( wp_json_encode( $viewAttributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ); ?>'
><?php if ( $plainTables ) { ?><noscript><?php echo $plainTables; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped above ?></noscript><?php } ?></div>
