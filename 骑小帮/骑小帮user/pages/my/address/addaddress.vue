<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>添加收货地址</text>
		</view>
		<view class="content">
			<view class="add">
				<view class="item">
					<text class="label">姓名</text>
					<input class="change"  v-model.trim="userName"  type="text" placeholder="请输入姓名" placeholder-style="font-size: 28rpx; color: #999999;"/>
				</view>
				<view class="item">
					<text class="label">电话</text>
					<input class="change"  v-model.trim="phoneNum"  type="number" placeholder="请输入电话" placeholder-style="font-size: 28rpx; color: #999999;"/>
				</view>
				<view class="item" @click="showPicker">
					<text class="label">地区</text>
					<!-- <input class="change" :value="choosecity"   type="text" placeholder="请选择地区" placeholder-style="font-size: 28rpx; color: #999999;"/> -->
					<view class="chooseaddr">
						<view class="change" :style="{ color: choosecity ? '#333' : '#999'}">
							{{choosecity ? choosecity : "请选择地区"}}
						</view>
						<image class="choose-pinpai" :src="`${baseimg}/gomore2.png`"></image>
					</view>
				</view>
				<c-city :show="isShow" @confirm="pickerFun" @cancel="closePicker"></c-city>
				
				<view class="item">
					<text class="label">详细地址</text>
					<input class="change"  v-model.trim="detail"  type="text" placeholder="如街道、门牌号、小区、乡镇、村等" placeholder-style="font-size: 28rpx; color: #999999;"/>
				</view>
				<view class="item"  v-if="edit">
					<text class="label">设为默认地址</text>
					<up-switch v-model="isdafault" @change="change"></up-switch>
				</view>
			</view>
			<view class="save bnt" @click="addData">保存</view>
			<view v-if="edit" class="del bnt" @click="del">删除收货地址</view>
		</view>
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"
import { onLoad } from "@dcloudio/uni-app"; 
import {baseimg} from "../../../config/config"
import {addAddress,editAddress,defaultAddress,deleteAddress} from "../../../service/sys/user"
import customNavBar  from '../../../navbar/customNavBar';

// confirmSelection()
let isShow = ref(false)  //省市区picker
let choosecity = ref('')
let userName = ref('')	
let phoneNum = ref('')
let city = ref('') 
let detail = ref('')
let isdafault = ref(false);
let area = ref({
	province:"",
	city:"",
	area:""
})
let edit = ref(false)
let editItem = ref()
const userInfo = ref(null)

let list = ref([])

 let addressData = ref({
      province: '',
      city: '',
      area: ''
    })
const {titleHeight,whiteHeight} = customNavBar()
const goback = ()=>{
	uni.navigateTo({
		url:"/pages/my/address/index"
	})
}

// 是否展示picker
const showPicker = ()=>{
	isShow.value = true	 
}
const closePicker = ()=>{
	isShow.value = false	 
}
function checkMobile(phoneNum) {
    // 定义手机号的正则表达式模式
    const regPhone = /^[1][3-9][0-9]{9}$/;
    // 测试输入的手机号是否符合模式
    if (!regPhone.test(phoneNum)) {
		// 如果手机号格式正确，可以继续执行其他逻辑
		uni.$u.toast('请输入正确的手机号格式')
        // 如果不符合模式，则直接返回
        return false;
    }else{
		return true
	}
    // 继续处理手机号...
}
// picker选择器得到的省市区数据
const pickerFun = (e)=>{
	console.log(e);
	isShow.value = false
	if(e.province && e.city && e.area){
		console.log(e);
		choosecity.value =  `${e.province}${e.city}${e.area}`
		city.value = choosecity.value
		area.value.province = e.province
		area.value.city = e.city
		area.value.area = e.area
	}else if(!e.province || !e.city || !e.area){
		choosecity.value=""
	}
}
// 是否是默认地址
const change = (e)=>{
	console.log('默认地址', e);
	isdafault.value = e	
}

// 点击编辑，删除按钮出现
onLoad((options)=>{
	// console.log(Object.keys(options).length);
	// console.log(options);
	if(Object.keys(options).length){
		const item = JSON.parse(decodeURIComponent(options.item));
		editItem.value = item
		edit.value = options.edit
		console.log(item);
		// 数据反显
		userName.value = item.name
		phoneNum.value = item.phone
		choosecity.value = `${item.province}${item.city}${item.district}`
		detail.value = item.place
		isdafault.value = item.is_default ? true :false  //is_default  1为默认  0不是默认
				
	}
})

// 添加数据保存
const addData = async()=>{
	console.log(edit.value);
	if(!checkMobile(phoneNum.value)){
		return
	}
	if(userName.value == '' ||phoneNum.value == '' ||choosecity.value==''||detail.value==''){
		uni.$u.toast('请输入完整数据')
		return 
	}
	if(!edit.value){
		const resAdd = await addAddress({
			uid:userInfo.value.id,
			name:userName.value,
			phone:phoneNum.value,
			province:area.value.province,
			city:area.value.city ,
			district:area.value.area,
			place:detail.value,
			// isdafault:isdafault.value ? '默认地址' : ''
		})
		if(resAdd.data.code == 200){
			uni.$u.toast('添加地址成功')
		}
	}else{
		// post提交
		const resEdit = await editAddress({
			uid:userInfo.value.id,
			addressid:editItem.value.id,
			name:userName.value,
			phone:phoneNum.value,
			province:area.value.province,
			city:area.value.city ,
			district:area.value.area,
			place:detail.value,
		})
		if(resEdit.data.code==200){
			console.log(resEdit.data);
			uni.$u.toast('修改数据成功')
			// getData()
			if(isdafault.value){
				const resDefault = await defaultAddress({
					uid:userInfo.value.id,
					addressid:editItem.value.id,
				})
				if(resDefault.data.code==200){
					// uni.$u.toast('修改数据成功')
					// getData()
				}
			}
		}
		
	}
	uni.navigateTo({
	  url: '/pages/my/address/index'
	});
	
}

const del=async()=>{
	const res = await deleteAddress({
		uid:userInfo.value.id,
		addressid:editItem.value.id,
	})
	if(res.data.code==200){
		console.log(res.data);
			uni.$u.toast('删除数据成功')
			// getData()
		setTimeout(() => {
			uni.navigateTo({
			  url: '/pages/my/address/index'
			});
		  }, 1500); // 延迟 3000 毫秒（3 秒）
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
	height: 100vh;
	background-color: #F6F6F6;
	box-sizing: border-box;
}
.content{
	padding: 24rpx 32rpx;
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
}
.title .goback{
	position: absolute;
	top: 50%;
	left: 2vw;
	transform: translate(0,-50%);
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
	height: 88rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	position: relative;
	background-color: #fff;
	border-bottom: 1px solid rgba(0,0,0,0.1);
}
.add .item:last-child{
	border-bottom-color: transparent;
}
/* .item::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 30rpx;
      right: 0;
	  width: 345px;
      height: 1px;
      background-color: #e8e8e8;
    } */
.label{
	font-size: 28rpx;
	color: #333333;
}
.change{
   /* font-weight: 500; */
   font-size: 28rpx;
   text-align: right;
   width: 450rpx;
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
	margin-top: 100rpx;
	margin-bottom: 24rpx;

}
.container .del.bnt{
	margin-top: 0 !important;
}
.chooseaddr{
	display: flex;
	align-items: center;
}
.chooseaddr image{
	width: 32rpx;
	height: 32rpx;
	/* margin-right: 8rpx; */
}
</style>
