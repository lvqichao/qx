<template>
	<view class="content">
		<view class="back-entry" @click="goBack">
			<up-icon name="arrow-left" color="#333333" size="18"></up-icon>
			<text>返回</text>
		</view>
		<view class="top">
			<image class="bg-1" :src="`${baseimg}/welcom.png`"></image>
		</view>
		<view class="text-area">
			<view class="area-1">
				<image class="logo" :src="`${baseimg}/logo.png`"></image>
				<text class="logoName">骑小帮</text>
			</view>
			<!-- 手机号一键登录 -->
			<button
				class="area-2 btn phone-btn"
				:open-type="aloneChecked && !phoneLoginLoading ? 'getPhoneNumber' : ''"
				:disabled="phoneLoginLoading"
				@click="checkAgreement"
				@getphonenumber="handleGetPhoneNumber"
			>
				<up-icon class="phone-icon" name="phone" color="#FFFFFF" size="20"></up-icon>
				<text>{{ phoneLoginLoading ? '登录中...' : '手机号一键登录' }}</text>
			</button>
			
			<view class="area-4 loginStyle btn"  @click="toLogin">
				验证码或密码登录/注册
			</view>
			<view class="area-3">
				<label>
					<up-checkbox
					        :customStyle="{marginBottom: '8px'}"
					        label=""
					        name="agree"
					        usedAlone
					        v-model:checked="aloneChecked"
							shape="circle"
							activeColor="#F3AC40"
							iconSize="13px"
							size="15px"
							@change="checkboxChange"
				    >
					 </up-checkbox>
					我已阅读并同意
					<text class="read"><text @click="toservicexieyi">《用户服务协议》</text><text @click="toyinsizhengce">《隐私政策》</text></text>
				</label>
			</view>
			<view class="guest-entry" @click="browseAsGuest">暂不登录，先逛逛</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import {baseimg} from "../../config/config"
import {wxPhone} from "../../service/sys/user"
import { notifyLoginSuccess } from '../../utils/auth'
const aloneChecked = ref(false)
const phoneLoginLoading = ref(false)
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
const checkboxChange = (n) => {
  aloneChecked.value = n
  console.log('用户是否同意协议:',aloneChecked.value);
};

const agreementToast = () => {
	uni.showToast({
		title: '请勾选“我已阅读并同意《用户服务协议》《隐私协议》”！',
		icon: 'none',
	});
}

const toLogin = ()=>{
	if(aloneChecked.value == true){
		uni.navigateTo({
			url:"/pages/login/loginpage"
		})
	}else{
		agreementToast()
	}
}
const checkAgreement = ()=>{
  if (!aloneChecked.value) {
	agreementToast()
	return false;
  }
  return true;
}
const handleGetPhoneNumber = async (e)=>{
	if (!checkAgreement() || phoneLoginLoading.value) return;
	if (e.detail.errMsg !== 'getPhoneNumber:ok') {
		uni.showToast({
			title: '已取消手机号授权',
			icon: 'none',
		});
		return;
	}
	const { code } = e.detail;
	if (!code) {
		uni.showToast({
			title: '未获取到手机号授权信息，请重试',
			icon: 'none',
		});
		return;
	}
	phoneLoginLoading.value = true
	try {
		const res = await wxPhone({
			phone_code: code,
			identity: 2
		}, { hideErrorToast: true })
		uni.setStorageSync('userInfo', JSON.stringify(res.data.date));
		if (res.data.token) {
			uni.removeStorageSync('token');
			uni.setStorageSync('token', res.data.token);
		}
		notifyLoginSuccess()
		uni.showToast({
			title: '登录成功',
			icon: 'success',
		});
		setTimeout(() => {
			uni.switchTab({
				url: '/pages/index/index' ,
			});
		},1000);
	} catch (error) {
		uni.showToast({
			title: error?.msg || error?.message || '登录失败，请重试',
			icon: 'none',
		});
	} finally {
		phoneLoginLoading.value = false
	}
}
const toservicexieyi = ()=>{
	uni.navigateTo({
		url:"/pages/login/servicexieyi"
	})
}
const toyinsizhengce = ()=>{
	uni.navigateTo({
		url:"/pages/login/yinsizhengce"
	})
}
</script>

<style scoped>
.content{
	position: relative;
}
.back-entry{
	position: absolute;
	top: calc(env(safe-area-inset-top) + 24rpx);
	left: 24rpx;
	z-index: 2;
	display: flex;
	align-items: center;
	gap: 4rpx;
	height: 64rpx;
	padding: 0 24rpx;
	font-size: 28rpx;
	color: #333333;
	background: rgba(255, 255, 255, 0.92);
	border-radius: 32rpx;
}
.bg-1{
	width: 750rpx;
	height: 631.3rpx;
}
.text-area{
	position: absolute;
	top: 491.3rpx;
	left: 0;
	background-color: #fff;
	width: 750rpx;
	border-radius: 48rpx 48rpx 0rpx 0rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding-bottom: 60rpx;
}
.logo{
	width: 112rpx;
	height: 112rpx;
	margin: 60rpx 0 12rpx 0;
}
.logoName{
	font-weight: 500;
	font-size: 40rpx;
	color: #333333;
	line-height: 47rpx;
	text-align: center;
}
.area-1{
	display: flex;
	flex-direction: column;
	align-items: center;
}
.area-2{
	margin-top: 56rpx;
}
.area-2.btn{
	color: #fff;
}
.phone-btn{
	padding: 0;
	border: none;
	display: flex;
	align-items: center;
	justify-content: center;
	background: #F3AC40;
	box-sizing: border-box;
}
.phone-icon{
	margin-right: 12rpx;
}
.phone-btn::after{
	border: none;
}
.phone-btn[disabled]{
	opacity: 0.7;
	background: #F3AC40;
	color: #fff;
}
.btn{
	line-height: 92rpx;
	text-align: center;
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx;
	cursor: pointer;
	font-size: 32rpx;
}
.area-3{
	width: 686rpx;
	margin: 28rpx 0 20rpx;
}
.area-4{
	margin-top: 12rpx;
}
.loginStyle{
	font-size: 32rpx;
	color: #FFFFFF;
}
.loginStyle.btn{
	background-color: #fff;
	color: #F3AC40;
	border: 1px solid #F3AC40;
}
label {
	display: flex;
	align-items: center;
	font-size: 24rpx;
	color: #666666;
}
radio{
	transform:scale(0.7);
	cursor: pointer;
}
.read{
	color: #F3AC40;
	cursor: pointer;
}
.guest-entry{
	margin-top: 36rpx;
	padding: 20rpx 32rpx;
	font-size: 30rpx;
	color: #666666;
	text-decoration: underline;
	text-underline-offset: 8rpx;
}
</style>