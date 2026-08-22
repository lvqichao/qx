<template>
	<view class="page">
		<view class="summary">
			<view class="summary-title">我的红包</view>
			<view class="summary-row">
				<view class="summary-item">
					<view class="summary-number">{{ usableCount }}</view>
					<view class="summary-label">可使用</view>
				</view>
				<view class="summary-line"></view>
				<view class="summary-item">
					<view class="summary-number">{{ platformList.length }}</view>
					<view class="summary-label">平台红包</view>
				</view>
				<view class="summary-line"></view>
				<view class="summary-item">
					<view class="summary-number">{{ shopList.length }}</view>
					<view class="summary-label">商家红包</view>
				</view>
			</view>
			<view class="rule-tip">平台红包与商家红包支付时只能选择一种</view>
		</view>

		<view class="content">
			<view class="tabs">
				<view v-for="tab in tabs" :key="tab.value" class="tab" :class="{ active: activeTab === tab.value }" @click="activeTab = tab.value">{{ tab.label }}</view>
			</view>

			<view v-if="visibleList.length" class="packet-list">
				<view v-for="item in visibleList" :key="`${item.source}-${item.id}`" class="packet-card" :class="{ disabled: item.status !== 0 }">
					<view class="source-bar" :class="item.source">
						<view class="amount"><text>¥</text>{{ formatAmount(item.amount) }}</view>
						<view class="source-name">{{ item.source === 'platform' ? '平台红包' : '商家红包' }}</view>
					</view>
					<view class="packet-body">
						<view class="packet-name">{{ item.name }}</view>
						<view class="condition">{{ conditionText(item) }}</view>
						<view class="valid-time">{{ item.overtime ? `有效期至 ${String(item.overtime).slice(0, 10)}` : '长期有效' }}</view>
					</view>
					<view class="status" :class="`status-${item.status}`">{{ statusText(item.status) }}</view>
				</view>
			</view>

			<view v-else class="empty">
				<view class="empty-symbol">¥</view>
				<view class="empty-title">这里还没有红包</view>
				<view class="receive-entry" @click="toReceive">去领红包</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { redpacketMine } from '../../../service/sys/redpacket'
import { ensureLogin, getStoredUserInfo } from '../../../utils/authGuard'

const activeTab = ref('all')
const platformList = ref([])
const shopList = ref([])
const tabs = [
	{ label: '全部', value: 'all' },
	{ label: '平台红包', value: 'platform' },
	{ label: '商家红包', value: 'shop' },
]

const allList = computed(() => [...platformList.value, ...shopList.value])
const visibleList = computed(() => activeTab.value === 'all' ? allList.value : allList.value.filter(item => item.source === activeTab.value))
const usableCount = computed(() => allList.value.filter(item => Number(item.status) === 0).length)

const formatAmount = amount => Number.isInteger(Number(amount)) ? Number(amount) : Number(amount || 0).toFixed(2)
const statusText = status => ({ 0: '可使用', 1: '已使用', 2: '已过期', 3: '已退回' }[Number(status)] || '不可用')
const conditionText = item => item.source === 'platform' ? (item.scope_label || '全场通用') : (Number(item.min_price) > 0 ? `满 ${item.min_price} 元可用` : '到店支付可用')

const loadMine = async () => {
	if (!await ensureLogin()) return
	const userInfo = getStoredUserInfo()
	try {
		const res = await redpacketMine({ uid: userInfo.id })
		platformList.value = res?.data?.data?.platform || []
		shopList.value = res?.data?.data?.shop || []
	} catch (error) {
		platformList.value = []
		shopList.value = []
	}
}

const toReceive = () => uni.navigateTo({ url: '/pages/index/redpacket' })
onShow(loadMine)
</script>

<style scoped>
.page { min-height: 100vh; background: #f6f6f6; }
.summary { position: relative; overflow: hidden; padding: calc(38rpx + var(--status-bar-height)) 28rpx 30rpx; color: #fff; background: linear-gradient(135deg, #ffb54d, #f18b29 62%, #e9752c); }
.summary::after { content: ''; position: absolute; width: 280rpx; height: 280rpx; right: -100rpx; top: -120rpx; border-radius: 50%; background: rgba(255,255,255,.12); }
.summary-title { position: relative; z-index: 1; font-size: 38rpx; font-weight: 800; }
.summary-row { position: relative; z-index: 1; display: flex; align-items: center; margin-top: 35rpx; }
.summary-item { flex: 1; text-align: center; }
.summary-number { font-size: 45rpx; font-weight: 800; }
.summary-label { margin-top: 7rpx; font-size: 23rpx; color: rgba(255,255,255,.88); }
.summary-line { width: 1rpx; height: 52rpx; background: rgba(255,255,255,.35); }
.rule-tip { position: relative; z-index: 1; margin-top: 28rpx; padding: 14rpx 18rpx; border-radius: 12rpx; background: rgba(122,55,0,.13); font-size: 23rpx; }
.content { padding: 24rpx; }
.tabs { display: flex; padding: 8rpx; margin-bottom: 24rpx; border-radius: 18rpx; background: #fff; }
.tab { flex: 1; height: 64rpx; line-height: 64rpx; text-align: center; color: #777; border-radius: 14rpx; font-size: 25rpx; }
.tab.active { color: #fff; font-weight: 600; background: linear-gradient(135deg, #ffb041, #f18b2c); box-shadow: 0 6rpx 16rpx rgba(241,139,44,.2); }
.packet-card { position: relative; display: flex; align-items: stretch; overflow: hidden; min-height: 168rpx; margin-bottom: 20rpx; border-radius: 20rpx; background: #fff; box-shadow: 0 7rpx 24rpx rgba(160,100,20,.07); }
.packet-card.disabled { opacity: .62; filter: grayscale(.5); }
.source-bar { width: 186rpx; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #fff; }
.source-bar.platform { background: linear-gradient(145deg, #ffb345, #ee842e); }
.source-bar.shop { background: linear-gradient(145deg, #ff8f67, #ed644c); }
.amount { font-size: 50rpx; line-height: 1; font-weight: 800; }
.amount text { margin-right: 3rpx; font-size: 27rpx; }
.source-name { margin-top: 13rpx; font-size: 22rpx; }
.packet-body { flex: 1; min-width: 0; padding: 30rpx 18rpx 24rpx 24rpx; }
.packet-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #333; font-size: 29rpx; font-weight: 700; }
.condition { margin-top: 14rpx; color: #e78b28; font-size: 23rpx; }
.valid-time { margin-top: 12rpx; color: #aaa; font-size: 21rpx; }
.status { flex-shrink: 0; align-self: center; margin-right: 20rpx; padding: 10rpx 17rpx; border-radius: 24rpx; font-size: 22rpx; }
.status-0 { color: #ee882a; background: #fff2dd; }
.status-1, .status-2, .status-3 { color: #999; background: #f0f0f0; }
.empty { padding: 100rpx 0; text-align: center; }
.empty-symbol { width: 96rpx; height: 96rpx; margin: 0 auto 24rpx; line-height: 96rpx; color: #fff; border-radius: 50%; background: linear-gradient(135deg, #ffc76d, #f19a35); font-size: 46rpx; font-weight: 800; }
.empty-title { color: #999; font-size: 27rpx; }
.receive-entry { display: inline-block; margin-top: 30rpx; padding: 15rpx 55rpx; color: #fff; border-radius: 36rpx; background: linear-gradient(135deg, #ffb042, #f18b2b); font-size: 26rpx; }
</style>