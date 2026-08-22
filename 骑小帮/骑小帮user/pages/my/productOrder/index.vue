<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>商品订单</text>
		</view>
		<view class="content">
			<view class="top-bar">
				<up-tabs
					:list="list2"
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
			 <scroll-view 
			    scroll-y 
			    :style="{height: `calc(100vh - ${titleHeight + whiteHeight + 50}px)`}" 
			    @scrolltolower="loadMore"
			    :enable-back-to-top="true"
			  >
				<view class="order-item" v-for="(item,index) in sortedJobLists" :key="index" @click="toOrderdetail(item.id)">
					<view class="top">
						<view class="left">{{ item?.shop_name}}</view>
						<view class="right" v-if="item.refundstate==0">{{item?.recetime? "交易成功" :item.state==1 ? "待支付" : item.state==2 && !item.sendtime&& item.sendtype==2 ? "下单成功，待卖家发货" : item.sendtime ? "卖家已发货":item.state == 2 && item.sendtype==1 && !item.recetime  ? "代取件" : ""}}</view>
					</view>
					<view class="center">
						<view class="left">
							<image :src="`${baseimage}${item?.small_img}`" mode="aspectFill"></image>
						</view>
						<view class="right">
							<view class="title">
								<text class="goods_name">{{item?.name}}</text>
								<text>￥{{item.price1}}</text>
							</view>
							<view class="guige">
								<text class="goods_guige">{{item?.skuname}}</text>
								<text>×{{item.number}}</text>
							</view>
							<view class="bottom">
								<text>{{ item?.state == 2 ? `实付款￥${item?.price2}` : item?.refundstate == 0 ? `待支付￥${item?.price1}`:"" }}</text>
								<view class="quorzhi">
									<!-- //未支付-取消订单；支付成功-退款 -->
									<!-- <view class="shou-zhi quxiaoorder" @click="refunt" :style="(item?.state!==1 &&  !item?.refundstate!==0)  ? { padding: '0px' } : {}">  
										{{ item?.state == 1 ? "取消订单" : item?.refundstate==0 ? "退款" : ""}}
									</view> -->
									<view class="shou-zhi " :style="item?.refundstate!==0 || item?.state!==3 ? { padding: '0px' } : {}">
										{{ item?.refundstate==0 && item?.state==3? "已取消订单" :""}}
									</view>
									<view class="shou-zhi quxiaoorder" v-if="[1, 2, 3].includes(item?.refundstate)" :style="![1, 2, 3].includes(item?.refundstate) ? { padding: '0px' } : {}">
										{{ item?.refundstate==1 ? "已退款" : item?.refundstate==2 ? "退款中" : "商家拒绝退款"}}
									</view>
									<view class="shou-zhi" @click="sureShouHuoOrzhi" :style="item?.state==3 ? { padding: '0px' } : {}" v-if="item?.refundstate==0">
										{{item?.recetime? "交易成功" :item?.state==1 ? "待支付" : item?.state==2 && !item?.sendtime&& item?.sendtype==2 ? "待发货" : item?.sendtime ? "确认收货":item?.state == 2 && item?.sendtype==1 && !item?.recetime ? "去取件" : ""}}
									</view>
									<view class="shou-zhi" style="margin-left: 15rpx;" v-if="item?.recetime" @click="toreview">去评价</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
	</view>
</template>

<script setup>
import {ref,onMounted,computed} from 'vue'
import {ownOrder} from "../../../service/sys/product"
import {shopInfo} from "../../../service/sys/shop"
import {productInfo} from "../../../service/sys/product"
import {baseimage} from "../../../config/config"
import customNavBar from '../../../navbar/customNavBar'; // 引入工具函数

const userInfo = ref()
const currentIndex = ref(0)
const two = ref([]) //待付款
const three = ref([]) //待发货
const four = ref([]) //代取件
const five = ref([])
const six = ref([])
const allOrderLists = ref([])
const orderlists = ref([])
const {titleHeight,whiteHeight} = customNavBar()
const list2 = ref([{
		name: '全部',
	},
	{
		name: '待付款',
		badge: {value: computed(() => two.value.length)}
	},
	{
		name: '待发货',
		badge: {value: computed(() => three.value.length)}
	},
	{
		name: '待收货',
		badge: {value: computed(() => four.value.length)}
	},
	{
		name: '待自提',
		badge: {value: computed(() => five.value.length)}
	},
	{
		name: '退款/售后',
		badge: {value: computed(() => six.value.length)}
	},
	// { name: '退款/售后' },  

]);

