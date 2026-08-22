<template>
	<view class="news-container">
		<cc-myTabbar :tabBarShow="3"></cc-myTabbar>
		<view class="news-title">
			消息
		</view>
		<view class="news-bg">
			<image :src="`${baseimg}/news-bg.png`" mode=""></image>
		</view>
		<view class="news">
			<view class="news-item" v-for="(item,index) in newsList" :key="index" @click="openNews(item)">
				<view class="left">
					<image :src="item.icon" mode=""></image>
				</view>
				<view class="right">
					<view class="r-top">
						<view>{{item.text}}</view>
						<text>{{item.time}}</text>
					</view>
					<view class="r-bot">
						<text>{{item.news}}</text>
						<view class="news-num" v-show="item.unreadNum>0">
							{{item.unreadNum}}
						</view>
					</view>
				</view>
			</view>
		</view>
		
	</view>
</template>

<script setup>
import {onReady} from '@dcloudio/uni-app'
import {ref} from 'vue'
import {baseimg} from "../../config/config"
import {ensureLogin} from "../../utils/authGuard"
// 隐藏原生tabbar            
onReady(()=>{
	uni.hideTabBar()
})	

const openNews = async () => {
	if (!await ensureLogin()) return
}

let newsList = ref([
	{
		icon:`${baseimg}/news1.png`,
		text:"系统消息",
		news:"多种物品上新，快来看看吧...",
		time:"13:16",
		unreadNum:1
	},
	{
		icon:`${baseimg}/news2.png`,
		text:"王师傅",
		news:"马上到达指定地点，请保持通话",
		time:"13:16",
		unreadNum:0
	},
	{
		icon:`${baseimg}/news3.png`,
		text:"王师傅",
		news:"马上到达指定地点，请保持通话",
		time:"13:16",
		unreadNum:0
	},
	{
		icon:`${baseimg}/news4.png`,
		text:"王师傅",
		news:"马上到达指定地点，请保持通话",
		time:"13:16",
		unreadNum:0
	},
	{
		icon:`${baseimg}/news5.png`,
		text:"王师傅",
		news:"马上到达指定地点，请保持通话",
		time:"13:16",
		unreadNum:0
	},
])
</script>

<style scoped>
.news-container{
	width: 750rpx;
	background-color: #fff;
	position: relative;
	box-sizing: border-box;
}
.news-title{
	position: absolute;
	font-weight: bold;
	font-size: 36rpx;
	color: #333333;
	top: 112rpx;
	left: 340rpx;
	z-index: 10;
}
.news-bg image{
	width: 750rpx;
	height: 600rpx;
	position: absolute;
	top: 0;
	right: 0;
}   
.news{
	width: 690rpx;
	border-radius: 48rpx 48rpx 0rpx 0rpx;
	position: absolute;
	top: 186rpx;
	right: 0;
	left: 0;
	padding: 48rpx 32rpx;
	z-index: 10;
	background-color: #fff;
}  
.news-item{
	height: 92rpx;
	height: 100rpx;
	display: flex;
	align-items: center;
	margin-bottom: 72rpx;
}
.news-item .left{
	width: 92rpx;
	height: 92rpx;
	margin-right: 24rpx;
}
.news-item .left image{
	width: 92rpx;
	height: 92rpx;
}
.news-item .right{
	width: 287px;
	height: 92rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-around;
}
.news-item .right .r-top,.news-item .right .r-bot{
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.news-item .right .r-top view{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333
}
.news-item .right .r-top text{
	font-size: 24rpx;
	color: #999999;
}
.news-item .right .r-bot text{
	font-size: 24rpx;
	color: #999999;
}
.news-item .right .r-bot .news-num{
	width: 32rpx;
	height: 32rpx;
	border-radius: 50%;
	background-color: #fe2c55;
	line-height: 32rpx;
	text-align: center;
	color: #fff;
	font-size: 22rpx;
}
</style>
