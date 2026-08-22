<template>
	<view class="container">
		<view class="jobs">
			<view class="job-item" v-for="(item,index) in zhiwei" :key="index" @click="toZhaopinDetails(item.id)">
				<view class="top">
					<view class="title">{{getJobTypeName(item.job_type)}}</view>
					<view class="price">{{item.pay}}</view>
				</view>
				<view class="bottom">
					<text>{{item.city}} {{item.place}}</text>
					<text>{{item.years}}</text>
					<text>{{item.xl}}</text>
					<!-- <view class="bott-item" v-for="(request,indexs) in item.request" :key="index" > -->
						<!-- <text class="bott-item" v-for="(request,indexs) in item.request" :key="indexs" >{{request}}</text> -->
					<!-- </view> -->
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import {ref,onMounted} from 'vue'
import {jobMyList,jobtypelist} from "../../service/sys/job"
import {onLoad} from '@dcloudio/uni-app'

const addId = ref()
const identity = ref()
const jobTypes = ref([])
let morejob = ref(null);
let zhiwei = ref([])

const getJobMylist = async()=>{
	// console.log(userInfo.value);
	const res = await jobMyList({
		uid:addId.value,
		identity:identity.value//1普通用户2商户
	})
	console.log("jobMyList",res);
	if(res.data.code === "200"){
		zhiwei.value=res.data.data
	}
}
const getType = async()=>{
	const res = await jobtypelist({
		uid:addId.value,
		identity:1
	})
	const jobTypesUser = res.data.data
	const resShang = await jobtypelist({
		uid:addId.value,
		identity:2
	})
	const jobTypesShang = resShang.data.data
	// 合并两个数组并去重
	jobTypes.value = [...jobTypesUser, ...jobTypesShang].reduce((acc, current) => {
	  // 检查当前对象的 id 是否已存在于结果数组中
	  if (!acc.some(item => item.id === current.id)) {
	    acc.push(current); // 如果不存在，则添加到结果数组中
	  }
	  // console.log(acc);
	  return acc;
	}, []);
	// console.log("jobTypes.value ",jobTypes.value );
}
const getJobTypeName = (jobTypeId) => {
  const jobType = jobTypes.value.find(job => job.id === jobTypeId);
  return jobType ? jobType.name : "";
};
const toZhaopinDetails = (id) => {
  uni.navigateTo({
    url: `/pages/my/publish/zhaopindetails?jobid=${id}`
  });
};
onLoad((options) => {
	console.log(options);
	addId.value = options.addId
	identity.value = options.identity
	getJobMylist()
	getType()
});	
</script>

<style scoped>
.container{
	width: 750rpx;
	height: 100vh;
	background-color: #F6F6F6 ;
	padding: 24rpx 32rpx;
	box-sizing: border-box;
}
.jobs{
	width: 100%;
	background-color: #fff;
	padding:0 32rpx;
	box-sizing: border-box;
} 
.job-item{
	/* height: 164rpx; */
	border-bottom: 1px solid rgba(0,0,0,0.1);
	padding: 24rpx 0;
	box-sizing: border-box;
}
.jobs .job-item:last-child{
	border-bottom: 0px solid rgba(0,0,0,0.1);
}
.job-item .top{
	display: flex;
	align-items: center;
	justify-content: space-between;
	font-weight: bold;
	font-size: 32rpx;
	color: #F3AC40;
	margin-bottom: 30rpx;
}
.job-item .top .title{
	font-weight: bold;
	font-size: 36rpx;
	color: #333333;
}
.job-item .bottom{
	display: flex;
	align-items: center;
	flex-wrap: wrap;
}
.job-item .bottom text{
	display: block;
	padding: 0 12rpx;
	text-align: center;
	height: 34rpx;
	background: rgba(153,153,153,0.1);
	border-radius: 8rpx 8rpx 8rpx 8rpx;
	font-weight: 500;
	font-size: 24rpx;
	color: #999999;
	margin-right: 16rpx;
	margin-bottom: 20rpx;
}

</style>
