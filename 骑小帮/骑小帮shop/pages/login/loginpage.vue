<template>
	<view class="container">
		<view class="back-entry" @click="goBack">
			<text class="back-arrow">‹</text>
			<text>返回</text>
		</view>
		<view class="content">
			<!-- 标题 -->
			<view class="title">登录</view>

			<!-- 登录方式切换 -->
			<view class="tab-switch">
				<view 
					:class="['tab-item', currentMode === 'account' ? 'active' : '']" 
					@click="switchMode('account')"
				>账号密码登录</view>
				<view 
					:class="['tab-item', currentMode === 'phone' ? 'active' : '']" 
					@click="switchMode('phone')"
				>手机号登录</view>
			</view>

			<!-- 表单区域 -->
			<view class="form-section">
				<!-- 账号密码登录 -->
				<view v-if="currentMode === 'account'">
					<view class="form-item">
						<view class="label">账号</view>
						<input type="text" placeholder="请输入账号" v-model="account" />
					</view>
					<view class="form-item">
						<view class="label">密码</view>
						<up-input
							type="password"
							v-model="psd"
							placeholder="请输入密码"
							placeholderStyle="font-size:16px"
							border="none"
							clearable
						></up-input>
					</view>
				</view>

				<!-- 手机号登录 -->
				<view v-if="currentMode === 'phone'">
					<view class="form-item">
						<view class="label">手机号</view>
						<up-input
							type="number"
							v-model="phone"
							placeholder="请输入手机号"
							placeholderStyle="font-size:16px"
							border="none"
							clearable
						></up-input>
					</view>
					<view class="form-item">
						<view class="label">验证码</view>
						<input type="text" v-model="code" placeholder="请输入验证码" />
						<view class="send-btn" :class="{ disabled: isCounting }" @click="sendCode">
							{{ isCounting ? `${countdown}秒后重发` : '发送验证码' }}
						</view>
					</view>
				</view>
			</view>

			<!-- 辅助链接 -->
			<view class="helper-links">
				<text v-if="currentMode === 'account'" @click="forgetPassword" class="link">忘记密码？</text>
				<text v-if="currentMode === 'phone'" @click="forgetPhone" class="link">手机号已不再使用？点此解决</text>
				<text @click="toRegist" class="link">去注册</text>
			</view>

			<!-- 登录按钮 -->
			<view class="login-button" @click="handleLogin">登录</view>

			<!-- 游客入口 -->
			<view class="guest-entry" @click="browseAsGuest">暂不登录，先逛逛</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import {login,getDxCode} from "../../service/sys/user"
import { notifyLoginSuccess } from '../../utils/auth'

const currentMode = ref('account') ; // 当前登录模式：'account' 或 'phone'
const account = ref("")  //账号
const psd = ref("")  //密码
const phone = ref('')
const code = ref('')  //验证码
const isCounting = ref(false); // 是否正在倒计时
const countdown = ref(60); // 倒计时秒数
const goHome = () => uni.switchTab({ url: '/pages/index/index' })
const goBack = () => {
	const pages = getCurrentPages()
	if (pages.length > 1) {
		uni.navigateBack()
		return
	}
	goHome()
}
const browseAsGuest = () => {
	const pages = getCurrentPages()
	for (let index = pages.length - 2; index >= 0; index -= 1) {
		if (!pages[index]?.route?.startsWith('pages/login/')) {
			uni.navigateBack({ delta: pages.length - 1 - index })
			return
		}
	}
	goHome()
}

// 切换登录模式
const switchMode = (mode)=>{
      currentMode.value = mode;
};
//发送验证码
const sendCode = async()=>{
	// 检查手机号是否为空
	if (!phone.value || !/^1[3-9]\d{9}$/.test(phone.value)) {
	        uni.showToast({
	          title: '请输入有效的手机号',
	          icon: 'none',
	        });
	        return;
	}
	// 如果正在倒计时，则不允许重复点击
	if (isCounting.value) return;
	const res = await getDxCode({
		phone:phone.value,
		type:"1",  //向本机发送  2向辅助联系人发送验证码
	})
	if(res.data.code == "200"){
		// 后端返回成功，开始倒计时
		uni.showToast({
			title: '验证码已发送，请注意查收',
			icon: 'success',
			});
		startCountdown();
	}else{
		uni.showToast({  //// 后端返回失败，提示错误信息
			title: res.data.msg || '发送验证码失败，请重试',
			icon: 'none',
		});
	}
}
// 开始倒计时
const startCountdown = () => {
  isCounting.value = true;
  const timer = setInterval(() => {
	countdown.value -= 1;
	if (countdown.value <= 0) {
	  clearInterval(timer);
	  countdown.value = 60; // 重置倒计时
	  isCounting.value = false;
	}
  }, 1000);
};		
// 登录
const handleLogin = async()=>{
	// 密码登录
	if(currentMode.value =="account"){
		if (!account.value || !psd.value) {
			uni.showToast({
			  title: '请填写完整信息',
			  icon: 'none',
			});
			return;
		}
		const res = await login({
			account_phone:account.value,
			logintype:"1",  //登录方式:1密码  2验证码
			password:psd.value,
			identity:2 //1普通用户  2商户
		})
		// console.log("存储",res);
		if(res.data.code == "200"){
			 // 登录成功，保存 token 并跳转到首页
			 // console.log(res.data.date);
			  uni.setStorageSync('userInfo', JSON.stringify(res.data.date)); 
			  uni.removeStorageSync('token');
			  uni.setStorageSync('token', res.data.token); // 将 token 存储到本地
			  notifyLoginSuccess()
			  uni.showToast({
				title: '登录成功',
				icon: 'success',
			  });
			  setTimeout(() => {
				uni.switchTab({ 
					url: '/pages/index/index' ,
				}); // 跳转到首页
			  },1000);
		}else{
			 // 登录失败，提示错误信息
			  uni.showToast({
				title:  res.data.msg || '登录失败，请重试',
				icon: 'none',
			  });
		}
	}else if(currentMode.value=="phone"){  //手机号登录
		// 校验输入是否为空
		if (!phone.value || !code.value) {
		  uni.showToast({
			title: '请填写完整信息',
			icon: 'none',
		  });
		  return;
		}
		const res = await login({
			account_phone:phone.value,
			logintype:"2",  //登录方式:1密码  2验证码
			code:code.value,
			identity:2 //1普通用户  2商户
		})
		if(res.data.code == "200"){
			 // 登录成功，保存 token 并跳转到首页
			 console.log(res);
			  uni.setStorageSync('userInfo', JSON.stringify(res.data.date)); 
			  uni.removeStorageSync('token');
			  uni.setStorageSync('token', res.data.token); // 将 token 存储到本地
			  notifyLoginSuccess()
			  uni.showToast({
				title: '登录成功',
				icon: 'success',
			  });
			  setTimeout(() => {
				uni.switchTab({ 
					url: '/pages/index/index' ,
				}); // 跳转到首页
			  },1000);
		}else{
			 // 登录失败，提示错误信息
			  uni.showToast({
				title:  res.data.msg || '登录失败，请重试',
				icon: 'none',
			  });
		}
	}
}

