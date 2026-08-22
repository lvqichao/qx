<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="titles" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>个人信息</text>
		</view>
		<view class="info">
			<view class="up-photo" @click="changeAvatar">
				<image class="tou-kong" v-if="!userInfo.logo_img" :src="`${baseimg}/my-kong.png`" mode=""></image>
				<image class="tou-kong" v-if="userInfo.logo_img" :src="tempImagePath ? tempImagePath : `${baseimage}/${userInfo.logo_img}`" mode=""></image>
				{{}}
				<image class="paizhao":src="`${baseimg}/paizhao.png`" mode=""></image>
			</view>
			<view class="form">
					<view class="item">
						<text>昵称</text>
						<input type="text" v-model="nickName" placeholder="请输入昵称" placeholder-style="font-size: 28rpx;color: #999999;" />
					</view>
			</view>
		</view>
		<view class="sure" @click="sureInfo">
			确定
		</view>
		<!-- 图片裁剪组件（使用 uni-cropper 插件） -->
		<uni-popup ref="cropperPopup" type="bottom">
			<uni-cropper v-if="showCropper" :image="tempImagePath" @confirm="handleCropConfirm"
				@cancel="showCropper = false" />
		</uni-popup>
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"
import {onLoad} from "@dcloudio/uni-app"
import {userEdit} from "../../service/sys/user"
import {baseimg,base, baseimage} from "../../config/config"
import customNavBar  from '../../navbar/customNavBar'; // 引入工具函数

const from = ref()

const upSuccess = ref(true)
const imageUrl = ref("")
const allimhurl = ref()
const nickName = ref("")
// const realName = ref("")
const userInfo = ref(null)
const {titleHeight,whiteHeight} = customNavBar()
const tempImagePath = ref(''); // 临时图片路径（用于裁剪）
const showCropper = ref(false); // 是否显示裁剪组件
const cropperPopup = ref(null); // 裁剪弹窗引用

// 点击图片重新上传
const changeAvatar = async () => {
  try {
    // 1. 选择图片（相册或拍照）
    const res = await uni.chooseImage({
      count: 1,
      sourceType: ['album', 'camera'],
      sizeType: ['compressed'],
    });
	console.log(res);
    // 2. 显示裁剪弹窗
    tempImagePath.value = res.tempFilePaths[0];
	console.log();
	uploadFilePromise(tempImagePath.value);
    // showCropper.value = true;
    // cropperPopup.value.open();

  } catch (err) {
    console.error("选择图片失败:", err);
  }
};
// 裁剪确认
// const handleCropConfirm = (croppedFile) => {
//   showCropper.value = false;
//   uploadFilePromise(croppedFile.tempFilePath);
// };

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
		console.log("图片上传成功",res);
		imageUrl.value = res.data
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
const sureInfo = async()=>{
	if(!imageUrl.value || !nickName.value){
		uni.showToast({
			title:"请填写完整信息",
			icon:"none"
		})
	}
	const res = await userEdit({
		uid:userInfo.value.id,
		head_img:imageUrl.value,
		nickname:nickName.value
	}
	)
	if(res.data.code=="200"){
		userInfo.value.head_img = tempImagePath.value
		userInfo.value.nickname = nickName.value
		console.log(allimhurl.value);
		uni.setStorageSync("userInfo", JSON.stringify(userInfo.value));
		if(from.value == "set"){
			uni.redirectTo({
				url:"/pages/my/myset/index"
			})
		}else{
			uni.switchTab({
				url:"/pages/my/index"
			})
		}
	}
}
const goback = ()=>{
	if(from.value == "set"){
		uni.redirectTo({
			url:"/pages/my/myset/index"
		})
	}else{
		uni.switchTab({
			url:"/pages/my/index"
		})
	}
}
onLoad((options)=>{
	from.value = options.from
})
onMounted(()=>{
	try{
		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
		if(userInfoStr){
			// 将字符串解析为对象
			userInfo.value = JSON.parse(userInfoStr);
			console.log(userInfo.value);
			if(userInfo.value.head_img){
				const startIndex = userInfo.value.head_img.indexOf("qxb");
				imageUrl.value = startIndex !== -1 ?  userInfo.value.head_img.substring(startIndex) : "";
				upSuccess.value=false
			}
			nickName.value = userInfo.value.nickname || ""
			console.log(nickName.value);
		}else{
			userInfo.value = null
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
</script>

<style scoped>
.container{
	width: 750rpx;
	height: 100vh;
	background: linear-gradient( 180deg, #FFFBEB 0%, rgba(255,251,235,0) 100%);
}	 
.titles{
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
.titles .goback{
	position: absolute;
	top: 50%;
	left: 2vw;
	transform: translate(0,-50%);
}
.info{
	width: 686rpx;
	background: #FFFFFF;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	margin: 40rpx 32rpx;
	padding: 48rpx 32rpx 32rpx 32rpx;
	box-sizing: border-box;
}
.up-photo{
	width: 136rpx;
	height: 136rpx;
	position: relative;
	margin: 0 auto;
	/* margin-bottom: 72rpx; */
}
.up-photo .tou-kong{
	width: 136rpx;
	height: 136rpx;
	border-radius: 50%;
}
.up-photo .paizhao{
	width: 48rpx;
	height: 48rpx;
	position: absolute;
	bottom: 0;
	right: 0;
	z-index: 10;
}
.uploaded-image{
	width: 136rpx;
	height: 136rpx;
	border-radius: 50%;
	overflow: hidden;
	position: absolute;
	top: 0;
	left: 0;
	opacity: 0;
}
.uploaded-image.z-op {
  opacity: 1;
}
/* .u-upload__wrap__preview{
	margin:0 !important;
} */
.form .item{
	width: 100%;
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-top:50rpx
}
.form .item text{
	font-weight: 500;
	font-size: 28rpx;
	color: #333333;
	line-height: 28rpx;
	text-align: left;
	width: 200rpx
}
.form .item input{
	flex: 2;
	width:70% !important;       
	text-align: right;
	font-size: 28rpx;
	color: #333333;
}
.sure{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	text-align: center;
	margin: 0 auto;
	margin-top: 600rpx;
}
</style>
