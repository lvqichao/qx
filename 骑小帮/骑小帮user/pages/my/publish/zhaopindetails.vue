<template>
	<view class="container">
		<view class="content">
			<view class="top">
				<view class="top-1">
					<view class="title">{{jobDetails?.title}}</view>
					<text>{{jobDetails?.pay}}</text>
				</view>
				<view class="top-2">
					<view class="">
						<image :src="`${baseimg}/weizhi.png`" mode=""></image>
						<text class="addr">{{places}}</text>
					</view>
					<view class="">
						<image :src="`${baseimg}/xueli.png`" mode=""></image>
						<text>{{jobDetails?.xl}}</text>
					</view>
					<view class="">
						<image :src="`${baseimg}/jingyan.png`" mode=""></image>
						<text>{{jobDetails?.years}}</text>
					</view>
				</view>
			</view>
			<view class="nvshi">
				<view class="left">
					<!-- <image :src="`${baseimg}/news2.png`" mode=""></image> -->
					<view class="info">
						<!-- <view>{{jobDetails?.name}}</view> -->
						<text>骑小帮·HR</text>
					</view>
				</view>
				<view class="right" @click="toMoreJob(jobDetails.add_id,jobDetails.add_identity)">
					<text>更多职位</text>
					<image :src="`${baseimg}/more.png`" mode=""></image>
				</view>
			</view>
			<view class="zhiwei-details">
				<view class="title">职位详情</view>
				<r-text-ellipsis
					:rows="showRows"
					:content="jobDetails?.text"
					expandText="展开"
					collapseText="收起"
					:fontSize="12"	
				></r-text-ellipsis>
				<!-- <view class="details">{{jobDetails?.text}}</view> -->
			</view>
			<view class="logo-jieshao">
				<view class="left">
					<image v-if="addinfoImg" :src="addinfoImg" mode="aspectFill"></image>
					<view class="left-name">
						<view class="">{{addinfoShopName}}</view>
						<text>到岗时间：{{jobDetails?.time}}</text>
					</view>
				</view>
				<!-- <image :src="`${baseimg}/more.png`" mode=""></image> -->
			</view>
			<view class="gongzuohuanjing">
				<view class="title">工作环境</view>
				<view class="images">
					<view class="" v-for="(item,index) in jobDetails?.imgs" :key="index" @click="previewImage(index)">
						<image :src="item" mode="aspectFill"></image>
					</view>
				</view>
				<!-- <view class="images">
					<view class="" >
						<image @tap="previewImage" :src="`${baseimg}/che.png`" mode=""></image>
					</view>
					<view class="" >
						<image @tap="previewImage" :src="`${baseimg}/che2.png`"  mode=""></image>
					</view>
				</view> -->
			</view>
			<view class="map" @click="openNavigation">
				<map
					  id="map"
					  :longitude="longitude"
					  :latitude="latitude"
					  scale="14"
					  :markers="markers"
					  show-location
					   @tap="openNavigation"
					  style="width: 686rpx; height: 400rpx;border-radius:24rpx"
					></map>
			</view>
			<button v-if="!isEdit || myjob" class="baoming" @click="applyJob">报名</button>
			<button  v-if="isEdit" class="baoming" @click="editZhaoPinDetail">编辑</button>
			<button  v-if="isEdit" class="baoming" @click="delJob">删除招聘信息</button>
		</view>
	</view>
</template>

<script setup>
import {ref,onMounted} from 'vue'
import {onLoad} from '@dcloudio/uni-app'
import {jobInfo,jobtypelist,jobDelete,jobApply} from "../../../service/sys/job"
import {baseimg,baseimage,apiKey} from "../../../config/config"
import {getuserInfo} from "../../../service/sys/user"
import {shopInfo} from "../../../service/sys/shop"
import {ensureLoginAndCertified, getStoredUserInfo} from "../../../utils/authGuard"

