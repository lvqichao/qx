<template>
  <view class="container">
	  <cc-myTabbar :tabBarShow="2"></cc-myTabbar>
	<view class="dingwei" @click="getweizhi">
		<image :src="`${baseimg}/ding.png`" mode=""></image>
	</view>
    <view class="help-map">
		<!-- <uni-map-commen></uni-map-commen> -->
    	<map
    		  id="map"
    		  :longitude="longitude"
    		  :latitude="latitude"
    		  scale="14"
    		  :markers="markers"
    		  show-location
			  :show-compass="showCompass" 
    		  @tap="onMapTap"
    		  style="width: 100%; height: 825rpx;"
    		></map>
    </view>
    <view class="form-container">
		<view class="location">
			<image :src="`${baseimg}/lan-local.png`" mode=""></image>
			<view class="currentAddress" id="getDangqianweizhi">{{currentAddress}}	</view>
		</view>
      <view class="form-item rescue-block">
        <view class="rescue-title">
        	<text class="rescue-title-main">救援服务选择</text>
        	<text class="rescue-title-sub">需要什么救援</text>
        </view>
        <view class="rescue-grid">
        	<view
        	  v-for="(category, index) in rescueCategories"
        	  :key="category.id"
        	  class="rescue-item"
        	  :class="{ active: chooseCategoryIndex === index }"
        	  @click="handleCategorySelect(index)"
        	>
        	  {{ category.name }}
        	</view>
        </view>
        <view v-if="currentItems.length" class="rescue-sub-block">
        	<view class="rescue-sub-title">请选择具体故障</view>
        	<view class="rescue-grid">
        	  <view
        	    v-for="item in currentItems"
        	    :key="item.id"
        	    class="rescue-sub-item"
        	    :class="{ active: chooseItemId === item.id }"
        	    @click="handleItemSelect(item)"
        	  >
        	    <text class="rescue-sub-name">{{ item.name }}</text>
        	    <text class="rescue-sub-price">{{ item.price }}元起</text>
        	  </view>
        	</view>
        </view>
        <view class="rescue-note">以上选项价格因配件型号不同 以师傅出价为准</view>
      </view>
      <view class="form-item">
        <text>故障描述</text>
        <input placeholder-style="color:#999;" placeholder="请输入" v-model="text"></input>
      </view>
      <view class="form-item up-img">
        <text>上传故障、车辆及牌照图片</text>
           <up-upload
        	  class="uploaded-image"
        	  width="95"
        	  height="95"
        	  :fileList="fileList"
        	  @afterRead="afterRead"
        	  @delete="deletePic"
        	  name="default"
        	  multiple
        	  :maxCount="6"
        	  :previewImage="true"
        	  uploadIcon="plus"
        	  imageMode="aspectFill"
        	  previewImage
        	></up-upload>
      </view>
	  <view class="helpButton" @click="getweizhi">点击精准定位</view>
      <view class="helpButton" :class="{ 'helpButton-disabled': isSubmitting }" @click="handleRequest">
		{{ isSubmitting ? '提交中...' : '请求救援' }}
	  </view>
    </view>
	<!-- <image :src="`${baseimg}/my-shou.png`" mode=""></image> -->
  </view>
</template>
 
<script setup>
import {ref,computed,onMounted } from 'vue'
import {onReady} from '@dcloudio/uni-app'
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import {baseimg,base,baseimage,apiKey} from "../../config/config"
import {rescueList} from "../../service/sys/shop"
import {servicePublish, ownOrder} from "../../service/sys/service"
import {ensureLoginAndCertified, getStoredUserInfo, isLoggedIn} from "../../utils/authGuard"

