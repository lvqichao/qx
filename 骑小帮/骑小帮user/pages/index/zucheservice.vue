<template>
	<view class="container">
		<view class="all-rec">
			<view class="rec-item" v-for="(item,index) in ches" :key="index"  @click="togoodsDetails(item.id)">
				<image class="che" :src="item.img[0] || ''" mode="aspectFill"></image>
				<view class="item-info">
					<view class="iszu" v-if="item.state">
						可出租
					</view>
					<text class="text">{{item.name}}</text>
					<view class="price">
						￥{{item.price}}
					</view>
					<view class="pinpai">
						<view class="left">
							<image :src="shopLogoMap[item.shopid] || `${baseimg}/logo.png`" mode=""></image>
							<text>{{ shopNameMap[item.shopid] || '加载中...' }}</text>
						</view>
						<view class="right">
							
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted} from 'vue';
import {shoplist} from "../../service/sys/user"
import {shopInfo} from "../../service/sys/shop"
import {baseimg} from "../../config/config"

const ches = ref([])
const letid = ref()  //车辆id
const shopNameMap = ref({}); // 缓存店铺名称
const shopLogoMap = ref({}); // 缓存店铺 Logo
const getShoplist = async()=>{
	const res = await shoplist({
	})
	console.log(res);
	if(res.data.code === "200"){
		ches.value=res.data.data
		// 提取所有商品的 shopid 并加载店铺信息
		const shopIds = [...new Set(ches.value.map(item => item.shopid))];
		await loadShopNames(shopIds);
	}
}
// 加载所有店铺信息并缓存
const loadShopNames = async (shopIds) => {
	for (const shopid of shopIds) {
		if (!shopNameMap.value[shopid]) {
			await getShopInfo(shopid);
		}
	}
};
// 获取单个店铺信息
const getShopInfo = async (shopid) => {
	try {
		const res = await shopInfo({ 
			shopid :shopid,
			longitude:"", //用户位置
			latitude:""
			});
		if (res.data.code === "200") {
			// console.log("商家详情", res.data.data);
			shopNameMap.value[shopid] = res.data.data.shop_name;
			shopLogoMap.value[shopid] = res.data.data.logo_img;
		}
	} catch (error) {
		console.error("获取店铺信息失败", error);
	}
};
onMounted(()=>{
	getShoplist()
})

const togoodsDetails = (id)=>{
	 // const query = encodeURIComponent(JSON.stringify(item));
	  uni.navigateTo({
	    url: `/pages/index/goodsdetails?letid=${id}`
	  });
}
</script>

<style scoped>
.container{
	width: 750rpx;
	min-height: 100vh;
	background-color: #F6F6F6;
	padding: 0 32rpx;
	box-sizing: border-box;
}
    .all-rec{
    	display: flex;
    	flex-wrap: wrap;
    	align-content: center;
    	justify-content: space-between;
    }
    .rec-item{
    	width: 332rpx;
    	background: #FFFFFF;
    	position: relative;
    	margin: 16rpx 0;
    	border-radius: 24rpx 24rpx 24rpx 24rpx;
    }
    .rec-item .item-info{
    	width: 100%;
    	padding: 0rpx 16rpx; 
    	box-sizing: border-box;
    }
    .rec-item .che{
    	width: 332rpx;
    	height: 332rpx;
    	border-radius: 24rpx 24rpx 24rpx 24rpx;
    }
    .rec-item .iszu{
    	/* width: 96rpx; */
    	height: 34rpx;
		padding: 0 12rpx;
		box-sizing: border-box;
    	background: #F3AC40;
    	border-radius: 8rpx 8rpx 8rpx 8rpx;
    	position: absolute;
    	top:16rpx;
    	left: 16rpx;
    	font-size: 24rpx;
    	color: #FFFFFF;
    	line-height: 34rpx;
    	text-align: center;
    }
    .rec-item .text{
    	font-size: 28rpx;
    	color: #333333;
    }
    .rec-item .price{
    	font-weight: bold;
    	font-size: 40rpx;
    	color: #F3AC40;
    	line-height: 60rpx;
    	/* margin: 16rpx 0 24rpx 0; */
    }
    .rec-item .pinpai{
    	height: 64rpx;
    	display: flex;
    	align-items: center;
    	justify-content: space-between;
    	border-top:  1rpx solid rgba(0, 0, 0, 0.1);
    }
    .rec-item .pinpai .left{
    	display: flex;
    	align-items: center;
    }
    .rec-item .pinpai image{
    	width: 32rpx;
    	height: 32rpx;
    	border-radius: 50%;
    	margin-right: 8rpx;
    }
    .rec-item .pinpai text{
    	font-size: 20rpx;
    	color: #333333;
    }
    .rec-item .pinpai .right{
    	font-size: 20rpx;
    	color: #999999;
    }   
</style>
