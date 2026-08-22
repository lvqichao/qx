<template>
  <view class="container">
	 <view class="title">
	 	<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
	 	<view class="back" @click="goback" :style="{height:titleHeight + 'px'}">
	 		<view class="">
	 			<up-icon class="goback" size="24" color="#333" name="arrow-left"></up-icon>
	 		</view>
	 	</view>
	 </view>
	<!-- <view class="dingwei">
		<image :src="`${baseimg}/ding.png`" mode=""></image>
	</view> -->
   <view class="help-map">
		<map
			  id="map"
			  :longitude="longitude"
			  :latitude="latitude"
			  scale="14"
			  :markers="markers"
			  show-location
			  :show-compass="showCompass" 
			  style="width: 100%; height: 825rpx;"
			></map>
   </view>
		
		
    <view class="form-container">
		<view class="top">
			<div class="tixing">
				<view class="left">
					<image :src="`${baseimg}/lingdang.png`" mode=""></image>
				</view>
				<view class="right">
					<view class="qishou">
						救援正在赶来
					</view>
					<text>请耐心等待</text>
					<!-- <text>感谢您耐心等待，若情况有变，可在<text class="time">14:23</text>
					前免费取消</text> -->
				</view>
			</div>
			<view class="shifu" v-if="currentOrder.state==0">
				<view class="">
					待接单
				</view>
				<view class="default">
					<text>故障类型：</text>
					{{currentOrder?.text}}
				</view>
				<view class=""><text>服务类型：</text>{{serviceTypes.find(item => item.id === currentOrder?.type)?.name}}</view>
				<view class="">
					请等待。。。
				</view>
			</view>
			<view class="shifu" v-if="currentOrder.state==1">
				待支付。。。
			</view>
			<!-- <div class="shifu" v-if="currentOrder.state==2">
				<div class="fir">
					<div class="left">
						<view class="chepai">浙MJH000</view>
						<text>店铺名称:宏泰汽修中心</text>
					</div>
					<view class="right">
						<image :src="`${baseimg}/che.png`" mode=""></image>
					</view>
				</div>
				<div class="bott">
					<image class="touxiang" :src="`${baseimg}/news5.png`" mode=""></image>
					<view class="right">
						<view class="name">
							骑小帮·张师傅
						</view>
						<view class="pingfen">
							<image :src="`${baseimg}/xing.png`" mode=""></image>
							<text>5.0</text>
						</view>
					</view>
				</div>
				<view class="choose">
					<view class="chooseOne">
						<image :src="`${baseimg}/phone.png`" mode=""></image>
						<text>打电话</text>
					</view>
					<view class="chooseOne">
						<image :src="`${baseimg}/jiu.png`" mode=""></image>
						<text>取消订单</text>
					</view>
					<view class="chooseOne">
						<image :src="`${baseimg}/jiu.png`" mode=""></image>
						<text>联系客服</text>
					</view>
					<view class="chooseOne">
						<image :src="`${baseimg}/nav.png`" mode=""></image>
						<text>行程分享</text>
					</view>
				</view>
			</div> -->
		</view>
    </view>
  </view>
</template>

<script setup>
import {ref,onMounted} from 'vue'
import {baseimg} from "../../config/config"
import {onReady,onLoad} from '@dcloudio/uni-app'
import { serviceInfo ,ownOrder} from '../../service/sys/service';
import customNavBar  from '../../navbar/customNavBar'; // 引入工具函数

