<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>提交订单</text>
		</view>
		<view class="content">
			<view class="shoufang">
				<text class="shou-title">收货方式</text>
				<view class="shou" v-if="shouhuotype==2">送货上门</view>
				<view class="shou" v-if="shouhuotype==1">自提</view>
				<!-- <up-radio-group size=12 v-model="shouhuotype" @change="groupChange" placement="row">
					<up-radio v-for="(item, index) in shouhuoTypes"
					  :key="index"
					  :label="item.name"
					  :name="item.type"
					  @change="radioChange"
					  labelSize="12px"
					  labelColor="#333"
					  activeColor="#F3AC40"
					>
					</up-radio>
				</up-radio-group> -->
			</view>
			<view class="addr">
				<view class="label" v-if="shouhuotype==2">
					<view class="noaddr" v-if="!addressLists.length" @click="addAddress">
						<view class="left">
							<image class="local" :src="`${baseimg}/local.png`" mode=""></image>
							<text>添加收货地址</text>
						</view>
						 <view class="button">
							<image class="more" :src="`${baseimg}/more.png`" mode="aspectFit"></image>
						 </view>
					</view>
					<view class=" haveAddr" v-if="addressLists.length">
						<view class="left">
							<view class="top">
								<view class="name">{{defaultAddress.name}}</view>
								<view class="phone">{{defaultAddress.phone}}</view>
							</view>
							<view class="bottom">
								<view class="city">{{defaultAddress.city}}{{defaultAddress.district}}{{defaultAddress.place}}</view>
								<view class="defau" v-if="defaultAddress.is_default==1">（默认地址）</view>
							</view>
						</view>
						<view class="otheraddr" @click="chooseotherAddr">
							选择其他收货地址
						</view>
					</view>
				</view>
				<view class="label ziqu" v-if="shouhuotype==1">
					 <view class="left">
						<view class="dianming">{{shopInformation?.shop_name}}</view>
						<view class="time">营业时间：&nbsp;{{shopInformation.service_time}}</view>
					 </view>
					  <view class="right">
						<view class="nav" @click="openNavigation">
							<image class="" :src="`${baseimg}/nav.png`" mode="aspectFit"></image>
							<text>导航</text>
						</view>
						<view class="nav" @click="makePhone">
							<image class="" :src="`${baseimg}/phone.png`" mode="aspectFit"></image>
							<text>电话</text>
						</view>
					  </view>
				</view>
			</view>
			<view class="kuanshi"> 
				<view class="left">
					<image :src="smallimg" mode="aspectFill"></image>
					 <view class="info">
						<text></text>
						<text class="guige">规格：{{guige}}</text>
						<text class="price">￥{{price}}/件</text>
					  </view>
				</view>
				  <view class="num">
				  	数量：{{number}}
				  </view>
			</view>
			<view class="jiage">
				 <view class="total">
					  <view class="jine">商品金额</view>
					  <view class="amount">￥{{price*number}}</view>
				 </view>
				<view class="coupon">
				  <view class="youquan">优惠券</view>
				  <view class="right">
				  	<view class="amount">暂无优惠券可用</view>
				  	<image class="more" :src="`${baseimg}/more.png`" mode="aspectFit"></image>
				  </view>
				</view>
			</view>
		</view>
		<view class="buttons">
			<view class="zongji">
				<text>总计</text>
				<view class="price">
					￥{{price*number}}
				</view>
			</view>
		  <view class="tijiao" type="primary" @click="submitOrder">提交订单</view>
		</view>
	</view>
</template>

<script setup>
import {ref,onMounted} from 'vue'
import {onLoad} from '@dcloudio/uni-app'
import {baseimg} from "../../../config/config"
import { productInfo ,createOrder} from "../../../service/sys/product";
import {addressList} from "../../../service/sys/user"
import {shopInfo} from "../../../service/sys/shop"
import {wxpayproduct} from "../../../service/sys/pay"
import customNavBar  from '../../../navbar/customNavBar';
import { requireLogin } from "../../../utils/auth"

