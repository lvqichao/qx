<template>
	<view class="container">
		<view class="head">
			<view class="shangjia-top">
				<view class="left">
					<image :src="shangjiadetails?.logo_img || defaultShopLogo" mode="aspectFill"></image>
				</view>
				<view class="right">
					<text class="title">{{shangjiadetails?.shop_name}}</text>
					<view class="pingjia">
						<image :src="`${baseimg}/xing.png`" mode=""></image>
						<text>5.0</text>
						<view class="">{{reviewLists.length?`${reviewLists.length}条评价`:"暂无评价"}}</view>
					</view>
					<view class="service">
						<view class="left">
							<view v-for="(serviceItem, sIndex) in shangjiadetails?.tag" :key="sIndex" 
									  :style="{ color:'#F3AC40' , background: 'rgba(243,172,64,0.1)' }">
								  {{ serviceItem }}
							</view>									
						</view>
					</view>
				</view>
			</view>
			<view class="time">
				<view class="ying-t">
					营业时间 {{shangjiadetails?.service_time}}
				</view>
				<button class="lijiyuyue-button" @click="goOrder">立即预约</button>
				<!-- <view class="shang-t">
					上门时间 {{shangjiadetails.service_time}}
				</view> -->
			</view>
			
			<view class="location">
				<view class="left">
					<view class="loca">
						<image  :src="`${baseimg}/local.png`" mode=""></image>
						<text>{{shangjiadetails?.city}}{{shangjiadetails?.place}}</text>
					</view>
					<view class="juli">
						距你 {{shangjiadetails?.distanceText || '未知'}}
					</view>
				</view>
				<view class="right">
					<view class="dao" @click="openNavigation">
						<image  :src="`${baseimg}/nav.png`" mode=""></image>
						<view class="">
							导航
						</view>
					</view>
					<view class="dao" @click="makePhone">
						<image  :src="`${baseimg}/phone.png`" mode=""></image>
						<view class="">
							电话
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="recommend total">
			<view class="top">
				<view class="left">店内推荐</view>
				<view class="right">查看全部
					<image  :src="`${baseimg}/more.png`" mode=""></image>
				</view>
			</view>
			
			<view class="all-rec">
				<view class="rec-item" v-for="(item,index) in zulists" :key="`${item.type}-${item.id || index}`"  @click="tochedetail(item)">
					<image class="che" :src="item.cover || defaultShopLogo" mode="aspectFill"></image>
					<view class="iszu" v-if="item.badge">
						{{item.badge}}
					</view>
					<view class="item-info">
						<text class="text">{{item.name}}</text>
						<view class="price">
							{{item.priceText}}
						</view>
						<view class="pinpai">
							<view class="left">
								<image :src="shangjiadetails?.logo_img || defaultShopLogo" mode="aspectFill"></image>
								<text>{{shangjiadetails?.shop_name || '骑小帮'}}</text>
							</view>
							<!-- <view class="right">
								{{item.xuhang}}
							</view> -->
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="evaluation total">
			<view class="top">
				<view class="left">用户评价({{reviewLists.length}})</view>
				<view class="right">查看全部
					<image  :src="`${baseimg}/more.png`" mode=""></image>
				</view>
			</view>
			<view class="eval-contents">
				<view class="eval-item" v-for="(item,index) in reviewLists.slice(0, 3)" :key="index" >
					<view class="rate-time">
						{{item?.updatetime.split(" ")[0]}}
					</view>
					<view class="first">
						<image class="touxiang" :src="item.userAvatar || defaultUserAvatar" mode=""></image>
						<view class="first-right">
							<view class="name">{{item.userName || '用户'}}</view>
							<view class="rate">
								<image v-for="star in item.rate" :key="star"  :src="`${baseimg}/xing.png`" alt="星" class="star"></image>
								<text>{{ getStarDescription(item.rate) }}</text>
							</view>
						</view>
					</view>
					<view class="two">
						<view class="rate-content">{{item.content}}</view>
						<!-- <view class="images">
							<image v-for="(itemImg,indexs) in item.images" :key="indexs"  :src="itemImg" mode=""></image>
						</view> -->
					</view>
				</view>
				<view class="look-all" @click="lookAllReview" v-if="reviewLists.length>0">
					<view class="">查看全部评价</view>
					<image  :src="`${baseimg}/more.png`" mode=""></image>
				</view>
				<view class="goReview" v-if="canReview" @click="toreview">
					<view>去评价</view>
					<image  :src="`${baseimg}/more.png`" mode=""></image>
				</view>
			</view>
		</view>
		<!-- <button class="yuyue-button" @click="goOrder">立即预约</button> -->
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"
import {onLoad} from "@dcloudio/uni-app"
import {baseimg,normalizeImageUrl,normalizeImageList} from "../../config/config"
import {shopInfo} from "../../service/sys/shop"
import {ownList} from "../../service/sys/let"
import {ownOrder} from "../../service/sys/product"
import {reviewIndex} from "../../service/sys/review"
import {getuserInfo} from "../../service/sys/user"
import {ensureLoginAndCertified, ensureLogin} from "../../utils/authGuard"
 
