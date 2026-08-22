<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text v-if="productDetails?.refundstate==0">{{productDetails?.recetime? "交易成功" :productDetails?.state == 1 ? "用户待支付" : productDetails?.state == 2 && productDetails?.sendtype==2 && !productDetails?.sendtime?"发货" : productDetails?.state == 2 && productDetails?.sendtype==2 && productDetails?.sendtime ? "已发货" :productDetails?.state == 2 && productDetails?.sendtype==1 && !productDetails.recetime ? "代取件" : ""}}</text>
			<text v-else>{{(productDetails?.refundstate==0 && productDetails?.state==3)? "订单已取消" : productDetails?.refundstate==1 ? "已退款" : productDetails?.refundstate==2 ? "退款中" : "退款不成功"}}</text>
		</view>
		<view class="content">
			<view class="top">
				<view class="addr"  v-if="productDetails?.sendtype==2">
					<image  :src="`${baseimg}/local.png`" mode=""></image>
					<view class="">{{productDetails?.address}}</view>
				</view>
				<view class="addr ziqu" v-if="productDetails?.sendtype==1">
					自取订单
				</view>
			</view>
			<view class="goods_info">
				<view class="shopname">{{userInfo?.shop_name}}</view>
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
						<view class="bottom">
							<text>{{ productDetails?.state == 2 ? `实付款￥${productDetails?.price2}` : productDetails?.refundstate == 0 ? `待支付￥${productDetails?.price1}`:"" }}</text>
							<view class="quorzhi">
								<!-- //未支付-取消订单；支付成功-退款 -->
								<view class="shou-zhi quxiaoorder" @click="" :style="(!productDetails?.refundstate!==0 || productDetails?.state!==3)  ? { padding: '0px' } : {}">  
									{{ (productDetails?.refundstate==0 && productDetails?.state==3)? "已取消订单" : ""}}
								</view>
								<view class="shou-zhi quxiaoorder" v-if="[1, 2, 3].includes(productDetails?.refundstate)">
									{{ productDetails?.refundstate==1 ? "已退款" : productDetails?.refundstate==2 ? "退款中" : "拒绝退款"}}
								</view>
								<!-- <view class="shou-zhi" @click="sureShouHuoOrzhi" :style="productDetails?.state==3 ? { padding: '0px' } : {}" v-if="productDetails?.refundstate==0">
									{{productDetails?.recetime? "交易成功" :productDetails?.state==1 ? "待支付" : productDetails?.state==2 && !productDetails?.sendtime&& productDetails?.sendtype==2 ? "待发货" : productDetails?.sendtime ? "确认收货":productDetails?.state == 2 && productDetails?.sendtype==1 && !productDetails?.recetime ? "去取件" : ""}}
								</view> -->
								<view :class="{ 'shou-zhi': productDetails?.state == 2 && productDetails?.refundstate==0 && !productDetails?.sendtime && productDetails?.sendtype==2}" @click="gofahuo">
									{{productDetails?.state == 2 && productDetails?.sendtype==2 && !productDetails?.sendtime?"去发货" : ""}}
								</view>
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
				<view class="" v-if="productDetails?.sendtime">
					<view class="fa-item" v-if="productDetails?.sendtype==2">
						<text class="text">发货时间</text>
						<view class="">{{productDetails?.sendtime}}</view>	
					</view>
					<view class="fa-item" v-if="productDetails?.recetime">
						<text class="text">收货时间</text>
						<view class="">{{productDetails?.recetime}}</view>	
					</view>
					<view class="fa-item" v-if="productDetails?.sendtype==2" >
						<text class="text">快递单号</text>
						<view class="">{{productDetails?.track_num}}</view>	
					</view>
					<view class="fa-item baoxiuxiangmu-have">
						<text class="text">保修项目</text>
						<view class="baoxiu-content" v-for="(item,index) in warranties" :key="index">
							<view class="">{{ baoxiuLists.find((list) => list.id === item.warrantyid).ruler}}</view>
							<view class="">{{item.warrantytime}}</view>
						</view>
					</view>
				</view>
			</view>
			
			
			
			<view class="fahuo" v-if="!productDetails?.sendtime && productDetails.refundstate==0">
				<view class="fa-item" v-if="productDetails?.sendtype==2 && productDetails.price2">
					<text class="text">物流公司</text>
					<picker 
					        mode="selector" 
					        :range="logisticsCompanies" 
					        range-key="name"
					        @change="bindLogisticsPickerChange"
					      >
						  <view class="picker-field" >
						  	<text :style="{ color: trackName ? '#333' : '#999' }">
						  		{{trackName ? trackName : '请选择物流公司' }}
						  	</text>
						  	 <up-icon size="12" name="arrow-right"></up-icon>
						  </view>
					</picker>
				</view>
				<view class="fa-item" v-if="productDetails?.sendtype==2 && productDetails.price2">
					<text class="text">快递单号</text>
					<input type="text" v-model.trim="trackNum" placeholder="请输入快递单号" placeholder-style="font-size: 30rpx; color: #999;"/>
				</view>
				
				
				
				<view class="fa-item baoxiu-fa">
					<view class="baoxiu-title">
						<text class="text">保修项目</text>
						<view class="right" @click="addBaoxiuItem">
							<text class="text">添加保修项目</text>
							<up-icon name="plus" color="#f3ac40" size="12"></up-icon>
						</view>
					</view>
					<view class="baoxiu-item" v-for="(item,index) in baoxiuItems" :key="index">
						<view class="item-header">
							<text>保修项目 {{index + 1}}</text>
							<up-icon name="close" color="#ef4747" bold size="12" @click="removeBaoxiuItem(index)"></up-icon>
						</view>
						<view class="choosebaoxiu">
							<view class="baoxiuname">
								<text>保修项目名称</text>
								<picker
								        mode="selector" 
								        :range="baoxiuLists" 
								        range-key="name"
								        @change="(e) => baoxiuPickerChange(e, index)"
								      >
									  <view class="picker-field" >
									  	<text :style="{ color: item.baoxiuname ? '#333' : '#999' }">
									  		{{item.baoxiuname ?item.baoxiuname : '请选择保修项目' }}
									  	</text>
									  	 <up-icon size="13" name="arrow-down"></up-icon>
									  </view>
								</picker>
							</view>
							<view class="baoxiu-time">
								<picker mode="date" :value="item.startTime" @change="(e) => onBusinessStartHoursChange(e, index)">
									<view class="picker" :style="{ color: item.startTime ? '#333' : '#999', fontSize: '28rpx' }">
										{{ item.startTime || '起始时间' }}
										<up-icon size="13" name="arrow-down"></up-icon>
										<!-- <image class="choose-pinpai" :src="`${baseimg}/gomore2.png`"></image> -->
									</view>
								</picker>
								<picker mode="date" :value="item.endTime" @change="(e) => onBusinessEndHoursChange(e, index)">
									<view class="picker" :style="{ color: item.endTime ? '#333' : '#999', fontSize: '28rpx' }">
										{{ item.endTime || '结束时间' }}
										<up-icon size="13" name="arrow-down"></up-icon>
										<!-- <image class="choose-pinpai" :src="`${baseimg}/gomore2.png`"></image> -->
									</view>
								</picker>
							</view>
						</view>
						<!-- <input type="text" v-model.trim="baoxiutime" placeholder="请输入保修时间" placeholder-style="font-size: 30rpx; color: #999;"/> -->
					</view>
				</view>
				

				
				<view class="surefa" @click="surefahuo">
					发货
				</view>
			</view>
			
			<!-- <view class="fahuo" v-if="productDetails?.sendtype==1 && productDetails.price2 && !productDetails?.sendtime">
				<view class="baoxiu-item" v-for="(item,index) in baoxiuItems" :key="index">
					<view class="item-header">
						<text>保修项目 {{index + 1}}</text>
						<up-icon name="close" color="#f56c6c" size="15" @click="removeBaoxiuItem(index)"></up-icon>
					</view>
					<view class="choosebaoxiu">
						<picker
						        mode="selector" 
						        :range="baoxiuLists" 
						        range-key="name"
						        @change="(e) => baoxiuPickerChange(e, index)"
						      >
							  <view class="picker-field" >
							  	<text :style="{ color: item.baoxiuname ? '#333' : '#999' }">
							  		{{item.baoxiuname ?item.baoxiuname : '请选择保修项目' }}
							  	</text>
							  	 <up-icon size="13" name="arrow-down"></up-icon>
							  </view>
						</picker>
						<view class="baoxiu-time">
							<picker mode="date" :value="item.startTime" @change="(e) => onBusinessStartHoursChange(e, index)">
								<view class="picker" :style="{ color: item.startTime ? '#333' : '#999', fontSize: '28rpx' }">
									{{ item.startTime || '起始时间' }}
									<up-icon size="13" name="arrow-down"></up-icon>
								</view>
							</picker>
							<text>至</text>
							<picker mode="date" :value="item.endTime" @change="(e) => onBusinessEndHoursChange(e, index)">
								<view class="picker" :style="{ color: item.endTime ? '#333' : '#999', fontSize: '28rpx' }">
									{{ item.endTime || '结束时间' }}
									<up-icon size="13" name="arrow-down"></up-icon>
								</view>
							</picker>
						</view>
					</view>
				</view>
			
				<view class="surefa" @click="surefahuo">
					确定
				</view>
			</view> -->

		</view>
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"
import {onLoad} from "@dcloudio/uni-app"
import {baseimg} from "../../../config/config"
import {ownOrder,sendProduct,warrantyList} from "../../../service/sys/product"
import {shopInfo} from "../../../service/sys/shop"
import {productInfo,reciveProduct} from "../../../service/sys/product"
import {baseimage} from "../../../config/config"
import customNavBar from '../../../navbar/customNavBar'; // 引入工具函数

