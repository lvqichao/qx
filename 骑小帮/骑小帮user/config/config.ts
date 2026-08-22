export const base = {
	// 请求地址
	req: {
		baseUrl: '/api/',
		mapUrl: 'https://www.xymybb.cn/api/'
	}
};
export const baseimg = 'https://www.xymybb.cn/baseimages'
export const baseimage = 'https://img.xymybb.cn/'
const encodeImageUrl = (url: string) => {
	try {
		return encodeURI(url).replace(/#/g, '%23')
	} catch (error) {
		return url
	}
}
export const normalizeImageUrl = (url?: string) => {
	const value = String(url || '').trim()
	if (!value) return ''
	let normalizedUrl = ''
	if (value.startsWith('https://')) {
		normalizedUrl = value
	} else if (value.startsWith('http://')) {
		normalizedUrl = value.replace(/^http:\/\//, 'https://')
	} else if (value.startsWith('//')) {
		normalizedUrl = `https:${value}`
	} else {
		normalizedUrl = `${baseimage}${value.replace(/^\/+/, '')}`
	}
	return encodeImageUrl(normalizedUrl)
}
export const normalizeImageList = (value?: any) => {
	const list = Array.isArray(value)
		? value
		: typeof value === 'string'
			? (() => {
				try {
					const parsed = JSON.parse(value)
					return Array.isArray(parsed) ? parsed : value.split(',')
				} catch (error) {
					return value.split(',')
				}
			})()
			: []
	return list.map(normalizeImageUrl).filter(Boolean)
}
export const apiKey = 'c25c3a2aba342bc3289194efdc37a8f7'  //高德地图 API Key

// http://cdn.yundianpu.net/admin/
// http://6e08eca.r19.vip.cpolar.cn/admin/

// http://40040a4d.r17.cpolar.top
// http://118.190.106.106:8081/admin/
