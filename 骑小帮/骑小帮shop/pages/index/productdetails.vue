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
				<view class="num">￥{{productDetails?.price}}</view>
				<view class="name">{{productDetails?.name}}</view>
			</view>
			
			<view class="baozhang">
				<view class="top">
					<view class="lv">保障</view>
					<view class="baoitems">
						<view v-for="(item,index) in shopDetails?.tag?.slice(0,8)?? []" :key="index" >{{item}}</view>
						<view v-if="(shopDetails?.tag ?? []).length >= 8">
							...
						</view>
					</view>
				</view>
				<view class="bottom">
					<view class="gui">选择规格</view>
					<view class="lookmore" @click="loogGuige">
						点击查看
						<!-- <image :src="`${baseimg}/more.png`" mode=""></image> -->
					</view>
				</view>
			</view>
			
			<view class="location">
				<div class="left">
					<!-- logo -->
					<image class="qi" :src="shopDetails?.logo_img" mode=""></image>
					<view class="local">
						<view class="">{{shopDetails?.shop_name}}</view>
						<view class="dingwei"  @click="openNavigation">
							<image :src="`${baseimg}/local.png`" mode=""></image>
							<text>{{shopDetails?.city}}{{shopDetails?.place}}</text>
						</view>
					</view>
				</div>
				<view class="right" @click="makePhone">
					<image :src="`${baseimg}/phone2.png`" mode=""></image>
				</view>
			</view>
			<view class="evaluation total">
				<view class="top">
					<view class="left">用户评价({{reviewLists.length}})</view>
					<view class="right">查看全部
						<image  :src="`${baseimg}/more.png`" mode=""></image>
					</view>
				</view>
				<view class="eval-contents">
					<view class="eval-item" v-for="(item,index) in reviewLists.slice(0,3)" :key="index" >
						<view class="rate-time">
							{{item?.updatetime.split(" ")[0]}}
						</view>
						<view class="first">
							<image class="touxiang" :src="item.is_anonymous || !getuser(item.userid)?.head_img? '../../static/ni.png' :`${baseimage}${getuser(item.userid)?.head_img}`" mode=""></image>
							<view class="first-right">
								<view class="name">{{item.is_anonymous ? "匿名用户":getuser(item.userid)?.nickname}}</view>
								<view class="rate">
									<image v-for="star in item.rate" :key="star"  :src="`${baseimg}/xing.png`" alt="星" class="star"></image>
									<text>{{ getStarDescription(item.rate) }}</text>
								</view>
							</view>
						</view>
						<view class="two">
							<view class="rate-content">{{item.content}}</view>
							<!-- <view class="images">
								<image v-for="(itemImg,indexs) in item.images" :key="indexs"  :src="itemImg" mode=""></image>
							</view> -->
						</view>
					</view>
					<view class="look-all" @click="lookAllReview" v-if="reviewLists.length>0">
						<view class="">查看全部评价</view>
						<image  :src="`${baseimg}/more.png`" mode=""></image>
					</view>
				</view>
			</view>
			<view class="detail-content">
				<view class="title-shang">
					商品详情
				</view>
				<view class="imgdetails">
					<image v-for="(item,index) in productDetails?.face_imgs" :key="index"  :src="item" mode="widthFix"></image>
					<!-- <image v-for="(item,index) in productDetails?.sku" :key="index"  :src="item.small_img" mode="widthFix"></image> -->
				</view>
				<view class="miaoshu"  style="white-space: pre-wrap;">
					{{productDetails?.des}}
				</view>
			</view>
			
			<button class="phonezixun" @click="makePhone">电话咨询</button>
		</view>
		<!-- 弹出层-查看规格 -->
		<up-popup :show="show" :round="16" mode="bottom" @close="close" @open="open" :overlay-style="{ background: 'rgba(0, 0, 0, 0.5)' }">
			<view class="popup">
				<view class="popup-top">
					<image class="popup-img" :src="productDetails?.sku[chooseGuige]?.small_img || productDetails?.face_imgs[0]" mode=""></image>
					<view class="popup-xuan">
						<view class="popup-price">￥{{productDetails?.sku[chooseGuige].price}}</view>
						<!-- : {{productDetails.colors[chooseColor]}}  -->
						<view class="popup-result">已选  {{productDetails?.sku[chooseGuige]?.name}}</view>
					</view>
				</view>
				<view class="name">
					{{productDetails?.name}}
				</view>
				<view class="mainum">
					<view class="left">
						<text>购买数量</text>
						<view class="mailiang">
							库存 {{currentStock}} 件
						</view>
					</view>
					<view class="quantity-stepper">
						<view
							class="stepper-btn stepper-minus"
							:class="{ disabled: num <= 1 }"
							hover-class="stepper-btn-active"
							@click="minusNum"
						>
							<up-icon name="minus" :color="num <= 1 ? '#C8C9CC' : '#4D4D4D'" size="16"></up-icon>
						</view>
						<view class="stepper-value">{{num}}</view>
						<view
							class="stepper-btn stepper-plus"
							:class="{ disabled: currentStock <= 0 || num >= currentStock }"
							hover-class="stepper-btn-active"
							@click="addNum"
						>
							<up-icon name="plus" color="#FFFFFF" size="16"></up-icon>
						</view>
					</view>
					
				</view>
				<view class="popup-list">
					<text>规格</text>
					<view class="tong guige">
						<view  :class="[chooseGuige == indexs ? 'active' : 'tong-item']"   v-for="(item,indexs) in productDetails?.sku" :key="indexs"  @click="chooseGuigeResult(indexs)">
							{{item.name}}
						</view>
					</view>
				</view>
				<!-- <button class="xiadan" @click="toTijiaoOrder()">立即下单</button> -->
			</view>
		</up-popup>
	</view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import {onLoad} from "@dcloudio/uni-app"
