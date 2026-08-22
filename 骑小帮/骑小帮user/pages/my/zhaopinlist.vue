<template>
	<view class="container">
		<view class="top-bar">
			<up-tabs
				:list="list2"
				lineWidth="0"
				lineColor="#F3AC40"
				@click = changeNav
				:activeStyle="{
					color: '#303133',
					fontWeight: 'bold',
					transform: 'scale(1.05)'
				}"
				:inactiveStyle="{
					color: '#606266',
					transform: 'scale(1)',	
				}"
				itemStyle="text-align:center; padding-left: 15px; padding-right: 15px; height: 50px"
			></up-tabs>
		</view>
		<!-- @click="toZhaopinDetails(item.jobid)" -->
		<view class="item" v-for="(item,index) in applylists" :key="index" @click="toZhaopinDetails(item)" >
			<view class="top">
				<image :src="`${baseimage}${allApplicants[index]?.head_img}`" mode=""></image>
				{{allApplicants[index]?.nickname ? allApplicants[index]?.nickname : allApplicants[index]?.name}}
			</view>
			<view class="" @click.stop="makePhone(allApplicants[index]?.account_phone)">
				<text>联系电话：{{allApplicants[index]?.account_phone}}</text>
				<up-icon name="phone" color="#333" size="24"></up-icon>
			</view>
			<view class="top">应聘岗位：{{ getJobTitle(item.jobid) }}</view>
			<view class="bottom">
				<view class="time">
					报名时间：{{item.addtime}}
				</view>
				<view class="time">
					{{item.is_read==1? "已读" : ""}}
				</view>
			</view>
			
		</view>
	</view>
</template>

<script setup>
import {onReady,onLoad} from '@dcloudio/uni-app'
import {ref,onMounted,computed} from 'vue'
import {baseimg,baseimage} from "../../config/config"
import {applylist,jobInfo,applyRead} from "../../service/sys/job"
import {getuserInfo} from "../../service/sys/user"
import {ensureLogin} from "../../utils/authGuard"

const userInfo = ref()
const applylists = ref([])
const readlist = ref([])
const jobDetailsMap = ref({}); // 存储所有职位详情
const allApplicants = ref([])
const currentIndex = ref(0)
const list2 = ref([  
    { name: '全部消息' , badge: { value: computed(() => applylists.value.length)}},  
    { name: '已读消息',  badge: { value: computed(() => readlist.value.length) } },   
])  
const changeNav = (e)=>{
	currentIndex.value = e.index
}
const getapplylist = async()=>{
	const res = await applylist({
		uid:userInfo.value.id,
		identity:1
	})
	if(res.data.code=="200"){
		applylists.value = res.data.data
		console.log("所有信息",applylists.value);
		readlist.value =  applylists.value.filter(item => item.is_read === 1);
		loadData()
		// 遍历申请人列表，获取每个申请人的详细信息
		const allApplicantsInfo = await Promise.all(
			applylists.value.map(async (applicant) => {
			  const userRes = await getuserInformation(applicant.uid); // 获取单个申请人的详细信息
			  return userRes; // 返回该申请人的详细信息
			})
		);
		// 存储所有申请人的详细信息
		allApplicants.value = allApplicantsInfo;
		// console.log("所有申请人信息：", allApplicants.value);
	}
}
const getuserInformation = async(uid)=>{
	const res = await getuserInfo({
		uid:uid
	})
	if(res.data.code=="200"){
		return res.data.data; // 返回申请人的详细信息
		// console.log("申请人信息",res);
	}
}
const getzhaopinDetails = async(jobid)=>{
	const res = await jobInfo({
		jobid:jobid
	})
	if(res.data.code == "200"){
		return res.data.data
	}
}
const loadData = async () => {
  // 并行加载所有职位详情
  await Promise.all(
    applylists.value.map(async item => {
      const detail = await getzhaopinDetails(item.jobid);
      jobDetailsMap.value[item.jobid] = detail;
    })
  );
};

const getJobTitle = (jobid) => {
  return jobDetailsMap.value[jobid]?.title || '加载中...';
};
const toZhaopinDetails = async(item) => {
  const res = await applyRead({
	  applyid:item.uid,
	  uid:item.add_id,
	  identity:item.add_identity
  })
  if(res.data.code=="200"){
	  console.log("已读",res);
	  getapplylist()
  }
  uni.navigateTo({
    url: `/pages/my/publish/zhaopindetails?jobid=${item.jobid}&myjob=true`
  });
};
const makePhone = async(phone)=>{
	if (!await ensureLogin()) return
	uni.makePhoneCall({
		phoneNumber:phone
	})
}
onMounted(()=>{
	try{
		const userInfoStr = uni.getStorageSync('userInfo'); // 返回的是字符串
		if(userInfoStr){
			// 将字符串解析为对象
			userInfo.value = JSON.parse(userInfoStr);
			console.log(userInfo.value);
		}else{
			userInfo.value = null
		}
		// console.log("用户信息",userInfo.value);
		if(userInfo.value){
			getapplylist()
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
	background-color: #f6f6f6;
	padding: 24rpx;
	min-height: 100vh;
	box-sizing: border-box;
}
.item{
	/* width: 100%; */
	background-color: #fff;
	font-size: 30rpx;
	color: #333;
	padding: 24rpx;
	box-sizing: border-box;
	border-radius: 24rpx;
	margin-bottom: 24rpx;
}	
.item view{
	display: flex;
	align-items: center;
	margin: 10rpx 0;
}
.top image{
	width: 50rpx;
	height: 50rpx;
	border-radius: 50%;
	margin-right: 15rpx;
}
   .item .time{
	   font-size: 28rpx;
   }
.bottom{
	display: flex;
	align-items: center;
	justify-content: space-between;
}
</style>
