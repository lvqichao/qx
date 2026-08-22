<template>
  <view class="container">
	<view class="status-banner pending" v-if="isPending">
		资料已提交，正在审核，请耐心等待
	</view>
	<view class="status-banner success" v-else-if="isApproved">
		您已通过认证
	</view>
    <view class="info" v-if="!isPending && !isApproved">
    	<!-- 店铺名称 -->
    	<view class="section">
    	  <text class="section-title">店铺名称</text>
    	  <input v-model="form.shopname" placeholder="请输入店铺名称" placeholder-style="font-size: 28rpx;color: #999999;"/>
    	</view>
    	
    	<!-- 店铺电话 -->
    	<view class="section">
    	  <text class="section-title">店铺电话</text>
    	  <input v-model="form.contact_phone" type="number" placeholder="请输入店铺联系电话" placeholder-style="font-size: 28rpx;color: #999999;"/>
    	</view>
    	
    	<!-- 营业时间 -->
    	<view class="section">
    	  <text class="section-title">营业起始时间</text>
    	  <picker mode="time" :value="startTime" @change="onBusinessStartHoursChange">
    	    <view class="picker" :style="{ color: startTime ? '#333' : '#999' , fontSize: '28rpx' }">
    	      {{ startTime || '营业起始时间' }}<image class="choose-pinpai" :src="`${baseimg}/gomore2.png`"></image>
    	    </view>
    	  </picker>
    	</view>
		<view class="section">
		  <text class="section-title">营业结束时间</text>
		  <picker mode="time" :value="endTime" @change="onBusinessEndHoursChange">
		    <view class="picker" :style="{ color: endTime ? '#333' : '#999' , fontSize: '28rpx' }">
		      {{ endTime || '营业结束时间' }}<image class="choose-pinpai" :src="`${baseimg}/gomore2.png`"></image>
		    </view>
		  </picker>
		</view>
    	
    	<!-- 服务标签 -->
    	<view class="section fuwubiaoqian">
    	  <text class="section-title">服务标签</text>
    	  <view class="services">
    	  	<view class="service-item" v-for="(item,index) in shoptags" :key="index"  @click="chooseService(item)">
    	  		<image v-if="form.tagid.includes(item.id)" :src="`${baseimg}/yes.png`" mode="aspectFit"></image>
    	  		<image v-if="!(form.tagid.includes(item.id))" :src="`${baseimg}/no.png`" mode="aspectFit"></image>
    			<text>{{item.name}}</text>
    	  	</view>
    	  </view>
    	</view>
    	
    	 <!-- 地址 -->
		 <!-- <c-city :show="isShow" @confirm="pickerFun"  @cancel="closePicker"></c-city> -->
		 <!-- @click="showPicker" -->
    	<!-- <view class="section"  @click="chooseaddress">
    		<text class="section-title">地区</text>
    		<view class="chooseaddr">
    			<view class="change" :style="{ color: choosecity ? '#333' : '#999', fontSize: '28rpx' }">
    				{{choosecity ? choosecity : "请选择地区"}}
    			</view>
    			<image class="choose-pinpai" :src="`${baseimg}/gomore2.png`"></image>
    		</view>
		</view> -->
		
		<!-- 详细地址 -->
		<view class="section"  @click="chooseaddress">
		  <text class="section-title">地址</text>
		  <view class="picker" :style="{ color: selectedAddress ? '#333' : '#999' , fontSize: '28rpx' }">
		    <text class="chooseaddr">{{selectedAddress ? selectedAddress :"请选择工作地址"}}</text>
			<image  v-if="!selectedAddress" class="choose-pinpai" :src="`${baseimg}/gomore2.png`"></image>
		  </view>
		</view>
		<!-- <ly-map ref="map" map-key="天地图key"/> -->
		
		<view class="shen-zheng">
			<!-- 上传图片 -->
			  <view class="button">
				  <image class="jiahao" v-if="sfz" :src="`${baseimg}/zheng.png`" mode=""></image>
				  <up-upload
				    class="shen-img"
				    :class="{'z-op':!sfz}"
				    width="215"
				    height="130"
				    :fileList="fileList1"
				    @afterRead="afterRead1"
				    @delete="deletePic1"
				    name="1"
				    multiple
				    :maxCount="1"
					:previewImage="true"
				  ></up-upload>
			</view>
			<text class="label">点击上传身份证人像面</text>
		</view>
		<view class="shen-fan">
			<!-- 上传图片 -->
			  <view class="button">
				  <image class="jiahao" v-if="sff" :src="`${baseimg}/fan.png`" mode=""></image>
				  <up-upload
				    class="shen-img"
				    :class="{'z-op':!sff}"
				    width="215"
				    height="130"
				    :fileList="fileList2"
				    @afterRead="afterRead2"
				    @delete="deletePic2"
				    name="2"
				    multiple
				    :maxCount="1"
					:previewImage="true"
				  ></up-upload>
			</view>
			<text class="label">点击上传身份证国徽面</text>
		</view>
    	
    	<!-- 法人姓名 -->
    	<view class="section">
    	  <text class="section-title">法人姓名</text>
    	  <input v-model="form.personname" placeholder="请输入法人姓名" placeholder-style="font-size: 28rpx;color: #999999;"/>
    	</view>
    	
    	<!-- 法人电话 -->
    	<view class="section">
    	  <text class="section-title">法人电话</text>
    	  <input v-model="form.personphone" placeholder="请输入法人电话" placeholder-style="font-size: 28rpx;color: #999999;"/>
    	</view>
    	
    	<!-- 法人身份证号 -->
    	<view class="section">
    	  <text class="section-title">法人身份证号</text>
    	  <input v-model="form.personnumber" placeholder="请输入法人身份证号" placeholder-style="font-size: 28rpx;color: #999999;"/>
    	</view>
		
		<view class="up-img">
			<text class="label">营业执照照片</text>
			<!-- 上传图片 -->
			  <view class="button-ti">
				  <view class="center" v-if="yyzz">
				  	<image class="jiahao":src="`${baseimg}/add.png`" mode=""></image>
				  	<view class="">选择图片</view>
				  </view>
				 <up-upload
				   class="uploaded-image"
				   :class="{'z-op': !yyzz}"
				   width="92"
				   height="92"
				   :fileList="fileList3"
				   @afterRead="afterRead3"
				   @delete="deletePic3"
				   name="3"
				   multiple
				   :maxCount="1"
				   :previewImage="true"
				 ></up-upload>
			</view>
		</view>
		
		<view class="up-img">
			<text class="label">店铺logo(将作为店铺展示的首图)</text>
			<!-- 上传图片 -->
			  <view class="button-ti">
				  <view class="center" v-if="logo">
				  	<image class="jiahao" :src="`${baseimg}/add.png`" mode=""></image>
				  	<view class="">选择图片</view>
				  </view>
				  <up-upload
				    class="uploaded-image"
				    :class="{'z-op': !logo}"
				    width="92"
				    height="92"
				    :fileList="fileList4"
				    @afterRead="afterRead4"
				    @delete="deletePic4"
				    name="4"
				    multiple
				    :maxCount="1"
					:previewImage="true"
				  ></up-upload>
			</view>
		</view>
		<view class="area-3">
			<label>
				<up-checkbox
				        :customStyle="{marginBottom: '8px'}"
				        label=""
				        name="agree"
				        usedAlone
				        v-model:checked="aloneChecked"
						shape="circle"
						activeColor="#F3AC40"
						iconSize="13px"
						size="15px"
						 @change="checkboxChange"
				    >
					 </up-checkbox>
				我已阅读并同意
				<text class="read"><text @click="toservicexieyi">《商家入驻合同》</text></text>
			</label>
		</view>
		<!-- 提交按钮 -->
		<view class="lijixiadan" :class="{ disabled: !canSubmit }" @click="submitForm">申请入驻</view>
    </view>
	<view class="info" v-else>
		<view class="pending-tip" v-if="isPending">资料审核中，审核通过后将自动生效</view>
		<!-- 店铺名称 -->
		<view class="section">
		  <text class="section-title">店铺名称</text>
		  <text>{{shopInfoMsg.shop_name}}</text>
		</view>
		<!-- 店铺电话 -->
		<view class="section">
		  <text class="section-title">店铺电话</text>
		  <text>{{shopInfoMsg.contact_phone}}</text>
		</view>
		<!-- 营业时间 -->
		<view class="section">
		  <text class="section-title">营业时间</text>
		  <text>{{shopInfoMsg.service_time}}</text>
		</view>
		<!-- 服务标签 -->
		<view class="section fuwubiaoqian">
		  <text class="section-title">服务标签</text>
		  <view class="services">
		  	<view class="service-item" v-for="(item,index) in shopInfoMsg.tag" :key="index">
				<text>{{item}}</text>
		  	</view>
		  </view>
		</view>
		<!-- 详细地址 -->
		<view class="section">
		  <text class="section-title">详细地址</text>
		  <text>{{shopInfoMsg.city}}{{shopInfoMsg.place}}</text>
		</view>
		<view class="up-img">
			<text class="label">店铺logo(将作为店铺展示的首图)</text>
			<!-- 上传图片 -->
			  <view class="button-ti">
				  <view class="center">
				  	<image class="jiahao" :src="shopInfoMsg.logo_img" mode="" style="width: 100%;height: 100%;"></image>
				  </view>
			</view>
		</view>
	
	</view>
  </view>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import {onLoad} from "@dcloudio/uni-app"
