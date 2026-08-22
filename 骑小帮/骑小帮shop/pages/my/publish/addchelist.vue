<template>
	<view class="container">
		<view class="add">
			<view class="item">
				<text class="label">车名</text>
				<input class="change"  v-model.trim="name"  type="text" placeholder="请输入车辆名字" placeholder-style="font-size: 28rpx; color: #999;"/>
			</view>
			<view class="item">
				<up-select class="select" v-model:current="cateId" :label="cateId || '请选择租赁类型'" keyName="name"
				            :options="cateList" @select="selectItem"></up-select>
				 <up-input
				    class="change"
				    placeholder="请输入价格"
					type="number"
				    v-model.trim="price"
					border="none"
					placeholderStyle="font-size: 28rpx; color: #999;"
					inputAlign="right"
					fontSize="28rpx"
					color="#333"
				  ></up-input>
			</view>
			<view class="item des">
				<text class="label">描述</text>
				<textarea class="textarea" name="" id="" cols="30" rows="4" v-model.trim="des" placeholder="请描述该车辆信息" placeholder-style="font-size: 28rpx; color: #999;"></textarea>
			</view>
			<view class="up-img">
				<!-- 上传图片 -->
				  <text class="label">上传图片</text>
				  <view class="button">
					  <!-- <image class="jiahao" v-if="!upSuccess"  :src="`${baseimg}/up-img.png`" mode=""></image> -->
					 <up-upload
					    class="uploaded-image"
						uploadIcon="plus"				   
					    width="83"
					    height="83"
					    :fileList="fileList"
					    @afterRead="afterRead"
					    @delete="deletePic"
					    name="2"
					    multiple
					    :maxCount="6"
						 :previewImage="true"
					  ></up-upload>
					  
					  <!-- <image class="uploaded-image"  v-if="edit" :src="form.imageUrl"/> -->
				</view>
			</view>
		</view>
		<!-- 提交按钮 -->
		<view v-if="edit" class="save" :class="{ disabled: isSubmitting || uploadingCount > 0 }" @click="editche">
			{{isSubmitting ? '保存中...' : uploadingCount > 0 ? '图片上传中...' : '确认编辑'}}
		</view>
		<view v-if="edit" class="del btn" :class="{ disabled: isSubmitting }" @click="delche">删除车辆</view>
		<view v-if="!edit" class="save" :class="{ disabled: isSubmitting || uploadingCount > 0 }" @click="creatCheSuccess">
			{{isSubmitting ? '发布中...' : uploadingCount > 0 ? '图片上传中...' : '发布'}}
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { onLoad } from "@dcloudio/uni-app"
import { base, baseimage } from "../../../config/config"
import { createChe, showChe, deleteChe, editChe } from "../../../service/sys/let"

const shangInfo = ref()
const name = ref("")
const price = ref()
const overPrice = ref("")
const des = ref("")
const edit = ref(false)
const upSuccess = ref(false)
const isSubmitting = ref(false)
const uploadingCount = ref(0)
const fileList = ref([]);
const imageUrl = ref([])
const letid = ref()  //车辆id
const cateId = ref('')
const cateList = ref([
    {
        id: '1',
        name: '月租'
    },
    {
        id: '2',
        name: '周租'
    },
    {
        id: '3',
        name: '日租'
    },
])
const selectItem = (item) => {  
  // console.log("select",item,cateId.value);  
};  
// 删除图片
const deletePic = (event) => {
	const [removedFile] = fileList.value.splice(event.index, 1)
	const uploadedPath = removedFile?.uploadedPath
	const imageIndex = uploadedPath
		? imageUrl.value.indexOf(uploadedPath)
		: event.index
	if (imageIndex >= 0 && imageIndex < imageUrl.value.length) {
		imageUrl.value.splice(imageIndex, 1)
	}
	if (fileList.value.length === 0) {
		upSuccess.value = false
	}
}
// 新增图片
const afterRead = async (event) => {
	const lists = [].concat(event.file || []).filter(item => item?.url)
	if (!lists.length) return

	upSuccess.value = true
	const startIndex = fileList.value.length
	lists.forEach((item) => {
		fileList.value.push({
			...item,
			status: 'uploading',
			message: '上传中',
		})
	})

	uploadingCount.value += lists.length
	const results = await Promise.allSettled(lists.map(item => uploadFilePromise(item.url)))
	let failedCount = 0

	results.forEach((result, index) => {
		const fileIndex = startIndex + index
		if (result.status === 'fulfilled') {
			const uploadedPath = result.value
			imageUrl.value.push(uploadedPath)
			fileList.value[fileIndex] = {
				...fileList.value[fileIndex],
				status: 'success',
				message: '',
				uploadedPath,
				url: /^https?:\/\//.test(uploadedPath) ? uploadedPath : `${baseimage}${uploadedPath}`,
			}
		} else {
			failedCount += 1
			fileList.value[fileIndex] = {
				...fileList.value[fileIndex],
				status: 'failed',
				message: '上传失败',
			}
		}
	})

	uploadingCount.value = Math.max(0, uploadingCount.value - lists.length)
	if (failedCount) {
		uni.showToast({
			title: `${failedCount}张图片上传失败，请删除后重试`,
			icon: 'none'
		})
	}
}

