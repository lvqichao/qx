<template>
	<view class="container">
		<!-- <view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view> -->
		<view class="con-top" :style="{ top: `${whiteHeight}px`, height: `${titleHeight}px` }">
			<view class="titles">
				<up-icon class="goback" size="18" color="#fff" name="arrow-left" @click="goback"></up-icon>
			</view>
			<!-- <text>商品详情</text> -->
		</view>
		<view class="top-swiper">
			<!-- interval	自动切换时间间隔 -->
			<swiper class="swiper" circular :indicator-dots="false" autoplay="true" interval="3000" duration="1000" @change="onSwiperChange"  indicator-color="#F3AC40 " indicator-active-color="#F3AC40"  >
			  <swiper-item v-for="(item,index) in swiperImgs" :key="index" >
			    <view class="img">
			    	<image class="header-bg swiper-item uni-bg-red" :src="item" mode="aspectFill"></image>
			    </view>
			  </swiper-item>
			</swiper>
			
			 <!-- 自定义指示点 -->
			<view class="custom-indicator">
			  <view 
				v-for="(item, index) in swiperItems"  
				:key="index" 
				class="indicator-dot" 
				:class="{ 'active': currentSwiperIndex === index }"
			  ></view>
			</view>
		</view>
		<view class="content">
			<view class="price">
				<view class="num">￥{{goodsDetails?.price}}</view>
				<view class="name">{{goodsDetails?.name}}</view>
			</view>
			
			<view class="baozhang">
				<view class="top">
					<view class="lv">保障</view>
					<view class="baoitems">	
						<view v-for="(item,index) in shopDetails?.tag?.slice(0,8) ?? []" :key="index" >{{item}}</view>
						<view v-if="(shopDetails?.tag ?? []).length >= 8">
							...
						</view>
					</view>
				</view>
				<!-- <view class="bottom">
					<view class="gui">选择规格详情购买</view>
					<view class="lookmore" @click="loogGuige">
						点击查看
						<image :src="`${baseimg}/more.png`" mode=""></image>
					</view>
				</view> -->
			</view>
			
			<view class="location">
				<div class="left">
					<!-- logo -->
					<image class="qi" :src="shopDetails?.logo_img" mode=""></image>
					<view class="local">
						<view class="">{{shopDetails?.shop_name}}</view>
						<view class="dingwei" @click="openNavigation">
							<image :src="`${baseimg}/local.png`" mode=""></image>
							<text>{{shopDetails?.city}}{{shopDetails?.place}}</text>
						</view>
					</view>
				</div>
				<view class="right" @click="makePhone">
					<image :src="`${baseimg}/phone2.png`" mode=""></image>
				</view>
			</view>
			<view class="detail-content">
				<view class="title">
					商品详情
				</view>
				<view class="imgdetails">
					<image v-for="(item,index) in goodsDetails?.img" :key="index"  :src="item" mode="widthFix"></image>
					<!-- <image :src="goodsDetails?.img" mode=""></image> -->
				</view>
				<view class="miaoshu"  style="white-space: pre-wrap;">
					{{goodsDetails?.des}}
				</view>
			</view>
			
			<button class="phonezixun" @click="makePhone">电话咨询</button>
		</view>
		<!-- 弹出层-查看规格 -->
		<up-popup :show="show" :round="16" mode="bottom" @close="close" @open="open" :overlay-style="{ background: 'rgba(0, 0, 0, 0.5)' }">
			<view class="popup">
				<view class="popup-top">
					<image class="popup-img" :src="goodsDetails?.img[0]" mode=""></image>
					<view class="popup-xuan">
						<view class="popup-price">￥{{goodsDetails?.price}}</view>
						<!-- <view class="popup-result">已选: {{goodsDetails.colors[chooseColor]}}   {{goodsDetails.guiges[chooseGuige]}}</view> -->
					</view>
				</view>
				<view class="popup-list">
					<text>颜色</text>
					<view class="yanse tong">
						<!-- <view  :class="[chooseColor == index ? 'active' : 'yanse-item']"   v-for="(item,index) in goodsDetails.colors" :key="index"  @click="chooseResult(index)">
							{{item}}
						</view> -->
					</view>
				</view>
				<view class="popup-list">
					<text>规格</text>
					<view class="tong guige">
						<!-- <view  :class="[chooseGuige == indexs ? 'active' : 'tong-item']"   v-for="(item,indexs) in goodsDetails.guiges" :key="index"  @click="chooseGuigeResult(indexs)">
							{{item}}
						</view> -->
					</view>
				</view>
				<button class="xiadan" @click="toTijiaoOrder()">立即下单</button>
			</view>
		</up-popup>
	</view>
</template>

<script setup>
import {ref,onMounted} from 'vue'
import {baseimg} from "../../config/config"
import {onLoad} from '@dcloudio/uni-app'
import {showChe} from "../../service/sys/let"
import {shopInfo} from "../../service/sys/shop"
import customNavBar from '../../navbar/customNavBar'; // 引入工具函数
import {ensureLoginAndCertified, ensureLogin} from "../../utils/authGuard"

