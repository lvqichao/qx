<template>
	<view class="container">
		<view class="head">
			<view class="shangjia-top">
				<view class="left">
					<image :src="shangjiadetails?.logo_img" mode="aspectFill"></image>
				</view>
				<view class="right">
					<text class="title">{{shangjiadetails?.shop_name}}</text>
					<view class="pingjia">
						<image :src="`${baseimg}/xing.png`" mode=""></image>
						<text>5.0</text>
						<view class="">{{reviewLists.length}}条评价</view>
					</view>
					<view class="service">
						<view class="left">
							<view v-for="(serviceItem, sIndex) in shangjiadetails?.tag" :key="sIndex" 
									  :style="{ color:'#F3AC40' , background: 'rgba(243,172,64,0.1)' }">
								  {{ serviceItem }}
							</view>									
						</view>
					</view>
				</view>
			</view>
			<view class="time">
				<view class="ying-t">
					营业时间 {{shangjiadetails?.service_time}}
				</view>
			</view>
			
			<view class="location">
				<view class="left">
					<view class="loca">
						<image  :src="`${baseimg}/local.png`" mode=""></image>
						<text>{{shangjiadetails?.city}}{{shangjiadetails?.place}}</text>
					</view>
					<view class="juli">
						距你
						 {{
						    shangjiadetails?.distance < 1
						      ? (shangjiadetails?.distance * 1000).toFixed(0) + 'm'
						      : shangjiadetails?.distance.toFixed(1) + 'km'
						  }}
					</view>
				</view>
				<view class="right">
					<view class="dao" @click="openNavigation">
						<image  :src="`${baseimg}/nav.png`" mode=""></image>
						<view class="">
							导航
						</view>
					</view>
					<view class="dao" @click="makePhone">
						<image  :src="`${baseimg}/phone.png`" mode=""></image>
						<view class="">
							电话
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="recommend total">
			<view class="top">
				<view class="left">店内推荐</view>
				<view class="right">查看全部
					<image  :src="`${baseimg}/more.png`" mode=""></image>
				</view>
			</view>
			
			<view class="all-rec">
				<view class="let-card" v-for="(item,index) in productLists" :key="`product-${item.id || index}`" @click="toProductDetail(item.id)">
					<image class="let-img" :src="getProductImage(item)" mode="aspectFill"></image>
					<view class="let-info">
						<text class="let-name">{{item.name}}</text>
						<view class="let-price">￥{{item.price}}</view>
						<view class="shop-row">
							<view class="left">
								<image :src="shangjiadetails?.logo_img" mode="aspectFill"></image>
								<text>{{shangjiadetails?.shop_name}}</text>
							</view>
						</view>
					</view>
				</view>
				<view class="let-card" v-for="(item,index) in letLists" :key="`let-${item.id || index}`" @click="toLetDetail(item.id)">
					<view class="let-status">可出租</view>
					<image class="let-img" :src="getLetImage(item)" mode="aspectFill"></image>
					<view class="let-info">
						<text class="let-name">{{item.name}}</text>
						<view class="let-price">￥{{item.price}}</view>
						<view class="shop-row">
							<view class="left">
								<image :src="shangjiadetails?.logo_img" mode="aspectFill"></image>
								<text>{{shangjiadetails?.shop_name}}</text>
							</view>
						</view>
					</view>
				</view>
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
				<view class="eval-item" v-for="(item,index) in reviewLists.slice(0, 3)" :key="index" >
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
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"
import {onLoad,onShow} from "@dcloudio/uni-app"
import {baseimg} from "../../config/config"
import {shopInfo} from "../../service/sys/shop"
import {ownList} from "../../service/sys/let"
import {reviewIndex} from "../../service/sys/review"
import {getuserInfo} from "../../service/sys/user"
 
