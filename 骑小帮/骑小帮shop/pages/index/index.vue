<template>
	<view class="container">
		<cc-myTabbar :tabBarShow="0"></cc-myTabbar>
		<view class="bg-1">
			<image class="" :src="`${baseimg}/bg-1.png`" mode=""></image>
		</view>
		<view class="top"  :style="{ paddingTop: (whiteHeight + titleHeight) + 'px' }">
			<view class="top-1">
				<view class="left">
					<image class="shen-map" :src="`${baseimg}/map.png`" mode=""></image>
					<text>{{currentCity}}</text>
				</view>
				<view class="right">
					<image class="r-bg" :src="`${baseimg}/shen.png`" mode=""></image>
					<view class="right-contant">
						<image class="search" :src="`${baseimg}/search.png`" mode=""></image>
						<input type="text" placeholder="搜索附近商家"/>
						<view class="search-button">
							搜索
						</view>
					</view>
				</view>
			</view>
			<view class="top-2">
				<swiper class="banner-swiper" circular autoplay indicator-dots indicator-color="rgba(255,255,255,0.6)" indicator-active-color="#F3AC40">
					<swiper-item v-for="(item,index) in homeBanners" :key="item.id || index">
						<image :src="getBannerImage(item)" mode="aspectFill" @click="toBannerProduct(item)"></image>
					</swiper-item>
				</swiper>
			</view>
		</view>
		<div class="bottom" style="margin-bottom: 50rpx;">
			<view class="tools">
				<view class="tool-item" v-for="(item,index) in tools" :key="index"  @click="toNewPage(item.url)">
					<image :src="item.icon" mode=""></image>
					<text>{{item.text}}</text>
				</view>
			</view>
			<view class="tools-2">
				<image v-for="(item,index) in manners" :key="index"  :src="item.img" mode="" @click="toUrl(item)"></image>
			</view>
			<view class="near-shangjia">
				<view class="top">
					<view class="left">附近商家</view>
					<view class="right" @click="lookall">查看全部
						<image :src="`${baseimg}/more.png`" mode=""></image>
					</view>
				</view>
				<view class="shangjias">
					<view class="shangjia" v-for="(item,index) in shangjialists.slice(0,15)" :key="index"  @click="toDetail(item.id)">
						<view class="shangjia-top">
							<view class="left">
								<image :src="item.logo_img" mode="aspectFill"></image>
							</view>
							<view class="right">
								<text class="title">{{item.shop_name}}</text>
								<view class="pingjia">
									<image :src="`${baseimg}/xing.png`" mode=""></image>
									<!-- <text>评价</text> -->
									<text>5.0</text>
									<view class="">n条评价</view>
								</view>
								<view class="service">
									<view class="left">
										<view v-for="(serviceItem, sIndex) in item.tag" :key="sIndex" 
												  :style="{ color:'#F3AC40' , background: 'rgba(243,172,64,0.1)' }">
											  {{ serviceItem }}
										</view>	
											<!-- <text v-if="item.tag && item.tag.length > 5"
											     >
											  ...
											</text> -->
									</view>
								</view>
							</view>
							<view class="distance">
								{{
								   item.distance < 1
								     ? (item.distance * 1000).toFixed(0) + 'm'
								     : item.distance.toFixed(1) + 'km'
								 }}
								<!-- <image :src="`${baseimg}/distance.png`" mode=""></image> -->
								<!-- <view class="">
									{{item.distance.toFixed(1)}}km
								</view> -->
							</view>
						</view>
						<view class="location">
							<image :src="`${baseimg}/local.png`" mode=""></image>
							<text>{{item.city}}{{item.place}}</text>
						</view>
					</view>
					<view class="nomore" v-if="shangjialists.length<=15">没有更多了</view>
					<view class="nomore" v-else  @click="lookall">
						<view class="right">查看全部</view>
						<image :src="`${baseimg}/more.png`" mode=""></image>
						
					</view>
				</view>
			</view>
		</div>
		 <view 
		     class="draggable-float-btn"
		     :style="{top: positionY + 'px', right:'-5rpx'}"
		     @touchstart="onTouchStart"
		     @touchmove.stop.prevent="onTouchMove"
		     @touchend="onTouchEnd"
		     @click="handleClick"
		   >
		     <image src="/static/images/publish.png" mode="aspectFit"></image>
			 <text class="order-badge" v-if="ordercount>0">{{ordercount}}</text>
		   </view>
	</view>
