<template>
	<view class="container">
		<view class="whiteBox" :style="{ height: whiteHeight + 'px' }"></view>
		<view class="title" :style="{ height: titleHeight + 'px' }">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>{{ pageTitle }}</text>
		</view>

		<view class="content">
			<view class="intro-card">
				<text class="intro-title">完善基础信息，下单时可直接选择</text>
				<text class="intro-desc">只需选择车辆类型和品牌，其他信息均可选填</text>
			</view>

			<view class="form-card">
				<view class="section-title">基础信息</view>

				<view class="form-item type-item">
					<view class="label-row">
						<text class="label">车辆类型</text>
						<text class="required">必选</text>
					</view>
					<view class="type-options">
						<view
							v-for="item in vehicleTypes"
							:key="item.value"
							class="type-option"
							:class="{ active: Number(form.type) === item.value }"
							@click="selectType(item)"
						>
							{{ item.label }}
						</view>
					</view>
				</view>

				<view class="form-item">
					<view class="label-row">
						<text class="label">车辆品牌</text>
						<text class="required">必选</text>
					</view>
					<picker
						mode="selector"
						:range="brandOptions"
						range-key="name"
						:disabled="brandsLoading"
						@change="onBrandChange"
					>
						<view class="picker-value" :class="{ placeholder: !selectedBrandName }">
							<text>{{ selectedBrandName || (brandsLoading ? '品牌加载中...' : '请选择') }}</text>
							<up-icon size="18" color="#999" name="arrow-right"></up-icon>
						</view>
					</picker>
				</view>

				<view class="form-item">
					<view class="label-row">
						<text class="label">车辆名称</text>
						<text class="optional">选填</text>
					</view>
					<input
						v-model="form.customName"
						class="form-input"
						maxlength="20"
						placeholder="例如：我的通勤车"
						placeholder-class="input-placeholder"
					/>
				</view>

				<view class="form-item no-border">
					<view class="label-row">
						<text class="label">车牌号码</text>
						<text class="optional">选填</text>
					</view>
					<input
						v-model="form.plateNumber"
						class="form-input"
						maxlength="12"
						placeholder="无车牌可不填"
						placeholder-class="input-placeholder"
						@blur="normalizePlateNumber"
					/>
				</view>
			</view>

			<view class="photo-card">
				<view class="photo-header">
					<view>
						<text class="section-title">车辆照片</text>
						<text class="optional">选填</text>
					</view>
					<text class="photo-desc">上传后更方便师傅识别车辆</text>
				</view>
				<up-upload
					:fileList="fileList"
					@afterRead="afterRead"
					@delete="deletePic"
					name="vehicle"
					:multiple="false"
					:maxCount="1"
					:previewImage="true"
					:disabled="isUploading || isBusy"
					width="112"
					height="112"
				>
					<view class="upload-trigger">
						<up-icon size="26" color="#F3AC40" name="camera"></up-icon>
						<text>{{ isUploading ? '上传中' : '添加照片' }}</text>
					</view>
				</up-upload>
			</view>

			<view class="actions">
				<button class="primary-button" :disabled="isBusy" @click="saveVehicle">
					{{ primaryButtonText }}
				</button>
				<button v-if="edit" class="delete-button" :disabled="isBusy" @click="confirmDelete">
					删除车辆
				</button>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { base, normalizeImageUrl } from '../../../config/config'
import { addCycle, deleteCycle, editCycle, infoCycle } from '../../../service/sys/user'
import { shopBrand } from '../../../service/sys/shop'
import customNavBar from '../../../navbar/customNavBar'

const fallbackBrands = [
	{ id: 1, name: '雅迪' },
	{ id: 6, name: '爱玛' },
	{ id: 24, name: '小刀' }
]
const vehicleTypes = [
	{ value: 1, label: '电动车' },
	{ value: 2, label: '摩托车' }
]

const userInfo = ref(null)
const edit = ref(false)
const cycleid = ref('')
const brandsLoading = ref(false)
const isUploading = ref(false)
const isSubmitting = ref(false)
const isDeleting = ref(false)
const brandOptions = ref([])
const fileList = ref([])
const form = ref({
	customName: '',
	brand: '',
	type: '',
	plateNumber: '',
	imageUrl: ''
})
const { titleHeight, whiteHeight } = customNavBar()

