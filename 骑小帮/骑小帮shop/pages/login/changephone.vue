<template>
	<view class="container">
		<view class="content">
			<view class="title">修改手机号</view>
			
			<view class="form-section">
				<view class="item">
					<view class="label">旧手机号</view>
					<up-input
					   type="number"
					    v-model="oldPhone"
					    placeholder="请输入旧手机号"
						placeholderStyle="font-size:16px"
					    border="none"
					    clearable
					  ></up-input>
				</view>
				<view class="item">
					<view class="label">新手机号</view>
					<up-input
					   type="number"
					    v-model="newPhone"
					    placeholder="请输入新手机号"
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
			</view>
			
			
			<view class="login-button" @click="changetelPhone">
				完成
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';	
import {changePhone,getDxCode} from "../../service/sys/user"

const oldPhone = ref('')
const newPhone = ref('')
const code = ref('')  //验证码
const isCounting = ref(false); // 是否正在倒计时
const countdown = ref(60); // 倒计时秒数
const psd = ref("")  //密码
const qpsd = ref("")  //密码

//发送验证码
const sendCode = async()=>{
	// 检查手机号是否为空
	if (!newPhone.value || !/^1[3-9]\d{9}$/.test(newPhone.value)) {
	        uni.showToast({
	          title: '请输入有效的手机号',
	          icon: 'none',
	        });
	        return;
	}
	// 如果正在倒计时，则不允许重复点击
	if (isCounting.value) return;
	const res = await getDxCode({
		phone:newPhone.value,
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

// 修改手机号
const changetelPhone = async()=>{
	// 校验输入是否为空
	if (!oldPhone.value || !newPhone.value || !code.value) {
	  uni.showToast({
		title: '请填写完整信息',
		icon: 'none',
	  });
	  return;
	}
	const res = await changePhone({
		account_phone:oldPhone.value,
		new_phone:newPhone.value,
		code:code.value,
		identity:2  //1普通用户  2商户
	})
	if(res.data.code == "200"){
		  uni.showToast({
			title: '修改手机号成功',
			icon: 'success',
		  });
		  setTimeout(() => {
			uni.navigateTo({ 
				url: '/pages/login/loginpage' ,
			}); // 跳转到首页
		  },2000);
	}else{
		 // 登录失败，提示错误信息
		  uni.showToast({
			title:  res.data.msg || '修改手机号失败，请重试',
			icon: 'none',
		  });
	}
}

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
.login-mode-switch {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
}
.mode-item.active {
  border-bottom: 2px solid #F3AC40;
  color: #F3AC40;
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
/* .send.disabled {
  background-color: #ccc;
  cursor: not-allowed;
} */
.content .item .label{
	width: 150rpx;
}
.other{
	display: flex;
	align-items: center;
	justify-content: space-between;
	font-size: 24rpx;
}
.other .huang{
	color: #f3ac40;
}
.login-button{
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