const parseUploadResponse = (data) => {
	let payload = data
	if (typeof payload === 'string') {
		const text = payload.trim()
		try {
			payload = JSON.parse(text)
		} catch (error) {
			payload = text
		}
	}
	if (payload && typeof payload === 'object') {
		if (payload.code !== undefined && String(payload.code) !== '200') {
			throw new Error(payload.msg || '图片上传失败')
		}
		payload = payload.data?.url || payload.data || payload.url
	}
	const path = String(payload || '').trim().replace(/^"|"$/g, '')
	if (!path) throw new Error('图片上传结果为空')
	return path
}

// 上传文件到服务器
const uploadFilePromise = (url) => {
	return new Promise((resolve, reject) => {
		uni.uploadFile({
			url: `${base.req.mapUrl}upimg`,
			filePath: url,
			name: 'img',
			formData: {
				uid: shangInfo.value.id,
			},
			success: (res) => {
				try {
					if (res.statusCode < 200 || res.statusCode >= 300) {
						throw new Error(`图片上传失败 [${res.statusCode}]`)
					}
					resolve(parseUploadResponse(res.data))
				} catch (error) {
					reject(error)
				}
			},
			fail: reject,
		})
	})
}
const getPriceText = () => {
	const unitMap = {
		月租: '月',
		周租: '周',
		日租: '天'
	}
	const unit = unitMap[cateId.value]
	return unit ? `${Number(price.value)}/${unit}` : ''
}

const validateForm = () => {
	if (!shangInfo.value?.id) {
		uni.showToast({ title: '未获取到商家信息，请重新登录', icon: 'none' })
		return false
	}
	if (!name.value || !cateId.value || !price.value || !des.value) {
		uni.showToast({ title: '请填写完整信息', icon: 'none' })
		return false
	}
	if (!Number.isFinite(Number(price.value)) || Number(price.value) <= 0) {
		uni.showToast({ title: '请输入有效的租赁价格', icon: 'none' })
		return false
	}
	if (uploadingCount.value > 0) {
		uni.showToast({ title: '图片正在上传，请稍候', icon: 'none' })
		return false
	}
	if (fileList.value.some(item => item.status === 'failed')) {
		uni.showToast({ title: '请删除上传失败的图片后重试', icon: 'none' })
		return false
	}
	if (!imageUrl.value.length) {
		uni.showToast({ title: '请上传至少一张车辆图片', icon: 'none' })
		return false
	}
	overPrice.value = getPriceText()
	return Boolean(overPrice.value)
}

const returnToList = () => {
	setTimeout(() => {
		uni.navigateBack({
			delta: 1,
			fail: () => {
				uni.redirectTo({ url: '/pages/my/publish/zupublish' })
			}
		})
	}, 600)
}