import {shopAuth,shopTag,shopInfo} from "../../service/sys/shop"
import {baseimg,base,baseimage} from "../../config/config"

const userInfo = ref()
const shoptags = ref()
const sfz = ref(true)
const sff = ref(true)
const yyzz = ref(true)
const logo = ref(true)
const service =ref(["电动车维修","摩托车维修","道路救援","预约维修","充电","二手车收售"])
const startTime = ref()
const endTime = ref()
const selectedAddress = ref("")
const aloneChecked = ref(false)
const isPending = computed(() => userInfo.value?.state === 1)
const isApproved = computed(() => userInfo.value?.state === 2)
const canSubmit = computed(() => !isPending.value && !isApproved.value)
// 表单数据
const form = ref({
  shopname: '', // 店铺名称
  contact_phone: '', // 店铺电话
  service_time: '', // 营业时间
  tagid:"", //商家标签
  city:"",
  place:"",
  longitude:"",
  latitude:"",
  personname: '', // 法人姓名
  personphone: '', // 法人电话
  personnumber: '', // 法人身份证号
  sfz_face:"",
  sfz_back:"",
  yyzz_img:"",
  logo_img:""
});
// 营业时间选择事件
const onBusinessStartHoursChange = (event) => {
  startTime.value = event.detail.value; // 获取用户选择的时间
  console.log(startTime.value);
};
const onBusinessEndHoursChange = (event) => {
  endTime.value = event.detail.value; // 获取用户选择的时间
  console.log(endTime.value);
};
const chooseService = (item) => {
  // 将 tagid 字符串转为数组
  let tagidArray = form.value.tagid ? form.value.tagid.split(',') : [];

  // 判断当前 item.id 是否已选中
  const index = tagidArray.indexOf(item.id.toString()); // 确保 id 是字符串

  if (index > -1) {
    // 如果已选中，则移除
    tagidArray.splice(index, 1);
  } else {
    // 如果未选中，添加到选中列表
    tagidArray.push(item.id.toString());
  }

  // 将数组重新拼接成字符串并更新 form.tagid
  form.value.tagid = tagidArray.join(',');

  console.log(form.value.tagid); // 打印选中的结果
};
let isShow = ref(false)  //省市区picker
let choosecity = ref('')
const chooseaddress = ()=>{
	uni.navigateTo({
		url:"/pages/index/chooseaddress"
	})
}
// 监听子页面发送的事件
const listenLocationSelected = () => {
  uni.$on('locationSelected', (data) => {
	console.log('接收到的位置信息：', data);
	selectedAddress.value = data.address; // 更新地址
	form.value.city = selectedAddress.value.match(/^(.*?市)/)[0];
	form.value.place = selectedAddress.value.replace(form.value.city, "").trim();
	form.value.latitude = data.latitude
	form.value.longitude = data.longitude
  });
};

