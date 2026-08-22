<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>{{pinpainame}}</text>
		</view>
		<view class="content">
			<view class="goods">
				<view class="goods-item" v-for="(item, index) in sortedJobLists" :key="index" @click="toGoodsDetails(item.id)">
					<image class="jpg" :src="item.face_imgs[0]" mode="aspectFill"></image>
					<view class="name">{{ item.name }}</view>
					<view class="price">￥{{ item.price }}</view>
					<view class="logo">
						<image :src="shopLogoMap[item.shopid] || `${baseimg}/logo.png`" mode=""></image>
						<text>{{ shopNameMap[item.shopid] || '加载中...' }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted,computed } from "vue";
import {onLoad} from "@dcloudio/uni-app"
import { baseimg } from "../../config/config";
import { shopBrand, shopInfo } from "../../service/sys/shop";
import { productList } from "../../service/sys/product";
import customNavBar  from '../../navbar/customNavBar';

const pinpaiid = ref()
const pinpainame = ref()
const pinpaiLists = ref([]);
const goodsLists = ref([]);
const shopNameMap = ref({}); // 缓存店铺名称
const shopLogoMap = ref({}); // 缓存店铺 Logo
const from = ref("")
const {titleHeight,whiteHeight} = customNavBar()

// 获取品牌列表
const shopbrands = async () => {
	const res = await shopBrand({});
	if (res.data.code === "200") {
		pinpaiLists.value = res.data.data;
		console.log("品牌列表", pinpaiLists.value);
		pinpainame.value = pinpaiLists.value.find(item=>item.id==pinpaiid.value).name
		console.log(pinpainame.value);
	}
};
// 获取商品列表
const goodsList = async () => {
	const res = await productList({});
	if (res.data.code === "200") {
		goodsLists.value = res.data.data.filter(item=>item.brandid==pinpaiid.value);
		console.log("商品列表", goodsLists.value);
		// 提取所有商品的 shopid 并加载店铺信息
		const shopIds = [...new Set(goodsLists.value.map(item => item.shopid))];
		await loadShopNames(shopIds);
	}
}
const changeTime = (timeStr) => {
  if (!timeStr || typeof timeStr !== "string") {
    console.error("Invalid input: timeStr must be a valid string");
    return ""; // 返回空字符串或其他默认值
  }
  // 将日期字符串转换为兼容格式
  return timeStr.replace(/-/g, '/').replace('T', ' ').split('.')[0]; 
};
 // 计算属性：根据 addtime 排序（从新到旧）
const sortedJobLists = computed(() => {
  return goodsLists.value.slice().sort((a, b) => {
    // 优先使用 updatetime，如果不存在则使用 addtime
    const timeA = a.updatetime ? changeTime(a.updatetime) : changeTime(a.addtime);
    const timeB = b.updatetime ? changeTime(b.updatetime) : changeTime(b.addtime);
    
    // 将日期字符串转换为时间戳进行比较
    const dateA = new Date(timeA).getTime();
    const dateB = new Date(timeB).getTime();

    return dateB - dateA; // 从新到旧排序（降序）
  });
});
// 加载所有店铺信息并缓存
const loadShopNames = async (shopIds) => {
	await Promise.all(
	    shopIds.map(async (shopid) => {
	      if (!shopNameMap.value[shopid]) {
	        await getShopInfo(shopid);
	      }
	    })
	  );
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
onLoad((options)=>{
	console.log(options);
	pinpaiid.value = parseInt(options.id)
	from.value = options.from
	shopbrands();
	goodsList();
})
// 组件加载时初始化数据
onMounted(() => {
	// shopbrands();
	
});
const goback = ()=>{
	let url=""
	if(from.value=="jingshop"){
		url="/pages/index/jingshop"
	}else if(from.value=="allpinpai"){
		url="/pages/index/allpinpai"
	}
	uni.redirectTo({
		url:url
	})
}
const toGoodsDetails = (productid) => {
	uni.navigateTo({
		url: `/pages/index/productdetails?productid=${productid}&from=singlepinpai`,
	});
};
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
.goods{
	display: flex;
	flex-wrap: wrap;
	align-content: space-between;
	justify-content: space-between;
}
.goods-item{
	width: 332rpx;
	background: #FFFFFF;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	margin-bottom: 24rpx;
}
.goods-item .jpg{
	width: 332rpx;
	height: 332rpx;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
}
.goods-item .name{
	font-size: 28rpx;
	color: #333333;
}
.goods-item .price{
	font-weight: bold;
	font-size: 40rpx;
	color: #F3AC40;
}
.goods-item view{
	margin-left: 16rpx;
	margin-right: 28rpx;
	box-sizing: border-box;
}
.goods-item .logo{
	height: 64rpx;
	border-top: 1rpx solid rgba(0,0,0,0.1);
	display: flex;
	align-items: center;
	font-size: 20rpx;
	color: #333333;
}
.goods-item .logo image{
	width: 32rpx;
	height: 32rpx;
	border-radius: 50%;
	margin-right: 8rpx;
}   
</style>
