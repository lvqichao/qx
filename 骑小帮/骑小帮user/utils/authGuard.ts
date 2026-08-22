import {getuserInfo} from '../service/sys/user'

const LOGIN_PAGE = '/pages/login/index'
const CERTIFY_PAGE = '/pages/my/mycertify/mycertify'
const CERTIFIED_STATE = '2'
const PROMPT_COOLDOWN = 1500

let loginPromptTask: Promise<boolean> | null = null
let certifyPromptTask: Promise<boolean> | null = null
let lastLoginPromptClosedAt = 0
let lastCertifyPromptClosedAt = 0

const readStorageUserInfo = () => {
	try {
		const value = uni.getStorageSync('userInfo')
		if (!value) return null
		return typeof value === 'string' ? JSON.parse(value) : value
	} catch (error) {
		return null
	}
}

const showConfirm = (params: UniApp.ShowModalOptions) => {
	return new Promise<boolean>((resolve) => {
		uni.showModal({
			...params,
			success: (res) => resolve(Boolean(res.confirm)),
			fail: () => resolve(false),
		})
	})
}

const getCertifyContent = (state?: string | number) => {
	const value = String(state ?? '')
	if (value === '1') return '实名认证正在审核中，审核通过后可使用该功能。'
	if (value === '3') return '实名认证未通过，请重新提交认证信息后再使用该功能。'
	if (value === '4') return '当前账号已注销，请重新登录后再使用该功能。'
	return '使用该功能前需要先完成实名认证。'
}

export const getStoredUserInfo = () => readStorageUserInfo()

export const isLoggedIn = () => {
	const token = uni.getStorageSync('token')
	const userInfo = readStorageUserInfo()
	return Boolean(token && userInfo?.id)
}

export const isCertified = (userInfo = readStorageUserInfo()) => String(userInfo?.state ?? '') === CERTIFIED_STATE

export const updateStoredUserInfo = (patch: Record<string, any>) => {
	const current = readStorageUserInfo() || {}
	const next = {
		...current,
		...patch,
	}
	uni.setStorageSync('userInfo', JSON.stringify(next))
	return next
}

export const refreshStoredUserInfo = async () => {
	const current = readStorageUserInfo()
	if (!current?.id) return current
	try {
		const res = await getuserInfo({ uid: current.id }, { hideLoad: true, hideErrorToast: true, hideAutoRedirect: true })
		const latest = res?.data?.data
		if (!latest) return current
		return updateStoredUserInfo(latest)
	} catch (error) {
		return current
	}
}

export const ensureLogin = async () => {
	const token = uni.getStorageSync('token')
	const userInfo = readStorageUserInfo()
	if (token && userInfo?.id) return true
	if (loginPromptTask) return loginPromptTask
	if (Date.now() - lastLoginPromptClosedAt < PROMPT_COOLDOWN) return false

	loginPromptTask = (async () => {
		const confirmed = await showConfirm({
			title: '请先登录',
			content: '登录后可使用该功能；暂不登录也可继续浏览当前页面。',
			confirmText: '去登录',
			cancelText: '暂不登录',
		})
		lastLoginPromptClosedAt = Date.now()
		if (confirmed) {
			uni.navigateTo({ url: LOGIN_PAGE })
		}
		return false
	})()

	try {
		return await loginPromptTask
	} finally {
		loginPromptTask = null
	}
}

export const ensureLoginAndCertified = async () => {
	if (!await ensureLogin()) return false
	const userInfo = await refreshStoredUserInfo()
	if (String(userInfo?.state ?? '') === CERTIFIED_STATE) return true
	if (certifyPromptTask) return certifyPromptTask
	if (Date.now() - lastCertifyPromptClosedAt < PROMPT_COOLDOWN) return false

	certifyPromptTask = (async () => {
		const state = String(userInfo?.state ?? '')
		const isWaiting = state === '1'
		const confirmed = await showConfirm({
			title: isWaiting ? '实名认证审核中' : '需要实名认证',
			content: getCertifyContent(userInfo?.state),
			confirmText: isWaiting ? '知道了' : '去认证',
			cancelText: '取消',
			showCancel: !isWaiting,
		})
		lastCertifyPromptClosedAt = Date.now()
		if (confirmed && !isWaiting) {
			uni.navigateTo({ url: CERTIFY_PAGE })
		}
		return false
	})()

	try {
		return await certifyPromptTask
	} finally {
		certifyPromptTask = null
	}
}