const userInfo = ref()
//地图
let longitude = ref(34.7085);
let latitude = ref(113.6459);
let locationInfo =ref(null);
let showCompass = ref(true)
const {titleHeight,whiteHeight} = customNavBar()
const currentAddress = ref()
const currentOrder = ref({})
const serviceTypes = ref([{id:1,name:"道路救援"},{id:2,name:"预约上门"}])
const apiKey = ref('1540f45fa8f53adf0de36326b03d9641'); // 替换为你的高德地图 API Key
let markers = ref([{
	id: 1,
	latitude:113.6459,
	longitude:34.7085,
	// iconPath:`${baseimg}/biaodian2.png`, // 必须设置图标路径
	// with:20,
	// height:30
}]);
function findClosestByTime(list,timeKey = "addtime",) {
  const now = Date.now(); //时间戳
  // 过滤掉无效数据（add-time 不存在或格式错误）
  console.log(list);
  const validList = list.filter(item => item["addtime"]);
  // 找到与当前时间距离最近的对象
  const closestItem = validList.reduce((closest, current) => {
    const currentTime = new Date(current["addtime"].replace(/-/g, '/').replace('T', ' ').split('.')[0]).getTime();
    const closestTime = closest ? new Date(closest["addtime"].replace(/-/g, '/').replace('T', ' ').split('.')[0]).getTime() : Infinity;
    const currentDiff = Math.abs(currentTime - now);
    const closestDiff = Math.abs(closestTime - now);
    return currentDiff < closestDiff ? current : closest;
  }, null);

  return closestItem;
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
const orderLists = async()=>{
	const res = await ownOrder({
		userid:userInfo.value.id,
		identity:1
	})
	if(res.data.code == "200"){
		console.log("发布过的服务订单",res);
		const orderlists = res.data.data
		currentOrder.value = findClosestByTime(orderlists,"addtime")
		console.log("currentOrder",currentOrder.value);
	}
}
const goback = ()=>{
	console.log("1");
	 // 返回上一页
	  uni.switchTab({
	  	url:"/pages/help/index"
	  })
}

// const getCurrentLocation = ()=>{
// 	uni.getLocation({
// 	  type: 'wgs84', // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
// 	  success: (res) => {
// 		// console.log(res);
// 		latitude.value = res.latitude;
// 		longitude.value = res.longitude;
// 		// markers.value = [
// 		// 	{
// 		// 		id: 1,
// 		// 		latitude: res.latitude,
// 		// 		longitude: res.longitude,
// 		// 		// iconPath:`${baseimg}/biaodian2.png`,
// 		// 		// iconPath:`${baseimg}/biaodian2.png`,
// 		// 		// with:20,
// 		// 		// height:30
// 		// 	}
// 		// ]
// 		const reverseGeocode = ()=>{
// 			 // console.log("逆",longitude.value,latitude.value);  //逆 113.650915 34.710065
// 		     const url = `https://restapi.amap.com/v3/geocode/regeo?output=json&location=${longitude.value},${latitude.value}&key=${apiKey.value}`;
// 		     uni.request({
// 		       url: url,
// 		       method: 'GET',
// 		       success: (res) => {
// 		         if (res.data.status === '1' && res.data.info === 'OK') {
// 		           // 成功获取地址信息
// 		           const formattedAddress = res.data.regeocode.formatted_address;
// 		           currentAddress.value = formattedAddress;
// 		           console.log('具体地址：', formattedAddress);
// 		         } else {
// 		           console.error('逆地理编码失败：', res.data);
// 		           uni.showToast({
// 		             title: '获取地址失败，请稍后重试',
// 		             icon: 'none'
// 		           });
// 		         }
// 		       },
// 		       fail: (err) => {
// 		         console.error('请求失败：', err);
// 		         uni.showToast({
// 		           title: '网络错误，请检查网络连接',
// 		           icon: 'none'
// 		         });
// 		       }
// 		     });
// 		   }
// 		reverseGeocode()
// 	    console.log('当前位置的经度：', res.longitude);
// 	    console.log('当前位置的纬度：', res.latitude);
// 	  },
// 	  fail: (err) => {
// 	    console.error('获取位置失败：', err);
// 	  }
// 	});
// }
onLoad((options)=>{
	markers.value = JSON.parse(decodeURIComponent(options.markers))._value;
	latitude.value = markers.value[0].latitude;
	longitude.value = markers.value[0].longitude;
	console.log(markers.value[0].latitude,markers.value[0].longitude);
	console.log(options,markers.value,latitude.value,longitude.value);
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
			// getCurrentLocation()
			orderLists()
		}else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
</script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  min-height: 100vh; 
  position: relative;
  overflow: auto;
  background-color: #f2f4f5;
}
.title{
	position: absolute;
	top: 0;
	left: 0;
	background-color: transparent;
	z-index: 100;
}
.back{
	width: 100vw;
	display: flex;
	align-items: center;
	justify-content: flex-start;
	padding-left: 2vw;
}
.back view{
	background-color: #FFFFFF;
	width: 55rpx;
	height: 55rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}
.dingwei{
	width: 72rpx;
	height: 72rpx;
	position: absolute;
	top: 402rpx;
	right: 32rpx;
	z-index: 100;
}
.dingwei image{
	width: 72rpx;
	height: 72rpx;
}
.goback image{
	width: 36rpx;
	height: 36rpx;
}
.help-map{
	width: 750rpx;
	height: 825rpx;
	overflow: hidden;
	position: absolute;
	z-index: 1;
	
}
#map{
	width: 750rpx;
	height: 825rpx !important;
	overflow: auto;
}
.form-container{
	position: absolute;
	top: 628rpx;
	left: 0;
	margin-bottom: 100px;
	z-index:10
}
/* .form-container {
	width: 750rpx;
	height: 600rpx;
	background-color: #fff;
	border-radius: 24rpx 24rpx 0rpx 0rpx; 
	padding-left:32rpx;
	padding-top: 24rpx;
	box-sizing: border-box;
	/* position: absolute;
	top: 652rpx;
	left: 0; */
	 /* background: linear-gradient( 180deg, #FFEFE3 0%, rgba(255,255,255,0) 100%); */
	 /* border-radius: 24rpx 24rpx 0rpx 0rpx; */
