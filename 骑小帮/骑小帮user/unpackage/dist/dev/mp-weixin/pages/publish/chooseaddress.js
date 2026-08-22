"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
const static_libs_amapWx_130 = require("../../static/libs/amap-wx.130.js");
if (!Array) {
  const _easycom_up_input2 = common_vendor.resolveComponent("up-input");
  _easycom_up_input2();
}
const _easycom_up_input = () => "../../uni_modules/uview-plus/components/u-input/u-input.js";
if (!Math) {
  _easycom_up_input();
}
const _sfc_main = {
  __name: "chooseaddress",
  setup(__props) {
    const amap = new static_libs_amapWx_130.AMapWX({
      key: config_config.apiKey
      // 👈 这里填高德小程序Key
    });
    const latitude = common_vendor.ref(39.908823);
    const longitude = common_vendor.ref(116.39747);
    const markers = common_vendor.ref([]);
    const selectedAddress = common_vendor.ref("");
    const addressInput = common_vendor.ref("");
    navbar_customNavBar.customNavBar();
    const getCurrentLocation = () => {
      common_vendor.index.getLocation({
        type: "gcj02",
        // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
        success: (res) => {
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
                content: "定位中...",
                // 气泡窗口内容
                color: "#333",
                // 文字颜色
                fontSize: 10,
                // 字体大小
                borderRadius: 5,
                // 边框圆角
                bgColor: "#fff",
                // 背景颜色
                padding: 10,
                // 内边距
                borderWidth: 1,
                // 边框宽度
                borderColor: "rgba(0, 0, 0, 0.1)",
                // 浅灰色半透明边框（模拟阴影）
                display: "ALWAYS"
                // 始终显示
              }
            }
          ];
          getAddressFromCoordinates(latitude.value, longitude.value);
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/publish/chooseaddress.vue:73", "获取位置失败：", err);
        }
      });
    };
    const onMapTap = (e) => {
      const { latitude: latitudes, longitude: longitudes } = e.detail;
      markers.value[0].latitude = latitudes;
      markers.value[0].longitude = longitudes;
      latitude.value = latitudes;
      longitude.value = longitudes;
      getAddressFromCoordinates(latitudes, longitudes);
    };
    const getAddressFromCoordinates = (latitude2, longitude2) => {
      amap.getRegeo({
        location: `${longitude2},${latitude2}`,
        success: (res) => {
          if (res[0] && res[0].regeocodeData) {
            selectedAddress.value = res[0].regeocodeData.formatted_address;
            if (selectedAddress.value) {
              markers.value[0].callout.content = selectedAddress.value;
            } else {
              markers.value[0].callout.content = "未知位置";
            }
          } else {
            common_vendor.index.showToast({
              title: "获取地址失败",
              icon: "none"
            });
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/publish/chooseaddress.vue:109", "逆地理编码失败：", err);
          common_vendor.index.showToast({
            title: "获取地址失败，请稍后重试",
            icon: "none"
          });
        }
      });
    };
    const searchPOI = async (keyword, city) => {
      try {
        const res = await new Promise((resolve, reject) => {
          amap.getInputtips({
            keywords: keyword,
            // 搜索关键词
            // city: city.replace(/市$/, ''), // 去掉城市名末尾的“市”字
            success: (data) => {
              resolve(data);
            },
            fail: (err) => {
              common_vendor.index.__f__("error", "at pages/publish/chooseaddress.vue:159", "getInputtips 请求失败:", err);
              reject(err);
            }
          });
        });
        if (res && res.tips && res.tips.length > 0) {
          const firstPOI = res.tips[0];
          return {
            name: firstPOI.name,
            // 地点名称
            address: firstPOI.address || "暂无详细地址",
            // 地址（可能为空）
            location: firstPOI.location.split(",").map(Number)
            // 经纬度数组 [经度, 纬度]
          };
        } else {
          common_vendor.index.__f__("error", "at pages/publish/chooseaddress.vue:175", "未找到匹配的POI，请检查输入");
          throw new Error("未找到匹配的POI");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/publish/chooseaddress.vue:179", "POI搜索失败:", error);
        throw error;
      }
    };
    const onAddressConfirm = async () => {
      if (!addressInput.value) {
        common_vendor.index.showToast({
          title: "请输入有效的地址",
          icon: "none"
        });
        return;
      }
      try {
        const extractCity = (address) => {
          const regexMatch = address.match(/省(.*?)(?:市|区)/);
          if (regexMatch)
            return regexMatch[1];
          const directMatch = address.match(/(.*?)(?:市|区)/);
          if (directMatch)
            return directMatch[1];
          return "未知城市";
        };
        const defaultCity = extractCity(selectedAddress.value).trim();
        const poiResult = await searchPOI(addressInput.value, defaultCity);
        longitude.value = poiResult.location[0];
        latitude.value = poiResult.location[1];
        markers.value[0].latitude = latitude.value;
        markers.value[0].longitude = longitude.value;
        await getAddressFromCoordinates(latitude.value, longitude.value);
        common_vendor.index.__f__("log", "at pages/publish/chooseaddress.vue:220", "输入框搜索的经纬度", longitude.value, latitude.value);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/publish/chooseaddress.vue:223", "地址确认失败:", error);
        common_vendor.index.showToast({
          title: "地址处理失败，请重试",
          icon: "none"
        });
      }
    };
    const confirmLocation = () => {
      if (!selectedAddress.value) {
        common_vendor.index.showToast({
          title: "请先选择位置",
          icon: "none"
        });
        return;
      }
      common_vendor.index.$emit("locationSelected", {
        address: selectedAddress.value,
        latitude: latitude.value,
        longitude: longitude.value
      });
      common_vendor.index.navigateBack();
    };
    common_vendor.onMounted(() => {
      getCurrentLocation();
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(confirmLocation),
        b: longitude.value,
        c: latitude.value,
        d: markers.value,
        e: common_vendor.o(onMapTap),
        f: common_vendor.o(onAddressConfirm),
        g: common_vendor.o(($event) => addressInput.value = $event),
        h: common_vendor.p({
          holdKeyboard: true,
          focus: true,
          confirmHold: true,
          prefixIcon: "search",
          prefixIconStyle: "font-size: 22px;color: #909399",
          placeholder: "搜索地点",
          modelValue: addressInput.value
        }),
        i: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-28db7f2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/publish/chooseaddress.js.map
