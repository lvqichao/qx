<template>
	<view class="container">
		  <!-- 确认按钮 -->
		    <button class="confirm" @click="confirmLocation">确认</button>
		 <map
		      id="chooseaddress"
		      :longitude="longitude"
		      :latitude="latitude"
		      :markers="markers"
		      @tap="onMapTap"
		      style="width: 100%; height: 500px;"
		    ></map>
		<up-input
				holdKeyboard
				focus
				confirmHold
			    prefixIcon="search"
			    prefixIconStyle="font-size: 22px;color: #909399"
				placeholder="搜索地点"
				@confirm="onAddressConfirm"
				v-model="addressInput"
			></up-input>
	</view>
</template>

<script setup>
import {ref,onMounted} from "vue"	
import {baseimg,base,apiKey} from "../../config/config"
import customNavBar  from '../../navbar/customNavBar';
import { AMapWX } from '../../static/libs/amap-wx.130'
const amap = new AMapWX({ 
	key: apiKey, // 👈 这里填高德小程序Key
});
const latitude = ref(39.908823) // 默认纬度
const longitude = ref(116.39747) // 默认经度
const markers = ref([])
const selectedAddress = ref("")
const addressInput = ref("")
const {titleHeight,whiteHeight} = customNavBar()

const getCurrentLocation = ()=>{
	uni.getLocation({
	  type: 'gcj02', // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
	  success: (res) => {
		// console.log(res);
		latitude.value = res.latitude;
		longitude.value = res.longitude;
		markers.value = [
			{
				id: 1,
				latitude: res.latitude,
				longitude: res.longitude,
				// iconPath:`${baseimg}/biaodian2.png`,
				// with:20,
				// height:30,
				callout: {
				          content: '定位中...', // 气泡窗口内容
				          color: '#333', // 文字颜色
				          fontSize: 10, // 字体大小
				          borderRadius: 5, // 边框圆角
				          bgColor: '#fff', // 背景颜色
				          padding: 10, // 内边距
						  borderWidth: 1,          // 边框宽度
						  borderColor: 'rgba(0, 0, 0, 0.1)', // 浅灰色半透明边框（模拟阴影）
				          display: 'ALWAYS', // 始终显示
				        },
			}
		]
		getAddressFromCoordinates(latitude.value,longitude.value)
	    // console.log('当前位置的经纬度：', res.longitude,res.latitude);
	  },
	  fail: (err) => {
	    console.error('获取位置失败：', err);
	  }
	});
}
 // 地图点击事件