// 移除事件监听，避免内存泄漏
const removeListener = () => {
  uni.$off('locationSelected');
};
// 是否展示picker
const showPicker = ()=>{
	isShow.value = true	 
}
// picker选择器得到的省市区数据
const pickerFun = (e)=>{
	console.log(e);
	isShow.value = false
	if(e.province && e.city && e.area){
		console.log(e);
		choosecity.value =  `${e.province}${e.city}${e.area}`
		form.value.city = choosecity.value
	}else if(!e.province || !e.city || !e.area){
		choosecity.value=""
	}
}
const closePicker = ()=>{
	isShow.value = false	 
}

// 文件列表
let fileList1 = ref([]); // 人像面文件列表
let fileList2 = ref([]); // 国徽面文件列表
let fileList3 = ref([]); // 国徽面文件列表
let fileList4 = ref([]); // 国徽面文件列表


// 删除图片
const deletePic1 = (event) => {
  fileList1.value.splice(event.index, 1);
  if (fileList1.value.length === 0) {
    sfz.value = true; // 如果没有上传图片，显示默认图片
  }
};
const deletePic2 = (event) => {
  fileList2.value.splice(event.index, 1);
  if (fileList2.value.length === 0) {
    sff.value = true; // 如果没有上传图片，显示默认图片
  }
};
const deletePic3 = (event) => {
  fileList3.value.splice(event.index, 1);
  if (fileList3.value.length === 0) {
    yyzz.value = true; // 如果没有上传图片，显示默认图片
  }
};
const deletePic4 = (event) => {
  fileList4.value.splice(event.index, 1);
  if (fileList4.value.length === 0) {
    logo.value = true; // 如果没有上传图片，显示默认图片
  }
};