const shopid = ref()
const hasLoadedShopGoods = ref(false)
const longitude = ref()
const latitude = ref()
const longitudeS = ref()
const latitudeS = ref()
const shangjiadetails = ref()
const productLists = ref([])
const letLists = ref([])
const reviewLists = ref([])
const reviewuser = ref()
const getreviews = async()=>{
	const res = await reviewIndex({
		type:1,
		masterid:shopid.value
	})
	if(res.data.code=="200"){
		console.log("评论列表",res.data.data);
		reviewLists.value = res.data.data
		// getuser(res.data.data[0].userid)
	}
}
const lookAllReview = ()=>{
	uni.navigateTo({
		url:`/pages/index/allReview?masterid=${shopid.value}&who=shop`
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
// 获取用户当前经纬度
const getCurrentLocation = ()=>{
	uni.getLocation({
	  type: 'gcj02', // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
	  success: (res) => {
		console.log(res);
		latitude.value = res.latitude;
		longitude.value = res.longitude;
	    console.log('当前位置的经度：', res.longitude);
	    console.log('当前位置的纬度：', res.latitude);
		getshopinfo()
	  },
	  fail: (err) => {
	    console.error('获取位置失败：', err);
	  }
	});
}
// 获取商家详情
const getshopinfo = async()=>{
	const res = await shopInfo({
		shopid:shopid.value,
		longitude:longitude.value,
		latitude:latitude.value
	})
	if(res.data.code=="200"){
		shangjiadetails.value = res.data.data
		console.log("商家详情",shangjiadetails.value);
		longitudeS.value = parseFloat(shangjiadetails.value.longitude)
		latitudeS.value = parseFloat(shangjiadetails.value.latitude)
	}
}
const openNavigation = ()=>{
	console.log("open");
      uni.openLocation({
       latitude:latitudeS.value,
       longitude:longitudeS.value,
        name: shangjiadetails.value.shop_name,
        address:shangjiadetails.value.place,
        scale: 18, // 缩放比例
      });
}
// 获取商家发布过的推荐列表
const shopLetList = async() => {
	if (!shopid.value) return
	const res = await ownList({
		shopid:shopid.value
	})
	if(res.data.code=="200"){
		const data = res.data.data || {}
		const lets = Array.isArray(data.lets) ? data.lets : []
		const products = Array.isArray(data.products) ? data.products : []
		letLists.value = lets.filter(item => item.state == 0)
		productLists.value = products.filter(item => item.sale == 1)
		console.log("该商家的租车列表",letLists.value);
		console.log("该商家的商品列表",productLists.value);
	}
}
const loadShopGoods = () => {
	if (!shopid.value) return
	hasLoadedShopGoods.value = true
	shopLetList()
}
const getProductImage = (item)=>{
	if (Array.isArray(item.face_imgs)) return item.face_imgs[0] || ''
	return item.face_imgs || item.small_img || item.img || ''
}
const getLetImage = (item)=>{
	if (Array.isArray(item.img)) return item.img[0] || ''
	return item.img || ''
}
const toProductDetail = (id)=>{
	uni.navigateTo({
		url: `/pages/index/productdetails?productid=${id}`
	})
}
const toLetDetail = (id)=>{
	uni.navigateTo({
		url: `/pages/index/goodsdetails?letid=${id}`
	})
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
const makePhone = ()=>{
	uni.makePhoneCall({
		phoneNumber:shangjiadetails.value.contact_phone
	})
}
onLoad((options)=>{
	shopid.value = options.shopid
	loadShopGoods()
	getreviews()
})
onShow(() => {
	if (shopid.value && !hasLoadedShopGoods.value) {
		loadShopGoods()
	}
})
onMounted(()=>{
	getCurrentLocation()
})
</script>

<style scoped>
.container{
	width: 750rpx;
	min-height: 100vh;
	background-color: #f6f6f6;
	padding: 24rpx 32rpx;
	box-sizing: border-box;
} 
.head{
	width: 686rpx;
	/* height: 378rpx; */
	background-color: #fff;
	padding: 24rpx;
	border-radius: 24rpx;
	margin-bottom: 24rpx;
	box-sizing: border-box;
	margin-bottom: 16rpx;
}
.shangjia-top{
	display: flex;
	position: relative;
	/* border-bottom: 1px solid rgba(0,0,0,0.1); */
}
.shangjia-top .left image{
	width: 136rpx;
	height:136rpx;
	margin-right:16rpx;
	border-radius: 20rpx;
}
.shangjia-top .right{
	display: flex;
	flex-direction: column;
	align-items: start;
}
.shangjia-top .right .title{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	line-height: 38rpx;
}
.shangjia-top .right .pingjia{
	font-size: 24rpx;
	line-height: 24rpx;
	display: flex;
	align-items: center;
	color: #999999;
	margin: 10rpx 0 10rpx 0;
}
.shangjia-top .right .pingjia image{
	width: 28rpx;
	height: 28rpx;
	margin-right: 8rpx;
}
.shangjia-top .right .pingjia text{
	font-weight: bold;
	font-size: 24rpx;
	color: #FF8634;
	line-height: 28rpx;
	margin-right: 24rpx;
}
.shangjia-top .right .service{
	display: flex;
	width: 480rpx;
	align-items: center;
	justify-content: space-between;
}
.shangjia-top .right .service .left{
	display: flex;
	flex-wrap: wrap;
	height: 30rpx;
}
.shangjia-top .right .service .left view{
	padding: 0 10rpx;
	font-weight: 500;
	font-size: 24rpx;
	line-height: 34rpx;
	text-align: center;
	border-radius: 8rpx;
	margin-right: 8rpx;
	margin-bottom: 8rpx;
} 
.time{
	padding: 22rpx 0;
	font-size: 24rpx;
	color: #333333;
	display: flex;
	align-items: center;
	justify-content: flex-start;
	border-bottom: 1px solid rgba(0, 0, 0, 0.1);
} 
.time .ying-t{
	margin-right: 72rpx;
}
.location{
	width: 100%;
	height: 122rpx;
	font-size: 24rpx;
	color: #333333;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-top: 10rpx;
	box-sizing: border-box;
}
.location .left .loca{
	display: flex;
	align-items: center;
}
.location .left .loca image{
	width: 28rpx;
	height: 28rpx;
	margin-right: 4rpx;
}
.location .left .loca text{
	width: 425rpx;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}
.location .juli{
	font-size: 24rpx;
	color: #999999;
	margin-top: 16rpx;
}
.location .right{
	display: flex;
	align-items: center;
	justify-content: space-around;
	width: 150rpx;
}
.location .right .dao{
	/* margin-right: 32rpx; */
	font-size: 20rpx;
	color: #333333;
	display: flex;
	flex-direction: column;
	align-items: center;
}
.location .right image{
	width: 48rpx;
	height: 48rpx;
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
.all-rec{
	display: flex;
	flex-wrap: wrap;
	align-content: center;
	justify-content: space-between;
}
.product-card,
.let-card{
	width: 332rpx;
	background: #FFFFFF;
	margin-bottom: 16rpx;
	border-radius: 24rpx;
	overflow: hidden;
	position: relative;
}
.product-img,
.let-img{
	width: 332rpx;
	height: 332rpx;
	display: block;
	background-color: #f5f5f5;
}
.product-info,
.let-info{
	width: 100%;
	padding: 14rpx 16rpx 0;
	box-sizing: border-box;
}
.product-name,
.let-name{
	font-size: 28rpx;
	color: #333333;
	line-height: 40rpx;
	word-break: break-all;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}
.product-price,
.let-price{
	font-weight: bold;
	font-size: 36rpx;
	color: #F3AC40;
	line-height: 56rpx;
}
.let-status{
	width: 96rpx;
	height: 34rpx;
	background: #F3AC40;
	border-radius: 8rpx;
	position: absolute;
	top: 16rpx;
	left: 16rpx;
	font-size: 24rpx;
	color: #FFFFFF;
	line-height: 34rpx;
	text-align: center;
	z-index: 1;
}
.shop-row{
	height: 64rpx;
	display: flex;
	align-items: center;
	border-top: 1rpx solid rgba(0, 0, 0, 0.1);
}
.shop-row .left{
	display: flex;
	align-items: center;
	min-width: 0;
}
.shop-row image{
	width: 32rpx;
	height: 32rpx;
	border-radius: 50%;
	margin-right: 8rpx;
	flex-shrink: 0;
}
.shop-row text{
	font-size: 20rpx;
	color: #333333;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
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
