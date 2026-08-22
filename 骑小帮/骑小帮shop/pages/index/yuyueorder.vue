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
						<view class="">n条评价</view>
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
				<!-- <view class="shang-t">
					上门时间 {{shangjiadetails.service_time}}
				</view> -->
			</view>
			
			<view class="location">
				<view class="left">
					<view class="loca">
						<image  :src="`${baseimg}/local.png`" mode=""></image>
						<text>{{shangjiadetails.city}}{{shangjiadetails.place}}</text>
					</view>
					<view class="juli">
						距你{{shangjiadetails.distance.toFixed(1)}}km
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
		<view class="yuyue-form">
			 <view class="form-item">
			      <text class="label">预约车辆</text>
			      <picker mode="selector" :range="vehicles" @change="handleVehicleChange" range-key="name">
			        <view class="picker" :style="{ color: chooseVehicle === '请选择预约车辆' ? '#999' : '#000' }">
			          {{ chooseVehicle }}
					  <image class="choose" :src="`${baseimg}/more.png`" mode=""></image>
			        </view>
			      </picker>
			    </view>
				<view class="form-item">
				  <text class="label">故障类型</text>
				  <picker mode="selector" :range="faultTypes" @change="handleFaultTypeChange" range-key="name">
				    <view class="picker" :style="{ color: chooseFaultType==='请选择故障类型' ? '#999' : '#333' }">
				      {{ chooseFaultType }}
					  <image class="choose" :src="`${baseimg}/more.png`" mode=""></image>
				    </view>
				  </picker>
				</view>
				<view class="form-item">
				  <text  class="label">故障描述</text>
				  <!-- <textarea name="" id="" placeholder="请输入" v-model="text" placeholder-style="color:#999;font-size:28rpx"></textarea> -->
				  <input placeholder-style="color:#999;font-size:28rpx" placeholder="请输入" v-model="text"></input>
				</view>
				
			    <view class="form-item" @click="chooseYuyueTime">
			      <text class="label">预约日期</text>
			      <up-datetime-picker
			     	class="datetimepicker"
			     	:show="show"
			     	v-model="yuyueTime"
			     	:minDate="nowTime"
			     	mode="datetime"
			     	confirmColor="#07c160"
			     	closeOnClickOverlay
			     	@close="closeTime"
			     	@cancel="cancelTime"
			     	@confirm="confirmTime"
			      ></up-datetime-picker>
				  <view class="picker arrive-time">
				  	<text class="chooseedu" :style="{ color: yuyueTime === '请选择预约时间' ? '#999' : '#000' }">{{yuyueTime}}</text>
				  	<image class="time-img" :src="`${baseimg}/more.png`" mode=""></image>
				  </view>
			    </view>
			
				<view class="form-item up-img">
				  <text class="label shangchuan">上传故障图片</text>
				     <up-upload
				  	  class="uploaded-image"
				  	  width="82"
				  	  height="82"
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
			
		</view>
		<button class="submit-order" @click="onSubmit">提交</button>
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"
import {onLoad} from "@dcloudio/uni-app"
import {baseimg,base,baseimage} from "../../config/config"
import {shopInfo,shopService} from "../../service/sys/shop"
import {publishTwo} from "../../service/sys/service"
import {getCycleList} from "../../service/sys/user"

const userInfo = ref()
const shopid = ref()
const longitude = ref()
const latitude = ref()
const longitudeS = ref()
const latitudeS = ref()
const shangjiadetails = ref({})
// 定义表单数据
const text = ref()
const vehicles = ref([]);
const chooseVehicle = ref('请选择预约车辆');
const vehicleIndex = ref(0)

const faultTypes = ref([])
const chooseFaultType = ref("请选择故障类型")
const faultTypeIndex = ref(0)

const show = ref(false);
const nowTime = ref(new Date().getTime());
const yuyueTime = ref("请选择预约时间"); // 默认值设置为当前时间

const fileList = ref([]);
const img = ref([])

