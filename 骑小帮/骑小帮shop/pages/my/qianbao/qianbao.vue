<template>
	<view class="container">
		<view class="top-bg">
			<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
			<view class="title" :style="{height:titleHeight + 'px'}">
				<up-icon class="goback" size="24" color="#fff" name="arrow-left" @click="goback"></up-icon>
				<text>提现</text>
			</view>
			<view class="current">
				<view class="text">
					可提现金额（元）
				</view>
				<view class="all-money">
					￥{{money.toFixed(2)}}
				</view>
			</view>
		</view>
		<view class="content">
			<view class="tixian tixian-first">
				<view class="titleti">提现金额</view>
				<view class="money">
					<view class="left">
						￥<input type="digit" v-model="tiMoney" placeholder="" />
					</view>
					<view class="isall" @click="allTiXian">全部提现</view>
				</view>
				<view class="total">
					<view class="todaycome">
						<text>今日收入(元)</text>
						<text class="yuan">￥{{walletInfo.money?.today_income.toFixed(2)}}</text>
					</view>
					<view class="todaycome">
						<text>累计收入(元)</text>
						<text class="yuan">￥{{walletInfo.money?.total_income.toFixed(2)}}</text>
					</view>
					<view class="todaycome">
						<text>可提现(元)</text>
						<text class="yuan">￥{{Number(walletInfo.money?.money).toFixed(2)}}</text>
					</view>
				</view>
			
				<!-- <view class="tixian-to">
					<view class="">提现至{{tixianTo}}</view>
					<image :src="`${baseimg}/more.png`" mode=""></image>
				</view> -->
			</view>
			<view class="tixian">
				<view class="dingdan-title">维修服务订单</view>
				<view class="total">
					<view class="todaycome">
						<text>今日订单数</text>
						<text class="yuan">{{walletInfo.serve?.today_order.toFixed(2)}}</text>
					</view>
					<view class="todaycome">
						<text>今日收入(元)</text>
						<text class="yuan">￥{{walletInfo.serve?.today_income.toFixed(2)}}</text>
					</view>
					<view class="todaycome">
						<text>总订单数</text>
						<text class="yuan">{{walletInfo.serve?.total_order.toFixed(2)}}</text>
					</view>
					<view class="todaycome">
						<text>总收入(元)</text>
						<text class="yuan">￥{{walletInfo.serve?.total_income.toFixed(2)}}</text>
					</view>
				</view>
			</view>
			<view class="tixian ">
				<view class="dingdan-title">商品订单</view>
				<view class="total">
					<view class="todaycome">
						<text>今日订单数</text>
						<text class="yuan">{{walletInfo.product?.today_order.toFixed(2)}}</text>
					</view>
					<view class="todaycome">
						<text>今日收入(元)</text>
						<text class="yuan">￥{{walletInfo.product?.today_income.toFixed(2)}}</text>
					</view>
					<view class="todaycome">
						<text>总订单数</text>
						<text class="yuan">{{walletInfo.product?.total_order.toFixed(2)}}</text>
					</view>
					<view class="todaycome">
						<text>总收入(元)</text>
						<text class="yuan">￥{{walletInfo.product?.total_income.toFixed(2)}}</text>
					</view>
				</view>
			</view>
			<view class="tixian withdraw-rule" v-if="withdrawRules.length">
				<view class="dingdan-title">提现规则</view>
				<view class="rule-list">
					<view class="rule-item" v-for="(item,index) in withdrawRules" :key="index">
						<text class="rule-index">{{index + 1}}</text>
						<text class="rule-text">{{item}}</text>
					</view>
				</view>
			</view>
			
		</view>
		<view class="shenqing" @click="tixian">
			申请提现
		</view>
	</view>
</template>

<script setup>
import {ref,onMounted,computed} from "vue"	
import {baseimg} from "../../../config/config"
import {wxGetmoney} from "../../../service/sys/pay"
import {shopWallet} from "../../../service/sys/shop"
import customNavBar  from '../../../navbar/customNavBar'; // 引入工具函数
import { requireLogin } from '../../../utils/auth'
// let allMoney = ref(345.00)
let tiMoney = ref()
let tixianTo = ref(null)
const userInfo = ref()
const money = ref() //余额
const walletInfo = ref({})
const {titleHeight,whiteHeight} = customNavBar()
const withdrawRules = computed(() => {
	const rule = walletInfo.value.withdraw_rule || walletInfo.value.withdrawRule || walletInfo.value.rule || '';
	if (Array.isArray(rule)) {
		return rule.filter(item => String(item || '').trim()).map(item => String(item));
	}
	return String(rule || '').split(/\r?\n/).map(item => item.trim()).filter(Boolean);
})

