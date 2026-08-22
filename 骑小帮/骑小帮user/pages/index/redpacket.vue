<template>
	<view class="page">
		<view class="hero">
			<view class="hero-glow glow-one"></view>
			<view class="hero-glow glow-two"></view>
			<view class="hero-top">
				<view class="hero-left">
					<up-icon class="goback" size="22" color="#ffffff" name="arrow-left" @click="goback"></up-icon>
					<view>
						<view class="hero-title">红包中心</view>
						<view class="hero-subtitle">平台补贴 · 商家福利</view>
					</view>
				</view>
				<view class="mine-entry" @click="toMine">我的红包 <text>›</text></view>
			</view>
			<view class="hero-rule">平台红包与商家红包不可叠加，支付时任选一张</view>
		</view>

		<view class="content">
			<view class="section-title">
				<view class="title-mark"></view>
				<text>可领取红包</text>
				<text class="section-count">{{ list.length }} 个活动</text>
			</view>

			<view v-if="list.length" class="packet-list">
				<view v-for="item in list" :key="`${item.source}-${item.id}`" class="packet-card" :class="{ exhausted: !canReceive(item) }">
					<view class="packet-main">
						<view class="amount-box" :class="item.source">
							<view class="amount"><text class="symbol">¥</text>{{ formatAmount(item.amount) }}</view>
							<view class="amount-desc">{{ item.source === 'shop' ? '商家红包' : '平台红包' }}</view>
						</view>
						<view class="packet-info">
							<view class="packet-name">{{ item.name }}</view>
							<view v-if="item.source === 'shop' && item.shop_name" class="shop-name">{{ item.shop_name }}</view>
							<view class="tag-row">
								<text class="scope-tag">{{ item.scope_label }}</text>
								<text>剩余 {{ item.left_count }} 份</text>
							</view>
							<view class="valid-time">{{ validText(item) }}</view>
						</view>
						<view class="receive-btn" @click.stop="receive(item)">{{ receiveText(item) }}</view>
					</view>
					<view class="packet-footer">{{ footerText(item) }}</view>
				</view>
			</view>

			<view v-else class="empty-card">
				<view class="empty-icon">¥</view>
				<view class="empty-title">暂时没有可领取红包</view>
				<view class="empty-desc">活动上新后会在这里展示</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { redpacketList, redpacketReceive } from '../../service/sys/redpacket'
import { getcoupon } from '../../service/sys/shop'
import { ensureLogin, getStoredUserInfo } from '../../utils/authGuard'

const list = ref([])

const formatAmount = (amount) => {
	const number = Number(amount || 0)
	return Number.isInteger(number) ? number : number.toFixed(2)
}

const canReceive = (item) => Number(item.left_count) > 0 && Number(item.received_count) < Number(item.per_user_limit || 1)
const receiveText = (item) => {
	if (Number(item.left_count) <= 0) return '已领完'
	return canReceive(item) ? '立即领取' : '已领取'
}
const validText = (item) => item.valid_end ? `有效期至 ${String(item.valid_end).slice(0, 10)}` : '长期有效'
const footerText = (item) => {
	if (item.source === 'shop') {
		const min = Number(item.min_price)
		return `每人限领 1 份 · 仅限该商家使用${min > 0 ? ` · 满 ${min} 元可用` : ''}`
	}
	return `每人限领 ${item.per_user_limit || 1} 份 · 结算时自动抵扣`
}

const loadList = async () => {
	const userInfo = getStoredUserInfo()
	try {
		const res = await redpacketList({ uid: userInfo?.id || 0 }, { hideErrorToast: true })
		list.value = res?.data?.data || []
	} catch (error) {
		list.value = []
	}
}

const receive = async (item) => {
	if (!canReceive(item)) return
	if (!await ensureLogin()) return
	const userInfo = getStoredUserInfo()
	try {
		if (item.source === 'shop') {
			await getcoupon({ userid: userInfo.id, couponid: item.id, shopid: item.shopid })
		} else {
			await redpacketReceive({ uid: userInfo.id, red_packet_id: item.id })
		}
		uni.showToast({ title: '领取成功', icon: 'success' })
		await loadList()
	} catch (error) {
		// 请求层已展示业务提示
	}
}

const toMine = async () => {
	if (!await ensureLogin()) return
	uni.navigateTo({ url: '/pages/my/redpacket/redpacket' })
}

const goback = () => {
	const pages = getCurrentPages()
	if (pages.length > 1) {
		uni.navigateBack()
	} else {
		uni.switchTab({ url: '/pages/index/index' })
	}
}

onShow(loadList)
</script>