const pageTitle = computed(() => edit.value ? '编辑车辆' : '添加车辆')
const isBusy = computed(() => isSubmitting.value || isDeleting.value)
const primaryButtonText = computed(() => {
	if (isSubmitting.value) return edit.value ? '保存中...' : '添加中...'
	return edit.value ? '保存车辆' : '确认添加'
})
const selectedBrandName = computed(() => {
	const selected = brandOptions.value.find(item => String(item.id) === String(form.value.brand))
	return selected?.name || ''
})
const selectedTypeName = computed(() => {
	return vehicleTypes.find(item => item.value === Number(form.value.type))?.label || ''
})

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
	brandsLoading.value = true
	try {
		const res = await shopBrand({}, { hideLoad: true, hideErrorToast: true })
		const list = Array.isArray(res.data?.data) ? res.data.data : []
		brandOptions.value = list
			.filter(item => item?.id && item?.name && !/电池|储能/.test(String(item.name)))
			.map(item => ({ id: item.id, name: String(item.name).trim() }))
		if (!brandOptions.value.length) brandOptions.value = fallbackBrands
	} catch (error) {
		brandOptions.value = fallbackBrands
	} finally {
		brandsLoading.value = false
	}
}

const selectType = item => {
	form.value.type = item.value
}

const onBrandChange = event => {
	const selected = brandOptions.value[Number(event.detail.value)]
	if (selected) form.value.brand = selected.id
}

const normalizePlateNumber = () => {
	form.value.plateNumber = String(form.value.plateNumber || '')
		.trim()
		.replace(/\s+/g, '')
		.toUpperCase()
}

const normalizeUploadPath = data => {
	if (data === null || data === undefined) return ''
	if (typeof data === 'object') {
		return normalizeUploadPath(data.data ?? data.url ?? data.path ?? data.file)
	}
	if (typeof data !== 'string') return typeof data === 'number' ? String(data) : ''
	const value = data.trim()
	if (!value) return ''
	try {
		const parsed = JSON.parse(value)
		return parsed === value ? value : normalizeUploadPath(parsed)
	} catch (error) {
		return value.replace(/^"|"$/g, '')
	}
}

const toStoredImagePath = value => {
	const path = normalizeUploadPath(value)
	if (!path) return ''
	const markerIndex = path.indexOf('/qxb/')
	return markerIndex >= 0 ? path.slice(markerIndex + 1) : path.replace(/^\/+/, '')
}

const uploadFilePromise = url => {
	return new Promise((resolve, reject) => {
		uni.uploadFile({
			url: `${base.req.mapUrl}upimg`,
			filePath: url,
			name: 'img',
			formData: { uid: userInfo.value.id },
			success: res => {
				const imagePath = toStoredImagePath(res.data)
				if (res.statusCode !== 200 || !imagePath) {
					reject(new Error('图片上传失败'))
					return
				}
				resolve(imagePath)
			},
			fail: reject
		})
	})
}

const afterRead = async event => {
	if (!userInfo.value?.id || isUploading.value) return
	const file = Array.isArray(event.file) ? event.file[0] : event.file
	if (!file?.url) return

	isUploading.value = true
	fileList.value = [{ ...file, status: 'uploading', message: '上传中' }]
	try {
		const imagePath = await uploadFilePromise(file.url)
		form.value.imageUrl = imagePath
		fileList.value = [{
			...file,
			status: 'success',
			message: '',
			url: normalizeImageUrl(imagePath)
		}]
	} catch (error) {
		form.value.imageUrl = ''
		fileList.value = []
		uni.showToast({ title: '图片上传失败，请重试', icon: 'none' })
	} finally {
		isUploading.value = false
	}
}

const deletePic = () => {
	form.value.imageUrl = ''
	fileList.value = []
}

