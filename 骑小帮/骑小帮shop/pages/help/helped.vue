<template>
	<view class="container">
		<cc-myTabbar :tabBarShow="2"></cc-myTabbar>
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
				<view class="title" :style="{height:titleHeight + 'px'}">
					<!-- <up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon> -->
					接单
				</view>
		<view class="publish">
			<!-- <view class="item" v-for="(item,index) in publishTypes" :key="index"  @click="topublish(item.url)">
				<text>{{item.text}}</text>
				<image :src="`${baseimg}/more.png`" mode=""></image>
			</view> -->
			<view class="item qiang" @click="topublish('/pages/help/index')">
				<up-icon name="hourglass-half-fill" color="#fff" size="28"></up-icon>
				<text>抢单大厅</text>
				<!-- <image :src="`${baseimg}/more.png`" mode=""></image> -->
			</view>
			<view class="separator">
				
			</view>
			<view class="item jie" @click="topublish('/pages/my/jieorder/jieorder')">
				<up-icon name="order" color="#fff" size="28"></up-icon>
				<text>接单大厅</text>
				<!-- <image :src="`${baseimg}/more.png`" mode=""></image> -->
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted} from 'vue';
import {onReady} from '@dcloudio/uni-app'
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import {baseimg} from "../../config/config"
import customNavBar  from '../../navbar/customNavBar';
import { requireLogin } from '../../utils/auth'            
onReady(()=>{
	uni.hideTabBar()
})
onShareAppMessage(() => {
  return {
    title: '骑小帮商家端',
    path: '/pages/help/helped'
  }
})

onShareTimeline(() => {
  return {
    title: '骑小帮商家端'
  }
})
const {titleHeight,whiteHeight} = customNavBar()
// const goback = ()=>{
// 	uni.switchTab({
// 		url:"/pages/my/index"
// 	})
// }
const topublish = async (url) => {
	const isLogin = await requireLogin()
	if (!isLogin) return
	uni.navigateTo({
		url:url
	})
}
onMounted(()=>{
	
})
</script>

<style scoped>
.container{
	width: 750rpx;
	height: 100vh;
	background-color: #F6F6F6;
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
	margin-top: 120rpx;
	width: 100%;
	width: 100%;
	padding:0 24rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	box-sizing: border-box;
	/* margin: auto; */
}
.publish .item{
	width: 300rpx;
	height: 300rpx;
	border-radius: 50%;
	margin-bottom: 50rpx;
	text-align: center;
	/* line-height: 300rpx; */
	color: #fff;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
}
.publish .item:active {
  transform: scale(0.95);
  box-shadow: 0 5rpx 10rpx rgba(0, 0, 0, 0.2);
}
.publish .qiang{
	background-color: #F3AC40;
	margin-bottom: 70rpx;
}
.publish .jie{
	background-color: #10b981;
	margin-top: 70rpx;
}
.separator {
	    width: 100%;
	    height: 1px;
	    background: linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(0, 0, 0, 0.2) 50%, rgba(255, 255, 255, 0) 100%);
	  }
/* .publish .item{
	display: flex;
	align-items: center;
	justify-content: space-between;
	color: #333;
	font-size: 32rpx;
	padding: 32rpx 32rpx;
	background-color: #f0f0f0;
	border-radius: 12rpx;
	margin-bottom: 20rpx;
} */
/* .publish .item:last-child{
	border-bottom-color:transparent;
} */

.publish image{
	width: 48rpx;
	height: 48rpx;
}
</style>
