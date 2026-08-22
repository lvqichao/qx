<template>
	<view class="container">
		<view class="whiteBox" :style="{ height: whiteHeight + 'px' }"></view>
		<view class="title" :style="{ height: titleHeight + 'px' }">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>我的车辆</text>
			<view class="add-action" @click="toAddChe">
				<up-icon size="20" color="#B87310" name="plus"></up-icon>
				<text>添加</text>
			</view>
		</view>

		<view class="content">
			<view v-if="loading" class="status-card">
				<text>车辆加载中...</text>
			</view>

			<view v-else-if="!allChe.length" class="empty-card">
				<view class="empty-icon">
					<up-icon size="38" color="#F3AC40" name="car"></up-icon>
				</view>
				<text class="empty-title">还没有添加车辆</text>
				<text class="empty-desc">添加后，救援和预约下单时可直接选择车辆</text>
				<button class="empty-button" @click="toAddChe">添加第一辆车</button>
			</view>

			<view v-else class="vehicle-list">
				<view
					v-for="item in allChe"
					:key="item.id"
					class="vehicle-card"
					@click="editche(item)"
				>
					<view class="vehicle-cover">
						<image v-if="item.img" :src="normalizeImageUrl(item.img)" mode="aspectFill"></image>
						<view v-else class="cover-placeholder">
							<up-icon size="30" color="#E2A03B" name="car"></up-icon>
						</view>
					</view>

					<view class="vehicle-info">
						<text class="vehicle-name">{{ getVehicleName(item) }}</text>
						<view class="vehicle-tags">
							<text class="tag type-tag">{{ getTypeName(item.type) }}</text>
							<text class="tag">{{ getBrandName(item.brandid) }}</text>
						</view>
						<text v-if="item.number" class="plate-number">车牌 {{ item.number }}</text>
						<text v-else class="plate-number muted">未填写车牌</text>
					</view>

					<up-icon size="19" color="#C5C7CC" name="arrow-right"></up-icon>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { normalizeImageUrl } from '../../../config/config'
import { getCycleList } from '../../../service/sys/user'
import { shopBrand } from '../../../service/sys/shop'
import customNavBar from '../../../navbar/customNavBar'

const fallbackBrandMap = {
	1: '雅迪',
	6: '爱玛',
	24: '小刀'
}
const typeMap = {
	1: '电动车',
	2: '摩托车'
}

const allChe = ref([])
const brandMap = ref({ ...fallbackBrandMap })
const userInfo = ref(null)
const loading = ref(true)
const initialized = ref(false)
const { titleHeight, whiteHeight } = customNavBar()

const getStoredUserInfo = () => {
	const stored = uni.getStorageSync('userInfo')
	if (!stored) return null
	if (typeof stored === 'object') return stored
	try {
		return JSON.parse(stored)
	} catch (error) {
		return null
	}
}

const loadBrands = async () => {
	try {
		const res = await shopBrand({}, { hideLoad: true, hideErrorToast: true })
		const list = Array.isArray(res.data?.data) ? res.data.data : []
		brandMap.value = list.reduce((map, item) => {
			if (item?.id && item?.name) map[String(item.id)] = String(item.name).trim()
			return map
		}, { ...fallbackBrandMap })
	} catch (error) {
		brandMap.value = { ...fallbackBrandMap }
	}
}

const CycleList = async () => {
	userInfo.value = getStoredUserInfo()
	if (!userInfo.value?.id) {
		allChe.value = []
		loading.value = false
		return
	}

	loading.value = true
	try {
		const res = await getCycleList({ uid: userInfo.value.id }, { hideLoad: true, hideErrorToast: true })
		allChe.value = Array.isArray(res.data?.data) ? res.data.data : []
	} catch (error) {
		allChe.value = []
		uni.showToast({
			title: typeof error?.msg === 'string' ? error.msg : '车辆加载失败，请重试',
			icon: 'none'
		})
	} finally {
		loading.value = false
	}
}

const getTypeName = type => typeMap[Number(type)] || '其他车辆'
const getBrandName = brandId => brandMap.value[String(brandId)] || '其他品牌'
const getVehicleName = item => {
	const name = String(item?.name || '').trim()
	if (name) return name
	return `${getBrandName(item?.brandid)}${getTypeName(item?.type)}`
}