// 新增图片
const afterRead1 = async (event) => {
  sfz.value = false; // 显示上传的图片
  // 当设置 mutiple 为 true 时, file 为数组格式，否则为对象格式
  let lists = [].concat(event.file);
  let fileListLen = fileList1.value.length;
  lists.map((item) => {
    fileList1.value.push({
      ...item,
      status: 'uploading',
      message: '上传中',
    });
  });
  for (let i = 0; i < lists.length; i++) {
    const result = await uploadFilePromise(lists[i].url,"zheng");
    let item = fileList1.value[fileListLen];
    fileList1.value.splice(fileListLen, 1, {
      ...item,
      status: 'success',
      message: '',
      url: `${baseimage}${result}`,
    });
    fileListLen++;
  }
};
const afterRead2 = async (event) => {
  sff.value = false; // 显示上传的图片

  // 当设置 mutiple 为 true 时, file 为数组格式，否则为对象格式
  let lists = [].concat(event.file);
  let fileListLen2 = fileList2.value.length;
  lists.map((item) => {
    fileList2.value.push({
      ...item,
      status: 'uploading',
      message: '上传中',
    });
  });
  for (let i = 0; i < lists.length; i++) {
    const result = await uploadFilePromise(lists[i].url,"fan");
    let item = fileList2.value[fileListLen2];
    fileList2.value.splice(fileListLen2, 1, {
      ...item,
      status: 'success',
      message: '',
      url: `${baseimage}${result}`,
    });
    fileListLen2++;
  }
};
const afterRead3 = async (event) => {
  yyzz.value = false; // 显示上传的图片

  // 当设置 mutiple 为 true 时, file 为数组格式，否则为对象格式
  let lists = [].concat(event.file);
  let fileListLen3 = fileList3.value.length;
  lists.map((item) => {
    fileList3.value.push({
      ...item,
      status: 'uploading',
      message: '上传中',
    });
  });
  for (let i = 0; i < lists.length; i++) {
    const result = await uploadFilePromise(lists[i].url,"yyzz");
    let item = fileList3.value[fileListLen3];
    fileList3.value.splice(fileListLen3, 1, {
      ...item,
      status: 'success',
      message: '',
      url: `${baseimage}${result}`,
    });
    fileListLen3++;
  }
};
const afterRead4 = async (event) => {
  logo.value = false; // 显示上传的图片

  // 当设置 mutiple 为 true 时, file 为数组格式，否则为对象格式
  let lists = [].concat(event.file);
  let fileListLen4 = fileList4.value.length;
  lists.map((item) => {
    fileList4.value.push({
      ...item,
      status: 'uploading',
      message: '上传中',
    });
  });
  for (let i = 0; i < lists.length; i++) {
    const result = await uploadFilePromise(lists[i].url,"logo");
    let item = fileList4.value[fileListLen4];
    fileList4.value.splice(fileListLen4, 1, {
      ...item,
      status: 'success',
      message: '',
      url: `${baseimage}${result}`,
    });
    fileListLen4++;
  }
};

