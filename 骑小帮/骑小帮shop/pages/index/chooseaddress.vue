<template>
	<view class="container">
		<button class="confirm" @click="confirmLocation">确认</button>
		<map
			id="chooseaddress"
			:longitude="longitude"
			:latitude="latitude"
			:markers="markers"
			@tap="onMapTap"
			style="width: 100%; height: 500px;"
			show-location
		></map>
		<up-input
			holdKeyboard
			confirmHold
			prefixIcon="search"
			prefixIconStyle="font-size: 22px;color: #909399"
			placeholder="搜索地点"
			@confirm="onAddressConfirm"
			v-model="addressInput"
		></up-input>
		<view class="address-preview">
			<text class="label">当前选择：</text>
			<text class="value">{{ selectedAddress || '未选择' }}</text>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { apiKey } from "../../config/config"
import AMapWX from '../../static/libs/amap-wx.130'

const amap = new AMapWX({
	key: apiKey, // 👈 这里填高德小程序Key
});

const DEFAULT_LOCATION = {
	latitude: 32.0457006836,
	longitude: 112.08518907335
}

const createMarker = (lat, lng, text = '请点击地图选择位置') => ({
	id: 1,
	latitude: lat,
	longitude: lng,
	callout: {
		content: text,
		color: '#333',
		fontSize: 12,
		borderRadius: 5,
		bgColor: '#fff',
		padding: 10,
		borderWidth: 1,
		borderColor: 'rgba(0, 0, 0, 0.1)',
		display: 'ALWAYS',
	}
})

const latitude = ref(DEFAULT_LOCATION.latitude)
const longitude = ref(DEFAULT_LOCATION.longitude)
const selectedAddress = ref("")
const addressInput = ref("")
const markers = ref([createMarker(DEFAULT_LOCATION.latitude, DEFAULT_LOCATION.longitude)])

const setMarker = (lat, lng, text) => {
	const markerText = text ?? markers.value[0]?.callout?.content ?? '请点击地图选择位置'
	const marker = createMarker(lat, lng, markerText)
	latitude.value = lat
	longitude.value = lng
	markers.value = [marker]
}

const setCalloutText = (text) => {
	const marker = markers.value[0] ? { ...markers.value[0] } : createMarker(latitude.value, longitude.value)
	marker.callout = { ...marker.callout, content: text || '请点击地图选择位置' }
	markers.value = [marker]
}

const getCurrentLocation = () => {
	uni.getLocation({
		type: 'gcj02',
		success: (res) => {
			setMarker(res.latitude, res.longitude, '定位中...')
			getAddressFromCoordinates(res.latitude, res.longitude).catch(() => {})
		},
		fail: (err) => {
			console.error('获取位置失败：', err);
			uni.showToast({
				title: '定位失败，请手动选择地址',
				icon: 'none',
			});
			setMarker(DEFAULT_LOCATION.latitude, DEFAULT_LOCATION.longitude)
		}
	});
}

const onMapTap = async (e) => {
	const { latitude: latitudes, longitude: longitudes } = e.detail;
	setMarker(latitudes, longitudes)
	await getAddressFromCoordinates(latitudes, longitudes).catch(() => {})
}

const getAddressFromCoordinates = (lat, lng) => {
	return new Promise((resolve, reject) => {
		amap.getRegeo({
			location: `${lng},${lat}`,
			success: (res) => {
				if (res[0] && res[0].regeocodeData) {
					const address = res[0].regeocodeData.formatted_address || ''
					selectedAddress.value = address
					setMarker(lat, lng, address || '未知位置')
					resolve(address)
				} else {
					setCalloutText('未知位置')
					uni.showToast({
						title: '获取地址失败',
						icon: 'none',
					});
					resolve('')
				}
			},
			fail: (err) => {
				console.error('逆地理编码失败：', err);
				setCalloutText('未知位置')
				uni.showToast({
					title: '获取地址失败，请稍后重试',
					icon: 'none',
				});
				reject(err)
			},
		});
	})
}

const searchPOI = async (keyword, city) => {
  try {
    const geoOptions = { address: keyword };
    if (city) {
      geoOptions.city = city;
    }
    const res = await new Promise((resolve, reject) => {
      amap.getGeo({
        options: geoOptions,
        success: resolve,
        fail: reject
      });
    });

    if (res && res.geocodes && res.geocodes.length > 0) {
      const geocode = res.geocodes[0];
      const [lng, lat] = (geocode.location || '')
        .split(',')
        .map(Number);
      if (!isFinite(lng) || !isFinite(lat)) {
        throw new Error("未返回有效的经纬度");
      }
      return {
        name: geocode.formatted_address || keyword,
        address: geocode.formatted_address || '',
        location: [lng, lat],
      };
    } else {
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
    const extractCity = (address) => {
      const regexMatch = address.match(/省(.*?)(?:市|区)/);
      if (regexMatch) return regexMatch[1];
      const directMatch = address.match(/(.*?)(?:市|区)/);
      if (directMatch) return directMatch[1];
      return '';
    };
    const defaultCity = extractCity(selectedAddress.value).trim().replace(/市$/, '');
    const poiResult = await searchPOI(addressInput.value, defaultCity);
    const [lng, lat] = poiResult.location;
    setMarker(lat, lng, poiResult.name || addressInput.value);
    await getAddressFromCoordinates(lat, lng).catch(() => {
    	selectedAddress.value = poiResult.address || poiResult.name || addressInput.value
    	setCalloutText(selectedAddress.value)
    });
    console.log("输入框搜索的经纬度", lng, lat);
  } catch (error) {
    console.error("地址确认失败:", error);
    uni.showToast({
      title: '地址处理失败，请重试',
      icon: 'none',
    });
  }
};

const confirmLocation = async () => {
	if (!selectedAddress.value) {
		await getAddressFromCoordinates(latitude.value, longitude.value).catch(() => {})
		if (!selectedAddress.value) {
			uni.showToast({
				title: "请先选择位置",
				icon: "none",
			});
			return;
		}
	}
    uni.$emit("locationSelected", {
	  address: selectedAddress.value,
	  latitude: latitude.value,
	  longitude: longitude.value,
    });
	uni.navigateBack()
}

onMounted(() => {
	getCurrentLocation()
})
</script>

<style scoped>
.container{
	position: relative;
	padding-bottom: 40rpx;
	background: #f6f6f6;
	min-height: 100vh;
	box-sizing: border-box;
}
.confirm{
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
.address-preview{
	margin: 24rpx;
	padding: 24rpx;
	background: #fff;
	border-radius: 16rpx;
	font-size: 26rpx;
	color: #333;
	line-height: 1.5;
}
.address-preview .label{
	color: #666;
	margin-right: 8rpx;
}
.address-preview .value{
	color: #333;
	word-break: break-word;
}
</style>
