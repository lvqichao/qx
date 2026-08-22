<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>{{productDetails?.recetime? "交易成功" : productDetails?.state == 2 ?"下单成功" : "待支付"}}</text>
		</view>
		<view class="content">
			<view class="top">
				<view class="addr" v-if="productDetails?.sendtype==2">
					<image  :src="`${baseimg}/local.png`" mode=""></image>
					<view class="">{{productDetails?.address}}</view>
				</view>
				<view class="addr ziqu" v-if="productDetails?.sendtype==1">
					自取订单
				</view>
			</view>
			<view class="goods_info">
				<view class="shopname">{{productDetails?.shop_name}}</view>
				<view class="center">
					<view class="left">
						<image :src="`${baseimage}${productDetails?.small_img}`" mode="aspectFill"></image>
					</view>
					<view class="right">
						<view class="title">
							<text class="goods_name">{{productDetails?.name}}</text>
							<text>￥{{productDetails?.price1}}</text>
						</view>
						<view class="guige">
							<text class="goods_guige">{{productDetails?.skuname}}</text>
							<text>×{{productDetails?.number}}</text>
						</view>
						<view class="redpacket-row" v-if="productDetails?.state == 1" @click="choosePacket">
							<text class="rp-label">红包</text>
							<view class="rp-right">
								<view class="rp-text">{{ selectedPacket ? `已优惠￥${selectedPacket.amount}` : (usablePackets.length ? `${usablePackets.length}个红包可用` : "暂无可用红包") }}</view>
								<up-icon name="arrow-right" color="#999" size="14"></up-icon>
							</view>
						</view>
						<view class="bottom">
							<text>{{ productDetails?.state == 2 ? `实付款￥${productDetails?.price2}` : productDetails?.refundstate == 0 ? `待支付￥${productDetails?.price1}`:"" }}</text>
							<view class="quorzhi">
								<!-- //未支付-取消订单；支付成功-退款 -->
								<view class="shou-zhi quxiaoorder" @click="refunt" :style="(productDetails?.state!==1 &&  productDetails?.refundstate!==0 && productDetails?.state!==3 || productDetails?.recetime || productDetails?.sendtime)  ? { padding: '0px' } : {}">  
									{{ (productDetails?.refundstate==0 && productDetails?.state==3)? "已取消订单" : productDetails?.state == 1 ? "取消订单" : productDetails?.refundstate==0 && !productDetails?.sendtime ? "退款" : ""}}
								</view>
								<view class="shou-zhi quxiaoorder" v-if="[1, 2, 3].includes(productDetails?.refundstate)">
									{{ productDetails?.refundstate==1 ? "已退款" : productDetails?.refundstate==2 ? "退款中" : "商家拒绝退款"}}
								</view>
								<view class="shou-zhi" @click="sureShouHuoOrzhi" :style="productDetails?.state==3 ? { padding: '0px' } : {}" v-if="productDetails?.refundstate==0">
									{{productDetails?.recetime? "交易成功" :productDetails?.state==1 ? "待支付" : productDetails?.state==2 && !productDetails?.sendtime&& productDetails?.sendtype==2 ? "待发货" : productDetails?.sendtime ? "确认收货":productDetails?.state == 2 && productDetails?.sendtype==1 && !productDetails?.recetime ? "去取件" : ""}}
								</view>
								<view class="shou-zhi" style="margin-left: 15rpx;" v-if="productDetails?.recetime" @click="toreview">去评价</view>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="fahuoxinxi" v-if="productDetails?.paytime">
				<view class="fa-item">
					<text class="text">下单时间</text>
					<view class="">{{productDetails?.paytime}}</view>	
				</view>
				<view class="" v-if="productDetails?.sendtime || productDetails.sendtype==1">
					<view class="fa-item" v-if="productDetails?.sendtime &&  productDetails.sendtype==2">
						<text class="text">发货时间</text>
						<view class="">{{productDetails?.sendtime}}</view>	
					</view>
					<view class="fa-item" v-if="productDetails?.recetime">
						<text class="text">收货时间</text>
						<view class="">{{productDetails?.recetime}}</view>	
					</view>
					<view class="fa-item" v-if="productDetails?.track_num">
						<text class="text">快递单号</text>
						<view class="">{{productDetails?.track_num}}</view>	
					</view>
					<view class="fa-item" @click="makePhone">
						<text class="text">商家电话</text>
						<view class="">{{shopinformation?.contact_phone}}</view>	
					</view>
					<view class="fa-item baoxiuxiangmu-have" v-if="productDetails?.recetime">
						<text class="text">保修项目</text>
						<view class="baoxiu-content" v-for="(item,index) in warranties" :key="index">
							<text class="">{{ baoxiuLists.find((list) => list.id === item.warrantyid)?.ruler}}</text>
							<view class="">{{item.warrantytime}}</view>
						</view>
					</view>
					<!-- <view class="fa-item" v-for="(item,index) in productDetails.warranties" :key="index">
						<text class="text">保修项目</text>
						<view class="">{{ baoxiuLists.value.find((list) => list.id === item.warrantyid).ruler}}</view>	
						<view class="">{{item.warrantytime}}</view>
					</view> -->
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"
import {onLoad} from "@dcloudio/uni-app"
import {baseimg} from "../../../config/config"
import {ownOrder,productRefund} from "../../../service/sys/product"
import {shopInfo} from "../../../service/sys/shop"
import {productInfo,reciveProduct,warrantyList} from "../../../service/sys/product"
import {wxpayproduct} from "../../../service/sys/pay"
import {redpacketUsable} from "../../../service/sys/redpacket"
import {baseimage} from "../../../config/config"
import customNavBar from '../../../navbar/customNavBar'; // 引入工具函数
import {ensureLogin} from "../../../utils/authGuard"