const shopid = ref()
const longitude = ref()
const latitude = ref()
const longitudeS = ref()
const latitudeS = ref()
const shangjiadetails = ref()
const zulists = ref([])
const userInfo = ref(null)
const canReview = ref(false)
const orderid = ref()
const reviewLists = ref([])
const reviewUserMap = ref({})

const defaultShopLogo = `${baseimg}/logo.png`
const defaultUserAvatar = '../../static/ni.png'

const firstValue = (...values) => values.find(value => value !== undefined && value !== null && String(value).trim() !== '')

const toList = (value) => {
	if (Array.isArray(value)) return value
	if (Array.isArray(value?.list)) return value.list
	if (Array.isArray(value?.data)) return value.data
	return []
}

const normalizeTag = (value) => {
	if (Array.isArray(value)) return value.filter(Boolean)
	if (typeof value !== 'string') return []
	try {
		const parsed = JSON.parse(value)
		if (Array.isArray(parsed)) return parsed.filter(Boolean)
	} catch (error) {}
	return value.split(/[,，]/).map(item => item.trim()).filter(Boolean)
}

const normalizeImageValue = (value) => {
	if (!value) return ''
	if (Array.isArray(value)) {
		for (const item of value) {
			const image = normalizeImageValue(item)
			if (image) return image
		}
		return ''
	}
	if (typeof value === 'object') {
		return normalizeImageValue(firstValue(
			value.url,
			value.image,
			value.image_url,
			value.img,
			value.pic,
			value.cover,
			value.small_img,
			value.avatar,
			value.head_img,
			value.logo_img
		))
	}
	const text = String(value).trim()
	if (!text) return ''
	try {
		const parsed = JSON.parse(text)
		const parsedImage = normalizeImageValue(parsed)
		if (parsedImage) return parsedImage
	} catch (error) {}
	const imageList = normalizeImageList(text)
	return imageList[0] || normalizeImageUrl(text)
}

const normalizeShopDetail = (detail = {}) => {
	const distance = Number(detail.distance)
	return {
		...detail,
		tag: normalizeTag(detail.tag),
		logo_img: normalizeImageValue(firstValue(
			detail.logo_img,
			detail.logo,
			detail.avatar,
			detail.head_img,
			detail.image,
			detail.pic
		)) || defaultShopLogo,
		distanceText: Number.isFinite(distance) ? (distance < 1 ? `${(distance * 1000).toFixed(0)}m` : `${distance.toFixed(1)}km`) : '未知'
	}
}

