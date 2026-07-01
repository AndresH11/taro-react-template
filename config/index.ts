import { defineConfig, type UserConfigExport } from '@tarojs/cli'
import path from 'node:path'
import devConfig from './dev'
import prodConfig from './prod'

// https://docs.taro.zone/en/docs/config-detail
export default defineConfig<'webpack5'>(async (merge, _args) => {
	const baseConfig: UserConfigExport<'webpack5'> = {
		projectName: 'taro-react-template',
		date: '2026-07-01',
		designWidth: 750,
		deviceRatio: {
			640: 2.34 / 2,
			750: 1,
			375: 2,
			828: 1.81 / 2,
		},
		sourceRoot: 'src',
		outputRoot: 'dist',

		// Alias para imports tipo `@/hooks/...` o `@/pages/...`
		// Taro 4 con webpack5 NO lee automáticamente los `paths` de tsconfig.json
		// — hay que declararlos acá. TSC sí los lee (por la sección `paths` del
		// tsconfig.json), por lo que el editor (VS Code) sigue funcionando.
		// Docs: https://docs.taro.zone/docs/config-detail#alias
		alias: {
			'@': path.resolve(__dirname, '..', 'src'),
		},

		// React + Webpack5
		framework: 'react',
		compiler: {
			type: 'webpack5',
			// Deshabilitamos el prebundle de Taro 4 (incompatible con webpack-virtual-modules actuales).
			// Referencia: https://github.com/NervJS/taro/issues/19227
			prebundle: { enable: false },
		},

		plugins: [],

		defineConstants: {},

		copy: {
			patterns: [],
			options: {},
		},

		cache: {
			enable: false, // Webpack 持久化缓存：https://docs.taro.zone/docs/config-detail#cache
		},

		mini: {
			postcss: {
				pxtransform: {
					enable: true,
					config: {},
				},
				cssModules: {
					enable: false,
					config: {
						namingPattern: 'module',
						generateScopedName: '[name]__[local]___[hash:base64:5]',
					},
				},
			},
		},

		h5: {
			publicPath: '/',
			staticDirectory: 'static',
			output: {
				filename: 'js/[name].[hash:8].js',
				chunkFilename: 'js/[name].[chunkhash:8].js',
			},
			miniCssExtractPluginOption: {
				ignoreOrder: true,
				filename: 'css/[name].[hash].css',
				chunkFilename: 'css/[name].[chunkhash].css',
			},
			postcss: {
				autoprefixer: {
					enable: true,
					config: {},
				},
				cssModules: {
					enable: false,
					config: {
						namingPattern: 'module',
						generateScopedName: '[name]__[local]___[hash:base64:5]',
					},
				},
			},
			// Dev server usado por `npm run dev:h5`. Taro 4 con webpack5 integra
			// su propio webpack-dev-server que sirve el dist/ en vivo, con
			// fast-refresh habilitado (gracias a @pmmmwh/react-refresh-webpack-plugin).
			devServer: {
				host: '0.0.0.0',
				port: 10086,
				hot: true,
				open: false,
				https: false,
			},
		},
	}

	if (process.env.NODE_ENV === 'development') {
		return merge({}, baseConfig, devConfig)
	}
	return merge({}, baseConfig, prodConfig)
})