<style scoped>
.page { min-height: 100vh; background: #f7f7f7; }
.hero { position: relative; overflow: hidden; padding: calc(34rpx + var(--status-bar-height)) 28rpx 46rpx; background: linear-gradient(135deg, #ffb354 0%, #f38a24 56%, #ed6d2f 100%); color: #fff; }
.hero-glow { position: absolute; border-radius: 50%; background: rgba(255,255,255,.14); }
.glow-one { width: 260rpx; height: 260rpx; right: -70rpx; top: -100rpx; }
.glow-two { width: 150rpx; height: 150rpx; left: -55rpx; bottom: -75rpx; }
.hero-top { position: relative; display: flex; align-items: flex-start; justify-content: space-between; }
.hero-left { display: flex; align-items: center; min-width: 0; }
.goback { flex-shrink: 0; display: flex; align-items: center; justify-content: center; width: 56rpx; height: 56rpx; margin-right: 10rpx; border-radius: 50%; background: rgba(255,255,255,.16); }
.hero-title { font-size: 44rpx; line-height: 1.2; font-weight: 800; letter-spacing: 2rpx; }
.hero-subtitle { margin-top: 12rpx; font-size: 25rpx; color: rgba(255,255,255,.9); }
.mine-entry { margin-top: 8rpx; padding: 13rpx 20rpx; border: 1rpx solid rgba(255,255,255,.55); border-radius: 30rpx; font-size: 24rpx; background: rgba(255,255,255,.13); }
.mine-entry text { margin-left: 4rpx; font-size: 30rpx; }
.hero-rule { position: relative; margin-top: 34rpx; padding: 17rpx 22rpx; border-radius: 14rpx; background: rgba(130,49,0,.16); font-size: 24rpx; }
.content { padding: 28rpx 24rpx 60rpx; }
.section-title { display: flex; align-items: center; margin-bottom: 20rpx; color: #2f2f2f; font-size: 30rpx; font-weight: 700; }
.title-mark { width: 8rpx; height: 30rpx; margin-right: 12rpx; border-radius: 5rpx; background: #f3a632; }
.section-count { margin-left: auto; color: #a2a2a2; font-size: 23rpx; font-weight: 400; }
.packet-card { overflow: hidden; margin-bottom: 22rpx; background: #fff; border-radius: 22rpx; box-shadow: 0 8rpx 28rpx rgba(177,106,16,.08); }
.packet-card.exhausted { filter: grayscale(.45); opacity: .68; }
.packet-main { display: flex; align-items: center; min-height: 178rpx; }
.amount-box { width: 190rpx; align-self: stretch; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #fff; background: linear-gradient(145deg, #ffb344, #f0832d); }
.amount-box.shop { background: linear-gradient(145deg, #ff8f67, #ed644c); }
.amount { font-size: 56rpx; line-height: 1; font-weight: 800; }
.symbol { margin-right: 3rpx; font-size: 28rpx; }
.amount-desc { margin-top: 15rpx; font-size: 22rpx; color: rgba(255,255,255,.9); }
.packet-info { flex: 1; min-width: 0; padding: 24rpx 16rpx 22rpx 24rpx; }
.packet-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #333; font-size: 29rpx; font-weight: 700; }
.shop-name { margin-top: 6rpx; color: #e98720; font-size: 22rpx; }
.tag-row { display: flex; align-items: center; margin-top: 14rpx; color: #999; font-size: 21rpx; }
.scope-tag { margin-right: 12rpx; padding: 4rpx 10rpx; color: #e98720; background: #fff4df; border-radius: 7rpx; }
.valid-time { margin-top: 13rpx; color: #aaa; font-size: 21rpx; }
.receive-btn { flex-shrink: 0; margin-right: 20rpx; padding: 13rpx 21rpx; border-radius: 30rpx; color: #fff; background: linear-gradient(135deg, #ffb13d, #f08b2d); font-size: 24rpx; font-weight: 600; }
.packet-footer { padding: 14rpx 22rpx; color: #aaa; background: #fffcf7; border-top: 1rpx dashed #f0dfc6; font-size: 21rpx; }
.empty-card { margin-top: 40rpx; padding: 90rpx 20rpx; text-align: center; border-radius: 22rpx; background: #fff; }
.empty-icon { width: 92rpx; height: 92rpx; margin: 0 auto 24rpx; border-radius: 50%; line-height: 92rpx; color: #fff; background: linear-gradient(135deg, #ffc56b, #f39a35); font-size: 45rpx; font-weight: 700; }
.empty-title { color: #555; font-size: 28rpx; font-weight: 600; }
.empty-desc { margin-top: 12rpx; color: #aaa; font-size: 23rpx; }
</style>