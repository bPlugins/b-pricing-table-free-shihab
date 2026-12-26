#!/usr/bin/env node
/**
 * WordPress.org guard: shipped files must not call other servers on their own, embed iframes, install
 * plugins, or bring back Freemius Lite, the sale banner or the locked theme overlay.
 * Fails when one of these returns, for example after a bpl-tools update or when an `npm start` build
 * is committed. Plain links that the user clicks are allowed.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../..');
const errors = [];

const walk = dir => fs.existsSync(dir)
	? fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])
	: [];

// The one-time cleanup names the options Freemius Lite left behind.
const CLEANUP = /^includes\/class-bptb-cleanup\.php$/;

const rules = [
	{ files: /\.(js|css)$/, re: /api\.bplugins\.com/, why: 'api.bplugins.com (bundle the data instead)' },
	{ files: /\.(js|css)$/, re: /ps\.w\.org|api\.wordpress\.org|i\.ibb\.co/, why: 'remote image or data host' },
	{ files: /\.(js|css)$/, re: /wp\/v2\/plugins/, why: 'plugin install through the REST API' },
	{ files: /\.css$/, re: /@import\s*(url\()?\s*['"]?https?:/, why: 'remote CSS @import' },
	{ files: /\.js$/, re: /createElement\(\s*["']iframe["']\s*\)|<iframe/, why: 'iframe embed' },
	{ files: /\.js$/, re: /unlock this theme|bplProIdentifier/, why: 'locked theme or Pro lock UI' },
	{ files: /view\.js$/, re: /fonts\.googleapis\.com/, why: 'Google Fonts on the front end' },
	{ files: /\.map$/, re: /^/, why: 'source map from a development build (run npm run build)' },
	{ files: /bpl-icons-.*\.js$/, re: /^/, why: 'unused icon chunk' },
	{ files: /\.php$/, re: /freemius|fs_lite|bptb_fs\s*\(\s*\)|PromoBanner|bfcm|Admin\\Deal/i, why: 'Freemius or sale code', except: CLEANUP },
	{ files: /class-bptb-cleanup\.php$/, re: /\b(require|include)(_once)?\b|fs_lite_dynamic_init|wp_(safe_)?remote_/, why: 'the cleanup may only edit options' }
];

const files = [
	...walk(path.join(root, 'build')),
	...walk(path.join(root, 'includes')),
	...walk(path.join(root, 'vendor')),
	path.join(root, 'index.php'),
	path.join(root, 'uninstall.php')
];

for (const file of files) {
	const rel = path.relative(root, file).split(path.sep).join('/');
	const text = /\.(js|css)$/.test(file) ? fs.readFileSync(file, 'utf8')
		// Comments may mention the old SDK.
		: /\.php$/.test(file) ? fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '') : '';

	rules.filter(r => r.files.test(file) && !r.except?.test(rel) && r.re.test(text))
		.forEach(r => errors.push(`${rel}: ${r.why}`));
}

if (errors.length) {
	errors.forEach(e => console.log(`::error::${e}`));
	process.exit(1);
}
console.log(`No external calls, iframes, source maps, Freemius or lock UI in ${files.length} shipped files.`);
