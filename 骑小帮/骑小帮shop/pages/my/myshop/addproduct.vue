<template>
	<view class="container">
		<view class="whiteBox" :style="{height: whiteHeight + 'px'}"></view>
		<view class="title" :style="{height:titleHeight + 'px'}">
			<up-icon class="goback" size="24" color="#333" name="arrow-left" @click="goback"></up-icon>
			<text>新增商品</text>
		</view>
		<view class="content">
			<view class="add">
				<view class="add-title">
					<view class="left">基本信息</view>
				</view>
				<view class="item">
					<text class="label">品牌</text>
					<picker class="" mode="selector" :value="brandType" :range="brands"  :range-key="'name'" @change="handleBrandsChange">
					  <view class="picker-field">
					    <text class="chooseedu" :style="{ color: choosePinpaiText === '请选择品牌' ? '#999' : '#333' }">{{ choosePinpaiText}}</text>
					    <image :src="`${baseimg}/more.png`" mode=""></image>
					  </view>
					</picker>
				</view>
				<view class="item">
					<text class="label">商品名称</text>
					<input class="change"  v-model="name"  type="text" placeholder="请输入商品名称" placeholder-style="font-size: 28rpx; color: #999999;"/>
				</view>
				<view class="item text">
					<text class="label text-content">描述</text>
					<textarea name="" id="" cols="30" rows="1" v-model="des" placeholder="请对商品进行描述" placeholder-style="font-size: 28rpx; color: #999999;">
					</textarea>
				</view>
				<view class="up-img">
					  <text class="label un-imgtext">上传商品图片</text>
					  <up-upload
						  class="uploaded-image"
						  width="85"
						  height="85"
						  :fileList="fileList1"
						  @afterRead="afterRead1"
						  @delete="deletePic1"
						  name="faceImg"
						  multiple
						  :maxCount="8"
						  uploadIcon="plus"
						  imageMode="aspectFill"
						  :previewImage="true"
						></up-upload>
				</view>
			</view>
			<view class="guige">
				<view class="guige-title">
					<view class="left">商品规格</view>
					<view class="right" @click="addGuige">添加规格</view>
				</view>
				<view class="addguige" v-for="(spec, index) in sku" :key="index">
					<view class="guigeNumDel">
						<view class="guigenum">规格{{index+1}}</view>
						<view class="right" v-if="index" @click="delGuige(index)">删除规格</view>
					</view>
					<view class="item">
						<text class="label">规格名称</text>
						<input class="change"  v-model="spec.name"  type="text" placeholder="请输入规格名称" placeholder-style="font-size: 28rpx; color: #999999;"/>
					</view>
					<view class="item">
						<text class="label">价钱</text>
						<input class="change"  v-model.trim="spec.price"  type="text" placeholder="请输入价格" placeholder-style="font-size: 28rpx; color: #999999;"/>
					</view>
					<view class="item">
						<text class="label">数量</text>
						<input class="change"  v-model.trim="spec.count"  type="text" placeholder="请输入库存数量" placeholder-style="font-size: 28rpx; color: #999999;"/>
					</view>
					<view class="item">
						<text class="label">方式</text>
						<up-radio-group size=12 v-model="spec.type" @change="groupChange" placement="row">
						    <up-radio :customStyle="{marginBottom: '8px',marginRight: '8px'}" v-for="(item, index) in skuTypes"
						      :key="index"
						      :label="item.name"
						      :name="item.type"
						      @change="radioChange"
							  labelSize="12px"
							  labelColor="#333"
							  activeColor="#F3AC40"
						    >
						    </up-radio>
						</up-radio-group>
						<!--  iconSize="50px"
							  labelSize="10px"
							  labelColor="#333" -->
					</view>
					<view class="">
						<text class="label un-imgtext">上传该规格图片</text>
						<up-upload
							  class="uploaded-image"
							  width="50"
							  height="50"
							   :fileList="spec.fileList"
							  @afterRead="(event) => afterRead2(event, index)" 
							  @delete="(event) => deletePic2(event, index)"
							  name="skuImg"
							  multiple
							  :maxCount="1"
							  :previewFullImage="true"
							  uploadIcon="plus"
							  imageMode="aspectFill"
							  :previewImage="true"
							></up-upload>
					</view>
				</view>
			</view>
			
			<view v-if="!edit" class="add-goods" :class="{ 'add-goods-disabled': submitting }" @click="addproduct">{{ submitting ? '提交中...' : '确认添加' }}</view>
			<view v-if="edit" class="add-goods" @click="editproduct">确认编辑</view>
			<view v-if="edit" class="add-goods" @click="delproduct">下架</view>
			<view v-if="edit" class="add-goods delete-goods" @click="deleteProduct">删除商品</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { onLoad } from "@dcloudio/uni-app"; 
