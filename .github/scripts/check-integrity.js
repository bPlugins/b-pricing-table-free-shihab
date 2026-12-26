#!/usr/bin/env node
/**
 * Release integrity checks (no build required):
 *  - block.json and render.php are the same in src/ and build/
 *  - every file that PHP or block.json loads exists
 *  - header Version, BPTB_FREE_VERSION, package.json version and readme Stable tag are equal
 *  - readme.txt has a changelog entry for the Stable tag
 */
const fs = require('fs');
const path = require('path');
const { isDeepStrictEqual } = require('util');

const root = path.resolve(__dirname, '..', '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const errors = [];
const SRC = 'src/blocks/pricing-table';
const BUILD = 'build/blocks/pricing-table';

if (!isDeepStrictEqual(JSON.parse(read(`${SRC}/block.json`)), JSON.parse(read(`${BUILD}/block.json`)))) {
	errors.push('block.json differs between src and build: rebuild');
}

const norm = s => s.replace(/\r\n/g, '\n').trimEnd();
if (norm(read(`${SRC}/render.php`)) !== norm(read(`${BUILD}/render.php`))) {
	errors.push('render.php differs between src and build: rebuild');
}

[
	...['index.js', 'index.css', 'index.asset.php', 'view.js', 'view.css', 'view.asset.php'].map(f => `${BUILD}/${f}`),
	'build/admin/dashboard.js', 'build/admin/dashboard.css', 'build/admin/dashboard.asset.php',
	'build/admin-post.js', 'build/admin-post.css',
	'uninstall.php', 'includes/admin/AdminMenu.php', 'includes/admin/ShortCode.php'
].filter(f => !fs.existsSync(path.join(root, f))).forEach(f => errors.push(`missing ${f}`));

const readme = read('readme.txt');
const versions = {
	header: read('index.php').match(/^\s*\*\s*Version:\s*(\S+)/m)?.[1],
	constant: read('index.php').match(/define\(\s*'BPTB_FREE_VERSION'\s*,\s*'([^']+)'\s*\)/)?.[1],
	package: JSON.parse(read('package.json')).version,
	stable: readme.match(/^Stable tag:\s*(\S+)/m)?.[1]
};

if (new Set(Object.values(versions)).size !== 1 || !versions.stable) {
	errors.push(`version mismatch: ${JSON.stringify(versions)}`);
} else if (!new RegExp(`^=\\s*${versions.stable.replace(/\./g, '\\.')}\\b`, 'm').test(readme)) {
	errors.push(`readme.txt has no changelog entry for ${versions.stable}`);
}

if (errors.length) {
	console.error('Integrity check FAILED:\n');
	errors.forEach(e => console.error(`  - ${e}`));
	process.exit(1);
}
console.log(`Integrity OK (version ${versions.header}).`);
