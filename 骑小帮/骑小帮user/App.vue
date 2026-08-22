<script>
import { tokenLogin } from "./service/sys/user"

const clearAuthStorage = () => {
  uni.removeStorageSync('token')
  uni.removeStorageSync('userInfo')
  uni.removeStorageSync('ordercount')
}

export default {
  onLaunch: function() {
    console.log('App Launch')
    this.checkLoginStatus()
  },
  onShow: function() {
    console.log('App Show')
  },
  onHide: function() {
    console.log('App Hide')
  },
  methods: {
    async checkLoginStatus() {
      const token = uni.getStorageSync('token')
      if (!token) {
        clearAuthStorage()
        return
      }
      try {
        await this.easylogin()
      } catch (error) {
        clearAuthStorage()
        console.log('登录状态已失效，已切换为游客模式', error)
      }
    },
    async easylogin() {
      const loginRes = await new Promise((resolve, reject) => {
        uni.login({
          provider: 'weixin',
          success: resolve,
          fail: reject
        })
      })
      const token = uni.getStorageSync('token')
      const res = await tokenLogin({
        token,
        wx_code: loginRes.code,
        identity: 1
      }, {
        hideLoad: true,
        hideErrorToast: true,
        hideAutoRedirect: true
      })
      if (String(res.data.code) !== "200" || !res.data.date) {
        throw new Error(res.data.msg || '登录状态已失效')
      }
      uni.setStorageSync('userInfo', JSON.stringify(res.data.date))
    }
  }
}
</script>

<style lang="scss">
	/*每个页面公共css */
	/* 注意要写在第一行，同时给style标签加入lang="scss"属性 */
	@import "@/uni_modules/uview-plus/index.scss";
</style>