import {baseimg,base,baseimage} from "../../../config/config"
import {shopBrand} from "../../../service/sys/shop"
import customNavBar  from '../../../navbar/customNavBar';
import {productCreat,productInfo,productEdit,productDown,productDelete,deleteSku,addSku} from "../../../service/sys/product"

const userInfo = ref(null)
const brands = ref([])
const brandid = ref()
const brandType = ref(0)  //索引值
const choosePinpaiText = ref("请选择品牌")
const name = ref('')
const des = ref('')
const faceImgs = ref([])
const fileList1 = ref([]);
const edit= ref(false)
const submitting = ref(false)
const productid = ref()
const goodsInfo = ref()
const {titleHeight,whiteHeight} = customNavBar()

const parseUserInfo = () => {
	const userInfoData = uni.getStorageSync('userInfo')
	if (!userInfoData) return null
	if (typeof userInfoData === 'object') return userInfoData
	try {
		return JSON.parse(userInfoData)
	} catch (error) {
		console.error('商家信息解析失败', error)
		return null
	}
}

const hasUploadingImages = () => {
	if (fileList1.value.some(item => item.status === 'uploading')) return true
	return sku.value.some(item => item.fileList?.some(file => file.status === 'uploading'))
}

const hasFailedImages = () => {
	if (fileList1.value.some(item => item.status === 'failed')) return true
	return sku.value.some(item => item.fileList?.some(file => file.status === 'failed'))
}
const skuTypes = ref([
	{
	    name: '自提',
	    disabled: false,
		type:1
	},
	{
	    name: '送货上门',
	    disabled: false,
		type:2
	},
])
const sku = ref([
	{
		name:"",
		img:"",
		price:"",
		count:"",
		type:1,
		fileList:[]
	}
])
// 获取品牌列表
const getbrands = async()=>{
	const res = await shopBrand({})
	if(res.data.code == "200"){
		console.log("brands",res.data.data);
		brands.value = res.data.data
		if(edit.value){
			getproductInfo()
		}
	}
}
const handleBrandsChange = (e)=>{
	brandType.value = parseInt(e.detail.value)
	choosePinpaiText.value  =  brands.value[brandType.value].name;
	// console.log("选择品牌",brandType.value);
	brandid.value = brands.value[brandType.value].id
}
const groupChange = (n) => {
  // console.log('groupChange', n);
  sku.value.type = n
};

