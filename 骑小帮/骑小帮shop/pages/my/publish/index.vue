<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
				<view class="title" :style="{height:titleHeight + 'px'}">
					<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
					<text>我的发布</text>
				</view>
		<view class="publish">
			<!-- <view class="item" v-for="(item,index) in publishTypes" :key="index"  @click="topublish(item.url)">
				<text>{{item.text}}</text>
				<image :src="`${baseimg}/more.png`" mode=""></image>
			</view> -->
			<view class="item" @click="topublish('/pages/my/publish/zupublish',1)">
				<text>租车信息</text>
				<image :src="`${baseimg}/more.png`" mode=""></image>
			</view>
			
			<view class="item" @click="topublish('/pages/my/publish/zhaopublish')">
				<text>招聘信息</text>
				<image :src="`${baseimg}/more.png`" mode=""></image>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted} from 'vue';
import {baseimg} from "../../../config/config"
import customNavBar  from '../../../navbar/customNavBar';
import { requireLogin } from '../../../utils/auth'

const userInfo = ref({})
const containsSix = ref()
const {titleHeight,whiteHeight} = customNavBar()
const goback = ()=>{
	uni.switchTab({
		url:"/pages/my/index"
	})
}
const topublish = async (url,num) =>{
	const isLogin = await requireLogin()
	if (!isLogin) return
	console.log(num,containsSix.value);
	if(num==1 && !containsSix.value){
		uni.showToast({
			title:"暂未开通此服务",
			icon:'none'
		})
		return;
	}
	uni.redirectTo({
		url:url
	})
}
onMounted(async()=>{
	const isLogin = await requireLogin()
	if (!isLogin) return
	const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
	if(userInfoStr){
		// 将字符串解析为对象
		userInfo.value = JSON.parse(userInfoStr);
		console.log(userInfo.value);
		let tagsArray = String(userInfo.value.tagid || '').split(','); // 将字符串转换为数组
		containsSix.value = tagsArray.includes('6'); // 检查数组中是否包含'6';
		console.log(containsSix.value);

	}else{
		userInfo.value = null
	}
})
</script>

<style scoped>
.container{
	width: 750rpx;
	height: 100vh;
	background-color: #F6F6F6;
	padding: 0 32rpx;
	box-sizing: border-box;
	position: relative;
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
.publish{
	margin-top: 20rpx;
	width: 100%;
	width: 100%;
	padding:0 24rpx;
	/* background-color: #fff; */
	border-radius: 12rpx;
	box-sizing: border-box;
}
.publish .item{
	display: flex;
	align-items: center;
	justify-content: space-between;
	color: #333;
	font-size: 32rpx;
	padding: 32rpx 32rpx;
	/* border-bottom: 1px solid rgba(0,0,0,0.1); */
	background-color: #f0f0f0;
	border-radius: 12rpx;
	margin-bottom: 20rpx;
}
.publish .item:last-child{
	border-bottom-color:transparent;
}
.publish image{
	width: 48rpx;
	height: 48rpx;
}
</style>
