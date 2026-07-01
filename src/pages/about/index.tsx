import { Button, Text, View } from '@tarojs/components'
import Taro, { useLoad, useUnload } from '@tarojs/taro'

import { useDecodedRouter } from '@/hooks/useDecodedRouter'

import './index.css'

interface AboutParams {
	name: string
	role: string
}

export default function About() {
	// useDecodedRouter en lugar de useRouter → params llegan decodificados
	// tanto en H5 como en Alipay/WeChat/TT (ver hook para detalles).
	const { params } = useDecodedRouter<AboutParams>()

	useLoad(() => {
		// eslint-disable-next-line no-console
		console.log('About onLoad. params:', params)
	})

	useUnload(() => {
		// eslint-disable-next-line no-console
		console.log('About onUnload (cleanup)')
	})

	const goBack = () => {
		// navigateBack delta: cantidad de páginas a retroceder en el stack.
		// 1 = volver a la página anterior (Index en este caso).
		Taro.navigateBack({ delta: 1 })
	}

	const redirectToIndex = () => {
		// redirectTo reemplaza la página actual en el stack
		// (no permite volver con "atrás" del navegador).
		Taro.redirectTo({ url: '/pages/index/index' })
	}

	return (
		<View className='container'>
			<View className='header'>
				<Text className='title'>About</Text>
				<Text className='subtitle'>
					Esta página demuestra navegación + params
				</Text>
			</View>

			<View className='params'>
				<Text className='params-title'>
					Parámetros recibidos (useDecodedRouter):
				</Text>
				<View className='params-row'>
					<Text className='params-key'>name:</Text>
					<Text className='params-value'>{params.name ?? '—'}</Text>
				</View>
				<View className='params-row'>
					<Text className='params-key'>role:</Text>
					<Text className='params-value'>{params.role ?? '—'}</Text>
				</View>
			</View>

			<View className='actions'>
				<Button className='btn' onClick={goBack}>
					← Volver (navigateBack)
				</Button>
				<Button className='btn-secondary' onClick={redirectToIndex}>
					Redirect a Index (redirectTo)
				</Button>
			</View>
		</View>
	)
}