const orderid = ref()
const userInfo = ref()
const shopid = ref()
const productid = ref()
const productDetails = ref()
const trackName = ref("")
const trackNum = ref("")
const baoxiuname = ref()
const baoxiuId = ref('')
const baoxiutime = ref('')
const baoxiucontent = ref("无")
const warranties = ref([])
const {titleHeight,whiteHeight} = customNavBar()

const isFahuo= ref(false)
const fahuosuccess = ref(false)
const logisticsCompanies = ref([
  { id: 1, name: '顺丰速运' },
  { id: 2, name: '圆通快递' },
  { id: 3, name: '申通快递' },
  { id: 4, name: '韵达快递' },
  { id: 5, name: '中通快递' },
  { id: 6, name: '邮政快递' },
  // 更多物流公司...
]);
// const warranties = ref()
const baoxiuItems=ref([{
	baoxiuname: '',
	baoxiuid:"",
	startTime: '',
	endTime: ''
}])
const baoxiuLists=ref([]) // 保修项目列表
const addBaoxiuItem = ()=>{
     baoxiuItems.value.push({
		baoxiuname: '',
		baoxiuid:"",
		startTime: '',
		endTime: ''
	});
}
// 删除保修项目
const removeBaoxiuItem = (index)=>{
	console.log(baoxiuItems.value);
	baoxiuItems.value.splice(index, 1);
}
    
