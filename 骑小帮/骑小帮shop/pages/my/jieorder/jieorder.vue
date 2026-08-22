<template>
  <view class="container">
	  <view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
	  <view class="title" :style="{height:titleHeight + 'px'}">
	  	<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
	  	<text>接单大厅</text>
	  </view>
	  <view class="qiangdan">
	  	<view class="qiang-item" v-for="(item,index) in sortedJobLists" :key="index"  @click="toJieDan(item.id)">
	  		<view class="top">
	  			<view class="default">
					<text>故障类型：</text>
					{{item.text}}
				</view>
				<view class=""><text>服务类型：</text>{{serviceTypes.find(ite => ite.id === item.type)?.name}}</view>
	  		</view>
			<view class="center">
				<view class="service">
					<text>服务项目：</text>
					{{getServiceName(item.serviceid)}}
				</view>
			</view>
			<view class="bottom">
				<view class="place">
					{{item.place}}
				</view>
				<view class="time">
					{{timeDifference(item.addtime)}}
				</view>
			</view>
	  	</view>
	  </view>
	  <up-modal
	  	:show="showCanot" 
	  	content='暂不能接单' 
	  	:closeOnClickOverlay="true" 
	  	contentTextAlign="center"
	  	confirmColor="#F3AC40"
	  	@confirm="confirm"
	  	@close="close"
	  	width="500rpx"
	  ></up-modal>
		
  </view>
</template>
 
<script setup>
import {ref,onMounted,computed,onUnmounted } from 'vue'
import {onShow,onHide} from '@dcloudio/uni-app'
import {baseimg} from "../../../config/config"
import {listTwo} from "../../../service/sys/service"
import {shopService, rescueList} from "../../../service/sys/shop"
import customNavBar  from '../../../navbar/customNavBar';

const userInfo = ref()
const jieLists = ref([])
const {titleHeight,whiteHeight} = customNavBar()
const serviceTypes = ref([{id:1,name:"道路救援"},{id:2,name:"预约上门"}])
const services = ref([])
const rescueItems = ref([])
const getServiceName = (serviceid) => {
	const s = services.value.find(service => service.id === serviceid)
	if (s) return s.name
	const r = rescueItems.value.find(service => service.id === serviceid)
	return r ? r.name : ''
}

const showCanot = ref(false)
const refreshTimer = ref(null)
const REFRESH_INTERVAL = 3000
const getQiangList = async()=>{
	const res = await listTwo({
		shopid:userInfo.value.id
	})
	if(res.data.code == "200"){
		console.log("接单列表",res.data.data);
		jieLists.value = res.data.data
	}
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
	console.log(jieLists.value);
	 const listArray = Object.values(jieLists.value);

  return listArray.slice().sort((a, b) => {
    // 优先使用 updatetime，如果不存在则使用 addtime
    const timeA = changeTime(a.addtime);
    const timeB = changeTime(b.addtime);
    
    // 将日期字符串转换为时间戳进行比较
    const dateA = new Date(timeA).getTime();
    const dateB = new Date(timeB).getTime();
    
    return dateB - dateA; // 从新到旧排序（降序）
  });
});
const shopServices = async()=>{
	const [svc, rescue] = await Promise.all([
		shopService({}),
		rescueList({}).catch(() => null)
	])
	if(svc && svc.data.code == "200"){
		// console.log("服务项目列表",svc);
		services.value = svc.data.data
	}
	const list = []
	;(rescue?.data?.data || []).forEach(c => {
		(c.items || []).forEach(i => list.push({ id: i.id, name: i.name }))
	})
	rescueItems.value = list
}
const confirm = ()=>{
	showCanot.value = false
}
const close = ()=>{
	showCanot.value = false
}
// 用户发布时间计算
function timeDifference(timeStr) { 
  // 将字符串转换为 iOS 兼容的格式
  const iosCompatibleStr = timeStr.replace(/-/g, '/').replace('T', ' ').split('.')[0];
  // 将字符串转换为 Date 对象
  const pastTime = new Date(iosCompatibleStr);
  const currentTime = new Date();  // 获取当前时间
  const timeDifferenceMs = currentTime - pastTime; // 计算时间差（以毫秒为单位）
  // 如果时间差小于 0，说明时间是未来的，直接返回“刚刚”
    if (timeDifferenceMs < 0) {
      return "刚刚";
    }
  const days = Math.floor(timeDifferenceMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeDifferenceMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeDifferenceMs % (1000 * 60 * 60)) / (1000 * 60));
  if (days > 0) {
    return `${days}天前`;
  } else if (hours > 0) {
    return `${hours}小时前`;
  } else if(minutes<1){
	return "刚刚";
  }else{
    return `${minutes}分钟前`;
  }
}
const toJieDan = (orderid)=>{
	// console.log(orderid);
	if(userInfo.value.can_serve==0){
		showCanot.value = true
	}else{
		uni.navigateTo({
			url:`/pages/my/jieorder/orderdetail?orderid=${orderid}&from=jiedan`
		})
	}
}
const goback = ()=>{
	uni.switchTab({
		url:"/pages/help/helped"
	})
}
const initPageData = () => {
	try{
		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
		if(userInfoStr){
			// 将字符串解析为对象
			userInfo.value = JSON.parse(userInfoStr);
		}else{
			userInfo.value = null
		}
		console.log("用户信息",userInfo.value);
		if(userInfo.value){
			getQiangList();
			shopServices(); 
		}else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
}
const startAutoRefresh = () => {
	if (refreshTimer.value || !userInfo.value) return;
	refreshTimer.value = setInterval(getQiangList, REFRESH_INTERVAL);
}
const stopAutoRefresh = () => {
	if (!refreshTimer.value) return;
	clearInterval(refreshTimer.value);
	refreshTimer.value = null;
}
onMounted(initPageData)
onShow(() => {
	initPageData();
	startAutoRefresh();
})
onHide(stopAutoRefresh)
onUnmounted(stopAutoRefresh)


</script>

<style scoped>
.container {
  min-height: 100vh;
  position: relative;
  background-color:  #F2F4F5;
  box-sizing: border-box;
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
.qiangdan{
	padding: 32rpx;
}
.qiang-item{
	background-color: #fff;
	width: 100%;
	border-radius: 20rpx;
	box-sizing: border-box;
	padding: 12rpx 24rpx 0;
	margin-bottom: 24rpx;
	font-size: 28rpx;
}
.top,.bottom,.center{
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 8rpx 0;
}
.bottom{
	border-top: 1px solid rgba(0,0,0,0.1);
	font-size: 24rpx;
	height: 50rpx;
}
.bottom .place{
	width: 200px;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 1;
} 
</style>       

