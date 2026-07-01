import { useRouter } from '@tarojs/taro'

/**
 * Wrapper sobre `useRouter()` de Taro que normaliza los query params entre
 * plataformas.
 *
 * ## El problema
 *
 * Taro en **H5** lee los params del `window.location.search` y los entrega
 * **literales** (URL-encoded), sin decodificar:
 *
 *   navigateTo({ url: '/pages/about?name=Andr%C3%A9s' })
 *   → router.params.name === 'Andr%C3%A9s'   ← tal cual
 *
 * En cambio, en **mini-programas** (Alipay, WeChat, etc.) la capa nativa
 * decodifica los params antes de entregarlos al JS:
 *
 *   navigateTo({ url: '/pages/about?name=Andr%C3%A9s' })
 *   → router.params.name === 'Andrés'        ← decodificado
 *
 * Esto se debe a que `taro-h5` no llama a `decodeURIComponent` en su router
 * custom, mientras que las capas nativas de los mini-programas sí lo hacen.
 *
 * ## La solución
 *
 * Este hook decodifica cada valor del query string para que el comportamiento
 * sea consistente entre H5 y mini-programas. Usalo en lugar de `useRouter`
 * directo en cualquier página que reciba query params.
 *
 * @example
 * ```tsx
 * import { useDecodedRouter } from '@/hooks/useDecodedRouter'
 *
 * function About() {
 *   const { params } = useDecodedRouter<{ name: string }>()
 *   return <Text>{params.name}</Text>   // siempre decodificado
 * }
 * ```
 *
 * ## Edge cases manejados
 *
 * - Si el valor no es un string (puede pasar en mini-programas que pasan
 *   objetos), se devuelve tal cual.
 * - Si `decodeURIComponent` lanza (valor malformado tipo `%ZZ`), se devuelve
 *   el string original sin lanzar.
 * - Si un valor es `undefined`, se mantiene `undefined`.
 */
export function useDecodedRouter<TParams = Record<string, string>>() {
	const router = useRouter()

	const decodedParams: Record<string, string | undefined> = {}

	for (const [key, value] of Object.entries(router.params)) {
		if (typeof value !== 'string') {
			decodedParams[key] = value
			continue
		}
		try {
			decodedParams[key] = decodeURIComponent(value)
		} catch {
			// Si el valor no está bien formado, lo dejamos literal para
			// no romper la página.
			decodedParams[key] = value
		}
	}

	return {
		...router,
		params: decodedParams as Record<string, string> & Partial<TParams>,
	}
}
