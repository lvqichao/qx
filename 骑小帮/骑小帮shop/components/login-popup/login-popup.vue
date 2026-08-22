<template>
  <up-popup
    :show="showPopup"
    mode="bottom"
    :round="24"
    :closeable="false"
    :safeAreaInsetBottom="true"
    @close="handleClose"
  >
    <view class="login-popup">
      <!-- 头部 -->
      <view class="popup-header">
        <text class="popup-title">登录骑小帮</text>
        <view class="close-btn" @click="handleClose">
          <up-icon name="close" size="20" color="#999"></up-icon>
        </view>
      </view>

      <!-- 手机号一键登录 -->
      <view class="popup-body">
        <view
          class="wechat-login-btn wechat-identity-btn"
          :class="{ disabled: wxLoginLoading }"
          @click="handleWechatLogin"
        >
          <text class="wechat-login-text">微信登录</text>
        </view>

        <view class="login-option-divider">或使用手机号一键登录</view>

        <button
          class="wechat-login-btn"
          open-type="getPhoneNumber"
          :disabled="!agreeChecked || loading"
          @getphonenumber="handleGetPhoneNumber"
        >
          <up-icon name="weixin-fill" size="22" color="#fff" custom-prefix="custom-icon"></up-icon>
          <text class="wechat-login-text">手机号一键登录</text>
        </button>

        <!-- 协议勾选 -->
        <view class="agreement" @click="agreeChecked = !agreeChecked">
          <up-checkbox
            :checked="agreeChecked"
            shape="circle"
            activeColor="#F3AC40"
            iconSize="13px"
            size="15px"
            @change="agreeChecked = $event"
          ></up-checkbox>
          <text class="agreement-text">
            我已阅读并同意
            <text class="link" @click.stop="toServiceXieyi">《用户服务协议》</text>
            <text class="link" @click.stop="toYinsiZhengce">《隐私政策》</text>
          </text>
        </view>

        <!-- 其他方式登录 -->
        <view class="other-login" @click="toLoginPage">
          <text class="other-login-text">其他方式登录</text>
          <up-icon name="arrow-right" size="14" color="#999"></up-icon>
        </view>
      </view>
    </view>
  </up-popup>
</template>

<script setup>
import { ref, watch } from 'vue'
import { wxPhone } from '../../service/sys/user'
import { loginWithWechat } from '../../utils/wechatLogin'
import { baseimg } from '../../config/config'
import { setLoginData, notifyLoginSuccess, notifyLoginCancel } from '../../utils/auth'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:show'])

const showPopup = ref(false)
const agreeChecked = ref(false)
const loading = ref(false)
const wxLoginLoading = ref(false)

watch(
  () => props.show,
  (val) => {
    showPopup.value = val
    if (val) {
      agreeChecked.value = false
      loading.value = false
      wxLoginLoading.value = false
    }
  }
)

const handleClose = () => {
  showPopup.value = false
  emit('update:show', false)
  notifyLoginCancel()
}

const handleWechatLogin = async () => {
  if (!agreeChecked.value) {
    uni.showToast({ title: '请先阅读并同意协议', icon: 'none' })
    return
  }
  if (wxLoginLoading.value) return

  wxLoginLoading.value = true
  uni.showLoading({ title: '登录中...', mask: true })
  try {
    await loginWithWechat()
    uni.hideLoading()
    showPopup.value = false
    emit('update:show', false)
    notifyLoginSuccess()
    uni.showToast({ title: '登录成功', icon: 'success' })
  } catch (error) {
    uni.hideLoading()
    uni.showToast({
      title: error?.msg || error?.message || '微信登录失败，请重试',
      icon: 'none',
    })
  } finally {
    wxLoginLoading.value = false
  }
}

const handleGetPhoneNumber = async (e) => {
  if (!agreeChecked.value) {
    uni.showToast({ title: '请先阅读并同意协议', icon: 'none' })
    return
  }

  if (e.detail.errMsg !== 'getPhoneNumber:ok') {
    // 用户拒绝授权
    return
  }

  loading.value = true
  uni.showLoading({ title: '登录中...', mask: true })

  try {
    const { code } = e.detail
    const res = await wxPhone({ phone_code: code, identity: 2 }, { hideLoad: true })

    if (res.data.code == '200') {
      if (res.data.token) {
        setLoginData(res.data.token, res.data.date)
      } else {
        uni.setStorageSync('userInfo', JSON.stringify(res.data.date))
      }

      uni.hideLoading()
      showPopup.value = false
      emit('update:show', false)
      notifyLoginSuccess()

      uni.showToast({ title: '登录成功', icon: 'success' })
    } else {
      uni.hideLoading()
      uni.showToast({ title: res.data.msg || '登录失败，请重试', icon: 'none' })
    }
  } catch (err) {
    uni.hideLoading()
    uni.showToast({ title: '登录失败，请重试', icon: 'none' })
  } finally {
    loading.value = false
  }
}

const toServiceXieyi = () => {
  uni.navigateTo({ url: '/pages/login/servicexieyi' })
}

const toYinsiZhengce = () => {
  uni.navigateTo({ url: '/pages/login/yinsizhengce' })
}

const toLoginPage = () => {
  showPopup.value = false
  emit('update:show', false)
  notifyLoginCancel()
  uni.navigateTo({ url: '/pages/login/loginpage' })
}
</script>

<style scoped>
.login-popup {
  padding: 32rpx 32rpx 48rpx;
  background: #fff;
}

.popup-header {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 48rpx;
}

.popup-title {
  font-size: 34rpx;
  font-weight: 600;
  color: #333;
}

.close-btn {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  padding: 8rpx;
}

.popup-body {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.wechat-login-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 96rpx;
  background: #07C160;
  border-radius: 200rpx;
  border: none;
  color: #fff;
  font-size: 32rpx;
  gap: 12rpx;
  margin-bottom: 32rpx;
}

.wechat-login-btn[disabled] {
  opacity: 0.6;
}

.wechat-identity-btn {
  border: none;
  box-sizing: border-box;
  line-height: 96rpx;
}

.wechat-identity-btn.disabled {
  opacity: 0.6;
}

.login-option-divider {
  margin: 22rpx 0;
  color: #999;
  font-size: 24rpx;
}

.wechat-login-text {
  color: #fff;
  font-size: 32rpx;
}

.agreement {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 32rpx;
  cursor: pointer;
}

.agreement-text {
  font-size: 24rpx;
  color: #666;
  margin-left: 8rpx;
}

.link {
  color: #F3AC40;
}

.other-login {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16rpx 0;
  cursor: pointer;
}

.other-login-text {
  font-size: 26rpx;
  color: #999;
  margin-right: 4rpx;
}
</style>