const toAddChe = () => {
	uni.navigateTo({ url: '/pages/my/mycheku/addche' })
}

const editche = item => {
	if (!item?.id) return
	uni.navigateTo({
		url: `/pages/my/mycheku/addche?edit=true&cycleid=${item.id}`
	})
}

const goback = () => {
	uni.switchTab({ url: '/pages/my/index' })
}

onMounted(async () => {
	await loadBrands()
	await CycleList()
	initialized.value = true
})

onShow(() => {
	if (initialized.value) CycleList()
})
</script>

<style scoped>
.container {
	width: 750rpx;
	min-height: 100vh;
	box-sizing: border-box;
	background: #F6F7F9;
}
.title {
	width: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
	position: relative;
	box-sizing: border-box;
	font-size: 36rpx;
	font-weight: 600;
	color: #222;
	background: #FFFFFF;
}
.goback {
	position: absolute;
	left: 24rpx;
	top: 50%;
	transform: translateY(-50%);
	padding: 12rpx;
}
.add-action {
	position: absolute;
	right: 28rpx;
	top: 50%;
	transform: translateY(-50%);
	display: flex;
	align-items: center;
	gap: 4rpx;
	padding: 12rpx 4rpx 12rpx 16rpx;
	font-size: 27rpx;
	font-weight: 500;
	color: #B87310;
}
.content {
	padding: 28rpx 32rpx calc(40rpx + env(safe-area-inset-bottom));
}
.status-card,
.empty-card {
	min-height: 420rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	box-sizing: border-box;
	border-radius: 24rpx;
	background: #FFFFFF;
	color: #999;
	font-size: 26rpx;
}
.empty-icon {
	width: 112rpx;
	height: 112rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 56rpx;
	background: #FFF6E6;
}
.empty-title {
	margin-top: 28rpx;
	font-size: 32rpx;
	font-weight: 600;
	color: #333;
}
.empty-desc {
	max-width: 500rpx;
	margin-top: 12rpx;
	font-size: 25rpx;
	line-height: 38rpx;
	color: #999;
	text-align: center;
}
.empty-button {
	width: 300rpx;
	height: 80rpx;
	line-height: 80rpx;
	margin: 32rpx 0 0;
	padding: 0;
	border-radius: 40rpx;
	font-size: 28rpx;
	font-weight: 600;
	color: #FFFFFF;
	background: linear-gradient(135deg, #F7B84B 0%, #F2A333 100%);
}
.empty-button::after {
	border: none;
}
.vehicle-list {
	display: flex;
	flex-direction: column;
	gap: 22rpx;
}
.vehicle-card {
	display: flex;
	align-items: center;
	padding: 24rpx;
	box-sizing: border-box;
	border-radius: 24rpx;
	background: #FFFFFF;
	box-shadow: 0 6rpx 24rpx rgba(34, 34, 34, 0.035);
}
.vehicle-cover {
	width: 152rpx;
	height: 152rpx;
	flex-shrink: 0;
	overflow: hidden;
	border-radius: 20rpx;
	background: #FFF7E9;
}
.vehicle-cover image,
.cover-placeholder {
	width: 100%;
	height: 100%;
}
.cover-placeholder {
	display: flex;
	align-items: center;
	justify-content: center;
}
.vehicle-info {
	min-width: 0;
	flex: 1;
	display: flex;
	flex-direction: column;
	margin: 0 20rpx;
}
.vehicle-name {
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
	font-size: 32rpx;
	font-weight: 600;
	color: #2B2B2B;
}
.vehicle-tags {
	display: flex;
	align-items: center;
	gap: 12rpx;
	margin-top: 14rpx;
}
.tag {
	padding: 5rpx 14rpx;
	border-radius: 8rpx;
	font-size: 22rpx;
	color: #666;
	background: #F3F4F6;
}
.type-tag {
	color: #A7660C;
	background: #FFF3DF;
}
.plate-number {
	margin-top: 14rpx;
	font-size: 24rpx;
	color: #666;
}
.plate-number.muted {
	color: #B1B3B8;
}
</style>