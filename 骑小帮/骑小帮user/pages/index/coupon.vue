<template>
	<view class="container">
		<view class="header">
			<view class="title">选择优惠</view>
			<view class="use-none" @click="chooseNone">不使用</view>
		</view>

		<view v-if="discountList.length" class="list">
			<view
				v-for="item in discountList"
				:key="`${item.source}-${item.id}`"
				class="discount-item"
				:class="{ selected: isSelected(item) }"
				@click="selectItem(item)"
			>
				<view class="amount-box" :class="item.source">
					<text class="symbol">¥</text>{{ item.amount }}
				</view>
				<view class="info">
					<view class="name">{{ item.name }}</view>
					<view class="meta">
						<text class="tag" :class="item.source">{{ sourceLabel(item.source) }}</text>
						满{{ item.min_price || 0 }}元可用 · {{ validText(item) }}
					</view>
				</view>
				<view class="radio" :class="{ checked: isSelected(item) }"></view>
			</view>
		</view>
		<view v-else class="empty">暂无可用优惠</view>

		<view class="confirm-btn" @click="submitSelection">确定</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { mycoupon } from "../../service/sys/shop"
import { redpacketUsable } from "../../service/sys/redpacket"
import { getStoredUserInfo } from "../../utils/authGuard"

const shopid = ref()
const productid = ref()
const price = ref()
const discountList = ref([])
const selectedKey = ref('')
const discountSelectionKey = 'selectedOrderDiscount'

const sourceLabel = (source) => ({ coupon: '优惠券', shop: '商家红包', platform: '平台红包' }[source] || '')
const validText = (item) => item.overdate ? `有效期至 ${String(item.overdate).slice(0, 10)}` : '长期有效'
const itemKey = (item) => `${item.source}-${item.id}`
const isSelected = (item) => selectedKey.value === itemKey(item)

const selectItem = (item) => {
	selectedKey.value = itemKey(item)
}
const chooseNone = () => {
	selectedKey.value = ''
}

const loadDiscounts = async () => {
	const userInfo = getStoredUserInfo()
	if (!userInfo?.id || !shopid.value || !productid.value || !price.value) return
	const totalPrice = Number(price.value)
	const [couponRes, redRes] = await Promise.all([
		mycoupon({ userid: userInfo.id, shopid: shopid.value, price: totalPrice, use_id: productid.value }),
		redpacketUsable({ uid: userInfo.id, shopid: shopid.value, price: totalPrice, order_type: 2, use_id: productid.value }),
	])
	const coupons = (couponRes?.data?.code == "200" ? couponRes.data.data : []).filter(item => Number(item.red_type) === 0)
	const usable = redRes?.data?.code == "200" ? redRes.data.data : { platform: [], shop: [] }
	discountList.value = [
		...coupons.map(item => ({
			source: 'coupon',
			id: Number(item.id),
			couponid: Number(item.id),
			name: item.name,
			amount: Number(item.dis_number),
			min_price: Number(item.min_price),
			overdate: item.overdate,
		})),
		...(usable.shop || []).map(item => ({
			source: 'shop',
			id: Number(item.couponid),
			couponid: Number(item.couponid),
			name: item.name,
			amount: Number(item.amount),
			min_price: Number(item.min_price),
			overdate: item.overdate,
		})),
		...(usable.platform || []).map(item => ({
			source: 'platform',
			id: Number(item.id),
			red_packet_id: Number(item.id),
			name: item.name,
			amount: Number(item.amount),
			min_price: Number(item.min_price || 0),
			overdate: item.overtime,
		})),
	]
}

const submitSelection = () => {
	if (selectedKey.value) {
		const item = discountList.value.find(i => itemKey(i) === selectedKey.value)
		uni.setStorageSync(discountSelectionKey, JSON.stringify({ source: item.source, id: item.id }))
	} else {
		// 明确"不使用"，写入空标记，避免下单页残留旧选择
		uni.setStorageSync(discountSelectionKey, JSON.stringify(null))
	}
	uni.navigateBack()
}

onLoad((options) => {
	shopid.value = Number(options.shopid)
	productid.value = Number(options.productid)
	price.value = Number(options.price)
})

onMounted(() => {
	loadDiscounts()
})
</script>

<style scoped>
.container{
	padding: 24rpx;
	background-color: #f0f0f0;
	min-height: 100vh;
	box-sizing: border-box;
}
.header{
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 24rpx;
	padding: 0 8rpx;
}
.title{
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
}
.use-none{
	font-size: 26rpx;
	color: #F3AC40;
}
.list{
	margin-bottom: 24rpx;
}
.discount-item{
	display: flex;
	align-items: center;
	background: #fff;
	border-radius: 20rpx;
	padding: 24rpx;
	margin-bottom: 20rpx;
	border: 2rpx solid transparent;
}
.discount-item.selected{
	border-color: #F3AC40;
}
.amount-box{
	display: flex;
	align-items: baseline;
	justify-content: center;
	width: 150rpx;
	height: 96rpx;
	line-height: 96rpx;
	border-radius: 16rpx;
	color: #fff;
	font-size: 40rpx;
	font-weight: bold;
	background: linear-gradient(145deg, #ffb344, #f0832d);
	flex-shrink: 0;
}
.amount-box.shop{
	background: linear-gradient(145deg, #ff8f67, #ed644c);
}
.amount-box.platform{
	background: linear-gradient(145deg, #4facfe, #3b7df2);
}
.symbol{
	font-size: 24rpx;
}
.info{
	flex: 1;
	min-width: 0;
	margin-left: 20rpx;
}
.name{
	font-size: 28rpx;
	color: #333;
	font-weight: 600;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.meta{
	margin-top: 10rpx;
	font-size: 22rpx;
	color: #999;
}
.tag{
	display: inline-block;
	margin-right: 10rpx;
	padding: 3rpx 10rpx;
	border-radius: 7rpx;
	color: #e98720;
	background: #fff4df;
	font-size: 20rpx;
}
.tag.shop{
	color: #ed644c;
	background: #ffefea;
}
.tag.platform{
	color: #3b7df2;
	background: #eaf2ff;
}
.radio{
	width: 34rpx;
	height: 34rpx;
	border-radius: 50%;
	border: 3rpx solid #ddd;
	flex-shrink: 0;
	margin-left: 16rpx;
	box-sizing: border-box;
}
.radio.checked{
	border-color: #F3AC40;
	background: #F3AC40;
	box-shadow: inset 0 0 0 6rpx #fff;
}
.empty{
	padding: 120rpx 20rpx;
	text-align: center;
	color: #aaa;
	font-size: 26rpx;
	background: #fff;
	border-radius: 20rpx;
}
.confirm-btn{
	margin: 90rpx 0 40rpx;
	color: #fff;
	border-radius: 40rpx;
	background-color: #F3AC40;
	font-size: 32rpx;
	text-align: center;
	padding: 24rpx 0;
	font-weight: bold;
}
</style>