const onMapTap = (e)=>{
	// console.log("点击",e);
    const { latitude:latitudes, longitude:longitudes } = e.detail;
	// console.log( latitudes, longitudes);
	markers.value[0].latitude =latitudes
	markers.value[0].longitude =longitudes
	latitude.value = latitudes;
	longitude.value = longitudes;
	getAddressFromCoordinates(latitudes, longitudes);
}
// 通过经纬度获取地址（逆地理编码）
const getAddressFromCoordinates = (latitude, longitude)=>{
	amap.getRegeo({
	    location: `${longitude},${latitude}`,
	    success: (res) => {
	      if (res[0] && res[0].regeocodeData) {
			  // console.log("ress",res);
	        selectedAddress.value = res[0].regeocodeData.formatted_address;
	        if(selectedAddress.value){
	        	markers.value[0].callout.content = selectedAddress.value; // 更新气泡文字
	        } else {
	        	markers.value[0].callout.content = '未知位置';
	        }
	      } else {
	        uni.showToast({
	          title: '获取地址失败',
	          icon: 'none',
	        });
	      }
	    },
	    fail: (err) => {
	      console.error('逆地理编码失败：', err);
	      uni.showToast({
	        title: '获取地址失败，请稍后重试',
	        icon: 'none',
	      });
	    },
	  });
}
// 根据地址获取经纬度
const getCoordinates = async(addr)=>{
	try {
	  const res = await new Promise((resolve, reject) => {
	    // 使用高德小程序SDK的geocode方法
	    amap.getGeocode({
	      address: addr,
	      success: resolve,
	      fail: reject
	    });
	  });
	
	  if (res && res.length > 0) {
	    const { longitude, latitude } = res[0];
	    // 更新数据
	    longitude.value = longitude;
	    latitude.value = latitude;
	    markers.value[0] = {
	      ...markers.value[0],
	      latitude,
	      longitude
	    };
	  } else {
	    console.error("地址解析失败，请检查输入");
	  }
	} catch (err) {
	  console.error("API调用失败:", err);
	}
};
// POI 搜索 API 可以根据关键词和城市范围搜索匹配的地点
const searchPOI = async (keyword, city) => {
  try {
    // 调用高德地图插件的 getInputtips 方法
    const res = await new Promise((resolve, reject) => {
      amap.getInputtips({
        keywords: keyword, // 搜索关键词
        // city: city.replace(/市$/, ''), // 去掉城市名末尾的“市”字
        success: (data) => {
          // console.log('原始返回数据:', data); // 打印原始返回数据以便调试
          resolve(data);
        },
        fail: (err) => {
          console.error('getInputtips 请求失败:', err);
          reject(err);
        },
      });
    });

    // 检查返回结果是否包含有效数据
    if (res && res.tips && res.tips.length > 0) {
      // 获取第一个匹配的 POI
      const firstPOI = res.tips[0];
      return {
        name: firstPOI.name, // 地点名称
        address: firstPOI.address || '暂无详细地址', // 地址（可能为空）
        location: firstPOI.location.split(',').map(Number), // 经纬度数组 [经度, 纬度]
      };
    } else {
      console.error("未找到匹配的POI，请检查输入");
      throw new Error("未找到匹配的POI");
    }
  } catch (error) {
    console.error("POI搜索失败:", error);
    throw error;
  }
};
const onAddressConfirm = async () => {
  if (!addressInput.value) {
    uni.showToast({
      title: '请输入有效的地址',
      icon: 'none',
    });
    return;
  }
  try {
    // 1. 提取城市名
    const extractCity = (address) => {
      const regexMatch = address.match(/省(.*?)(?:市|区)/);
      if (regexMatch) return regexMatch[1];
      const directMatch = address.match(/(.*?)(?:市|区)/);
      if (directMatch) return directMatch[1];
      return '未知城市';
    };
    const defaultCity = extractCity(selectedAddress.value).trim();
    // console.log("defaultCity", selectedAddress.value, defaultCity);

    // 2. 搜索POI（根据输入框关键词获取经纬度）
    const poiResult = await searchPOI(addressInput.value, defaultCity);
    longitude.value = poiResult.location[0];
    latitude.value = poiResult.location[1];
	
	// 3. 更新地图标记
	markers.value[0].latitude = latitude.value;
	markers.value[0].longitude = longitude.value;
	
    // 4. 根据坐标反向解析地址（等待完成）
    await getAddressFromCoordinates(latitude.value, longitude.value);

    // 5. 获取坐标（等待完成）
    // await getCoordinates(addressInput.value);

    // 6. 可选：执行后续操作
    // await someOtherAsyncFunction();
	console.log("输入框搜索的经纬度",longitude.value,latitude.value);

  } catch (error) {
    console.error("地址确认失败:", error);
    uni.showToast({
      title: '地址处理失败，请重试',
      icon: 'none',
    });
  }
};
const confirmLocation = ()=>{
	if (!selectedAddress.value) {
		uni.showToast({
		  title: "请先选择位置",
		  icon: "none",
		});
		return;
	}
	// 将选中的地址和经纬度传递给父页面或其他页面
    uni.$emit("locationSelected", {
	  address: selectedAddress.value,
	  latitude: latitude.value,
	  longitude: longitude.value,
    });
	uni.navigateBack()
	
}
onMounted(()=>{
	getCurrentLocation()
})
</script>

<style scoped>
.container{
	position: relative;
}
.confirm{
	/* padding: 12rpx 24rpx; */
	width: 120rpx;
	height: 68rpx;
	line-height: 68rpx;
	border: none;
	padding: 0;
	font-size: 30rpx;
	text-align: center;
	color: #fff;
	background-color: #F3AC40;
	position: absolute;
	z-index: 10;
	top: 100rpx;
	left: 30rpx;
}   
</style>
