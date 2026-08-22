<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>服务订单</text>
		</view>
		<view class="content">
			<view class="top-bar">
				<up-tabs
					:list="list2"
					lineWidth="90"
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
					itemStyle="text-align:center; padding-left: 15px; padding-right: 15px; height: 50px;width:80px"
				></up-tabs>
			</view>
			
			<view class="orderlist">
				<view class="order-item" v-for="(item,index) in sortedJobLists" :key="index"  @click="toJieDan(item.id)">
					<view class="top">
						<view class="service">
							<text>服务项目：</text>
							{{getServiceName(item.serviceid)}}
						</view>
						<view class=""><text>服务类型：</text>{{serviceTypes.find(ite => ite.id === item.type)?.name}}</view>
					</view>
						<view class="center" v-if="item.type == 2">
							<view class="service">
								<text>预约时间：{{item.servetime}}</text>
							</view>
						</view>
						<view class="center">
							<view v-if="item.state == 2 && item.user_confirm==1">
								<text>成交金额：</text>
								{{item.price2}}元
							</view>
							<view v-else>
								<text>接单时间：</text>
								<text class="time">{{item.accepttime? item.accepttime : "去接单"}}</text>
							</view>
							<view class="state">
								<text  v-if="item.state == 0">未接单</text>
								<text  v-if="item.type==1&&item.state == 1">待支付</text>
								<text  v-if="item.state == 2 && item.user_confirm ==0">已支付待完成</text>
								<text  v-if="item.state == 3">已取消</text>
								<text>{{item.user_confirm==1 ? "已完成" : ""}}</text>
							</view>
						</view>
						<view class="bottom">
							<view class="place">
								{{item.place}}
							</view>
							<view class="time">
								<text>发布时间：</text>
								{{timeDifference(item.addtime)}}
							</view>
						</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import {ref,onMounted,computed,onUnmounted} from 'vue'
import {onShow,onHide,onLoad} from '@dcloudio/uni-app'
import {ownOrder} from "../../../service/sys/service"
import {shopService, rescueList} from "../../../service/sys/shop"
import customNavBar  from '../../../navbar/customNavBar'; // 引入工具函数
import { requireLogin } from '../../../utils/auth'

const userInfo = ref()
const orderlists = ref([])
const allorderlists = ref([])
const currentIndex = ref(0)
const entry = ref('my')
const serviceTypes = ref([{id:1,name:"道路救援"},{id:2,name:"预约上门"}])
const services = ref([])
const rescueItems = ref([])
const getServiceName = (serviceid) => {
	const s = services.value.find(service => service.id === serviceid)
	if (s) return s.name
	const r = rescueItems.value.find(service => service.id === serviceid)
	return r ? r.name : ''
}
const two = ref([]) //待确定
const three = ref([]) //待完成
const {titleHeight,whiteHeight} = customNavBar()
const refreshTimer = ref(null)
const REFRESH_INTERVAL = 5000
// 创建响应式数据  
const list2 = ref([  
    { name: '全部' },  
    { name: '待支付',  badge: { value: computed(() => two.value.length) }  },  
    { name: '待完成',  badge: { value: computed(() => three.value.length) } },  
    { name: '已完成'},  
   
]);  
const changeNav = (e)=>{
	// console.log(e);
	currentIndex.value = e.index
	if(currentIndex.value == 0){  //全部
		orderlists.value = allorderlists.value;
	}else if(currentIndex.value == 1){   //未支付
		orderlists.value = allorderlists.value.filter(item => item.state === 1 &&item.type == 1);
	}else if(currentIndex.value == 2){   //已支付  待完成
		orderlists.value = allorderlists.value.filter(item => (item.state === 2 && item.user_confirm ==0) || (item.type == 2 && item.accepttime && item.user_confirm==0));
	}else if(currentIndex.value == 3){  //已完成
		orderlists.value = allorderlists.value.filter(item => item.user_confirm==1);
	}
}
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
const orderLists = async()=>{
	const res = await ownOrder({
		userid:userInfo.value.id,
		identity:2
	})
	if(res.data.code == "200"){
		console.log("维修过的服务订单",res);
		allorderlists.value = res.data.data
		changeNav({ index: currentIndex.value })
		two.value = allorderlists.value.filter(item => item.state === 1 &&item.type == 1);
		three.value = allorderlists.value.filter(item => (item.state === 2 && item.user_confirm==0) || (item.type == 2 && item.accepttime && item.user_confirm==0));
		uni.setStorageSync('ordercount', JSON.stringify(two.value.length+three.value.length));
	}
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
  } else {
    return `${minutes}分钟前`;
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
  return orderlists.value.slice().sort((a, b) => {
	// 将日期字符串转换为时间戳进行比较
	const dateA = new Date(changeTime(a.addtime)).getTime();
	const dateB = new Date(changeTime(b.addtime)).getTime();
	return dateB - dateA; // 从新到旧排序
  });
});
const toJieDan = (orderid)=>{
	uni.navigateTo({
		url:`/pages/my/jieorder/orderdetail?orderid=${orderid}&from=order&entry=${entry.value}`
	})
}
const goback = ()=>{
	uni.switchTab({
		url: entry.value === 'home' ? "/pages/index/index" : "/pages/my/index"
	})
}
onLoad((options)=>{
	entry.value = options.entry === 'home' ? 'home' : 'my'
})
const initPageData = () => {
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
			shopServices()
			orderLists()
		}else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
}
const startAutoRefresh = () => {
	if (refreshTimer.value || !userInfo.value) return;
	refreshTimer.value = setInterval(orderLists, REFRESH_INTERVAL);
}
const stopAutoRefresh = () => {
	if (!refreshTimer.value) return;
	clearInterval(refreshTimer.value);
	refreshTimer.value = null;
}
onMounted(async () => {
	if (!(await requireLogin())) return
	initPageData()
	startAutoRefresh()
})
onShow(async () => {
	if (!(await requireLogin())) return
	initPageData()
	startAutoRefresh()
})
onHide(stopAutoRefresh)
onUnmounted(stopAutoRefresh)
</script>

<style scoped>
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
.content{
	padding: 0 24rpx;
	font-size: 30rpx;
}
.orderlist{
	margin-top: 40rpx;
}
.order-item{
	background-color: #fff;
	width: 100%;
	border-radius: 20rpx;
	box-sizing: border-box;
	padding: 12rpx 24rpx 0;
	margin-bottom: 36rpx;
	 box-shadow: 0 8px 8px rgba(0, 0, 0, 0.1); /* 添加阴影效果 */
	
	/* border-bottom: 20rpx solid rgba(0,0,0,0.1); */
}
.top,.bottom,.center{
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 8rpx 0;
}
.center .time{
	font-size: 24rpx;
}
.bottom{
	border-top: 1px solid rgba(0,0,0,0.1);
	font-size: 24rpx;
	height: 80rpx;
}
.bottom .place{
	width: 360rpx;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 1;
}       
</style>
