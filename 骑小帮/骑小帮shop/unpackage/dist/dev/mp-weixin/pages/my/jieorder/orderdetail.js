"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_service = require("../../../service/sys/service.js");
const service_sys_shop = require("../../../service/sys/shop.js");
const service_sys_pay = require("../../../service/sys/pay.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
const service_sys_user = require("../../../service/sys/user.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const POLLING_INTERVAL = 5e3;
const _sfc_main = {
  __name: "orderdetail",
  setup(__props) {
    const amapFile = require("../../../static/libs/amap-wx.130.js");
    const amap = new amapFile.AMapWX({
      key: config_config.apiKey
      // 👈 这里填高德小程序Key
    });
    const userInfo = common_vendor.ref();
    const yonghuInformation = common_vendor.ref();
    const yonghuid = common_vendor.ref();
    const orderid = common_vendor.ref();
    const orderDetails = common_vendor.ref({});
    const publishTime = common_vendor.ref();
    const serviceTypes = common_vendor.ref([{ id: 1, name: "道路救援" }, { id: 2, name: "预约上门" }]);
    const services = common_vendor.ref([]);
    const rescueItems = common_vendor.ref([]);
    const getServiceName = (serviceid) => {
      const s = services.value.find((service) => service.id === serviceid);
      if (s)
        return s.name;
      const r = rescueItems.value.find((service) => service.id === serviceid);
      return r ? r.name : "";
    };
    const price = common_vendor.ref();
    const price1 = common_vendor.ref();
    const price2 = common_vendor.ref();
    const from = common_vendor.ref();
    const entry = common_vendor.ref("my");
    const orderListUrl = common_vendor.computed(() => entry.value === "home" ? "/pages/my/order/order?entry=home" : "/pages/my/order/order");
    common_vendor.ref(false);
    const lufei1 = common_vendor.ref();
    const lufei2 = common_vendor.ref();
    common_vendor.ref(null);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const isUploadLocation = common_vendor.ref(false);
    common_vendor.ref();
    const longitude = common_vendor.ref(113.61332);
    const latitude = common_vendor.ref(34.74821);
    common_vendor.ref(null);
    const currentAddress = common_vendor.ref("正在获取当前位置...");
    const distance = common_vendor.ref();
    const kmdistance = common_vendor.ref();
    const midistance = common_vendor.ref();
    const isArrive = common_vendor.ref(false);
    const isPriceEditing = common_vendor.ref(false);
    const isPageLoaded = common_vendor.ref(false);
    const markers = common_vendor.ref([{
      id: 1,
      latitude: 113.61332,
      longitude: 34.74821,
      callout: {
        content: ``,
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
      // with:30,
      // height:30
    }]);
    common_vendor.ref(null);
    const polyline = common_vendor.ref([]);
    const kaishiorder = common_vendor.ref(false);
    let pollingTimer = common_vendor.ref(null);
    const getuserinformation = async () => {
      const res = await service_sys_user.getuserInfo({
        uid: yonghuid.value
      }, { hideLoad: true });
      if (res.data.code == "200") {
        yonghuInformation.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:250", "申请人信息", res);
      }
    };
    const showCompass = common_vendor.ref(true);
    const shopServices = async () => {
      var _a;
      const [svc, rescue] = await Promise.all([
        service_sys_shop.shopService({}),
        service_sys_shop.rescueList({}).catch(() => null)
      ]);
      if (svc && svc.data.code == "200") {
        services.value = svc.data.data;
      }
      const list = [];
      (((_a = rescue == null ? void 0 : rescue.data) == null ? void 0 : _a.data) || []).forEach((c) => {
        (c.items || []).forEach((i) => list.push({ id: i.id, name: i.name }));
      });
      rescueItems.value = list;
    };
    const openNavigation = () => {
      common_vendor.index.openLocation({
        latitude: parseFloat(orderDetails.value.latitude),
        longitude: parseFloat(orderDetails.value.longitude),
        name: "目的地",
        address: orderDetails.value.place,
        scale: 18
        // 缩放比例
      });
    };
    const makePhone = (phone) => {
      common_vendor.index.makePhoneCall({
        phoneNumber: phone
      });
    };
    const previewImage = (currentIndex) => {
      common_vendor.index.previewImage({
        current: currentIndex,
        // 当前显示的图片 URL
        urls: orderDetails.value.img,
        // 需要预览的图片 URL 列表
        success: (res) => {
        },
        fail: (err) => {
        }
      });
    };
    function timeDifference(timeStr) {
      const iosCompatibleStr = timeStr.replace(/-/g, "/").replace("T", " ").split(".")[0];
      const pastTime = new Date(iosCompatibleStr);
      const currentTime = /* @__PURE__ */ new Date();
      const timeDifferenceMs = currentTime - pastTime;
      if (timeDifferenceMs < 0) {
        return "刚刚";
      }
      const days = Math.floor(timeDifferenceMs / (1e3 * 60 * 60 * 24));
      const hours = Math.floor(timeDifferenceMs % (1e3 * 60 * 60 * 24) / (1e3 * 60 * 60));
      const minutes = Math.floor(timeDifferenceMs % (1e3 * 60 * 60) / (1e3 * 60));
      if (days > 0) {
        return `${days}天前`;
      } else if (hours > 0) {
        return `${hours}小时前`;
      } else if (minutes < 1) {
        return "刚刚";
      } else {
        return `${minutes}分钟前`;
      }
    }
    const orderDetail = async () => {
      const res = await service_sys_service.serviceInfo({
        orderid: orderid.value
      }, { hideLoad: true });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:327", "服务订单详情", res);
        orderDetails.value = res.data.data;
        longitude.value = parseFloat(orderDetails.value.longitude);
        latitude.value = parseFloat(orderDetails.value.latitude);
        common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:331", longitude.value, latitude.value);
        const result = res.data.data;
        yonghuid.value = result.userid;
        getuserinformation();
        if (!isPageLoaded.value) {
          price1.value = result.price4;
          price2.value = result.price3;
          isPageLoaded.value = true;
          getCurrentLocation();
        }
        if (isPriceEditing.value) {
          price1.value = result.price4;
          price2.value = result.price3 ? result.price3 : 0;
        }
        if (result.price2) {
          price.value = parseFloat(result.price2);
        } else if (result.price1) {
          price.value = parseFloat(result.price1);
        } else if (result.price5) {
          price.value = [result.price3, result.price4, result.price5].map((price3) => parseFloat(price3) || 0).reduce((sum, num) => sum + num, 0);
        }
        publishTime.value = timeDifference(orderDetails.value.addtime);
        if (result.user_confirm == 1) {
          clearInterval(pollingTimer.value);
          stopPolling();
          stopriderPolling();
        }
        if (result.price2 || orderDetails.value.state == 0) {
          common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:364", "价格存在");
          stopPolling();
          if (orderDetails.value.arrivetime || orderDetails.value.state == 0) {
            common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:368", "已到达停止监听");
            stopriderPolling();
          } else {
            common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:373", "用户已支付成功，开始上传维修人员位置");
            togglePolling();
          }
        }
      }
    };
    let isPollingStarted = false;
    const startPolling = async () => {
      if (isPollingStarted) {
        common_vendor.index.__f__("warn", "at pages/my/jieorder/orderdetail.vue:383", "轮询已在运行，跳过启动");
        return;
      }
      isPollingStarted = true;
      await orderDetail();
      kaishiorder.value = true;
      if (pollingTimer.value)
        return;
      pollingTimer.value = setInterval(orderDetail, POLLING_INTERVAL);
      common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:400", "轮询已启动");
    };
    const stopPolling = () => {
      common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:404", "pollingTimer", pollingTimer.value);
      if (pollingTimer.value) {
        clearInterval(pollingTimer.value);
        pollingTimer.value = null;
        common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:408", "用户支付成功，轮询已停止");
      }
      isPollingStarted = false;
    };
    const getlufeiguiding = async () => {
      const res = await service_sys_pay.lufei({});
      if (res.data.code == "200") {
        lufei1.value = parseFloat(res.data.data[0]);
        lufei2.value = parseFloat(res.data.data[1]);
      }
    };
    const getDistance = (lat1, lon1, lat2, lon2) => {
      const R = 6371;
      const radLat1 = lat1 * Math.PI / 180;
      const radLon1 = lon1 * Math.PI / 180;
      const radLat2 = lat2 * Math.PI / 180;
      const radLon2 = lon2 * Math.PI / 180;
      const dLat = radLat2 - radLat1;
      const dLon = radLon2 - radLon1;
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(radLat1) * Math.cos(radLat2) * Math.sin(dLon / 2) ** 2;
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    };
    const getCurrentLocation = () => {
      common_vendor.index.getLocation({
        type: "gcj02",
        // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
        success: (rescurr) => {
          amap.getRegeo({
            location: `${rescurr.longitude},${rescurr.latitude}`,
            success: (res) => {
              if (res[0] && res[0].regeocodeData) {
                currentAddress.value = res[0].regeocodeData.formatted_address;
                const juli = getDistance(
                  //km
                  res[0].latitude,
                  res[0].longitude,
                  orderDetails.value.latitude,
                  orderDetails.value.longitude
                );
                midistance.value = `${(juli * 1e3).toFixed(0)}米`;
                kmdistance.value = `${juli.toFixed(2)}千米`;
                distance.value = juli >= 1 ? kmdistance.value : midistance.value;
                const etaMinutes = Math.ceil(parseFloat(midistance.value.match(/\d+/)[0]) / 333.6);
                markers.value = [
                  {
                    id: 1,
                    //用户位置
                    latitude: parseFloat(orderDetails.value.latitude),
                    longitude: parseFloat(orderDetails.value.longitude),
                    callout: {
                      content: orderDetails.value.user_confirm == 1 ? "订单已结束" : orderDetails.value.arrivetime ? "已到达" : `距离用户${distance.value},预计${etaMinutes}分钟到达`,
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
                common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:486", "当期那位置", markers.value);
              } else {
                common_vendor.index.showToast({
                  title: "获取地址失败",
                  icon: "none"
                });
              }
            },
            fail: (err) => {
              common_vendor.index.__f__("error", "at pages/my/jieorder/orderdetail.vue:495", "逆地理编码失败：", err);
              common_vendor.index.showToast({
                title: "获取地址失败，请稍后重试",
                icon: "none"
              });
            }
          });
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/my/jieorder/orderdetail.vue:504", "获取位置失败：", err);
        }
      });
    };
    const goback = () => {
      if (from.value == "order") {
        common_vendor.index.redirectTo({
          url: orderListUrl.value
        });
      } else if (from.value == "jiedan") {
        common_vendor.index.redirectTo({
          url: "/pages/my/jieorder/jieorder"
        });
      } else if (from.value == "qiang") {
        common_vendor.index.redirectTo({
          url: "/pages/help/index"
        });
      }
    };
    const sureJiedan = async () => {
      if (orderDetails.value.type == 1) {
        common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:585", kmdistance.value);
        if (parseFloat(kmdistance.value.replace(/[^\d.]/g, "")) > parseFloat(userInfo.value.serve_distance)) {
          common_vendor.index.showToast({
            title: "距离超出接单范围",
            icon: "none"
          });
          return;
        }
        if (!price1.value || !price2.value) {
          common_vendor.index.showToast({
            title: "请输入维修费及路费",
            icon: "none"
          });
          return;
        }
        if (parseFloat(price2.value) > lufei2.value || parseFloat(price2.value) < lufei1.value) {
          common_vendor.index.showToast({
            title: `路费金额限制在【${lufei1.value},${lufei2.value}元】之间`,
            icon: "none"
          });
          return;
        }
        const res = await service_sys_service.serviceAccept({
          orderid: orderid.value,
          shopid: userInfo.value.id,
          wx_price: price1.value,
          lf_price: price2.value
        });
        if (res.data.code == "200") {
          common_vendor.index.showToast({
            title: "接单成功,请尽快出发",
            icon: "none"
          });
          kaishiorder.value = true;
          startPolling();
          common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:621", "已接单，等待用户支付", res);
        }
      } else {
        const res = await service_sys_service.serviceAccept({
          orderid: orderid.value,
          shopid: userInfo.value.id,
          wx_price: 0,
          lf_price: 0
        });
        if (res.data.code == "200") {
          common_vendor.index.showToast({
            title: "请与用户电话联系",
            icon: "none",
            duration: 5e3
          });
          common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:637", "已接单，等待用户支付", res);
          orderDetail();
        }
      }
    };
    const sureChangePrice = async () => {
      if (!price1.value || isNaN(price1.value)) {
        common_vendor.index.showToast({ title: "请输入有效的维修费", icon: "none" });
        return;
      }
      parseFloat(price1.value) + parseFloat(price2.value) + parseFloat(orderDetails.value.price5);
      const res = await service_sys_service.changePrice({
        orderid: orderid.value,
        shopid: userInfo.value.id,
        wx_price: Number(price1.value),
        lf_price: Number(price2.value) || 0
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:659", "修改价格成功", res);
      }
    };
    const pollingActive = common_vendor.ref(false);
    const pollInterval = common_vendor.ref(null);
    const hasShownToast = common_vendor.ref(false);
    const weixiuUploadLocation = async () => {
      common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:680", "上传维修人员位置");
      try {
        const location = await new Promise((resolve, reject) => {
          common_vendor.index.getLocation({
            type: "gcj02",
            // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
            success: resolve,
            fail: (err) => {
              common_vendor.index.__f__("error", "at pages/my/jieorder/orderdetail.vue:687", "获取位置失败：", err);
              reject(err);
            }
          });
        });
        const uploadRes = await service_sys_service.uploadLocation({
          orderid: orderid.value,
          shopid: userInfo.value.id,
          longitude: location.longitude,
          latitude: location.latitude
        }, { hideLoad: true });
        common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:699", "weixiuUploadLocation", uploadRes);
        if (uploadRes.data.code === "200") {
          common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:702", "维修人员上传位置成功", uploadRes);
          isUploadLocation.value = true;
          const juli = getDistance(
            //km
            location.latitude,
            location.longitude,
            orderDetails.value.latitude,
            orderDetails.value.longitude
          );
          midistance.value = `${(juli * 1e3).toFixed(0)}米`;
          kmdistance.value = `${juli.toFixed(2)}千米`;
          distance.value = juli >= 1 ? kmdistance.value : midistance.value;
          const etaMinutes = Math.ceil(parseFloat(midistance.value.match(/\d+/)[0]) / 333.6);
          markers.value = [
            {
              id: 1,
              //用户位置
              latitude: parseFloat(orderDetails.value.latitude),
              longitude: parseFloat(orderDetails.value.longitude),
              callout: {
                content: `距离用户${distance.value},预计${etaMinutes}分钟到达`,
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
          common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:736", "markers", markers.value);
        } else {
          common_vendor.index.__f__("error", "at pages/my/jieorder/orderdetail.vue:738", "位置上传失败：", uploadRes.data.message || "未知错误");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/jieorder/orderdetail.vue:741", "位置上传失败：", error);
      }
    };
    const togglePolling = () => {
      common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:747", pollingActive.value);
      if (pollingActive.value) {
        stopriderPolling();
      } else {
        startupriderPolling();
      }
    };
    const startupriderPolling = () => {
      hasShownToast.value = false;
      pollingActive.value = true;
      weixiuUploadLocation();
      pollInterval.value = setInterval(async () => {
        common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:762", "5秒轮训");
        await weixiuUploadLocation();
      }, 5e3);
    };
    const stopriderPolling = () => {
      common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:770", "停止轮训", pollInterval.value);
      if (pollInterval.value) {
        clearInterval(pollInterval.value);
        pollInterval.value = null;
      }
      pollingActive.value = false;
    };
    const arrive = async () => {
      common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:780", "midistance", parseFloat(midistance.value.match(/\d+/)[0]));
      if (orderDetails.value.type == 1) {
        if (parseFloat(midistance.value.match(/\d+/)[0]) >= 200) {
          common_vendor.index.showToast({
            title: "距离用户位置较远",
            icon: "none"
          });
          return;
        }
      }
      const res = await service_sys_service.weixiuArrive({
        orderid: orderid.value,
        shopid: userInfo.value.id
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:795", "已到达维修地点");
        isArrive.value = true;
        common_vendor.index.offLocationChange();
        common_vendor.index.stopLocationUpdate();
        orderDetail();
        stopriderPolling();
        markers.value = [
          {
            id: 1,
            //用户位置
            latitude: parseFloat(orderDetails.value.latitude),
            longitude: parseFloat(orderDetails.value.longitude),
            callout: {
              content: `已到达`,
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
      }
    };
    const weixiuSuccess = async () => {
      const res = await service_sys_service.serviceFinish({
        orderid: orderid.value,
        shopid: userInfo.value.id
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:837", "维修完成");
        common_vendor.index.showToast({
          title: "提醒用户二次确认维修完成",
          icon: "none",
          duration: 300
          // 与跳转延时保持一致
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: orderListUrl.value
          });
        }, 3e3);
      }
    };
    common_vendor.onLoad((options) => {
      orderid.value = options.orderid;
      from.value = options.from;
      entry.value = options.entry === "home" ? "home" : "my";
    });
    common_vendor.onMounted(async () => {
      common_vendor.index.__f__("log", "at pages/my/jieorder/orderdetail.vue:856", "11111", markers);
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          shopServices();
          startPolling();
          getlufeiguiding();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/jieorder/orderdetail.vue:880", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/jieorder/orderdetail.vue:883", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f;
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: orderDetails.value.state == 0
      }, orderDetails.value.state == 0 ? {} : {}, {
        e: orderDetails.value.state !== 0
      }, orderDetails.value.state !== 0 ? {} : {}, {
        f: common_vendor.unref(titleHeight) + "px",
        g: orderDetails.value.type == 1
      }, orderDetails.value.type == 1 ? common_vendor.e({
        h: orderDetails.value.state == 0
      }, orderDetails.value.state == 0 ? {
        i: common_vendor.p({
          name: "clock-fill",
          color: "#F3AC40",
          size: "30"
        })
      } : {}, {
        j: orderDetails.value.state == 1
      }, orderDetails.value.state == 1 ? {
        k: common_vendor.p({
          name: "rmb-circle-fill",
          color: "#F3AC40",
          size: "30"
        })
      } : {}, {
        l: orderDetails.value.state == 2 && !orderDetails.value.arrivetime
      }, orderDetails.value.state == 2 && !orderDetails.value.arrivetime ? {
        m: common_vendor.p({
          name: "rewind-right-fill",
          color: "#F3AC40",
          size: "30"
        })
      } : {}, {
        n: orderDetails.value.state == 2 && orderDetails.value.arrivetime && orderDetails.value.user_confirm == 0
      }, orderDetails.value.state == 2 && orderDetails.value.arrivetime && orderDetails.value.user_confirm == 0 ? {
        o: common_vendor.p({
          name: "clock-fill",
          color: "#F3AC40",
          size: "30"
        })
      } : {}, {
        p: orderDetails.value.user_confirm == 1
      }, orderDetails.value.user_confirm == 1 ? {
        q: common_vendor.p({
          name: "checkmark-circle-fill",
          color: "#2cc580",
          size: "30"
        })
      } : {}, {
        r: orderDetails.value.state == 3
      }, orderDetails.value.state == 3 ? {
        s: common_vendor.p({
          name: "minus-circle-fill",
          color: "#F3AC40",
          size: "30"
        })
      } : {}, {
        t: common_vendor.t(orderDetails.value.price5 ? orderDetails.value.price5 : 0),
        v: orderDetails.value.state !== 2 && orderDetails.value.state !== 3
      }, orderDetails.value.state !== 2 && orderDetails.value.state !== 3 ? {
        w: price1.value,
        x: common_vendor.o(($event) => price1.value = $event.detail.value)
      } : {}, {
        y: orderDetails.value.state == 2 || orderDetails.value.state == 3
      }, orderDetails.value.state == 2 || orderDetails.value.state == 3 ? {
        z: common_vendor.t(orderDetails.value.price4)
      } : {}, {
        A: common_vendor.t(lufei1.value),
        B: common_vendor.t(lufei2.value),
        C: orderDetails.value.state !== 2 && orderDetails.value.state !== 3
      }, orderDetails.value.state !== 2 && orderDetails.value.state !== 3 ? {
        D: price2.value,
        E: common_vendor.o(($event) => price2.value = $event.detail.value)
      } : {}, {
        F: orderDetails.value.state == 2 || orderDetails.value.state == 3
      }, orderDetails.value.state == 2 || orderDetails.value.state == 3 ? {
        G: common_vendor.t(orderDetails.value.price3)
      } : {}, {
        H: common_vendor.t(price.value ? price.value : [orderDetails.value.price5, price1.value, price2.value].map((price3) => parseFloat(price3) || 0).reduce((sum, num) => sum + num, 0))
      }) : {}, {
        I: `${common_vendor.unref(config_config.baseimage)}${(_a = yonghuInformation.value) == null ? void 0 : _a.head_img}`,
        J: common_vendor.t(((_b = yonghuInformation.value) == null ? void 0 : _b.nickname) ? (_c = yonghuInformation.value) == null ? void 0 : _c.nickname : (_d = yonghuInformation.value) == null ? void 0 : _d.name),
        K: `${common_vendor.unref(config_config.baseimg)}/phone.png`,
        L: common_vendor.o(($event) => {
          var _a2;
          return makePhone((_a2 = yonghuInformation.value) == null ? void 0 : _a2.account_phone);
        }),
        M: orderDetails.value.type == 1
      }, orderDetails.value.type == 1 ? {
        N: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        O: common_vendor.t((_e = orderDetails.value) == null ? void 0 : _e.place)
      } : {}, {
        P: common_vendor.n(orderDetails.value.type == 2 ? "yuyueor" : ""),
        Q: common_vendor.t(getServiceName(orderDetails.value.serviceid)),
        R: common_vendor.t((_f = serviceTypes.value.find((item) => item.id === orderDetails.value.type)) == null ? void 0 : _f.name),
        S: common_vendor.t(orderDetails.value.text),
        T: common_vendor.t(publishTime.value),
        U: orderDetails.value.type == 2
      }, orderDetails.value.type == 2 ? {
        V: common_vendor.t(orderDetails.value.servetime)
      } : {}, {
        W: common_vendor.f(orderDetails.value.img, (item, index, i0) => {
          return {
            a: index,
            b: item,
            c: common_vendor.o(($event) => previewImage(index), index)
          };
        }),
        X: orderDetails.value.type == 1
      }, orderDetails.value.type == 1 ? {
        Y: longitude.value,
        Z: latitude.value,
        aa: markers.value,
        ab: common_vendor.o(openNavigation),
        ac: showCompass.value,
        ad: polyline.value
      } : {}, {
        ae: orderDetails.value.state == 0
      }, orderDetails.value.state == 0 ? {
        af: common_vendor.o(sureJiedan)
      } : {}, {
        ag: orderDetails.value.state == 1 && orderDetails.value.type == 1
      }, orderDetails.value.state == 1 && orderDetails.value.type == 1 ? {
        ah: common_vendor.o(sureChangePrice)
      } : {}, {
        ai: orderDetails.value.state == 2 || orderDetails.value.type == 2 && orderDetails.value.accepttime && orderDetails.value.user_confirm == 0
      }, orderDetails.value.state == 2 || orderDetails.value.type == 2 && orderDetails.value.accepttime && orderDetails.value.user_confirm == 0 ? common_vendor.e({
        aj: !orderDetails.value.arrivetime
      }, !orderDetails.value.arrivetime ? {
        ak: common_vendor.o(arrive)
      } : {}, {
        al: orderDetails.value.arrivetime && orderDetails.value.user_confirm == 0
      }, orderDetails.value.arrivetime && orderDetails.value.user_confirm == 0 ? {
        am: common_vendor.o(weixiuSuccess)
      } : {}) : {}, {
        an: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-692539e9"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/jieorder/orderdetail.js.map