const userInfo = ref()
const jobid = ref();
const addid = ref()
const addidentity = ref()
const addUserInfo = ref()
const addinfoShopName = ref()
const addinfoImg = ref()
const jobDetails = ref()
const jobTypes = ref([])  //招聘种类
const chooseType = ref()
const isEdit = ref(false)  //从我的发布进入可以编辑
const places = ref()
const selectedAddress = ref("")
const myjob = ref(false)
const showRows = ref(10)
import { AMapWX } from '../../../static/libs/amap-wx.130'
const amap = new AMapWX({
	key: apiKey, // 👈 这里填高德小程序Key
});

//地图
let longitude = ref(116.39742);
let latitude = ref(39.909);
let locationInfo =ref(null);
let markers = ref([
	 {
	    id: 1,
	    latitude: 39.909,             // 标记点纬度
	    longitude: 116.39742,         // 标记点经度
	    // iconPath: `${baseimg}/biaodian2.png`, // 标记图标路径
	    // width: 30,                    // 图标宽度
	    // height: 30,                   // 图标高度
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
	  },
]);
// const toMoreJob = ()=>{
// 	// 将对象转换为查询字符串
// 	const query = encodeURIComponent(JSON.stringify(jobDetails));
	
// 	uni.navigateTo({
// 	  url: `/pages/morejob/morejob?data=${query}`
// 	});
// }
const getzhaopinDetails = async()=>{
	const res = await jobInfo({
		jobid:jobid.value
	})
	if(res.data.code == "200"){
		jobDetails.value=res.data.data
		console.log("jobDetails",jobDetails.value);
		// console.log(parseFloat(jobDetails.value.longitude), parseFloat(jobDetails.value.latitude));
		longitude.value = parseFloat(jobDetails.value.longitude)
		latitude.value = parseFloat(jobDetails.value.latitude)
		addid.value = jobDetails.value.add_id
		addidentity.value = jobDetails.value.add_identity
		await getAddressFromCoordinates(latitude.value,longitude.value)
		if(addidentity.value == 1){
			await getAddUserInfo(addid.value)
			addinfoImg.value = addUserInfo.value.head_img?`${baseimage}${addUserInfo.value.head_img}`:''
			addinfoShopName.value = addUserInfo.value.nickname
		}else if(addidentity.value == 2){
			await getAddShangInfo(addid.value)
			addinfoShopName.value = addUserInfo.value.shop_name
			addinfoImg.value = addUserInfo.value.logo_img
		}
		console.log("addUserInfo",addUserInfo.value);
	}
	const resTypes = await jobtypelist({
		uid:addid.value,
		identity:addidentity.value
	})
	jobTypes.value = Array.isArray(resTypes.data.data) ? resTypes.data.data : []
	
	chooseType.value = jobTypes.value.find(jobType => jobType.id === jobDetails.value.job_type)?.name
	// console.log("chooseType",chooseType.value);
}
const getAddUserInfo = async(id)=>{
	const res = await getuserInfo({
		uid:id
	})
	if(res.data.code=="200"){
		addUserInfo.value = res.data.data
	}
}
const getAddShangInfo = async(id)=>{
	const res = await shopInfo({
		shopid:id,
		latitude:"",
		longitude:""
	})
	if(res.data.code=="200"){
		addUserInfo.value = res.data.data
	}
}
const extractDetailedAddress = (fullAddress) => {
  // 匹配 "XXX市" 之后的所有内容
  const regex = /.*?省(.*)/;
  const match = fullAddress.match(regex);
  return match ? match[1].trim() : fullAddress.trim();
};
// 通过经纬度获取地址（逆地理编码）
const getAddressFromCoordinates = async (latitude, longitude) => {
  try {
    const res = await new Promise((resolve, reject) => {
      amap.getRegeo({
        location: `${longitude},${latitude}`,
        success: resolve,
        fail: reject
      });
    });
    if (res && res.length > 0) {
      const regeocodeData = res[0].regeocodeData;
      const addressComponent = regeocodeData.addressComponent;

      // 处理城市信息（兼容直辖市情况）
      const city = (!addressComponent.city || addressComponent.city.length === 0)
        ? addressComponent.province 
        : addressComponent.city.replace(/市$/, '');
      places.value = `${city} · ${addressComponent.district} · ${addressComponent.township}`;
      selectedAddress.value = extractDetailedAddress(regeocodeData.formatted_address);
      
      // 更新地图标记
      markers.value = [{
        ...markers.value[0],
        latitude,
        longitude,
        callout: {
          ...markers.value[0]?.callout,
          content: selectedAddress.value || '未知位置'
        }
      }];
    } else {
      throw new Error('未返回有效地址数据');
    }
  } catch (err) {
    console.error('逆地理编码失败:', err);
    uni.showToast({
      title: err.info || '获取地址失败',
      icon: 'none'
    });
    
    // 失败时设置默认值
    markers.value[0].callout.content = '未知位置';
  }
};
const editZhaoPinDetail = ()=>{
	uni.navigateTo({
		url:`/pages/my/publish/addjoblist?jobid=${jobid.value}&isEdit=true`
	})
}
const openNavigation = ()=>{
	  console.log("点击地图");
      uni.openLocation({
        latitude:parseFloat(jobDetails.value.latitude),
        longitude:parseFloat(jobDetails.value.longitude),
        name: jobDetails.value.place,
        address:`${jobDetails.value.city}${jobDetails.value.place}`,
        scale: 18, // 缩放比例
      });
}
const toMoreJob  =(id,identity)=>{
	uni.navigateTo({
		url:`/pages/index/morejob?addId=${id}&identity=${identity}`
	})
}
const applyJob = async()=>{
	if (!await ensureLoginAndCertified()) return
	userInfo.value = getStoredUserInfo()
	const res = await jobApply({
		uid:userInfo.value.id,
		jobid:jobid.value
	})
	console.log(res);
	if(res.data.code=="200"){
		console.log(res);
		uni.showToast({
			title:res.data.msg,
			icon:"none"
		})
	}
}
const delJob = async()=>{
	const res = await jobDelete({
		jobid:jobid.value,
	})
	if(res.data.code == "200"){
		  uni.showToast({
			title: '删除成功',
			icon: 'success',
		  });
		  setTimeout(() => {
			uni.redirectTo({ 
				url: '/pages/my/publish/zhaopublish' ,
			}); 
		  }, 1000);
	}else{
		 // 登录失败，提示错误信息
		  uni.showToast({
			title: res.data.msg || '删除车辆失败，请重试',
			icon: 'none',
		  });
	}
}
const previewImage = (currentIndex)=>{
	// console.log("预览",currentIndex,jobDetails.value.imgs);
    uni.previewImage({
        current: currentIndex, // 当前显示的图片 URL
        urls: jobDetails.value.imgs, // 需要预览的图片 URL 列表
        success: (res) => {
          console.log('预览成功', res);
        },
        fail: (err) => {
          // console.error('预览失败', err);
        }
    });
}
onMounted(()=>{
	try{
		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
		if(userInfoStr){
			// 将字符串解析为对象
			userInfo.value = JSON.parse(userInfoStr);
		}else{
			userInfo.value = null
		}
		getzhaopinDetails()
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
onLoad((options) => {
	// console.log("options",options);
  jobid.value = options.jobid
  if(options.isEdit){
	  isEdit.value = JSON.parse(options.isEdit);
  }
  if(options.myjob){
	  myjob.value = JSON.parse(options.myjob);
  }
});


// 地图点击事件处理   
// web端map组件tap事件不支持返回经纬度
const onMapTap = (e) => {
	// console.log("e",e);
  const { latitude: tapLatitude, longitude: tapLongitude } = e.detail;
  // console.log('点击位置:', { latitude: tapLatitude, longitude: tapLongitude });
  // 更新中心点坐标
  longitude.value = tapLongitude;
  latitude.value = tapLatitude;
  // 更新标记点位置
  markers.value[0] = {
    id: 1,
    latitude: tapLatitude,
    longitude: tapLongitude,
    // iconPath: `${baseimg}/biaodian2.png`,
    // width: 30,
    // height: 30,
  };
};
</script>

<style scoped>
.container{
	width: 750rpx;
	background: #F6F6F6;
	min-height: 100vh;
}
.content{
	margin-top: 24rpx;
	background-color: #fff;
	width: 750rpx;
	padding: 32rpx;
	box-sizing: border-box;
} 
.content .top{
	height: 164rpx;
	border-bottom: 1px solid rgba(0,0,0,0.1);
}
.content .top .top-1,.content .top .top-2{
	display: flex;
	align-items: center;
}
.content .top .top-1{
	justify-content: space-between;
	font-weight: bold;
	font-size: 40rpx;
	color: #333333;
	margin-bottom: 34rpx;
}
.content .top .top-1 text{
	font-weight: bold;
	font-size: 32rpx;
	color: #F3AC40;
}
.content .top .top-2{
	flex-wrap: wrap;
}
.content .top .top-2 view{
	display: flex;
	align-items: center;
	margin-right: 20rpx;
	font-size: 24rpx;
	color: #999999;
}
.content .top .top-2 view image{
	width: 28rpx;
	height: 28rpx;
	margin-right: 8rpx;
}
.content .nvshi{
	height: 152rpx;
	border-bottom: 1px solid rgba(0,0,0,0.1);
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.nvshi .left{
	display: flex;
	align-items: center;
}
.nvshi .left image{
	width: 88rpx;
	height: 88rpx;
	border-radius: 50%;
	margin-right: 32rpx;
}
.nvshi .left .info{
	font-weight: bold;
	font-size: 28rpx;
	color: #333333;
}
.nvshi .left .info text{
	margin-top: 22rpx;
	font-size: 24rpx;
	color: #999999;
	font-weight: 400;
}
.nvshi .right{
	display: flex;
	align-items: center;
	font-size: 24rpx;
	color: #999999;
}
.nvshi .right image{
	width: 40rpx;
	height: 40rpx;
	margin-left: 8rpx;
}
.zhiwei-details{
	padding: 32rpx 0;
	border-bottom: 1px solid rgba(0,0,0,0.1);
	user-select: text;
}
.zhiwei-details .title,.gongzuohuanjing .title{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
}
.zhiwei-details .title{
	margin-bottom: 32rpx;
}
.zhiwei-details .details{
	font-weight: 400;
	font-size: 28rpx;
	color: #333333;
	line-height: 40rpx;
	margin-top: 32rpx;
}
.logo-jieshao{
	border-bottom: 1px solid rgba(0,0,0,0.1);
	padding: 32rpx 0;
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.logo-jieshao .left{
	display: flex;
	align-items: center;
}
.logo-jieshao .left image{
	width: 104rpx;
	height: 104rpx;
	margin-right: 24rpx;
	border-radius: 20rpx;
}
.logo-jieshao .left-name{
	font-size: 32rpx;
	color: #333333;
}
.logo-jieshao .left-name text{
	font-size: 28rpx;
	color: #999999;
	margin-top: 16rpx;
}
.logo-jieshao .more{
	width: 40rpx;
	height: 40rpx;
}
.gongzuohuanjing{
	margin: 32rpx 0;
	border-bottom: 1px solid rgba(0,0,0,0.1);
}
.gongzuohuanjing .images{
	margin-top: 32rpx;
	display: flex;
	align-items: center;
	flex-wrap: wrap;
}
.gongzuohuanjing .images image{
	width: 200rpx;
	height: 200rpx;
	margin-bottom: 24rpx;
}
.gongzuohuanjing .images view{
	margin-right:20rpx !important;
}
.gongzuohuanjing .images view:last-child{
	margin-right:0rpx
}
.map{
	width: 686rpx;
	 height: 400rpx;
	 border-radius:24rpx;
	 overflow: hidden;
}
.baoming{
	margin-top: 90rpx;
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	text-align: center;
}
.baoming:last-child{
	margin-top: 20rpx;
}
.addr{
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}
</style>