const formatPrice = (item = {}) => {
	const price = firstValue(item.price, item.rent_price, item.month_price, item.money, item.amount)
	if (price === undefined) return '价格面议'
	const priceText = String(price)
	if (priceText.includes('￥')) return priceText
	const unit = firstValue(item.price_unit, item.unit)
	return `￥${priceText}${unit ? `/${unit}` : ''}`
}

const normalizeOwnItem = (item = {}, type = 'let') => {
	const state = firstValue(item.state, item.status, item.rent_state)
	const isProduct = type === 'product'
	return {
		...item,
		type,
		id: firstValue(item.id, item.letid, item.let_id, item.productid, item.product_id),
		name: firstValue(item.name, item.title, item.product_name, item.goods_name, '未命名'),
		cover: normalizeImageValue(firstValue(
			item.img,
			item.face_imgs,
			item.images,
			item.image,
			item.image_url,
			item.pic,
			item.cover,
			item.small_img
		)) || defaultShopLogo,
		priceText: formatPrice(item),
		badge: isProduct ? '' : '可出租',
		canRent: !isProduct && (state === undefined || state === 0 || state === '0' || item.can_rent === 1 || item.can_rent === '1' || item.is_rent === 1 || item.is_rent === '1')
	}
}

const normalizeOwnListData = (data = {}) => {
	if (Array.isArray(data)) return data.map(item => normalizeOwnItem(item, 'let'))
	const lets = toList(data.lets).map(item => normalizeOwnItem(item, 'let'))
	const products = toList(data.products).map(item => normalizeOwnItem(item, 'product'))
	return [...lets, ...products]
}

const getuser = async(uid)=>{
	if (!uid) return null
	if (reviewUserMap.value[uid]) return reviewUserMap.value[uid]
	try {
		const res = await getuserInfo({
			uid:uid
		})
		if(String(res.data.code) === "200"){
			const user = {
				...res.data.data,
				head_img: normalizeImageValue(res.data.data?.head_img) || defaultUserAvatar
			}
			reviewUserMap.value = {
				...reviewUserMap.value,
				[uid]: user
			}
			return user
		}
	} catch (error) {
		console.error("获取评价用户信息失败", error)
	}
	return null
}

const setReviewList = async(list) => {
	const result = await Promise.all(list.map(async(item) => {
		const isAnonymous = item.is_anonymous === true || item.is_anonymous === 1 || item.is_anonymous === '1'
		if (isAnonymous) {
			return {
				...item,
				is_anonymous: true,
				userName: '匿名用户',
				userAvatar: defaultUserAvatar
			}
		}
		const user = await getuser(item.userid)
		return {
			...item,
			is_anonymous: false,
			userName: firstValue(user?.nickname, user?.name, '用户'),
			userAvatar: user?.head_img || defaultUserAvatar
		}
	}))
	reviewLists.value = result
}

const getreviews = async()=>{
	const res = await reviewIndex({
		type:1,
		masterid:shopid.value
	})
	if(String(res.data.code) === "200"){
		console.log("评论列表",res.data.data)
		await setReviewList(toList(res.data.data))
	}
}
const lookAllReview = ()=>{
	uni.navigateTo({
		url:`/pages/index/allReview?masterid=${shopid.value}&who=shop`
	})
}
const getCurrentLocation = ()=>{
	uni.getLocation({
	  type: 'gcj02',
	  success: (res) => {
		console.log(res)
		latitude.value = res.latitude
		longitude.value = res.longitude
	    console.log('当前位置的经度：', res.longitude)
	    console.log('当前位置的纬度：', res.latitude)
		getshopinfo()
	  },
	  fail: (err) => {
	    console.error('获取位置失败：', err)
		getshopinfo()
	  }
	})
}
const getshopinfo = async()=>{
	if (!shopid.value) return
	const res = await shopInfo({
		shopid:shopid.value,
		longitude:longitude.value || "",
		latitude:latitude.value || ""
	})
	if(String(res.data.code) === "200"){
		shangjiadetails.value = normalizeShopDetail(res.data.data || {})
		console.log("商家详情",shangjiadetails.value)
		getOwnOrder()
		longitudeS.value = parseFloat(shangjiadetails.value.longitude)
		latitudeS.value = parseFloat(shangjiadetails.value.latitude)
	}
}
const openNavigation = ()=>{
	if (!shangjiadetails.value) return
	console.log("open")
      uni.openLocation({
        latitude:latitudeS.value,
        longitude:longitudeS.value,
        name: shangjiadetails.value.shop_name,
        address:shangjiadetails.value.place,
        scale: 18,
      })
    }