</template>

<script setup>
import {ref,onMounted} from 'vue'
import { onPullDownRefresh, onLoad,onShow } from '@dcloudio/uni-app';
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
// import { definePageConfig } from 'uni'
import {onReady} from '@dcloudio/uni-app'
import {baseimg,apiKey} from "../../config/config"
import customNavBar  from '../../navbar/customNavBar';
import {shoplist,bannerList} from "../../service/sys/shop"
import { requireLogin } from "../../utils/auth"

import AMapWX from '../../static/libs/amap-wx.130'
const userInfo = ref()
const longitude = ref()
const latitude = ref()
const shangjialists = ref([])
const currentCity = ref()
const homeBanners = ref([{ banner_img: `${baseimg}/wash.png` }])


const positionX = ref(uni.getSystemInfoSync().windowWidth - 60);
const positionY = ref(300);
const startX = ref(0);
const startY = ref(0);
const isMoving = ref(false);
const ordercount = ref(0)
// definePageConfig({
//   onShareAppMessage() {
//     return {
//       title: '骑小帮商家端',      // 必填
//       path: '/pages/index/index',  // 默认当前页面
//       // imageUrl: '/static/share.jpg' // 自定义分享图（可选）
//     }
//   },
//   onShareTimeline() {  // 分享到朋友圈（需基础库2.11.3+）
//     return {
//       title: '骑小帮商家端',
//       // query: 'from=timeline'  // 自定义参数
//     }
//   }
// })

onShareAppMessage(() => {
  return {
    title: '骑小帮商家端',
    path: '/pages/index/index'
  }
})

onShareTimeline(() => {
  return {
    title: '骑小帮商家端'
  }
})
onShow(()=>{
	ordercount.value = parseInt(uni.getStorageSync('ordercount'));
	console.log(uni.getStorageSync('ordercount'),ordercount.value);
})
// 页面加载时获取用户信息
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
		getCurrentLocation()
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
const {titleHeight,whiteHeight} = customNavBar()

