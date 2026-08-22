"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_shop = require("../../service/sys/shop.js");
const service_sys_service = require("../../service/sys/service.js");
const utils_authGuard = require("../../utils/authGuard.js");
const static_libs_amapWx_130 = require("../../static/libs/amap-wx.130.js");
if (!Array) {
  const _easycom_cc_myTabbar2 = common_vendor.resolveComponent("cc-myTabbar");
  const _easycom_up_upload2 = common_vendor.resolveComponent("up-upload");
  (_easycom_cc_myTabbar2 + _easycom_up_upload2)();
}
const _easycom_cc_myTabbar = () => "../../uni_modules/cc-myTabbar/components/cc-myTabbar/cc-myTabbar.js";
const _easycom_up_upload = () => "../../uni_modules/uview-plus/components/u-upload/u-upload.js";
if (!Math) {
  (_easycom_cc_myTabbar + _easycom_up_upload)();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const amap = new static_libs_amapWx_130.AMapWX({
      key: config_config.apiKey
      // 
    });
    const userInfo = common_vendor.ref();
    const rescueCategories = common_vendor.ref([]);
    const chooseCategoryIndex = common_vendor.ref(-1);
    const chooseItemId = common_vendor.ref(0);
    const chooseItem = common_vendor.ref(null);
    const currentItems = common_vendor.computed(() => {
      const category = rescueCategories.value[chooseCategoryIndex.value];
      return category && Array.isArray(category.items) ? category.items : [];
    });
    const text = common_vendor.ref();
    const fileList = common_vendor.ref([]);
    const img = common_vendor.ref([]);
    common_vendor.ref([]);
    const longitude = common_vendor.ref();
    const latitude = common_vendor.ref();
    const locationInfo = common_vendor.ref(null);
    const currentAddress = common_vendor.ref("正在获取当前位置...");
    const isSubmitting = common_vendor.ref(false);
    const markers = common_vendor.ref([{
      id: 1,
      latitude: 68.66,
      longitude: 26.59,
      // iconPath:`${baseimg}/biaodian2.png`,
      // with:15,
      // height:20,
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
      // iconPath:`${baseimg}/biaodian2.png`,
      // // iconPath:"../static/images/logo.png",
      // with:20,
      // height:30
    }]);
    common_vendor.onShareAppMessage(() => {
      return {
        title: "骑小帮出行",
        path: "/pages/help/index"
      };
    });
    common_vendor.onShareTimeline(() => {
      return {
        title: "骑小帮出行"
      };
    });
    const showCompass = common_vendor.ref(true);
    const reverseGeocode = (latitude2, longitude2) => {
      amap.getRegeo({
        location: `${longitude2},${latitude2}`,
        success: (res) => {
          if (res[0] && res[0].regeocodeData) {
            common_vendor.index.__f__("log", "at pages/help/index.vue:163", "ress", res);
            currentAddress.value = res[0].name ? res[0].name : res[0].regeocodeData.formatted_address;
            markers.value[0].callout.content = currentAddress.value;
          } else {
            common_vendor.index.showToast({
              title: "获取地址失败",
              icon: "none"
            });
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/help/index.vue:175", "逆地理编码失败：", err);
          common_vendor.index.showToast({
            title: "获取地址失败，请稍后重试",
            icon: "none"
          });
        }
      });
    };
    let onMapTap = (e) => {
      let { latitude: tapLatitude, longitude: tapLongitude } = e.detail;
      locationInfo.value = { latitude: tapLatitude, longitude: tapLongitude };
      common_vendor.index.__f__("log", "at pages/help/index.vue:188", "点击位置:", locationInfo.value);
      longitude.value = tapLongitude;
      latitude.value = tapLatitude;
      markers.value[0].latitude = tapLatitude;
      markers.value[0].longitude = tapLongitude;
      reverseGeocode(latitude.value, longitude.value);
    };
    const getweizhi = () => {
      getCurrentLocation();
    };
    const handleCategorySelect = (index) => {
      chooseCategoryIndex.value = index;
      chooseItemId.value = 0;
      chooseItem.value = null;
    };
    const handleItemSelect = (item) => {
      chooseItemId.value = item.id;
      chooseItem.value = item;
    };
    const shopServices = async () => {
      var _a;
      const res = await service_sys_shop.rescueList({});
      if (res && Array.isArray((_a = res.data) == null ? void 0 : _a.data)) {
        rescueCategories.value = res.data.data;
      }
    };
    const deletePic = (event) => {
      fileList.value.splice(event.index, 1);
      img.value.splice(event.index, 1);
    };
    const afterRead = async (event) => {
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      userInfo.value = utils_authGuard.getStoredUserInfo();
      const lists = [].concat(event.file);
      const firstFileIndex = fileList.value.length;
      lists.forEach((item) => {
        fileList.value.push({
          ...item,
          status: "uploading",
          message: "上传中"
        });
      });
      try {
        const results = await Promise.all(lists.map((item) => uploadFilePromise(item.url)));
        results.forEach((result, index) => {
          fileList.value[firstFileIndex + index] = {
            ...lists[index],
            status: "success",
            message: "",
            url: `${config_config.baseimage}${result}`
          };
        });
        img.value.push(...results);
      } catch (error) {
        fileList.value.splice(firstFileIndex, lists.length);
        common_vendor.index.showToast({
          title: typeof (error == null ? void 0 : error.message) === "string" ? error.message : "图片上传失败，请重试",
          icon: "none"
        });
      }
    };
    const normalizeUploadPath = (data) => {
      if (data === null || data === void 0)
        return "";
      if (typeof data === "object") {
        return normalizeUploadPath(data.data ?? data.url ?? data.path ?? data.file);
      }
      if (typeof data !== "string") {
        return typeof data === "number" ? String(data) : "";
      }
      const value = data.trim();
      if (!value)
        return "";
      try {
        const parsed = JSON.parse(value);
        return parsed === value ? value : normalizeUploadPath(parsed);
      } catch (error) {
        return value.replace(/^"|"$/g, "");
      }
    };
    const uploadFilePromise = (url) => {
      return new Promise((resolve, reject) => {
        common_vendor.index.uploadFile({
          url: `${config_config.base.req.mapUrl}upimg`,
          filePath: url,
          name: "img",
          formData: {
            uid: userInfo.value.id
          },
          success: (res) => {
            const imagePath = normalizeUploadPath(res.data);
            if (res.statusCode !== 200 || !imagePath) {
              reject(new Error("图片上传失败"));
              return;
            }
            resolve(imagePath);
          },
          fail: (err) => {
            reject(err);
          }
        });
      });
    };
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
              // with:15,
              // height:20,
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
          reverseGeocode(latitude.value, longitude.value);
          common_vendor.index.__f__("log", "at pages/help/index.vue:324", "当前位置的经纬度：", res.longitude, res.latitude);
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/help/index.vue:327", "获取位置失败：", err);
        }
      });
    };
    common_vendor.onReady(() => {
      common_vendor.index.hideTabBar();
    });
    const extractOrderId = (data) => {
      if (data === null || data === void 0)
        return "";
      if (typeof data === "object") {
        return data.id || data.orderid || data.orderId || "";
      }
      const value = String(data).trim();
      if (!value || value === "[object Object]")
        return "";
      try {
        const parsed = JSON.parse(value);
        return typeof parsed === "object" ? (parsed == null ? void 0 : parsed.id) || (parsed == null ? void 0 : parsed.orderid) || (parsed == null ? void 0 : parsed.orderId) || "" : String(parsed);
      } catch (error) {
        return value;
      }
    };
    const findSubmittedOrder = async (submittedAt) => {
      var _a;
      try {
        const res = await service_sys_service.ownOrder({
          userid: userInfo.value.id,
          identity: 1
        }, { hideLoad: true, hideErrorToast: true });
        const orderList = Array.isArray((_a = res.data) == null ? void 0 : _a.data) ? res.data.data : [];
        const finalText = String(text.value || "").trim();
        return orderList.filter((item) => {
          const addtime = new Date(String(item.addtime || "").replace(/-/g, "/").replace("T", " ").split(".")[0]).getTime();
          return Number(item.type) === 1 && String(item.serviceid) === String(chooseItemId.value) && String(item.text || "").trim() === finalText && Number.isFinite(addtime) && addtime >= submittedAt - 12e4;
        }).sort((a, b) => {
          const timeA = new Date(String(a.addtime || "").replace(/-/g, "/").replace("T", " ").split(".")[0]).getTime();
          const timeB = new Date(String(b.addtime || "").replace(/-/g, "/").replace("T", " ").split(".")[0]).getTime();
          return timeB - timeA;
        })[0];
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/help/index.vue:383", "核实救援订单失败:", error);
        return null;
      }
    };
    const openSubmittedOrder = (orderId) => new Promise((resolve) => {
      common_vendor.index.showToast({
        title: "下单成功",
        icon: "success"
      });
      setTimeout(() => {
        const url = orderId ? `/pages/my/order/orderdetail?orderid=${encodeURIComponent(orderId)}` : "/pages/my/order/order";
        common_vendor.index.navigateTo({
          url,
          complete: resolve
        });
      }, 500);
    });
    const handleRequest = async () => {
      var _a, _b;
      if (isSubmitting.value)
        return;
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      userInfo.value = utils_authGuard.getStoredUserInfo();
      if (!chooseItem.value || !String(text.value || "").trim() || !img.value.length) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      if (!longitude.value || !latitude.value || currentAddress.value === "正在获取当前位置...") {
        common_vendor.index.showToast({
          title: "地理位置获取失败",
          icon: "none"
        });
        return;
      }
      isSubmitting.value = true;
      const submittedAt = Date.now();
      try {
        const res = await service_sys_service.servicePublish({
          uid: userInfo.value.id,
          serviceid: chooseItem.value.id,
          text: String(text.value).trim(),
          img: img.value,
          longitude: longitude.value,
          latitude: latitude.value,
          place: currentAddress.value
        }, { hideErrorToast: true });
        if (String((_a = res.data) == null ? void 0 : _a.code) !== "200") {
          throw res.data || new Error("下单失败");
        }
        const orderId = extractOrderId((_b = res.data) == null ? void 0 : _b.data);
        if (orderId) {
          await openSubmittedOrder(orderId);
          return;
        }
        const order = await findSubmittedOrder(submittedAt);
        await openSubmittedOrder(order == null ? void 0 : order.id);
      } catch (error) {
        const order = await findSubmittedOrder(submittedAt);
        if (order == null ? void 0 : order.id) {
          await openSubmittedOrder(order.id);
          return;
        }
        const message = typeof (error == null ? void 0 : error.message) === "string" ? error.message : typeof (error == null ? void 0 : error.msg) === "string" ? error.msg : "下单状态未确认，请到服务订单中查看后再重试";
        common_vendor.index.showToast({
          title: message,
          icon: "none",
          duration: 3e3
        });
      } finally {
        isSubmitting.value = false;
      }
    };
    common_vendor.onMounted(async () => {
      try {
        getCurrentLocation();
        shopServices();
        if (utils_authGuard.isLoggedIn()) {
          userInfo.value = utils_authGuard.getStoredUserInfo();
        } else {
          userInfo.value = null;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/help/index.vue:478", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.p({
          tabBarShow: 2
        }),
        b: `${common_vendor.unref(config_config.baseimg)}/ding.png`,
        c: common_vendor.o(getweizhi),
        d: longitude.value,
        e: latitude.value,
        f: markers.value,
        g: showCompass.value,
        h: common_vendor.o((...args) => common_vendor.unref(onMapTap) && common_vendor.unref(onMapTap)(...args)),
        i: `${common_vendor.unref(config_config.baseimg)}/lan-local.png`,
        j: common_vendor.t(currentAddress.value),
        k: common_vendor.f(rescueCategories.value, (category, index, i0) => {
          return {
            a: common_vendor.t(category.name),
            b: category.id,
            c: chooseCategoryIndex.value === index ? 1 : "",
            d: common_vendor.o(($event) => handleCategorySelect(index), category.id)
          };
        }),
        l: currentItems.value.length
      }, currentItems.value.length ? {
        m: common_vendor.f(currentItems.value, (item, k0, i0) => {
          return {
            a: common_vendor.t(item.name),
            b: common_vendor.t(item.price),
            c: item.id,
            d: chooseItemId.value === item.id ? 1 : "",
            e: common_vendor.o(($event) => handleItemSelect(item), item.id)
          };
        })
      } : {}, {
        n: text.value,
        o: common_vendor.o(($event) => text.value = $event.detail.value),
        p: common_vendor.o(afterRead),
        q: common_vendor.o(deletePic),
        r: common_vendor.p({
          width: "95",
          height: "95",
          fileList: fileList.value,
          name: "default",
          multiple: true,
          maxCount: 6,
          previewImage: true,
          uploadIcon: "plus",
          imageMode: "aspectFill",
          previewImage: true
        }),
        s: common_vendor.o(getweizhi),
        t: common_vendor.t(isSubmitting.value ? "提交中..." : "请求救援"),
        v: isSubmitting.value ? 1 : "",
        w: common_vendor.o(handleRequest),
        x: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-e6af2099"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/help/index.js.map