const radioChange = (n) => {
  // console.log('radioChange', n);
  sku.value.type = n
};
// 删除图片
const deletePic1 = (event) => {
  fileList1.value.splice(event.index, 1);
  faceImgs.value.splice(event.index, 1)
};
const deletePic2 = (event,index) => {
  sku.value[index].fileList.splice(event.index, 1)
  sku.value[index].img=""
};
// 新增图片
const afterRead1 = async (event) => {
	const lists = [].concat(event.file)
	const startIndex = fileList1.value.length
	lists.forEach(item => {
		fileList1.value.push({
			...item,
			status: 'uploading',
			message: '上传中',
		})
	})
	try {
		const results = await Promise.all(lists.map(item => uploadFilePromise(item.url, "faceimg")))
		results.forEach((result, index) => {
			faceImgs.value.push(result)
			fileList1.value[startIndex + index] = {
				...lists[index],
				status: 'success',
				message: '',
				url: `${baseimage}${result}`,
			}
		})
	} catch (error) {
		console.error('商品图片上传失败', error)
		lists.forEach((item, index) => {
			fileList1.value[startIndex + index] = {
				...item,
				status: 'failed',
				message: '上传失败',
			}
		})
		uni.showToast({ title: '商品图片上传失败，请删除后重试', icon: 'none' })
	}
}
// 新增图片
const afterRead2 = async (event,index) => {
	const lists = [].concat(event.file)
	let fileListLen = sku.value[index].fileList.length
	lists.forEach(item => {
		sku.value[index].fileList.push({
			...item,
			status: 'uploading',
			message: '上传中',
		})
	})
	try {
		for (let i = 0; i < lists.length; i++) {
			const result = await uploadFilePromise(lists[i].url,"skuimg",index)
			const item = sku.value[index].fileList[fileListLen]
			sku.value[index].fileList.splice(fileListLen, 1, {
				...item,
				status: 'success',
				message: '',
				url: `${baseimage}${result}`,
			})
			fileListLen++
		}
	} catch (error) {
		console.error('规格图片上传失败', error)
		const failedIndex = Math.min(fileListLen, sku.value[index].fileList.length - 1)
		if (failedIndex >= 0) {
			sku.value[index].fileList[failedIndex] = {
				...sku.value[index].fileList[failedIndex],
				status: 'failed',
				message: '上传失败',
			}
		}
		uni.showToast({ title: '规格图片上传失败，请删除后重试', icon: 'none' })
	}
}
// 上传文件到服务器
const uploadFilePromise = (url,whitch,index) => {
	return new Promise((resolve, reject) => {
		uni.uploadFile({
			url: `${base.req.mapUrl}upimg`,
			filePath: url,
			name: 'img',
			formData: {
				uid: userInfo.value.id,
			},
			success: (res) => {
				if (res.statusCode < 200 || res.statusCode >= 300 || !res.data) {
					reject(new Error('图片上传接口返回异常'))
					return
				}
				if(whitch==="skuimg"){
					sku.value[index].img = res.data
				}
				resolve(res.data)
			},
			fail: reject,
		})
	})
}
const addGuige = async()=>{
	sku.value.push({
		name:"",
		img:"",
		price:"",
		count:"",
		type:1,
		fileList:[],
		skuid: null
	})
}
const delGuige = async(index)=>{
	const item = sku.value[index];
	if (item.skuid) {
	    // 如果规格有 skuid，说明是已有规格，标记为删除
	    // item.isDeleted = true;
		sku.value.splice(index, 1); // 直接修改原数组
		editDelGuige(item)
	  } else {
	    // 如果规格没有 skuid，直接从数组中移除
	    sku.value.splice(index, 1); // 删除指定索引的元素
	  }
	 // sku.value = sku.value.splice(index, 1); // 删除指定索引的元素
	 console.log(sku.value);
}
const goback = () => {
	uni.navigateBack({
		fail: () => {
			uni.redirectTo({ url: "/pages/my/myshop/index" })
		}
	})
}
// 编辑时反显
const getproductInfo = async()=>{
	const res = await productInfo({
		productid:productid.value,
	})
	// console.log(res);
	if(res.data.code === "200"){
		goodsInfo.value = res.data.data
		console.log("编辑时反显",goodsInfo.value);
		name.value = goodsInfo.value.name;
		brandType.value =  brands.value.findIndex((brand) => brand.id === goodsInfo.value.brandid);
		choosePinpaiText.value  =  brands.value[brandType.value].name;
		des.value = goodsInfo.value.des;
		fileList1.value = goodsInfo.value.face_imgs.map(url => ({ url }));
		const result = goodsInfo.value.face_imgs.map(url => {
		   const parts = url.split('qxb'); // 以"qxb"为分隔符拆分
		   return 'qxb' + parts[1]; // 重新组合"qxb"和后面的部分
		});
		faceImgs.value = result;
		sku.value = goodsInfo.value.sku.map(item => {
		  const startIndex = item.small_img.indexOf("qxb");
		  return {
		    count: item.count,
		    name: item.name,
		    price: item.price,
		    type: item.type,
		    img: startIndex !== -1 ? item.small_img.substring(startIndex) : "",
		    fileList: [{ url: item.small_img }],
		    skuid: item.id
		  }
		})
	}
}
const editAddGuige = async(sku)=>{
	const res = await addSku({
		shopid:userInfo.value.id,
		productid:productid.value,
		sku_name:sku.sku_name,
		small_img:sku.small_img,
		price: sku.price,
		count: sku.count,
		type: sku.type,
	})
	if(res.data.code=="200"){
		console.log("添加sku成功",res);
	}
}
const editDelGuige = async(sku)=>{
	const res = await deleteSku({
		shopid:userInfo.value.id,
		productid:productid.value,
		skuid:sku.skuid
	})
	if(res.data.code=="200"){
		console.log("删除sku成功",res);
	}
}
// 分离新旧sku
const separateSkus = () => {
	  return sku.value.reduce((acc, item) => {
	    const skuData = {
	      sku_name: item.name,
	      small_img: item.img,
	      price: item.price,
	      count: item.count,
	      type: item.type
	    };
	    if (item.skuid) {
	      acc.existingSkus.push({ ...skuData, skuid: item.skuid });
	    } else {
	      acc.newSkus.push(skuData);
	    }
	    return acc;
	  }, { newSkus: [], existingSkus: [] });
	};
