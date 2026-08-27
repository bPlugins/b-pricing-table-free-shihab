
const disabledBlocks = window?.BPTB_BLOCK_DATA?.disabledBlocks || [];

const proBlocks = {
	'pricing-table': () => require('./pricing-table/index.js'),
};

Object.entries(proBlocks).forEach(([name, load]) => {
	if (!disabledBlocks.includes(name)) {
		load();
	}
});
