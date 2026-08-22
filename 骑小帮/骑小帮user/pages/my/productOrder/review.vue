<template>
	<view class="container">
		   <view class="top">
			 <!--  <up-upload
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
				  uploadIcon="camera"
				  :uploadText="addtext"
				  imageMode="aspectFill"
				  previewImage
				></up-upload> -->
				<view class="cont">
					<textarea class="textarea" name="" id="" cols="30" rows="4" v-model="content" maxlength="500" placeholder="描述商品或对店铺真实的感受，支持空格和表情" placeholder-style="font-size: 36rpx; color: #999;"></textarea>
					<view class="review-tools">
						<view class="tool-btn" @click="addSpace">空格</view>
						<view class="tool-btn" @click="toggleEmojiPanel">表情</view>
						<text class="content-count">{{content.length}}/500</text>
					</view>
					<view class="emoji-panel" v-if="showEmojiPanel">
						<text class="emoji-item" v-for="item in emojiList" :key="item" @click="appendEmoji(item)">{{item}}</text>
					</view>
				</view>
				<view class="rate">
					<text>综合评分</text>
					<up-rate count="5" v-model="rateValue"></up-rate>
				</view>
		   </view>
			<view class="submit" @click="addReview">提交评价</view>
			<view class="area-3">
				<label>
					<up-checkbox
					        :customStyle="{marginBottom: '8px'}"
					        label=""
					        name="agree"
					        usedAlone
					        v-model:checked="aloneChecked"
							shape="circle"
							activeColor="#F3AC40"
							iconSize="13px"
							size="15px"
							 @change="checkboxChange"
					    >
						 </up-checkbox>
					匿名评价
				</label>
			</view>
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"
import {onLoad} from "@dcloudio/uni-app"
import {reviewAdd} from "../../../service/sys/review"
import {baseimg,base,baseimage} from "../../../config/config"

const userInfo = ref()
const content = ref("")
const fileList = ref([]);
const addtext = ref("添加图片")
const orderid = ref(null)
const rateValue = ref(0)
const aloneChecked = ref(false)
const shopid = ref(null)
const type = ref()
const showEmojiPanel = ref(false)
const emojiList = ['😀','😃','😄','😁','😊','😍','😘','😋','😎','😢','😭','😡','👍','👎','👏','🙏','❤️','🌹','🎉','⭐']
const checkboxChange = (n) => {
  aloneChecked.value = n
  console.log('用户是否匿名:',aloneChecked.value);
};
const appendText = (text)=>{
	content.value = `${content.value}${text}`
}
const addSpace = ()=>{
	appendText(' ')
}
const toggleEmojiPanel = ()=>{
	showEmojiPanel.value = !showEmojiPanel.value
}
const appendEmoji = (emoji)=>{
	appendText(emoji)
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
  		//imgs.value.push(result); // 存储服务器返回的URL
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
		  // console.log(res);
		// const imgSingle = JSON.parse(res.data);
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
const addReview = async()=>{
	if(!content.value.trim() || !rateValue.value){
		uni.showToast({
			title: '请填写评价内容并选择评分',
			icon: 'none'
		})
		return;
	}
	const res = await reviewAdd({
		uid:userInfo.value.id,
		oid:orderid.value,
		type:type.value,
		content:content.value,
		rate:rateValue.value,
		is_anonymous:aloneChecked.value?1:0,
		masterid:shopid.value
	})
	if(res.data.code=="200"){
		uni.navigateBack()
	}
}
onLoad((options)=>{
	console.log(options);
	orderid.value = parseInt(options.oid)
	shopid.value = parseInt(options.shopid)
	type.value = parseInt(options.type)
})
onMounted(() => {
	try {
		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
		if (userInfoStr) {
			// 将字符串解析为对象
			userInfo.value = JSON.parse(userInfoStr);
		} else {
			userInfo.value = null
		}
		// console.log("用户信息",userInfo.value);
		if (userInfo.value) {
			
		} else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	} catch (error) {
		console.error("初始化失败:", error);
	}
})
</script>

<style>
.container{
	min-height: 100vh;
	background-color: #f6f6f6;
}
.top{
	background-color: #fff;
	padding: 24rpx;
}
.cont{
	background-color: #F8F8F8;
	border-radius: 16rpx;
	padding: 24rpx;
}
.textarea{
	width: 100%;
	min-height: 180rpx;
	font-size: 32rpx;
	line-height: 48rpx;
	color: #333;
	white-space: pre-wrap;
}
.review-tools{
	display: flex;
	align-items: center;
	margin-top: 20rpx;
}
.tool-btn{
	padding: 8rpx 20rpx;
	border-radius: 999rpx;
	background: rgba(243, 172, 64, 0.12);
	font-size: 26rpx;
	color: #F3AC40;
	margin-right: 16rpx;
}
.content-count{
	margin-left: auto;
	font-size: 24rpx;
	color: #999;
}
.emoji-panel{
	display: flex;
	flex-wrap: wrap;
	padding-top: 20rpx;
}
.emoji-item{
	font-size: 40rpx;
	line-height: 52rpx;
	margin-right: 18rpx;
	margin-bottom: 18rpx;
}
.rate{
	margin: 24rpx 0;
	display: flex;
	align-items: center;
}
.rate text{
	margin-right: 10rpx;
	font-size: 36rpx;
	color: #333;
}
.submit{
	margin: 24rpx;
	padding: 15rpx 0;
	text-align: center;
	background-color: #F3AC40;
	color: #fff;
	border-radius: 10rpx;
}
.area-3 label{
	display: flex;
	color: #9d9d9d;
	margin-left: 24rpx;
}
</style>