// 上传文件到服务器
const uploadFilePromise = (url,type) => {
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: `${base.req.mapUrl}upimg`, // 示例接口地址
      filePath: url,
      name: 'img',  //文件参数名
      formData: {
        uid: userInfo.value.id,
      },
      success: (res) => {
		  console.log(res);
		  // 根据 type 参数决定将 res.data 赋值给哪个字段
		  if (type === 'zheng') {
			form.value.sfz_face = res.data; // 赋值给 shenZheng
		  } else if (type === 'fan') {
			form.value.sfz_back = res.data; // 赋值给 shenFan
		  }else if (type === 'yyzz') {
			form.value.yyzz_img = res.data; // 赋值给 shenFan
		  }else if (type === 'logo') {
			form.value.logo_img = res.data; // 赋值给 shenFan
		  }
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
// 验证身份证号
const validateIdCard = (idCard)=>{
  // 定义身份证号验证规则
  const idCardRegex = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])\d{3}[\dXx]$/;
  if (!idCardRegex.test(idCard)) {
	// 如果身份证号格式不正确
	uni.$u.toast('请输入有效的18位身份证号')
	// 如果不符合模式，则直接返回
	return false;
  } else {
	  return true
  }
}
const getCoordinates = async()=>{
    const address = `${form.value.city}${form.value.place}`; // 要解析的地址
    const apiKey = "1540f45fa8f53adf0de36326b03d9641"; // 替换为你的高德地图 API Key
	
    const url = `https://restapi.amap.com/v3/geocode/geo?address=${encodeURIComponent(address)}&key=${apiKey}`;
	const response = await new Promise((resolve, reject) => {
	      uni.request({
	        url: url,
	        method: 'GET',
	        success: (res) => {
	          if (res.statusCode === 200) {
	            resolve(res.data);
	          } else {
	            reject(new Error('Network request failed'));
	          }
	        },
	        fail: (err) => {
	          reject(err);
	        }
	      });
	    });
	
	    if (response.status === "1" && response.geocodes.length > 0) {
	      const location = response.geocodes[0].location; // 获取经纬度
	      console.log("经纬度", location);
	      // 这里可以进一步处理获取到的经纬度数据
		  form.value.longitude = location.split(',').map(Number)[0]; 
		  form.value.latitude = location.split(',').map(Number)[1]; 
	    } else {
	      console.error("地址解析失败，请检查输入或 API Key。");
	      // 更新 UI 或者显示错误信息给用户
	    }
}
// 提交表单
const submitForm = async() => {
	if(!canSubmit.value){
		uni.showToast({
		  title: isApproved.value ? '您已完成认证，无需重复提交' : '资料审核中，请耐心等待',
		  icon: 'none',
		});
		return;
	}
	// await getCoordinates()
	// 验证表单数据
	console.log(form.value);
	if (!form.value.shopname || !form.value.contact_phone || !startTime.value || !endTime.value || !form.value.tagid || !form.value.city || !form.value.place || !form.value.personname || !form.value.personphone || !form.value.personnumber || !form.value.sfz_face || !form.value.sfz_back || !form.value.yyzz_img || !form.value.logo_img) {
		uni.showToast({
		  title: '请填写完整信息',
		  icon: 'none',
		});
		return;
	}
	if(startTime.value==endTime.value){
		  form.value.service_time="24小时营业"
	}else{
		form.value.service_time = `${startTime.value}-${endTime.value}`
	}
	if(!checkMobile(form.value.contact_phone) || !checkMobile(form.value.personphone)){
		uni.showToast({
		  title: '请输入正确的手机号格式',
		  icon: 'none',
		});
			return
	}
	if(!form.value.longitude || !form.value.latitude){
		  uni.showToast({
		    title: '地址解析失败',
		    icon: 'none',
		  });
		  return;
	}
  if(!validateIdCard(form.value.personnumber)){
	  uni.$u.toast('请输入有效的18位身份证号')
	  return;
  }
  if (!checkAgreement()) {
    return; // 如果未勾选协议，直接退出函数
  }
  // 打印表单数据
  console.log('提交的表单数据:', form.value);
  console.log(form.value);
  try{
	  const res = await shopAuth({
	  	shopid: userInfo.value.id,
	  	...form.value
	  });
	  if (String(res.data.code) === '200') {
		  console.log(res);
	    uni.showToast({
	      title: res.data.msg,
	      icon: 'success',
	    });
		if(userInfo.value){
			userInfo.value = {
				...userInfo.value,
				state: 1
			}
		}else{
			userInfo.value = { state: 1 }
		}
		uni.setStorageSync('userInfo', JSON.stringify(userInfo.value));
		await bossInfo();
	    setTimeout(() => {
	      uni.switchTab({
	        url: '/pages/my/index',
	      });
	    }, 2000);
	  } else {
	    uni.showToast({
	      title: res.data.msg || '认证失败，请重试',
	      icon: 'none',
	    });
	  }
  }catch(error){
	  console.error('商家认证提交失败:', error);
  }
};
const tags = async()=>{
	const res = await shopTag({})
	console.log(res);
	shoptags.value = res.data.data
}
const checkboxChange = (n) => {
  aloneChecked.value = n
  console.log('用户是否同意协议:',aloneChecked.value);
};
const checkAgreement = ()=>{
  if (!aloneChecked.value) {
	uni.showToast({
	  title: '请勾选“我已阅读并同意《用户服务协议》《隐私协议》”！',
	  icon: 'none',
	});
	return false; // 阻止后续逻辑
  }
  return true;
}
const toservicexieyi = ()=>{
	uni.navigateTo({
		url:"/pages/login/hetong"
	})
}
const shopInfoMsg = ref({ tag: [] })
const bossInfo = async()=>{
	try{
		const res = await shopInfo({
			shopid:userInfo.value.id,
			longitude:"", //用户位置
			latitude:""
		})
		if(res.data.code == "200"){
			shopInfoMsg.value = res.data.data || {}
			if(!shopInfoMsg.value.tag){
				shopInfoMsg.value.tag = []
			}
			if(userInfo.value){
				userInfo.value = {
					...userInfo.value,
					shop_name: shopInfoMsg.value.shop_name || userInfo.value.shop_name,
					contact_phone: shopInfoMsg.value.contact_phone || userInfo.value.contact_phone,
					logo_img: shopInfoMsg.value.logo_img || userInfo.value.logo_img
				}
				uni.setStorageSync('userInfo', JSON.stringify(userInfo.value))
			}
		}
	}catch(error){
		console.error("获取商家详情失败:", error);
	}
}
onMounted(()=>{
	listenLocationSelected();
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
			tags()
			bossInfo()
		}else {
			console.warn("用户信息未初始化，跳过后续操作");
		}
	}catch (error) {
    console.error("初始化失败:", error);
  } 
})
// 在组件卸载时移除事件监听
onUnmounted(() => {
  removeListener();
});
</script>