import { AMapWX } from '../../static/libs/amap-wx.130'
const amap = new AMapWX({
	key: apiKey, // 
});
const userInfo = ref()
const rescueCategories = ref([])
const chooseCategoryIndex = ref(-1)
const chooseItemId = ref(0)
const chooseItem = ref(null)
const currentItems = computed(() => {
	const category = rescueCategories.value[chooseCategoryIndex.value]
	return category && Array.isArray(category.items) ? category.items : []
})
const text = ref()
const fileList = ref([]);
const img = ref([])
const images = ref([])
//地图
const longitude = ref();  //经度
const latitude = ref();  //纬度
const locationInfo =ref(null);
const currentAddress = ref('正在获取当前位置...')
const isSubmitting = ref(false)
const markers = ref([{
	id: 1,
	latitude: 68.66,
	longitude: 26.59,
	// iconPath:`${baseimg}/biaodian2.png`,
	// with:15,
	// height:20,
	callout: {
	          content: '定位中...', // 气泡窗口内容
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
	// with:20,
	// height:30
}]);
onShareAppMessage(() => {
  return {
    title: '骑小帮出行',
    path: '/pages/help/index'
  }
})

onShareTimeline(() => {
  return {
    title: '骑小帮出行'
  }
})
const showCompass = ref(true)
const reverseGeocode = (latitude, longitude)=>{
	amap.getRegeo({
	    location: `${longitude},${latitude}`,
	    success: (res) => {
	      if (res[0] && res[0].regeocodeData) {
			console.log("ress",res);
	        // currentAddress.value = res[0].regeocodeData.formatted_address;
			currentAddress.value = res[0].name?res[0].name : res[0].regeocodeData.formatted_address;
	        markers.value[0].callout.content = currentAddress.value; // 更新气泡文字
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
}
let onMapTap =(e)=>{
// 获取点击点的位置信息
	// console.log(e);
	let { latitude: tapLatitude, longitude: tapLongitude }= e.detail
	locationInfo.value ={ latitude: tapLatitude, longitude: tapLongitude }
	console.log('点击位置:',locationInfo.value)
	longitude.value = tapLongitude
	latitude.value = tapLatitude// 更新标记位置(可选)
	markers.value[0].latitude =tapLatitude
	markers.value[0].longitude =tapLongitude
	reverseGeocode(latitude.value,longitude.value)
}
// // 获取当前设备位置
const getweizhi = () => {
	getCurrentLocation()
}

// 绑定点击事件
// document.getElementById('getLocationButton').addEventListener('click', getweizhi);
const handleCategorySelect = (index) => {
	chooseCategoryIndex.value = index
	chooseItemId.value = 0
	chooseItem.value = null
}
const handleItemSelect = (item) => {
	chooseItemId.value = item.id
	chooseItem.value = item
}
const shopServices = async()=>{
	const res = await rescueList({})
	if(res && Array.isArray(res.data?.data)){
		rescueCategories.value = res.data.data
	}
}
// 删除图片
const deletePic = (event) => {
  fileList.value.splice(event.index, 1);
  img.value.splice(event.index, 1);
};
// 新增图片
const afterRead = async (event) => {
  if (!await ensureLoginAndCertified()) return;
  userInfo.value = getStoredUserInfo();
  const lists = [].concat(event.file);
  const firstFileIndex = fileList.value.length;
  lists.forEach((item) => {
    fileList.value.push({
      ...item,
      status: 'uploading',
      message: '上传中',
    });
  });
  try {
    const results = await Promise.all(lists.map((item) => uploadFilePromise(item.url)));
    results.forEach((result, index) => {
      fileList.value[firstFileIndex + index] = {
        ...lists[index],
        status: 'success',
        message: '',
        url: `${baseimage}${result}`,
      };
    });
    img.value.push(...results);
  } catch (error) {
    fileList.value.splice(firstFileIndex, lists.length);
    uni.showToast({
      title: typeof error?.message === 'string' ? error.message : '图片上传失败，请重试',
      icon: 'none'
    });
  }
};
const normalizeUploadPath = (data) => {
  if (data === null || data === undefined) return '';
  if (typeof data === 'object') {
    return normalizeUploadPath(data.data ?? data.url ?? data.path ?? data.file);
  }
  if (typeof data !== 'string') {
    return typeof data === 'number' ? String(data) : '';
  }
  const value = data.trim();
  if (!value) return '';
  try {
    const parsed = JSON.parse(value);
    return parsed === value ? value : normalizeUploadPath(parsed);
  } catch (error) {
    return value.replace(/^"|"$/g, '');
  }
};
// 上传文件到服务器
const uploadFilePromise = (url) => {
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: `${base.req.mapUrl}upimg`,
      filePath: url,
      name: 'img',
      formData: {
        uid: userInfo.value.id,
      },
      success: (res) => {
        const imagePath = normalizeUploadPath(res.data);
        if (res.statusCode !== 200 || !imagePath) {
          reject(new Error('图片上传失败'));
          return;
        }
        resolve(imagePath);
      },
      fail: (err) => {
        reject(err);
      },
    });
  });
};
const getCurrentLocation = ()=>{
	uni.getLocation({
	  type: 'gcj02', // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
	  success: (res) => {
		// console.log(res);
		latitude.value = res.latitude;
		longitude.value = res.longitude;
		markers.value = [
			{
				id: 1,
				latitude: res.latitude,
				longitude: res.longitude,
				// iconPath:`${baseimg}/biaodian2.png`,
				// with:15,
				// height:20,
				callout: {
				          content: '定位中...', // 气泡窗口内容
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
		reverseGeocode(latitude.value,longitude.value)
	    console.log('当前位置的经纬度：', res.longitude,res.latitude);
	  },
	  fail: (err) => {
	    console.error('获取位置失败：', err);
	  }
	});
}
// 隐藏原生tabbar            
onReady(()=>{
	uni.hideTabBar()
})
const onMapReady = (e) => {
  console.log('地图加载完成', e);
  // 地图准备好之后的操作
};





const extractOrderId = (data) => {
  if (data === null || data === undefined) return '';
  if (typeof data === 'object') {
    return data.id || data.orderid || data.orderId || '';
  }
  const value = String(data).trim();
  if (!value || value === '[object Object]') return '';
  try {
    const parsed = JSON.parse(value);
    return typeof parsed === 'object'
      ? parsed?.id || parsed?.orderid || parsed?.orderId || ''
      : String(parsed);
  } catch (error) {
    return value;
  }
};
const findSubmittedOrder = async (submittedAt) => {
  try {
    const res = await ownOrder({
      userid: userInfo.value.id,
      identity: 1
    }, { hideLoad: true, hideErrorToast: true });
    const orderList = Array.isArray(res.data?.data) ? res.data.data : [];
    const finalText = String(text.value || '').trim();
    return orderList
      .filter((item) => {
        const addtime = new Date(String(item.addtime || '').replace(/-/g, '/').replace('T', ' ').split('.')[0]).getTime();
        return Number(item.type) === 1
          && String(item.serviceid) === String(chooseItemId.value)
          && String(item.text || '').trim() === finalText
          && Number.isFinite(addtime)
          && addtime >= submittedAt - 120000;
      })
      .sort((a, b) => {
        const timeA = new Date(String(a.addtime || '').replace(/-/g, '/').replace('T', ' ').split('.')[0]).getTime();
        const timeB = new Date(String(b.addtime || '').replace(/-/g, '/').replace('T', ' ').split('.')[0]).getTime();
        return timeB - timeA;
      })[0];
  } catch (error) {
    console.error('核实救援订单失败:', error);
    return null;
  }
};
const openSubmittedOrder = (orderId) => new Promise((resolve) => {
  uni.showToast({
    title: '下单成功',
    icon: 'success'
  });
  setTimeout(() => {
    const url = orderId
      ? `/pages/my/order/orderdetail?orderid=${encodeURIComponent(orderId)}`
      : '/pages/my/order/order';
    uni.navigateTo({
      url,
      complete: resolve
    });
  }, 500);
});
// 请求救援
const handleRequest = async() => {
   if (isSubmitting.value) return;
   if (!await ensureLoginAndCertified()) return;
   userInfo.value = getStoredUserInfo();
   if (
     !chooseItem.value
     || !String(text.value || '').trim()
     || !img.value.length
   ) {
	   uni.showToast({
	     title: '请填写完整信息',
	     icon: 'none'
	   });
	   return;
   }
   if (!longitude.value || !latitude.value || currentAddress.value === '正在获取当前位置...') {
	   uni.showToast({
	     title: '地理位置获取失败',
	     icon: 'none'
	   });
	   return;
   }

   isSubmitting.value = true;
   const submittedAt = Date.now();
   try {
     const res = await servicePublish({
	   uid: userInfo.value.id,
	   serviceid: chooseItem.value.id,
	   text: String(text.value).trim(),
	   img: img.value,
	   longitude: longitude.value,
	   latitude: latitude.value,
	   place: currentAddress.value
     }, { hideErrorToast: true });
     if (String(res.data?.code) !== '200') {
       throw res.data || new Error('下单失败');
     }
     const orderId = extractOrderId(res.data?.data);
     if (orderId) {
       await openSubmittedOrder(orderId);
       return;
     }
     const order = await findSubmittedOrder(submittedAt);
     await openSubmittedOrder(order?.id);
   } catch (error) {
     const order = await findSubmittedOrder(submittedAt);
     if (order?.id) {
       await openSubmittedOrder(order.id);
       return;
     }
     const message = typeof error?.message === 'string'
       ? error.message
       : typeof error?.msg === 'string'
         ? error.msg
         : '下单状态未确认，请到服务订单中查看后再重试';
     uni.showToast({
       title: message,
       icon: 'none',
       duration: 3000
     });
   } finally {
     isSubmitting.value = false;
   }
}
onMounted(async()=>{
	try{
		getCurrentLocation()
		shopServices()
		if (isLoggedIn()) {
			userInfo.value = getStoredUserInfo()
		} else {
			userInfo.value = null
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
  /* min-height: 100vh; */
  padding-bottom: 120rpx;
  box-sizing: border-box;
  position: relative;
}
.goback{
	width: 72rpx;
	height: 72rpx;
	display: flex;
	justify-content: center;
	align-items: center;
	position: absolute;
	top: 112rpx;
	left: 32rpx;
	background-color: #fff;
	z-index: 10;
}
.dingwei{
	width: 72rpx;
	height: 72rpx;
	position: absolute;
	top: 484rpx;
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
.form-container {
	width: 750rpx;
	/* height: 600rpx; */
	background-color: #fff;
	border-radius: 24rpx 24rpx 0rpx 0rpx; 
	padding-left:32rpx;
	box-sizing: border-box;
	position: absolute;
	top: 644rpx;
	left: 0;
	margin-bottom: 100px;
	padding-bottom: 150rpx;
	box-sizing: border-box;
	z-index:10
}
.location{
	display: flex;
	align-items: center;
	height: 92rpx;
	line-height: 112rpx;
	font-size: 28rpx;
	color: #666666;
	border-bottom: 1rpx solid #f0f0f0;
	margin-right:65rpx;
}
.location .currentAddress{
	width: 306px;
	text-overflow: ellipsis;
	overflow:hidden;
	white-space:nowrap;
}
.location image{
	width: 40rpx;
	height: 40rpx;
}
.form-item {
width: 100%;
  margin: 10px 0 ;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 28rpx;
  color: #333333;
  box-sizing: border-box;
  position: relative;
  
}
.choose{
	display: flex;
	align-items: center;	
	font-size: 28rpx;
	color: #999999;
}
/* .form-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 50rpx 0;
} */
.picker-field{
	display: flex;
	justify-content:flex-end;
	align-items: center;
}
.picker-field text{
	font-size: 28rpx;
	color: #999999;
}
.picker-field image{
	width: 40rpx;
	height: 40rpx;
}
.form-item .chooseMore{
	width: 40rpx;
	height: 40rpx;
	margin-right: 50rpx;
}
.form-item.up-img{
	display: block;
}
.form-item.up-img text{
	display: block;
	margin-bottom: 20rpx;
}
.picker-item {
	height: 60rpx;
	line-height: 60rpx;
}
.choose .picker{
	color: #333333;
}
.choose .picker.placeholder{
	color: #999;
}

textarea {
  width: 60%;
  height: 60rpx;
  line-height: 60rpx;
  padding: 10rpx;
  text-align: right;
  font-size: 28rpx;
  color: #333;
  margin-right: 50rpx;
}

.helpButton{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 38rpx;
	text-align: center;
	line-height: 92rpx;
	margin-bottom: 20rpx;
}
.helpButton-disabled{
	opacity: 0.6;
}
.uploadImg{
	width: 80rpx;
	height: 60rpx;
	text-align: right;
	line-height: 60rpx;
	color: #999;
}
.uploadImg .abs{
	display: flex;
	align-items: center;
	position: absolute;
	right: 0;
}
input{
	text-align: right;
	margin-right: 72rpx;
}


.rescue-block{
	display: block;
	margin: 24rpx 0;
}
.rescue-title{
	display: flex;
	align-items: baseline;
	margin-bottom: 24rpx;
}
.rescue-title-main{
	font-size: 32rpx;
	font-weight: bold;
	color: #333333;
}
.rescue-title-sub{
	font-size: 24rpx;
	color: #999999;
	margin-left: 16rpx;
}
.rescue-grid{
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
}
.rescue-item{
	width: 168rpx;
	min-height: 76rpx;
	line-height: 76rpx;
	text-align: center;
	background: #F7F8FA;
	border: 2rpx solid #F0F0F0;
	border-radius: 12rpx;
	font-size: 24rpx;
	color: #333333;
	margin-bottom: 20rpx;
	padding: 0 4rpx;
	box-sizing: border-box;
	word-break: break-all;
}
.rescue-item.active{
	background: #FFF7EC;
	border-color: #F3AC40;
	color: #F3AC40;
	font-weight: bold;
}
.rescue-note{
	font-size: 22rpx;
	color: #999999;
	margin-top: 4rpx;
}
.rescue-sub-block{
	display: block;
	margin-bottom: 4rpx;
}
.rescue-sub-title{
	font-size: 24rpx;
	color: #666666;
	margin-bottom: 16rpx;
}
.rescue-sub-item{
	width: 210rpx;
	min-height: 92rpx;
	padding: 14rpx 8rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	background: #F7F8FA;
	border: 2rpx solid #F0F0F0;
	border-radius: 12rpx;
	margin-bottom: 20rpx;
	box-sizing: border-box;
	text-align: center;
}
.rescue-sub-item.active{
	background: #FFF7EC;
	border-color: #F3AC40;
}
.rescue-sub-name{
	font-size: 24rpx;
	color: #333333;
	line-height: 32rpx;
	word-break: break-all;
}
.rescue-sub-item.active .rescue-sub-name{
	color: #F3AC40;
	font-weight: bold;
}
.rescue-sub-price{
	font-size: 22rpx;
	color: #F3AC40;
	line-height: 30rpx;
	margin-top: 6rpx;
}

</style>       

