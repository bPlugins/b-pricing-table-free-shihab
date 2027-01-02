/**
 * Webpack loader (see webpack.config.js) for the shared bpl-tools SpaceControl.
 *
 * Its "Vertical, Horizontal" button replaces the saved padding by 0px when it is already active, and turns every
 * unit into px. With this loader a click on the active button does nothing and units are kept. Two different
 * sides still give their average, as before. bpl-tools itself is not edited.
 */
const FIND = "onClick={() => onChange({ ...value, ['side']: 2, ['vertical']: `${(getIntVal('top') + getIntVal('bottom')) / 2}px`, ['horizontal']: `${(getIntVal('left') + getIntVal('right')) / 2}px` })}";
const REPLACE = "onClick={() => 2 !== getValue('side') && onChange({ ...value, side: 2, vertical: bptbAverage(getValue('top'), getValue('bottom')), horizontal: bptbAverage(getValue('left'), getValue('right')) })}";
const AVERAGE = `
const bptbUnit = size => String(size).replace(/^[-+\\d.\\s]+/, '');
const bptbAverage = (a, b) => a === b || bptbUnit(a) !== bptbUnit(b) ? a : (parseFloat(a) + parseFloat(b)) / 2 + bptbUnit(a);
`;

module.exports = function keepPadding( source ) {
	if ( ! source.includes( FIND ) ) {
		this.emitWarning( new Error( 'bpl-tools SpaceControl.js has changed: check the padding buttons.' ) );
		return source;
	}

	return source.replace( FIND, () => REPLACE ) + AVERAGE;
};