const orderid = ref()
const userInfo = ref()
const shopid = ref()
const productid = ref()
const productDetails = ref()
const shopinformation = ref()
const baoxiuLists = ref([])
const baoxiucontent = ref("无")
const warranties = ref([])
// 待支付页可用平台红包
const usablePackets = ref([])
const selectedPacket = ref(null)
const {titleHeight,whiteHeight} = customNavBar()

const getOwnOrder = async () => {
	const res = await ownOrder({
		uid: userInfo.value.id,
		identity: 1,
	})
	if (res.data.code == "200") {
		console.log("订单列表", res);
		const allOrderLists = res.data.data
		productDetails.value = allOrderLists.find(order=>order.id==orderid.value) //下单详情
		console.log("订单详情",productDetails.value);
		if( productDetails.value.warrantyid){
			getwarrantyList()
		}
		const warrantyIds = String(productDetails.value.warrantyid).split(",");
		const warrantyTimes = productDetails.value.warrantytime?productDetails.value.warrantytime.split(","):"";
		
		// 然后，我们创建一个新的数组，其中包含所需格式的对象
		warranties.value = warrantyIds.map((id, index) => ({
		  warrantyid: parseInt(id, 10), // 将字符串形式的ID转换为整数
		  warrantytime: warrantyTimes[index]
		}));
		console.log("warranties",warranties.value);
		shopid.value = productDetails.value.shopid
		productid.value = productDetails.value.productid
		getshopInfo(shopid.value)
		if((productDetails.value.state ?? 0) == 1){
			loadUsablePackets()
		}
	}
}
const loadUsablePackets = async ()=>{
	if(!userInfo.value?.id || !shopid.value || !productid.value) return
	const price1 = Number(productDetails.value?.price1 || 0)
	if(price1 <= 0) return
	const res = await redpacketUsable({
		uid:userInfo.value.id,
		shopid:shopid.value,
		price:price1,
		order_type:2,
		use_id:productid.value,
	})
	usablePackets.value = (res?.data?.code == "200" ? res.data.data.platform : []) || []
	if(selectedPacket.value){
		const still = usablePackets.value.find(item => Number(item.id) === Number(selectedPacket.value.id))
		selectedPacket.value = still ? { ...still } : null
	}
}
const choosePacket = async ()=>{
	if(!usablePackets.value.length){
		uni.showToast({ title:"暂无可用红包", icon:"none" })
		return
	}
	const options = usablePackets.value.map(item => `¥${item.amount} ${item.name}`)
	options.unshift('不使用红包')
	const index = await new Promise((resolve) => {
		uni.showActionSheet({
			itemList: options,
			success: (r) => resolve(r.tapIndex),
			fail: () => resolve(-1),
		})
	})
	if(index === -1) return
	if(index === 0){
		selectedPacket.value = null
		return
	}
	selectedPacket.value = { ...usablePackets.value[index - 1] }
}
const getwarrantyList = async()=>{
	const res = await warrantyList({})
	if(res.data.code=="200"){
		baoxiuLists.value = res.data.data
		console.log("保修列表",baoxiuLists.value,productDetails.value.warrantyid);
		// const matchedItem = baoxiuLists.value.find(
		//   (item) => item.id === productDetails.value.warrantyid
		// );
		// baoxiucontent.value = `${matchedItem.ruler}${productDetails.value.warrantytime}`
		// console.log("报修内容",baoxiucontent.value);
	}
}
const makePhone = async(phone)=>{
	if (!await ensureLogin()) return
	uni.makePhoneCall({
		phoneNumber:shopinformation.value.contact_phone
	})
}
const getshopInfo = async (shopid) => {
	const res = await shopInfo({
		shopid: shopid,
		longitude: "",
		latitude: "",
	})
	if (res.data.code == "200") {
		console.log("商家详情",res.data.data);
		shopinformation.value = res.data.data; // 缓存商家信息
	}
}
const goback = ()=>{
	// uni.navigateBack()
	uni.redirectTo({
		url:"/pages/my/productOrder/index"
	})
}
const refunt = async()=>{
	console.log(productDetails.value.state);
	let res
	if(productDetails.value.state==1){
		res = await productRefund({
			userid:userInfo.value.id,
			orderid:orderid.value,
			money:0
		})
	}else if(productDetails.value.state==2){
		console.log("退款金额",parseFloat(productDetails.value.price2)*100);
		res = await productRefund({
			userid:userInfo.value.id,
			orderid:orderid.value,
			money:parseFloat(productDetails.value.price2)*100
		})
	}
	if(res.data.code=="200"){
		uni.showToast({
			title:res.data.msg,
			icon:"none"
		})
		getOwnOrder()
		
	}
}
const sureShouHuoOrzhi = async()=>{
	// 确认收货
	if(productDetails.value.sendtime || (productDetails.value.sendtype==1 && productDetails.value.state == 2)){
		const res = await reciveProduct({
			userid:userInfo.value.id,
			order_id:orderid.value
		})
		if(res.data.code=="200"){
			// console.log("确认收货",res);
			uni.navigateTo({
				url:"/pages/my/productOrder/index"
			})
		}
	//去支付
	}else if(productDetails.value.state==1){  
		const des = `用户ID${userInfo.value.id}购买了商品ID${productDetails.value.productid}的ID${productDetails.value.skuid}规格${productDetails.value.number}件`
		// 发起支付
		const result = await wxpayproduct({
			uid:userInfo.value.id,
			order_id:productDetails.value.id,
			des:des,
			address:productDetails.value.sendtype == 2 ? productDetails.value.address: "",
			red_packet_id: selectedPacket.value ? selectedPacket.value.id : 0,
		})
		if(result.data.code=="200"){
			const payParams = result.data.data; // 后端返回的支付参数
			// console.log("payParams",payParams);
			// 调用微信支付 API
			await new Promise((resolve, reject) => {
				wx.requestPayment({
					timeStamp: payParams.timeStamp, // 时间戳
					nonceStr: payParams.nonceStr, // 随机字符串
					package: payParams.package, // 统一下单接口返回的 prepay_id 格式如：prepay_id=***
					signType: payParams.signType, // 签名类型
					paySign: payParams.paySign, // 签名
					success(res) {
						// console.log('支付成功', res);
						wx.showToast({
						  title: '支付成功',
						  icon: 'success'
						});
						// uni.navigateTo({
						// 	url:""
						// })
					},
					fail(err) {
						console.error('支付失败', err);
						wx.showToast({
						  title: '支付失败',
						  icon: 'none'
						});
					},
					complete(res) {
						console.log('支付完成', res);
					}
				});
			});
		}
	}
}
const toreview = ()=>{
	uni.navigateTo({
		url:`/pages/my/productOrder/review?oid=${orderid.value}&shopid=${shopinformation.value.id}&type=2`
	})
}
onLoad((options)=>{
	orderid.value = parseInt(options.orderid)
})
onMounted(() => {
	try {
		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
		if (userInfoStr) {
			// 将字符串解析为对象
			userInfo.value = JSON.parse(userInfoStr);
		} else {
			userInfo.value = null
		}
		// console.log("用户信息",userInfo.value);
		if (userInfo.value) {
			getOwnOrder()
		} else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	} catch (error) {
		console.error("初始化失败:", error);
	}
})
</script>

