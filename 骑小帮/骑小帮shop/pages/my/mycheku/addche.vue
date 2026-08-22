<template> 
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>添加车辆</text>
		</view>
		<view class="content">
			<view class="form">
				<!-- 自定义名称 -->
				    <view class="form-item">
				      <text class="label">自定义名称</text>
				      <input v-model="form.customName" placeholder="请输入" placeholder-style="font-size: 28rpx; color: #999; font-weight: 400;"/>
				    </view>
				
				    <!-- 车辆品牌 -->
				    <view class="form-item">
				      <text class="label">车辆品牌</text>
				      <picker mode="selector" :range="brands" @change="onBrandChange">
				        <view class="picker"  :style="{ color: form.brand ? '#333' : '#999',fontWeight:400 }">
				          {{brandResult || '请选择品牌' }}
						  <image class="choose-pinpai" :src="`${baseimg}/gomore2.png`"></image>
				        </view>
				      </picker>
				    </view>
					
					<!-- 车辆类型 -->
					<view class="form-item">
					  <text class="label">车辆类型</text>
					  <picker mode="selector" :range="types" @change="onTypeChange">
					    <view class="picker"  :style="{ color: form.type ? '#333' : '#999' ,fontWeight:400 }">
					      {{ typeResult || '请选择车辆类型' }}
						  <image class="choose-pinpai" :src="`${baseimg}/gomore2.png`"></image>
					    </view>
					  </picker>
					</view>
				
				    <!-- 车牌号码 -->
				    <view class="form-item">
				      <text class="label">车牌号码</text>
				      <input v-model="form.plateNumber" placeholder="请输入" placeholder-style="font-size: 28rpx; color: #999; font-weight: 400;"/>
				    </view>
					
					<!-- 行车证 -->
					<view class="form-item">
					  <text class="label">行车证</text>
					  <input v-model="form.xingchezheng" placeholder="请输入" placeholder-style="font-size: 28rpx; color: #999; font-weight: 400;"/>
					</view>
					
					<!-- 发动机/电池信息 -->
					<view class="form-item">
					  <text class="label">发动机/电池信息</text>
					  <input v-model="form.motor" placeholder="请输入" placeholder-style="font-size: 28rpx; color: #999; font-weight: 400;"/>
					</view>
				
				    <!-- 车架号（选填） -->
				    <view class="form-item">
				      <text class="label">车架号(选填)</text>
				      <input v-model="form.frameNumber" placeholder="请输入" placeholder-style="font-size: 28rpx; color: #999; font-weight: 400;"/>
				    </view>
				
				    <!-- 购车门店（选填） -->
				    <view class="form-item">
				      <text class="label">购车门店(选填)</text>
				      <input v-model="form.store" placeholder="请输入" placeholder-style="font-size: 28rpx; color: #999; font-weight: 400;"/>
				    </view>
			</view>
			<view class="up-img">
				<!-- 上传图片 -->
				  <text class="label">上传图片</text>
				  <view class="button">
					  <image class="jiahao" v-if="upSuccess" :src="`${baseimg}/up-img.png`" mode=""></image>
					 <up-upload
					    class="uploaded-image"
					    :class="{'z-op': !upSuccess}"
					    width="100"
					    height="100"
					    :fileList="fileList"
					    @afterRead="afterRead"
					    @delete="deletePic"
					    name="2"
					    multiple
					    :maxCount="1"
						:previewImage="true"
					  ></up-upload>
					  
					  <!-- <image class="uploaded-image"  v-if="edit" :src="form.imageUrl"/> -->
				</view>
			</view>
			<!-- 提交按钮 -->
			<view v-if="edit" class="addsuccess" @click="editche">确认编辑</view>
			<view v-if="edit" class="addsuccess" @click="delche">删除车辆</view>
			<view  v-if="!edit" class="addsuccess" @click="submitForm">添加</view>
		</view>
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"
import { onLoad } from "@dcloudio/uni-app"; 
import {baseimg,base,baseimage} from "../../../config/config"
import {addCycle,infoCycle,editCycle,deleteCycle} from "../../../service/sys/user"
import customNavBar  from '../../../navbar/customNavBar';