const shopZuList = async()=>{
	const res = await ownList({
		shopid:shopid.value
	})
	if(String(res.data.code) === "200"){
		zulists.value = normalizeOwnListData(res.data.data)
		console.log("该商家的店内推荐",zulists.value)
	}
}
const tochedetail = (item)=>{
	if (!item?.id) return
	uni.navigateTo({
		url: item.type === 'product' ? `/pages/index/productdetails?productid=${item.id}` : `/pages/index/goodsdetails?letid=${item.id}`
	})
}
const getOwnOrder = async () => {
	if (!userInfo.value?.id || !shangjiadetails.value?.id) return
	const res = await ownOrder({
		uid: userInfo.value.id,
		identity: 1,
	})
	if (String(res.data.code) === "200") {
		console.log(res.data.data)
		canReview.value = toList(res.data.data).some(item => {
			if(item.shopid === shangjiadetails.value.id){
				orderid.value = item.id
				return true
			}
		})
		console.log(canReview.value)
	}
}
const toreview = ()=>{
	uni.navigateTo({
		url:`/pages/my/productOrder/review?oid=1&shopid=${shangjiadetails.value.id}&type=1`
	})
}

const getStarDescription = (xing) => {
      switch (xing) {
        case 1:
          return '一星'
        case 2:
          return '二星'
        case 3:
          return '三星'
        case 4:
          return '四星'
        case 5:
          return '五星'
        default:
          return ''
      }
    }
const goOrder = async()=>{
	if (!await ensureLoginAndCertified()) return
	uni.navigateTo({
		url:`/pages/index/yuyueorder?shopid=${shopid.value}&longitudeUser=${longitude.value || ''}&latitudeUser=${latitude.value || ''}`
	})
}
const makePhone = async()=>{
	if (!await ensureLogin()) return
	if (!shangjiadetails.value?.contact_phone) return
	uni.makePhoneCall({
		phoneNumber:shangjiadetails.value.contact_phone
	})
}
onLoad((options)=>{
	shopid.value = options.shopid
	shopZuList()
	getreviews()
})
onMounted(async() => {
	getCurrentLocation()
	try {
		const userInfoStr = uni.getStorageSync('userInfo')
		if (userInfoStr) {
			userInfo.value = JSON.parse(userInfoStr)
		} else {
			userInfo.value = null
		}
		if (userInfo.value) {
			getOwnOrder()
		} else {
			console.warn("用户信息未初始化，跳过后续操作")
		}
	} catch (error) {
		console.error("初始化失败:", error)
	}
})
</script>