// 编辑
const editproduct =async()=>{
	console.log("sku.value",sku.value);
	// 1. 分离新旧规格
	const { newSkus, existingSkus } = separateSkus();
	
	console.log(choosePinpaiText.value,name.value,des.value,faceImgs.value.length,existingSkus.length,existingSkus);
	console.log(!existingSkus.length || !newSkus.length);
	console.log(existingSkus.some((item) => !Object.values(item).every(Boolean)) || newSkus.some((item) => !Object.values(item).every(Boolean)));
	if(!choosePinpaiText.value || !name.value || !des.value || !faceImgs.value.length || (!existingSkus.length && !newSkus.length)){
		uni.showToast({
			title:"请填写完整信息",
			icon:'none'
		})
		return;
	}
	console.log(existingSkus,newSkus);
	if (
	  (existingSkus.length >= 1 && existingSkus.some((item) => !Object.values(item).every(Boolean))) ||
	  (newSkus.length >= 1 && newSkus.some((item) => !Object.values(item).every(Boolean)))
	) {
	  uni.showToast({
	    title: "请将规格信息填写完整",
	    icon: 'none'
	  });
	  return;
	}
	console.log("newSkus",newSkus);
	const promises = newSkus.map((sku) => editAddGuige(sku));
	await Promise.all(promises);
	console.log(newSkus,existingSkus);
	if(!brandid.value){
		brandid.value = brands.value.find((brand) => brand.name === choosePinpaiText.value)?.id;
	}
	console.log("existingSkus",existingSkus);
	console.log(brandid.value,productid.value,name.value,des.value);
	const res = await productEdit({
		shopid:userInfo.value.id,
		brandid:brandid.value,
		productid:productid.value,
		name:name.value,
		des:des.value,
		face_imgs:faceImgs.value,
		sku:existingSkus,
		sale:1
	})
	if(res.data.code == "200"){
		// console.log(res);
		  uni.showToast({
			title: '编辑成功',
			icon: 'success',
		  });
		  setTimeout(() => {
			uni.redirectTo({ 
				url:"/pages/my/myshop/index"
			}); 
		  }, 1000);
	}else{
		 // 登录失败，提示错误信息
		  uni.showToast({
			title: res.data.msg || '编辑失败，请重试',
			icon: 'none',
		  });
	}
}
// 下架商品
const delproduct = async()=>{
	const res = await productDown({
		shopid:userInfo.value.id,
		productid:productid.value
	})
	if(res.data.code == "200"){
		// console.log(productid);
		// console.log(res);
		  uni.showToast({
			title: '已下架',
			icon: 'success',
		  });
		  setTimeout(() => {
			uni.redirectTo({ 
				url:"/pages/my/myshop/index"
			}); 
		  }, 1000);
	}else{
		 // 登录失败，提示错误信息
		  uni.showToast({
			title: res.data.msg || '下架失败，请重试',
			icon: 'none',
		  });
	}
}
// 删除商品
const deleteProduct = async() => {
	uni.showModal({
		title: '确认删除商品',
		content: '删除后不可恢复，确定要删除该商品吗？',
		confirmText: '删除',
		confirmColor: '#ff4d4f',
		success: async(res) => {
			if (!res.confirm) return;
			const result = await productDelete({
				shopid:userInfo.value.id,
				productid:productid.value
			})
			if(result.data.code == "200"){
				uni.showToast({
					title: '删除成功',
					icon: 'success',
				});
				setTimeout(() => {
					uni.redirectTo({ 
						url:"/pages/my/myshop/index"
					}); 
				}, 1000);
			}else{
				uni.showToast({
					title: result.data.msg || '删除失败，请重试',
					icon: 'none',
				});
			}
		}
	})
}
// 新增商品
const addproduct = async() => {
	if(submitting.value) return
	if (!userInfo.value?.id) {
		uni.showToast({ title: '未获取到商家信息，请重新登录后再试', icon: 'none' })
		return
	}
	if (hasUploadingImages()) {
		uni.showToast({ title: '图片正在上传，请稍候', icon: 'none' })
		return
	}
	if (hasFailedImages()) {
		uni.showToast({ title: '存在上传失败的图片，请删除后重试', icon: 'none' })
		return
	}
	const newItems = sku.value.map(item => ({
		sku_name: String(item.name || '').trim(),
		small_img: item.img,
		price: item.price,
		count: item.count,
		type: item.type
	}))
	if(!brandid.value || !name.value.trim() || !des.value.trim() || !faceImgs.value.length || !newItems.length || newItems.some(item => !Object.values(item).every(value => value !== '' && value !== null && value !== undefined))){
		uni.showToast({
			title:"请填写完整信息",
			icon:'none'
		})
		return
	}

	submitting.value = true
	let created = false
	try {
		const res = await productCreat({
			shopid:userInfo.value.id,
			brandid:brandid.value,
			name:name.value.trim(),
			des:des.value.trim(),
			face_imgs:faceImgs.value,
			sku:newItems,
		})
		if(String(res.data?.code) === "200"){
			created = true
			uni.showToast({
				title:"添加成功",
				icon:'success'
			})
			setTimeout(() => {
				uni.navigateBack({
					fail: () => {
						uni.redirectTo({ url: "/pages/my/myshop/index" })
					}
				})
			}, 800)
		}else{
			uni.showToast({
				title:res.data?.msg || "添加失败，请重试",
				icon:'none'
			})
		}
	} catch (error) {
		console.error("添加商品失败:", error)
		uni.showToast({
			title:error?.msg || error?.message || "网络异常，请重试",
			icon:'none'
		})
	} finally {
		if (!created) submitting.value = false
	}
}
onMounted(() => {
	userInfo.value = parseUserInfo()
	if(userInfo.value?.id){
		getbrands()
	}else {
		uni.showToast({ title: '未获取到商家信息，请重新登录后再试', icon: 'none' })
	}
})
onLoad((options)=> {
	edit.value = options.edit === "true"; // 转换为布尔值
	productid.value = parseInt(options.productid)
	console.log(productid.value);
})
</script>