const userInfo = ref(null)
// 表单数据
const form = ref({
  customName: '', // 自定义名称
  brand: '', // 车辆品牌 
  type:"",   //车辆类型  1电动车 2摩托车
  plateNumber: '', // 车牌号码
  xingchezheng:"",
  motor:"",  //发动机信息
  frameNumber: '', // 车架号
  store: '', // 购车门店
  imageUrl: '', // 上传的图片 URL
});
const brandResult = ref("")
const typeResult = ref("")

// 车辆类型
const types = ref(['电动车', '摩托车']);
// 车辆品牌列表
const brands = ref(['雅迪', '五星钻豹',"小刀"]);
let edit= ref(false)
let cycleid = ref()
let upSuccess = ref(true)
let fileList = ref([]); 
const {titleHeight,whiteHeight} = customNavBar()

// 选择车辆品牌
const onBrandChange = (event) => {
  const index = parseInt(event.detail.value);
  form.value.brand = index+1;
  brandResult.value = brands.value[index]
};

const onTypeChange = (event) => {
  const index = parseInt(event.detail.value);
  form.value.type = index+1;
  typeResult.value = types.value[index]
};
// 删除图片
const deletePic = (event) => {
  fileList.value.splice(event.index, 1);
  if (fileList.value.length === 0) {
    upSuccess.value = true; // 如果没有上传图片，显示默认图片
  }
};
// 新增图片
const afterRead = async (event) => {
  // console.log(event.file);
  // form.value.imageUrl = event.file[0].url; // 保存上传的图片路径
  upSuccess.value = false; // 显示上传的图片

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

  for (let i = 0; i < lists.length; i++) {
    const result = await uploadFilePromise(lists[i].url);
    let item = fileList.value[fileListLen];
    fileList.value.splice(fileListLen, 1, {
      ...item,
      status: 'success',
      message: '',
      url: `${baseimage}${result}`,
    });
    fileListLen++;
  }
  // console.log(fileList.value);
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
		// console.log("图片上传成功",res);
		form.value.imageUrl = res.data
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
const submitForm = async() => {
  if (!form.value.customName || !form.value.brand || !form.value.type || !form.value.plateNumber || !form.value.xingchezheng || !form .value.motor) {
    uni.showToast({
      title: '请填写完整信息',
      icon: 'none',
    });
    return;
  }
  if (!form.value.imageUrl) {
    uni.showToast({
      title: '请上传车辆图片',
      icon: 'none',
    });
    return;
  }
  const res = await addCycle({
  	uid:userInfo.value.id,
  	name:form.value.customName,
  	type:form.value.type,
  	brandid:form.value.brand,
  	power:form.value.motor,
  	number: form.value.plateNumber,
  	xcz:form.value.xingchezheng,
  	img:form.value.imageUrl
  })
  if(res.data.code == "200"){
  	  uni.showToast({
  		title: '添加车辆成功',
  		icon: 'success',
  	  });
  	  setTimeout(() => {
  		uni.redirectTo({ 
  			url: '/pages/my/mycheku/index' ,
  		}); 
  	  }, 1000);
  }else{
  	  uni.showToast({
  		title: res.data.msg || '添加车辆失败，请重试',
  		icon: 'none',
  	  });
  }
  // 打印表单数据
  // console.log('提交的表单数据:', form.value);
};
// 编辑时反显
const getCycleInfo = async()=>{
	const res = await infoCycle({
		uid:userInfo.value.id,
		cycleid:cycleid.value
	})
	if(res.data.code === "200"){
		// console.log("编辑时获取车辆信息",res);
		const cheInfo = res.data.data
		upSuccess.value = false
		// console.log(brands.value[parseInt( cheInfo.brandid , 10) - 1]);
		form.value.customName = cheInfo.name
		brandResult.value = brands.value[parseInt( cheInfo.brandid , 10) - 1]
		typeResult.value =  types.value[parseInt( cheInfo.type , 10) - 1]
		form.value.plateNumber = cheInfo.number
		form.value.xingchezheng = cheInfo.xcz
		form.value.motor = cheInfo.power
		const startIndex = cheInfo.img.indexOf("qxb");
		form.value.imageUrl = startIndex !== -1 ? cheInfo.img.substring(startIndex) : "";
		  // 更新 fileList
		fileList.value = [
		  {
			url: cheInfo.img, // 图片的 URL
		  },
		];
		// formList.value[0].url = cheInfo.img
		form.value.brand = parseInt( cheInfo.brandid , 10) 
		form.value.type = parseInt( cheInfo.type , 10) 
	}
	// console.log(fileList.value);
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
		// console.log("用户信息",userInfo.value);
		if(userInfo.value && edit.value){
			getCycleInfo()
		}else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
// 编辑
const editche =async()=>{
	if (!form.value.customName || !form.value.brand || !form.value.type || !form.value.plateNumber || !form.value.xingchezheng || !form.value.motor) {
	  uni.showToast({
	    title: '请填写完整信息',
	    icon: 'none',
	  });
	  return;
	}
	if (!form.value.imageUrl) {
	  uni.showToast({
	    title: '请上传车辆图片',
	    icon: 'none',
	  });
	  return;
	}
	const res = await editCycle({
		uid:userInfo.value.id,
		cycleid:cycleid.value,
		type:form.value.type,
		brandid:form.value.brand,
		power:form.value.motor,
		number: form.value.plateNumber,
		xcz:form.value.xingchezheng,
		img:form.value.imageUrl
	})
	if(res.data.code == "200"){
		// console.log(res);
		  uni.showToast({
			title: '编辑车辆成功',
			icon: 'success',
		  });
		  setTimeout(() => {
			uni.redirectTo({ 
				url: '/pages/my/mycheku/index' ,
			}); 
		  }, 1000);
	}else{
		  uni.showToast({
			title: res.data.msg || '编辑车辆失败，请重试',
			icon: 'none',
		  });
	}
}
const delche = async()=>{
	const res = await deleteCycle({
		uid:userInfo.value.id,
		cycleid:cycleid.value,
	})
	if(res.data.code == "200"){
		  uni.showToast({
			title: '删除车辆成功',
			icon: 'success',
		  });
		  setTimeout(() => {
			uni.redirectTo({ 
				url: '/pages/my/mycheku/index' ,
			}); 
		  }, 1000);
	}else{
		  uni.showToast({
			title: res.data.msg || '删除车辆失败，请重试',
			icon: 'none',
		  });
	}
}
const goback = ()=>{
	uni.redirectTo({
		url:"/pages/my/mycheku/index"
	})
}
onLoad((options)=> {
	edit.value = options.edit === "true"; // 转换为布尔值
	cycleid.value = options.cycleid
})
</script>

<style scoped>
.container{
	width: 750rpx;
	background-color: #F6F6F6;
	position: relative;
	box-sizing: border-box;
	overflow: hidden;
	min-height: 110vh;
	padding-bottom: 40px;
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
	height: auto;
	padding: 24rpx 32rpx;
	/* height: 100vh; */
}
.form{
	width: 686rpx;
	/* height: 440rpx; */
	background: #FFFFFF;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	padding: 0 24rpx;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	justify-content: space-around;
	margin-bottom: 24rpx;
}   
.form-item{
	/* margin: 24rpx 0; */
	display: flex;
	margin: 12rpx 0;
	align-items: center;
	justify-content: space-between;
}
input{
	font-size: 28rpx;
	color: #333;
}
.form-item .label{
	font-size: 28rpx;
	color: #333333;
}
.form-item input{
	text-align: right;
}
.picker{
	display: flex;
	align-items: center;
	font-size:28rpx ;
	font-weight:bold
}
.choose-pinpai{
	width: 40rpx;
	height: 40rpx;
}
.up-img{
	width: 686rpx;
	height: 440rpx;
	background: #FFFFFF;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	padding: 24rpx;
	box-sizing: border-box;
	font-size: 28rpx;
	color: #333333;
}
.up-img .button{
	width: 200rpx;
	height: 200rpx;
	background: #F6F6F6;
	border-radius: 16rpx 16rpx 16rpx 16rpx;
	border: 2rpx solid #D9D9D9;
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-top: 24rpx;
}
.up-img .jiahao{
	width: 48rpx;
	height: 48rpx;
}
.up-img .uploaded-image{
	position: absolute;
	width: 200rpx;
	height: 200rpx;
	top: 0;
	left: 0;
	opacity: 0;
}
.up-img .editimage{
	position: absolute;
	width: 200rpx;
	height: 200rpx;
	top: 0;
	left: 0;
	opacity: 1;
}
.uploaded-image.z-op {
  opacity: 1;
}
.u-upload__wrap__preview{
	margin:0 !important;
}
.shen-zheng .jiahao.img-op{
	opacity: 0;
}
.addsuccess{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	text-align: center;
	margin-top: 30rpx;
}
.addsuccess:last-child{
	margin-bottom: 40rpx;
}
</style>