import { baseimg } from "../../config/config";
import { shopInfo ,shopService} from "../../service/sys/shop";
import { productInfo ,createOrder} from "../../service/sys/product";
import customNavBar from '../../navbar/customNavBar'; // 引入工具函数
import {reviewIndex} from "../../service/sys/review"
import {getuserInfo} from "../../service/sys/user"

const from = ref("")
const productid = ref()  //商品id
const productDetails = ref()
const swiperImgs = ref([])
const swiperItems = ref([]); // 轮播项数量
const currentSwiperIndex = ref(0);  // 当前轮播索引
const shopDetails = ref()
const allshopService = ref()
const shopid = ref() 
const show = ref(false)
const chooseGuige = ref(0)
const userInfo = ref()
const num = ref(1)
const currentStock = computed(() => Number(productDetails.value?.sku?.[chooseGuige.value]?.count || 0))
const reviewLists = ref([])
const {titleHeight,whiteHeight} = customNavBar()
// 获取品牌详情
const getproductInfo = async () => {
	const res = await productInfo({
		productid:productid.value
	});
	if (res.data.code === "200") {
		productDetails.value = res.data.data;
		console.log("商品详情", productDetails.value);
		shopid.value = productDetails.value.shopid
		shopinfos()
		getreviews()
		swiperImgs.value = productDetails.value.face_imgs
		// 更新 swiperItems
		swiperItems.value = Array(swiperImgs.value.length).fill(null);
	}
};
// 商家详情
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
const getreviews = async()=>{
	const res = await reviewIndex({
		type:2,
		masterid:productDetails.value.id
	})
	if(res.data.code=="200"){
		console.log("评论列表",res.data.data);
		reviewLists.value = res.data.data
	}
}
const getStarDescription = (xing) => {
      switch (xing) {
        case 1:
          return '一星';
        case 2:
          return '二星';
        case 3:
          return '三星';
        case 4:
          return '四星';
        case 5:
          return '五星';
        default:
          return '';
      }
    };
