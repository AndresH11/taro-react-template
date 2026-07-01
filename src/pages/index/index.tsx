import { Button, Text, View } from '@tarojs/components'
import Taro, { useLoad, useRouter } from '@tarojs/taro'

import './index.css'

export default function Index() {
	const router = useRouter()

	useLoad(() => {
		// eslint-disable-next-line no-console
		console.log('Index onLoad. params:', router.params)
	})

	const goToAbout = () => {
		// Taro.navigateTo recibe una url relativa a src/ (sin extensión).
		Taro.navigateTo({
			url: '/pages/about/index?name=Andr%C3%A9s&role=engineer',
		})
	}

	return (
		<View className='container'>
			<View className='card'>
				<Text className='title'>Taro Template</Text>
				<Text className='subtitle'>React + TypeScript + Webpack5</Text>
				<Button className='btn' onClick={goToAbout}>
					Ir a About
				</Button>
			</View>
		</View>
	)
}
