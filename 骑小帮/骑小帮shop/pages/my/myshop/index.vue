<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>我的商店</text>
		</view>
		<view class="addChe" @click="toAddproduct" :style="{top:(whiteHeight + titleHeight) + 'px'}">
			<image :src="`${baseimg}/add.png`" mode="aspectFit"></image>
		</view>

		<view v-if="loading" class="status-card">
			<view class="status-loading"></view>
			<text>正在加载商品...</text>
		</view>

		<view v-else-if="loadError" class="status-card error-state">
			<text class="status-title">商品加载失败</text>
			<text class="status-desc">{{loadError}}</text>
			<view class="retry-btn" @click="getproductOwnlist">重新加载</view>
		</view>

		<view v-else-if="!sortedProducts.length" class="status-card empty-state">
			<text class="status-title">暂无商品</text>
			<text class="status-desc">点击右上角加号发布商品，发布成功后会显示在这里</text>
		</view>

		<view v-else class="productLists">
			<view class="product-item" v-for="item in sortedProducts" :key="item.id" @click="editProduct(item)">
				<image class="product-cover" :src="getProductCover(item)" mode="aspectFill"></image>
				<view class="product-info">
					<view class="product-head">
						<text class="product-name">{{item.name || '未命名商品'}}</text>
						<text class="sale-state" :class="{ down: !isOnSale(item) }">
							{{isOnSale(item) ? '在售' : '已下架'}}
						</text>
					</view>
					<text class="brand-name">{{getBrandName(item.brandid)}}</text>
					<text class="product-price">￥{{getProductPrice(item)}}起</text>
					<text class="product-des">{{item.des || '暂无商品描述'}}</text>
					<text class="product-time">{{getProductTimeText(item)}}</text>
				</view>
			</view>
		</view>

		<view class="add-goods-row">
			<view class="add-goods" @click="toAddCoupon">发布优惠券</view>
			<view class="add-goods" @click="toRedPacket">红包管理</view>
		</view>
		<up-modal
			:show="showCanot"
			content="暂不能发布商品"
			:closeOnClickOverlay="true"
			contentTextAlign="center"
			confirmColor="#F3AC40"
			@confirm="confirm"
			@close="close"
			width="500rpx"
		></up-modal>
	</view>
</template>

<script setup>
import { ref, computed } from "vue";
import { onShow } from "@dcloudio/uni-app";
import { baseimg } from "../../../config/config";
import { productOwnlist, productList } from "../../../service/sys/product"
import { shopBrand } from "../../../service/sys/shop"
import customNavBar from '../../../navbar/customNavBar';
import { requireLogin } from '../../../utils/auth'

const userInfo = ref(null)
const Ownlists = ref([])
const brands = ref([])
const showCanot = ref(false)
const loading = ref(true)
const loadError = ref('')
const {titleHeight,whiteHeight} = customNavBar()

const parseUserInfo = () => {
	const userInfoData = uni.getStorageSync('userInfo')
	if (!userInfoData) return null
	if (typeof userInfoData === 'object') return userInfoData
	try {
		return JSON.parse(userInfoData)
	} catch (error) {
		console.error('商家信息解析失败', error)
		return null
	}
}

const normalizeImages = (images) => {
	if (Array.isArray(images)) return images.filter(Boolean)
	if (typeof images !== 'string' || !images.trim()) return []
	try {
		const parsed = JSON.parse(images)
		return Array.isArray(parsed) ? parsed.filter(Boolean) : [images]
	} catch (error) {
		return images.split(',').map(item => item.trim()).filter(Boolean)
	}
}

const normalizeProducts = (data) => {
	const source = Array.isArray(data)
		? data
		: Array.isArray(data?.products)
			? data.products
			: Array.isArray(data?.list)
				? data.list
				: Array.isArray(data?.rows)
					? data.rows
					: Array.isArray(data?.data)
						? data.data
						: []
	return source.map(item => ({
		...item,
		id: item?.id ?? item?.productid,
		shopid: item?.shopid ?? item?.shop_id,
		face_imgs: normalizeImages(item?.face_imgs ?? item?.imgs ?? item?.img)
	}))
}

