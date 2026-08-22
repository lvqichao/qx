<template>
	<view class="container">
		<view class="shangjias">
			<view class="shangjia" v-for="(item,index) in shangjialists" :key="index"  @click="toDetail(item.id)">
				<view class="shangjia-top">
					<view class="left">
						<image :src="item.logo_img" mode="aspectFill"></image>
					</view>
					<view class="right">
						<text class="title">{{item.shop_name}}</text>
						<view class="pingjia">
							<image :src="`${baseimg}/xing.png`" mode=""></image>
							<!-- <text>评价</text> -->
							<text>5.0</text>
							<view class="">{{formatReviewText(item)}}</view>
						</view>
						<view class="service">
							<view class="left">
								<view v-for="(serviceItem, sIndex) in item.tag.slice(0,5)" :key="sIndex"
										  :style="{ color:'#F3AC40' , background: 'rgba(243,172,64,0.1)' }">
									  {{ serviceItem }}
								</view>	
								<text v-if="item.tag && item.tag.length > 5"
									  >
								  ...
								</text>
							</view>
							<view class="right">预约上门</view>
						</view>
					</view>
					<view class="distance">
						{{
						   item.distance < 1
						     ? (item.distance * 1000).toFixed(0) + 'm'
						     : item.distance.toFixed(1) + 'km'
						 }}
						<!-- <image :src="`${baseimg}/distance.png`" mode=""></image> -->
						<!-- <view class="">
							{{item.distance.toFixed(1)}}km
						</view> -->
					</view>
				</view>
				<view class="location">
					<image :src="`${baseimg}/local.png`" mode=""></image>
					<text>{{item.city}}{{item.place}}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"
import {baseimg} from "../../config/config"
import {shoplist} from "../../service/sys/shop"

const longitude = ref()
const latitude = ref()
const shangjialists = ref([])

const firstValue = (...values) => values.find(value => value !== undefined && value !== null && String(value).trim() !== '')

const formatReviewText = (item = {}) => {
	const count = firstValue(
		item.review_count,
		item.reviewCount,
		item.comment_count,
		item.commentCount,
		item.evaluate_count,
		item.evaluateCount,
		item.rate_count,
		item.rateCount,
		item.pingjia,
		item.review_num,
		item.reviewNum
	)
	const reviewCount = Number(count)
	return Number.isFinite(reviewCount) && reviewCount > 0 ? `${reviewCount}条评价` : '暂无评价'
}

const toDetail = (id)=>{
	uni.navigateTo({
		url:`/pages/index/shangjiaDetail?shopid=${id}`
	})
}
// 获取用户当前经纬度
const getCurrentLocation = ()=>{
	uni.getLocation({
	  type: 'gcj02', // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
	  success: (res) => {
		console.log(res);
		latitude.value = res.latitude;
		longitude.value = res.longitude;
	    console.log('当前位置的经度：', res.longitude);
	    console.log('当前位置的纬度：', res.latitude);
		getshoplist()
	  },
	  fail: (err) => {
	    console.error('获取位置失败：', err);
	  }
	});
}
// 商户列表
const getshoplist = async()=>{
	const res = await shoplist({
		longitude:longitude.value,
		latitude:latitude.value
	})
	if(res.data.code=="200"){
		console.log("商户列表",res);
		shangjialists.value = res.data.data.sort((a, b) => {
		     return a.distance - b.distance;
		   });
	}
}
onMounted(()=>{
	getCurrentLocation()
})
</script>

<style scoped>
.container{
	background-color: #F6F6F6;
	width: 750rpx;
	min-height: 100vh;
	padding: 24rpx 32rpx;
	box-sizing: border-box;
}
.shangjia{
	width: 686rpx;
	height: 266rpx;
	background-color: #fff;
	padding: 24rpx;
	border-radius: 24rpx;
	margin-bottom: 24rpx;
	box-sizing: border-box;
}
.shangjia-top{
	height: 160rpx;
	display: flex;
	position: relative;
	padding-bottom: 20rpx;
	border-bottom: 1px solid rgba(0,0,0,0.1);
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
	justify-content: space-between;
	padding-bottom: 10rpx;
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
	width: 361rpx;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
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
	display: inline-block;
}
.shangjia-top .right .service .left text{
	font-size: 24rpx;
	color: #FF8634;
	display: inline-block;
}
.shangjia-top .right .service .right{
	width: 144rpx;
	height: 50rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 24rpx;
	color: #FFFFFF;
	line-height: 50rpx;
	display: flex;
	align-items: center;
	padding-bottom: 0;
}
.distance{
	width: 136rpx;
	height: 58rpx;
	border: 2px solid #f0f0f0;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	position: absolute;
	top: 0;
	right: 0;
	font-weight: 500;
	font-size: 24rpx;
	color: #999999;
}
/* .distance image{
	width: 20rpx;
	height: 20rpx;
	margin:0 10rpx 0 24rpx;
}
.distance view{
	font-weight: 500;
	font-size: 24rpx;
	color: #999999;
} */
.shangjia .location{
	width: 100%;
	height: 82rpx;
	line-height: 82rpx;
	font-size: 24rpx;
	color: #333333;
	display: flex;
	align-items: center;
}
.shangjia .location text{
	display: block;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 1;
}
.shangjia .location image{
	width: 28rpx;
	height: 28rpx;
	margin-right: 4rpx;
}
</style>