let tools = ref([
	{
		icon:`${baseimg}/jingxuan.png`,
		text:"精选商城",
		url:"/pages/index/jingshop"
	},
	{
		icon:`${baseimg}/zuche.png`,
		text:"租车服务",
		url:"/pages/index/zucheservice"
	},
	{
		icon:`${baseimg}/linggong.png`,
		text:"零工之家",
		url:"/pages/index/linggonghome"
	},
	
])
let manners = ref([
	{
		text:"充电",
		img:`${baseimg}/chongdian.png`,
		url:""
	},
	{
		text:"换电",
		img:`${baseimg}/huandian.png`,
		url:""
	},
	{
		text:"商家入驻",
		img:`${baseimg}/shangru.png`,
		url:"/pages/my/shangjiaruzhu"
	},
])
// 获取用户当前经纬度
const getCurrentLocation = ()=>{
	uni.getLocation({
	  type: 'gcj02', // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
	  success: (res) => {
		latitude.value = res.latitude;
		longitude.value = res.longitude;
	    // console.log('当前位置的经度：', res.longitude);
	    // console.log('当前位置的纬度：', res.latitude);
		getshoplist()
		const amap = new AMapWX({
		    key: apiKey, // 👈 这里填高德小程序Key
		});
		console.log("amap",amap);
		amap.getRegeo({
		    location: `${longitude.value},${latitude.value}`,
		    success: (res) => {
		      if (res[0] && res[0].regeocodeData) {
				  console.log("ress",res);
		        const addressComponent = res[0].regeocodeData.addressComponent;
				const availableCity =
					(typeof addressComponent.city === 'string' && addressComponent.city) ||
					addressComponent.province ||
					addressComponent.district ||
					'';
		        currentCity.value = availableCity.replace(/市$/, '');
				getBannerList()
		      } else {
		        uni.showToast({
		          title: '获取地址失败',
		          icon: 'none',
		        });
		      }
		    },
		    fail: (err) => {
		      console.error('逆地理编码失败：', err);
		      uni.showToast({
		        title: '获取地址失败，请稍后重试',
		        icon: 'none',
		      });
		    },
		  });
		
		},fail: (err) => {
		      console.error('获取位置失败：', err);
		    },

		      // 使用高德地图小程序SDK进行逆地理编码
	  
	});
}
// 首页轮播图
const getBannerList = async()=>{
	if (!currentCity.value) return
	const res = await bannerList({
		city: currentCity.value
	})
	if(res.data.code=="200"){
		const banners = Array.isArray(res.data.data) ? res.data.data : []
		const validBanners = banners.filter(item => getBannerImage(item))
		if (validBanners.length) {
			homeBanners.value = validBanners
		}
	}
}
// 商户列表
const getshoplist = async()=>{
	const res = await shoplist({
		longitude:longitude.value,
		latitude:latitude.value
	})
	if(res.data.code=="200"){
		// console.log("商户列表",res);
		shangjialists.value = res.data.data.sort((a, b) => {
		     return a.distance - b.distance;
		   });
	}
}
// 隐藏原生tabbar            
onReady(()=>{
	uni.hideTabBar()
})
const toNewPage=(url)=>{
	uni.navigateTo({
		url:url
	})
}
const getBannerImage = (item)=>{
	return item?.banner_img || item?.img || item?.image || item?.url || item?.pic || item?.picture || ''
}
const toBannerProduct = (item)=>{
	const productid = item?.product_id || item?.productid || item?.productId
	if (!productid) return
	uni.navigateTo({
		url:`/pages/index/productdetails?productid=${productid}`
	})
}
const toUrl = async (item) => {
	if (!item.url) return
	if (item.text === "商家入驻") {
		const isLogin = await requireLogin()
		if (!isLogin) return
	}
	uni.navigateTo({ url: item.url })
}
// onLoad(() => {
//   // 调试用：强制触发下拉刷新
//   uni.startPullDownRefresh({
//     success: () => console.log('手动触发成功'),
//     fail: (err) => console.log('手动触发失败', err)
//   });
// });
// 下拉刷新事件
onPullDownRefresh(async () => {
  console.log("下拉刷新触发");
  try {
    await getCurrentLocation();
    uni.showToast({ title: '刷新成功', icon: 'none' });
  } catch (err) {
    uni.showToast({ title: '刷新失败: ' + err.message, icon: 'none' });
  } finally {
    uni.stopPullDownRefresh();
  }
});  
const toDetail = (id)=>{
	uni.navigateTo({
		url:`/pages/index/shangjiaDetail?shopid=${id}`
	})
}

const onTouchStart = (e) => {
	e.preventDefault(); // ✨ 关键修复：阻止页面滚动
	e.stopPropagation(); // 阻止事件冒泡
  startX.value = e.touches[0].clientX;
  startY.value = e.touches[0].clientY;
};

const onTouchMove = (e) => {
  isMoving.value = true;
  const moveX = e.touches[0].clientX - startX.value;
  const moveY = e.touches[0].clientY - startY.value;
  positionX.value += moveX;
  positionY.value += moveY;
  
  // 边界检测
  const windowWidth = uni.getSystemInfoSync().windowWidth;
  const windowHeight = uni.getSystemInfoSync().windowHeight;
  
  positionX.value = Math.max(0, Math.min(positionX.value, windowWidth - 60));
  positionY.value = Math.max(0, Math.min(positionY.value, windowHeight - 60));
  
  startX.value = e.touches[0].clientX;
  startY.value = e.touches[0].clientY;
};

