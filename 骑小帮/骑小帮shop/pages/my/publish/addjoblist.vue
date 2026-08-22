<template>
	<view class="container">
		<view class="add">
			<view class="item">
				<text class="label">招聘种类</text>
				<picker class="" mode="selector" :value="jobdetails.jobType" :range="jobTypes"  :range-key="'name'" @change="handleJobTypesChange">
					<view class="picker-field">
						<text class="chooseedu" :style="{ color: chooseJobText === '请选择招聘种类' ? '#999' : '#333' }">{{ chooseJobText}}</text>
						<image :src="`${baseimg}/more.png`" mode=""></image>
					</view>
				</picker>
			</view>
			<!-- <view class="item">
				<text class="label">城市(市)</text>
				<input class="change"  v-model.trim="jobdetails.city"  type="text" placeholder="请输入工作城市" placeholder-style="font-size: 28rpx; color: #999;"/>
			</view>
			<view class="item">
				<text class="label">详细地址</text>
				<input class="change"  v-model.trim="jobdetails.place"  type="text" placeholder="请输入详细地址" placeholder-style="font-size: 28rpx; color: #999;">
			</view> -->
			<view class="item"  @click="chooseaddress">
			  <text class="label">地址</text>
			  <view class="picker-field">
				<view class="chooseaddr" :style="{ color: selectedAddress ? '#333' : '#999' , fontSize: '28rpx' }">{{selectedAddress ? selectedAddress :"请选择工作地址"}}</view>
				<image v-if="!selectedAddress" :src="`${baseimg}/more.png`" mode=""></image>
			  </view>
			  <!-- <input v-model="selectedAddress" placeholder="请输入店铺详细地址" placeholder-style="font-size: 28rpx;color: #999999;"/> -->
			</view>
			<view class="item">
				<text class="label">标题</text>
				<input class="change"  v-model="jobdetails.title"  type="text" placeholder="请输入标题" placeholder-style="font-size: 28rpx; color: #999;">
			</view>

			<view class="item text">
				<text class="label text-content">工作内容</text>
				<!-- <input class="change"  v-model.trim="jobdetails.text"  type="text" placeholder="请输入工作内容" placeholder-style="font-size: 28rpx; color: #999;""/> -->
				<textarea  class="textarea" maxlength="1000" name="" id="" v-model="jobdetails.text" placeholder="请输入工作内容" placeholder-style="font-size: 28rpx; color: #999;">
					
				</textarea>
			</view>
			<view class="item work-time-item">
				<text class="label gongzuo">工作时间</text>
				<view class="work-time-range">
					<picker mode="time" :value="workStartTime" start="00:00" end="23:59" @change="handleWorkStartTimeChange">
						<view class="time-picker-value" :class="{ placeholder: !workStartTime }">
							{{workStartTime || '开始时间'}}
						</view>
					</picker>
					<text class="time-separator">至</text>
					<picker mode="time" :value="workEndTime" start="00:00" end="23:59" @change="handleWorkEndTimeChange">
						<view class="time-picker-value" :class="{ placeholder: !workEndTime }">
							{{workEndTime || '结束时间'}}
						</view>
					</picker>
				</view>
			</view>
			<view class="item">
				<text class="label">联系电话</text>
				<input class="change"  v-model.trim="jobdetails.phone"  type="number" placeholder="请输入电话" placeholder-style="font-size: 28rpx; color: #999;">
			</view>
			<view class="item">
			  <text class="label">学历要求</text>
			  <picker mode="selector" :value="education" :range="educationOptions" @change="handleEducationChange" :range-key="'name'">
				<view class="picker-field">
				  <text class="chooseedu" :style="{ color: jobdetails.xl === '请选择学历' ? '#999' : '#000' }">{{ jobdetails.xl }}</text>
				  <image :src="`${baseimg}/more.png`" mode=""></image>
				</view>
			  </picker>
			</view>
			<view class="item">
			  <text class="label gongzuo">工作经验要求</text>
			  <picker mode="selector" :value="workExperience" :range="workExperienceOptions" @change="handleWorkExperienceChange" :range-key="'name'">
				<view class="picker-field">
				  <text class="chooseedu" :style="{ color: jobdetails.years === '请选择工作年限' ? '#999' : '#000' }">{{ jobdetails.years }}</text>
				  <image :src="`${baseimg}/more.png`" mode=""></image>
				</view>
			  </picker>
			</view>
			<view class="item">
				<text class="label sale">工资(元/月)</text>
				<!-- 薪资范围-->
				  <picker 
				    mode="multiSelector" 
				    @change="bindMultiPickerChange" 
				    @columnchange="bindMultiPickerColumnChange" 
				    :value="multiIndex" 
				    :range="multiArray"
					>
				    <view class="picker-field" >
						<text :style="{ color: isSalarySelected ? '#333' : '#999' }">
							{{ isSalarySelected ? jobdetails.pay : "请选择工资范围" }}
						</text>
						<image :src="`${baseimg}/more.png`" mode=""></image>
					</view>
				  </picker>
				<!-- <input class="change"  v-model.trim="jobdetails.pay"  type="number" placeholder="请输入工资" placeholder-style="font-size: 28rpx; color: #999;"> -->
			</view>
			<view class="up-img">
				  <text class="label">上传工作环境</text>
				  <view class="button">
				  	  <!-- accept="video/*,image/*" 
				  		   :sourceType="['album']" 
				  			:getVideoThumb="true"-->
				  	  <view class="img-one">
				  	  	<up-upload
				  	  	   class="uploaded-image"
				  	  	   width="83"
				  	  	   height="83"
				  	  	   :fileList="fileList"
				  	  	   @afterRead="afterRead"
				  	  	   @delete="deletePic"
				  	  	   name="1"
				  	  	   multiple
				  	  	   :maxCount="6"
				  		   :previewImage="true"
				  		   uploadIcon="plus"
				  	  	 ></up-upload>
				  	  </view>
				  </view>
			</view>
		</view>
		<!-- 提交按钮 -->
		<view v-if="isEdit" class="save" @click="editJob">确认编辑</view>
		<view v-if="isEdit" class="del btn" @click="delJob">删除招聘信息</view>
		<view v-if="!isEdit" class="save" @click="creatJobSuccess">发布</view>
	</view>