const goback = ()=>{
	console.log("111");
	uni.switchTab({
		url:"/pages/my/index"
	})
}
const allTiXian = ()=>{
	tiMoney.value = money.value
}
const tixian = async()=>{
	// console.log("111",parseFloat(tiMoney.value)>=0,!tixian.value);
	console.log(tiMoney.value);
	console.log(isNaN(parseFloat(tiMoney.value)));
	if(isNaN(parseFloat(tiMoney.value)) || parseFloat(tiMoney.value)<=0){
		uni.showToast({
			title:"请输入正确金额",
			icon:"none"
		})
		return;
	}
	if(parseFloat(tiMoney.value)>money.value){
		uni.showToast({
			title:"超出余额",
			icon:"none"
		})
		return;
	}
	try{
		const res = await wxGetmoney({
			shopid:userInfo.value.id,
			money:tiMoney.value*100
		})
		console.log("发起提现",res);
		if(res.data.code=="200"){
			const result = res.data.data || {};
			const transferBillNo = result.transfer_bill_no || result.out_bill_no;
			if(result.state === "WAIT_USER_CONFIRM"){
				if(!result.package){
					uni.showToast({
						title:"未获取到提现确认凭证，请稍后重试",
						icon:"none"
					})
					return;
				}
				wx.requestMerchantTransfer({
					mchId:result.mchid,
					appId:result.appid,
					outBillNo:result.out_bill_no,
					transferBillNo:transferBillNo,
					package:result.package,
					success:(resti)=>{
						console.log("merchant transfer success:",res,resti);
						getshopWalletInfo()
						tiMoney.value = ""
					},
					fail:(reserr)=>{
						console.log("merchant transfer fail",reserr);
						uni.showToast({
							title:reserr?.errMsg || "提现确认失败，请重试",
							icon:"none"
						})
					}
				})
			}else{
				uni.showToast({
					title:res.data.msg || "提现申请已提交",
					icon:"none"
				})
				getshopWalletInfo()
				tiMoney.value = ""
			}
		}
	}catch(error){
		console.log("发起提现失败",error);
	}
}
const getshopWalletInfo = async()=>{
	const res = await shopWallet({
		shopid:userInfo.value.id
	})
	if(res.data.code=="200"){
		console.log("钱包信息",res);
		walletInfo.value = res.data.data
		money.value = parseFloat(walletInfo.value.money.money)
	}
}
onMounted(async()=>{
	if (!(await requireLogin())) return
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
			// money.value = parseFloat(userInfo.value.money)
			getshopWalletInfo()
			// console.log(userInfo.value);
			// console.log("111",money.value);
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
	background-color: #fff;
	position: relative;
	padding-bottom: 40rpx;
}
.content{
	padding: 24rpx;
	position: relative;
}
.top-bg{
	width: 750rpx;
	height: 577rpx;
	background: linear-gradient( 180deg, #FFCA79 0%, #F3AC40 100%);
	border-radius: 0rpx 0rpx 0rpx 0rpx;
	position: absolute;
	top:0;
}  
.top-bg .title{
	width: 100vw;
	display: flex;
	align-items: center;
	text-align: center;
	justify-content: center;
	position: relative;
	font-weight: bold;
	font-size: 36rpx;
	color: #fff;
}
.title .goback{
	position: absolute;
	top: 50%;
	left: 2vw;
	transform: translate(0,-50%);
	z-index: 100;
}
.top-bg .title view{
	margin: auto;
}
.current{
	margin-top: 146rpx;
	margin-left: 24rpx;
	position: relative;
}
.current .text{
	font-weight: bold;
	font-size: 28rpx;
	color: #FFFFFF;
}
.current .all-money{
	font-weight: bold;
	font-size: 72rpx;
	color: #FFFFFF;
}
.tixian-first{
	margin-top: 460rpx;
}
.tixian{
	width: 702rpx;
	/* height: 472rpx; */
	background: #FFFFFF;
	box-shadow: 0rpx 4rpx 32rpx 0rpx rgba(0,0,0,0.06);
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	background-color: #fff;
	padding: 32rpx;
	box-sizing: border-box;
	margin-bottom: 24rpx;
}
.content .tixian:last-child{
	margin-bottom: 0;
}
.tixian .titleti{
	font-size: 28rpx;
	color: #333333;
	margin-bottom: 24rpx;
}
.tixian .money{
	height: 120rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
	/* border-bottom: 1px solid rgba(0,0,0,0.1); */
}
.tixian .money .left,.tixian .money .left input{
	font-size: 80rpx;
	color: #333333;
	display: flex;
	align-items: center;
}
.tixian .money .left input{
	margin-left: 24rpx;
	width: 400rpx;
	height: 110rpx;
}
.tixian .money .isall{
	font-weight: bold;
	font-size: 28rpx;
	color: #F3AC40;
}
.tixian .tips{
	font-size: 24rpx;
	color: #3D9BFF;
	margin-top: 24rpx;
}
.total{
	display: flex;
	align-items: center;
	justify-content: space-around;
	margin-top: 20rpx;
}
.total .todaycome{
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	color: #333;
	font-size: 24rpx;
}
.total .todaycome .yuan{
	font-size: 30rpx;
	font-weight: 500;
	margin-top: 10rpx;
}
.dingdan-title{
	font-size: 28rpx;
	color: #333;
}
.withdraw-rule{
	padding-bottom: 28rpx;
}
.rule-list{
	margin-top: 24rpx;
}
.rule-item{
	display: flex;
	align-items: flex-start;
	font-size: 24rpx;
	color: #666;
	line-height: 40rpx;
	margin-bottom: 16rpx;
}
.rule-item:last-child{
	margin-bottom: 0;
}
.rule-index{
	width: 32rpx;
	height: 32rpx;
	line-height: 32rpx;
	text-align: center;
	border-radius: 50%;
	background: rgba(243, 172, 64, 0.12);
	color: #F3AC40;
	font-size: 22rpx;
	font-weight: bold;
	margin-right: 16rpx;
	flex-shrink: 0;
	margin-top: 4rpx;
}
.rule-text{
	flex: 1;
	white-space: pre-wrap;
}
.tixian .tixian-to{
	height: 112rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	font-size: 28rpx;
	color: #333333
}
.tixian .tixian-to image{
	width: 32rpx;
	height: 32rpx;
}
.shenqing{
	width: 701rpx;
	height: 88rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 88rpx;
	text-align: center;
	margin: auto;
}
</style>
