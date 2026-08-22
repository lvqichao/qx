<template>
	<view class="page-total">
		<view class="tab-list">
			<view class="list" v-for="(item,index) in TabBarList" 
			@click="onTabBar(item,index)" :style="{marginTop: (index == 2) ?  '-18px' : '0px', opacity: item.disabled ? 0.45 : 1}"
			:key="index">
				<template v-if="!item.hidden">
					<image :src="item.acImg" mode="widthFix" v-show="tabBarShow === index" :style="{width: (index == 2) ?  '40px' : '24px',borderRadius: (index == 2) ?  '12px' : '0px'}"></image>
					<image :src="item.img" mode="widthFix" v-show="tabBarShow != index" :style="{width: (index == 2) ?  '40px' : '24px',borderRadius: (index == 2) ?  '12px' : '0px'}"></image>
					
					<!-- background: (index == 2) ?  'red' : '' -->
					<text  :class="{'action':tabBarShow===index}" :style="{marginTop: (index == 2) ?  '4px' : '0px'}">{{item.name}}</text>
				</template>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				TabBarList:[
					{
						index: 0,
						name: '首页',
						img: '/static/images/index.png',
						acImg: '/static/images/index-ed.png'
					},
					{
						index: 1,
						name: '发布',
						img: '/static/images/help.png',
						acImg: '/static/images/help-ed.png',
						disabled: true,
						hidden: true
					},
					{
						index: 2,
						name: '救援',
						img: '/static/images/publish.png',
						acImg: '/static/images/publish.png'
					},
					{
						index: 3,
						name: '消息',
						img: '/static/images/info.png',
						acImg: '/static/images/news-ed.png'
					},
					{
						index: 4,
						name: '我的',
						img: '/static/images/my.png',
						acImg: '/static/images/my-ed.png'
					},
				],
				codeheight: 0,
				isOverall: 0,
				phoneModel: '',
			};
		},
		props:{
			tabBarShow: {
				type: Number,
				default: 0,
			}
		},
		mounted() {
			try {
			    const res = uni.getSystemInfoSync();
					let that = this;
			    // 获取系统信息
			    uni.getSystemInfo({
			    	success(res) {
			    		// console.log(res.brand) //手机牌子
			    		// console.log(res.model) //手机型号
			    		// console.log(res.screenWidth) //屏幕宽度
			    		// console.log(res.screenHeight) //屏幕高度
							that.codeheight = Math.round(res.screenHeight);
							that.phoneModel =res.model
							if(res.model.search('iPhone')){
								that.isOverall = 0;
							}else if(Math.round(res.screenHeight)>740){
							 that.isOverall = 1;
							}
							// console.log(that.isOverall);
			    	}
			    });
			} catch (e) {
			    // error
			}
		},
		methods:{
			/**
			 * @param {Object} item
			 * @param {Number} index
			 */
			onTabBar(item,index){
				if (item.hidden) return
				switch (index){
					case 0:
						uni.switchTab({
							url:'/pages/index/index'
						})
						break;
					case 1:
						uni.showToast({
							title: '客户端发布功能暂未开放，请前往商家端发布',
							icon: 'none'
						})
						break;
					case 2:
						uni.switchTab({
							url:'/pages/help/index'
						})
						break;
					case 3:
						uni.switchTab({
							url:'/pages/news/news'
						})
						break;
					case 4:
						uni.switchTab({
							url:'/pages/my/index'
						})
						break;
				}
			}
		}
	}
</script>

<style scoped lang="scss">
	@import 'cc-myTabbar.scss';
</style>