</template>

<script setup>
import { ref, onMounted,nextTick, reactive ,onUnmounted} from 'vue';
import {onLoad} from "@dcloudio/uni-app"
import {baseimg,base,baseimage} from "../../../config/config"
import {keyword} from "../../../service/sys/shop"
import {jobtypelist,jobInfo,jobPublish,jobEdit,jobDelete} from "../../../service/sys/job"
const userInfo = ref()
const jobTypes = ref([])  //招聘种类
const chooseJobText = ref("请选择招聘种类")
const fileList = ref([]);
const isEdit = ref(false)
const jobid = ref()  //工作id

const selectedAddress = ref("")
const isSalarySelected = ref(false)
const multiArray = ref([[], []]) // 动态生成的薪资范围
const multiIndex = ref([0,0])   // 默认选中的索引
const salaryRange = ref([])  //薪资范围数组
const workStartTime = ref("")
const workEndTime = ref("")
const minKeyWords = ref()
const jobdetails = ref({
	jobType:0,   //jobTypes值的索引值
	city:"",
	place:"",
	longitude:"", //经度
	latitude:"",  //纬度
	title:"",
	text:"",
	time:"请选择工作时段",
	phone:"",
	xl:"请选择学历",
	years:"请选择工作年限",
	pay:"",
	img:[],
})
const education = ref(0)
const chooseEduText = ref("请选择学历")
const educationOptions =ref( [
	 { id: 1, name: '不限学历' },
	  { id: 2, name: '高中及以上' },
	  { id: 3, name: '大专及以上' },
	  { id: 4, name: '本科及以上' },
	  { id: 5, name: '硕士及以上' },
	  { id: 6, name: '博士' },
	]
)
const workExperience = ref(0)
const chooseWorkExperienceText = ref("请选择工作年限")
const workExperienceOptions = ref( [
      { id: 0, name: '不限经验' },
      { id: 1, name: '1年以内' },
      { id: 2, name: '1-3年' },
      { id: 3, name: '3-5年' },
      { id: 4, name: '5-10年' },
      { id: 5, name: '10年以上' }
    ],)
