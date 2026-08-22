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
					    :maxCount="3"
						:previewImage="true"
					  ></up-upload>
					  
					  <!-- <image class="uploaded-image"  v-if="edit" :src="form.imageUrl"/> -->
				</view>
			</view>
		</view>
		<!-- 提交按钮 -->
		<view v-if="edit" class="save" @click="editche">确认编辑</view>
		<view v-if="edit" class="del btn" @click="delche">删除车辆</view>
		<view  v-if="!edit" class="save" @click="creatCheSuccess">保存</view>
	</view>
</template>

<script setup>
import { ref, onMounted} from 'vue';
import {onLoad} from "@dcloudio/uni-app"
import {baseimg,base,baseimage} from "../../../config/config"
import {createChe,showChe,deleteChe,editChe} from "../../../service/sys/let"

const shangInfo = ref()
const name = ref("")
const price = ref()
const overPrice = ref("")
const des = ref("")
const edit = ref(false)
const upSuccess = ref(false)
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
  fileList.value.splice(event.index, 1);
  imageUrl.value.splice(event.index, 1);
  if (fileList.value.length === 0) {
    upSuccess.value = false; // 如果没有上传图片，显示默认图片
  }
};
// 新增图片
const afterRead = async (event) => {
  // console.log(event.file);
  // form.value.imageUrl = event.file[0].url; // 保存上传的图片路径
  upSuccess.value = true; // 显示上传的图片
  // 当设置 mutiple 为 true 时, file 为数组格式，否则为对象格式
  let lists = [].concat(event.file);
  let fileListLen = fileList.value.length;
  lists.map((item) => {
    fileList.value.push({
      ...item,
      status: 'uploading',
      message: '上传中',
    });
  });
//并行上传所有文件
const uploadPromises = lists .map(list => uploadFilePromise(list.url));
const results = await Promise.all(uploadPromises);
// 更新 fileList 状态（成功）
results.forEach((result, index) => {
	const fileIndex = fileList.value.length - lists.length + index;
	fileList.value[fileIndex] = {
		...lists[index],
		status: 'success',
		message: '',
		url: `${baseimage}${result}`,
	 };
   //imgs.value.push(result); // 存储服务器返回的URL
 })
  // console.log(fileList.value);
};
// 上传文件到服务器
const uploadFilePromise = (url) => {
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: `${base.req.mapUrl}upimg`, // 示例接口地址
      filePath: url,
      name: 'img',
      formData: {
        uid: shangInfo.value.id,
      },
      success: (res) => {
		// console.log(res);
		imageUrl.value.push(res.data)
        setTimeout(() => {
          resolve(res.data);
        }, 1000);
      },
      fail: (err) => {
        reject(err);
      },
    });
  });
};
// 提交表单
const creatCheSuccess = async() => {
  if (!name.value || !cateId.value || !price.value || !des.value ) {
    uni.showToast({
      title: '请填写完整信息',
      icon: 'none',
    });
    return;
  }else{
  	  if(cateId.value=="月租"){
  		  overPrice.value=`${price.value}/月`
  	  }else if(cateId.value=="周租"){
  		  overPrice.value=`${price.value}/周`
  	  }else if(cateId.value=="日租"){
  		  overPrice.value=`${price.value}/天`
  	  }
  }
  
  if (!imageUrl.value.length) {
    uni.showToast({
      title: '请上传至少一张车辆图片',
      icon: 'none',
    });
    return;
  }
  const res = await createChe({
  	shopid:shangInfo.value.id,
  	name:name.value,
  	des:des.value,
  	img:imageUrl.value,
  	price:overPrice.value,
  })
  // console.log(res);
  if(res.data.code == "200"){
  	  uni.showToast({
  		title: '发布车辆成功',
  		icon: 'success',
  	  });
  	  setTimeout(() => {
  		uni.redirectTo({ 
  			url: '/pages/my/publish/zupublish' ,
  		}); 
  	  }, 1000);
  }else{
  	  uni.showToast({
  		title: res.data.msg || '添加车辆失败，请重试',
  		icon: 'none',
  	  });
  }
};
// 编辑时反显
const getCycleInfo = async()=>{
	const res = await showChe({
		letid:letid.value,
	})
	// console.log(res);
	if(res.data.code === "200"){
		const letInfo = res.data.data
		// console.log(letInfo);
		upSuccess.value = true
		// console.log(brands.value[parseInt( cheInfo.brandid , 10) - 1]);
		name.value = letInfo.name
		const match = letInfo.price.match(/^(\d+)(?:\/(月|周|天))?$/);
		if (match) {
		    price.value = match[1]; // 提取价格
		    const unit = match[2]; // 提取单位
			 // 根据单位设置 cateId
			switch (unit) {
			  case '月':
				cateId.value = '月租';
				break;
			  case '周':
				cateId.value = '周租';
				break;
			  case '天':
				cateId.value = '日租';
				break;
			  default:
				cateId.value = ''; // 如果没有单位，默认清空
			}
		}
		des.value = letInfo.des
		// imageUrl.value = letInfo.img
		// const startIndex = letInfo.img.indexOf("qxb");
		// imageUrl.value = startIndex !== -1 ? letInfo.img.substring(startIndex) : "";
		const result = letInfo.img.map(url => {
		   const parts = url.split('qxb'); // 以"qxb"为分隔符拆分
		   return 'qxb' + parts[1]; // 重新组合"qxb"和后面的部分
		});
		imageUrl.value = result;
		// 更新 fileList
		fileList.value = letInfo.img.map(item => ({ url: item }));
	}
	// console.log(fileList.value);
}
const editche = async()=>{
	if (!name.value || !cateId.value || !price.value || !des.value) {
	  uni.showToast({
	    title: '请填写完整信息',
	    icon: 'none',
	  });
	  return;
	}else{
		  if(cateId.value=="月租"){
			  overPrice.value=`${price.value}/月`
		  }else if(cateId.value=="周租"){
			  overPrice.value=`${price.value}/周`
		  }else if(cateId.value=="日租"){
			  overPrice.value=`${price.value}/天`
		  }
	}
	if (!imageUrl.value ) {
	  uni.showToast({
	    title: '请上传车辆图片',
	    icon: 'none',
	  });
	  return;
	}
	const res = await editChe({
		letid:letid.value,
		name:name.value,
		des:des.value,
		img:imageUrl.value,
		price:overPrice.value,
	})
	if(res.data.code == "200"){
		// console.log(res);
		  uni.showToast({
			title: '编辑车辆成功',
			icon: 'success',
		  });
		  setTimeout(() => {
			uni.redirectTo({ 
				url: '/pages/my/publish/zupublish' ,
			}); 
		  }, 1000);
	}else{
		 // 登录失败，提示错误信息
		  uni.showToast({
			title: res.data.msg || '编辑车辆失败，请重试',
			icon: 'none',
		  });
	}
}
const delche = async()=>{
	const res = await deleteChe({
		letid:letid.value,
	})
	if(res.data.code == "200"){
		  uni.showToast({
			title: '删除车辆成功',
			icon: 'success',
		  });
		  setTimeout(() => {
			uni.redirectTo({ 
				url: '/pages/my/publish/zupublish' ,
			}); 
		  }, 1000);
	}else{
		 // 登录失败，提示错误信息
		  uni.showToast({
			title: res.data.msg || '删除车辆失败，请重试',
			icon: 'none',
		  });
	}
}
onLoad((options)=> {
	edit.value = options.edit === "true"; // 转换为布尔值
	letid.value = options.letid
})
onMounted(()=>{
	try{
		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
		if(userInfoStr){
			// 将字符串解析为对象
			shangInfo.value = JSON.parse(userInfoStr);
		}else{
			shangInfo.value = null
		}
		// console.log("用户信息",shangInfo.value);
		if(shangInfo.value && edit.value){
			getCycleInfo()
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
	height: 350rpx;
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
	height: 200rpx;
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
}
.select{
	font-size: 28rpx;
	color: #333;
}
</style>