// 提交表单
const creatCheSuccess = async() => {
	if (isSubmitting.value || !validateForm()) return
	isSubmitting.value = true
	let published = false
	try {
		const res = await createChe({
			shopid: shangInfo.value.id,
			name: name.value,
			des: des.value,
			img: imageUrl.value,
			price: overPrice.value,
		}, {
			hideErrorToast: true
		})
		if (String(res.data?.code) !== '200') {
			throw new Error(res.data?.msg || '发布车辆失败，请重试')
		}
		uni.showToast({
			title: '发布车辆成功',
			icon: 'success',
		})
		published = true
		returnToList()
	} catch (error) {
		console.error('发布租车信息失败', error)
		uni.showToast({
			title: error?.msg || error?.message || '发布车辆失败，请重试',
			icon: 'none',
		})
	} finally {
		if (!published) isSubmitting.value = false
	}
}
const normalizeSourceImages = (images) => {
	if (Array.isArray(images)) return images.filter(Boolean)
	if (typeof images !== 'string' || !images.trim()) return []
	try {
		const parsed = JSON.parse(images)
		return Array.isArray(parsed) ? parsed.filter(Boolean) : [images]
	} catch (error) {
		return images.split(',').map(item => item.trim()).filter(Boolean)
	}
}

const toStoredPath = (url) => {
	const value = String(url || '').trim()
	const startIndex = value.indexOf('qxb')
	return startIndex >= 0 ? value.substring(startIndex) : value
}

// 编辑时反显
const getCycleInfo = async() => {
	if (!letid.value) return
	try {
		const res = await showChe({
			letid: letid.value,
		}, {
			hideErrorToast: true
		})
		if (String(res.data?.code) !== '200' || !res.data?.data) {
			throw new Error(res.data?.msg || '车辆信息加载失败')
		}
		const letInfo = res.data.data
		name.value = letInfo.name || ''
		des.value = letInfo.des || ''

		const match = String(letInfo.price || '').match(/^(\d+(?:\.\d+)?)(?:\/(月|周|天))?$/)
		if (match) {
			price.value = match[1]
			const unitMap = {
				月: '月租',
				周: '周租',
				天: '日租'
			}
			cateId.value = unitMap[match[2]] || ''
		}

		const imageEntries = normalizeSourceImages(letInfo.img)
			.map(item => ({
				url: String(item || '').trim(),
				uploadedPath: toStoredPath(item)
			}))
			.filter(item => item.url && item.uploadedPath)
		imageUrl.value = imageEntries.map(item => item.uploadedPath)
		fileList.value = imageEntries.map(item => ({
			...item,
			status: 'success',
			message: ''
		}))
		upSuccess.value = fileList.value.length > 0
	} catch (error) {
		console.error('车辆信息加载失败', error)
		uni.showToast({
			title: error?.msg || error?.message || '车辆信息加载失败，请重试',
			icon: 'none'
		})
	}
}
const editche = async() => {
	if (isSubmitting.value || !validateForm()) return
	if (!letid.value) {
		uni.showToast({ title: '车辆信息异常，请返回后重试', icon: 'none' })
		return
	}
	isSubmitting.value = true
	let updated = false
	try {
		const res = await editChe({
			letid: letid.value,
			name: name.value,
			des: des.value,
			img: imageUrl.value,
			price: overPrice.value,
		}, {
			hideErrorToast: true
		})
		if (String(res.data?.code) !== '200') {
			throw new Error(res.data?.msg || '编辑车辆失败，请重试')
		}
		uni.showToast({
			title: '编辑车辆成功',
			icon: 'success',
		})
		updated = true
		returnToList()
	} catch (error) {
		console.error('编辑租车信息失败', error)
		uni.showToast({
			title: error?.msg || error?.message || '编辑车辆失败，请重试',
			icon: 'none',
		})
	} finally {
		if (!updated) isSubmitting.value = false
	}
}
const delche = () => {
	if (isSubmitting.value || !letid.value) return
	uni.showModal({
		title: '确认删除车辆',
		content: '删除后不可恢复，确定删除这条租车信息吗？',
		confirmText: '删除',
		confirmColor: '#E5484D',
		success: async(result) => {
			if (!result.confirm) return
			isSubmitting.value = true
			let deleted = false
			try {
				const res = await deleteChe({
					letid: letid.value
				}, {
					hideErrorToast: true
				})
				if (String(res.data?.code) !== '200') {
					throw new Error(res.data?.msg || '删除车辆失败，请重试')
				}
				uni.showToast({ title: '删除成功', icon: 'success' })
				deleted = true
				returnToList()
			} catch (error) {
				console.error('删除租车信息失败', error)
				uni.showToast({
					title: error?.msg || error?.message || '删除车辆失败，请重试',
					icon: 'none'
				})
			} finally {
				if (!deleted) isSubmitting.value = false
			}
		}
	})
}
onLoad((options) => {
	edit.value = options.edit === "true"
	letid.value = options.letid
})

