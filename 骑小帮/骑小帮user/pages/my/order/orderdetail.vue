<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>订单详情</text>
		</view>
		<view class="content">
			<view class="item-bai" v-if="orderDetails.type==1">
				<view class="state state-one" v-if="orderDetails.state==0">
					<up-icon name="clock-fill" color="#F3AC40" size="30"></up-icon>
					<text>待接单</text>
				</view>
				<view class="state" v-if="orderDetails.state==1">
					<up-icon name="rmb-circle-fill" color="#F3AC40" size="30"></up-icon>
					<text>待支付</text>
				</view>
				<view class="state" v-if="orderDetails.state==2 && !orderDetails.arrivetime">
					<up-icon name="rewind-right-fill" color="#F3AC40" size="30"></up-icon>
					<text>维修人员正在赶来</text>
				</view>
				<view class="state" v-if="orderDetails.state==2 && orderDetails.arrivetime && orderDetails.user_confirm==0">
					<up-icon name="clock-fill" color="#F3AC40" size="30"></up-icon>
					<text>维修中...</text>
				</view>
				<view class="state" v-if="orderDetails.user_confirm==1">
					<up-icon name="checkmark-circle-fill" color="#2cc580" size="30"></up-icon>
					<text>已完成</text>
				</view>
				<view class="state" v-if="orderDetails.state==3">
					<up-icon name="minus-circle-fill" color="#F3AC40" size="30"></up-icon>
					<text>订单已取消</text>
				</view>
				<view class="isjiajia" v-if="orderDetails.state==0">
					加价可能更快接单
					<up-input
					   type="digit"
						v-model="jiajiaprice"
						placeholder="请输入加价金额(元)"
						inputAlign="center"
						placeholderStyle="font-size: 12px"
						border="bottom"
						maxlength="5"
						:customStyle="{ width: '200rpx' }"
					  ></up-input>
					  <text @click="addprice">点击加价</text>
				</view>
				<!-- 已接单未支付 -->
				<view class="" v-if="orderDetails.state!==0">  
					<view class="myjia" v-if="orderDetails?.price5">
						<text>加价金额</text>
						<view class="price">￥{{jiajiaprice}}</view>
					</view>
					<view class="myjia" v-if="orderDetails?.price4">
						<text>维修费</text>
						<view class="price">￥{{orderDetails.price4}}</view>
					</view>
					<view class="myjia" v-if="orderDetails?.price3">
						<text>路费</text>
						<view class="price">￥{{orderDetails.price3}}</view>
					</view>
					<view class="dingjia myjia">
						<text>预计总价</text>
						<view class="price">￥{{orderDetails.price1}}</view>
						
					</view>
				</view>
				<!-- <view class="state" v-if="orderDetails.state==2 && !orderDetails.arrivetime" >
					{{orderDetails.arrivetime ? "维修人员已到达现场" : "已支付，等待救援"}}
				</view> -->

			</view>
			
			<view class="item-bai shop-info" v-if="orderDetails.state!==0">
				<view class="left">
					<image :src="shopinformation?.logo_img" mode=""></image>
				</view>
				<view class="right">
					<view class="top">
						<text class="">{{shopinformation?.shop_name}}</text>
						<image class="shop-phone" :src="`${baseimg}/phone.png`" mode=""  @click="makePhone(shopinformation?.contact_phone)"></image>
					</view>
					<view class="bottom">
						<image class="shop-img"  :src="`${baseimg}/local.png`" mode=""></image>
						<view class="myplace">
							{{shopinformation?.place}}  
						</view>
						<!-- <text class="julime">距离我：</text> -->
						<!-- {{shopinformation?.distance >= 1000 ? `${(shopinformation?.distance/1000).toFixed(1)}km`  : `${(shopinformation?.distance/100).toFixed(1)}m` }} -->
					</view>
				</view>
			</view>
			<view class="info item-bai">
				
				<view class="service">
					<text>服务项目：</text>
					{{getServiceName(orderDetails.serviceid)}}
				</view>
				<view class="leixing">
					<text>服务类型：</text>
					{{serviceTypes.find(item => item.id === orderDetails.type)?.name}}
				</view>
				<view class="default">
					<text>故障描述：</text>
					{{orderDetails.text}}
				</view>
				<view class="place" v-if="orderDetails.type==1">
					<text>我的位置：</text>
					<view class="myplace">
						{{orderDetails.city}}{{orderDetails.place}}   
					</view>
				</view>
				<view class="time">
					<text>发布时间：</text>
					{{timeDifference(orderDetails.addtime)}}
				</view>
			</view>

			<view class="imgs item-bai">
				<text class="def-img">故障图片：</text>
				<view class="default-imgs">
					<image v-for="(item,index) in orderDetails.img" :key="index"  :src="item" mode="aspectFill" @click="previewImage(index)" @error="onOrderImageError(index, item, $event)"></image>
				</view>
			</view>
		
				<!--  -->
			<view class="help-map"  v-if="orderDetails.type==1">
				<!-- <uni-map-commen></uni-map-commen> -->
				<map
					  id="map3"
					  :longitude="riderPos.longitude"
					  :latitude="riderPos.latitude"
					  scale="14"
					  :markers="markers"
					  show-location
					  :show-compass="showCompass" 
					  :polyline="polyline"
					  style="width: 100%; height: 500rpx;"
					></map>
			</view>
			
			<view class="" v-if="orderDetails.state!==3 " >
				<view class="redpacket-row item-bai" v-if="orderDetails.state==1 && orderDetails.type==1" @click="choosePacket">
					<text class="rp-label">红包</text>
					<view class="rp-right">
						<view class="rp-text">{{ selectedPacket ? `已优惠￥${selectedPacket.amount}` : (usablePackets.length ? `${usablePackets.length}个红包可用` : "暂无可用红包") }}</view>
						<up-icon name="arrow-right" color="#999" size="14"></up-icon>
					</view>
				</view>
				<view class="cancelOrder btn btn-cancel" v-if="orderDetails.state==1 && orderDetails.type==1" @click="goPay">
					去支付
				</view>
				<!-- <view class="cancelOrder btn" v-if="orderDetails.state==2 && !orderDetails.arrivetime">
					等待救援
				</view> -->
				<view class="cancelOrder btn btn-cancel" v-if="orderDetails.arrivetime && orderDetails.user_confirm == 0" @click="confirmOver">
					确认维修已完成
				</view>
			</view>
			<view class="cancelOrder btn" :class="{ 'btn-cancel': orderDetails.state === 0 }" v-if="orderDetails.user_confirm==0 && orderDetails.state!=3" @click="cancelOrder">
				取消订单
			</view>
		</view>
		<up-modal
			:show="showCanot" 
			:content="modalcontent" 
			:closeOnClickOverlay="true" 
			showCancelButton 
			contentTextAlign="center"
			confirmColor="#F3AC40"
			@confirm="confirm"
			@cancel="cancelmodal"
			@close="close"
			width="500rpx"
		></up-modal>
		<up-toast ref="uToastRef"></up-toast>
	</view>
