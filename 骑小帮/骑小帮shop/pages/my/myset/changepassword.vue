<template>
	<view class="container">
		<view class="item">
			<!-- prefixIcon="phone"
				    prefixIconStyle="font-size: 50rpx;color: #F3AC40" -->
			<up-input
					placeholder="请输入手机号"
					placeholderStyle="font-size: 34rpx; color: #999;"
					border="none"
					maxlength=20
					v-model="phone"
				></up-input>
		</view>
		<view class="item getcode">
			<!-- prefixIcon="clock"
					prefixIconStyle="font-size: 50rpx;color: #F3AC40" -->
			<up-input
					placeholder="请输入验证码"
					placeholderStyle="font-size: 34rpx; color: #999;"
					border="none"
					maxlength=20
					v-model="code"
				></up-input>
				<view class="send"  :class="{ disabled: isCounting }" @click="sendCode">
					{{ isCounting ? `${countdown}秒后重发` : '获取验证码' }}
				</view>
		</view>
		<view class="item">
			<!-- 	prefixIcon="lock"
					prefixIconStyle="font-size: 50rpx;color: #F3AC40" -->
			<up-input
					placeholder="请输入新密码"
					placeholderStyle="font-size: 34rpx; color: #999;"
					border="none"
					maxlength=20
					v-model="psd"
				></up-input>
		</view>
		<view class="item">
			<!-- prefixIcon="lock"
					prefixIconStyle="font-size: 50rpx;color: #F3AC40" -->
			<up-input
					placeholder="确认密码"
					placeholderStyle="font-size: 34rpx; color: #999;"
					border="none"
					maxlength=20
					v-model="qpsd"
				></up-input>
		</view>
		
		
		<!-- <view class="list-item" v-for="(item,index) in setList">
			<input type="text" v-model="item.model" :placeholder="item.place"/>
			<text v-if="item.text=='获取验证码'" @click="getCode">{{codeText}}</text>
		</view> -->
		<view class="sure" @click="changePsd">确认修改</view>
		<!-- <cc-registerTemplate></cc-registerTemplate> -->
	</view>
</template>

<script setup>
import { ref,onMounted } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import {forget,getDxCode} from "../../../service/sys/user"

const userInfo = ref()
const phone = ref()
const code = ref()
const isCounting = ref(false); // 是否正在倒计时
const countdown = ref(60); // 倒计时秒数
const psd = ref("")  //密码
const qpsd = ref('')

//发送验证码
const sendCode = async()=>{
	// 检查手机号是否为空
	if (!validatePhone(phone.value)) {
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
// 修改密码
const changePsd = async()=>{
	// 校验输入是否为空
	if (!phone.value || !code.value || !psd.value ||!qpsd.value) {
	  uni.showToast({
		title: '请填写完整信息',
		icon: 'none',
	  });
	  return;
	}
	if(!validatePhone(phone.value)){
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
	const res = await forget({
		account_phone:phone.value,
		code:code.value,
		new_password:psd.value,
		identity:2  //1普通用户  2商户
	})
	if(res.data.code == "200"){
		  uni.showToast({
			title: '修改密码成功',
			icon: 'success',
		  });
		  // 清除用户信息
		  uni.removeStorageSync('userInfo');
		  userInfo.value = null;
		  setTimeout(() => {
			uni.navigateTo({ 
				url: '/pages/login/loginpage' ,
			}); // 跳转到首页
		  },2000);
	}else{
		 // 登录失败，提示错误信息
		  uni.showToast({
			title:  res.data.msg || '修改密码失败，请重试',
			icon: 'none',
		  });
	}
}

 const getCodeState=()=>{
       readonly.value = true;
       codeText.value = '60s后重新获取';
       let s = 60;
       let clear = setInterval(() => {
           s--;
           codeText.value = s + 's后重新获取';
           if (s <= 0) {
            clearInterval(clear);
            codeText.value = '获取验证码';
            readonly.value = false;
          }
        }, 1000);
     }
onMounted(()=>{
	// 从本地缓存中读取 userInfo
	const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
	// 将字符串解析为对象
	userInfo.value = JSON.parse(userInfoStr);	
})
onMounted(()=>{
	try{
		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
		if(userInfoStr){
			// 将字符串解析为对象
			userInfo.value = JSON.parse(userInfoStr);
		}else{
			userInfo.value = null
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
</script>

<style scoped>
.container{
	width: 100%;
	background-color: #f5f5f5;
	padding: 0 31rpx;
	min-height: 100vh;
	box-sizing: border-box;
}	 
.item{
	height: 91rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
	font-size: 28rpx;
	color: #999;
	line-height: 80rpx;
	border-bottom: 1px solid rgba(0,0,0,0.1);
	/* margin-right: 31px; */
}
.item.getcode{
	display: flex;
	justify-content: space-between;
	align-items: center;
}
/* .item input{
	width: 300rpx;
} */
.item .send{
	/* width: 300rpx; */
	/* padding: 10rpx 24rpx; */
	/* height: 44rpx; */
	line-height: 44rpx;
	text-align: center;
	/* border-radius: 200rpx; */
	/* background-color: #F3AC40; */
	color: #F3AC40;
	font-size: 24rpx;
}
.sure{
	width: 500rpx;
	height: 80rpx;
	border-radius: 25px;
	background-color: #F3AC40;
	color: #fff;
	text-align: center;
	line-height: 80rpx;
	font-size: 36rpx;
	margin: auto;
	margin-top: 80rpx;
}
</style>