const productDetails = ref()
const productid = ref()
const skuid = ref()
const number = ref()
const shopid = ref()
const userInfo = ref()
const shopInformation = ref()
const shouhuotype = ref();
const addressLists = ref([])
const defaultAddress = ref()
const chooseid = ref()
const smallimg = ref()
const guige = ref()
const price = ref()
const {titleHeight,whiteHeight} = customNavBar()
// 1上门自提    2送货到家
const shouhuoTypes = ref([
	{
	    name: '送货上门',
	    disabled: false,
		type:2
	},
	{
	    name: '自取',
	    disabled: false,
		type:1
	},
])
const groupChange = (n) => {
  shouhuotype.value = n
  uni.setStorageSync('shouhuotype', n);
};

const radioChange = (n) => {
  shouhuotype.value = n
  uni.setStorageSync('shouhuotype', n);
};
const  goback = ()=>{
	uni.redirectTo({
		url:`/pages/index/productdetails?productid=${productid.value}`
	})
}
const getaddrlist = async()=>{
	const res = await addressList({
		uid:userInfo.value.id,
	})
	if(res.data.code == "200"){
		addressLists.value = res.data.data
		if(chooseid.value){
			defaultAddress.value = addressLists.value.find(item => item.id === chooseid.value);
			// console.log("新的地址信息",chooseid.value,defaultAddress.value);
		}else{
			defaultAddress.value = addressLists.value.find(item => item.is_default === 1);
		}
	}
}
// 获取商品详情
const getproductInfo = async () => {
	const res = await productInfo({
		productid:productid.value
	});
	if (res.data.code === "200") {
		productDetails.value = res.data.data;
		// console.log("productDetails",productDetails.value);
		shopid.value = productDetails.value.shopid
		getShopInfo()
	}
};
const getShopInfo = async()=>{
	const res = await shopInfo({
		shopid:shopid.value,
		longitude:"",
		latitude:""
	})
	if(res.data.code=="200"){
		// console.log("商户详情",res);
		shopInformation.value = res.data.data
	}
}
// 添加收货地址
const addAddress = () => {
  // 跳转到地址管理页面
  uni.navigateTo({
    url: `/pages/my/address/index?from=order`
  });
};
const chooseotherAddr = ()=>{
	uni.navigateTo({
	  url: `/pages/my/address/index?from=order`
	});
}
const createOrderRequest = async (sendtype, address = "") => {
  return await createOrder({
    userid: userInfo.value.id,
    shopid: shopid.value,
    productid: productid.value,
    skuid: skuid.value,
    oneprice: productDetails.value.sku.find(item => item.id === skuid.value)?.price,
    number: number.value,
    sendtype: sendtype,
    address: address
  });
};
const openNavigation = ()=>{
	console.log("open");
      uni.openLocation({
        latitude:parseFloat(shopInformation.value.latitude),
        longitude:parseFloat(shopInformation.value.longitude),
        name: shopInformation.value.shop_name,
        address:shopInformation.value.place,
        scale: 18, // 缩放比例
      });
}
const makePhone = ()=>{
	uni.makePhoneCall({
		phoneNumber:shopInformation.value.contact_phone
	})
}
// 提交订单
const submitOrder = async() => {
	const isLogin = await requireLogin()
	if (!isLogin) return

	if (!userInfo.value?.id) {
		const userInfoStr = uni.getStorageSync('userInfo')
		if (userInfoStr) {
			try {
				userInfo.value = typeof userInfoStr === 'string' ? JSON.parse(userInfoStr) : userInfoStr
			} catch (error) {
				userInfo.value = null
			}
		}
	}
	if (!userInfo.value?.id) {
		uni.showToast({ title: '登录信息未准备好，请重试', icon: 'none' })
		return
	}
	if (shouhuotype.value === 2) {
		await getaddrlist()
		if (!defaultAddress.value) {
			uni.showToast({ title: '请先添加收货地址', icon: 'none' })
			return
		}
	}

	let res;
	// 创建订单  送货上门
	if(shouhuotype.value==2){
	  const address = `${defaultAddress.value.province}${defaultAddress.value.city}${defaultAddress.value.district}${defaultAddress.value.place}`
	  res = await createOrderRequest(2,address)
	}
	// 自取
	else if(shouhuotype.value==1){
	  res = await createOrderRequest(1)
	}
	if(res && res.data.code=="200"){
		// console.log("订单创建成功",res);
		const des = `用户ID${userInfo.value.id}购买了商品ID${productid.value}的${guige.value}规格${number.value}件`
		// 发起支付
		const result = await wxpayproduct({
			uid:userInfo.value.id,
			order_id:res.data.data,
			des:des,
			address:shouhuotype.value == 2 ? `${defaultAddress.value.province}${defaultAddress.value.city}${defaultAddress.value.district}${defaultAddress.value.place}`: "",
			money:price.value*number.value*100,
			// money:0.01*100,
		})
		if(result.data.code=="200"){
			const payParams = result.data.data; // 后端返回的支付参数
			// 调用微信支付 API
			await new Promise((resolve, reject) => {
				wx.requestPayment({
					timeStamp: payParams.timeStamp, // 时间戳
					nonceStr: payParams.nonceStr, // 随机字符串
					package: payParams.package, // 统一下单接口返回的 prepay_id 格式如：prepay_id=***
					signType: payParams.signType, // 签名类型
					paySign: payParams.paySign, // 签名
					success(payRes) {
						// console.log('支付成功', payRes);
						wx.showToast({
						  title: '支付成功',
						  icon: 'success'
						});
						uni.setStorageSync('refreshProductOrderList', '1');
						uni.redirectTo({
							url:`/pages/my/productOrder/productorderdetail?orderid=${res.data.data}`
						})
					},
					fail(err) {
						console.error('支付失败', err);
						// wx.showToast({
						//   title: '支付失败',
						//   icon: 'none'
						// });
					},
					complete(res) {
						console.log('支付完成', res);
					}
				});
			});
		}
	}
};
onLoad(async (options) => {
  if (options.from === "productdetails") {
	  if(options.productid && options.skuid && options.number){
			  uni.setStorageSync('productid', options.productid);
			  uni.setStorageSync('skuid', options.skuid); 
			  uni.setStorageSync('number', options.number); 
	  }
  } else if (options.from === "addrlists") {
    chooseid.value = parseInt(options.chooseid);
	const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
	userInfo.value = JSON.parse(userInfoStr);
	// 重新获取地址列表
	await getaddrlist();
  }
  productid.value = parseInt(uni.getStorageSync("productid"));
   skuid.value = parseInt(uni.getStorageSync("skuid"));
   number.value = parseInt(uni.getStorageSync("number"));
  // 先获取商品详情
  await getproductInfo();
  // 现在 productDetails.value 已经有数据了
  const skuItem = productDetails.value.sku.find(item => item.id === skuid.value);
  smallimg.value = skuItem.small_img;
  guige.value = skuItem.name;
  price.value = parseFloat(skuItem.price);
  shouhuotype.value = skuItem.type
  console.log(shouhuotype.value);
  uni.setStorageSync('shouhuotype', shouhuotype.value);
});
onMounted(()=>{
	try{
		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
		if(userInfoStr){
			// 将字符串解析为对象
			userInfo.value = JSON.parse(userInfoStr);
		}else{
			userInfo.value = null
		}
		// console.log("用户信息",userInfo.value);
		if(userInfo.value){
			getaddrlist();
		}else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
</script>

<style scoped>
.container{
	width: 750rpx;
	background-color: #F5F5F7;
	box-sizing: border-box;
	font-family: PingFang SC, PingFang SC;
	position: relative;
	min-height: 100vh;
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
	/* background-color: #fff; */
}
.title .goback{
	position: absolute;
	top: 50%;
	left: 2vw;
	transform: translate(0,-50%);
}
.content{
	padding:24rpx 32rpx;
	box-sizing: border-box;
}
.shoufang,.addr,.kuanshi,.jiage{
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	background: #FFFFFF;
	width: 686rpx;
	margin-bottom: 24rpx;
}
.shoufang{
	height: 88rpx;
	padding: 24rpx;
	box-sizing: border-box;
	display: flex;
	align-items: center;
}

.label,.shou-title {
	font-size: 28rpx;
	color: #333333;
}
.shoufang .shou-title{
	display: block;
	margin-right: 56rpx;
}
.shou{
	font-size: 28rpx;
	color: #333333;
}
up-radio{
	display: flex;
	align-items: center;
	line-height: 92rpx;
}
.addr{
	width: 686rpx;
	height: 152rpx;
	display: flex;
	align-items: center;
}
.label{
	padding: 24rpx 36rpx;
	box-sizing: border-box;
}
.addr .label ,.noaddr,.haveAddr{
	width: 686rpx;
	height: 152rpx;
	display: flex;
	align-items: center;
}
.noaddr {
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.noaddr .local{
	width: 40rpx;
	height: 45rpx;
	margin-right: 31rpx;
}
.noaddr .left{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	display: flex;
	align-items: center;
}
.noaddr .button{
	width: 40rpx;
	height: 40rpx;
}
.noaddr .button .more{
	width: 40rpx;
	height: 40rpx;
}
.haveAddr{
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.haveAddr .left{
	width: 580rpx;
}
.haveAddr .top,.haveAddr .bottom{
	display: flex;
	align-items:center;
	/* justify-content: space-between; */
}
.haveAddr .top{
	margin-bottom: 10px;
}
.haveAddr .top .name{
	width: 200rpx;
	text-overflow: ellipsis;
	overflow:hidden;
	white-space:nowrap;
	margin-right: 20rpx;
}
.haveAddr .bottom .city{
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}
.ziqu{
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.ziqu .left .dianming{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	margin-bottom: 20rpx;
}
.ziqu .left .time{
	font-weight: 400;
	font-size: 24rpx;
	color: #333333;
}
.ziqu .right{
	display: flex;
	align-items: center;
}
.ziqu .right .nav:first-child{
	margin-right: 40rpx;
}

.ziqu .right .nav{
	display: flex;
	flex-direction: column;
	align-items: center;
	font-size: 24rpx;
	color: #333333;
}
.ziqu .right image{
	width: 48rpx;
	height: 48rpx;
	margin-bottom: 13rpx;
}
.kuanshi{
	padding: 24rpx;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.kuanshi .left{
	display: flex;
	align-items: center;
}
.kuanshi .num{
	font-size: 28rpx;
	color: #333;
	margin-right: 20px;
}
.kuanshi image{
	width: 136rpx;
	height: 136rpx;
	margin-right: 30rpx;
}
.kuanshi .info{
	height: 136rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	font-size: 32rpx;
	color: #333333;
}
.kuanshi .guige{
	font-size: 28rpx;
	color: #999999;
}
.kuanshi .price{
	font-weight: bold;
	font-size: 32rpx;
	color: #F3AC40;
}
.jiage{
	width: 686rpx;
	height: 176rpx;
	padding:36rpx;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}
.jiage .total,.jiage .coupon{
	display: flex;
	justify-content: space-between;
	align-items: center;
}
.jiage .total .label,.jiage .coupon .label{
	font-size: 28rpx;
	color: #333333;
}
.jiage .total .amount{
	font-weight: bold;
	font-size: 28rpx;
	color: #333333;
}
.jiage .coupon .amount{
	font-size: 28rpx;
	color: #999999;
}
.jiage .coupon .more{
	width: 40rpx;
	height: 40rpx;
	margin-left: 8rpx;
}
.jiage .coupon .right{
	display: flex;
	align-items: center;
}
.youquan,.jine{
	font-size: 28rpx;
	color: #333;
}
.buttons{
	position: fixed;
	bottom: 0rpx;
	left: 0;
	width: 750rpx;
	height: 108rpx;
	background: #FFFFFF;
	border-radius: 0rpx 0rpx 0rpx 0rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 0 24rpx;
	box-sizing: border-box;
	
}
.buttons .zongji{
	display: flex;
	align-items: center;
	font-size: 24rpx;
	color: #343434;
}
.buttons .zongji .price{
	color: #f3ac40;
	font-size: 36rpx;
	font-weight: bold;
	margin-left: 12rpx;
}
.buttons .tijiao{
	width: 296rpx;
	height: 84rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	text-align: center;
	line-height: 84rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
}
</style>