const onTouchEnd = () => {
  setTimeout(() => {
    isMoving.value = false;
  }, 200);
};

const handleClick = async () => {
  if (!isMoving.value) {
    const isLogin = await requireLogin()
    if (!isLogin) return
    uni.navigateTo({
      url: '/pages/my/order/order?entry=home'
    })
  }
};



const toggleMenu = () => {
  isBouncing.value = true;
  setTimeout(() => {
    isBouncing.value = false;
  }, 500);
  showMenu.value = !showMenu.value;
};

const handleSubClick = (type) => {
  console.log('点击子按钮', type);
  showMenu.value = false;
  // 具体业务逻辑...
};
const lookall = ()=>{
	uni.navigateTo({
		url:"/pages/index/yuyueshangmen"
	})
}
</script>

<style scoped>
.container{
	width:750rpx ;
	background-color: #f6f6f6;
	min-height: 100vh;
	overflow: visible !important; /* 临时添加调试 */
	position: relative;
	padding-bottom: 120rpx;
	box-sizing: border-box;
}
.top{
	position: relative;
	/* padding-top: 120rpx; */
}
.bg-1{
	width: 750rpx;
	height: 516rpx;
	position: absolute;
	top: 0;
	left: 0;
	z-index: 0;
}  
.bg-1 image{
	width: 750rpx;
	height: 516rpx;
}
.top-1{
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 0 32rpx;
	position: relative;
	top: 0;
	z-index: 2;
}
 .top-1 .left{
	 width: 136rpx;
	 height: 64rpx; 
	 overflow: hidden;
	 border-radius: 200rpx;
	 background: linear-gradient( 90deg, #FFFFFF 0%, rgba(255,255,255,0.5) 100%);
	 font-weight: bold;
	 font-size: 28rpx;
	 color: #4D5D77;
	 line-height: 64rpx;
	 display: flex;
	align-items: center;
 }
  .top-1 .left text{
	  display: inline-block;
	  width:60rpx ;
	  height: 64rpx;
	  text-align: center;
	  overflow-x: hidden;
	  /* line-height: 64rpx; */
  }
 .shen-map{
	 width: 48rpx;
	 height: 48rpx;
	 margin:0 8rpx;
 }
.top-1 .right{
	width: 526rpx;
	height: 64rpx;
	position: relative;
}
.top-1 .right .r-bg{
	width: 526rpx;
	height: 64rpx;
	position: absolute;
	z-index: -1;
}
.top-1 .right-contant{
	width: 526rpx;
	height: 64rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	/* padding: 0 4rpx 0 24rpx; */
}
.top-1 .right-contant .search{
	width: 40rpx;
	height: 40rpx;
	margin-right: 16rpx;
	margin-left: 24rpx;
}
.top-1 .right-contant input{
	font-size: 24rpx;
	width: 345rpx;
}
.search-button{
	width: 104rpx;
	height: 56rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 28rpx;
	color: #FFFFFF;
	line-height: 56rpx;
	text-align: center;
	margin-right: 4rpx;
}
.top-2 .banner-swiper,
.top-2 image{
	width: 686rpx;
	height: 292rpx;
	margin: 32rpx;
	position: relative;
	z-index: 100;
	border-radius: 24rpx;
	overflow: hidden;
}
.top-2 .banner-swiper image{
	width: 686rpx;
	height: 292rpx;
	margin: 0;
	border-radius: 24rpx;
}
.top-2 swiper-item{
	border-radius: 24rpx;
	overflow: hidden;
}
.tools{
	display: flex;
	align-items: center;
	justify-content: space-evenly;
}
.tool-item{
	display: flex;
	flex-direction: column;
	align-items: center;
}
.tool-item image{
	width: 88rpx;
	height: 88rpx;
	margin-bottom: 16rpx;
}
.tool-item text{
	font-size: 28rpx;
	color: #333333;
}
.tools-2{
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 32rpx;
}
.tools-2 image{
	width: 220rpx;
	height: 104rpx;
}
.near-shangjia .top{
	width: 686rpx;
	height: 60rpx;
	display: flex;
	justify-content: space-between;
	padding: 0 32rpx;
}
.near-shangjia .top .left{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	line-height: 32rpx;
	display: flex;
	align-items: center;
}
.near-shangjia .top .left::before{
	content: "";
	display: inline-block; /* 确保伪元素以块级元素形式渲染 */
	width: 0rpx;
	height: 24rpx;
	border-radius: 10rpx;
	border: 8rpx solid #F3AC40;
	background-color: #F3AC40;
	margin-right: 16rpx;
}
.near-shangjia .top .right{
	display: flex;
	align-items: center;
	font-size: 24rpx;
	color: #999999;
	line-height: 24rpx;
	text-align: center;
}
.near-shangjia .top .right image{
	width: 40rpx;
	height: 40rpx;
}
.shangjias{
	padding: 0 32rpx;
}
.shangjia{
	width: 686rpx;
	height: 266rpx;
	background-color: #fff;
	padding: 24rpx;
	border-radius: 24rpx;
	margin-bottom: 24rpx;
	box-sizing: border-box;
}
.shangjia-top{
	height: 180rpx;
	display: flex;
	position: relative;
	border-bottom: 1px solid rgba(0,0,0,0.1);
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
	justify-content: space-between;
	padding-bottom: 10rpx;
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
	/* display: flex;
	flex-wrap: wrap;
	align-items: flex-end; */
	width: 480rpx;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}
.shangjia-top .right .service .left view{
	padding: 0 10rpx;
	font-weight: 500;
	font-size: 24rpx;
	text-align: center;
	border-radius: 8rpx;
	margin-right: 8rpx;
	display: inline-block;
}
.shangjia-top .right .service .left text{
	font-size: 24rpx;
	color: #FF8634;
	display: inline-block;
}
.distance{
	width: 136rpx;
	height: 58rpx;
	border: 2px solid #f0f0f0;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	position: absolute;
	top: 0;
	right: 0;
	font-weight: 500;
	font-size: 24rpx;
	color: #999999;
}
/* .distance image{
	width: 20rpx;
	height: 20rpx;
	margin:0 10rpx 0 24rpx;
}
.distance view{
	font-weight: 500;
	font-size: 24rpx;
	color: #999999;
} */
.shangjia .location{
	width: 100%;
	height: 82rpx;
	line-height: 82rpx;
	font-size: 24rpx;
	color: #333333;
	display: flex;
	align-items: center;
}
.shangjia .location text{
	display: block;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 1;
}
.shangjia .location image{
	width: 28rpx;
	height: 28rpx;
	margin-right: 4rpx;
}
.draggable-float-btn {
  position: fixed;
  width: 80rpx;
  height: 80rpx;
  border-radius: 50rpx 0 0 50rpx;
  background: #F3AC40;
  box-shadow: 0 4rpx 16rpx rgba(7, 193, 96, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
   /* position: relative; */
}

.draggable-float-btn image {
  width: 80rpx;
  height: 80rpx;
}
.order-badge {
  position: absolute;
  top: -10rpx;    /* 调整到按钮外上部 */
  left: -10rpx;   /* 调整到按钮外右部 */
  min-width: 36rpx;
  height: 36rpx;
  line-height: 36rpx;
  background: #F3AC40;
  color: #fff;
  border-radius: 50%;
  font-size: 24rpx;
  text-align: center;
  /* 数字很小的时候保持圆形 */
  padding: 0 6rpx;
  /* 可选：添加白色边框增强可视性 */
  border: 2rpx solid white;
}
.nomore{
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 24rpx;
	color: #999999;
}
.nomore image{
	width: 40rpx;
	height: 40rpx;
	
}
</style>