<style scoped>
.container{
	width: 750rpx;
	min-height: 100vh;
	background-color: #f6f6f6;
	padding: 24rpx 32rpx;
	box-sizing: border-box;
} 
.head{
	width: 686rpx;
	/* height: 378rpx; */
	background-color: #fff;
	padding: 24rpx;
	border-radius: 24rpx;
	margin-bottom: 24rpx;
	box-sizing: border-box;
	margin-bottom: 16rpx;
}
.shangjia-top{
	display: flex;
	position: relative;
	/* border-bottom: 1px solid rgba(0,0,0,0.1); */
}
.shangjia-top .left image{
	width: 136rpx;
	height:136rpx;
	margin-right:16rpx;
	border-radius: 20rpx;
}
.shangjia-top .right{
	display: flex;
	flex-direction: column;
	align-items: start;
}
.shangjia-top .right .title{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	line-height: 38rpx;
}
.shangjia-top .right .pingjia{
	font-size: 24rpx;
	line-height: 24rpx;
	display: flex;
	align-items: center;
	color: #999999;
	margin: 10rpx 0 10rpx 0;
}
.shangjia-top .right .pingjia image{
	width: 28rpx;
	height: 28rpx;
	margin-right: 8rpx;
}
.shangjia-top .right .pingjia text{
	font-weight: bold;
	font-size: 24rpx;
	color: #FF8634;
	line-height: 28rpx;
	margin-right: 24rpx;
}
.shangjia-top .right .service{
	display: flex;
	width: 480rpx;
	align-items: center;
	justify-content: space-between;
}
.shangjia-top .right .service .left{
	display: flex;
	flex-wrap: wrap;
	height: 30rpx;
}
.shangjia-top .right .service .left view{
	padding: 0 10rpx;
	font-weight: 500;
	font-size: 24rpx;
	line-height: 34rpx;
	text-align: center;
	border-radius: 8rpx;
	margin-right: 8rpx;
	margin-bottom: 8rpx;
} 
.time{
	padding: 22rpx 0;
	font-size: 24rpx;
	color: #333333;
	display: flex;
	align-items: center;
	justify-content: space-between;
	border-bottom: 1px solid rgba(0, 0, 0, 0.1);
} 
.time .ying-t{
	margin-right: 72rpx;
}
.lijiyuyue-button{
	background-color: #F3AC40;
	border-radius: 48rpx;
	font-size: 24rpx;
	color: #fff;
	margin: 0;
}
.lijiyuyue-button .left image{
	border-radius: 20rpx;
}
.location{
	width: 100%;
	height: 122rpx;
	font-size: 24rpx;
	color: #333333;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-top: 10rpx;
	box-sizing: border-box;
}
.location .left .loca{
	display: flex;
	align-items: center;
}
.location .left .loca image{
	width: 28rpx;
	height: 28rpx;
	margin-right: 4rpx;
}
.location .left .loca text{
	width: 425rpx;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}
.location .juli{
	font-size: 24rpx;
	color: #999999;
	margin-top: 16rpx;
}
.location .right{
	display: flex;
	align-items: center;
	justify-content: space-around;
	width: 150rpx;
}
.location .right .dao{
	/* margin-right: 32rpx; */
	font-size: 20rpx;
	color: #333333;
	display: flex;
	flex-direction: column;
	align-items: center;
}
.location .right image{
	width: 48rpx;
	height: 48rpx;
}

.recommend{
	padding-bottom: 8rpx;
}
.total .top{
	width: 686rpx;
	height: 44rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin: 24rpx 0 20rpx;
	/* padding: 0 32rpx; */
}
.total  .top .left{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	line-height: 32rpx;
	display: flex;
	align-items: center;
}
.total .top .left::before{
	content: "";
	display: inline-block; /* 确保伪元素以块级元素形式渲染 */
	width: 10rpx;
	height: 32rpx;
	border-radius: 10rpx;
	background-color: #F3AC40;
	margin-right: 16rpx;
}
.total .top .right{
	display: flex;
	align-items: center;
	font-size: 24rpx;
	color: #999999;
	line-height: 24rpx;
	text-align: center;
}
.total .top .right image{
	width: 32rpx;
	height: 32rpx;
}
.all-rec{
	display: flex;
	flex-wrap: wrap;
	align-content: flex-start;
	justify-content: space-between;
	row-gap: 16rpx;
}
.rec-item{
	width: 332rpx;
	height: 464rpx;
	background: #FFFFFF;
	position: relative;
	margin-bottom: 16rpx;
	border-radius: 16rpx;
	overflow: hidden;
}
.rec-item .item-info{
	width: 100%;
	height: 152rpx;
	padding: 14rpx 16rpx 0; 
	box-sizing: border-box;
}
.rec-item .che{
	width: 332rpx;
	height: 300rpx;
	border-radius: 16rpx 16rpx 0 0;
	display: block;
}
.rec-item .iszu{
	min-width: 88rpx;
	height: 34rpx;
	background: #F3AC40;
	border-radius: 6rpx;
	position: absolute;
	top:14rpx;
	left: 14rpx;
	font-size: 22rpx;
	color: #FFFFFF;
	line-height: 34rpx;
	text-align: center;
	padding: 0 8rpx;
	box-sizing: border-box;
	z-index: 2;
}
.rec-item .text{
	font-size: 28rpx;
	color: #333333;
	line-height: 34rpx;
	display: block;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}