<style scoped>
.container {
	width: 750rpx;
	background: #F6F6F6;
	padding: 16rpx 0;
	min-height: 100vh;
	box-sizing: border-box;
}
.status-banner{
	padding: 24rpx;
	margin: 0 16rpx 16rpx;
	border-radius: 16rpx;
	text-align: center;
	font-size: 26rpx;
	color: #FFFFFF;
}
.status-banner.pending{
	background: #F3AC40;
}
.status-banner.success{
	background: #4CAF50;
}
.isState{
	margin: auto;
	font-size: 48rpx;
	text-align: center;
	margin-top: 200rpx;
	color: #F3AC40;
}
.info{
	width: 100%;
	margin-top: 16rpx;
	padding-bottom: 20rpx;
	background-color: #fff;
}
.pending-tip{
	padding: 24rpx;
	font-size: 26rpx;
	color: #F3AC40;
}
.section {
  height: 104rpx;
  border-bottom: 1px solid rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding:  0 24rpx;
  box-sizing: border-box;
}
.section-title {
  display: block;
 font-size: 28rpx;
 color: #333333;
 width: 200rpx;
}

input {
  width: 400rpx;
  height: 40rpx;
  padding: 8rpx;
  text-align: right;
  color: #333;
  font-size: 28rpx;
}
.chooseaddr{
	width: 400rpx;
	text-align: right;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 1;
}
.picker{
	display: flex;
	align-items: center;
}
.picker image{
	width: 32rpx;
	height: 32rpx;
	margin-right: 8rpx;
}
.section.fuwubiaoqian{
	height: auto;
	flex-direction: column;
	align-items: start;
	padding:24rpx;
}
.fuwubiaoqian .section-title{
	margin-bottom: 24rpx;
}
.services{
	display: flex;
	flex-wrap: wrap;
	align-content: center;
}
.service-item{
	margin-right:30rpx ;
	font-size: 28rpx;
	color: #333333;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 24rpx;
}
.service-item image,.chooseaddr image{
	width: 32rpx;
	height: 32rpx;
	margin-right: 8rpx;
}

