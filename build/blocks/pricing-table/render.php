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

// Only what view.js reads. The other attributes belong to Pro designs and stay in the post.
$viewAttributes = array_intersect_key( $attributes, array_flip( [ 'className', 'columns', 'columnGap', 'rowGap', 'textAlign', 'padding', 'shadow', 'cycles', 'pricingTables' ] ) );
$viewAttributes['themeStyle'] = [ 'theme' => $attributes['themeStyle']['theme'] ?? 'default' ];

if ( isset( $viewAttributes['pricingTables'] ) && is_array( $viewAttributes['pricingTables'] ) ) {
	$tableKeys = array_flip( [ 'name', 'price', 'priceCurrency', 'period', 'link', 'linkLabel', 'isLinkNewTab', 'color', 'features', 'prices', 'useCustomButton', 'customButtonCode' ] );
	$viewAttributes['pricingTables'] = array_map( static function ( $table ) use ( $tableKeys ) {
		return is_array( $table ) ? (object) array_intersect_key( $table, $tableKeys ) : $table;
	}, $viewAttributes['pricingTables'] );
}

// The JSON below is escaped completely, so text such as &quot; cannot end a string and add its own keys.
// Entities in plain text (&amp; in a link, &euro; as currency) are decoded here instead, exactly as the browser
// did when it read them from the data attribute. Fields that are shown as HTML are not decoded: the browser does
// that once anyway, and &lt;form&gt; typed as text has to stay text. Only plain formatting such as &lt;b&gt; in a
// name or label still works, as it did in earlier versions.
$htmlFields = [ 'name', 'period', 'linkLabel', 'label', 'customButtonCode' ];
$decodeText = static function ( $value, $isHTML = false ) use ( &$decodeText, $htmlFields ) {
	if ( is_string( $value ) ) {
		if ( 'customButtonCode' === $isHTML ) {
			return $value;
		}

		return $isHTML
			? preg_replace( '#&lt;(/?(?:b|strong|i|em|u|s|small|sub|sup|br)\s*/?)&gt;#i', '<$1>', $value )
			: html_entity_decode( esc_attr( $value ), ENT_QUOTES | ENT_HTML5, 'UTF-8' );
	}

	if ( is_array( $value ) || is_object( $value ) ) {
		$decoded = [];

		foreach ( $value as $key => $item ) {
			$decoded[ $key ] = $decodeText( $item, $isHTML ?: ( in_array( $key, $htmlFields, true ) ? $key : false ) );
		}

		return is_object( $value ) ? (object) $decoded : $decoded;
	}

	return $value;
};
$viewAttributes = $decodeText( $viewAttributes );

// Square brackets in texts are written as \u005B and \u005D. Otherwise WordPress would run a shortcode inside the
// JSON, for example in a plan name, and the table would not show.
$viewJSON = wp_json_encode( $viewAttributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT );
$viewJSON = preg_replace_callback( '/"[^"]*+"/', static function ( $text ) {
	return strtr( $text[0], [ '[' => '\u005B', ']' => '\u005D' ] );
}, $viewJSON ) ?? $viewJSON;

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
	// WordPress runs shortcodes on the finished page, so brackets are written as entities.
	return is_scalar( $value ) ? strtr( esc_html( wp_strip_all_tags( (string) $value ) ), [ '[' => '&#91;', ']' => '&#93;' ] ) : '';
};
$plainTables = '';
$plainTheme = $viewAttributes['themeStyle']['theme'] ?? '';

foreach ( (array) ( $attributes['pricingTables'] ?? [] ) as $table ) {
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
    data-attributes='<?php echo esc_attr( $viewJSON ); ?>'
><?php // view.js trusts tables with this element: WordPress removes script tags that a Contributor types. ?><script type="application/json">{}</script><?php if ( $plainTables ) { ?><noscript><?php echo $plainTables; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped above ?></noscript><?php } ?></div>
