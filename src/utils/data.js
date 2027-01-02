export const prefix = 'bptbPricingTables';

export const pluginSlug = 'b-pricing-table';

export const docsLink = 'https://bblockswp.com/docs/pricing-table-block/';

// A damaged card may hold something else than a text or number, which would stop the whole table.
export const toText = value => value && 'object' === typeof value ? '' : value;