// 选择保修项目
const baoxiuPickerChange = (e, index)=>{
	const value = parseInt(e.detail.value);
	baoxiuItems.value[index].baoxiuname = baoxiuLists.value[value].name;
	baoxiuItems.value[index].baoxiuid = baoxiuLists.value[value].id;
}
// 选择开始时间
const onBusinessStartHoursChange=(e, index)=>{
	baoxiuItems.value[index].startTime = e.detail.value;
}

// 选择结束时间
const onBusinessEndHoursChange=(e, index)=>{
	baoxiuItems.value[index].endTime = e.detail.value;
}
const getwarrantyList = async()=>{
	const res = await warrantyList({})
	if(res.data.code=="200"){
		baoxiuLists.value = res.data.data
		console.log("保修列表",baoxiuLists.value);
	}
}
// 当选择变化时触发
const bindLogisticsPickerChange = (e)=>{
	const index = parseInt(e.detail.value);
	trackName.value = logisticsCompanies.value[index].name;
}

// const baoxiuPickerChange = (e) => {
//   const index = parseInt(e.detail.value);
//   console.log(index);
//   console.log(baoxiuLists.value);
//   baoxiuname.value = baoxiuLists.value[index].name;
//   baoxiuId.value = baoxiuLists.value[index].id;
// };
// const onBusinessStartHoursChange = (event) => {
//   startTime.value = event.detail.value; // 获取用户选择的时间
//   console.log(startTime.value);
// };
// const onBusinessEndHoursChange = (event) => {
//   endTime.value = event.detail.value; // 
//   console.log(endTime.value);
// };
const getOwnOrder = async () => {
	const res = await ownOrder({
		uid: userInfo.value.id,
		identity: 2,
	})
	if (res.data.code == "200") {
		// console.log("订单列表", res);
		const allOrderLists = res.data.data
		productDetails.value = allOrderLists.find(order=>order.id==orderid.value) //下单详情
		console.log("订单详情productDetails",orderid.value,productDetails.value);
		const warrantyIds = String(productDetails.value.warrantyid).split(",");
		const warrantyTimes = productDetails.value.warrantytime?productDetails.value.warrantytime.split(","):"";
		
		// 然后，我们创建一个新的数组，其中包含所需格式的对象
		warranties.value = warrantyIds.map((id, index) => ({
		  warrantyid: parseInt(id, 10), // 将字符串形式的ID转换为整数
		  warrantytime: warrantyTimes[index]
		}));
		console.log("warranties",warranties.value);
		// if( productDetails.value.warranties.length>=1){
		// 	// const matchedItem = baoxiuLists.value.find(
		// 	//   (item) => item.id === productDetails.value.warrantyid
		// 	// );
		// 	// baoxiucontent.value = `${matchedItem.ruler}${productDetails.value.warrantytime}`
		// 	// console.log("报修内容",baoxiucontent.value);
		// }
		productid.value = productDetails.value.productid
		// getProductInfo(productid.value)
	}
}


