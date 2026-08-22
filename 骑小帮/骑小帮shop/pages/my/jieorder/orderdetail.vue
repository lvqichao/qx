<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text v-if="orderDetails.state==0">接单</text>
			<text v-if="orderDetails.state!==0">订单详情</text>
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
					<text>赶去维修...</text>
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
	
				<!-- 已接单未支付 -->
				<view class="">
					<view class="myjia">
						<text>用户加价</text>
						<view class="">￥{{orderDetails.price5 ? orderDetails.price5 : 0}}</view>
					</view>
					<view class="myjia" >
						<text>维修费</text>
						<input type="digit" maxlength="5" placeholder="请输入维修费" v-model="price1" v-if="orderDetails.state!==2 && orderDetails.state!==3"/>
						<view class="price" v-if="orderDetails.state==2 || orderDetails.state==3">￥{{orderDetails.price4}}</view>
					</view>
					<view class="myjia">
						<text>路费({{lufei1}}-{{lufei2}}元)</text>
						<input type="digit" maxlength="5" placeholder="请输入路费" v-model="price2" v-if="orderDetails.state!==2 && orderDetails.state!==3">
						<view class="price" v-if="orderDetails.state==2 || orderDetails.state==3">￥{{orderDetails.price3}}</view>
					</view>
					<view class="dingjia myjia">
						<!-- v-if="orderDetails.state!==1" -->
						<text>总计</text>
						<view class="price">￥{{price?price :[orderDetails.price5, price1, price2]
			  .map(price => parseFloat(price) || 0)  
			  .reduce((sum, num) => sum + num, 0) }}</view>
					</view>
				</view>
			</view>
			
			<view class="item-bai shop-info">
				<view class="left">
					<image :src="`${baseimage}${yonghuInformation?.head_img}`"  mode=""></image>
				</view>
				<view class="right" :class="orderDetails.type == 2 ? 'yuyueor' : ''">
					<view class="top">
						<text class="">{{yonghuInformation?.nickname ? yonghuInformation?.nickname : yonghuInformation?.name}}</text>
						<image class="shop-phone" :src="`${baseimg}/phone.png`" mode=""  @click="makePhone(yonghuInformation?.account_phone)"></image>
					</view>
					<view class="bottom"  v-if="orderDetails.type==1">
						<image class="shop-img"  :src="`${baseimg}/local.png`" mode=""></image>
						<view class="myplace">
							{{orderDetails?.place}}  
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
					{{ serviceTypes.find(item => item.id === orderDetails.type)?.name}}
				</view>
				<view class="default">
					<text>故障描述：</text>
					{{orderDetails.text}}
				</view>
				<view class="time">
					<text>发布时间：</text>
					{{publishTime}}
				</view>
				<view class="time"  v-if="orderDetails.type==2">
					<text>预约时间</text>
					{{orderDetails.servetime}}
				</view>
			</view>
			<view class="imgs item-bai">
				<text class="def-img">故障图片：</text>
				<view class="default-imgs">
					<image v-for="(item,index) in orderDetails.img" :key="index"  :src="item" mode="aspectFill" @click="previewImage(index)"></image>
				</view>
			</view>
			
			
			
			<!-- <view class="place" v-if="orderDetails.type==1">
				<text>用户位置：</text>
				{{orderDetails.place}}  
			</view> -->
			
			<view class="help-map" v-if="orderDetails.type==1">
				<!-- <uni-map-commen></uni-map-commen> -->
				<map
					  id="map3"
					  :longitude="longitude"
					  :latitude="latitude"
					  scale="14"
					  :markers="markers"
					  show-location
					  @tap="openNavigation"
					  :show-compass="showCompass" 
					  :polyline="polyline "
					  style="width: 100%; height: 500rpx;"
					></map>
			</view>
			
			<view v-if="orderDetails.state==0"  class="surejiedan btn" @click="sureJiedan">
				确认接单
			</view>
			<view class="">
				
				<!-- 已接单未支付 -->
				<view class="">
					<view class="btn" @click="sureChangePrice"  v-if="orderDetails.state == 1 && orderDetails.type==1">
						确认修改金额
					</view>
					<!-- <view class="cancelOrder btn"  @click="cancelOrder"  v-if="orderDetails.state == 1 && orderDetails.type==1">
						取消订单
					</view> -->
				</view>
				<!-- 已支付 -->
				<view v-if="orderDetails.state == 2 || (orderDetails.type == 2 && orderDetails.accepttime && orderDetails.user_confirm==0)"  class="surejiedan ">
					<!-- v-if="!orderDetails.arrivetime" -->
					<!-- <view class="btn" v-if="!isUploadLocation && !orderDetails.arrivetime" @click="weixiuUploadLocation">
						上传维修人员位置信息
					</view> -->
					<view v-if="!orderDetails.arrivetime" class="surejiedan btn" @click="arrive">
						点击到达
					</view>
					<view class="btn" v-if="orderDetails.arrivetime && orderDetails.user_confirm ==0" @click="weixiuSuccess">
						维修完成
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import {ref,onMounted,computed,onUnmounted} from 'vue'
import {onLoad} from "@dcloudio/uni-app"
import {baseimg,apiKey,baseimage} from "../../../config/config"
import {serviceInfo,serviceAccept,changePrice,shopCancel,uploadLocation,weixiuArrive,serviceFinish} from "../../../service/sys/service"
import {shopService, rescueList} from "../../../service/sys/shop"
import {lufei} from "../../../service/sys/pay"
import { pollRequest } from '../../../utils/polling.js';
import customNavBar  from '../../../navbar/customNavBar';
import {getuserInfo} from "../../../service/sys/user"
const amapFile = require('../../../static/libs/amap-wx.130.js')
const amap = new amapFile.AMapWX({
	key: apiKey, // 👈 这里填高德小程序Key
});
const userInfo = ref()
const yonghuInformation = ref()
const yonghuid = ref()
const orderid = ref()
const orderDetails = ref({})
const publishTime = ref()
const serviceTypes = ref([{id:1,name:"道路救援"},{id:2,name:"预约上门"}])
const services = ref([])
const rescueItems = ref([])
const getServiceName = (serviceid) => {
	const s = services.value.find(service => service.id === serviceid)
	if (s) return s.name
	const r = rescueItems.value.find(service => service.id === serviceid)
	return r ? r.name : ''
}
const price = ref()
const price1 = ref()  //维修费
const price2 = ref()  //路费
const from = ref()
const entry = ref('my')
const orderListUrl = computed(() => entry.value === 'home' ? '/pages/my/order/order?entry=home' : '/pages/my/order/order')
const ispay = ref(false)
const lufei1 = ref()
const lufei2 = ref()
const locationInterval = ref(null)
const {titleHeight,whiteHeight} = customNavBar()
const isUploadLocation = ref(false)
const isJiedan = ref()
//地图
const longitude = ref(113.61332); // 设置默认经度
const latitude = ref(34.74821);   // 设置默认纬度
const locationInfo =ref(null);
const currentAddress = ref('正在获取当前位置...')
const distance = ref()
const kmdistance = ref()
const midistance = ref()
const isArrive = ref(false)
const isPriceEditing = ref(false)
const isPageLoaded = ref(false); // 新增标志
const markers = ref([{
	id: 1,
	latitude: 113.61332,
	longitude: 34.74821,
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
const mapContext = ref(null); // 使用 ref 定义 mapContext
const polyline = ref([]) //路线数据
const POLLING_INTERVAL = 5000; // 每 5 秒检查一次
const kaishiorder = ref(false)
// 轮询定时器
let pollingTimer = ref(null);
const getuserinformation = async()=>{
	const res = await getuserInfo({
		uid:yonghuid.value
	},{ hideLoad: true })
	if(res.data.code=="200"){
		yonghuInformation.value = res.data.data
		console.log("申请人信息",res);
	}
}
const showCompass = ref(true)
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
const openNavigation = ()=>{
      uni.openLocation({
        latitude:parseFloat(orderDetails.value.latitude),
        longitude:parseFloat(orderDetails.value.longitude),
        name: '目的地',
        address:orderDetails.value.place,
        scale: 18, // 缩放比例
      });
}
const makePhone = (phone)=>{
	uni.makePhoneCall({
		phoneNumber:phone
	})
}
// 预览图片
const previewImage = (currentIndex)=>{
    uni.previewImage({
        current: currentIndex, // 当前显示的图片 URL
        urls: orderDetails.value.img, // 需要预览的图片 URL 列表
        success: (res) => {
          // console.log('预览成功', res);
        },
        fail: (err) => {
          // console.error('预览失败', err);
        }
    });
}
// 用户发布时间计算
function timeDifference(timeStr) { 
	// console.log(timeStr);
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
const orderDetail = async()=>{
	const res = await serviceInfo({
		orderid:orderid.value,
	},{ hideLoad: true })
	if(res.data.code == "200"){
		console.log("服务订单详情",res);
		orderDetails.value = res.data.data
		longitude.value = parseFloat(orderDetails.value.longitude)
		latitude.value = parseFloat(orderDetails.value.latitude)
		console.log(longitude.value,latitude.value);
		const result = res.data.data
		yonghuid.value = result.userid
		getuserinformation()
		// 页面刚加载时，总是初始化 price1 和 price2
		if (!isPageLoaded.value) {
		  price1.value = result.price4; // 维修费
		  price2.value =  result.price3//路费
		  isPageLoaded.value = true; // 标记页面已加载完成
		  getCurrentLocation()
		}
		// 只有用户没有主动修改时才更新
		if(isPriceEditing.value) {
		 price1.value = result.price4  //维修
		 price2.value =  result.price3 ? result.price3  : 0//路费
		}
		
		if(result.price2){
			price.value = parseFloat(result.price2)
		}else if(result.price1){
			price.value = parseFloat(result.price1)
		}else if(result.price5){
			price.value = [result.price3, result.price4, result.price5]
			  .map(price => parseFloat(price) || 0)  // 转换数字，null/undefined转为0
			  .reduce((sum, num) => sum + num, 0);   // 累加
		}
		publishTime.value = timeDifference(orderDetails.value.addtime)
		if(result.user_confirm==1){
			clearInterval(pollingTimer.value);
			stopPolling(); // 停止轮询
			stopriderPolling()
		}
		if (result.price2  || orderDetails.value.state==0) {
			console.log("价格存在");
		  stopPolling(); // 停止轮询
		  // pollingTimer.value = ""
		  if(orderDetails.value.arrivetime  || orderDetails.value.state==0){
			  console.log("已到达停止监听");
			  stopriderPolling()
		  	// uni.stopLocationUpdate();
		  	// uni.offLocationChange(); // 停止监听位置变化
		  }else{
			  console.log("用户已支付成功，开始上传维修人员位置");
			  togglePolling(); // 开始上传位置
		  }
		}
	}
}
let isPollingStarted = false;
// 启动轮询
const startPolling = async() => {
	if (isPollingStarted) {
	    console.warn("轮询已在运行，跳过启动");
	    return;
	  }
	  isPollingStarted = true;
	// if(!kaishiorder.value){
	// 	await orderDetail()
	// 	console.log("已复制");
	// }else{
	// 	kaishiorder.value = true
	// 	if (pollingTimer.value  ) return; // 防止重复启动
	// 	pollingTimer.value = setInterval(orderDetail, POLLING_INTERVAL);
	// 	console.log("轮询已启动");
	// }
	await orderDetail()
	kaishiorder.value = true
	if (pollingTimer.value  ) return; // 防止重复启动
	pollingTimer.value = setInterval(orderDetail, POLLING_INTERVAL);
	console.log("轮询已启动");
};
// 停止轮询
const stopPolling = () => {
	console.log("pollingTimer",pollingTimer.value);
  if (pollingTimer.value) {
    clearInterval(pollingTimer.value);
    pollingTimer.value = null;
    console.log("用户支付成功，轮询已停止");
  }
  isPollingStarted = false;
};

const getlufeiguiding = async()=>{
	const res = await lufei({})
	if(res.data.code=="200"){
		// console.log("路费规定",res.data.data);
		lufei1.value = parseFloat(res.data.data[0])
		lufei2.value = parseFloat(res.data.data[1])
	}
}

// 计算商家与用户之间的距离
const getDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // 地球半径，单位：公里

  // 将经纬度从度转换为弧度
  const radLat1 = (lat1 * Math.PI) / 180;
  const radLon1 = (lon1 * Math.PI) / 180;
  const radLat2 = (lat2 * Math.PI) / 180;
  const radLon2 = (lon2 * Math.PI) / 180;

  // 计算纬度差和经度差
  const dLat = radLat2 - radLat1;
  const dLon = radLon2 - radLon1;

  // Haversine 公式
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(radLat1) * Math.cos(radLat2) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  // 计算距离（单位：公里）
  return R * c;
};
// 当前商家所在位置
const getCurrentLocation = ()=>{
	uni.getLocation({
	  type: 'gcj02', // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
	  success: (rescurr) => {
		amap.getRegeo({
		    location: `${rescurr.longitude},${rescurr.latitude}`,
		    success: (res) => {
		      if (res[0] && res[0].regeocodeData) {
		        currentAddress.value = res[0].regeocodeData.formatted_address;
				const juli = getDistance(   //km
				          res[0].latitude,
				          res[0].longitude,
				          orderDetails.value.latitude,
				          orderDetails.value.longitude,
				        );
				midistance.value = `${(juli * 1000).toFixed(0)}米`
				kmdistance.value = `${juli.toFixed(2)}千米`;
				distance.value = juli>=1 ?
				  kmdistance.value : 
				  midistance.value 
				  
				const etaMinutes = Math.ceil(parseFloat(midistance.value.match(/\d+/)[0]) / 333.6);
				markers.value = [
				  {
					id: 1,       //用户位置
					latitude: parseFloat(orderDetails.value.latitude),
					longitude: parseFloat(orderDetails.value.longitude),
					callout: {
					          content:orderDetails.value.user_confirm==1 ? "订单已结束" : orderDetails.value.arrivetime ? "已到达" : `距离用户${distance.value},预计${etaMinutes}分钟到达`, // 气泡窗口内容
					          color: '#333', // 文字颜色
					          fontSize: 10, // 字体大小
					          borderRadius: 5, // 边框圆角
					          bgColor: '#fff', // 背景颜色
					          padding: 10, // 内边距
							  borderWidth: 1,          // 边框宽度
							  borderColor: 'rgba(0, 0, 0, 0.1)', // 浅灰色半透明边框（模拟阴影）
					          display: 'ALWAYS', // 始终显示
					        },
				  },
				]
				console.log("当期那位置",markers.value);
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
	  },
	  fail: (err) => {
	    console.error('获取位置失败：', err);
	  }
	});
};
 // 获取路线数据
const getRoute = async () => {
  try {
    const origin = `${longitude.value},${latitude.value}`;
    const destination = `${orderDetails.value.longitude},${orderDetails.value.latitude}`;

    // 3. 调用SDK驾车路径规划
    const res = await new Promise((resolve, reject) => {
      amap.getDrivingRoute({
        origin: origin,
        destination: destination,
        success: resolve,
        fail: reject
      });
    });

    if (res.paths && res.paths.length > 0) {
      const route = res.paths[0];
      midistance.value = route.distance;
      kmdistance.value = `${(route.distance/1000).toFixed(2)}千米`;
      distance.value = route.distance < 1000 ? 
        `${route.distance}米` : 
        `${(route.distance/1000).toFixed(2)}千米`;

      // 解析路线坐标
      let points = [];
	  // console.log(route.steps);
      route.steps.forEach((step) => {
        const coords = step.polyline.split(";");
        coords.forEach((coord) => {
          const [lng, lat] = coord.split(",");
          points.push({ 
            latitude: parseFloat(lat), 
            longitude: parseFloat(lng) 
          });
        });
      });
      // 更新标记点
     

      // // 更新路线
      // polyline.value = [{
      //   points: points,
      //   color: "#0091FF",
      //   width: 6,
      //   arrowLine: true
      // }];
    } else {
      throw new Error('未规划出路线');
    }
  } catch (err) {
    console.error('路径规划失败:', err);
    uni.showToast({
      title: err.info || '路径规划失败',
      icon: 'none'
    });
    distance.value = "未知";
  }
};
const goback = ()=>{
	if(from.value=="order"){
		uni.redirectTo({
			url:orderListUrl.value
		})
	}else if(from.value == "jiedan"){
		uni.redirectTo({
			url:"/pages/my/jieorder/jieorder"
		})
	}else if(from.value == "qiang"){
		uni.redirectTo({
			url:"/pages/help/index"
		})
	}
}
// 确认接单
const sureJiedan = async()=>{
	if(orderDetails.value.type==1){
		console.log(kmdistance.value);
		if(parseFloat(kmdistance.value.replace(/[^\d.]/g, ''))>parseFloat(userInfo.value.serve_distance)){
			uni.showToast({
			  title: '距离超出接单范围',
			  icon: 'none'
			});
			return;
		}
		if(!price1.value || !price2.value){
			uni.showToast({
			  title: '请输入维修费及路费',
			  icon: 'none'
			});
			return;
		}
		// console.log();
		if(parseFloat(price2.value)>lufei2.value || parseFloat(price2.value)<lufei1.value){
			uni.showToast({
			  title: `路费金额限制在【${lufei1.value},${lufei2.value}元】之间`,
			  icon: 'none'
			});
			return;
		}
		const res = await serviceAccept({
			orderid:orderid.value,
			shopid:userInfo.value.id,
			wx_price:price1.value,
			lf_price:price2.value
		})
		if(res.data.code=="200"){
			uni.showToast({
				title:"接单成功,请尽快出发",
				icon:"none"
			})
			kaishiorder.value = true
			startPolling()
			console.log("已接单，等待用户支付",res);
			// orderDetail()
		}
	}else{
		const res = await serviceAccept({
			orderid:orderid.value,
			shopid:userInfo.value.id,
			wx_price:0,
			lf_price:0
		})
		if(res.data.code=="200"){
			uni.showToast({
				title:"请与用户电话联系",
				icon:"none",
				duration:5000
			})
			console.log("已接单，等待用户支付",res);
			orderDetail()
		}
	}
	
	
}
// 修改金额
const sureChangePrice = async()=>{
	if (!price1.value || isNaN(price1.value)) {
	    uni.showToast({ title: "请输入有效的维修费", icon: "none" });
	    return;
	}
	const newprice = parseFloat(price1.value) +parseFloat(price2.value) +parseFloat(orderDetails.value.price5)
	// console.log(newprice);
	const res = await changePrice({
		orderid:orderid.value,
		shopid:userInfo.value.id,
		wx_price:Number(price1.value),
		lf_price:Number(price2.value) || 0,
	})
	if(res.data.code == "200"){
		console.log("修改价格成功",res);
	}
}
// 商家取消订单
const cancelOrder = async()=>{
	const res = await shopCancel({
		orderid:orderid.value,
		shopid:userInfo.value.id,
	})
	if(res.data.code == "200"){
		console.log(res);
		uni.redirectTo({
			url:orderListUrl.value
		})
	}
}
const pollingActive = ref(false); // 是否正在轮询
const pollInterval = ref(null);
const hasShownToast = ref(false); // 是否已提示过
// 维修人员上传位置信息
const weixiuUploadLocation = async()=>{
	console.log("上传维修人员位置");
		try {
	const location = await new Promise((resolve, reject) => {
	      uni.getLocation({
	        type: 'gcj02', // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
	        success: resolve,
	        fail: (err) => {
	          console.error("获取位置失败：", err);
	          reject(err);
	        },
	      });
	    });
	  // 上报位置到服务器
	  const uploadRes = await uploadLocation({
	    orderid: orderid.value,
	    shopid: userInfo.value.id,
	    longitude: location.longitude,
	    latitude: location.latitude,
	  },{ hideLoad: true });
	console.log("weixiuUploadLocation",uploadRes);
	  if (uploadRes.data.code === "200") {
		
	    console.log("维修人员上传位置成功",uploadRes);
		isUploadLocation.value = true
		const juli = getDistance(   //km
		          location.latitude,
		          location.longitude,
		          orderDetails.value.latitude,
		          orderDetails.value.longitude,
		        );
		midistance.value = `${(juli * 1000).toFixed(0)}米`
		kmdistance.value = `${juli.toFixed(2)}千米`;
		distance.value = juli>=1 ?
		  kmdistance.value : 
		  midistance.value 
		  
		  const etaMinutes = Math.ceil(parseFloat(midistance.value.match(/\d+/)[0]) / 333.6);
		  // console.log("桥",distance.value,etaMinutes);
		markers.value = [
		  {
			id: 1,       //用户位置
			latitude: parseFloat(orderDetails.value.latitude),
			longitude: parseFloat(orderDetails.value.longitude),
			callout: {
			          content: `距离用户${distance.value},预计${etaMinutes}分钟到达`, // 气泡窗口内容
			          color: '#333', // 文字颜色
			          fontSize: 10, // 字体大小
			          borderRadius: 5, // 边框圆角
			          bgColor: '#fff', // 背景颜色
			          padding: 10, // 内边距
					  borderWidth: 1,          // 边框宽度
					  borderColor: 'rgba(0, 0, 0, 0.1)', // 浅灰色半透明边框（模拟阴影）
			          display: 'ALWAYS', // 始终显示
			        },
		  },
		]
		console.log("markers",markers.value);
	  } else {
	    console.error("位置上传失败：", uploadRes.data.message || "未知错误");
	  }
	} catch (error) {
	  console.error("位置上传失败：", error);
	}

}
// 开始/停止轮询
const togglePolling = () => {
	console.log(pollingActive.value);
  if (pollingActive.value) {
    stopriderPolling();
  } else {
    startupriderPolling();
  }
};
// 开始轮询
const startupriderPolling = () => {
  hasShownToast.value = false; //  重置提示状态（每次重新轮询时允许再次提示）
  pollingActive.value = true;
  // 先立即获取一次
  weixiuUploadLocation();
  // 设置定时轮询
  pollInterval.value = setInterval(async () => {
	  console.log("5秒轮训");
    await weixiuUploadLocation();
  }, 5000);
  // uni.showToast({ title: '已开启位置自动更新', icon: 'none' });
};

// 停止轮询
const stopriderPolling = () => {
	console.log("停止轮训",pollInterval.value);
  if (pollInterval.value) {
    clearInterval(pollInterval.value);
    pollInterval.value = null;
  }
  pollingActive.value = false;
  // uni.showToast({ title: '已停止位置自动更新', icon: 'none' });
};

const arrive = async()=>{
	console.log("midistance",parseFloat(midistance.value.match(/\d+/)[0]));
	if(orderDetails.value.type==1){
		if(parseFloat(midistance.value.match(/\d+/)[0])>= 200){
			uni.showToast({
			  title: '距离用户位置较远',
			  icon: 'none'
			});
			return;
		}
	}
	const res = await weixiuArrive({
		orderid:orderid.value,
		shopid:userInfo.value.id,
	})
	if(res.data.code == "200"){
		console.log("已到达维修地点");
		isArrive.value = true
		uni.offLocationChange(); // 停止监听位置变化
		 uni.stopLocationUpdate()
		 orderDetail()
		 stopriderPolling()
		markers.value = [
		  {
			id: 1,       //用户位置
			latitude: parseFloat(orderDetails.value.latitude),
			longitude: parseFloat(orderDetails.value.longitude),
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
		  },
		]
		// if (locationInterval.value) {
		//     // clearInterval(locationInterval.value);
		//     // locationInterval.value = null;
		// 	 uni.offLocationChange(); // 停止监听位置变化
		// 	 uni.stopLocationUpdate()
		//     console.log("位置上报已停止");
		//   }
	}
	
	 
}

const weixiuSuccess = async()=>{
	const res = await serviceFinish({
		orderid:orderid.value,
		shopid:userInfo.value.id,
	})
	if(res.data.code == "200"){
		console.log("维修完成");
		uni.showToast({
			title:"提醒用户二次确认维修完成",
			icon:"none",
			duration: 300 // 与跳转延时保持一致
		})
		setTimeout(()=>{
			uni.redirectTo({
				url:orderListUrl.value
			})
		},3000)
	}
}
onLoad((options)=>{
	orderid.value = options.orderid
	from.value = options.from
	entry.value = options.entry === 'home' ? 'home' : 'my'
})
onMounted(async()=>{
	console.log("11111",markers);
	// console.log(isUploadLocation.value);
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
			// await orderDetail()
			startPolling()
			// // 调用地图实例更新中心点
			//  mapContext.value = uni.createMapContext('map3');
			//   mapContext.value.moveToLocation({
			//     latitude: latitude.value,
			//     longitude: longitude.value,
			//   });
			getlufeiguiding()
			// getuserinformation()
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
  min-height: 100vh;
  position: relative;
  background-color:  #F2F4F5;
  box-sizing: border-box;
}
.content{
	padding: 32rpx;
	font-size: 30rpx;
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
	width: 190rpx;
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
	border-radius: 50%;
}
.shop-info .right{
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	height: 120rpx;
	width: 500rpx;
}
.item-bai.shop-info .yuyueor{
	justify-content: center;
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
.dingjia .fei{
	display: flex;
	align-items: center;
}
.btn{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	text-align: center;
	margin-top:50rpx ;
}
.btn:last-child{
	margin-top: 30rpx;
}
input{
	border-bottom: 1px solid rgba(0,0,0,0.1);
	/* text-align: center; */
}
</style>
