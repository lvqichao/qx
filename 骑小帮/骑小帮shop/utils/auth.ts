/**
 * 全局登录状态管理
 *
 * 事件驱动，不强制登录。需要使用登录态时调用 requireLogin() 即可。
 */

type LoginCallback = () => void

const NEED_LOGIN_EVENT = 'auth:needLogin'
const LOGIN_SUCCESS_EVENT = 'auth:loginSuccess'
const LOGIN_CANCEL_EVENT = 'auth:loginCancel'

/** 检查是否已登录（本地有 token 即视为已登录） */
export function isLoggedIn(): boolean {
  const token = uni.getStorageSync('token')
  const userInfo = uni.getStorageSync('userInfo')
  return !!(token && userInfo)
}

/** 获取 token */
export function getToken(): string {
  return uni.getStorageSync('token') || ''
}

/** 获取用户信息 */
export function getUserInfo(): Record<string, any> | null {
  const raw = uni.getStorageSync('userInfo')
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

/** 保存登录数据 */
export function setLoginData(token: string, userInfo: Record<string, any>) {
  uni.setStorageSync('token', token)
  uni.setStorageSync('userInfo', JSON.stringify(userInfo))
}

/** 清除登录数据 */
export function clearLoginData() {
  uni.removeStorageSync('token')
  uni.removeStorageSync('userInfo')
}

/** 触发需要登录的事件（弹出登录弹窗） */
export function triggerLogin() {
  uni.$emit(NEED_LOGIN_EVENT)
}

/** 登录成功后通知 */
export function notifyLoginSuccess() {
  uni.$emit(LOGIN_SUCCESS_EVENT)
}

/** 取消登录后通知 */
export function notifyLoginCancel() {
  uni.$emit(LOGIN_CANCEL_EVENT)
}

/** 监听需要登录事件 */
export function onNeedLogin(callback: LoginCallback) {
  uni.$on(NEED_LOGIN_EVENT, callback)
}

/** 监听登录成功 */
export function onLoginSuccess(callback: LoginCallback) {
  uni.$on(LOGIN_SUCCESS_EVENT, callback)
}

/** 监听登录取消 */
export function onLoginCancel(callback: LoginCallback) {
  uni.$on(LOGIN_CANCEL_EVENT, callback)
}

/** 移除监听 */
export function offNeedLogin(callback: LoginCallback) {
  uni.$off(NEED_LOGIN_EVENT, callback)
}

export function offLoginSuccess(callback: LoginCallback) {
  uni.$off(LOGIN_SUCCESS_EVENT, callback)
}

export function offLoginCancel(callback: LoginCallback) {
  uni.$off(LOGIN_CANCEL_EVENT, callback)
}

/**
 * 需要登录时调用此函数。
 * 已登录：直接返回 true
 * 未登录：跳转登录页，等待用户登录完成后返回 true，取消则返回 false
 */
export function requireLogin(): Promise<boolean> {
  if (isLoggedIn()) return Promise.resolve(true)

  return new Promise((resolve) => {
    uni.showModal({
      title: '提示',
      content: '该功能需要登录后才能使用',
      confirmText: '去登录',
      cancelText: '暂不登录',
      success: (modalRes) => {
        if (!modalRes.confirm) {
          resolve(false)
          return
        }

        const onSuccess = () => {
          offLoginSuccess(onSuccess)
          offLoginCancel(onCancel)
          resolve(true)
        }
        const onCancel = () => {
          offLoginSuccess(onSuccess)
          offLoginCancel(onCancel)
          resolve(false)
        }

        onLoginSuccess(onSuccess)
        onLoginCancel(onCancel)

        uni.navigateTo({ url: '/pages/login/loginpage' })
      },
    })
  })
}