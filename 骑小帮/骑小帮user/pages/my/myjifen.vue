<template>
	<view class="container">
		<view class="bg bg-top">
			<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
			<view class="title" :style="{height:titleHeight + 'px'}">
				<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
				<text>我的积分</text>
			</view>
			<view class="current">
				<view class="text">
					<image :src="`${baseimg}/jifen.png`" mode=""></image>
					<text>当前积分</text>
				</view>
				<view class="jifen-total">
					{{totalPoints}}
				</view>
			</view>
		</view>
		<view class="jifen-details">
			<view class="title">积分明细</view>
			<view class="jifens">
				<view class="jifen-item" v-for="(item,index) in jifendetails" :key="index" >
					<view class="left">
						<view class="where">{{item.where}}</view>
						<text class="time">{{item.time}}</text>
					</view>
					<view :class="item.type=='add' ? 'add-y' : 'reduce-r'" class="right">
						<text v-if="item.type=='add'">+</text>
						<text v-if="item.type=='reduce'">-</text>
						{{item.much}}
					</view>
				</view>
			</view>
			<view class="nomore">
				没有更多了
			</view>
		</view>
	</view>
</template>

<script setup>
import {ref,computed} from "vue"
import {baseimg} from "../../config/config"
import customNavBar  from '../../navbar/customNavBar'; // 引入工具函数

const {titleHeight,whiteHeight} = customNavBar()

let jifendetails = ref([
	{
		where:"租车积分",
		much:40,
		time:"2024-11-21 10:41:16",
		type:"add",
	},
	{
		where:"租车积分",
		much:40,
		time:"2024-11-21 10:41:16",
		type:"add",
	},
	{
		where:"租车积分",
		much:20,
		time:"2024-11-21 10:41:16",
		type:"reduce",
	},
	{
		where:"租车积分",
		much:40,
		time:"2024-11-21 10:41:16",
		type:"add",
	},
	{
		where:"租车积分",
		much:40,
		time:"2024-11-21 10:41:16",
		type:"reduce",
	},
	{
		where:"租车积分",
		much:40,
		time:"2024-11-21 10:41:16",
		type:"add",
	},
])

const goback = ()=>{
	uni.switchTab({
		url:"/pages/my/index"
	})
}

// 计算总积分
const totalPoints = computed(() => {
  return jifendetails.value.reduce((acc, item) => {
    if (item.type === 'add') {
      return acc + item.much;
    } else if (item.type === 'reduce') {
      return acc - Math.abs(item.much);
    }
    return acc;
  }, 0);
})
</script>

<style scop>
.container{
	width: 750rpx;
	height: 100vh;
	position: relative;
}	
.bg{
	width: 750rpx;
	height: 600rpx;
	width: 750rpx;
	position: relative;
	/* background: url(`${baseimg}/myjifen-bg.png`) center/cover no-repeat; width:750rpx; height:600rpx; /* 背景图片路径 */
}
.bg-top .title{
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
.current{
	margin-top: 142rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
}
.current .text{
	display: flex;
	align-items: center;
	font-size: 24rpx;
	color: #333333;
}
.current .text image{
	width: 40rpx;
	height: 40rpx;
	margin-right: 8rpx;
}
.current .jifen-total{
	font-weight: bold;
	font-size: 64rpx;
	color: #333333;
}
.jifen-details{
	width: 750rpx;
	background: #FFFFFF;
	border-radius: 48rpx 48rpx 0rpx 0rpx;
	padding: 24rpx 32rpx;
	position: absolute;
	top: 452rpx;
	z-index: 100;
	box-sizing: border-box;
}
.jifen-details .title{
	display: flex;
	align-items: center;
	margin: 12rpx 0;
}
.jifen-details .title::before{
	content: "";
	display: inline-block; /* 确保伪元素以块级元素形式渲染 */
	width: 0rpx;
	height: 24rpx;
	border-radius: 10rpx;
	border: 8rpx solid #F3AC40;
	margin-right: 16rpx;
}
.jifen-item{
	width: 100%;
	height: 124rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	border-bottom: 1rpx solid rgba(0,0,0,0.1);
}
.jifen-item .left{
	display: flex;
	flex-direction: column;
	justify-content: space-evenly;
	font-weight: 400;
	font-size: 28rpx;
	color: #333333;
}
.jifen-item .left .time{
	font-size: 24rpx;
	color: #999999;
}
.jifen-item .right{
	display: flex;
	align-items: center;
	font-weight: bold;
	font-size: 32rpx;
}
.add-y{
	color: #F3AC40;
}
.reduce-r{
	color: #f00;
}
.nomore{
	font-size: 24rpx;
	color: #999999;
	text-align: center;
	margin-top: 32rpx;
}
</style>