<style scoped>
.title {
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

.title .goback {
	position: absolute;
	top: 50%;
	left: 2vw;
	transform: translate(0, -50%);
}
.content{
	/* padding: 24rpx; */
} 
.top{
	padding: 20rpx 0;
	border-bottom: 20rpx solid #f0f0f0;
}
.top .addr{
	margin-left: 15rpx;
	display: flex;
	align-items: center;
	font-size: 24rpx;
	font-weight: 500;
}  
.top .addr image{
	width: 60rpx;
	height: 64rpx;
	margin-right: 15rpx;
}
.top .addr view{
	color: #333333;
	font-size: 24rpx;
	font-weight: 500;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}
.goods_info,.fahuoxinxi{
	width: 100%;
	background-color: #fff;
	border-bottom: 20rpx solid #f0f0f0;
	padding: 30rpx;
	box-sizing: border-box;
}
.goods_info .shopname{
	color: #333333;
	font-weight: 500;
	font-size: 36rpx;
	margin-bottom: 15rpx;
}
.goods_info .center {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 15rpx;
}
.goods_info .center .left {
	width: 150rpx;
	height: 150rpx;
	border-radius: 20rpx;
	margin-right: 20rpx;
}

.goods_info .center .left image {
	width: 150rpx;
	height: 150rpx;
	border-radius: 20rpx;
}

.goods_info .center .right {
	height: 150rpx;
	width: 530rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}

.goods_info .center .right .title,
.goods_info .center .right .guige,
.goods_info .center .right .bottom {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.goods_info .center .right .title {
	color: #333333;
	font-weight: 500;
	font-size: 30rpx;
	width: 100%;
}

.goods_info .center .right .title .goods_name {
	width: 375rpx;
	text-align: left;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 1;
}

.goods_info .center .right .guige {
	font-size: 24rpx;
	color: #b5b9bc;
}

.goods_info .bottom {
	font-size: 30rpx;
	color: #333333;
	font-weight: 500;
}
.redpacket-row{
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 20rpx 0;
	border-top: 1rpx dashed #eee;
}
.redpacket-row .rp-label{
	font-size: 28rpx;
	color: #333;
}
.redpacket-row .rp-right{
	display: flex;
	align-items: center;
	color: #999;
	font-size: 24rpx;
}
.redpacket-row .rp-text{
	margin-right: 8rpx;
}
.quorzhi{
	display: flex;
	align-items: center;
}
.shou-zhi {
	padding: 10rpx 15rpx;
	color: #F3AC40;
	background-color: rgba(243, 172, 64, 0.2);
	text-align: center;
	border-radius: 10rpx;
}
.quxiaoorder{
	margin-right: 15rpx;
}
.fa-item{
	display: flex;
	align-items: center;
	color: #333333;
	font-size: 28rpx;
	padding: 12rpx;
}
.fa-item text{
	width: 300rpx;
}
.baoxiuxiangmu-have text{
	display: block;
	margin-bottom: 20rpx;
}
.baoxiuxiangmu-have{
	display: block;
}
.baoxiu-content{
	display: flex;
	/* justify-content: space-between; */
	align-items: center;
}
.baoxiu-content view{
	margin-bottom: 15rpx;
}
.ziqu{
	font-size: 30rpx;
}
</style>