const lookAllReview = ()=>{
	uni.navigateTo({
		url:`/pages/index/allReview?masterid=${productDetails.value.id}&who=pro`
	})
}
const getuser = async(uid)=>{
	const res = await getuserInfo({
		uid:uid
	})
	if(res.data.code==200){
		reviewuser.value = res.data.data
		console.log("reviewuser",reviewuser.value);
	}
}
// 所有的服务项目
const getshopService = async()=>{
	const res = await shopService({
	})
	if(res.data.code == "200"){
		allshopService.value = res.data.data
		// console.log("所有的服务项目",allshopService.value);
	}
}
const makePhone = ()=>{
	console.log(shopDetails.value.contact_phone);
	uni.makePhoneCall({
		phoneNumber:shopDetails.value.contact_phone
	})
}
const openNavigation = ()=>{
      uni.openLocation({
        latitude:parseFloat(shopDetails.value.latitude),
        longitude:parseFloat(shopDetails.value.longitude),
        name: shopDetails.value.shop_name,
        address:shopDetails.value.place,
        scale: 18, // 缩放比例
    });
}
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
	if (currentStock.value > 0 && num.value > currentStock.value) {
		num.value = currentStock.value
	}
}
const addNum = ()=>{
	if (currentStock.value <= 0 || num.value >= currentStock.value) {
		uni.showToast({
			title: currentStock.value <= 0 ? '当前规格暂无库存' : '已达到购买上限',
			icon: 'none',
		})
		return
	}
	num.value += 1
}
const minusNum = ()=>{
	if (num.value <= 1) return
	num.value -= 1
}
// 下单
const toTijiaoOrder = ()=>{
	if(num.value<=0 || chooseGuige.value<0){
		return
	}
	const skuid = productDetails.value.sku[chooseGuige.value].id
	uni.navigateTo({
		url:`/pages/index/tijiaoorder/tijiaoorder?productid=${productid.value}&skuid=${skuid}&number=${num.value}&from=productdetails`
	})
}
const goback = ()=>{
	uni.navigateBack()
	// uni.redirectTo({
	// 	url:"/pages/index/jingshop"
	// })
}
onLoad((options)=>{
	// productid.value = options.productid
	if(options.productid){
		uni.setStorageSync('productid', options.productid);
	} 
	productid.value = uni.getStorageSync("productid")
	// console.log(productid.value);	
})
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
			getproductInfo()
			getshopService()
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
	background: #FFFFFF;
	padding: 0rpx 32rpx;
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
	border-bottom: 1px solid rgba(0,0,0,0.1);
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
	height: 82rpx;
	justify-content: space-between;
	font-weight: 500;
	font-size: 28rpx;
	color: #333333;
}
.baozhang .bottom .lookmore{
	font-size: 26rpx;
	color: #fff;
	background-color: #F3AC40;
	border-radius: 40rpx;
	padding: 10rpx;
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
.detail-content .title-shang{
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
.name{
	margin-top: 20rpx;
}
.mainum{
	display: flex;
	align-items: center;
	margin-top: 20rpx;
	justify-content: space-between;
}
.mainum .left{
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	font-size: 28rpx;
	font-weight: 500;
	color: #333333;
}
.mailiang{
	margin-top: 8rpx;
	font-size: 22rpx;
	font-weight: normal;
	color: #999999;
}
.quantity-stepper{
	display: flex;
	align-items: center;
	height: 68rpx;
	border: 1rpx solid #EDEEF0;
	border-radius: 34rpx;
	background: #F7F8FA;
	overflow: hidden;
	box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.04);
}
.stepper-btn{
	width: 68rpx;
	height: 68rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	box-sizing: border-box;
}
.stepper-minus{
	background: #FFFFFF;
	border-right: 1rpx solid #EDEEF0;
}
.stepper-plus{
	background: #F3AC40;
	border-left: 1rpx solid #E6A437;
}
.stepper-value{
	min-width: 76rpx;
	height: 68rpx;
	padding: 0 8rpx;
	box-sizing: border-box;
	font-size: 30rpx;
	font-weight: bold;
	color: #333333;
	line-height: 68rpx;
	text-align: center;
}
.stepper-btn-active{
	opacity: 0.72;
}
.stepper-btn.disabled{
	opacity: 0.45;
}
.popup-list{
	margin-top: 72rpx;
	margin-bottom: 32rpx;
	font-size: 28rpx;
	color: #333333;
}
.popup-list .tong{
	display: flex;
	flex-wrap: wrap;
	align-content: center;
	margin: 32rpx 0 72rpx 0;
}
.popup-list .tong view{
	height: 50rpx;
	border: 1rpx solid transparent;
	border-radius: 8rpx;
	margin-right: 24rpx;
	line-height: 50rpx;
	margin-bottom: 15rpx;
	text-align: center;
}
.popup-list .yanse view{
	width: 104rpx;
}
.popup-list .tong .tong-item{
	padding: 0 10px;
	color: #333333 ;
	background: rgba(153,153,153,0.1);
	box-sizing: border-box;
}
.popup-list .tong .active{
	padding: 0 10px;
	color: #F3AC40 ;
	background: rgba(243,172,64,0.1);
	border: 1rpx solid rgba(243,172,64,0.5);
}
.popup-list .guige view{
	/* width: 76rpx; */
}
.xiadan{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	margin-bottom: 20rpx;
}
	    
.total .top{
	width: 686rpx;
	height: 60rpx;
	display: flex;
	justify-content: space-between;
	margin: 32rpx 0;
	/* padding: 0 32rpx; */
}
.total  .top .left{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	line-height: 32rpx;
	display: flex;
	align-items: center;
}
.total .top .left::before{
	content: "";
	display: inline-block; /* 确保伪元素以块级元素形式渲染 */
	width: 0rpx;
	height: 24rpx;
	border-radius: 10rpx;
	border: 8rpx solid #F3AC40;
	background-color: #F3AC40;
	margin-right: 16rpx;
}
.total .top .right{
	display: flex;
	align-items: center;
	font-size: 24rpx;
	color: #999999;
	line-height: 24rpx;
	text-align: center;
}
.total .top .right image{
	width: 40rpx;
	height: 40rpx;
}
.eval-contents{
	padding: 0 24rpx;
	background-color: #fff;
	box-sizing: border-box;
	border-radius: 24rpx;
	margin-bottom: 40rpx;
}
.eval-item{
	width: 100%;
	padding-bottom: 24rpx;
	border-bottom: 1px solid rgba(0,0,0,0.1);
	position: relative;
}
.eval-item .rate-time{
	position: absolute;
	top: 24rpx;
	right: 24rpx;
	font-size: 20rpx;
	color: #999999;
	letter-spacing: 2rpx;
}
.eval-item .first{
	display: flex;
	align-items: center;
}
.eval-item .first .touxiang{
	width: 72rpx;
	height: 72rpx;
	border-radius: 50%;
	margin-right: 24rpx;
	padding: 24rpx 0;
}
.eval-item .first-right{
	height: 72rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-evenly;
}
.eval-item .first .name{
	font-weight: bold;
	font-size: 28rpx;
	color: #333333;
}
.eval-item .first .rate{
	display: flex;
	align-items: center;
	font-weight: bold;
	font-size: 20rpx;
	color: #FF8634;
}
.eval-item .first .rate image{
	width: 20rpx;
	height: 20rpx;
	margin-right: 4rpx;
}

.eval-item .two{
	padding-left: 96rpx;
}
.eval-item .two .rate-content{
	font-size: 28rpx;
	color: #333333;
	margin: 24rpx 0;
}
.eval-item .two .images{
	display: flex;
	align-items: center;
}
.eval-item .two .images image{
	width: 175rpx;
	height: 166rpx;
}
/* 选择第1, 4, 7...等（即每三个元素中的第一个） */
.eval-item .two .images image:nth-child(3n+1){
	border-radius: 24rpx 0rpx 0rpx 24rpx;
}
/* 选择第3, 6, 9...等（即每三个元素中的第三个） */
.eval-item .two .images image:nth-child(3n) {
   border-radius: 0rpx 24rpx 24rpx 0rpx;
}
.eval-contents .look-all{
	height: 88rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 24rpx;
	color: #999999;
}
.eval-contents .look-all image{
	width: 40rpx;
	height: 40rpx;
}
.yuyue-button{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	margin-bottom: 84rpx;
}	          
</style>
