<template>
	<view class="setContainer">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>设置</text>
		</view>
		<view class="content">
			<view @click="todetail(item.url,item.text)" class="list-item" v-for="(item,index) in setList" :key="index">
				<text>{{item.text}}</text>
				<uni-icons type="right" size="15" color="#bebebe"></uni-icons>
			</view>
			<up-modal
				:show="showoutlogin" 
				:content='contentoutlogin' 
				:closeOnClickOverlay="true" 
				showCancelButton 
				buttonReverse
				contentTextAlign="center"
				confirmColor="#F3AC40"
				@confirm="confirm1"
				@cancel="cancel1"
				@close="close1"
				width="500rpx"
			></up-modal>
			<up-modal 
				:show="show" 
				:content='content' 
				:closeOnClickOverlay="true" 
				showCancelButton 
				buttonReverse
				contentTextAlign="center"
				confirmColor="#F3AC40"
				@confirm="confirm2"
				@cancel="cancel2"
				@close="close2"
				width="500rpx"
			></up-modal>
		</view>
	</view>
</template>

<script setup>
import { ref,onMounted  } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import {userDelete} from "../../../service/sys/user"
import customNavBar  from '../../../navbar/customNavBar';
import { requireLogin } from '../../../utils/auth'

const userInfo = ref(null)
const show = ref(false);
const showoutlogin = ref(false)
const {titleHeight,whiteHeight} = customNavBar()
const modalContent = {
   logout: "确定要退出登录吗？",
   delete: "确定要注销账号吗？此操作不可恢复。",
 };
const content = ref(modalContent.delete);
const contentoutlogin = ref(modalContent.logout)
const setList = ref([
	// {url:`/pages/my/myinfo`,text:"个人资料"},
	{url:`/pages/my/myset/changepassword`,text:"修改密码"},
	{url:`/pages/my/myset/changePhone`,text:"更换手机号"},
	{url:`/pages/login/index`,text:"退出登录"},
	{url:`/pages/login/index`,text:"注销账号"},
])
// 注销账号
const outregister = async()=>{
	const res = await userDelete({
		uid:userInfo.value.id,
		identity:2,
	})
	if(res.data.code=="200"){
		uni.showToast({
			title:"账号已注销",
			icon:"none"
		})
		// 清除用户信息
		uni.removeStorageSync('userInfo');
		wx.removeStorageSync('token')
		wx.removeStorageSync('ordercount')
		uni.clearStorageSync();
		userInfo.value = null;
		 // 跳转到登录页面
		  setTimeout(() => {
			uni.reLaunch({
			  url: "/pages/login/index"
			});
			 show.value = false;
		  }, 1000); // 延迟 1 秒跳转
	} else {
		uni.showToast({
			title: "注销失败，请稍后重试",
			icon: "none"
		});
    }
}
const actionMap = {
  "退出登录": () => (showoutlogin.value = true),
  "注销账号": () => (show.value = true),
};
const todetail = (url, text) => {
  if (actionMap[text]) {
    actionMap[text]();
  } else {
    uni.navigateTo({
      url: `${url}?from=set`
    });
  }
};
const closeModal = (type) => {
  if (type === 'logout') {
    showoutlogin.value = false;
  } else if (type === 'delete') {
    show.value = false;
  }
};
const confirm1 = ()=>{
	uni.removeStorageSync('token'); // 清除 token
	wx.removeStorageSync('ordercount')
	uni.reLaunch({
	  url:"/pages/login/index"
	});
}
const cancel1 = () => closeModal('logout');
const close1 = () => closeModal('logout');


const confirm2 = ()=>{
	outregister()
}
const cancel2 = () => closeModal('delete');
const close2 = () => closeModal('delete');
const goback = ()=>{
	uni.switchTab({
		url:"/pages/my/index"
	})
}
onMounted(async()=>{
	if (!(await requireLogin())) return
	try{
		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
		if(userInfoStr){
			// 将字符串解析为对象
			userInfo.value = JSON.parse(userInfoStr);
		}else{
			userInfo.value = null
		}
		// console.log("用户信息",userInfo.value);
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
</script>

<style scoped>
.setContainer{
	width: 100%;
	background-color: #fff;
	box-sizing: border-box;
}
	 .title{
	 	width: 100vw;
	 	display: flex;
	 	align-items: center;
	 	text-align: center;
	 	justify-content: center;
	 	position: relative;
	 	font-weight: bold;
	 	font-size: 36rpx;
	 	color: #333333;
	 }
	 .title .goback{
	 	position: absolute;
	 	top: 50%;
	 	left: 2vw;
	 	transform: translate(0,-50%);
	 }
	 .content{
	 	padding: 0 31rpx;
	 }
.list-item{
	height: 91rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
	font-size: 30rpx;
	color: #000000;
	line-height: 90rpx;
	border-bottom: 1px solid #ddd;
	 /* padding-right: 31rpx; */
} 	       
</style>
