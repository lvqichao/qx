<template>
	<view class="evaluation total">
		<!-- <view class="top">
			<view class="left">用户评价({{reviewLists.length}})</view>
			<view class="right">查看全部
				<image  :src="`${baseimg}/more.png`" mode=""></image>
			</view>
		</view> -->
		<view class="eval-contents">
			<view class="eval-item" v-for="(item,index) in reviewLists" :key="index" >
				<view class="rate-time">
					{{item?.updatetime.split(" ")[0]}}
				</view>
				<view class="first">
					<image class="touxiang" :src="item.is_anonymous || !getuser(item.userid)?.head_img? '../../static/ni.png' :`${baseimage}${getuser(item.userid)?.head_img}`" mode=""></image>
					<view class="first-right">
						<view class="name">{{item.is_anonymous ? "匿名用户":getuser(item.userid)?.nickname}}</view>
						<view class="rate">
							<image v-for="star in item.rate" :key="star"  :src="`${baseimg}/xing.png`" alt="星" class="star"></image>
							<text>{{ getStarDescription(item.rate) }}</text>
						</view>
					</view>
				</view>
				<view class="two">
					<view class="rate-content">{{item.content}}</view>
					<!-- <view class="images">
						<image v-for="(itemImg,indexs) in item.images" :key="indexs"  :src="itemImg" mode=""></image>
					</view> -->
				</view>
			</view>
			<!-- <view class="look-all" @click="lookAllReview">
				<view class="">查看全部评价</view>
				<image  :src="`${baseimg}/more.png`" mode=""></image>
			</view> -->
		</view>
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"
import {onLoad} from "@dcloudio/uni-app"
import {baseimg} from "../../config/config"
import {reviewIndex} from "../../service/sys/review"
import {getuserInfo} from "../../service/sys/user"

const reviewLists = ref([])
const shopid = ref()
const productid=  ref()
const type = ref()
onMounted(()=>{
	// getreviews()
})
onLoad((options)=>{
	console.log(options);
	const who = options.who
	if(who=="shop"){
		shopid.value = options.masterid
		type.value = 1
	}else if(who=="pro"){
		productid.value = options.masterid
		type.value =  2
	}
	
	getreviews()
})
const getreviews = async()=>{
	const res = await reviewIndex({
		type:type.value,
		masterid:shopid.value || productid.value
	})
	if(res.data.code=="200"){
		console.log("评论列表",res.data.data);
		reviewLists.value = res.data.data
		// getuser(res.data.data[0].userid)
	}
}
const getuser = async(uid)=>{
	const res = await getuserInfo({
		uid:uid
	})
	if(res.data.code==200){
		reviewuser.value = res.data.data
		console.log("reviewuser",reviewuser.value);
	}
}
const getStarDescription = (xing) => {
      switch (xing) {
        case 1:
          return '一星';
        case 2:
          return '二星';
        case 3:
          return '三星';
        case 4:
          return '四星';
        case 5:
          return '五星';
        default:
          return '';
      }
    };
</script>

<style scoped>
.total .top{
	width: 686rpx;
	height: 60rpx;
	display: flex;
	justify-content: space-between;
	margin: 32rpx 0;
	/* padding: 0 32rpx; */
}
.total  .top .left{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	line-height: 32rpx;
	display: flex;
	align-items: center;
}
.total .top .left::before{
	content: "";
	display: inline-block; /* 确保伪元素以块级元素形式渲染 */
	width: 0rpx;
	height: 24rpx;
	border-radius: 10rpx;
	border: 8rpx solid #F3AC40;
	background-color: #F3AC40;
	margin-right: 16rpx;
}
.total .top .right{
	display: flex;
	align-items: center;
	font-size: 24rpx;
	color: #999999;
	line-height: 24rpx;
	text-align: center;
}
.total .top .right image{
	width: 40rpx;
	height: 40rpx;
}
.eval-contents{
	padding: 0 24rpx;
	background-color: #fff;
	box-sizing: border-box;
	border-radius: 24rpx;
	margin-bottom: 40rpx;
}
.eval-item{
	width: 100%;
	padding-bottom: 24rpx;
	border-bottom: 1px solid rgba(0,0,0,0.1);
	position: relative;
}
.eval-item .rate-time{
	position: absolute;
	top: 24rpx;
	right: 24rpx;
	font-size: 20rpx;
	color: #999999;
	letter-spacing: 2rpx;
}
.eval-item .first{
	display: flex;
	align-items: center;
}
.eval-item .first .touxiang{
	width: 72rpx;
	height: 72rpx;
	border-radius: 50%;
	margin-right: 24rpx;
	padding: 24rpx 0;
}
.eval-item .first-right{
	height: 72rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-evenly;
}
.eval-item .first .name{
	font-weight: bold;
	font-size: 28rpx;
	color: #333333;
}
.eval-item .first .rate{
	display: flex;
	align-items: center;
	font-weight: bold;
	font-size: 20rpx;
	color: #FF8634;
}
.eval-item .first .rate image{
	width: 20rpx;
	height: 20rpx;
	margin-right: 4rpx;
}

.eval-item .two{
	padding-left: 96rpx;
}
.eval-item .two .rate-content{
	font-size: 28rpx;
	color: #333333;
	margin: 24rpx 0;
	white-space: pre-wrap;
	word-break: break-all;
}
.eval-item .two .images{
	display: flex;
	align-items: center;
}
.eval-item .two .images image{
	width: 175rpx;
	height: 166rpx;
}
/* 选择第1, 4, 7...等（即每三个元素中的第一个） */
.eval-item .two .images image:nth-child(3n+1){
	border-radius: 24rpx 0rpx 0rpx 24rpx;
}
/* 选择第3, 6, 9...等（即每三个元素中的第三个） */
.eval-item .two .images image:nth-child(3n) {
   border-radius: 0rpx 24rpx 24rpx 0rpx;
}
.eval-contents .look-all{
	height: 88rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 24rpx;
	color: #999999;
}
.eval-contents .look-all image{
	width: 40rpx;
	height: 40rpx;
}
.yuyue-button{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	margin-bottom: 84rpx;
}	       
</style>