const getkeyword = async()=>{
	const res = await keyword()
	if(res.data.code=="200"){
		minKeyWords.value = res.data.data.split(',').map(word => word.trim());
		console.log(minKeyWords.value);
	}
}
//获取工作类型
const getType = async()=>{
	const res = await jobtypelist({
		uid:userInfo.value.id,
		identity:2
	})
	console.log("工作类型",res);
	jobTypes.value = res.data.data
}
// picker
const handleJobTypesChange = (e)=>{
	jobdetails.value.jobType = parseInt(e.detail.value)
	chooseJobText.value  =  jobTypes.value[jobdetails.value.jobType].name;
}
const handleEducationChange = (e)=>{
	education.value =parseInt(e.detail.value);
	jobdetails.value.xl = educationOptions.value[education.value].name; // 更新显示文本
};
const handleWorkExperienceChange = (e)=>{
	workExperience.value = parseInt(e.detail.value);
	jobdetails.value.years = workExperienceOptions.value[workExperience.value].name; // 更新显示文本
};

 // 动态生成薪资范围
const generateSalaryRange = ()=>{
    const start = 2; // 起始薪资（单位：k）
    const end = 20; // 结束薪资（单位：k）
     // 生成薪资范围数组
      for (let i = start; i <= end; i++) {
        salaryRange.value.push(`${i}k`);
      }
    multiArray.value = [salaryRange.value, getSecondColumn(salaryRange.value[0])]
  }

  // 获取第二列的薪资范围
const getSecondColumn = (firstValue)=>{
   const firstIndex = salaryRange.value.indexOf(firstValue);
   return salaryRange.value.slice(firstIndex + 1); // 第二列的值必须大于第一列
}

  // 处理 picker 的 change 事件
const bindMultiPickerChange = (e)=>{
    console.log('picker发送选择改变，携带值为', e.detail.value);
    multiIndex.value = e.detail.value
	isSalarySelected.value = true; // 用户选择后标记为已选择
	jobdetails.value.pay = `${multiArray.value[0][multiIndex.value[0]]} - ${multiArray.value[1][multiIndex.value[1]]}`;
	// console.log(multiArray);
	 console.log("当前选择:", `${multiArray.value[0][multiIndex.value[0]]} - ${multiArray.value[1][multiIndex.value[1]]}`);
}

  // 处理 picker 的 columnchange 事件
const bindMultiPickerColumnChange = (e)=>{
    const { column, value } = e.detail; // column 表示哪一列变化，value 表示变化后的索引
    if (column === 0) {
      // 如果第一列发生变化，重新生成第二列的内容
      multiArray.value[1] = getSecondColumn(salaryRange.value[value]);

      multiIndex.value = [value, 0]; // 默认选中第二列的第一个值
    }
}
const updateWorkTimeRange = ()=>{
	if (!workStartTime.value || !workEndTime.value) {
		jobdetails.value.time = "请选择工作时段"
		return false
	}
	if (workStartTime.value >= workEndTime.value) {
		jobdetails.value.time = "请选择工作时段"
		uni.showToast({
			title: '结束时间必须晚于开始时间',
			icon: 'none'
		})
		return false
	}
	jobdetails.value.time = `${workStartTime.value} - ${workEndTime.value}`
	return true
}
const handleWorkStartTimeChange = (e)=>{
	workStartTime.value = e.detail.value
	updateWorkTimeRange()
}
const handleWorkEndTimeChange = (e)=>{
	workEndTime.value = e.detail.value
	updateWorkTimeRange()
}
const restoreWorkTimeRange = (timeRange)=>{
	const match = String(timeRange || '').match(/^(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})$/)
	if (!match || match[1] >= match[2]) {
		workStartTime.value = ""
		workEndTime.value = ""
		jobdetails.value.time = "请选择工作时段"
		return
	}
	workStartTime.value = match[1]
	workEndTime.value = match[2]
	jobdetails.value.time = `${match[1]} - ${match[2]}`
}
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
	jobdetails.value.city = selectedAddress.value.match(/^(.*?市)/)[0];
	jobdetails.value.place = selectedAddress.value.replace(jobdetails.value.city, "").trim();
	jobdetails.value.latitude = data.latitude
	jobdetails.value.longitude = data.longitude
  });
};

