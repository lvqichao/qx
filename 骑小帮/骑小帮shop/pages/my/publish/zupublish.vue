<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>租车信息</text>
		</view>

		<view v-if="loading" class="status-card">
			<view class="status-loading"></view>
			<text>正在加载租车信息...</text>
		</view>

		<view v-else-if="loadError" class="status-card error-state">
			<text class="status-title">租车信息加载失败</text>
			<text class="status-desc">{{loadError}}</text>
			<view class="retry-btn" @click="getOwnLists">重新加载</view>
		</view>

		<view v-else-if="!ches.length" class="status-card empty-state">
			<text class="status-title">暂无租车信息</text>
			<text class="status-desc">发布成功后，车辆会显示在这里</text>
		</view>

		<view v-else class="all-rec">
			<view class="rec-item" v-for="(item,index) in ches" :key="item.id || index" @click="editche(item)">
				<image class="che" :src="getCover(item)" mode="aspectFill"></image>
				<view class="item-info">
					<view class="iszu" :class="{ off: !isAvailable(item) }">
						{{isAvailable(item) ? '可出租' : '暂不可租'}}
					</view>
					<text class="text">{{item.name || '未命名车辆'}}</text>
					<view class="price">￥{{item.price || '--'}}</view>
					<view class="pinpai">
						<view class="left">
							<image :src="shopinfo?.logo_img || `${baseimg}/logo.png`" mode="aspectFill"></image>
							<view>{{item.des || '暂无车辆描述'}}</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<view class="add-che" @click="toCreatChe">发布租车信息</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { ownList, shoplist as rentalShopList } from "../../../service/sys/let"
import { baseimg } from "../../../config/config"
import { shopInfo } from "../../../service/sys/shop"
import customNavBar from '../../../navbar/customNavBar';

const ches = ref([])
const userInfo = ref(null)
const shopinfo = ref(null)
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
	if (!images) return []
	if (typeof images !== 'string') return []
	const value = images.trim()
	if (!value) return []
	try {
		const parsed = JSON.parse(value)
		return Array.isArray(parsed) ? parsed.filter(Boolean) : [value]
	} catch (error) {
		return value.split(',').map(item => item.trim()).filter(Boolean)
	}
}

const normalizeList = (data) => {
	const source = Array.isArray(data)
		? data
		: Array.isArray(data?.list)
			? data.list
			: Array.isArray(data?.rows)
				? data.rows
				: Array.isArray(data?.data)
					? data.data
					: []
	return source
		.map(item => ({
			...item,
			id: item?.id ?? item?.letid,
			shopid: item?.shopid ?? item?.shop_id,
			img: normalizeImages(item?.img ?? item?.imgs)
		}))
		.sort((a, b) => Number(b.id || 0) - Number(a.id || 0))
}

const getCover = (item) => item?.img?.[0] || `${baseimg}/logo.png`
const isAvailable = (item) => {
	if (item?.state === undefined || item?.state === null || item?.state === '') return true
	return ['1', 'true'].includes(String(item.state).toLowerCase())
}

const getPublishedVehicles = async() => {
	const res = await rentalShopList({}, {
		hideLoad: true,
		hideErrorToast: true
	})
	return normalizeList(res.data?.data).filter(item => String(item.shopid) === String(userInfo.value.id))
}

const getOwnLists = async() => {
	if (!userInfo.value?.id) {
		ches.value = []
		loading.value = false
		loadError.value = '未获取到商家信息，请重新登录后再试'
		return
	}
	loading.value = true
	loadError.value = ''
	try {
		const res = await ownList({
			shopid: userInfo.value.id
		}, {
			hideLoad: true,
			hideErrorToast: true
		})
		const ownVehicles = normalizeList(res.data?.data)
		ches.value = ownVehicles.length ? ownVehicles : await getPublishedVehicles()
	} catch (error) {
		console.error('租车专属列表加载失败，尝试从公开列表恢复', error)
		try {
			ches.value = await getPublishedVehicles()
			loadError.value = ''
		} catch (fallbackError) {
			console.error('租车信息加载失败', fallbackError)
			ches.value = []
			loadError.value = error?.msg || error?.message || fallbackError?.msg || fallbackError?.message || '请检查网络后重试'
		}
	} finally {
		loading.value = false
	}
}

const shopInformation = async() => {
	if (!userInfo.value?.id || shopinfo.value) return
	try {
		const res = await shopInfo({
			shopid: userInfo.value.id,
			longitude: "",
			latitude: ""
		}, {
			hideLoad: true,
			hideErrorToast: true
		})
		shopinfo.value = res.data?.data || null
	} catch (error) {
		console.error('商家详情加载失败', error)
	}
}

const toCreatChe = () => {
	uni.navigateTo({
		url: "/pages/my/publish/addchelist"
	})
}

const editche = (item) => {
	if (!item?.id) {
		uni.showToast({
			title: '车辆信息异常，请刷新后重试',
			icon: 'none'
		})
		return
	}
	uni.navigateTo({
		url: `/pages/my/publish/addchelist?edit=true&letid=${item.id}`
	})
}

const goback = () => {
	uni.redirectTo({
		url: "/pages/my/publish/index"
	})
}

onShow(() => {
	userInfo.value = parseUserInfo()
	getOwnLists()
	shopInformation()
})
</script>

<style scoped>
.container{
	width: 750rpx;
	min-height: 100vh;
	background-color: #F6F6F6;
	padding-bottom: 160rpx;
	box-sizing: border-box;
	position: relative;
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
.allche{
	padding: 24rpx 32rpx;
}
.status-card{
	width: 686rpx;
	min-height: 260rpx;
	margin: 24rpx auto;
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
	font-size: 26rpx;
	color: #999999;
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
.add-che{
	position: fixed;
	left: 32rpx;
	bottom: calc(env(safe-area-inset-bottom) + 24rpx);
	z-index: 20;
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	text-align: center;
	box-shadow: 0 12rpx 30rpx rgba(243, 172, 64, 0.28);
}
 .add-che image{
	width: 48rpx;
	height: 48rpx;
 }
    .all-rec{
    	display: flex;
    	flex-wrap: wrap;
    	align-content: center;
    	justify-content: space-between;
		padding: 0 32rpx;
    }
    .rec-item{
    	width: 332rpx;
    	height: 520rpx;
    	background: #FFFFFF;
    	position: relative;
    	margin: 16rpx 0;
    	border-radius: 24rpx 24rpx 24rpx 24rpx;
    }
    .rec-item .item-info{
    	width: 100%;
    	height: 188rpx;
    	padding: 0rpx 16rpx; 
    	box-sizing: border-box;
    }
    .rec-item .che{
    	width: 332rpx;
    	height: 332rpx;
    	border-radius: 24rpx 24rpx 24rpx 24rpx;
    }
    .rec-item .iszu{
    	height: 34rpx;
		padding: 0 12rpx;
		box-sizing: border-box;
    	background: #F3AC40;
    	border-radius: 8rpx;
    	position: absolute;
    	top:16rpx;
    	left: 16rpx;
    	font-size: 24rpx;
    	color: #FFFFFF;
    	line-height: 34rpx;
    	text-align: center;
    }
	.rec-item .iszu.off{
		background: rgba(0, 0, 0, 0.45);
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
    .rec-item .pinpai .left view{
		width: 258rpx;
    	font-size: 20rpx;
    	color: #333333;
		word-break: break-all;
		text-overflow: ellipsis;
		overflow: hidden;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 1;
    }
    .rec-item .pinpai .right{
    	font-size: 20rpx;
    	color: #999999;
    }   
</style>
