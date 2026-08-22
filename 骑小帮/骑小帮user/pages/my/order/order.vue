<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<view class="back-btn" @click="goback">
				<up-icon size="24" color="#333" name="arrow-left"></up-icon>
			</view>
			<text>服务订单</text>
		</view>
		<view class="content">
			<view class="top-bar">
				<up-tabs
					:list="list2"
					:current="currentIndex"
					lineWidth="80"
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
					itemStyle="text-align:center; padding-left: 20px; padding-right: 20px; height: 50px;width:80px"
				></up-tabs>
			</view>
			
			<view class="orderlist">
				<view class="order-item" v-for="(item,index) in sortedJobLists" :key="item.id || index"  @click="toOrderDetail(item.id)">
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
							<view class="price">
								<view class="dingdanState">
									<text  v-if="item.state == 0">未接单</text>
									<text  v-if="item.state == 1 && item.type==1">未支付</text>
									<text  v-if="item.state == 2">已支付</text>
									<text  v-if="item.state == 3">已取消</text>
									<!-- {{item.price3 ? item.price3 : item.price2 ? item.price2 : item.price1 ? item.price1 : }}元 -->
								</view>
								<view v-if="item.state == 2">
									<text>成交金额：</text>
									{{item.price2}}元
								</view>
							</view>
							<view class="state">
								<text>{{item.user_confirm==1 ? "已完成" : item.state == 2 ? "待完成" :""}}</text>
							</view>
						</view>
						<view class="bottom">
							<view class="place">
								{{item.place}}
							</view>
							<view class="time">
								发布时间：{{timeDifference(item.addtime)}}
							</view>
						</view>
				</view>
				<view class="empty-order" v-if="!sortedJobLists.length">
					暂无{{list2[currentIndex]?.name}}订单
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import {onShow} from '@dcloudio/uni-app'
import {ref,computed} from 'vue'
import {ownOrder} from "../../../service/sys/service"
import {shopService, rescueList} from "../../../service/sys/shop"
import customNavBar  from '../../../navbar/customNavBar'; // 引入工具函数