const getCycleInfo = async () => {
	try {
		const res = await infoCycle({
			uid: userInfo.value.id,
			cycleid: cycleid.value
		}, { hideLoad: true, hideErrorToast: true })
		const vehicle = res.data?.data
		if (!vehicle) throw new Error('车辆信息不存在')

		form.value.customName = vehicle.name || ''
		form.value.brand = vehicle.brandid ?? ''
		form.value.type = vehicle.type ?? ''
		form.value.plateNumber = vehicle.number || ''
		form.value.imageUrl = toStoredImagePath(vehicle.img)
		fileList.value = vehicle.img ? [{ url: normalizeImageUrl(vehicle.img) }] : []

		if (form.value.brand && !selectedBrandName.value) {
			brandOptions.value.push({ id: form.value.brand, name: '其他品牌' })
		}
	} catch (error) {
		uni.showToast({ title: '车辆信息加载失败', icon: 'none' })
	}
}

const validateForm = () => {
	if (!form.value.type) {
		uni.showToast({ title: '请选择车辆类型', icon: 'none' })
		return false
	}
	if (!form.value.brand) {
		uni.showToast({ title: '请选择车辆品牌', icon: 'none' })
		return false
	}
	if (!userInfo.value?.id) {
		uni.showToast({ title: '登录信息已失效，请重新登录', icon: 'none' })
		return false
	}
	return true
}

const returnToVehicleList = () => {
	uni.navigateBack({
		delta: 1,
		fail: () => uni.redirectTo({ url: '/pages/my/mycheku/index' })
	})
}

const saveVehicle = async () => {
	if (isBusy.value || isUploading.value || !validateForm()) return
	normalizePlateNumber()
	isSubmitting.value = true

	const vehicleName = String(form.value.customName || '').trim()
		|| `${selectedBrandName.value}${selectedTypeName.value}`
	const payload = {
		uid: userInfo.value.id,
		name: vehicleName,
		type: Number(form.value.type),
		brandid: form.value.brand,
		number: form.value.plateNumber,
		img: form.value.imageUrl
	}

	try {
		if (edit.value) {
			await editCycle({ ...payload, cycleid: cycleid.value }, { hideLoad: true, hideErrorToast: true })
		} else {
			await addCycle({ ...payload, power: '', xcz: '' }, { hideLoad: true, hideErrorToast: true })
		}
		uni.showToast({ title: edit.value ? '车辆已保存' : '车辆添加成功', icon: 'success' })
		setTimeout(returnToVehicleList, 500)
	} catch (error) {
		uni.showToast({
			title: typeof error?.msg === 'string' ? error.msg : '保存失败，请重试',
			icon: 'none'
		})
	} finally {
		isSubmitting.value = false
	}
}

const confirmDelete = () => {
	if (isBusy.value) return
	uni.showModal({
		title: '删除车辆',
		content: '删除后，下单时将无法再选择该车辆。',
		confirmText: '确认删除',
		confirmColor: '#E5484D',
		success: result => {
			if (result.confirm) removeVehicle()
		}
	})
}

const removeVehicle = async () => {
	isDeleting.value = true
	try {
		await deleteCycle({
			uid: userInfo.value.id,
			cycleid: cycleid.value
		}, { hideLoad: true, hideErrorToast: true })
		uni.showToast({ title: '车辆已删除', icon: 'success' })
		setTimeout(returnToVehicleList, 500)
	} catch (error) {
		uni.showToast({
			title: typeof error?.msg === 'string' ? error.msg : '删除失败，请重试',
			icon: 'none'
		})
	} finally {
		isDeleting.value = false
	}
}

const goback = () => returnToVehicleList()

onLoad(options => {
	edit.value = options.edit === 'true'
	cycleid.value = options.cycleid || ''
})

onMounted(async () => {
	userInfo.value = getStoredUserInfo()
	if (!userInfo.value?.id) {
		uni.showToast({ title: '请先登录', icon: 'none' })
		return
	}
	await loadBrands()
	if (edit.value && cycleid.value) await getCycleInfo()
})
</script>