// 忘记密码
const forgetPassword = ()=>{
	uni.navigateTo({
		url:"/pages/login/getnewpsd"
	})
}
const forgetPhone = ()=>{
	uni.navigateTo({
		url:"/pages/login/changephone"
	})
}
// 注册
const toRegist = ()=>{
	uni.navigateTo({
		url:"/pages/login/userregister"
	})
}
</script>

<style scoped>
.container{
	width: 750rpx;
	min-height: 100vh;
	padding: 24rpx 32rpx;
	padding-top: calc(env(safe-area-inset-top) + 120rpx);
	box-sizing: border-box;
	background-color: #f5f5f5;
}
.back-entry{
	position: absolute;
	top: calc(env(safe-area-inset-top) + 24rpx);
	left: 24rpx;
	display: flex;
	align-items: center;
	height: 64rpx;
	padding: 0 24rpx;
	font-size: 28rpx;
	color: #333333;
	background-color: #ffffff;
	border-radius: 32rpx;
}
.back-arrow{
	margin-right: 8rpx;
	font-size: 44rpx;
	line-height: 1;
}
.content{
	width: 100%;
	background-color: #fff;
	border-radius: 24rpx;
	padding: 48rpx 36rpx 40rpx;
	box-sizing: border-box;
}
.title{
	font-weight: bold;
	font-size: 44rpx;
	color: #333;
	text-align: center;
	margin-bottom: 40rpx;
}
/* ---- 切换tab ---- */
.tab-switch{
	display: flex;
	justify-content: center;
	gap: 0;
	margin-bottom: 40rpx;
	background: #F5F5F7;
	border-radius: 12rpx;
	padding: 6rpx;
}
.tab-item{
	flex: 1;
	height: 64rpx;
	line-height: 64rpx;
	text-align: center;
	font-size: 28rpx;
	color: #666;
	border-radius: 10rpx;
	transition: all 0.25s;
}
.tab-item.active{
	background: #fff;
	color: #F3AC40;
	font-weight: bold;
	box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06);
}
/* ---- 表单 ---- */
.form-section{
	margin-bottom: 24rpx;
}
.form-item{
	display: flex;
	align-items: center;
	padding: 20rpx 0;
	border-bottom: 1rpx solid #F0F0F0;
}
.form-item:last-child{
	border-bottom: none;
}
.form-item .label{
	width: 140rpx;
	font-size: 28rpx;
	color: #333;
	flex-shrink: 0;
}
.form-item input{
	flex: 1;
	font-size: 28rpx;
	color: #333;
}
.form-item ::v-deep .u-input{
	flex: 1;
}
.send-btn{
	padding: 10rpx 20rpx;
	line-height: 44rpx;
	text-align: center;
	border-radius: 200rpx;
	background-color: #F3AC40;
	color: #FFFFFF;
	font-size: 24rpx;
	white-space: nowrap;
	flex-shrink: 0;
}
.send-btn.disabled{
	opacity: 0.5;
	pointer-events: none;
}
/* ---- 辅助链接 ---- */
.helper-links{
	display: flex;
	align-items: center;
	justify-content: space-between;
	font-size: 24rpx;
	margin-bottom: 36rpx;
}
.helper-links .link{
	color: #F3AC40;
}
/* ---- 登录按钮 ---- */
.login-button{
	width: 100%;
	height: 92rpx;
	line-height: 92rpx;
	text-align: center;
	background: #F3AC40;
	border-radius: 200rpx;
	font-size: 32rpx;
	font-weight: bold;
	color: #FFFFFF;
}
/* ---- 游客入口 ---- */
.guest-entry{
	margin-top: 32rpx;
	padding: 16rpx 32rpx;
	text-align: center;
	font-size: 30rpx;
	color: #666;
	text-decoration: underline;
	text-underline-offset: 8rpx;
}
</style>