// babel-preset-taro (Taro v4) requiere explícitamente estas opciones.
// Sin framework/compiler/ts falla con: "Cannot read properties of undefined (reading 'charAt')".
// Docs: https://docs.taro.zone/docs/babel-config
module.exports = {
	presets: [
		[
			'taro',
			{
				framework: 'react',
				ts: true,
				compiler: 'webpack5',
				// Forzamos targets viejos para que @babel/preset-env transforme
				// sintaxis moderna (??, ?., async/await, etc.) a ES5 seguro.
				//
				// Por qué: el appx worker de Alipay usa un parser más viejo que no
				// entiende ??, y el .browserslistrc "defaults" apunta a browsers
				// modernos que sí lo soportan → babel lo deja literal.
				//
				// ios 10 es el mínimo oficial que Alipay soporta. android 5 cubre
				// todos los devices activos.
				// Docs: https://docs.taro.zone/docs/babel-config
				targets: {
					ios: '10',
					android: '5',
				},
			},
		],
	],
}