/* } */
.form-container .top{
	width: 750rpx;
	height: 336rpx;
	padding-left:32rpx;
	padding-top: 24rpx;
	box-sizing: border-box;
	background: linear-gradient( 180deg, #FFEFE3 0%, rgba(255,255,255) 100%);
	border-radius: 24rpx 24rpx 0rpx 0rpx;
}
.tixing{
	display: flex;
	align-items: center;
}
.form-container .top image{
	width: 56rpx;
	height: 56rpx;
	margin-right: 8rpx;
}
.form-container .top .right .qishou{
	font-size: 30rpx;
	color: #000;
	font-weight: 500;
}
.form-container .top .right text{
	font-size: 24rpx;
	color: #999999;
}
.form-container .top .right .time{
	color: #f6cc8f;
}
.shifu{
	width: 686rpx;
	height: 424rpx;
	margin-top: 24rpx;
	background: #FFFFFF;
	padding: 30rpx 32rpx;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	box-sizing: border-box;
}	
.shifu .fir{
	display: flex;
	justify-content: space-between;
	margin-bottom: 32rpx;
}
.chepai{
	font-weight: bold;
	font-size: 48rpx;
	color: #333333;
}
.shifu .left text{
	font-size: 24rpx;
	color: #999999;
}
.shifu .right image{
	width: 128rpx;
	height: 128rpx;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
}
.shifu .bott{
	display: flex;
	align-items: center;
	margin-bottom: 32rpx;
}
.shifu .touxiang{
	width: 72rpx;
	height: 72rpx;
	border-radius: 50%;
	margin-right: 16rpx;
}
.shifu .bott .name{
	font-size: 28rpx;
	color: #333333;
}
.shifu .bott .pingfen{
	display: flex;
	align-items: center;
}
.shifu .bott .pingfen image{
	width: 28rpx;
	height: 28rpx;
	font-weight: bold;
	font-size: 24rpx;
	color: #FF8634;
}
.choose{
	height: 124rpx;
	padding: 0 20rpx;
	box-sizing: border-box;
	border-top: 1px solid rgba(0,0,0,0.1);
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.choose .chooseOne{
	/* flex: 1; */
	font-size: 20rpx;
	display: flex;
	flex-direction: column;
		justify-content: center;
		align-items: center;
	
	
	color: #000000;
}
.choose image{
	width: 32rpx;
	height: 32rpx;
}
.shifu view{
	padding: 15rpx 0;
}
</style>       