const selectedDate = ref('');
const selectedTime = ref('');
const selectedFaultType = ref('');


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
const makePhone = ()=>{
	uni.makePhoneCall({
		phoneNumber:shangjiadetails.value.contact_phone
	})
}
const getMyCycleLists = async()=>{
	const res = await getCycleList({
		uid:userInfo.value.id
	})
	if(res.data.code == "200"){
		vehicles.value = res.data.data
		console.log("车辆列表",vehicles.value);
	}
}
const shopServices = async()=>{
	const res = await shopService({})
	if(res){
		faultTypes.value = res.data.data
	}
}
const handleVehicleChange = (e)=>{
	vehicleIndex.value = e.detail.value;
	chooseVehicle.value = vehicles.value[vehicleIndex.value].name; // 更新显示文本
}
const handleFaultTypeChange = (e)=>{
  faultTypeIndex.value = e.detail.value;
  chooseFaultType.value = faultTypes.value[faultTypeIndex.value].name; // 更新显示文本
}
const chooseYuyueTime = ()=>{
	show.value = true
}
const closeTime = ()=>{
	show.value = false
}
// 格式化日期时间
function formatDateTime(timestamp) {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`;
}
const confirmTime = (e)=>{
	console.log(e);
	yuyueTime.value = formatDateTime(e.value)
	console.log(yuyueTime.value);
	show.value = false
}
const cancelTime = ()=>{
	show.value = false
}
// 删除图片
const deletePic = (event) => {
  fileList.value.splice(event.index, 1);
  jobdetails.value.img.splice(event.index, 1)
};
// 新增图片
const afterRead = async (event) => {
  // console.log(event.file);
  // 当设置 mutiple 为 true 时, file 为数组格式，否则为对象格式
  let lists = [].concat(event.file);
  let fileListLen = fileList.value.length;
  lists.map((item) => {
    fileList.value.push({
      ...item,
      status: 'uploading',
      message: '上传中',
    });
  });
  //并行上传所有文件
  console.log(lists)
  	const uploadPromises = lists .map(list => uploadFilePromise(list.url));
  	const results = await Promise.all(uploadPromises);
  	// 更新 fileList 状态（成功）
  	results.forEach((result, index) => {
  		const fileIndex = fileList.value.length - lists.length + index;
  		fileList.value[fileIndex] = {
  			...lists[index],
  			status: 'success',
  			message: '',
  			// url: result,
			url: `${baseimage}${result}`,
  		};
  	})
  console.log("fileList.value",fileList.value)
};
// 上传文件到服务器
const uploadFilePromise = (url) => {
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: `${base.req.mapUrl}upimg`, // 示例接口地址
      filePath: url,
      name: 'img',
      formData: {
        uid: userInfo.value.id,
      },
      success: (res) => {
		img.value.push(res.data)
        setTimeout(() => {
          resolve(res.data);
        }, 1000);
      },
      fail: (err) => {
        reject(err);
      },
    });
  });
};


// 提交表单
const onSubmit = async() => {
	 uni.showToast({
	   title: '前往用户端预约',
	   icon: 'none'
	 });
  // if(!(vehicleIndex.value+1) || !(faultTypeIndex.value+1) || !text.value || !img.value.length || !yuyueTime.value){
  // 	   uni.showToast({
  // 	     title: '请填写完整信息',
  // 	     icon: 'none'
  // 	   });
  // 	   return;
  // }
  // const res = await publishTwo({
	 //  uid:userInfo.value.id,
	 //  shopid:shopid.value,
	 //  cycleid:vehicles.value[vehicleIndex.value].id,
	 //  serviceid:faultTypes.value[faultTypeIndex.value].id,
	 //  text:text.value,
	 //  img:img.value,
	 //  servetime: yuyueTime.value
  // })
  // if(res.data.code=="200"){
	 //  // uni.showToast({
	 //  //   title: '提交成功',
	 //  //   icon: 'success'
	 //  // });
  // }
};
onLoad((options)=>{
	console.log(options);
	shopid.value = parseInt(options.shopid)
	longitude.value = parseFloat(options.longitudeUser)
	latitude.value = parseFloat(options.latitudeUser)
	getshopinfo()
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
			getMyCycleLists()
			shopServices()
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
	/* height: 100vh; */
	padding: 32rpx;
	background: #F6F6F6;
}
.head{
	width: 686rpx;
	height: 378rpx;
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
}
.location .right .dao{
	margin-right: 32rpx;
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
.yuyue-form{
	width: 686rpx;
	padding: 24rpx;
	background: #FFFFFF;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	box-sizing: border-box;
} 
.form-item{
	margin: 10px 0 ;
	/* margin: 24rpx 0; */
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.form-item .label{
	font-size: 28rpx;
	color: #333333;
}
.picker{
	display: flex;
	align-items: center;
	font-size: 28rpx;
	color: #999999;
}
.picker image{
	width: 40rpx;
	height: 40rpx;
}
input{
	text-align: right;
	font-size: 28rpx;
	color: #333;
	width: 400rpx;
}
textarea{
	font-size: 28rpx;
	color: #333;
}
.shangchuan{
	margin-bottom: 24rpx;
	display: block;
}
.up-img{
	display: block;
}
.submit-order{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	text-align: center;
	margin-left: 0;
	margin-top: 30rpx;
}
</style>