</template>

<script setup>
import {ref,onMounted,computed,onUnmounted} from 'vue'
import {onLoad} from "@dcloudio/uni-app"
import {baseimg,apiKey,normalizeImageList} from "../../../config/config"
import {serviceInfo,userGetLocation,userCancel,userConfirm} from "../../../service/sys/service"
import {shopService,shopInfo,rescueList} from "../../../service/sys/shop"
import {priceup} from "../../../service/sys/service"
import {wxpay} from "../../../service/sys/pay"
import {redpacketUsable} from "../../../service/sys/redpacket"
import { base } from '../../../config/config';
// import { getDistance, formatDistance,getDistanceBetweenPoints,formatDistanceAdvanced } from '../../../utils/sys';
import customNavBar  from '../../../navbar/customNavBar';
import {ensureLogin} from "../../../utils/authGuard"
const userInfo = ref()
const orderid = ref()
const orderDetails = ref({})
const serviceTypes = ref([{id:1,name:"道路救援"},{id:2,name:"预约上门"}])
const services = ref([])
const rescueItems = ref([])
const getServiceName = (serviceid) => {
	const s = services.value.find(service => service.id === serviceid)
	if (s) return s.name
	const r = rescueItems.value.find(service => service.id === serviceid)
	return r ? r.name : ''
}
const price = ref()  //价格（含路费）
const lufei = ref()
const ispay = ref(false)
const usablePackets = ref([])
const selectedPacket = ref(null)
const packetsLoaded = ref(false)
const {titleHeight,whiteHeight} = customNavBar()
const jiajiaprice = ref()
const shopinformation = ref()
const destination = ref()  //维修人员经纬度
const comedistance = ref()  //维修人员距离我的位置
const success = ref(false)
const getweixiuLocation = ref(false)
const RESCUE_CANCEL_WAIT_MINUTES = 10
//地图
const longitude = ref();  //经度  用户当前位置
const latitude = ref();  //纬度
const riderPos = ref({
	longitude:"",
	latitude:""
})
const locationInfo =ref(null);
const currentAddress = ref('正在获取当前位置...')
const distance = ref()
const markers = ref([{
	id: 1,
	latitude: 68.66,
	longitude: 26.59,
	callout: {
	          content: ``, // 气泡窗口内容
	          color: '#333', // 文字颜色
	          fontSize: 10, // 字体大小
	          borderRadius: 5, // 边框圆角
	          bgColor: '#fff', // 背景颜色
	          padding: 10, // 内边距
			  borderWidth: 1,          // 边框宽度
			  borderColor: 'rgba(0, 0, 0, 0.1)', // 浅灰色半透明边框（模拟阴影）
	          display: 'ALWAYS', // 始终显示
	        },
	// iconPath:`${baseimg}/biaodian2.png`,
	// // iconPath:"../static/images/logo.png",
	// with:30,
	// height:30
}]);
const showCanot = ref(false)
const modalcontent = ref("")
const cancel = ref(false)
const show = ref(false);  
const uToastRef = ref(null)
const polyline = ref([]) //路线数据
const showCompass = ref(true)
const getlocal = ref(false)  //是否获取了维修人员的位置信息
// 定义轮询间隔
const POLL_INTERVAL = 5000; // 每 5 秒轮询一次
let pollTimer = null;
function showToast(params) {  
  uToastRef.value.show({  
    ...params,  
    // complete() {  
    //   params.url && uni.navigateTo({  
    //     url: params.url  
    //   });  
    // }  
  });  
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
import { AMapWX } from '../../../static/libs/amap-wx.130'
const amap = new AMapWX({
	key: apiKey, 
});
const makePhone = async(phone)=>{
	if (!await ensureLogin()) return
	uni.makePhoneCall({
		phoneNumber:phone
	})
}
const orderDetail = async()=>{
	const res = await serviceInfo({
		orderid:orderid.value,
	},{ hideLoad: true })
	if(res.data.code == "200"){
		console.log("服务订单详情",res);
		orderDetails.value = {
			...res.data.data,
			img: normalizeImageList(res.data.data.img)
		}
		const result = orderDetails.value
		if(result.price1){
			price.value = parseFloat(result.price1)
		}else if(result.price5){
			price.value = parseFloat(result.price3)+parseFloat(result.price4)+parseFloat(result.price5)
		}else{
			price.value = parseFloat(result.price3)+parseFloat(result.price4)
		}
		if(result.price5){
			jiajiaprice.value = parseFloat(result.price5)
		}
		// price.value = parseFloat(result.price3)+parseFloat(result.price4)+parseFloat(result.price5)
		lufei.value = parseFloat(result.price3)
		if (result.state == 1 && !packetsLoaded.value) {
			packetsLoaded.value = true
			loadUsablePackets()
		}
		// jiajiaprice.value = parseFloat(result.price5)
		await getCurrentLocation()
		// if (res.data.data.price2) {
		//   console.log("用户已支付成功，开始获取维修人员位置");
		//   // stopOrderDetailPolling(); // 停止轮询
		//   console.log(res.data.data.id);
		// }
		if(res.data.data.arrivetime ){
			stopPolling()
			if(res.data.data.user_confirm==1){
				stopOrderDetailPolling()
			}
			console.log("已到达停止监听");
		}else if(res.data.data.price2){
			getshopinfo()
			 console.log("用户已支付成功，开始获取维修人员位置");
			togglePolling(res.data.data.id); // 开始上传位置
		}
		// if(res.data.data.user_confirm==1){
		// 	stopOrderDetailPolling()
		// }
	}
}
// 开始轮询订单详情
const startOrderDetailPolling = () => {
  if (pollTimer) return; // 防止重复启动
  pollTimer = setInterval(async () => {
    console.log("轮询订单详情...");
    await orderDetail(); // 调用获取订单详情的方法
  }, POLL_INTERVAL);
};

// 停止轮询
const stopOrderDetailPolling = () => {
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
	console.log("用户支付成功，orderDetails轮询已停止");
  }
};
// 用户发布时间计算
function timeDifference(timeStr) { 
  // 将字符串转换为 iOS 兼容的格式
  const iosCompatibleStr = timeStr?.replace(/-/g, '/').replace('T', ' ').split('.')[0];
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
    return `刚刚`;
  }else {
    return `${minutes}分钟前`;
  }
}
const addprice = async()=>{
	if(!jiajiaprice.value){
		uni.showToast({
		  title: '请输入价格',
		  icon: 'none'
		});
		return;
	}
	if(typeof jiajiaprice.value === 'number' && jiajiaprice.value > 0 || typeof jiajiaprice.value === 'string' && !isNaN(jiajiaprice.value) && Number(jiajiaprice.value) > 0){
		console.log("价格为数字，且正值",jiajiaprice.value);
	}else{
		uni.showToast({
		  title: '请输入合理的价格',
		  icon: 'none'
		});
		return;
	}
	const res = await priceup({
		userid:userInfo.value.id,
		orderid:orderid.value,
		up_price:jiajiaprice.value
	})
	console.log("111");
	if(res.data.code=="200"){
		console.log(res);
	}
}
const onOrderImageError = (index, url, event) => {
	console.error('订单图片加载失败', { url, event });
	if (Array.isArray(orderDetails.value.img)) {
		orderDetails.value.img[index] = '/static/logo.png'
	}
}
// 预览图片
const previewImage = (currentIndex)=>{
	console.log(currentIndex,orderDetails.value.img);
    uni.previewImage({
        current: currentIndex, // 当前显示的图片 URL
        urls: orderDetails.value.img, // 需要预览的图片 URL 列表
        success: (res) => {
          console.log('预览成功', res);
        },
        fail: (err) => {
          // console.error('预览失败', err);
        }
    });
}
// 当前用户所在位置
const getCurrentLocation = ()=>{
	uni.getLocation({
	  type: 'gcj02', // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
	  success: (rescurr) => {
		console.log(rescurr);
		latitude.value = rescurr.latitude;
		longitude.value = rescurr.longitude;
		// riderPos.value.longitude = rescurr.longitude
		// riderPos.value.latitude = rescurr.latitude
		// markers.value = [
		// 	{
		// 		id: 1,
		// 		latitude: rescurr.latitude,
		// 		longitude: rescurr.longitude,
		// 		// // iconPath:`${baseimg}/biaodian2.png`,
		// 		// iconPath:`${baseimg}/biaodian2.png`,
		// 		// with:30,
		// 		// height:30
		// 	},
		// ]
		amap.getRegeo({
		    location: `${longitude.value},${latitude.value}`,
		    success: (res) => {
		      if (res[0] && res[0].regeocodeData) {
				  // console.log("ress",res);
		         currentAddress.value = res[0].regeocodeData.formatted_address;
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
		// getRoute()
	  },
	  fail: (err) => {
	    console.error('获取位置失败：', err);
	  }
	});
}
const getshopinfo = async()=>{
	const res = await shopInfo({
		shopid:orderDetails.value.shopid,
		longitude:longitude.value,
		latitude:latitude.value
	},{ hideLoad: true })
	console.log("reresresresresrs",res);
	if(res.data.code=="200"){
		// console.log("用户和商家距离1111111111",res.data.data);
		shopinformation.value = res.data.data
		const etaMinutes = Math.ceil((shopinformation.value.distance) / 333.6);
		// console.log("11111111111",markers.value);
		if(orderDetails.value.arrivetime){
			riderPos.value = {
				longitude:parseFloat(orderDetails.value.longitude),
				latitude:parseFloat(orderDetails.value.latitude)
			}
			// riderPos.value.longitude = parseFloat(orderDetails.value.longitude)
			// riderPos.value.latitude = parseFloat(orderDetails.value.latitude)
			markers.value = [
			  {
				id: 1,       //维修人员位置
				latitude: orderDetails.value.latitude,
				longitude: orderDetails.value.longitude,
				// iconPath: '/static/rider-location.png'
				callout: {
				          content: `已到达`, // 气泡窗口内容
				          color: '#333', // 文字颜色
				          fontSize: 10, // 字体大小
				          borderRadius: 5, // 边框圆角
				          bgColor: '#fff', // 背景颜色
				          padding: 10, // 内边距
						  borderWidth: 1,          // 边框宽度
						  borderColor: 'rgba(0, 0, 0, 0.1)', // 浅灰色半透明边框（模拟阴影）
				          display: 'ALWAYS', // 始终显示
				        },
			  }
			]
		}else if(orderDetails.value.user_confirm==1){
			markers.value = [
			  {
				id: 1,       //维修人员位置
				latitude: orderDetails.value.latitude,
				longitude: orderDetails.value.longitude,
				// iconPath: '/static/rider-location.png'
				callout: {
				          content: `订单已结束`, // 气泡窗口内容
				          color: '#333', // 文字颜色
				          fontSize: 10, // 字体大小
				          borderRadius: 5, // 边框圆角
				          bgColor: '#fff', // 背景颜色
				          padding: 10, // 内边距
						  borderWidth: 1,          // 边框宽度
						  borderColor: 'rgba(0, 0, 0, 0.1)', // 浅灰色半透明边框（模拟阴影）
				          display: 'ALWAYS', // 始终显示
				        },
			  }
			]
		}else{
			// riderPos.value.longitude = parseFloat(shopinformation.value.longitude)
			// riderPos.value.latitude = parseFloat(shopinformation.value.latitude)
			markers.value[0].callout.content=`维修人员距我${shopinformation.value.distance >= 1000 ? `${(shopinformation.value.distance/1000).toFixed(1)}km`  : `${(shopinformation.value.distance).toFixed(1)}m`},预计${etaMinutes}分钟到达`; // 气泡窗口内容
			
		}
	}
}
 // 获取路线数据
// const getRoute = async()=>{
//   const key = "af80a4af5e8e85dc49bd48ae102b3ef9";
//   const origin = `${longitude.value},${latitude.value}`; // 起点经纬度
//   // const destination = `${orderDetails.value.longitude},${ orderDetails.value.latitude}`; // 终点经纬度
//   // 高德地图路径规划 API
//   uni.request({
// 	url: `https://restapi.amap.com/v3/direction/driving?origin=${origin}&destination=${destination.value}&key=${key}&extensions=all`,
// 	success: (res) => {
// 		if(res.data.status=="1"){
// 			console.log("luxian",res);
// 			const route = res.data.route.paths[0]; // 获取第一条路线
// 			const steps = route.steps; // 路线分段信息
// 			distance.value = route.distance
// 			if(route.distance<1000){
// 				distance.value = `${route.distance}米`
// 			}else{
// 				distance.value = `${(route.distance/1000).toFixed(2)}千米`
// 			}
			
// 			// 解析路线坐标
// 			let points = [];
// 			steps.forEach((step) => {
// 					const coords = step.polyline.split(";"); // 坐标字符串
// 					coords.forEach((coord) => {
// 					  const [lng, lat] = coord.split(",");
// 					  points.push({ latitude: parseFloat(lat), longitude: parseFloat(lng) });
// 					});
// 			});
			
// 			// 设置路线数据
// 			polyline.value = [
// 					{
// 					  points: points,
// 					  color: "#0091FF", // 线条颜色
// 					  width: 6, // 线条宽度
// 					  arrowLine: true,// 显示箭头
// 					}
// 			];
// 		}else if(res.data.status=="0" && res.data.infocode=="20011"){
// 		  uni.showToast({
// 		  	title:"终点或起点位置不在中国陆地范围内",
// 			icon:"none"
// 		  })
// 		  distance.value = "未知"
// 	  }
// 	},
// 	fail: (err) => {
// 	  console.error("获取路线失败：", err);
// 	}
//   });
// }
const goback = ()=>{
	// uni.navigateBack()
	uni.redirectTo({
		url:"/pages/my/order/order"
	})
}
// const pollRiderPosition = async () => {
//   try {
//     const res = await userGetLocation({
//     	orderid:orderid.value
//     })
    
//    const data = res.data.data.split(',')
//    destination.value = `${data[2]},${data[3]}`; //维修人员经纬度
//    comedistance.value = data[4]  //km
//     // pollRiderPosition(); // 递归调用
// 	setTimeout(pollRiderPosition(), 5000); // 失败后2秒重试
//   } catch (err) {
//     setTimeout(pollRiderPosition, 2000); // 失败后2秒重试
//   }
// };
const pollingActive = ref(false); // 是否正在轮询
const pollInterval = ref(null);
const hasShownToast = ref(false); // 是否已提示过

const getRiderLocation = async(orderid)=>{
	const res = await uni.request({
		url:`/api/service/getLocation`.replace(base.req.baseUrl, base.req.mapUrl),
		method: 'POST',
		data: {
			orderid:orderid
		}
	},{ hideLoad: true })
	// const res = await userGetLocation({
	// 	orderid:orderid
	// },{ hideLoad: true })
	console.log("获取 维修人员位置信息",res);
	if(res.data.code == "200"){
		getweixiuLocation.value = true
		getlocal.value=true
		// console.log("用户获取维修人员位置",res);
		const data = res.data.data.split(',')
		destination.value = `${data[2]},${data[3]}`; //维修人员经纬度
		let distanceInKm = parseFloat(data[4]) //km
		let distanceInM = (distanceInKm * 1000).toFixed(0)
		if (distanceInKm >= 1) {
		  comedistance.value = distanceInKm.toFixed(2) + ' 千米'; // 显示为千米
		} else {
			comedistance.value = distanceInM + '米'; // 显示为米
		  // if(distanceInKm>0){
			 //  comedistance.value = distanceInM + '米'; // 显示为米
		  // }else{
			 //  comedistance.value = 
		  // }
		}
		console.log("维修人员距离我",comedistance.value,distanceInKm);
		riderPos.value.longitude =  parseFloat(data[2])
		riderPos.value.latitude =  parseFloat(data[3])
		console.log("riderPos",riderPos);
		// 更新维修人员 marker
		const etaMinutes = Math.ceil(parseFloat(distanceInM.match(/\d+/)[0]) / 333.6);
		markers.value = [
		  {
			id: 1,       //维修人员位置
			latitude: parseFloat(data[3]),
			longitude: parseFloat(data[2]),
			// iconPath: '/static/rider-location.png'
			callout: {
			          content: `维修人员距我${comedistance.value},预计${etaMinutes}分钟到达`, // 气泡窗口内容
			          color: '#333', // 文字颜色
			          fontSize: 10, // 字体大小
			          borderRadius: 5, // 边框圆角
			          bgColor: '#fff', // 背景颜色
			          padding: 10, // 内边距
					  borderWidth: 1,          // 边框宽度
					  borderColor: 'rgba(0, 0, 0, 0.1)', // 浅灰色半透明边框（模拟阴影）
			          display: 'ALWAYS', // 始终显示
			        },
		  }
		]
	}else{
	}
}

// 开始/停止轮询
const togglePolling = (orderId) => {
  if (pollingActive.value) {
    stopPolling();
  } else {
    startPolling(orderId);
  }
};
// 开始轮询
const startPolling = (orderId) => {
  hasShownToast.value = false; //  重置提示状态（每次重新轮询时允许再次提示）
  pollingActive.value = true;
  // 先立即获取一次
  getRiderLocation(orderId);
  // 设置定时轮询
  pollInterval.value = setInterval(async () => {
    await getRiderLocation(orderId);
  }, 5000);
  // uni.showToast({ title: '已开启位置自动更新', icon: 'none' });
};

// 停止轮询
const stopPolling = () => {
  if (pollInterval.value) {
    clearInterval(pollInterval.value);
    pollInterval.value = null;
  }
  pollingActive.value = false;
  // uni.showToast({ title: '已停止位置自动更新', icon: 'none' });
};
// 页面卸载时停止轮询
onUnmounted(() => {
  stopOrderDetailPolling();
  stopPolling();
});
const ORDER_STATUS_PATCHES_KEY = 'serviceOrderStatusPatches'
const saveOrderStatusPatch = (patch) => {
	let patches = {}
	const storedPatches = uni.getStorageSync(ORDER_STATUS_PATCHES_KEY)
	if(storedPatches){
		try {
			patches = typeof storedPatches === 'string' ? JSON.parse(storedPatches) : storedPatches
		} catch (error) {
			patches = {}
		}
	}
	patches[String(patch.id)] = patch
	uni.setStorageSync(ORDER_STATUS_PATCHES_KEY, JSON.stringify(patches))
}
const finishOrderCancellation = (message) => {
	orderDetails.value = {
		...orderDetails.value,
		state: 3,
		user_confirm: 0
	}
	saveOrderStatusPatch({
		id: orderid.value,
		state: 3,
		user_confirm: 0,
		updatedAt: Date.now()
	})
	stopPolling()
	stopOrderDetailPolling()
	uni.setStorageSync('serviceOrderTargetTab', 'cancelled')
	uni.showToast({
		title: message || '订单已取消',
		icon: 'none'
	})
	setTimeout(() => {
		uni.redirectTo({
			url: '/pages/my/order/order'
		})
	}, 800)
}
const confirm = async()=>{
	if(cancel.value) return
	cancel.value = true
	try {
		const res = await userCancel({
			orderid:orderid.value,
			userid:userInfo.value.id,
		})
		if(res.data.code == "200"){
			finishOrderCancellation(res.data.msg)
		}
	} finally {
		cancel.value = false
		showCanot.value = false
	}
}
const close = ()=>{
	showCanot.value = false
}
const cancelmodal = ()=>{
	showCanot.value = false
}
const parseOrderTime = (timeStr)=>{
	const iosCompatibleStr = timeStr?.replace(/-/g, '/').replace('T', ' ').split('.')[0];
	const parsedTime = new Date(iosCompatibleStr);
	return Number.isNaN(parsedTime.getTime()) ? null : parsedTime
}
const getElapsedMinutes = (timeStr)=>{
	const pastTime = parseOrderTime(timeStr)
	if (!pastTime) return 0
	const timeDifferenceMs = Date.now() - pastTime.getTime();
	if (timeDifferenceMs < 0) return -1
	return Math.floor(timeDifferenceMs / (1000 * 60))
}
const getpayminutes = (timeStr)=>{
	return getElapsedMinutes(timeStr)
}
// 用户取消订单
const cancelOrder = async()=>{
	if(cancel.value) return
	const rescueOrderCancelMinutes = getElapsedMinutes(orderDetails.value.addtime)
	if(Number(orderDetails.value.type) === 1 && rescueOrderCancelMinutes >= 0 && rescueOrderCancelMinutes < RESCUE_CANCEL_WAIT_MINUTES){
		uni.showToast({
			title: '请在10分钟后取消订单',
			icon: 'none'
		});
		return
	}
	if(orderDetails.value.arrivetime || getpayminutes(orderDetails.value.paytime)>3 || getpayminutes(orderDetails.value.paytime)==-1){
		showCanot.value = true
		modalcontent.value = "您的救援师傅已经在您维修的路上出发时间超过了3分钟，取消订单需要支付跑腿费，是否取消救援订单";
		return
	}
	cancel.value = true
	try {
		const res = await userCancel({
			orderid:orderid.value,
			userid:userInfo.value.id,
		})
		if(res.data.code == "200"){
			finishOrderCancellation(res.data.msg)
		}
	} finally {
		cancel.value = false
	}
}
const confirmOver = async()=>{
	const res = await userConfirm({
		userid:userInfo.value.id,
		orderid:orderid.value
	})
	if(res.data.code == "200"){
		success.value = true
		orderDetails.value.user_confirm = 1
		stopPolling(); // 停止位置轮询
	}
	
}
// 平台红包：加载待支付订单的可用红包
const loadUsablePackets = async ()=>{
	if(!userInfo.value?.id || !orderDetails.value?.shopid) return
	const price1 = Number(price.value || 0)
	if(price1 <= 0) return
	const res = await redpacketUsable({
		uid:userInfo.value.id,
		shopid:orderDetails.value.shopid,
		price:price1,
		order_type:1,
		serviceid:orderDetails.value.serviceid || 0,
	})
	usablePackets.value = (res?.data?.code == "200" ? res.data.data.platform : []) || []
	if(selectedPacket.value){
		const still = usablePackets.value.find(item => Number(item.id) === Number(selectedPacket.value.id))
		selectedPacket.value = still ? { ...still } : null
	}
}
const choosePacket = async ()=>{
	if(!usablePackets.value.length){
		uni.showToast({ title:"暂无可用红包", icon:"none" })
		return
	}
	const options = usablePackets.value.map(item => `¥${item.amount} ${item.name}`)
	options.unshift('不使用红包')
	const index = await new Promise((resolve) => {
		uni.showActionSheet({
			itemList: options,
			success: (r) => resolve(r.tapIndex),
			fail: () => resolve(-1),
		})
	})
	if(index === -1) return
	if(index === 0){
		selectedPacket.value = null
		return
	}
	selectedPacket.value = { ...usablePackets.value[index - 1] }
}
// 用户支付
const goPay = async()=>{
	const des = `${serviceTypes.value.find(item => item.id === orderDetails.value.type)?.name}`
	console.log("des",des);
	// 发起支付
	const result = await wxpay({
		uid:userInfo.value.id,
		identity:1,
		order_id:orderDetails.value.id,
		des:des,
		red_packet_id: selectedPacket.value ? selectedPacket.value.id : 0,
		money:orderDetails.value.price1*100,
		// money:0.01*100,
	})
	if(result.data.code=="200"){
		console.log(result);
		const payParams = result.data.data; // 后端返回的支付参数
		// 调用微信支付 API
		await new Promise((resolve, reject) => {
			wx.requestPayment({
				timeStamp: payParams.timeStamp, // 时间戳
				nonceStr: payParams.nonceStr, // 随机字符串
				package: payParams.package, // 统一下单接口返回的 prepay_id 格式如：prepay_id=***
				signType: payParams.signType, // 签名类型
				paySign: payParams.paySign, // 签名
				success(res) {
					console.log('支付成功', res);
					wx.showToast({
					  title: '支付成功',
					  icon: 'success'
					});
					ispay.value = true
					// uni.redirectTo({
					// 	url:"/pages/my/order/order"
					// })
				},
				fail(err) {
					console.error('支付失败', err);
					wx.showToast({
					  title: '支付失败',
					  icon: 'none'
					});
				},
				complete(res) {
					console.log('支付完成', res);
				}
			});
		});
	}
}
// 前端生成签名函数（根据后端返回的数据生成）
function generateSignForFrontend(prepay_id) {
  const params = {
    appId: "你的小程序AppID", // 替换为你的小程序 AppID
    timeStamp: String(Date.now()), // 当前时间戳（秒级）
    nonceStr: Math.random().toString(36).substr(2, 15), // 随机字符串
    package: `prepay_id=${prepay_id}`, // 预支付订单ID
    signType: "MD5", // 签名类型
  };

  // 按照字典序排序并拼接参数
  const sortedParams = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  // 添加密钥并生成 MD5 签名
  const stringToSign = `${sortedParams}&key=你的API密钥`; // 替换为你的 API 密钥
  return crypto.createHash("md5").update(stringToSign).digest("hex").toUpperCase();
}
onLoad((options)=>{
	console.log(options);
	orderid.value = options.orderid
})
onMounted(async()=>{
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
			await orderDetail()
			console.log(orderDetails.value.longitude,orderDetails.value.latitude);
			if(!orderDetails.value.price2){
				riderPos.value = {
					longitude:parseFloat(orderDetails.value.longitude),
					latitude:parseFloat(orderDetails.value.latitude)
				}
				// riderPos.value.longitude = parseFloat(orderDetails.value.longitude)
				// riderPos.value.latitude = parseFloat(orderDetails.value.latitude)
			}
			console.log("111",riderPos.value);
			if(orderDetails.value.shopid){
				getshopinfo()
			}
			startOrderDetailPolling()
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
  min-height: 110vh;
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
.content{
	padding: 32rpx;
	font-size: 30rpx;
}
.item-bai{
	background-color: #fff;
	border-radius: 24rpx;
	padding: 20rpx 20rpx;
	font-size: 28rpx;
	color: #333;
	margin-bottom: 24rpx;
	box-sizing: border-box;
}
.state{
	display: flex;
	align-items: center;
	padding: 24rpx 0;
	/* border-bottom: 1px solid rgba(0,0,0,0.1); */
}
.myjia{
	display: flex;
	align-items: center;
	border-bottom: 1px solid rgba(0,0,0,0.1);
	padding: 28rpx 0;
}
.myjia text{
	display: block;
	width: 150rpx;
}
.myjia .price{
	font-weight: 700;
}
.dingjia{
	border-bottom-color: transparent;
 }
 .dingjia .price{
	 color: #F3AC40;
 }
.state-one{
	padding-bottom: 20rpx;
}
.state text{
	color: #000;
	font-size: 40rpx;
	margin-left: 15rpx;
	font-weight: 700;
}
.isjiajia{
	display: flex;
	align-items: center;
	border-top: 1px solid rgba(0,0,0,0.1);
}
.isjiajia text{
	color: #3994f4;
	margin-top: 10rpx;
	font-weight: 700;
}
.service,.leixing,.default,.place,.time{
	display: flex;
	align-items: center;
	border-bottom: 1px solid rgba(0,0,0,0.1);
	padding: 28rpx 0;
}
.time{
	border-bottom-color: transparent;
}
.service text,.leixing text,.default text,.place text,.time text{
	display: block;
	width: 150rpx;
	margin-right: 15rpx;
}
.myplace{
	width: 500rpx;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}
.def-img{
	display: block;
	margin-bottom: 20rpx;
}
.imgs .default-imgs{
	display: grid;
	grid-template-columns: 1fr 1fr 1fr; /* 固定三列 */
	grid-template-rows: auto; /* 行高根据内容自动调整 */
}
.imgs image{
	width: 220rpx;
	height: 220rpx;
}
.julime{
	margin-left: 70rpx;
}
.tel{
	margin-left: 40rpx;
}
.shop-info{
	display: flex;
	align-items: center;
}
.shop-info .left{
	margin-right: 20rpx;
}
.shop-info .left image{
	width: 120rpx;
	height: 120rpx;
	border-radius: 20rpx;
}
.shop-info .right{
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	height: 120rpx;
	width: 500rpx;
}
.shop-info .right .top,.shop-info .right .bottom{
	display: flex;
	align-items: start;
	justify-content: space-between;
}
.shop-img{
	width: 40rpx;
	height: 40rpx;
}
.shop-phone{
	width: 60rpx;
	height: 60rpx;
}






.info{
	/* padding: 24rpx 0; */
}
.getlocation{
	padding: 24rpx;
	line-height: 48rpx;
	background-color: #F3AC40;
	text-align: center;
	color: #fff;
	border-radius: 24rpx;
}
.help-map{
	width: 100%;
	height: 500rpx;
	margin: 40rpx 0;
}
.imgs text{
	display: block;
}
.imgs .default-imgs{
	display: grid;
	grid-template-columns: 1fr 1fr 1fr; /* 固定三列 */
	grid-template-rows: auto; /* 行高根据内容自动调整 */
}
.imgs image{
	width: 220rpx;
	height: 220rpx;
}
/* .myjia{
	margin-bottom: 10rpx;
}
.myjia,.dingjia{
	 display: flex;
	 align-items: center;
 } */
/* .dingjia .price{
	 border-bottom: 3px solid #F3AC40;
	 color: #F3AC40;
	 font-size: 40rpx;
	 width: 150rpx;
	 text-align: center;
	 font-weight: bold;
	 line-height: 30rpx;
	 height: 30rpx;
 } 
  .dingjia text{
	  color: #F3AC40;
	  font-size: 40rpx;
	  font-weight: bold;
  } */
.btn{
	width: 686rpx;
	height: 92rpx;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	line-height: 92rpx;
	text-align: center;
	margin-top:50rpx ;
	background-color:  #F2F4F5;
	color: #333;
	font-size: 28rpx;
	font-weight: 400;
}
.btn:last-child{
	margin-top: 20rpx;
}
.btn.btn-cancel{
	background: #F3AC40;
	font-size: 32rpx;
	color: #FFFFFF;
	font-weight: bold;
}
.redpacket-row{
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.redpacket-row .rp-label{
	font-size: 28rpx;
	color: #333;
}
.redpacket-row .rp-right{
	display: flex;
	align-items: center;
	color: #999;
	font-size: 24rpx;
}
.redpacket-row .rp-text{
	margin-right: 8rpx;
}

</style>
