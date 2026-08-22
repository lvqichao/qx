<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>我的车库</text>
		</view>
		<view class="addChe" @click="toAddChe" :style="{top:(whiteHeight + titleHeight) + 'px'}">
			<image class="" :src="`${baseimg}/add.png`" mode=""></image>
		</view>
		<view class="allche">
			<view class="che-item" v-for="(item,index) in allChe" :key="index"  @click="editche(index)">
				<view class="left">
					<image :src="item.img" mode=""></image>
				</view>
				<view class="right">
					<view class="info">
						<view class="name">类型</view>
						<view class="zhi">{{ types[parseInt(item.type, 10) - 1] }}</view>
					</view>
					<view class="info">
						<view class="name">车名</view>
						<view class="zhi">{{item.name}}</view>
					</view>
					<view class="info">
						<view class="name">车架号</view>
						<view class="zhi">{{item.number}}</view>
					</view>
					<view class="info">
						<view class="name">品牌</view>
						<view class="zhi">{{ brands[parseInt(item.brandid, 10) - 1] }}</view>
					</view>
				</view>
			</view>
		</view>
		<!-- <view class="add-che" @click="toAddChe">
			添加车辆
		</view> -->
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"
import { onLoad } from "@dcloudio/uni-app";
import {baseimg} from "../../../config/config"
import {getCycleList} from "../../../service/sys/user"
import customNavBar  from '../../../navbar/customNavBar';
import { requireLogin } from '../../../utils/auth'

let allChe = ref([])
// 车辆类型
const types = ref(['电动车', '摩托车']);
// 车辆品牌列表
const brands = ref(['雅迪', '五星钻豹',"小刀"]);
const userInfo = ref(null)
const {titleHeight,whiteHeight} = customNavBar()
const toAddChe = ()=>{
	uni.navigateTo({
		url:"/pages/my/mycheku/addche"
	})
}
const goback = ()=>{
	uni.switchTab({
		url:"/pages/my/index"
	})
}
const editche = (index)=>{
	console.log(allChe.value[index]);
	const cycleid = allChe.value[index].id
	console.log(cycleid);
	uni.navigateTo({
		url:`/pages/my/mycheku/addche?edit=true&cycleid=${cycleid}`
	})
}
const CycleList = async()=>{
	const res = await getCycleList({
		uid:userInfo.value.id,
	})
	// console.log("allche",res);
	if(res.data.code == "200"){
		allChe.value = res.data.data
	}else{
		 uni.showToast({
			title: res.data.msg || '加载失败，请重试',
			icon: 'none',
		 });
	}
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
		if(userInfo.value){
			CycleList()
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
.addChe{
	position: absolute;
	right: 50rpx;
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
	padding: 50rpx 32rpx;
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
.addChe image{
	width: 55rpx;
	height: 55rpx;
 }
.che-item{
	width: 686rpx;
	height: 232rpx;
	display: flex;
	align-items: center;
	margin-bottom: 24rpx;
	background-color: #fff;
	padding: 0 24rpx;
	box-sizing: border-box;
	border-radius: 24rpx;
}
.che-item .left{
	width: 136rpx;
	height: 136rpx;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	overflow: hidden;
	margin-right: 16rpx;
}
.che-item .left image{
	width: 136rpx;
	height: 136rpx;
}
.che-item .right{
	width: 500rpx;
	padding-top:28rpx;
	
}
.che-item .right .info{
	display: flex;
	align-items: center;
}
.che-item .right .name{
	width: 150rpx;
	font-size: 28rpx;
	color: #999999;
	margin-bottom: 4rpx;
}
.che-item .right .zhi{
	font-size: 28rpx;
	color: #333333;
}
</style>