onMounted(() => {
	const userInfoData = uni.getStorageSync('userInfo')
	if (!userInfoData) {
		shangInfo.value = null
		uni.showToast({ title: '未获取到商家信息，请重新登录', icon: 'none' })
		return
	}
	try {
		shangInfo.value = typeof userInfoData === 'object'
			? userInfoData
			: JSON.parse(userInfoData)
		if (edit.value) getCycleInfo()
	} catch (error) {
		console.error('商家信息初始化失败', error)
		shangInfo.value = null
		uni.showToast({ title: '商家信息异常，请重新登录', icon: 'none' })
	}
})
</script>

<style scoped>
.container{
	background-color: #F6F6F6;
	padding: 24rpx 32rpx;
	box-sizing: border-box;
	min-height: 100vh; /* 最小高度为视口高度 */
}   
.add{
	width: 686rpx;
	/* height: 352rpx; */
	background: #FFFFFF;
	padding:0 24rpx;
	box-sizing: border-box;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	
}
.item{
	padding: 24rpx 24rpx;
	/* height: 88rpx; */
	display: flex;
	align-items: center;
	justify-content: space-between;
	position: relative;
	background-color: #fff;
	border-bottom: 1px solid rgba(0,0,0,0.1);
}
.up-img{
	/* width: 686rpx; */
	background: #FFFFFF;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	padding: 24rpx;
	box-sizing: border-box;
	font-size: 28rpx;
	color: #333333;
}
.add .item:last-child{
	border-bottom-color: transparent;
}
.des{
	display: block;
}
.des .label{
	margin-bottom: 10rpx;
}
.up-img .label{
	margin-bottom: 10rpx;
}
.label{
	display: block;
	font-size: 28rpx;
	color: #333333;
	width: 200rpx;
}
.change{
   /* font-weight: 500; */
   font-size: 28rpx;
   text-align: right;
   width: 450rpx;
} 
.textarea{
	height: 150rpx;
	color: #333;
	font-size: 28rpx;
}
textarea{
	width: 610rpx;
}
.up-img .button{
	width: 100%;
	/* background: #F6F6F6; */
	/* border-radius: 16rpx 16rpx 16rpx 16rpx; */
	/* border: 2rpx solid #D9D9D9; */
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-top: 24rpx;
}
.up-img .jiahao{
	width: 48rpx;
	height: 48rpx;
}
/* .up-img .uploaded-image{
	position: absolute;
	width: 200rpx;
	height: 200rpx;
	top: 0;
	left: 0;
	opacity: 0;
} */
.uploaded-image.z-op {
  /* opacity: 1; */
}
/* .u-upload__wrap__preview{
	margin:0 !important;
} */
.shen-zheng .jiahao.img-op{
	opacity: 0;
}
.save,.del{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	text-align: center;
	margin-top: 50rpx;
	margin-bottom: 20rpx;

}
.container .del.btn{
	margin-top: 0 !important;
	background: #FFFFFF;
	border: 2rpx solid #E5484D;
	color: #E5484D;
}
.save.disabled,.del.disabled{
	opacity: 0.55;
	pointer-events: none;
}
.select{
	font-size: 28rpx;
	color: #333;
}
</style>
