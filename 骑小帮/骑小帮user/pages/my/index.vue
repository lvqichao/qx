<template>
	<view class="my-container">
		<cc-myTabbar :tabBarShow="4"></cc-myTabbar>
		<view class="my-bg">
			<image :src="`${baseimg}/my-bg.png`" mode=""></image>
		</view>
		<view class="set" :style="{top:(whiteHeight + titleHeight) + 'px'}" @click="toSet">
			<image  :src="`${baseimg}/my-set.png`" mode=""></image>
		</view>
		<view class="content">
			<view class="info" @click="toMyInfo">
				<view class="img-touxiang">
					<image :src="userInfo?.head_img ? userInfo?.head_img: `${baseimg}/my-kong.png`" mode=""></image>
				</view>
				<view class="name">
					{{ userInfo?.nickname ? userInfo?.nickname : name }}
				</view>
			</view>
			<!-- <view class="ji-neng">
				<view class="jifen fang" @click="toMyJifen">
					<text class="fang-title">积分</text>
					<text class="fang-num">{{jifen}}</text>
					<text class="fang-text">积分可进行提现兑换</text>
				</view>
				<view class="neng fang">
					<text class="fang-title">能量</text>
					<text class="fang-num">{{nengliang}}</text>
					<text class="fang-text">每日能量收取</text>
				</view>
			</view> -->
			<view class="infoLists">
				<view class="infoItem" v-for="(item,index) in myInfo" :key="index"  @click="todetail(item)">
					<view class="left">
						<image :src="item.icon" mode=""></image>
						<text>{{item.text}}</text>
					</view>
					<view class="right">
						<text v-if="item.text === '我的认证' && isrenzheng">{{isrenzheng}}</text>
						<image v-else :src="`${baseimg}/more.png`" mode=""></image>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import {onReady,onLoad,onShow} from '@dcloudio/uni-app'
import {ref,onMounted,computed} from 'vue'
import {baseimg} from "../../config/config"
import customNavBar  from '../../navbar/customNavBar';
import {shopInfo,shopBrand,shopTag,shopService} from "../../service/sys/shop"
import { refreshStoredUserInfo, ensureLogin } from "../../utils/authGuard"

const userInfo = ref()
const isrenzheng = ref("")
const {titleHeight,whiteHeight} = customNavBar()
// 隐藏原生tabbar            
onReady(()=>{
	uni.hideTabBar()
})
let name = ref("点击登录")
let jifen = ref(348)
let nengliang = ref(12000)
//使用计算属性动态生成 myInfo
const myInfo = computed(() => [
  {
    icon: `${baseimg}/my-ding.png`,
    text: "服务订单",
    url: "/pages/my/order/order"
  },
  {
    icon: `${baseimg}/my-ding.png`,
    text: "商品订单",
    url: "/pages/my/productOrder/index"
  },
  {
    icon: `${baseimg}/my-fa.png`,
    text: "我的红包",
    url: "/pages/my/redpacket/redpacket"
  },
  {
    icon:`${baseimg}/my-fa.png`,
    text: "我的发布",
    url: "/pages/my/publish/index"
  },
  {
    icon:`${baseimg}/my-qian.png`,
    text: "招聘申请列表",
    url: "/pages/my/zhaopinlist"
  },
  {
    icon: `${baseimg}/my-che.png`,
    text: "我的车库",
    url: "/pages/my/mycheku/index"
  },
  {
    icon: `${baseimg}/my-ren.png`,
    text: "我的认证",
    url: "/pages/my/mycertify/mycertify" 
  },
  {
    icon: `${baseimg}/my-shou.png`,
    text: "收货地址",
    url: "/pages/my/address/index"
  },
  {
    icon: `${baseimg}/my-kefu.png`,
    text: "在线客服",
    url: ""
  }
])

const toMyInfo = async () => {
	if (!await ensureLogin()) return
	uni.navigateTo({
		url:"/pages/my/myinfo"
	})
}
const todetail = async (item) => {
	if (!await ensureLogin()) return
	if (item.text === "我的认证" && String(userInfo.value?.state ?? '') === '2') {
	    return; // 阻止跳转
	}
	if (item.url) {
	  uni.navigateTo({
		url: item.url,
	  });
	}
}
// const toMyJifen = ()=>{
// 	uni.navigateTo({
// 		url:"/pages/my/myjifen"
// 	})
// }
const toSet = async () => {
	if (!await ensureLogin()) return
	uni.navigateTo({
		url:"/pages/my/myset/index"
	})
}
function copyFields(userInfos, shopDetails) {
  const shopData = shopDetails.data; // 提取商家详情的数据部分
  for (const key in userInfo) {
    if (userInfos.hasOwnProperty(key) && shopData.hasOwnProperty(key)) {
      userInfo[key] = shopData[key];
    }
  }
  return userInfo;
}
//商家详情
// const bossInfo = async()=>{
// 	const res = await shopInfo({
// 		shopid:userInfo.value.id,
		// longitude:"", //用户位置
		// latitude:""