const goodsDetails = ref(null)
const swiperImgs = ref([])
const swiperItems = ref([]); // 轮播项数量
const currentSwiperIndex = ref(0);  // 当前轮播索引
const show = ref(false)
const letid = ref() 
const shopid = ref() 
const shopDetails = ref([])
let chooseColor = ref(0)
let chooseGuige = ref()
const {titleHeight,whiteHeight} = customNavBar()

const shopinfos = async()=>{
	const res = await shopInfo({
		shopid:shopid.value,
		longitude:"", //用户位置
		latitude:""
	})
	if(res.data.code == "200"){
		shopDetails.value = res.data.data
		// console.log("商户详情",shopDetails.value);
	}
}
const cheDetails = async()=>{
	const res = await showChe({
		letid:letid.value
	})
	if(res.data.code == "200"){
		goodsDetails.value = res.data.data
		// console.log("车辆详情goodsDetails",goodsDetails.value);
		shopid.value = goodsDetails.value.shopid
		shopinfos()
		swiperImgs.value = goodsDetails.value.img
		 // 更新 swiperItems
		swiperItems.value = Array(swiperImgs.value.length).fill(null);
	}
}
// 在 goodsdetails 页面的 onLoad 钩子中
onLoad((options) => {
	// console.log(options);
	if (options) {
		letid.value = options.letid
	} 
});	
const makePhone = async()=>{
	if (!await ensureLogin()) return
	console.log(shopDetails.value.contact_phone);
	uni.makePhoneCall({
		phoneNumber:shopDetails.value.contact_phone
	})
}
const openNavigation = ()=>{
	console.log("open");
      uni.openLocation({
        latitude:parseFloat(shopDetails.value.latitude),
        longitude:parseFloat(shopDetails.value.longitude),
        name: shopDetails.value.shop_name,
        address:shopDetails.value.place,
        scale: 18, // 缩放比例
    });
}
onMounted(()=>{
	cheDetails()
})
const onSwiperChange = (e) => {
  currentSwiperIndex.value = e.detail.current;  // 更新当前索引
};
const loogGuige = ()=>{
	show.value = true
}
const open = ()=>{  
  // 打开逻辑，比如设置 show 为 true  
  show.value = true;  
  // console.log('open');  
}  
  
const close = ()=>{  
  // 关闭逻辑，设置 show 为 false  
  show.value = false;  
  // console.log('close');  
}  
const chooseResult = (index)=>{
	chooseColor.value = index
}
const chooseGuigeResult = (index) =>{
	chooseGuige.value = index
}
const goback = ()=>{
	uni.redirectTo({
		url:"/pages/index/zucheservice"
	})
}
const toTijiaoOrder = async () => {
	if (!await ensureLoginAndCertified()) return
	// console.log(chooseColor.value ,chooseGuige.value);
	// if(chooseColor.value==undefined || chooseGuige.value==undefined){
	// 	if (chooseColor.value==undefined) {
	// 	      uni.showToast({
	// 	        title: '请选择颜色',
	// 	        icon: 'none'
	// 	      });
	// 	      return; // 停止函数执行
	// 	    }
	// 	    if (chooseGuige.value==undefined) {
	// 	      uni.showToast({
	// 	        title: '请选择规格',
	// 	        icon: 'none'
	// 	      });
	// 	      return; // 停止函数执行
	// 	    }
	// }
	// const jsonString = JSON.stringify(goodsDetails.value);
	// const color = goodsDetails.value.colors[chooseColor.value];
	// const guige = goodsDetails.value.guiges[chooseGuige.value];
	uni.navigateTo({
		// url: `/pages/index/tijiaoorder/tijiaoorder?data=${jsonString}&chooseguige=${color + ' ' + guige}`
		url: `/pages/index/tijiaoorder/tijiaoorder`
		
	})
}
</script>

<style scoped>
.container{
	width: 750rpx;
	min-height:100vh ;
	background-color: #F5F5F7;
	padding-bottom: 40rpx;
	box-sizing: border-box;
	position: relative;
	font-family: PingFang SC, PingFang SC;
}
.con-top{
	position: absolute;
	display: flex;
	align-items: center;
	z-index: 10;
}
.titles{
	width: 53rpx;
	height: 53rpx;
	background-color: rgba(0,0,0,0.4);
	border-radius: 15rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-left: 2vw;
	/* transform: translate(0,-50%); */
	/* z-index: 10; */
}
.content{
	padding: 32rpx;
}
.top-swiper{
	width: 100%;
	height: 650rpx;
	margin: auto;
	position: relative;
}
.top-swiper .swiper{
	width: 100%;
	height: 650rpx;
}
.swiper .img{
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
}
.header-bg {
 width: 100%;
 height: 650rpx;
  object-fit: cover;
}

.custom-indicator {
  display: flex;
  justify-content: center;
  position: absolute;
  bottom: 25rpx;
  left: 50%;
  transform: translate(-50%);
}

.indicator-dot {
  width: 44rpx;
  height: 8rpx;
  background: rgba(243,172,64,0.5);  /* 未选中时的颜色 */
  border-radius: 200rpx;
  margin: 0 4rpx;
  transition: background-color 0.3s;
}

