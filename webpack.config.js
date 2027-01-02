const path = require('path');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const AssetPhpGuardPlugin = require('./tools/asset-php-guard-plugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	entry:{
		...defaultConfig.entry(),
		'admin/dashboard': './src/admin/dashboard.js',
		'admin-post': './src/admin/post.js'
	},
	resolve: {
		...defaultConfig.resolve,
		// bpl-tools (../bpl-tools) resolves its packages from this plugin's node_modules, with one shared immer.
		modules: [path.resolve(__dirname, 'node_modules'), 'node_modules'],
		alias: {
			...defaultConfig.resolve?.alias,
			immer: path.resolve(__dirname, 'node_modules/immer')
		}
	},
	module: {
		...defaultConfig.module,
		rules: [
			...defaultConfig.module.rules.map(rule => {
				if (String(rule.test) !== String(/\.(sc|sa)ss$/) || !Array.isArray(rule.use)) {
					return rule;
				}
				// Dashboard fonts are bundled, so drop any Google Fonts @import. See tools/strip-google-fonts-loader.js.
				const use = [...rule.use];
				// Helper classes such as .mt20 only inside bPlugins components. See tools/scope-utility-classes-loader.js.
				use.splice(
					use.length - 1,
					0,
					path.resolve(__dirname, 'tools/strip-google-fonts-loader.js'),
					path.resolve(__dirname, 'tools/scope-utility-classes-loader.js'),
					// Unused and global rules of bpl-tools. See tools/clean-shared-css-loader.js.
					path.resolve(__dirname, 'tools/clean-shared-css-loader.js')
				);
				return { ...rule, use };
			}),
			// Neutral class names in the Feature Comparison table. See tools/rename-pro-classes-loader.js.
			{
				test: /\.(js|scss)$/,
				include: path.resolve(__dirname, '../bpl-tools/Admin/FeatureCompare'),
				enforce: 'pre',
				use: [path.resolve(__dirname, 'tools/rename-pro-classes-loader.js')]
			},
			// The padding buttons keep the saved padding. See tools/keep-padding-loader.js.
			{
				test: /\.js$/,
				include: path.resolve(__dirname, '../bpl-tools/Components/Deprecated/SpaceControl'),
				enforce: 'pre',
				use: [path.resolve(__dirname, 'tools/keep-padding-loader.js')]
			},
			// Translatable device names in the editor. See tools/translate-device-labels-loader.js.
			{
				test: /\.js$/,
				include: path.resolve(__dirname, '../bpl-tools/Components/Device'),
				enforce: 'pre',
				use: [path.resolve(__dirname, 'tools/translate-device-labels-loader.js')]
			},
			// The plugin's own class on popovers. See tools/own-popover-class-loader.js.
			{
				test: /\.js$/,
				include: path.resolve(__dirname, '../bpl-tools/Components'),
				enforce: 'pre',
				use: [path.resolve(__dirname, 'tools/own-popover-class-loader.js')]
			},
			// Leaves out unused icons and code of bpl-tools. See tools/drop-unused-code-loader.js.
			{
				include: ['utils/icons.js', 'utils/common.js', 'Admin/utils/icons.js', 'Admin/Pricing/Base.js', 'Admin/Demos/index.js'].map(f => path.resolve(__dirname, '../bpl-tools', f)),
				enforce: 'pre',
				use: [path.resolve(__dirname, 'tools/drop-unused-code-loader.js')]
			},
			// Adds the plugin's text domain to bpl-tools strings. See tools/add-text-domain-loader.js.
			{
				test: /\.js$/,
				include: path.resolve(__dirname, '../bpl-tools'),
				exclude: /node_modules/,
				enforce: 'pre',
				use: [path.resolve(__dirname, 'tools/add-text-domain-loader.js')]
			}
		]
	},

	plugins: [
		...plugins,
		new ESLintPlugin(),
		// ABSPATH guard in every generated *.asset.php.
		new AssetPhpGuardPlugin(),
		// Licence texts of the bundled dashboard fonts and libraries.
		new CopyWebpackPlugin({ patterns: [
			{ from: 'src/admin/fonts/OFL-*.txt', to: 'fonts/[name][ext]' },
			{ from: 'node_modules/immer/LICENSE', to: 'licenses/immer.txt', toType: 'file' },
			{ from: 'node_modules/react-router/LICENSE.md', to: 'licenses/react-router.txt', toType: 'file' }
		] })
	],
	optimization: {}
};
