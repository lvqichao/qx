<template>
	<view class="container">
		<view class="content">
			<view class="title">注册</view>
			<view class="item">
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
			<view class="item">
				<view class="label">验证码</view>
				<input type="text" v-model="code" placeholder="请输入验证码"/>
				<view class="send"  :class="{ disabled: isCounting }" @click="sendCode">
					{{ isCounting ? `${countdown}秒后重发` : '发送验证码' }}
				</view>
			</view>
			<view class="item">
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
			<view class="item">
				<view class="label">确认密码</view>
				<up-input
				   type="password"
				  v-model="qpsd"
				    placeholder="请再次输如密码"
					placeholderStyle="font-size:16px"
				    border="none"
				    clearable
				  ></up-input>
			</view>
			<view class="item">
				<view class="label">辅助联系人</view>
				<up-input
				   type="number"
				    v-model="phonetwo"
				    placeholder="请输入手机号"
					placeholderStyle="font-size:16px"
				    border="none"
				    clearable
				  ></up-input>
			</view>
			<view class="other">
				<text @click="toLogin">已有账号？去登录</text>
			</view>
			<view class="register-button" @click="handleRegister">
				注册
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref ,onMounted} from 'vue';	
import {userRegister,getDxCode} from "../../service/sys/user"

let phone = ref('')
let code = ref('')  //验证码
let isCounting = ref(false); // 是否正在倒计时
let countdown = ref(60); // 倒计时秒数
let psd = ref('')  //密码
let qpsd = ref('')  //确认密码
let phonetwo = ref("")  //辅助联系人
const loginCode = ref()
//发送验证码
const sendCode = async()=>{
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
		type:"1",  //1向本机发送  2向辅助联系人发送验证码
		// identity:"1"  //1普通用户 2商户，只有向辅助联系人发送短信时使用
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
// 手机号校验函数
function validatePhone(phone) {
  // 正则表达式：匹配中国大陆手机号（11位数字，以1开头）
  const phoneRegex = /^1[3-9]\d{9}$/;
  return phoneRegex.test(phone);
}
// 获取微信login的code
const oneClickLogin = ()=>{
	//调用 uni.login 获取 code
	uni.login({ 
		provider: 'weixin',
		success:(loginRes)=>{
			console.log("loginRes",loginRes);
			loginCode.value = loginRes.code
		},fail: (err) => {
			  console.log('登录失败：', err);
			  uni.showToast({
				title: '登录失败，请重试',
				icon: 'none'
			  });
			}
	});
}

// 点击注册
const handleRegister = async()=>{
	 // 校验输入是否为空
	if (!phone.value || !code.value || !psd.value || !qpsd.value || !phonetwo.value) {
	  uni.showToast({
		title: '请填写完整信息',
		icon: 'none',
	  });
	  return;
	}
	if(!validatePhone(phone.value) || !validatePhone(phonetwo.value) ){
		uni.showToast({
				title: '请输入正确的手机号',
				icon: 'none',
		});
		return;
	}
	if(psd.value !== qpsd.value){
		uni.showToast({
			title: '两次输入的密码不一致',
			icon: 'none',
		});
		return;
	}
	const res = await userRegister({
		account_phone:phone.value,
		password:psd.value,
		code:code.value,
		assist_phone:phonetwo.value,
		identity:1,  //1普通用户  2商户
		wx_code:loginCode.value
	})
	if(res.data.code == "200"){
		console.log(res);
		  uni.showToast({
			title: '注册成功',
			icon: 'success',
		  });
		  setTimeout(() => {
			uni.navigateTo({ 
				url: '/pages/login/loginpage' ,
			}); // 跳转到登录页
		  }, 2000);
	}else{
		 // 登录失败，提示错误信息
		  uni.showToast({
			title: res.data.msg || '注册失败，请重试',
			icon: 'none',
		  });
	}
}
// 登录
const toLogin = ()=>{
	uni.navigateTo({
		url:"/pages/login/loginpage"
	})
}
onMounted(()=>{
	oneClickLogin()
})
</script>

<style scoped>
.container{
	width: 750rpx;
	height: 100vh;
	padding: 24rpx 32rpx;
	box-sizing: border-box;
	background-color: #f5f5f5;
	display: flex;
	align-items: center;
}
.content{
	width: 100%;
	height: 600rpx;
	margin: auto;
	background-color: #fff;
	border-radius: 24rpx;
	padding: 32rpx;
	box-sizing: border-box;
}	
.title{
	text-align: center;
}
.content .item{
	display: flex;
	align-items: center;
	/* justify-content: space-between; */
	margin: 24rpx 0;
}
.item input{
	width: 290rpx;
}
.item .send{
	/* width: 300rpx; */
	padding: 10rpx 15rpx;
	/* height: 44rpx; */
	line-height: 44rpx;
	text-align: center;
	border-radius: 200rpx;
	background-color: #F3AC40;
	color: #FFFFFF;
	font-size: 24rpx;
	box-sizing: border-box;
}
.content .item .label{
	width: 190rpx;
}
.other{
	display: flex;
	align-items: center;
	justify-content: space-between;
	color: #f3ac40;
	font-size: 24rpx;
}
.register-button{
	margin: 72rpx 0;
	line-height: 92rpx;
	text-align: center;
	width: 100%;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	cursor: pointer;
	font-size: 32rpx;
	color: #FFFFFF;
}
</style>
