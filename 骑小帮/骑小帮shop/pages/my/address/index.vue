<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="top-title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>收货地址</text>
		</view>
		<view class="content">
			<view class="address-item" v-for="(item,index) in addressLists" :key="index" >
				<view class="left" @click="chooseshouhuoAddr(item.id)">
					<view class="top">
						<text class="name">{{item.name}}</text>
						<text class="phone">{{item.phone}}</text>
					</view>
					<view class="address">
						{{item.province}}{{item.city}}{{item.district}}{{item.place}}
					</view>
				</view>
				<view class="right" @click="editaddress(item)">
					<view class="xian"></view>
					<text>编辑</text>
				</view>
			</view>
			<view class="noneadd" v-if="!len">
				<!-- <image :src="`${baseimg}/bj3.png`" mode=""></image> -->
				<view>您还没有收货地址哦~</view>
			</view>
			<view class="add" @click="addAddress()">添加新地址</view>
		</view>
		
	</view>
</template>

<script setup>
import { ref ,onMounted,watch} from 'vue';
import { onLoad ,onShow} from '@dcloudio/uni-app';
import {baseimg} from "../../../config/config"
import {addressList} from "../../../service/sys/user"
import customNavBar  from '../../../navbar/customNavBar';
import { requireLogin } from '../../../utils/auth'
let addressLists = ref([])
let len = ref(null)
let ID = ref(0)  //公共id
let edit = ref(false)
let userInfo = ref()
const from = ref()
const {titleHeight,whiteHeight} = customNavBar()

// const route = useRoute();
const getaddressLists = async()=>{
	 if (!userInfo.value) {
	    console.log("用户信息尚未准备好，等待...");
	    return;
	  }
	  const res= await addressList({
	  	uid:userInfo.value.id,
	  });
	  if(res.data.code === "200"){
		  addressLists.value = res.data.data
		  console.log(addressLists.value);
		  len.value = addressLists.value.length
	  }else{
		   len.value = 0; // 如果请求失败，设置 len 为 0
	  }
    
}

const editaddress = (item) => {
  // 点击修改按钮反显
  edit.value = true;
  console.log(item);
  // 将 item 对象序列化为 JSON 字符串
  const itemString = encodeURIComponent(JSON.stringify(item));
  // 跳转到编辑页面，并传递参数
  uni.navigateTo({
    url: `/pages/my/address/addaddress?item=${itemString}&edit=${edit.value}`,
  });
};
const addAddress = ()=>{
	uni.navigateTo({
		url:`/pages/my/address/addaddress`
	})
}
const chooseshouhuoAddr = (id)=>{
	const chooseid = ref()
	if(from.value=="order"){
		chooseid.value=id
		console.log("id",id);  //打印1
		uni.navigateTo({
			url:`/pages/index/tijiaoorder/tijiaoorder?chooseid=${chooseid.value}&from=addrlists`
		})
	}else{
		return;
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
			getaddressLists();
		}else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
// 监听 userInfo 的变化
// watch(
//   () => userInfo.value,
//   (newVal) => {
//     if (newVal) {
//       getaddressLists(); // 当 userInfo 更新时自动请求数据
//     }
//   }
// );
onLoad((options)=>{
	// from.value=options.from
	console.log(options.from);
	uni.setStorageSync('from1', options.from); 
	from.value = uni.getStorageSync("from1")
})
const goback = ()=>{
	if(from.value=="order"){
		uni.navigateTo({
			url:"/pages/index/tijiaoorder/tijiaoorder"
		})
		
	}else{
		uni.switchTab({
			url:"/pages/my/index"
		})
	}
	// uni.navigateBack({
	// 	delta:1
	// })
}

</script>

<style scoped>
.container{
	min-height: 100vh;
}
.top-title{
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
.top-title .goback{
	position: absolute;
	top: 50%;
	left: 2vw;
	transform: translate(0,-50%);
}
.content{
	padding: 30rpx;
}
.address-item{
	height: 134rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
}
.name{
	font-weight: 500;
	font-size: 30rpx;
	color: #333333;
	margin-right: 20rpx;
}
.phone{
  font-weight: 500;
  font-size: 26rpx;
  color: #999999;
  /* opacity: 0.6; */
}
.address{
	font-weight: 500;
	font-size: 26rpx;
	color: #333333;
	margin-top: 10rpx;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}
.right{
	font-size: 22rpx;
	color: #777777;
	display: flex;
	align-items: center;
}
.xian{
	width: 2rpx;
	height: 68rpx;
	background: #DDDDDD;
	margin-right: 28rpx;
}
.add{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	text-align: center;
	margin-top: 45rpx;
	
}
.noneadd{
	width: 473rpx;
	/* height: 336rpx; */
	margin-top: 148rpx;
	margin-left: 139rpx;
	font-size: 30rpx;
	color: #999999;
	text-align: center;
	/* margin-bottom: 145rpx; */
}
.noneadd image{
	width: 473rpx;
	height: 336rpx;
}
</style>