const goback = ()=>{
	// uni.navigateBack()
	uni.navigateTo({
		url:"/pages/my/productOrder/index"
	})
}
const gofahuo = ()=>{
	isFahuo.value = true
}
const surefahuo = async()=>{
	console.log(userInfo.value.id,orderid.value);
	console.log(baoxiuItems.value);
	const warrantyid = baoxiuItems.value.map(item => item.baoxiuid).join(',');
	const warrantytime = baoxiuItems.value.map(item => `${item.startTime} 至 ${item.endTime}`).join(',');
	if(productDetails.value?.sendtype==2){  //送货上门
		if(!trackName.value || !trackNum.value){
			uni.showToast({
				title:"请填写快递信息",
				icon:"none"
			})
			return;
		}
	}
	console.log(warrantyid,warrantytime);
	// const formatWarrantyData = () => {
	//   return baoxiuItems.value.map(item => ({
	//     warrantyid: item.baoxiuid,       // 保留ID，属性名改为warrantyid
	//     warrantytime: `${item.startTime}-${item.endTime}` // 合并时间
	//   }));
	// };
	// const warrantyData = formatWarrantyData()
	// const validWarranties = warrantyData.filter(item => 
	//       item.warrantyid && item.warrantytime !== '-'
	// );
	const res = await sendProduct({
		shopid:userInfo.value.id,
		order_id:orderid.value,
		track_name:trackName.value,  //快递名称
		track_num:trackNum.value,  //快递单号
		warrantyid:warrantyid,
		warrantytime:warrantytime
	})
	if(res.data.code=="200"){
		console.log("发货成功",res);
		fahuosuccess.value = true
		uni.showToast({
		    title: '发货成功',
		    icon: 'success'
		  }); 
		  getOwnOrder()
		// 获取当前页面实例并调用刷新方法
		// const pages = getCurrentPages();
		// const currentPage = pages[pages.length - 1];
	 //  // console.log("currentPage",currentPage);
		// if (currentPage.$vm && currentPage.$vm.loadData) {
		// 	currentPage.$vm.loadData(); // 调用页面内的数据加载方法
		// }
	}
}
onLoad((options)=>{
	// productDetails.value = JSON.parse(decodeURIComponent(options.productDetails));
	// console.log('订单详情:', productDetails.value,productDetails.value.warrantyid, productDetails.value.warrantytime,productDetails.value.id);
	
	// shopid.value = productDetails.value.shopid
	// productid.value = productDetails.value.productid
	orderid.value = options.orderid
	// console.log("id",orderid.value,options);
	// console.log(orderid.value,"123",warranties.value);
})
onMounted(() => {
	getwarrantyList()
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
.fahuoxinxi{
	padding: 25rpx 25rpx 0 25rpx;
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
.goods_info,.fahuo{
	width: 100%;
	background-color: #fff;
	border-bottom: 20rpx solid #f0f0f0;
	padding: 25rpx;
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

.shou-zhi {
	padding: 10rpx 15rpx;
	color: #F3AC40;
	background-color: rgba(243, 172, 64, 0.2);
	text-align: center;
	border-radius: 10rpx;
}
.fa-item{
	padding: 15rpx 30rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	/* height: 60rpx; */
}
.fa-item .text{
	color: #333;
	font-size: 30rpx;
	width: 250rpx;
}
.fa-item view{
	font-size: 30rpx;
	color: #333;
}
.picker-field{
	display: flex;
	align-items: center;
}
.picker-field text{
	margin-right: 10rpx;
	font-size: 30rpx;
}
.surefa{
	/* padding: 15rpx 10rpx; */
	width: 500rpx;
	height: 80rpx;
	text-align: center;
	background-color: #F3AC40;
	color: #fff;
	box-sizing: border-box;
	border-radius: 40rpx;
	line-height: 80rpx;
	margin: auto;
	margin-top: 20rpx;
}
input{
	font-size: 30rpx;
	color: #333;
	text-align: right;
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
.baoxiu-fa{
	display: block !important;
}
.baoxiu-fa .baoxiu-title{
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 15rpx 0rpx;
}
.baoxiu-fa .baoxiu-title .right{
	color: #f3ac40;
	display: flex;
	align-items: center;
}
.baoxiu-fa .baoxiu-title .right text{
	color: #f3ac40;
	width: auto;
	margin-right: 8rpx;
}
.item-header,.baoxiu-time{
	display: flex;
	justify-content: space-between;
	align-items: center;
}
.baoxiuname{
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 20rpx;
}
.item-header{
	font-weight: 700;
	padding: 15rpx 0;
}
.baoxiu-time{
	
}
.baoxiu-time text{
	margin: 0 10rpx;
}
.picker{
	display: flex;
	align-items: center;
}
.baoxiu-item{
	margin: 15rpx;
	margin-bottom: 25rpx;
	background-color: #f9fafb;
	border-radius: 20rpx;
	font-size: 24rpx;
}
.baoxiuxiangmu{
	box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08); /* 阴影效果 */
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
	justify-content: space-between;
	align-items: center;
}
.baoxiu-content view{
	margin-bottom: 15rpx;
}
.ziqu{
	font-size: 30rpx;
}
</style>