// 	})
// 	if(res.data.code == "200"){
// 		console.log("商家详情",res.data.data);
// 		// 认证成功后更新用户信息
// 		const updatedUserInfo = copyFields(userInfo.value, res.data.data);
// 		// 更新本地存储的 userInfo
// 		uni.setStorageSync('userInfo', JSON.stringify(updatedUserInfo));
// 		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
// 		// 将字符串解析为对象
// 		userInfo.value = JSON.parse(userInfoStr);
// 	}
// 	console.log(userInfo.value);
// }
const shopbrands = async()=>{
	const res = await shopBrand({})
	if(res.data.code=='200'){
		// console.log("品牌列表",res);
	}
}
const shopTags = async()=>{
	const res = await shopTag({})
	if(res.data.code=='200'){
		// console.log("商家标签列表",res);
	}
}
const shopServices = async()=>{
	const res = await shopService({})
	if(res){
		// console.log("服务项目列表",res);
	}
}
const setCertificationText = () => {
	const state = String(userInfo.value?.state ?? '')
	if(state === '1'){
		isrenzheng.value="认证中"
	}else if(state === '2'){
		isrenzheng.value="已认证"
	}else if(state === '3'){
		isrenzheng.value="认证失败"
	}else if(state === '4'){
		isrenzheng.value="已注销"
	}else{
		isrenzheng.value=""
	}
}

const loadUserInfo = async () => {
	const userInfoStr = uni.getStorageSync('userInfo')
	if (!userInfoStr) {
		userInfo.value = null
		isrenzheng.value = ""
		return
	}
	userInfo.value = await refreshStoredUserInfo()
	setCertificationText()
}

onShow(() => {
	loadUserInfo()
})
onMounted(async () => {
  try{
		await loadUserInfo()
		if(userInfo.value){
			console.log("isrenzheng",isrenzheng.value);
			shopbrands()
			shopTags()
			shopService()
		}
  	}catch (error) {
  		console.error("初始化失败:", error);
  } 
})

</script>

<style scoped>
.my-container{
	width: 750rpx;
	position: relative;
	padding-bottom: 120rpx;
	box-sizing: border-box;
	background: url('https://www.xymybb.cn/baseimages/my-bg.png') center/cover no-repeat; width:750rpx; height:100vh; /* 背景图片路径 */;
}
/* .my-bg{
	position: absolute;
	top: 0; 
	left: 0;
	width: 750rpx; 
	height: 1024rpx; 
} */
.set{
	width: 48rpx;
	height: 48rpx;
	position: absolute;
	z-index: 2;
	/* top: 112rpx; */
	right: 32rpx;
}
.set image{
	width: 48rpx;
	height: 48rpx;
}
.content{
	width: 100%;
	position: absolute;
	top: 192rpx;
	left: 0rpx;
	right: 0;
	padding: 0 32rpx;
	box-sizing: border-box;

}
.info{
	display: flex;
	align-items: center;
	height: 136rpx;
}
.img-touxiang{
	width: 136rpx;
	height: 136rpx;
	margin-right: 32rpx;
	border-radius: 50%;
	/* background-color: #f0f0f0;	 */
	overflow: hidden;
}
.img-touxiang image{
	width: 136rpx;
	height: 136rpx;
}
.info image{
	width: 136rpx;
	height: 136rpx;
	border-radius: 50%;
}
.info .name{
	font-weight: bold;
	font-size: 36rpx;
	color: #000000;
	line-height: 136rpx;
}
.ji-neng{
	width: 100%;
	margin: 64rpx 0;
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.ji-neng .fang{
	width: 328rpx;
	height: 160rpx;
	padding: 24rpx 32rpx;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	align-items: start;
	justify-content: space-evenly;
	box-sizing: border-box;
}
.ji-neng  .jifen{
	background: url('https://www.xymybb.cn/baseimages/jifen-bg.png') center/cover no-repeat; width:328rpx; height:160rpx; /* 背景图片路径 */;
}
.ji-neng  .neng{
	background: url('https://www.xymybb.cn/baseimages/nengliang-bg.png') center/cover no-repeat; width:328rpx; height:160rpx; /* 背景图片路径 */;
}
.ji-neng .fang  .fang-title{
	font-size: 24rpx;
	color: #666666;
	line-height: 24rpx;
}
.ji-neng .fang  .fang-num{
	font-weight: bold;
	font-size: 48rpx;
	color: #333333;
	line-height: 32rpx;
	margin: 16rpx 0;
}
.ji-neng .fang  .fang-text{
	font-size: 50rpx;
	line-height: 20rpx;
}
.ji-neng .jifen .fang-text{
	color: #F3AC40;
}
.ji-neng .neng .fang-text{
	color: #7A87FF;
}
.infoLists{
	margin-top: 20rpx;
	margin-bottom: 200rpx;
}
.infoItem{
	height: 104rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
}
.infoItem .left{
	display: flex;
	align-items: center;
}
.infoItem .left image{
	width: 32rpx;
	height: 32rpx;
	margin-right: 48rpx;
}
.infoItem .left text{
	font-weight: 500;
	font-size: 28rpx;
	color: #000000;
}
.infoItem .right{
	/* width: 40rpx;
	height: 40rpx; */
}
.infoItem .right image{
	width: 40rpx;
	height: 40rpx;
}
.infoItem .right text{
	font-size: 28rpx;
	color: #F3AC40;
}
</style>
