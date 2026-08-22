<template>
	<view class="page">
		<view class="card">
			<!-- 标题 -->
			<view class="header">
				<text class="title">账号登录</text>
			</view>

			<!-- 模式切换 -->
			<view class="tabs">
				<view
					class="tab"
					:class="{ active: currentMode === 'account' }"
					@click="switchMode('account')"
				>账号密码</view>
				<view
					class="tab"
					:class="{ active: currentMode === 'phone' }"
					@click="switchMode('phone')"
				>手机号登录</view>
			</view>

			<!-- 账号密码表单 -->
			<view v-if="currentMode === 'account'" class="form">
				<view class="form-item">
					<text class="form-label">账号</text>
					<input class="form-input" type="text" placeholder="请输入账号" v-model="account" />
				</view>
				<view class="form-item">
					<text class="form-label">密码</text>
					<input class="form-input" type="password" placeholder="请输入密码" v-model="psd" />
				</view>
			</view>

			<!-- 手机号表单 -->
			<view v-if="currentMode === 'phone'" class="form">
				<view class="form-item">
					<text class="form-label">手机号</text>
					<input class="form-input" type="number" placeholder="请输入手机号" v-model="phone" />
				</view>
				<view class="form-item">
					<text class="form-label">验证码</text>
					<input class="form-input flex-1" type="text" placeholder="请输入验证码" v-model="code" />
					<view class="code-btn" :class="{ disabled: isCounting }" @click="sendCode">
						{{ isCounting ? `${countdown}s` : '获取验证码' }}
					</view>
				</view>
			</view>

			<!-- 辅助链接 -->
			<view class="links">
				<text v-if="currentMode === 'account'" class="link" @click="forgetPassword">忘记密码？</text>
				<text v-if="currentMode === 'phone'" class="link" @click="forgetPhone">手机号已不再使用？</text>
				<text class="link" @click="toRegist">去注册</text>
			</view>

			<!-- 登录按钮 -->
			<view class="login-btn" @click="handleLogin">登录</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue'
import { onUnload } from '@dcloudio/uni-app'
import { login, getDxCode } from '../../service/sys/user'
import { requestOrderSubscribeMessage } from '../../utils/subscribe'
import { setLoginData, notifyLoginSuccess, notifyLoginCancel } from '../../utils/auth'

const currentMode = ref('account')
const account = ref('')
const psd = ref('')
const phone = ref('')
const code = ref('')
const isCounting = ref(false)
const countdown = ref(60)

const ensureWxLoginCode = () =>
	new Promise((resolve) => {
		uni.login({
			provider: 'weixin',
			success: (res) => resolve(res.code || ''),
			fail: () => resolve(''),
		})
	})

const switchMode = (mode) => {
	currentMode.value = mode
}

const sendCode = async () => {
	if (!phone.value || !/^1[3-9]\d{9}$/.test(phone.value)) {
		uni.showToast({ title: '请输入有效的手机号', icon: 'none' })
		return
	}
	if (isCounting.value) return

	const res = await getDxCode({ phone: phone.value, type: '1' })
	if (res.data.code === '200') {
		uni.showToast({ title: '验证码已发送', icon: 'success' })
		startCountdown()
	} else {
		uni.showToast({ title: res.data.msg || '发送失败', icon: 'none' })
	}
}

const startCountdown = () => {
	isCounting.value = true
	const timer = setInterval(() => {
		countdown.value -= 1
		if (countdown.value <= 0) {
			clearInterval(timer)
			countdown.value = 60
			isCounting.value = false
		}
	}, 1000)
}

