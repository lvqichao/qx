<template>
	<view class="container">
		<!-- <view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="titles" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>零工之家</text>
		</view> -->
		<view class="top-bar">
			<up-tabs
				:list="list2"
				lineWidth="0"
				lineColor="#F3AC40"
				@click = changeNav
				:activeStyle="{
					color: '#303133',
					fontWeight: 'bold',
					transform: 'scale(1.05)'
				}"
				:inactiveStyle="{
					color: '#606266',
					transform: 'scale(1)',	
				}"
				itemStyle="text-align:center; padding-left: 15px; padding-right: 15px; height: 50px"
			></up-tabs>
		</view>
		<scroll-view
		   scroll-y 
		   enable-flex
		   :style="{height: `calc(100vh-50px)`}" 
		   :enable-back-to-top="true"
		 >
			<view class="all-rec">
				<view class="company" v-for="(item,index) in filteredJobLists" :key="index"  @click="toZhaopinDetails(item.id)">
					<view class="first">
						<!-- getJobTypeName(item.job_type)  -->
						<view class="title"> {{ item.title}}</view>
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
						<view class="time">工作时间：{{item.time}}</view>
						<view class="city">{{item.city}}{{item.place}}</view>
					</view>
					<!-- <view class="name">{{item.company}}</view> -->
					<view class="bottom">
						{{item?.updatetime ? item.updatetime : item.addtime}}
					</view>
				</view>
			</view>
		 </scroll-view>
	</view>
</template>

<script setup>
import { ref, onMounted,computed,watch} from 'vue';
import {jobList,jobtypelist} from "../../service/sys/job"
import {baseimg} from "../../config/config"
import customNavBar  from '../../navbar/customNavBar'; // 引入工具函数

const jobLists = ref([])
const userInfo = ref()
const jobTypes = ref([])
const jobTypesUser = ref([])  //用户
const jobTypesShang = ref([])  //商户
const chooseType = ref()
const currentIndex = ref(0)
const list2 = ref()
const {titleHeight,whiteHeight} = customNavBar()
const getJobList = async()=>{
	const res = await jobList({})
	if(res.data.code == "200"){
		jobLists.value = res.data.data
		// console.log("jobLists",jobLists.value);
	}
}
// 2. 使用 watch 自动更新 list2
watch(jobTypes, (newVal) => {
  list2.value = [
    { name: '全部' },
    ...newVal.map(job => ({
      name: job.name,
    }))
  ]
}, { immediate: true })
const changeTime = (timeStr) => {
  if (!timeStr || typeof timeStr !== "string") {
    // console.error("Invalid input: timeStr must be a valid string");
    return ""; // 返回空字符串或其他默认值
  }
  // 将日期字符串转换为兼容格式
  return timeStr?.replace(/-/g, '/').replace('T', ' ').split('.')[0] || ''; 
};
 // 计算属性：根据 addtime 排序（从新到旧）
const sortedJobLists = computed(() => {
  return jobLists.value.slice().sort((a, b) => {
	// 获取需要比较的时间字段
	const timeA = a.updatetime ? a.updatetime : a.addtime; // 如果 updatetime 存在，优先使用 updatetime
	const timeB = b.updatetime ? b.updatetime : b.addtime;
	// 将日期字符串转换为时间戳进行比较
	const dateA = new Date(changeTime(timeA)).getTime();
	const dateB = new Date(changeTime(timeB)).getTime();
	return dateB - dateA; // 从新到旧排序
  });
});
// 筛选后的职位列表
const filteredJobLists = computed(() => {
  if (currentIndex.value === 0) return sortedJobLists.value;
  
  const selectedJobTypeId  = jobTypes.value[currentIndex.value-1]?.id;
  return sortedJobLists.value.filter(item => 
     item.job_type === selectedJobTypeId 
  );
});
const changeNav = (e)=>{
	// console.log(e);
	currentIndex.value = e.index
}
const getType = async()=>{
	const res = await jobtypelist({
		uid:userInfo.value.id,
		identity:1
	})
	jobTypesUser.value = res.data.data
	const resShang = await jobtypelist({
		uid:userInfo.value.id,
		identity:2
	})
	jobTypesUser.value = resShang.data.data
	// 合并去重
	const merged = [...jobTypesUser.value, ...jobTypesUser.value]
	  .reduce((acc, current) => {
		if (!acc.some(item => item.id === current.id)) {
		  acc.push(current)
		}
		return acc
	  }, [])
	    
	jobTypes.value = merged // 触发 watch
	// console.log("jobtypes",jobTypes.value);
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
			getJobList()
			getType()
		}else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
const goback = ()=>{
	uni.navigateTo({
		url:"/pages/index/index"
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
.top-bar{
	background-color: #fff;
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
	width: 480rpx;
	text-overflow: ellipsis;
	overflow:hidden;
	white-space:nowrap;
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
</style>
