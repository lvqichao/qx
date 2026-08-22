import { wxLogin } from '../service/sys/user'
import { setLoginData } from './auth'

const getWechatCode = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    uni.login({
      provider: 'weixin',
      success: (result) => {
        if (result.code) {
          resolve(result.code)
          return
        }
        reject(new Error('未获取到微信登录凭证'))
      },
      fail: reject,
    })
  })
}

export async function loginWithWechat() {
  const code = await getWechatCode()
  const response = await wxLogin(
    {
      wx_code: code,
      identity: 2,
    },
    {
      hideLoad: true,
      hideErrorToast: true,
    }
  )
  const data = response.data || {}
  const token = data.token
  const userInfo = data.date || data.data

  if (String(data.code) !== '200' || !token || !userInfo) {
    throw data
  }

  setLoginData(token, userInfo)
  return response
}