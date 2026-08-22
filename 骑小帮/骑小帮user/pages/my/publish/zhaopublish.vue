<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="titles" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>我的发布</text>
		</view>
		<view class="all-rec">
			<view class="empty" v-if="!loading && sortedJobLists.length === 0">
				<text class="empty-text">暂无发布的招聘信息</text>
				<text class="empty-tip">点击下方按钮发布第一条招聘</text>
			</view>
			<view class="company" v-for="(item,index) in sortedJobLists" :key="index"  @click="toZhaopinDetails(item.id)">
				<view class="first">
					<view class="title">{{ item.title }}</view>
					<view class="salary">{{item.pay}}</view>
				</view>
				<view class="zhao-text">
					工作内容：{{item.text}}
				</view>
				<view class="biaoqian">
					<view class="">{{item.xl}}</view>
					<view class="">{{item.years}}</view>
				</view>
				<view class="daogangcity">
					<view class="time">到岗时间：{{item.time}}</view>
					<view class="city">{{item.city}}{{item.place}}</view>
				</view>
				<!-- <view class="name">{{item.company}}</view> -->
				<view class="bottom">
					{{item.addtime}}
				</view>
			</view>
		</view>
		<view class="add-che" @click="toPublish">
			添加招聘信息
			<!-- <image class="" :src="`${baseimg}/add.png`" mode=""></image> -->
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted,computed} from 'vue';
import {jobMyList,jobtypelist} from "../../../service/sys/job"
import {baseimg} from "../../../config/config"
import customNavBar  from '../../../navbar/customNavBar'; // 引入工具函数

const myJobLists = ref([])
const loading = ref(true)
const userInfo = ref()
const jobTypes = ref([])
const chooseType = ref()
const {titleHeight,whiteHeight} = customNavBar()
const getJobMylist = async()=>{
	// console.log(userInfo.value);
	const res = await jobMyList({
		uid:userInfo.value.id,
		identity:userInfo.value.identity // 1普通用户 2商户
	})
	// console.log("jobMyList",res);
	if(res.data.code === "200"){
		myJobLists.value=res.data.data
		console.log(myJobLists.value);
	}
	loading.value = false
}
const changeTime = (timeStr) => {
  if (!timeStr || typeof timeStr !== "string") {
    console.error("Invalid input: timeStr must be a valid string");
    return ""; // 返回空字符串或其他默认值
  }
  // 将日期字符串转换为兼容格式
  return timeStr.replace(/-/g, '/').replace('T', ' ').split('.')[0]; 
};
 // 计算属性：根据 addtime 排序（从新到旧）
const sortedJobLists = computed(() => {
  return myJobLists.value.slice().sort((a, b) => {
	const timeA = a.updatetime ? changeTime(a.updatetime) : changeTime(a.addtime);
	const timeB = b.updatetime ? changeTime(b.updatetime) : changeTime(b.addtime);
	// 将日期字符串转换为时间戳进行比较
	const dateA = new Date(timeA).getTime();
	const dateB = new Date(timeB).getTime();
	return dateB - dateA; // 从新到旧排序
  });
});
const getType = async()=>{
	const res = await jobtypelist({
		uid:userInfo.value.id,
		identity:userInfo.value.identity
	})
	console.log("jobtypes",res);
	jobTypes.value = res.data.data
}
const toPublish = ()=>{
	uni.navigateTo({
		url:"/pages/my/publish/addjoblist"
	})
}
const toZhaopinDetails = (id) => {
  uni.navigateTo({
    url: `/pages/my/publish/zhaopindetails?jobid=${id}&isEdit=true`
  });
};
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
			getJobMylist()
			getType()
		}else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
const goback = ()=>{
	uni.redirectTo({
		url:"/pages/my/publish/index"
	})
}
</script>

<style scoped>
.container{
	width: 750rpx;
	min-height: 100vh; 
	background-color: #F6F6F6;
	box-sizing: border-box;
	position: relative;
	padding-bottom: 50px;
}
.titles{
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
.titles .goback{
	position: absolute;
	top: 50%;
	left: 2vw;
	transform: translate(0,-50%);
}
.all-rec{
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
	margin-top: 0rpx;
	margin-bottom: 40rpx;
}
 .add-che image{
	width: 48rpx;
	height: 48rpx;
 }
.company{
	width: 686rpx;
	background: #FFFFFF;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	padding: 24rpx;
	box-sizing: border-box;
	margin-bottom: 24rpx;
}  
.company .first,.zhao-text,.biaoqian,.daogangcity{
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 15rpx;
}
.company .first .title{
	font-weight: bold;
	font-size: 36rpx;
	color: #333333;
}
.company .first .salary{
	font-weight: bold;
	font-size: 32rpx;
	color: #F3AC40;
}
.zhao-text{
	font-size: 24rpx;
	color: #333;
	margin-top: 10rpx;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}
.company .name{
	font-weight: bold;
	font-size: 28rpx;
	color: #666666;
	margin-bottom:32rpx
}
.zhao-text,.biaoqian,.daogangcity{
	font-size: 30rpx;
	color:#333;
}
.daogangcity .time{
	width: 60%;
}
.daogangcity .city{
	width: 40%;
	text-align: right;
}
.daogangcity view{
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 1;	
}
.company .bottom{
	padding-top: 20rpx;
	border-top: 1rpx solid rgba(0,0,0,0.1);
	display: flex;
	align-items: center;
	justify-content: space-between;
	font-size: 24rpx;
	color: #333333;
}
.company .right{
	font-size: 28rpx;
	color: #666666;
}
.empty {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding-top: 200rpx;
}
.empty-text {
	font-size: 30rpx;
	color: #999;
	margin-bottom: 16rpx;
}
.empty-tip {
	font-size: 24rpx;
	color: #ccc;
}
</style>
