<template>
	<view class="shop-container">
		<view class="top1" :style="{ paddingTop: (whiteHeight + titleHeight) + 'px' }">
			<view class="bottom">
				<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
				<view class="center">
					<view class="right">
						<image class="search" :src="`${baseimg}/search.png`" mode=""></image>
						<input type="text" placeholder="搜索电动车"/>
					</view>
					<view class="search-button">
						搜索
					</view>
				</view>
			</view>
		</view>
		<view class="content">
			<view class="bg">
				<image :src="`${baseimg}/shop-bg.png`" mode=""></image>
			</view>
			<view class="goodsList">
				<view class="top">
					<view class="left">品牌列表</view>
					<view class="right" @click="showAllBrands">查看全部
						<image :src="`${baseimg}/more.png`" mode=""></image>
					</view>
				</view>
			</view>
			<view class="vehicles">
				<view class="vehicle-item" v-for="(item, index) in pinpaiLists.slice(0,8)"  :key="index"  @click="handleBrandClick(item)">
					<image :src="item.logo" :alt="item.name" mode="aspectFill"></image>
					<text>{{ item.name }}</text>
				</view>
				<!-- <view class="vehicle-item" @click="showAllBrands">
					<image :src="`${baseimg}/gengduo.png`" alt="更多" mode="aspectFill"></image>
					<text>更多</text>
				</view> -->
			</view>
			<view class="goodsList">
				<view class="top">
					<view class="left">商品列表</view>
					<view class="right" @click="showAllGoods">查看全部
						<image :src="`${baseimg}/more.png`" mode=""></image>
					</view>
				</view>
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
	</view>
</template>

<script setup>
import { ref, onMounted,computed } from "vue";
import { baseimg } from "../../config/config";
import { shopBrand, shopInfo } from "../../service/sys/shop";
import { productList } from "../../service/sys/product";
import customNavBar  from '../../navbar/customNavBar';

// 响应式数据
const pinpaiLists = ref([]);
const goodsLists = ref([]);
const shopNameMap = ref({}); // 缓存店铺名称
const shopLogoMap = ref({}); // 缓存店铺 Logo
const {titleHeight,whiteHeight,screenWidth} = customNavBar()

// 获取品牌列表
const shopbrands = async () => {
	const res = await shopBrand({});
	if (res.data.code === "200") {
		pinpaiLists.value = res.data.data;
		// console.log("品牌列表", pinpaiLists.value);
	}
};
// 计算每行能显示的品牌数（根据屏幕宽度）
const itemsPerRow = computed(() => {
  const minItemWidth = 90; // 每个品牌最小宽度
  return Math.max(4, Math.floor(screenWidth.value / minItemWidth)); // 至少每行4个
});
// 计算要显示的品牌数量（2行-1个）
const visibleBrands = computed(() => {
  return pinpaiLists.value.slice(0, 2 * itemsPerRow.value - 1);
});
// 点击"更多"按钮
const showAllBrands = () => {
	console.log("更多");
	uni.navigateTo({
		url:"/pages/index/allpinpai"
	})
  // uni.navigateTo({ url: '/pages/brands/all' }); // 跳转到全部品牌页
};
const showAllGoods = ()=>{
	uni.navigateTo({
		url:"/pages/index/allgoods"
	})
}
// 点击品牌
const handleBrandClick = (brand) => {
	uni.navigateTo({
		url:`/pages/index/singlepinpai?id=${brand.id}&from=jingshop`
	})
  console.log("选中品牌:", brand.id,brand.name);
};
// 获取商品列表
const goodsList = async () => {
	const res = await productList({});
	if (res.data.code === "200") {
		// console.log("商品列表", res.data.data);
		goodsLists.value = res.data.data;

		// 提取所有商品的 shopid 并加载店铺信息
		const shopIds = [...new Set(goodsLists.value.map(item => item.shopid))];
		await loadShopNames(shopIds);
	}
};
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

// 返回首页
const goback = () => {
	uni.switchTab({
		url: "/pages/index/index",
	});
};

// 跳转到商品详情页
const toGoodsDetails = (productid) => {
	uni.navigateTo({
		url: `/pages/index/productdetails?productid=${productid}`,
	});
};

// 组件加载时初始化数据
onMounted(() => {
	shopbrands();
	goodsList();
});
</script>

<style scoped>
.shop-container{
	width: 750rpx;
	min-height: 100vh;
}   
.top1{
	width: 750rpx;
	background-color:#FDDF65  ;
	position: relative;
	padding: 0 3vw 14rpx 3vw;
	display: flex;
	align-items: flex-end;
	box-sizing: border-box;
}
.top1 .bottom{
	width: 100%;
	height: 64rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.top1 .goback{
	width: 48rpx;
	height: 48rpx;
	margin-right: 8rpx;
}
.center{
	width: 614rpx;
	height: 64rpx;
	background: #FFFFFF;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.center .search{
	width: 40rpx;
	height: 40rpx;
	margin-right: 16rpx;
	margin-left: 24rpx;
}
.center .right{
	display: flex;
	align-items: center;
}
.center input{
	font-size: 24rpx;
}
.search-button{
	width: 104rpx;
	height: 56rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 28rpx;
	color: #FFFFFF;
	line-height: 56rpx;
	text-align: center;
	margin-right: 4rpx;
}
.content{
	width: 750rpx;
	background: #F6F6F6;
	padding: 30rpx 32rpx;
	box-sizing: border-box;
}
.bg{
	width: 686rpx;
	height: 292rpx;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
}
.bg image{
	width: 686rpx;
	height: 292rpx;
}
.vehicles{
	display: flex;
	flex-wrap: wrap; /* 自动换行 */
	justify-content: space-between; /* 每个元素之间均匀分布 */
	padding: 10px; 
	background: #FFFFFF;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	padding: 28rpx 18rpx;
	box-sizing: border-box;

	margin-top: 24rpx;
}
.vehicle-item{
	width: 23%;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: space-between;
	font-size: 28rpx;
	color: #000000;
	/* margin: 0 30rpx; */
	margin-bottom: 10rpx;
	padding: 8rpx 0;
	box-sizing: border-box;
}
.vehicle-item image{
	width: 48rpx;
	height: 48rpx;
}
.goodsList .top{
	width: 100%;
	height: 60rpx;
	display: flex;
	justify-content: space-between;
	margin-top: 48rpx;
	margin-bottom: 20rpx;
}
.goodsList .top .left{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	line-height: 60rpx;
	display: flex;
	align-items: center;
}
.goodsList .top .left::before{
	content: "";
	display: inline-block; /* 确保伪元素以块级元素形式渲染 */
	width: 0rpx;
	height: 24rpx;
	border-radius: 10rpx;
	border: 8rpx solid #F3AC40;
	background-color: #F3AC40;
	margin-right: 16rpx;
}
.goodsList .top .right{
	display: flex;
	align-items: center;
	font-size: 24rpx;
	color: #999999;
	line-height: 24rpx;
	text-align: center;
}
.goodsList .top .right image{
	width: 40rpx;
	height: 40rpx;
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
