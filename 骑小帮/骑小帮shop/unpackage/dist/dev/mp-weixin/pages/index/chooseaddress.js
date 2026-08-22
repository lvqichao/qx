"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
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
    const DEFAULT_LOCATION = {
      latitude: 32.0457006836,
      longitude: 112.08518907335
    };
    const createMarker = (lat, lng, text = "请点击地图选择位置") => ({
      id: 1,
      latitude: lat,
      longitude: lng,
      callout: {
        content: text,
        color: "#333",
        fontSize: 12,
        borderRadius: 5,
        bgColor: "#fff",
        padding: 10,
        borderWidth: 1,
        borderColor: "rgba(0, 0, 0, 0.1)",
        display: "ALWAYS"
      }
    });
    const latitude = common_vendor.ref(DEFAULT_LOCATION.latitude);
    const longitude = common_vendor.ref(DEFAULT_LOCATION.longitude);
    const selectedAddress = common_vendor.ref("");
    const addressInput = common_vendor.ref("");
    const markers = common_vendor.ref([createMarker(DEFAULT_LOCATION.latitude, DEFAULT_LOCATION.longitude)]);
    const setMarker = (lat, lng, text) => {
      var _a, _b;
      const markerText = text ?? ((_b = (_a = markers.value[0]) == null ? void 0 : _a.callout) == null ? void 0 : _b.content) ?? "请点击地图选择位置";
      const marker = createMarker(lat, lng, markerText);
      latitude.value = lat;
      longitude.value = lng;
      markers.value = [marker];
    };
    const setCalloutText = (text) => {
      const marker = markers.value[0] ? { ...markers.value[0] } : createMarker(latitude.value, longitude.value);
      marker.callout = { ...marker.callout, content: text || "请点击地图选择位置" };
      markers.value = [marker];
    };
    const getCurrentLocation = () => {
      common_vendor.index.getLocation({
        type: "gcj02",
        success: (res) => {
          setMarker(res.latitude, res.longitude, "定位中...");
          getAddressFromCoordinates(res.latitude, res.longitude).catch(() => {
          });
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/index/chooseaddress.vue:88", "获取位置失败：", err);
          common_vendor.index.showToast({
            title: "定位失败，请手动选择地址",
            icon: "none"
          });
          setMarker(DEFAULT_LOCATION.latitude, DEFAULT_LOCATION.longitude);
        }
      });
    };
    const onMapTap = async (e) => {
      const { latitude: latitudes, longitude: longitudes } = e.detail;
      setMarker(latitudes, longitudes);
      await getAddressFromCoordinates(latitudes, longitudes).catch(() => {
      });
    };
    const getAddressFromCoordinates = (lat, lng) => {
      return new Promise((resolve, reject) => {
        amap.getRegeo({
          location: `${lng},${lat}`,
          success: (res) => {
            if (res[0] && res[0].regeocodeData) {
              const address = res[0].regeocodeData.formatted_address || "";
              selectedAddress.value = address;
              setMarker(lat, lng, address || "未知位置");
              resolve(address);
            } else {
              setCalloutText("未知位置");
              common_vendor.index.showToast({
                title: "获取地址失败",
                icon: "none"
              });
              resolve("");
            }
          },
          fail: (err) => {
            common_vendor.index.__f__("error", "at pages/index/chooseaddress.vue:124", "逆地理编码失败：", err);
            setCalloutText("未知位置");
            common_vendor.index.showToast({
              title: "获取地址失败，请稍后重试",
              icon: "none"
            });
            reject(err);
          }
        });
      });
    };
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
          const [lng, lat] = (geocode.location || "").split(",").map(Number);
          if (!isFinite(lng) || !isFinite(lat)) {
            throw new Error("未返回有效的经纬度");
          }
          return {
            name: geocode.formatted_address || keyword,
            address: geocode.formatted_address || "",
            location: [lng, lat]
          };
        } else {
          throw new Error("未找到匹配的POI");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/chooseaddress.vue:167", "POI搜索失败:", error);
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
          return "";
        };
        const defaultCity = extractCity(selectedAddress.value).trim().replace(/市$/, "");
        const poiResult = await searchPOI(addressInput.value, defaultCity);
        const [lng, lat] = poiResult.location;
        setMarker(lat, lng, poiResult.name || addressInput.value);
        await getAddressFromCoordinates(lat, lng).catch(() => {
          selectedAddress.value = poiResult.address || poiResult.name || addressInput.value;
          setCalloutText(selectedAddress.value);
        });
        common_vendor.index.__f__("log", "at pages/index/chooseaddress.vue:196", "输入框搜索的经纬度", lng, lat);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/chooseaddress.vue:198", "地址确认失败:", error);
        common_vendor.index.showToast({
          title: "地址处理失败，请重试",
          icon: "none"
        });
      }
    };
    const confirmLocation = async () => {
      if (!selectedAddress.value) {
        await getAddressFromCoordinates(latitude.value, longitude.value).catch(() => {
        });
        if (!selectedAddress.value) {
          common_vendor.index.showToast({
            title: "请先选择位置",
            icon: "none"
          });
          return;
        }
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
          confirmHold: true,
          prefixIcon: "search",
          prefixIconStyle: "font-size: 22px;color: #909399",
          placeholder: "搜索地点",
          modelValue: addressInput.value
        }),
        i: common_vendor.t(selectedAddress.value || "未选择"),
        j: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-1c136d92"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/chooseaddress.js.map