const handleLogin = async () => {
	if (currentMode.value === 'account') {
		if (!account.value || !psd.value) {
			uni.showToast({ title: '请填写完整信息', icon: 'none' })
			return
		}
		const wxCode = await ensureWxLoginCode()
		const res = await login({
			account_phone: account.value,
			logintype: '1',
			password: psd.value,
			identity: 2,
			wx_code: wxCode,
		})
		if (res.data.code === '200') {
			setLoginData(res.data.token, res.data.date)
			notifyLoginSuccess()
			await requestOrderSubscribeMessage()
			uni.showToast({ title: '登录成功', icon: 'success' })
			setTimeout(() => uni.switchTab({ url: '/pages/index/index' }), 1000)
		} else {
			uni.showToast({ title: res.data.msg || '登录失败', icon: 'none' })
		}
	} else {
		if (!phone.value || !code.value) {
			uni.showToast({ title: '请填写完整信息', icon: 'none' })
			return
		}
		const wxCode = await ensureWxLoginCode()
		const res = await login({
			account_phone: phone.value,
			logintype: '2',
			code: code.value,
			identity: 2,
			wx_code: wxCode,
		})
		if (res.data.code === '200') {
			setLoginData(res.data.token, res.data.date)
			notifyLoginSuccess()
			await requestOrderSubscribeMessage()
			uni.showToast({ title: '登录成功', icon: 'success' })
			setTimeout(() => uni.switchTab({ url: '/pages/index/index' }), 1000)
		} else {
			uni.showToast({ title: res.data.msg || '登录失败', icon: 'none' })
		}
	}
}

const forgetPassword = () => uni.navigateTo({ url: '/pages/login/getnewpsd' })
const forgetPhone = () => uni.navigateTo({ url: '/pages/login/changephone' })
const toRegist = () => uni.navigateTo({ url: '/pages/login/userregister' })

onUnload(() => {
	notifyLoginCancel()
})
</script>

<style scoped>
.page {
	min-height: 100vh;
	background: #f5f5f5;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 40rpx 32rpx;
	box-sizing: border-box;
}

.card {
	width: 100%;
	background: #fff;
	border-radius: 24rpx;
	padding: 56rpx 40rpx 40rpx;
	box-sizing: border-box;
}

.header {
	text-align: center;
	margin-bottom: 48rpx;
}
.title {
	display: block;
	font-size: 40rpx;
	font-weight: 600;
	color: #333;
}

/* ---- 模式切换 ---- */
.tabs {
	display: flex;
	justify-content: center;
	gap: 60rpx;
	margin-bottom: 36rpx;
}
.tab {
	font-size: 30rpx;
	color: #999;
	padding-bottom: 12rpx;
	border-bottom: 4rpx solid transparent;
}
.tab.active {
	color: #F3AC40;
	border-bottom-color: #F3AC40;
	font-weight: 500;
}

/* ---- 表单 ---- */
.form {
	margin-bottom: 24rpx;
}
.form-item {
	display: flex;
	align-items: center;
	margin-bottom: 28rpx;
	background: #f8f8f8;
	border-radius: 16rpx;
	padding: 0 24rpx;
	height: 92rpx;
}
.form-label {
	width: 130rpx;
	font-size: 28rpx;
	color: #333;
	flex-shrink: 0;
}
.form-input {
	flex: 1;
	font-size: 28rpx;
	color: #333;
	height: 92rpx;
}
.flex-1 {
	flex: 1;
}

/* ---- 验证码按钮 ---- */
.code-btn {
	flex-shrink: 0;
	padding: 10rpx 24rpx;
	border-radius: 200rpx;
	background: #F3AC40;
	color: #fff;
	font-size: 24rpx;
	white-space: nowrap;
}
.code-btn.disabled {
	opacity: 0.5;
}

/* ---- 辅助链接 ---- */
.links {
	display: flex;
	justify-content: space-between;
	margin-bottom: 40rpx;
}

.link {
	font-size: 24rpx;
	color: #F3AC40;
}

/* ---- 登录按钮 ---- */
.login-btn {
	width: 100%;
	height: 92rpx;
	line-height: 92rpx;
	text-align: center;
	border-radius: 200rpx;
	background: #F3AC40;
	color: #fff;
	font-size: 32rpx;
}
</style>