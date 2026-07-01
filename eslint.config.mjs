import pluginJs from '@eslint/js'
import perfectionist from 'eslint-plugin-perfectionist'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
import tseslint from 'typescript-eslint'

/** @type {import('eslint').Linter.Config[]} */
export default [
	// Ignores globales
	{
		ignores: [
			'node_modules/**',
			'dist/**',
			'.swc/**',
			'coverage/**',
			'*.config.js',
			'*.config.mjs',
		],
	},

	// Reglas de negocio y perfectionist para src/
	{
		files: ['src/**/*.{js,jsx,ts,tsx}'],
		plugins: { perfectionist, 'react-hooks': reactHooks },
		languageOptions: {
			globals: { ...globals.browser, ...globals.node },
		},
		rules: {
			/* Perfectionist */
			'perfectionist/sort-imports': ['error'],
			'perfectionist/sort-interfaces': ['error'],
			'perfectionist/sort-jsx-props': ['error'],
			'perfectionist/sort-named-exports': ['error'],
			'perfectionist/sort-named-imports': ['error'],
			'perfectionist/sort-switch-case': ['error'],
			'perfectionist/sort-enums': ['error'],

			/* React Hooks */
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'warn',

			/* Reglas de calidad */
			'no-console': 'warn',
			'no-empty-function': 'error',
			'no-lonely-if': 'error',
			'no-self-compare': 'error',
			'no-lone-blocks': 'error',
			'no-multi-assign': 'error',
			'no-use-before-define': 'error',
			'no-duplicate-imports': 'error',
			'camelcase': 'error',
			'consistent-return': 'warn',
			'eqeqeq': 'warn',
			'func-name-matching': 'error',
			'accessor-pairs': 'error',
			'prefer-template': 'warn',
			'prefer-spread': 'warn',
			'prefer-const': 'error',
			'array-callback-return': 'error',
			'no-await-in-loop': 'error',
			'no-template-curly-in-string': 'error',
			'no-useless-assignment': 'error',
			'arrow-body-style': 'error',
			'default-case': 'error',
			'default-case-last': 'error',
			'dot-notation': 'warn',
			'no-alert': 'error',
			'no-eq-null': 'error',
			'no-throw-literal': 'error',
			'no-var': 'error',
			'prefer-numeric-literals': 'error',
			'require-await': 'error',

			// Override de typescript-eslint: respeta prefij _ para args no usados
			'@typescript-eslint/no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
			],
		},
	},

	// Reglas para archivos de configuración (config/, types/)
	{
		files: ['config/**/*.ts', 'types/**/*.ts'],
		languageOptions: {
			globals: { ...globals.node },
		},
		rules: {
			'no-console': 'off',
			// En config/ típicamente ignoramos args de plugins (defineConfig fn arg)
			'@typescript-eslint/no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
			],
		},
	},

	// Configs base
	pluginJs.configs.recommended,
	...tseslint.configs.recommended,
]