// 删除图片
const deletePic = (event) => {
  fileList.value.splice(event.index, 1);
  jobdetails.value.img.splice(event.index, 1)
};
// 新增图片
const afterRead = async (event) => {
  // console.log("event.file",event.file);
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
  // console.log(lists)
  	const uploadPromises = lists .map(list => uploadFilePromise(list.url));
  	const results = await Promise.all(uploadPromises);
  	// 更新 fileList 状态（成功）
  	results.forEach((result, index) => {
  		const fileIndex = fileList.value.length - lists.length + index;
  		fileList.value[fileIndex] = {
  			...lists[index],
  			status: 'success',
  			message: '',
  			thumb:lists[index].url,
  			url: `${baseimage}${result}`,
  		};
  		//imgs.value.push(result); // 存储服务器返回的URL
  	})
	// console.log("fileList.value",fileList.value)
};
// 上传文件到服务器
const uploadFilePromise = (url) => {
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: `${base.req.mapUrl}upimg`, // 示例接口地址
      filePath: url,
      name: 'img',
      formData: {
        uid: userInfo.value.id,
      },
      success: (res) => {
		// console.log("上传图片成功",res);
		jobdetails.value.img.push(res.data)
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
const containsSensitiveWords = (text, minKeyWords) => {
	  return minKeyWords.some(word => text.includes(word));
	};
// 提交表单  发布工作
const creatJobSuccess = async() => {
	// 检查标题或内容是否包含敏感词
	  if (containsSensitiveWords(jobdetails.value.text, minKeyWords.value)) {
	    uni.showToast({
	      title: '内容包含敏感词，请修改',
	      icon: 'none',
	    });
	    return;
	  }
	
	  if (containsSensitiveWords(jobdetails.value.title, minKeyWords.value)) {
	    uni.showToast({
	      title: '标题包含敏感词，请修改',
	      icon: 'none',
	    });
	    return;
	  }
	// await getCoordinates()
	if (!(jobdetails.value.jobType+1) || !jobdetails.value.city || !jobdetails.value.place  || !jobdetails.value.title || !jobdetails.value.text || jobdetails.value.time === "请选择工作时段" || !jobdetails.value.phone || jobdetails.value.xl=="请选择学历" || jobdetails.value.years=="请选择工作年限" || !jobdetails.value.pay) {
	  uni.showToast({
	    title: '请填写完整信息',
	    icon: 'none',
	  });
	  return;
	}
  if (!jobdetails.value.phone || !/^1[3-9]\d{9}$/.test(jobdetails.value.phone)) {
          uni.showToast({
            title: '请输入有效的手机号',
            icon: 'none',
          });
          return;
  }
  if (!jobdetails.value.img.length) {
    uni.showToast({
      title: '请上传至少一张工作环境的图片',
      icon: 'none',
    });
    return;
  }
  const res = await jobPublish({
  	uid:userInfo.value.id,
  	identity:2,
  	job_type:jobTypes.value[jobdetails.value.jobType]?.id,
	...jobdetails.value, // 展开 jobdetails 中的其他字段
  })
 
  if(res.data.code == "200"){
	   console.log(res);
  	  uni.showToast({
  		title: '发布工作成功',
  		icon: 'success',
  	  });
  	  setTimeout(() => {
  		uni.redirectTo({ 
  			url: '/pages/my/publish/zhaopublish' ,
  		}); 
  	  }, 1000);
  }else{
  	  uni.showToast({
  		title: res.data.msg || '添加工作失败，请重试',
  		icon: 'none',
  	  });
  }
};
// 设置初始选择
function setInitialSelection(rangeStr) {
  const [start, end] = rangeStr.split('-').map(v => v.trim());
	console.log(start,end);
  // 找到起始薪资在 multiArray[0] 中的索引
  // console.log(multiArray.value[0]);
  const startIndex = multiArray.value[0].indexOf(start);

  if (startIndex !== -1) {
    // 根据起始薪资更新第二列的内容
    multiArray.value[1] = getSecondColumn(start);

    // 找到结束薪资在更新后的 multiArray[1] 中的索引
    const endIndex = multiArray.value[1].indexOf(end);

    if (endIndex !== -1) {
      // 更新 multiIndex
      multiIndex.value = [startIndex, endIndex];
	  console.log(multiIndex.value);
    } else {
      console.error(`未找到结束薪资 ${end}`);
    }
  } else {
    console.error(`未找到起始薪资 ${start}`);
  }
}
// 编辑时反显
const getJobInfo = async () => {
  uni.createSelectorQuery()
    .select('.chooseedu')
    .boundingClientRect((rect) => {
      if (rect) {
        console.log('chooseEduElement:', rect);

        jobInfo({
          jobid: jobid.value,
        }).then((res) => {
          if (res.data.code === "200") {
            const jobInfo = res.data.data;
            // console.log("jobInfo",jobInfo);
            // 更新数据
            chooseJobText.value = jobTypes.value.find(jobType => jobType.id === jobInfo.job_type)?.name;
            jobdetails.value.jobType = jobTypes.value.findIndex(jobType => jobType.id === jobInfo.job_type);
            jobdetails.value.city = jobInfo.city;
            jobdetails.value.place = jobInfo.place;
			selectedAddress.value = `${jobInfo.city}${jobInfo.place}`
            jobdetails.value.title = jobInfo.title;
            jobdetails.value.text = jobInfo.text;
            restoreWorkTimeRange(jobInfo.time);
            jobdetails.value.phone = jobInfo.phone;
            jobdetails.value.xl = jobInfo.xl
            workExperience.value = educationOptions.value.findIndex(educationOption => educationOption.name === jobInfo.xl);
            jobdetails.value.years = jobInfo.years
            workExperience.value = workExperienceOptions.value.findIndex(workExperience => workExperience.name === jobInfo.years);
            isSalarySelected.value = true
			setInitialSelection(jobInfo.pay);
			jobdetails.value.pay = `${multiArray.value[0][multiIndex.value[0]]} - ${multiArray.value[1][multiIndex.value[1]]}`;
            // console.log(jobdetails.value.pay);
			const result = jobInfo.imgs.map(url => {
               const parts = url.split('qxb'); // 以"qxb"为分隔符拆分
               return 'qxb' + parts[1]; // 重新组合"qxb"和后面的部分
            });
            jobdetails.value.img = result;
            fileList.value = jobInfo.imgs.map(item => ({ url: item }));
          }
        });
      } else {
        // console.error('未找到 .chooseedu 元素');
      }
    })
    .exec();
};
//编辑招聘信息
const editJob = async()=>{
	// await getCoordinates()
	if (!(jobdetails.value.jobType+1) || !jobdetails.value.city || !jobdetails.value.place  || !jobdetails.value.title || !jobdetails.value.text || jobdetails.value.time === "请选择工作时段" || !jobdetails.value.phone || jobdetails.value.xl=="请选择学历" || jobdetails.value.years=="请选择工作年限" || !jobdetails.value.pay) {
	  uni.showToast({
	    title: '请填写完整信息',
	    icon: 'none',
	  });
	  return;
	}
	// if(!jobdetails.value.longitude || !jobdetails.value.latitude){
	// 	  uni.showToast({
	// 	    title: '地址解析失败',
	// 	    icon: 'none',
	// 	  });
	// 	  return;
	// }
	if (!jobdetails.value.phone || !/^1[3-9]\d{9}$/.test(jobdetails.value.phone)) {
	        uni.showToast({
	          title: '请输入有效的手机号',
	          icon: 'none',
	        });
	        return;
	}
	if (!jobdetails.value.img.length) {
	  uni.showToast({
	    title: '请上传至少一张工作环境的图片',
	    icon: 'none',
	  });
	  return;
	}
	const res = await jobEdit({
		jobid:jobid.value,
		job_type:jobTypes.value[jobdetails.value.jobType]?.id,
		...jobdetails.value, // 展开 jobdetails 中的其他字段
		// city:jobdetails.value.city,
		// place:jobdetails.value.place,
		// longitude:jobdetails.value.longitude, //经度
		// latitude:jobdetails.value.latitude,  //纬度
		// title:jobdetails.value.title,
		// text:jobdetails.value.text,
		// time:jobdetails.value.time,
		// phone:jobdetails.value.phone,
		// require:jobdetails.value.require,
		// pay:jobdetails.value.pay,
		// img:jobdetails.value.img,
	})
	console.log(res);
	if(res.data.code == "200"){
		console.log(res);
		  uni.showToast({
			title: '编辑招聘信息成功',
			icon: 'success',
		  });
		  setTimeout(() => {
			uni.redirectTo({ 
				url: '/pages/my/publish/zhaopublish' ,
			}); 
		  }, 1000);
	}else{
		 // 登录失败，提示错误信息
		  uni.showToast({
			title: res.data.msg || '编辑招聘信息失败，请重试',
			icon: 'none',
		  });
	}
}
const delJob = async()=>{
	const res = await jobDelete({
		jobid:jobid.value,
	})
	if(res.data.code == "200"){
		  uni.showToast({
			title: '删除成功',
			icon: 'success',
		  });
		  setTimeout(() => {
			uni.redirectTo({ 
				url: '/pages/my/publish/zhaopublish' ,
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
	isEdit.value = options.isEdit === "true"; // 转换为布尔值
	jobid.value = options.jobid
})
onMounted(()=>{
	generateSalaryRange();
	listenLocationSelected();
	getkeyword()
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
			getType()
			if (isEdit.value) {
			   nextTick(() => {
			     getJobInfo();
			   });
			 }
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
.container{
	/* height: 100vh; */
	background-color: #F6F6F6;
	padding: 24rpx 32rpx;
	box-sizing: border-box;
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
.item.text{
	display: block;
}
.item.text .text-content{
	margin-bottom: 24rpx;
}
.item.text textarea{
	 font-size: 28rpx;
	 /* height: 200rpx; */
}
.choosedu{
	font-size: 28rpx;
	color: #999999;
	font-weight: 500;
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
.work-time-range{
	flex: 1;
	display: flex;
	align-items: center;
	justify-content: flex-end;
	gap: 12rpx;
}
.work-time-range picker{
	flex: none;
	height: auto;
}
.time-picker-value{
	min-width: 132rpx;
	height: 60rpx;
	padding: 0 16rpx;
	box-sizing: border-box;
	border: 1rpx solid rgba(243, 172, 64, 0.45);
	border-radius: 12rpx;
	background: rgba(243, 172, 64, 0.08);
	font-size: 26rpx;
	color: #333333;
	line-height: 60rpx;
	text-align: center;
}
.time-picker-value.placeholder{
	border-color: #E5E5E5;
	background: #F7F7F7;
	color: #999999;
}
.time-separator{
	font-size: 24rpx;
	color: #999999;
}
.up-img{
	/* width: 686rpx; */
	/* height: 350rpx; */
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
.change{
   /* font-weight: 500; */
   font-size: 28rpx;
   text-align: right;
   width: 360rpx;
} 
.textarea{
	color: #333;
	font-size: 28rpx;
}
textarea{
	width: 600rpx;
}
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
/* 错误样式 */
.error {
  /* border: 1rpx solid red; */
  color: red;
}

.error-text {
  font-size: 24rpx;
  color: red;
  margin-left: 20rpx;
}
.item .panduan{
	text-align: right;
	display: flex;
	flex-direction: column;
	align-items: flex-end;
}
.chooseaddr{
	width: 400rpx;
	display: flex;
	text-align: right;
	justify-content: flex-end;
	align-items: center;
	word-break: break-all;
	text-overflow: ellipsis;
	overflow: hidden;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 1;
}
</style>
