<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>我的红包</text>
			<view class="add-btn" @click="toAddRedPacket">发布红包</view>
		</view>

		<view v-if="loading" class="status-card">
			<view class="status-loading"></view>
			<text>正在加载红包...</text>
		</view>

		<view v-else-if="loadError" class="status-card error-state">
			<text class="status-title">红包加载失败</text>
			<text class="status-desc">{{loadError}}</text>
			<view class="retry-btn" @click="getList">重新加载</view>
		</view>

		<view v-else-if="!list.length" class="status-card empty-state">
			<text class="status-title">暂无红包</text>
			<text class="status-desc">点击右上角"发布红包"，发布成功后会显示在这里</text>
		</view>

		<view v-else class="rp-list">
			<view class="rp-item" v-for="item in list" :key="item.id">
				<view class="rp-head">
					<view class="rp-amount">
						<text class="rp-amount-symbol">￥</text>
						<text class="rp-amount-num">{{item.dis_number}}</text>
					</view>
					<view class="rp-info">
						<text class="rp-name">{{item.name || '未命名红包'}}</text>
						<text class="rp-rule">满{{item.min_price || 0}}元可用</text>
					</view>
					<text class="rp-status" :class="statusClass(item.status)">{{statusText(item.status)}}</text>
				</view>
				<view class="rp-desc" v-if="item.des">{{item.des}}</view>
				<view class="rp-foot">
					<text>剩余 {{item.count}} 张</text>
					<text>{{item.overdate ? '有效期至 ' + item.overdate : '长期有效'}}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from "vue";
import { onShow } from "@dcloudio/uni-app";
import customNavBar from '../../../navbar/customNavBar';
import { requireLogin } from '../../../utils/auth'
import { shopRedPacketList } from "../../../service/sys/shop"

const {titleHeight,whiteHeight} = customNavBar()
const list = ref([])
const loading = ref(true)
const loadError = ref('')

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

const statusText = (status) => {
	if (status === 1) return '已领完'
	if (status === 2) return '已过期'
	return '进行中'
}

const statusClass = (status) => {
	if (status === 1) return 'over'
	if (status === 2) return 'over'
	return 'active'
}

const getList = async () => {
	const userInfo = parseUserInfo()
	if (!userInfo?.id) {
		loading.value = false
		loadError.value = '未获取到商家信息，请重新登录后再试'
		return
	}
	loading.value = true
	loadError.value = ''
	try {
		const res = await shopRedPacketList({
			shopid: userInfo.id
		}, {
			hideLoad: true,
			hideErrorToast: true
		})
		list.value = Array.isArray(res.data?.data) ? res.data.data : []
	} catch (error) {
		console.error('红包列表加载失败', error)
		list.value = []
		loadError.value = error?.msg || error?.message || '请检查网络后重试'
	} finally {
		loading.value = false
	}
}

const toAddRedPacket = () => {
	uni.navigateTo({ url: "/pages/my/myshop/addredpacket" })
}

const goback = () => {
	uni.navigateBack({
		fail: () => {
			uni.switchTab({ url: "/pages/my/index" })
		}
	})
}

onShow(async () => {
	if (!(await requireLogin())) return
	getList()
})
</script>

<style scoped>
.container{
	width: 750rpx;
	min-height: 100vh;
	padding-bottom: 40rpx;
	box-sizing: border-box;
	background-color: #F6F6F6;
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
.add-btn{
	position: absolute;
	top: 50%;
	right: 24rpx;
	transform: translate(0,-50%);
	padding: 10rpx 24rpx;
	border-radius: 30rpx;
	background: #F3AC40;
	font-size: 26rpx;
	color: #FFFFFF;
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
.rp-list{
	padding: 40rpx 32rpx 8rpx;
	box-sizing: border-box;
}
.rp-item{
	width: 686rpx;
	margin-bottom: 24rpx;
	padding: 24rpx;
	box-sizing: border-box;
	border-radius: 24rpx;
	background: #FFFFFF;
	box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.04);
}
.rp-head{
	display: flex;
	align-items: center;
}
.rp-amount{
	display: flex;
	align-items: baseline;
	color: #F3AC40;
}
.rp-amount-symbol{
	font-size: 28rpx;
	font-weight: bold;
}
.rp-amount-num{
	font-size: 56rpx;
	font-weight: bold;
}
.rp-info{
	min-width: 0;
	flex: 1;
	padding-left: 24rpx;
	display: flex;
	flex-direction: column;
}
.rp-name{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}
.rp-rule{
	margin-top: 8rpx;
	font-size: 24rpx;
	color: #999999;
}
.rp-status{
	flex: none;
	padding: 6rpx 16rpx;
	border-radius: 8rpx;
	font-size: 22rpx;
}
.rp-status.active{
	background: rgba(44, 160, 44, 0.1);
	color: #2CA02C;
}
.rp-status.over{
	background: rgba(153, 153, 153, 0.12);
	color: #999999;
}
.rp-desc{
	margin-top: 16rpx;
	font-size: 24rpx;
	color: #666666;
	line-height: 34rpx;
}
.rp-foot{
	margin-top: 16rpx;
	padding-top: 16rpx;
	border-top: 1rpx solid #F2F2F2;
	display: flex;
	align-items: center;
	justify-content: space-between;
	font-size: 22rpx;
	color: #AAAAAA;
}
</style>