<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>我的发布</text>
		</view>
		<view class="all-rec">
			<view class="rec-item" v-for="(item,index) in ches" :key="index"  @click="editche(index)">
				<image class="che" :src="item.img" mode="aspectFill"></image>
				<view class="item-info">
					<view class="iszu" v-if="item.state">
						可出租
					</view>
					<text class="text">{{item.name}}</text>
					<view class="price">
						￥{{item.price}}/天
					</view>
					<view class="pinpai">
						<view class="left">
							<!-- <image :src="item.tou" mode=""></image> -->
							<!-- <text>{{item.pinpai}}</text> -->
						</view>
						<view class="right">
							
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="add-che" @click="toCreatChe">
			发布租车信息
			<!-- <image class="" :src="`${baseimg}/add.png`" mode=""></image> -->
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted} from 'vue';
import {ownList} from "../../../service/sys/let"
import {baseimg} from "../../../config/config"
import customNavBar  from '../../../navbar/customNavBar'; // 引入工具函数


const ches = ref([])
const userInfo = ref()
const {titleHeight,whiteHeight} = customNavBar()

const getOwnLists = async()=>{
	const res = await ownList({
		shopid:1
	})
	console.log(res);
	if(res.data.code === "200"){
		ches.value=res.data.data
	}
}
const toCreatChe = ()=>{
	uni.navigateTo({
		url:"/pages/my/publish/addchelist"
	})
}
onMounted(()=>{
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
const editche = (index)=>{
	console.log(ches.value[index]);
	const letid = ches.value[index].id
	// console.log(letid);
	uni.navigateTo({
		url:`/pages/my/publish/addchelist?edit=true&letid=${letid}`
	})
}
const goback = ()=>{
	uni.redirectTo({
		url:"/pages/my/publish/index"
	})
}
</script>

<style scoped>
.container{
	width: 750rpx;
	min-height: 100vh; /* 最小高度为视口高度 */
	background-color: #F6F6F6;
	/* padding: 0 32rpx; */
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
.allche{
	padding: 24rpx 32rpx;
}
.add-che{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	text-align: center;
	margin: auto;
	margin-top: 30rpx;
}
 .add-che image{
	width: 48rpx;
	height: 48rpx;
 }
    .all-rec{
    	display: flex;
    	flex-wrap: wrap;
    	align-content: center;
    	justify-content: space-between;
		padding: 0 32rpx;
    }
    .rec-item{
    	width: 332rpx;
    	height: 520rpx;
    	background: #FFFFFF;
    	position: relative;
    	margin: 16rpx 0;
    	border-radius: 24rpx 24rpx 24rpx 24rpx;
    }
    .rec-item .item-info{
    	width: 100%;
    	height: 188rpx;
    	padding: 0rpx 16rpx; 
    	box-sizing: border-box;
    }
    .rec-item .che{
    	width: 332rpx;
    	height: 332rpx;
    	border-radius: 24rpx 24rpx 24rpx 24rpx;
    }
    .rec-item .iszu{
    	/* width: 96rpx; */
    	height: 34rpx;
		padding: 0 12rpx;
		box-sizing: border-box;
    	background: #F3AC40;
    	border-radius: 8rpx 8rpx 8rpx 8rpx;
    	position: absolute;
    	top:16rpx;
    	left: 16rpx;
    	font-size: 24rpx;
    	color: #FFFFFF;
    	line-height: 34rpx;
    	text-align: center;
    }
    .rec-item .text{
    	font-size: 28rpx;
    	color: #333333;
    }
    .rec-item .price{
    	font-weight: bold;
    	font-size: 40rpx;
    	color: #F3AC40;
    	line-height: 60rpx;
    	/* margin: 16rpx 0 24rpx 0; */
    }
    .rec-item .pinpai{
    	height: 64rpx;
    	display: flex;
    	align-items: center;
    	justify-content: space-between;
    	border-top:  1rpx solid rgba(0, 0, 0, 0.1);
    }
    .rec-item .pinpai .left{
    	display: flex;
    	align-items: center;
    }
    .rec-item .pinpai image{
    	width: 32rpx;
    	height: 32rpx;
    	border-radius: 50%;
    	margin-right: 8rpx;
    }
    .rec-item .pinpai text{
    	font-size: 20rpx;
    	color: #333333;
    }
    .rec-item .pinpai .right{
    	font-size: 20rpx;
    	color: #999999;
    }   
</style>