.indicator-dot.active {
  background-color: #F3AC40;  /* 选中时的颜色 */
  width: 44rpx;  /* 选中时的宽度 */
}

.price{
	width: 686rpx;
	height: 176rpx;
	background: #FFFFFF;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	margin: 2rpx 0 24rpx 0;
	padding: 32rpx;
	box-sizing: border-box;
}
.price .num{
	font-weight: bold;
	font-size: 48rpx;
	color: #F3AC40;
}
.price .name{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
}
.baozhang{
	width: 686rpx;
	/* height: 188rpx; */
	background: #FFFFFF;
	padding: 24rpx 32rpx;
	box-sizing: border-box;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	margin-bottom: 24rpx;
}
.baozhang .top ,.baozhang .bottom{
	display: flex;
	align-items: center;
}
.baozhang .top{
	height: 96rpx;
	/* border-bottom: 1px solid rgba(0,0,0,0.1); */
}
.baozhang .top .lv{
	width: 65rpx;
	height: 40rpx;
	background: #5DC756;
	border-radius: 8rpx 8rpx 8rpx 8rpx;
	font-weight: 500;
	font-size: 24rpx;
	color: #FFFFFF;
	line-height: 40rpx;
	text-align: center;
	margin-right: 16rpx;
}
.baozhang .top .baoitems{
	width: 530rpx;
	max-height: 96rpx;
	font-weight: 500;
	font-size: 28rpx;
	color: #333333;
	display: flex;
	flex-wrap: wrap;
}
.baozhang .top .baoitems view{
	margin-right: 12rpx;
}
.baozhang .bottom{
	height: 68rpx;
	justify-content: space-between;
	font-weight: 500;
	font-size: 28rpx;
	color: #333333;
}
.baozhang .bottom .lookmore{
	font-size: 28rpx;
	color: #999999;
	display: flex;
	align-items: center;
}
.baozhang .bottom .lookmore image{
	width: 40rpx;
	height: 40rpx;
}
.location{
	width: 686rpx;
	height: 152rpx;
	background: #FFFFFF;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	padding: 32rpx;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.location .left{
	display: flex;
	align-items: center;
}
.location .left .qi{
	width: 88rpx;
	height: 88rpx;
	margin-right: 16rpx;
	border-radius: 16rpx;
}
.location .left .local{
	height: 88rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}
.location .left .local .dingwei{
	font-weight: 400;
	font-size: 24rpx;
	color: #333333;
	display: flex;
	align-items: center;
}
.location .left .local .dingwei text{
	display: block;
	width: 395rpx;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 1;
}
.location .left .local .dingwei image{
	width: 35rpx;
	height: 36rpx;
	margin-right: 5rpx;
}
.location .right image{
	width: 64rpx;
	height: 64rpx;
}
.detail-content .title{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	margin: 48rpx auto;
	text-align: center;
}
.detail-content .imgdetails image{
	width: 686rpx;
	/* height: 1218rpx; */
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	margin-bottom: 24rpx;
}
.miaoshu{
	width: 686rpx;
	/* height: 782rpx; */
	background: #FFFFFF;
	padding: 32rpx;
	box-sizing: border-box;
	font-size: 32rpx;
	color: #000000;
	white-space: pre-line;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	line-height: 48rpx;
}
.phonezixun{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	margin-top: 72rpx;
	line-height: 92rpx;
	text-align: center;
}
/* 遮罩层 */
.popup{
	width: 750rpx;
	/* height: 752rpx; */
	background: #FFFFFF;
	border-radius: 32rpx 32rpx 0rpx 0rpx;
	padding: 24rpx;
	box-sizing: border-box;
}
.popup .popup-top{
	display: flex;
	width: 100%;
	height: 136rpx;
}
.popup .popup-top .popup-img{
	width: 136rpx;
	height: 136rpx;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	margin-right: 24rpx;
}
.popup .popup-top .popup-price{
	font-weight: bold;
	font-size: 48rpx;
	color: #F3AC40;
}
.popup-result{
	font-size: 28rpx;
	color: #333333;
	margin-top: 16rpx;
}
.popup-list{
	margin-top: 72rpx;
	margin-bottom: 32rpx;
	font-size: 28rpx;
	color: #333333;
}
.popup-list .tong{
	display: flex;
	align-items: center;
	margin: 32rpx 0 72rpx 0;
}
.popup-list .tong view{
	height: 50rpx;
	border: 1rpx solid transparent;
	border-radius: 8rpx;
	margin-right: 24rpx;
	line-height: 50rpx;
	text-align: center;
}
.popup-list .yanse view{
	width: 104rpx;
}
.popup-list .tong .tong-item{
	color: #333333 ;
	background: rgba(153,153,153,0.1);
}
.popup-list .tong .active{
	color: #F3AC40 ;
	background: rgba(243,172,64,0.1);
	border: 1rpx solid rgba(243,172,64,0.5);
}
.popup-list .guige view{
	width: 76rpx;
}
.xiadan{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx
}
</style>