<style scoped>
.container{
	background-color: #F6F6F6;
	box-sizing: border-box;
	min-height: 100vh; /* 最小高度为视口高度 */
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
picker {
  flex: 1;
  font-size: 28rpx;
  height: 40rpx;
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
.add,.guige{
	width: 686rpx;
	background: #FFFFFF;
	padding:24rpx;
	padding-bottom: 40rpx;
	box-sizing: border-box;
	border-radius: 24rpx 24rpx 24rpx 24rpx;	
}
.item{
	padding: 24rpx 24rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	position: relative;
	background-color: #fff;
	border-bottom: 1px solid rgba(0,0,0,0.1);
}
.item.text{
	display: block;
}
.item.text .text-content{
	margin-bottom: 24rpx;
}
.item.text textarea{
	 font-size: 28rpx;
	 height: 200rpx;
	 color: #333;
}
.change{
   font-size: 28rpx;
   text-align: right;
   width: 450rpx;
} 
.item .label{
	font-size: 28rpx;
	color: #333333;
	width:190rpx ;
	margin-right: 64rpx;
}
.label{
	display: block;
	font-size: 28rpx;
	color: #333333;
	width: 300rpx;
}
.label.un-imgtext{
	margin: 20rpx 0;
}
.guige{
	margin-top: 40rpx;
	padding-top:24rpx;
	box-sizing: border-box;
}
.guige .guige-title{
	display: flex;
	justify-content: space-between;
	font-size: 36rpx;
	color: #333;
}
.guige .guige-title .right{
	color: #F3AC40;
}
.addguige{
	margin-bottom: 20px;
	/* border-bottom: 10px solid #F6F6F6; */
}
.addguige .guigenum{
	font-size: 30rpx;
	color: #333;
	margin: 10px 0;
}
.guigeNumDel{
	display: flex;
	justify-content: space-between;
	align-items: center;
}
.guigeNumDel .right{
	font-size: 30rpx;
	color: #f00;
	padding: 12rpx;
	border: 1px solid #f00;
}
.add-goods{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 92rpx;
	text-align: center;
	margin: auto;
	margin-top: 30rpx;
} 
.add-goods-disabled{
	opacity: 0.6;
}
.add-goods:last-child{
	margin-bottom: 80rpx;
}
.delete-goods{
	background: #ff4d4f;
}
</style>
