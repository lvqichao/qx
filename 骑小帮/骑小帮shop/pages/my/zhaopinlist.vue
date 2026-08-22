<template>
	<view class="container">
		<view class="top-bar">
			<u-tabs
				:list="list2"
				lineWidth="0"
				lineColor="#F3AC40"
				@click="changeNav"
				:activeStyle="{
					color: '#303133',
					fontWeight: 'bold',
					transform: 'scale(1.05)'
				}"
				:inactiveStyle="{
					color: '#606266',
					transform: 'scale(1)'
				}"
				itemStyle="text-align:center; padding-left: 15px; padding-right: 15px; height: 50px"
			></u-tabs>
		</view>
		<view v-if="displayApplylists.length === 0" class="empty">暂无招聘消息</view>
		<view class="item" v-for="item in displayApplylists" :key="item.applyKey" @click="toZhaopinDetails(item.raw)">
			<view class="job-header">
				<text class="job-title">{{ item.jobTitle }}</text>
				<text class="job-salary" v-if="item.salary">{{ item.salary }}</text>
			</view>
			<view class="publisher-row" v-if="item.publisherName">
				<text>{{ item.publisherName }}</text>
			</view>
			<view class="row" @click.stop="makePhone(item.phone)">
				<text>联系电话：{{ item.phone || '暂无' }}</text>
				<u-icon v-if="item.phone" name="phone" color="#333" size="24"></u-icon>
			</view>
			<view class="bottom">
				<view class="time">申请时间：{{ item.addtime || '暂无' }}</view>
				<view class="status">{{ item.isRead ? '已查看' : '待查看' }}</view>
			</view>
			<view v-if="item.isRead" class="actions">
				<button class="delete-btn" size="mini" @click.stop="deleteReadApply(item.raw)">删除记录</button>
			</view>
		</view>
	</view>
</template>

<script setup>
import {onMounted, computed, ref} from 'vue'
import {onShow} from '@dcloudio/uni-app'
import {baseimage} from "../../config/config"
import {applyDelete, applylist, applyRead, jobInfo} from "../../service/sys/job"
import {getuserInfo} from "../../service/sys/user"

const userInfo = ref()
const applylists = ref([])
const applicantMap = ref({})
const jobDetailsMap = ref({})
const currentIndex = ref(0)
const loading = ref(false)

const getFirstValue = (item, keys, fallback = '') => {
	for (const key of keys) {
		const value = item?.[key]
		if (value !== undefined && value !== null && value !== '') return value
	}
	return fallback
}

const getApplyId = (item) => getFirstValue(item, ['id', 'applyid', 'apply_id'])
const getUserId = (item) => getFirstValue(item, ['uid', 'userid', 'user_id', 'add_id'])
const getJobId = (item) => getFirstValue(item, ['jobid', 'job_id', 'zhaopinid'])

const isReadApply = (item) => {
	const value = getFirstValue(item, ['is_read', 'isread', 'read', 'read_status', 'status'])
	return value === 1 || value === '1' || value === true || value === '已读'
}