const getOwnOrder = async () => {
	const res = await ownOrder({
		uid: userInfo.value.id,
		identity: 1,
	})
	if (res.data.code == "200") {
		console.log("订单列表", res);
		allOrderLists.value = res.data.data
		orderlists.value = allOrderLists.value; //全部
		two.value = allOrderLists.value.filter(item => item.state == 1 && item.refundstate==0); //未付款
		three.value = allOrderLists.value.filter(item => item.state === 2 && item.sendtype == 2 && !item.sendtime && item.refundstate==0); //待发货=已付款+送货上门+未发货
		four.value = allOrderLists.value.filter(item => item.state === 2 && item.sendtime && !item.recetime && item.refundstate==0); //待收货=已支付+已发货
		five.value = allOrderLists.value.filter(item => item.state === 2 && item.sendtype ==1 && !item.recetime && item.refundstate==0 && !item.recetime); //代取件=已支付+自提
		six.value = allOrderLists.value.filter(item => item.state === 2 && item.refundstate==2); //退款/售后
	}
}
const changeNav = async (e) => {
	// console.log(e);
	currentIndex.value = e.index
	if (currentIndex.value == 0) {
		orderlists.value = allOrderLists.value; //全部
	} else if (currentIndex.value == 1) {
		orderlists.value = allOrderLists.value.filter(item => item.state == 1 && item.refundstate==0); //未付款
	} else if (currentIndex.value == 2) {
		orderlists.value = allOrderLists.value.filter(item => item.state === 2 && item.sendtype == 2 && !item.sendtime && item.refundstate==0); //待发货=已付款+送货上门+未发货
	} else if (currentIndex.value == 3) {
		orderlists.value = allOrderLists.value.filter(item => item.state === 2 && item.sendtime && !item.recetime && item.refundstate==0); //待收货=已支付+已发货
	} else if (currentIndex.value == 4) {
		orderlists.value = allOrderLists.value.filter(item => item.state === 2 && item.sendtype ==1 && !item.recetime && item.refundstate==0 && !item.recetime); //待自提=已支付+自提
	}
	else if (currentIndex.value == 5) {
		orderlists.value = allOrderLists.value.filter(item => item.state === 2 && item.refundstate==2); //退款/售后
	}
	// loadShopAndProductInfo(orderlists.value)
}
const getshopInfo = async (shopid) => {
	if (shopInfoMap.value[shopid]) {
		// 如果已经缓存了商家信息，直接返回
		return shopInfoMap.value[shopid];
	}
	const res = await shopInfo({
		shopid: shopid,
		longitude: "",
		latitude: "",
	})
	if (res.data.code == "200") {
		// console.log("商家详情",res.data.data);
		shopInfoMap.value[shopid] = res.data.data; // 缓存商家信息
		return res.data.data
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
    // 优先使用 updatetime，如果不存在则使用 addtime
    const timeA = a.paytime ? changeTime(a.paytime) : changeTime(a.addtime);
    const timeB = b.paytime ? changeTime(b.paytime) : changeTime(b.addtime);
    
    // 将日期字符串转换为时间戳进行比较
    const dateA = new Date(timeA).getTime();
    const dateB = new Date(timeB).getTime();
    
    return dateB - dateA; // 从新到旧排序（降序）
  });
});
const goback = () => {
	uni.switchTab({
		url: "/pages/my/index"
	})
}
const toOrderdetail = (id)=>{
	uni.navigateTo({
		url:`/pages/my/productOrder/productorderdetail?orderid=${id}`
	})
}
onMounted(() => {
	try {
		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
		if (userInfoStr) {
			// 将字符串解析为对象
			userInfo.value = JSON.parse(userInfoStr);
		} else {
			userInfo.value = null
		}
		// console.log("用户信息",userInfo.value);
		if (userInfo.value) {
			getOwnOrder()
		} else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	} catch (error) {
		console.error("初始化失败:", error);
	}
})
</script>

<style scoped>
.title {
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

.title .goback {
	position: absolute;
	top: 50%;
	left: 2vw;
	transform: translate(0, -50%);
}

.content {
	/* padding: 0 24rpx; */
}

.order-item {
	width: 100%;
	background-color: #fff;
	border-bottom: 20rpx solid #f0f0f0;
	padding: 30rpx;
	box-sizing: border-box;
}

.order-item .top,
.order-item .center {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 15rpx;
}

.order-item .top .left {
	color: #333333;
	font-weight: 500;
	font-size: 36rpx;
}

.order-item .top .right {
	color: #F3AC40;
	font-size: 30rpx;
}

.order-item .center .left {
	width: 150rpx;
	height: 150rpx;
	border-radius: 20rpx;
	margin-right: 20rpx;
}

.order-item .center .left image {
	width: 150rpx;
	height: 150rpx;
	border-radius: 20rpx;
}

.order-item .center .right {
	height: 150rpx;
	width: 530rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}

.order-item .center .right .title,
.order-item .center .right .guige,
.order-item .center .right .bottom {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.order-item .center .right .title {
	color: #333333;
	font-weight: 500;
	font-size: 30rpx;
	width: 100%;
}

.order-item .center .right .title .goods_name {
	width: 375rpx;
	text-align: left;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 1;
}

.order-item .center .right .guige {
	font-size: 24rpx;
	color: #b5b9bc;
}

.order-item .bottom {
	font-size: 30rpx;
	color: #333333;
	font-weight: 500;
}

.shou-zhi {
	padding: 10rpx 15rpx;
	color: #F3AC40;
	background-color: rgba(243, 172, 64, 0.2);
	text-align: center;
	border-radius: 10rpx;
}
.quorzhi{
	display: flex;
	align-items: center;
}
.quxiaoorder{
	margin-right: 15rpx;
}
</style>