<style scoped>
.container {
	width: 750rpx;
	min-height: 100vh;
	box-sizing: border-box;
	background: #F6F7F9;
	padding-bottom: calc(48rpx + env(safe-area-inset-bottom));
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
.content {
	padding: 24rpx 32rpx 0;
}
.intro-card {
	display: flex;
	flex-direction: column;
	padding: 28rpx 32rpx;
	margin-bottom: 24rpx;
	border-radius: 24rpx;
	background: linear-gradient(135deg, #FFF7E8 0%, #FFFDF8 100%);
	border: 1rpx solid #FFE2AE;
}
.intro-title {
	font-size: 30rpx;
	font-weight: 600;
	color: #4A3618;
}
.intro-desc {
	margin-top: 10rpx;
	font-size: 24rpx;
	line-height: 36rpx;
	color: #9B7A45;
}
.form-card,
.photo-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 0 28rpx;
	box-shadow: 0 6rpx 24rpx rgba(34, 34, 34, 0.035);
}
.section-title {
	font-size: 30rpx;
	font-weight: 600;
	color: #222;
}
.form-card > .section-title {
	display: block;
	padding: 30rpx 0 16rpx;
}
.form-item {
	min-height: 108rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	border-bottom: 1rpx solid #F0F1F3;
}
.form-item.no-border {
	border-bottom: none;
}
.type-item {
	display: block;
	padding: 18rpx 0 28rpx;
}
.label-row {
	display: flex;
	align-items: center;
	flex-shrink: 0;
}
.label {
	font-size: 28rpx;
	color: #333;
}
.required,
.optional {
	margin-left: 10rpx;
	font-size: 22rpx;
	color: #F3AC40;
}
.optional {
	color: #A5A7AD;
}
.type-options {
	display: flex;
	gap: 20rpx;
	margin-top: 22rpx;
}
.type-option {
	flex: 1;
	height: 76rpx;
	line-height: 76rpx;
	text-align: center;
	font-size: 28rpx;
	color: #555;
	background: #F7F8FA;
	border: 2rpx solid transparent;
	border-radius: 18rpx;
	transition: all 0.2s ease;
}
.type-option.active {
	color: #B87310;
	font-weight: 600;
	background: #FFF6E6;
	border-color: #F3AC40;
}
.picker-value {
	display: flex;
	align-items: center;
	gap: 6rpx;
	max-width: 390rpx;
	font-size: 28rpx;
	color: #333;
}
.picker-value.placeholder {
	color: #A5A7AD;
}
.form-input {
	width: 390rpx;
	font-size: 28rpx;
	color: #333;
	text-align: right;
}
.input-placeholder {
	font-size: 28rpx;
	color: #B2B4B9;
}
.photo-card {
	margin-top: 24rpx;
	padding: 28rpx;
}
.photo-header {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	margin-bottom: 24rpx;
}
.photo-header > view {
	display: flex;
	align-items: center;
}
.photo-desc {
	max-width: 310rpx;
	font-size: 23rpx;
	line-height: 34rpx;
	color: #999;
	text-align: right;
}
.upload-trigger {
	width: 224rpx;
	height: 224rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 12rpx;
	box-sizing: border-box;
	border: 2rpx dashed #E2E3E6;
	border-radius: 18rpx;
	background: #FAFAFB;
	font-size: 24rpx;
	color: #8A8D93;
}
.actions {
	margin-top: 36rpx;
}
.primary-button,
.delete-button {
	width: 100%;
	height: 92rpx;
	line-height: 92rpx;
	margin: 0;
	padding: 0;
	border-radius: 46rpx;
	font-size: 32rpx;
	font-weight: 600;
}
.primary-button::after,
.delete-button::after {
	border: none;
}
.primary-button {
	color: #FFFFFF;
	background: linear-gradient(135deg, #F7B84B 0%, #F2A333 100%);
	box-shadow: 0 12rpx 28rpx rgba(243, 172, 64, 0.24);
}
.primary-button[disabled] {
	color: rgba(255, 255, 255, 0.8);
	background: #E5BF82;
}
.delete-button {
	margin-top: 20rpx;
	color: #D94A4A;
	background: transparent;
	font-weight: 400;
}
.delete-button[disabled] {
	color: #C8C9CC;
	background: transparent;
}
</style>