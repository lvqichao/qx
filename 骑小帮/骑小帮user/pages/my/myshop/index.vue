<template>
	<view class="container">
		<view class="top">
			<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
			<view class="top-title" :style="{height:titleHeight + 'px'}">
				<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
				<text>我的商店</text>
			</view>
			<view class="add-che" @click="toAddgoods">
				<image class="" :src="`${baseimg}/add.png`" mode=""></image>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { baseimg } from "../../../config/config";
import {productOwnlist} from "../../../service/sys/product"
import customNavBar  from '../../../navbar/customNavBar';

const userInfo = ref()
const Ownlists = ref()
const {titleHeight,whiteHeight} = customNavBar()
// 获取发布的列表
const getproductOwnlist = async () => {
	const res = await productOwnlist({
		shopid:userInfo.value
	});
	if (res.data.code === "200") {
		Ownlists.value = res.data.data;
		console.log("商品列表", Ownlists.value);
	}
};
const goback = ()=>{
	uni.switchTab({
		url:"/pages/my/index"
	})
}
const toAddgoods = ()=>{
	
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
		if(userInfo.value){
			getproductOwnlist()
		}else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
</script>

<style scoped>
.container{
	width: 750rpx;
	height: 100vh;
	background-color: #F6F6F6;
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
.add-che{
	width: 48rpx;
	height: 48rpx;
/* 	position: absolute;
	right: 80rpx;
	top: -50rpx; */
}
 .add-che image{
	width: 48rpx;
	height: 48rpx;
 }   
</style>