const getProductTimestamp = (item) => {
	const source = item?.updatetime || item?.addtime
	if (source) {
		const timestamp = new Date(String(source).replace(/-/g, '/').replace('T', ' ').split('.')[0]).getTime()
		if (Number.isFinite(timestamp)) return timestamp
	}
	return Number(item?.id || 0)
}

const sortedProducts = computed(() => {
	return Ownlists.value.slice().sort((a, b) => getProductTimestamp(b) - getProductTimestamp(a))
})

const getPublishedProducts = async() => {
	const res = await productList({}, {
		hideLoad: true,
		hideErrorToast: true
	})
	return normalizeProducts(res.data?.data).filter(item => String(item.shopid) === String(userInfo.value.id))
}

const getproductOwnlist = async () => {
	if (!userInfo.value?.id) {
		Ownlists.value = []
		loading.value = false
		loadError.value = '未获取到商家信息，请重新登录后再试'
		return
	}
	loading.value = true
	loadError.value = ''
	try {
		const res = await productOwnlist({
			shopid: userInfo.value.id
		}, {
			hideLoad: true,
			hideErrorToast: true
		})
		const ownProducts = normalizeProducts(res.data?.data)
		Ownlists.value = ownProducts.length ? ownProducts : await getPublishedProducts()
	} catch (error) {
		console.error('商家商品列表加载失败，尝试从公开列表恢复', error)
		try {
			Ownlists.value = await getPublishedProducts()
			loadError.value = ''
		} catch (fallbackError) {
			console.error('商品列表加载失败', fallbackError)
			Ownlists.value = []
			loadError.value = error?.msg || error?.message || fallbackError?.msg || fallbackError?.message || '请检查网络后重试'
		}
	} finally {
		loading.value = false
	}
}

const getbrands = async() => {
	if (brands.value.length) return
	try {
		const res = await shopBrand({}, {
			hideLoad: true,
			hideErrorToast: true
		})
		brands.value = Array.isArray(res.data?.data) ? res.data.data : []
	} catch (error) {
		console.error('品牌列表加载失败', error)
	}
}

const getBrandName = (brandid) => {
	const brand = brands.value.find(item => String(item.id) === String(brandid))
	return brand ? `品牌：${brand.name}` : '品牌：未设置'
}

const getProductCover = (item) => item?.face_imgs?.[0] || `${baseimg}/logo.png`

const getProductPrice = (item) => {
	if (item?.price !== undefined && item?.price !== null && item?.price !== '') return item.price
	const skuList = Array.isArray(item?.sku) ? item.sku : []
	const prices = skuList.map(skuItem => Number(skuItem.price)).filter(price => Number.isFinite(price))
	return prices.length ? Math.min(...prices) : '--'
}

const isOnSale = (item) => {
	if (item?.sale === undefined || item?.sale === null || item?.sale === '') return true
	return String(item.sale) === '1'
}

const timeDifference = (timeStr) => {
	if (!timeStr) return ''
	const pastTime = new Date(String(timeStr).replace(/-/g, '/').replace('T', ' ').split('.')[0])
	const timeDifferenceMs = Date.now() - pastTime.getTime()
	if (!Number.isFinite(timeDifferenceMs) || timeDifferenceMs < 0) return ''
	const days = Math.floor(timeDifferenceMs / 86400000)
	const hours = Math.floor((timeDifferenceMs % 86400000) / 3600000)
	const minutes = Math.floor((timeDifferenceMs % 3600000) / 60000)
	if (days > 0) return `${days}天前`
	if (hours > 0) return `${hours}小时前`
	if (minutes > 0) return `${minutes}分钟前`
	return '刚刚'
}

const getProductTimeText = (item) => {
	const time = item?.updatetime || item?.addtime
	if (!time) return ''
	return `${item?.updatetime ? '更新于' : '发布于'}${timeDifference(time)}`
}

const toAddCoupon = () => {
	uni.navigateTo({ url: "/pages/my/myshop/addcoupon" })
}

const toRedPacket = () => {
	uni.navigateTo({ url: "/pages/my/myshop/redpacket" })
}