.rec-item .price{
	font-weight: bold;
	font-size: 34rpx;
	color: #F3AC40;
	line-height: 44rpx;
	margin-top: 2rpx;
}
.rec-item .pinpai{
	height: 54rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	border-top:  1rpx solid rgba(0, 0, 0, 0.08);
	margin-top: 10rpx;
}
.rec-item .pinpai .left{
	display: flex;
	align-items: center;
	min-width: 0;
}
.rec-item .pinpai image{
	width: 30rpx;
	height: 30rpx;
	border-radius: 50%;
	margin-right: 8rpx;
	flex-shrink: 0;
}
.rec-item .pinpai text{
	font-size: 20rpx;
	color: #333333;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}
.rec-item .pinpai .right{
	font-size: 20rpx;
	color: #999999;
}
.eval-contents{
	padding: 0 24rpx;
	background-color: #fff;
	box-sizing: border-box;
	border-radius: 24rpx;
	margin-bottom: 40rpx;
}
.eval-item{
	width: 100%;
	padding-bottom: 24rpx;
	border-bottom: 1px solid rgba(0,0,0,0.1);
	position: relative;
}
.eval-item .rate-time{
	position: absolute;
	top: 24rpx;
	right: 24rpx;
	font-size: 20rpx;
	color: #999999;
	letter-spacing: 2rpx;
}
.eval-item .first{
	display: flex;
	align-items: center;
}
.eval-item .first .touxiang{
	width: 72rpx;
	height: 72rpx;
	border-radius: 50%;
	margin-right: 24rpx;
	padding: 24rpx 0;
}
.eval-item .first-right{
	height: 72rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-evenly;
}
.eval-item .first .name{
	font-weight: bold;
	font-size: 28rpx;
	color: #333333;
}
.eval-item .first .rate{
	display: flex;
	align-items: center;
	font-weight: bold;
	font-size: 20rpx;
	color: #FF8634;
}
.eval-item .first .rate image{
	width: 20rpx;
	height: 20rpx;
	margin-right: 4rpx;
}

.eval-item .two{
	padding-left: 96rpx;
}
.eval-item .two .rate-content{
	font-size: 28rpx;
	color: #333333;
	margin: 24rpx 0;
	white-space: pre-wrap;
	word-break: break-all;
}
.eval-item .two .images{
	display: flex;
	align-items: center;
}
.eval-item .two .images image{
	width: 175rpx;
	height: 166rpx;
}
/* 选择第1, 4, 7...等（即每三个元素中的第一个） */
.eval-item .two .images image:nth-child(3n+1){
	border-radius: 24rpx 0rpx 0rpx 24rpx;
}
/* 选择第3, 6, 9...等（即每三个元素中的第三个） */
.eval-item .two .images image:nth-child(3n) {
   border-radius: 0rpx 24rpx 24rpx 0rpx;
}
.eval-contents .look-all{
	height: 88rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 24rpx;
	color: #999999;
}
.eval-contents .look-all image{
	width: 40rpx;
	height: 40rpx;
}
.yuyue-button{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	margin-bottom: 84rpx;
}
.goReview{
	height: 88rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 24rpx;
	color: #999999;
}
.goReview image{
	width: 40rpx;
	height: 40rpx;
}
</style>