.shen-zheng,.shen-fan{
	width: 686rpx;
	height: 440rpx;
	background: #FFFFFF;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	margin: 24rpx 32rpx;
}
.shen-zheng image,.shen-fan image{
	width: 504rpx;
	height: 300rpx;
}
.button{
	width: 504rpx;
	height: 300rpx;
	position: relative;
	display: flex;
	align-items: center;
}
.shen-zheng .label,.shen-fan .label{
	font-size: 24rpx;
	color: #333333;
	margin-top: 16rpx;
}
button {
  margin-top: 40rpx;
  background-color: #007aff;
  color: #fff;
  font-size: 32rpx;
  padding: 20rpx;
  border-radius: 8rpx;
  text-align: center;
}
.up-img{
	width: 750rpx;
	height: 320rpx;
	padding: 38rpx 24rpx;
	background-color: #fff;
	box-sizing: border-box;
}
.up-img .label{
	font-size: 28rpx;
	color: #333333;
	margin-bottom: 32rpx;
	display: block;
}
.up-img .button-ti{
	width: 184rpx;
	height: 184rpx;
	background: #F4F5F7;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	position: relative;
}
.up-img .button-ti .center{
	width: 184rpx;
	height: 184rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	font-size: 24rpx;
	color: #333333;
}
.up-img .button-ti .center image{
	width: 48rpx;
	height: 48rpx;
}
.up-img .button-ti .jiahao{
	width: 48rpx;
	height: 48rpx;
}
.lijixiadan{
	width: 686rpx;
	height: 92rpx;
	background: #F3AC40;
	border-radius: 200rpx 200rpx 200rpx 200rpx;
	margin-top: 10rpx;
	font-weight: bold;
	font-size: 32rpx;
	color: #FFFFFF;
	text-align: center;
	line-height: 92rpx;
	margin-left: 34rpx;
}
.lijixiadan.disabled{
	background: #CCCCCC;
	color: #FFFFFF;
	pointer-events: none;
}
.shen-img {
	width: 504rpx;
	height: 300rpx;
	position: absolute;
	 top: 0;
	 /* left: 5px; */
	opacity: 0;
	/* z-index: -1; */
}
.shen-img.z-op {
  opacity: 1;
}
.uploaded-image {
	width: 184rpx;
	height: 184rpx;
	position: absolute;
	top: 0;
	opacity: 0;
}
.uploaded-image.z-op{
	opacity: 1 !important;
}
.area-3{
	width: 686rpx;
	margin: 30rpx auto 20rpx; 
}
label {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 28rpx;
  color: #333333;
  margin-left: 10rpx;
  /* justify-content: center; */
}
radio{
	transform:scale(0.7);
	/* margin-right:8rpx; */
	/* border-radius: 50%; */
	cursor: pointer;
}
.read{
	color: #F3AC40;
	cursor: pointer;
}
</style>
