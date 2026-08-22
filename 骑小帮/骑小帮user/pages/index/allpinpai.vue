<template>
	<view class="container">
		<view class="vehicles">
			<view class="vehicle-item" v-for="(item, index) in pinpaiLists"  :key="index"  @click="handleBrandClick(item)">
				<image :src="item.logo" :alt="item.name" mode="aspectFill"></image>
				<text>{{ item.name }}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted,computed } from "vue";
import { shopBrand, shopInfo } from "../../service/sys/shop";
const pinpaiLists = ref([]);

// 获取品牌列表
const shopbrands = async () => {
	const res = await shopBrand({});
	if (res.data.code === "200") {
		pinpaiLists.value = res.data.data;
		console.log("品牌列表", pinpaiLists.value);
	}
};
// 点击品牌
const handleBrandClick = (brand) => {
  console.log("选中品牌:", brand.id,brand.name);
  uni.navigateTo({
  	url:`/pages/index/singlepinpai?id=${brand.id}&from=allpinpai`
  })
};
onMounted(()=>{
	shopbrands()
})
</script>

<style scoped>
.container{
	padding: 24rpx;
}
.vehicles{
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(165rpx, 1fr)); /* 动态列数 */
	/* width: 686rpx; */
	background: #FFFFFF;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	box-sizing: border-box;
}
.vehicle-item{
	width: 165rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: space-between;
	font-size: 28rpx;
	color: #000000;
	/* margin: 0 30rpx; */
	margin-bottom: 20rpx;
	padding: 8rpx 0;
	box-sizing: border-box;
}
.vehicle-item image{
	width: 48rpx;
	height: 48rpx;
}
</style>
