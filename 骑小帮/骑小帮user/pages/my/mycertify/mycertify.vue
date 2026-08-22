<template>
  <view class="container">
    <!-- 姓名输入 -->
    <view class="info">
      <view class="section">
        <text class="section-title">姓名</text>
        <input v-model="form.name" placeholder="请输入真实姓名" placeholder-style="font-size: 28rpx;color: #999999;" />
      </view>
	  <view class="section">
	    <text class="section-title">身份证号</text>
	    <input v-model="form.sfz_number" placeholder="请输入身份证号" placeholder-style="font-size: 28rpx;color: #999999;" />
	  </view>
    </view>

    <!-- 身份证人像面 -->
    <view class="shen-zheng">
      <view class="button">
        <!-- 动态绑定 src 属性 -->
        <image class="jiahao" v-if="sfz"  :src="`${baseimg}/zheng.png`"  mode=""></image>
        <up-upload
          class="uploaded-image"
          :class="{'z-op': !sfz}"
          width="215"
          height="128"
          :fileList="fileList1"
          @afterRead="afterRead"
          @delete="deletePic"
          name="1"
          multiple
          :maxCount="1"
		  :previewImage="true"
        ></up-upload>
      </view>
      <text class="label">点击上传身份证人像面</text>
    </view>

    <!-- 身份证国徽面 -->
    <view class="shen-fan">
      <view class="button">
        <!-- 动态绑定 src 属性 -->
        <image v-if="sff"  class="jiahao" :src="`${baseimg}/fan.png`"  mode=""  ></image>
        <up-upload
          class="uploaded-image"
          :class="{'z-op': !sff}"
          width="215"
          height="128"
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

    <!-- 提交按钮 -->
    <view class="lijixiadan" @click="submitForm">立即认证</view>
  </view>
</template>

<script setup>
import { ref, onMounted ,watch} from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import {baseimg,base,baseimage} from "../../../config/config"
import { userAuth } from '../../../service/sys/user';
import { updateStoredUserInfo } from '../../../utils/authGuard';
// 表单数据
const form = ref({
  name: '', // 用户姓名
  sfz_number:"",
  shenZheng: '', // 身份证人像面图片路径
  shenFan: '', // 身份证国徽面图片路径
});
const userInfo = ref([]);

// 控制显示默认图片或上传图片
let sfz = ref(true); // 是否显示默认人像面图片
let sff = ref(true); // 是否显示默认国徽面图片

// 文件列表
let fileList1 = ref([]); // 人像面文件列表
let fileList2 = ref([]); // 国徽面文件列表

// 删除图片
const deletePic = (event) => {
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

// 新增图片
const afterRead = async (event) => {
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
		  // 根据 type 参数决定将 res.data 赋值给哪个字段
		  if (type === 'zheng') {
			form.value.shenZheng = res.data; // 赋值给 shenZheng
		  } else if (type === 'fan') {
			form.value.shenFan = res.data; // 赋值给 shenFan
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

// 提交表单
const submitForm = async() => {
  // 验证表单数据
  // console.log(form.value);
  if (!form.value.name || !form.value.sfz_number || !form.value.shenZheng || !form.value.shenFan) {
    uni.showToast({
      title: '请填写完整信息',
      icon: 'none',
    });
    return;
  }
  const idCardRegex = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])\d{3}[\dXx]$/;
  if (!idCardRegex.test(form.value.sfz_number)) {
		uni.$u.toast('请输入有效的18位身份证号')
		return false;
  }
  const res = await userAuth({
  	uid: userInfo.value.id,
  	name: form.value.name,
	sfz_number:form.value.sfz_number,
  	sfz_face: form.value.shenZheng,
  	sfz_back: form.value.shenFan,
  });
  if (res.data.code === '200') {
	console.log("认证",res);
	userInfo.value = updateStoredUserInfo({
		state: 1,
		name: form.value.name,
		sfz_number: form.value.sfz_number,
		sfz_face: form.value.shenZheng,
		sfz_back: form.value.shenFan,
	})
    uni.showToast({
      title: res.data.msg,
      icon: 'success',
    });
    setTimeout(() => {
      uni.switchTab({
        url: '/pages/my/index',
      });
    }, 1500);
  } else {
    uni.showToast({
      title: res.data.msg || '认证失败，请重试',
      icon: 'none',
    });
  }
};

// 页面加载时获取用户信息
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
// watch(
//   () => sfz.value,
//   (newValue, oldValue) => {
//     console.log(`sfz 值从 ${oldValue} 变为 ${newValue}`);
//     if (newValue === false) {
//       console.log('用户上传了身份证人像面图片');
//     } else {
//       console.log('用户删除了身份证人像面图片，恢复默认图片');
//     }
//   }
// );
</script>

<style scoped>
.container {
  width: 750rpx;
  background: #f6f6f6;
  padding: 16rpx 0;
}
.info {
  width: 100%;
  margin-top: 16rpx;
  background-color: #fff;
}
.section {
  height: 104rpx;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  /* justify-content: space-between; */
  padding: 0 24rpx;
  box-sizing: border-box;
}
.section-title {
  display: block;
  font-size: 28rpx;
  color: #333333;
  width: 200rpx;
}
.shen-zheng,
.shen-fan {
  width: 686rpx;
  height: 440rpx;
  background: #ffffff;
  border-radius: 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 24rpx 32rpx;
}
.shen-zheng image,
.shen-fan image {
  width: 504rpx;
  height: 300rpx;
}
.button {
  width: 504rpx;
  height: 300rpx;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.shen-zheng .label,
.shen-fan .label {
  font-size: 24rpx;
  color: #333333;
  margin-top: 16rpx;
}
.uploaded-image {
  width: 504rpx;
  height: 300rpx;
 position: absolute;
  top: 0;
  left: 5px;
  /* z-index: -1; */
  opacity: 0;
}
.uploaded-image.z-op {
  opacity: 1;
}

.lijixiadan {
  width: 686rpx;
  height: 92rpx;
  background: #f3ac40;
  border-radius: 200rpx;
  margin-top: 64rpx;
  font-weight: bold;
  font-size: 32rpx;
  color: #ffffff;
  text-align: center;
  line-height: 92rpx;
  margin-left: 34rpx;
}
input{
	font-size: 28rpx;
	color: #333;
}
</style>