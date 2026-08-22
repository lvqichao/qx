<template>
	<view class="container">
		<view class="form-item">
			<text class="label">红包名称</text>
			<input class="change" v-model="name" type="text" placeholder="请输入红包名称" placeholder-style="font-size: 28rpx; color: #999;">
		</view>
		<view class="form-item text">
			<text class="label text-content">红包描述</text>
			<textarea class="textarea" maxlength="1000" name="" id="" v-model="des" placeholder="对红包进行描述" placeholder-style="font-size: 28rpx; color: #999;"></textarea>
		</view>
		<view class="form-item">
			<text class="label">发布数量</text>
			<input class="change" v-model.trim="count" type="num" placeholder="请输入发布数量" placeholder-style="font-size: 28rpx; color: #999;">
		</view>
		<view class="form-item" @click="chooseguoqiTime">
			<text class="label">过期时间</text>
			<up-datetime-picker
				class="datetimepicker"
				:show="show"
				v-model="guoqitime"
				:minDate="nowTime"
				mode="datetime"
				confirmColor="#07c160"
				closeOnClickOverlay
				@close="closeTime"
				@cancel="cancelTime"
				@confirm="confirmTime"
			></up-datetime-picker>
			<view class="picker-field arrive-time">
				<text class="chooseedu" :style="{ color: guoqitime === '请选择过期时间' ? '#999' : '#000' }">{{guoqitime}}</text>
				<image class="time-img" :src="`${baseimg}/more.png`" mode=""></image>
			</view>
		</view>
		<view class="form-item">
			<text class="label">适用最低金额</text>
			<input class="change" v-model.trim="minMoney" type="digit" placeholder="请输入适用最低金额" placeholder-style="font-size: 28rpx; color: #999;">
		</view>
		<view class="form-item">
			<text class="label">红包金额</text>
			<input class="change" v-model.trim="youMoney" type="digit" placeholder="请输入红包金额" placeholder-style="font-size: 28rpx; color: #999;">
		</view>
		<view class="submit-button" @click="submit">发布</view>
	</view>
</template>

<script setup>
import {ref} from"vue"	
import {onMounted} from"vue"	
import {baseimg} from "../../../config/config"
import {shopCoupon} from "../../../service/sys/shop"
const name = ref()
const des = ref()
const count = ref()
const show = ref(false)
const guoqitime = ref("请选择过期时间")
const nowTime = ref(new Date().getTime());
const minMoney = ref()
const youMoney = ref()
const userInfo = ref()

const chooseguoqiTime = ()=>{
	show.value = true
}
const closeTime = ()=>{
	show.value = false
}
const confirmTime = (e)=>{
	guoqitime.value = formatDateTime(e.value)
	show.value = false
}
const cancelTime = ()=>{
	show.value = false
}
function formatDateTime(timestamp) {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}
const submit = async()=>{
	if(!name.value || !count.value || !guoqitime.value || !minMoney.value || !youMoney.value){
		uni.showToast({
		  title: '请填写完整信息',
		  icon: 'none',
		});
		return;
	}
	const res = await shopCoupon({
		shopid:userInfo.value.id,
		name:name.value,
		des:des.value,
		count:count.value,
		overdate:guoqitime.value,
		min_price:minMoney.value,
		dis_number:youMoney.value,
		red_type:1
	})
	if(res.data.code=="200"){
		uni.showToast({
		  title: '发布成功',
		  icon: 'success',
		});
		setTimeout(()=>{
			uni.redirectTo({ url: "/pages/my/myshop/redpacket" })
		}, 800)
	}
}
onMounted(()=>{
	try{
		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
		if(userInfoStr){
			// 将字符串解析为对象
			userInfo.value = JSON.parse(userInfoStr);
		}else{
			userInfo.value = null
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
</script>

<style scoped>
.container{
	width: 750rpx;
	padding: 32rpx;
	min-height: 100vh;
	box-sizing: border-box;
}
.form-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 50rpx 0;
}
.label{
	font-size: 28rpx;
	color: #333333;
	width:170rpx ;
	margin-right: 64rpx;
}
.form-item.text{
	display: block;
}
.form-item.text .text-content{
	display: block;
	margin-bottom: 24rpx;
}
.form-item.text textarea{
	 font-size: 28rpx;
	 width: 620rpx;
	 height: 200rpx;
}
.chooseedu{
	font-size: 28rpx;
	color: #999999;
	font-weight: 500;
}
.arrive-time{
	width: 425rpx;
}
.picker-field{
	display: flex;
	justify-content:flex-end;
	align-items: center;
}
.picker-field text{
	font-size: 28rpx;
	color: #999999;
}
.picker-field image{
	width: 40rpx;
	height: 40rpx;
}
.change{
   font-size: 28rpx;
   text-align: right;
   width: 450rpx;
}
.textarea{
	color: #333;
	font-size: 28rpx;
}
.submit-button {
  width: 638rpx;
  height: 92rpx;
  line-height: 92rpx;
  background: #F3AC40;
  border-radius: 200rpx 200rpx 200rpx 200rpx;
  cursor: pointer;
  font-weight: bold;
  font-size: 32rpx;
  color: #FFFFFF;
  margin: auto;
  margin-top: 30rpx;
  margin-bottom: 100rpx;
  text-align: center;
}
</style>