const goback = () => {
	uni.switchTab({ url: "/pages/my/index" })
}

const confirm = () => {
	showCanot.value = false
}

const close = () => {
	showCanot.value = false
}

const toAddproduct = () => {
	if (String(userInfo.value?.can_product) === '0') {
		showCanot.value = true
		return
	}
	uni.navigateTo({ url: "/pages/my/myshop/addproduct" })
}

const editProduct = (item) => {
	if (!item?.id) {
		uni.showToast({ title: '商品信息异常，请刷新后重试', icon: 'none' })
		return
	}
	uni.navigateTo({
		url: `/pages/my/myshop/addproduct?edit=true&productid=${item.id}`
	})
}

onShow(async () => {
	if (!(await requireLogin())) return
	userInfo.value = parseUserInfo()
	getbrands()
	getproductOwnlist()
})
</script>

<style scoped>
.container{
	width: 750rpx;
	min-height: 100vh;
	padding-bottom: 40rpx;
	box-sizing: border-box;
	background-color: #F6F6F6;
	position: relative;
}
.title{
	width: 100vw;
	display: flex;
	align-items: center;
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
.addChe{
	position: absolute;
	right: 42rpx;
	z-index: 10;
	width: 72rpx;
	height: 72rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}
.addChe image{
	width: 55rpx;
	height: 55rpx;
}
.status-card{
	width: 686rpx;
	min-height: 280rpx;
	margin: 80rpx auto 24rpx;
	padding: 48rpx 32rpx;
	box-sizing: border-box;
	border-radius: 24rpx;
	background: #FFFFFF;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 16rpx;
	font-size: 28rpx;
	color: #666666;
}
.status-loading{
	width: 44rpx;
	height: 44rpx;
	border: 4rpx solid #F6E1BF;
	border-top-color: #F3AC40;
	border-radius: 50%;
	animation: status-rotate .8s linear infinite;
}
.status-title{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
}
.status-desc{
	max-width: 560rpx;
	font-size: 26rpx;
	color: #999999;
	line-height: 40rpx;
	text-align: center;
}
.retry-btn{
	margin-top: 12rpx;
	padding: 16rpx 40rpx;
	border-radius: 40rpx;
	background: #F3AC40;
	font-size: 26rpx;
	color: #FFFFFF;
}
@keyframes status-rotate{
	to{
		transform: rotate(360deg);
	}
}
.productLists{
	padding: 80rpx 32rpx 8rpx;
	box-sizing: border-box;
}
.product-item{
	width: 686rpx;
	min-height: 230rpx;
	margin-bottom: 24rpx;
	padding: 20rpx;
	box-sizing: border-box;
	border-radius: 24rpx;
	background: #FFFFFF;
	display: flex;
	box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.04);
}
.product-cover{
	flex: none;
	width: 210rpx;
	height: 210rpx;
	border-radius: 18rpx;
	background: #F2F2F2;
}
.product-info{
	min-width: 0;
	flex: 1;
	padding-left: 24rpx;
	display: flex;
	flex-direction: column;
}
.product-head{
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 12rpx;
}
.product-name{
	min-width: 0;
	flex: 1;
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}
.sale-state{
	flex: none;
	padding: 5rpx 12rpx;
	border-radius: 8rpx;
	background: rgba(44, 160, 44, 0.1);
	font-size: 22rpx;
	color: #2CA02C;
}
.sale-state.down{
	background: rgba(229, 72, 77, 0.1);
	color: #E5484D;
}
.brand-name{
	margin-top: 10rpx;
	font-size: 24rpx;
	color: #999999;
}
.product-price{
	margin-top: 12rpx;
	font-weight: bold;
	font-size: 34rpx;
	color: #F3AC40;
}
.product-des{
	margin-top: 8rpx;
	font-size: 24rpx;
	color: #666666;
	line-height: 34rpx;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}
.product-time{
	margin-top: auto;
	padding-top: 8rpx;
	font-size: 22rpx;
	color: #AAAAAA;
	text-align: right;
}
.add-goods-row{
	width: 686rpx;
	margin: 30rpx auto 40rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.add-goods{
	width: 334rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	text-align: center;
}
</style>
