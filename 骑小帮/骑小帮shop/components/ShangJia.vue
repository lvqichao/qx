<template>
	<view>
		<view class="head">
			<view class="shangjia-top">
				<view class="left">
					<image :src="shangjiaDetail.img" mode=""></image>
				</view>
				<view class="right">
					<text class="title">{{shangjiaDetail.title}}</text>
					<view class="pingjia">
						<image :src="shangjiaDetail.xing" mode=""></image>
						<text>5.0</text>
						<view class="">{{shangjiaDetail.pingjia}}条评价</view>
					</view>
					<view class="service">
						<view class="left">
							<view v-for="(serviceItem, sIndex) in shangjiaDetail.service" :key="sIndex" 
									  :style="{ color: serviceItem.color, background: serviceItem.background }">
								  {{ serviceItem.name }}
							</view>									
						</view>
					</view>
				</view>
			</view>
			<view class="time">
				<view class="ying-t">
					营业时间 {{shangjiaDetail.yingT}}
				</view>
				<view class="shang-t">
					上门时间 {{shangjiaDetail.shangT}}
				</view>
			</view>
			
			<view class="location">
				<view class="left">
					<view class="loca">
						<image src="/static/images/local.png" mode=""></image>
						<text>{{shangjiaDetail.location}}</text>
					</view>
					<view class="juli">
						{{shangjiaDetail.delJuli}}
					</view>
				</view>
				<view class="right">
					<view class="dao">
						<image src="/static/images/nav.png" mode=""></image>
						<view class="">
							导航
						</view>
					</view>
					<view class="dao">
						<image src="/static/images/phone.png" mode=""></image>
						<view class="">
							电话
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import {ref} from "vue"
export default {
  name: "ShangJia",
  setup() {
    // 定义响应式数据
    const shangjiaDetail = ref({
      img: "/static/images/che.png",
      title: "精美汽车服务",
      xing: "/static/images/xing.png",
      pingjia: 88,
      service: [
        { name: "救援", color: "#F3AC40", background: "rgba(243,172,64,0.1)" },
        { name: "维修", color: "#3994F5", background: "rgba(57,148,245,0.1)" },
        { name: "租车", color: "#FF646A", background: "rgba(255,100,106,0.1)" }
      ],
      juli: 1.9,
      location: "樊城区米公街道某某路口666号",
      yingT: "10:00-22:00",
      shangT: "10:00-22:00",
      delJuli: "距你270米,步行10分钟",
      detailUrl: "/pages/shangjiaDetail/shangjiaDetail",
    });

    // 返回数据，供模板使用
    return {
      shangjiaDetail,
    };
  }
};
</script>

<style scoped>
.head{
	width: 686rpx;
	height: 378rpx;
	background-color: #fff;
	padding: 24rpx;
	border-radius: 24rpx;
	margin-bottom: 24rpx;
	box-sizing: border-box;
	margin-bottom: 16rpx;
}
.shangjia-top{
	display: flex;
	position: relative;
	/* border-bottom: 1px solid rgba(0,0,0,0.1); */
}
.shangjia-top .left image{
	width: 136rpx;
	height:136rpx;
	margin-right:16rpx
}
.shangjia-top .right{
	display: flex;
	flex-direction: column;
	align-items: start;
}
.shangjia-top .right .title{
	font-weight: bold;
	font-size: 32rpx;
	color: #333333;
	line-height: 38rpx;
}
.shangjia-top .right .pingjia{
	font-size: 24rpx;
	line-height: 24rpx;
	display: flex;
	align-items: center;
	color: #999999;
	margin: 10rpx 0 10rpx 0;
}
.shangjia-top .right .pingjia image{
	width: 28rpx;
	height: 28rpx;
	margin-right: 8rpx;
}
.shangjia-top .right .pingjia text{
	font-weight: bold;
	font-size: 24rpx;
	color: #FF8634;
	line-height: 28rpx;
	margin-right: 24rpx;
}
.shangjia-top .right .service{
	display: flex;
	width: 480rpx;
	align-items: center;
	justify-content: space-between;
}
.shangjia-top .right .service .left{
	display: flex;
}
.shangjia-top .right .service .left view{
	width: 72rpx;
	height: 34rpx;
	font-weight: 500;
	font-size: 24rpx;
	line-height: 34rpx;
	text-align: center;
	border-radius: 8rpx;
	margin-right: 8rpx;
} 
.time{
	padding: 22rpx 0;
	font-size: 24rpx;
	color: #333333;
	display: flex;
	align-items: center;
	border-bottom: 1px solid rgba(0, 0, 0, 0.1);
} 
.time .ying-t{
	margin-right: 72rpx;
}

.location{
	width: 100%;
	height: 122rpx;
	font-size: 24rpx;
	color: #333333;
	display: flex;
	align-items: center;
	justify-content: space-between;
	box-sizing: border-box;
}
.shangjia .location .left .loca{
	display: flex;
	align-items: center;
}
.location .left .loca image{
	width: 28rpx;
	height: 28rpx;
	margin-right: 4rpx;
}
.location .juli{
	font-size: 24rpx;
	color: #999999;
	margin-top: 16rpx;
}
.location .right{
	display: flex;
	align-items: center;
}
.location .right .dao{
	margin-right: 32rpx;
	font-size: 20rpx;
	color: #333333;
	display: flex;
	flex-direction: column;
	align-items: center;
}
.location .right image{
	width: 48rpx;
	height: 48rpx;
}

</style>