const formatImage = (url) => {
	if (!url) return ''
	if (/^https?:\/\//.test(url)) return url
	return `${baseimage}${url}`
}

const normalizeApplyItem = (item) => {
	const uid = getUserId(item)
	const jobid = getJobId(item)
	const user = applicantMap.value[uid] || {}
	const job = jobDetailsMap.value[jobid] || {}
	const jobTitle = getFirstValue(item, ['job_title', 'jobTitle', 'title']) || getFirstValue(job, ['title', 'name'], '加载中...')
	const salary = getFirstValue(job, ['pay', 'salary', 'money'], '')
	const publisherName = getFirstValue(job, ['publisher_name', 'company', 'shop_name'], '') || getFirstValue(user, ['nickname', 'name', 'username'], '')
	const phone = getFirstValue(job, ['phone', 'mobile', 'tel', 'contact_phone'], '') || getFirstValue(item, ['account_phone', 'phone', 'mobile', 'tel']) || getFirstValue(user, ['account_phone', 'phone', 'mobile', 'tel'])

	return {
		raw: item,
		applyKey: getApplyId(item) || `${uid || 'user'}-${jobid || 'job'}-${item.addtime || Math.random()}`,
		jobTitle,
		salary,
		publisherName,
		phone,
		addtime: getFirstValue(item, ['addtime', 'create_time', 'created_at']),
		isRead: isReadApply(item)
	}
}

const readlist = computed(() => applylists.value.filter(isReadApply))
const displayApplylists = computed(() => {
	const source = currentIndex.value === 1 ? readlist.value : applylists.value
	return source.map(normalizeApplyItem)
})
const list2 = computed(() => [
	{ name: '全部消息', badge: { value: applylists.value.length } },
	{ name: '已读消息', badge: { value: readlist.value.length } }
])

const changeNav = (e) => {
	currentIndex.value = e.index
}

const getuserInformation = async(uid) => {
	if (!uid) return null
	const res = await getuserInfo({ uid })
	if(res.data.code == "200"){
		return res.data.data
	}
	return null
}

const getzhaopinDetails = async(jobid) => {
	if (!jobid) return null
	const res = await jobInfo({ jobid })
	if(res.data.code == "200"){
		return res.data.data
	}
	return null
}

const loadApplicants = async (list) => {
	const ids = [...new Set(list.map(getUserId).filter(Boolean))]
	const entries = await Promise.all(ids.map(async (uid) => [uid, await getuserInformation(uid)]))
	applicantMap.value = entries.reduce((map, [uid, user]) => {
		if (user) map[uid] = user
		return map
	}, {})
}

const loadJobs = async (list) => {
	const ids = [...new Set(list.map(getJobId).filter(Boolean))]
	const entries = await Promise.all(ids.map(async (jobid) => [jobid, await getzhaopinDetails(jobid)]))
	jobDetailsMap.value = entries.reduce((map, [jobid, job]) => {
		if (job) map[jobid] = job
		return map
	}, {})
}

const getapplylist = async() => {
	if (!userInfo.value?.id || loading.value) return
	loading.value = true
	try {
		const res = await applylist({
			uid:userInfo.value.id,
			identity:1
		})
		if(res.data.code == "200"){
			const list = Array.isArray(res.data.data) ? res.data.data : []
			applylists.value = list
			await Promise.all([loadApplicants(list), loadJobs(list)])
		}
	} finally {
		loading.value = false
	}
}

const readPayload = (item) => ({
	id: getApplyId(item),
	applyid: getApplyId(item) || getUserId(item),
	uid: getUserId(item) || item.add_id,
	identity: item.add_identity || item.identity
})

const toZhaopinDetails = async(item) => {
	if (!isReadApply(item)) {
		const res = await applyRead(readPayload(item))
		if(res.data.code == "200"){
			await getapplylist()
		}
	}
	uni.navigateTo({
		url: `/pages/my/publish/zhaopindetails?jobid=${getJobId(item)}`
	})
}

const deleteReadApply = async(item) => {
	if (!isReadApply(item)) return
	const applyId = getApplyId(item)
	if (!applyId) {
		uni.showToast({ title: '缺少申请记录ID', icon: 'none' })
		return
	}
	const res = await applyDelete({
		applyid: applyId
	})
	if(res.data.code == "200"){
		applylists.value = applylists.value.filter(apply => getApplyId(apply) !== applyId)
		uni.showToast({ title: '删除成功', icon: 'success' })
		return
	}
	uni.showToast({ title: res.data.msg || '删除失败', icon: 'none' })
}

const makePhone = (phone) => {
	if (!phone) return
	uni.makePhoneCall({
		phoneNumber:phone
	})
}

const initUserInfo = () => {
	try{
		const userInfoStr = uni.getStorageSync('userInfo')
		userInfo.value = userInfoStr ? JSON.parse(userInfoStr) : null
	}catch (error) {
		console.error("初始化失败:", error)
		userInfo.value = null
	}
}

onMounted(() => {
	initUserInfo()
})

onShow(() => {
	if (!userInfo.value) initUserInfo()
	getapplylist()
})
</script>

<style scoped>
.container{
	background-color: #f6f6f6;
	padding: 24rpx;
	min-height: 100vh;
	box-sizing: border-box;
}
.item{
	background-color: #fff;
	font-size: 30rpx;
	color: #333;
	padding: 24rpx;
	box-sizing: border-box;
	border-radius: 24rpx;
	margin-bottom: 24rpx;
}	
.item view{
	display: flex;
	align-items: center;
	margin: 10rpx 0;
}
.job-header{
	justify-content: space-between;
}
.job-title{
	font-weight: bold;
	font-size: 32rpx;
	color: #333;
	max-width: 480rpx;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.job-salary{
	font-weight: bold;
	font-size: 28rpx;
	color: #F3AC40;
	flex-shrink: 0;
}
.publisher-row{
	font-size: 26rpx;
	color: #999;
}
.top image,
.avatar-placeholder{
	width: 50rpx;
	height: 50rpx;
	border-radius: 50%;
	margin-right: 15rpx;
}
.item .time,
.status{
   font-size: 28rpx;
}
.status{
	color: #999;
}
.row{
	justify-content: space-between;
}
.bottom{
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.actions{
	justify-content: flex-end;
	margin-top: 16rpx;
}
.delete-btn{
	margin: 0;
	background-color: #fff2f0;
	color: #d93026;
	border: 1rpx solid #ffccc7;
}
.empty{
	padding: 80rpx 0;
	text-align: center;
	color: #999;
	font-size: 28rpx;
}
</style>