const userInfo = ref()
const orderlists = ref([])
const allorderlists = ref([])
const currentIndex = ref(0)
const serviceTypes = ref([{id:1,name:"道路救援"},{id:2,name:"预约上门"}])
const services = ref([])
const rescueItems = ref([])
const getServiceName = (serviceid) => {
	const s = services.value.find(service => service.id === serviceid)
	if (s) return s.name
	const r = rescueItems.value.find(service => service.id === serviceid)
	return r ? r.name : ''
}
const two = ref([]) //待接单
const three = ref([]) //待完成
const cancelled = ref([]) //已取消
const ORDER_STATUS_PATCHES_KEY = 'serviceOrderStatusPatches'
const getOrderStatusPatches = () => {
	const storedPatches = uni.getStorageSync(ORDER_STATUS_PATCHES_KEY)
	if(!storedPatches) return {}
	try {
		return typeof storedPatches === 'string' ? JSON.parse(storedPatches) : storedPatches
	} catch (error) {
		uni.removeStorageSync(ORDER_STATUS_PATCHES_KEY)
		return {}
	}
}
const applyOrderStatusPatches = (orders) => {
	const patches = getOrderStatusPatches()
	const pendingPatches = {}
	const mergedOrders = orders.map(item => {
		const patch = patches[String(item.id)]
		if(!patch) return item
		if(Number(item.state) === Number(patch.state) && Number(item.user_confirm) === Number(patch.user_confirm)){
			return item
		}
		pendingPatches[String(item.id)] = patch
		return {
			...item,
			state: patch.state,
			user_confirm: patch.user_confirm
		}
	})
	if(Object.keys(pendingPatches).length){
		uni.setStorageSync(ORDER_STATUS_PATCHES_KEY, JSON.stringify(pendingPatches))
	}else{
		uni.removeStorageSync(ORDER_STATUS_PATCHES_KEY)
	}
	return mergedOrders
}
const {titleHeight,whiteHeight} = customNavBar()
// 创建响应式数据  
const list2 = ref([  
    { name: '全部' , },  
	{ name: '待接单', badge: { value: computed(() => two.value.length) } },  
    { name: '待完成', badge: { value: computed(() => three.value.length) } },  
    { name: '已完成' },  
    { name: '已取消', badge: { value: computed(() => cancelled.value.length) } },  
]);  
const applyOrderFilter = () => {
	if(currentIndex.value == 0){
		orderlists.value = allorderlists.value.filter(item => Number(item.state) !== 3); //有效订单
	}else if(currentIndex.value == 1){
		orderlists.value = allorderlists.value.filter(item => Number(item.state) === 0); //待接单
	}else if(currentIndex.value == 2){
		orderlists.value = allorderlists.value.filter(item => (Number(item.state) === 1 || Number(item.state) === 2) && Number(item.user_confirm) === 0); //待完成
	}else if(currentIndex.value == 3){
		orderlists.value = allorderlists.value.filter(item => Number(item.state) !== 3 && Number(item.user_confirm) === 1); //已完成
	}else if(currentIndex.value == 4){
		orderlists.value = allorderlists.value.filter(item => Number(item.state) === 3); //已取消
	}
}
const changeNav = (e)=>{
	currentIndex.value = e.index
	applyOrderFilter()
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
		identity:1
	})
	if(res.data.code == "200"){
		const serverOrders = Array.isArray(res.data.data) ? res.data.data : []
		allorderlists.value = applyOrderStatusPatches(serverOrders)
		two.value = allorderlists.value.filter(item => Number(item.state) === 0);
		three.value = allorderlists.value.filter(item => (Number(item.state) === 1 || Number(item.state) === 2) && Number(item.user_confirm) === 0);
		cancelled.value = allorderlists.value.filter(item => Number(item.state) === 3);
		applyOrderFilter()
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
  }else if(minutes<1){
	return "刚刚";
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
const toOrderDetail = (orderid)=>{
	console.log(orderid);
	uni.navigateTo({
		url:`/pages/my/order/orderdetail?orderid=${orderid}`
	})
}
const goback = ()=>{
	uni.navigateBack()
}
onShow(async()=>{
	try{
		const userInfoStr = uni.getStorageSync('userInfo');
		userInfo.value = userInfoStr ? JSON.parse(userInfoStr) : null
		const targetTab = uni.getStorageSync('serviceOrderTargetTab')
		if(targetTab === 'cancelled'){
			currentIndex.value = 4
			uni.removeStorageSync('serviceOrderTargetTab')
		}
		if(userInfo.value){
			if(!services.value.length){
				shopServices().catch(error => console.error("获取服务项目失败:", error))
			}
			await orderLists()
		}else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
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
.back-btn{
	position: absolute;
	top: 50%;
	left: 24rpx;
	width: 64rpx;
	height: 64rpx;
	transform: translateY(-50%);
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 2;
}
.content{
	padding: 0 24rpx;
}
.orderlist{
	margin-top: 40rpx;
}
.empty-order{
	padding: 160rpx 0;
	text-align: center;
	font-size: 28rpx;
	color: #999;
}
.order-item{
	background-color: #fff;
	width: 100%;
	border-radius: 20rpx;
	box-sizing: border-box;
	padding: 12rpx 24rpx 0;
	margin-bottom: 36rpx;
	font-size: 28rpx;
	box-shadow: 0 8px 8px rgba(0, 0, 0, 0.1); /* 添加阴影效果 */
	
	/* border-bottom: 20rpx solid rgba(0,0,0,0.1); */
}
.top,.bottom,.center{
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 8rpx 0;
}
.dingdanState{
	color: #F3AC40;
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
	line-clamp: 1;
	

}	       
</style>
