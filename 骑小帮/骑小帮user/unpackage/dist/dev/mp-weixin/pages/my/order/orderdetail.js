"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_service = require("../../../service/sys/service.js");
const service_sys_shop = require("../../../service/sys/shop.js");
const service_sys_pay = require("../../../service/sys/pay.js");
const service_sys_redpacket = require("../../../service/sys/redpacket.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
const utils_authGuard = require("../../../utils/authGuard.js");
const static_libs_amapWx_130 = require("../../../static/libs/amap-wx.130.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _easycom_up_input2 = common_vendor.resolveComponent("up-input");
  const _easycom_up_modal2 = common_vendor.resolveComponent("up-modal");
  const _easycom_up_toast2 = common_vendor.resolveComponent("up-toast");
  (_easycom_up_icon2 + _easycom_up_input2 + _easycom_up_modal2 + _easycom_up_toast2)();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_up_input = () => "../../../uni_modules/uview-plus/components/u-input/u-input.js";
const _easycom_up_modal = () => "../../../uni_modules/uview-plus/components/u-modal/u-modal.js";
const _easycom_up_toast = () => "../../../uni_modules/uview-plus/components/u-toast/u-toast.js";
if (!Math) {
  (_easycom_up_icon + _easycom_up_input + _easycom_up_modal + _easycom_up_toast)();
}
const RESCUE_CANCEL_WAIT_MINUTES = 10;
const POLL_INTERVAL = 5e3;
const ORDER_STATUS_PATCHES_KEY = "serviceOrderStatusPatches";
const _sfc_main = {
  __name: "orderdetail",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const orderid = common_vendor.ref();
    const orderDetails = common_vendor.ref({});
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
    const lufei = common_vendor.ref();
    const ispay = common_vendor.ref(false);
    const usablePackets = common_vendor.ref([]);
    const selectedPacket = common_vendor.ref(null);
    const packetsLoaded = common_vendor.ref(false);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const jiajiaprice = common_vendor.ref();
    const shopinformation = common_vendor.ref();
    const destination = common_vendor.ref();
    const comedistance = common_vendor.ref();
    const success = common_vendor.ref(false);
    const getweixiuLocation = common_vendor.ref(false);
    const longitude = common_vendor.ref();
    const latitude = common_vendor.ref();
    const riderPos = common_vendor.ref({
      longitude: "",
      latitude: ""
    });
    common_vendor.ref(null);
    const currentAddress = common_vendor.ref("正在获取当前位置...");
    common_vendor.ref();
    const markers = common_vendor.ref([{
      id: 1,
      latitude: 68.66,
      longitude: 26.59,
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
    const showCanot = common_vendor.ref(false);
    const modalcontent = common_vendor.ref("");
    const cancel = common_vendor.ref(false);
    common_vendor.ref(false);
    const uToastRef = common_vendor.ref(null);
    const polyline = common_vendor.ref([]);
    const showCompass = common_vendor.ref(true);
    const getlocal = common_vendor.ref(false);
    let pollTimer = null;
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
    const amap = new static_libs_amapWx_130.AMapWX({
      key: config_config.apiKey
    });
    const makePhone = async (phone) => {
      if (!await utils_authGuard.ensureLogin())
        return;
      common_vendor.index.makePhoneCall({
        phoneNumber: phone
      });
    };
    const orderDetail = async () => {
      const res = await service_sys_service.serviceInfo({
        orderid: orderid.value
      }, { hideLoad: true });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:300", "服务订单详情", res);
        orderDetails.value = {
          ...res.data.data,
          img: config_config.normalizeImageList(res.data.data.img)
        };
        const result = orderDetails.value;
        if (result.price1) {
          price.value = parseFloat(result.price1);
        } else if (result.price5) {
          price.value = parseFloat(result.price3) + parseFloat(result.price4) + parseFloat(result.price5);
        } else {
          price.value = parseFloat(result.price3) + parseFloat(result.price4);
        }
        if (result.price5) {
          jiajiaprice.value = parseFloat(result.price5);
        }
        lufei.value = parseFloat(result.price3);
        if (result.state == 1 && !packetsLoaded.value) {
          packetsLoaded.value = true;
          loadUsablePackets();
        }
        await getCurrentLocation();
        if (res.data.data.arrivetime) {
          stopPolling();
          if (res.data.data.user_confirm == 1) {
            stopOrderDetailPolling();
          }
          common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:334", "已到达停止监听");
        } else if (res.data.data.price2) {
          getshopinfo();
          common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:337", "用户已支付成功，开始获取维修人员位置");
          togglePolling(res.data.data.id);
        }
      }
    };
    const startOrderDetailPolling = () => {
      if (pollTimer)
        return;
      pollTimer = setInterval(async () => {
        common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:349", "轮询订单详情...");
        await orderDetail();
      }, POLL_INTERVAL);
    };
    const stopOrderDetailPolling = () => {
      if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
        common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:359", "用户支付成功，orderDetails轮询已停止");
      }
    };
    function timeDifference(timeStr) {
      const iosCompatibleStr = timeStr == null ? void 0 : timeStr.replace(/-/g, "/").replace("T", " ").split(".")[0];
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
        return `刚刚`;
      } else {
        return `${minutes}分钟前`;
      }
    }
    const addprice = async () => {
      if (!jiajiaprice.value) {
        common_vendor.index.showToast({
          title: "请输入价格",
          icon: "none"
        });
        return;
      }
      if (typeof jiajiaprice.value === "number" && jiajiaprice.value > 0 || typeof jiajiaprice.value === "string" && !isNaN(jiajiaprice.value) && Number(jiajiaprice.value) > 0) {
        common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:396", "价格为数字，且正值", jiajiaprice.value);
      } else {
        common_vendor.index.showToast({
          title: "请输入合理的价格",
          icon: "none"
        });
        return;
      }
      const res = await service_sys_service.priceup({
        userid: userInfo.value.id,
        orderid: orderid.value,
        up_price: jiajiaprice.value
      });
      common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:409", "111");
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:411", res);
      }
    };
    const onOrderImageError = (index, url, event) => {
      common_vendor.index.__f__("error", "at pages/my/order/orderdetail.vue:415", "订单图片加载失败", { url, event });
      if (Array.isArray(orderDetails.value.img)) {
        orderDetails.value.img[index] = "/static/logo.png";
      }
    };
    const previewImage = (currentIndex) => {
      common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:422", currentIndex, orderDetails.value.img);
      common_vendor.index.previewImage({
        current: currentIndex,
        // 当前显示的图片 URL
        urls: orderDetails.value.img,
        // 需要预览的图片 URL 列表
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:427", "预览成功", res);
        },
        fail: (err) => {
        }
      });
    };
    const getCurrentLocation = () => {
      common_vendor.index.getLocation({
        type: "gcj02",
        // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
        success: (rescurr) => {
          common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:439", rescurr);
          latitude.value = rescurr.latitude;
          longitude.value = rescurr.longitude;
          amap.getRegeo({
            location: `${longitude.value},${latitude.value}`,
            success: (res) => {
              if (res[0] && res[0].regeocodeData) {
                currentAddress.value = res[0].regeocodeData.formatted_address;
              } else {
                common_vendor.index.showToast({
                  title: "获取地址失败",
                  icon: "none"
                });
              }
            },
            fail: (err) => {
              common_vendor.index.__f__("error", "at pages/my/order/orderdetail.vue:469", "逆地理编码失败：", err);
              common_vendor.index.showToast({
                title: "获取地址失败，请稍后重试",
                icon: "none"
              });
            }
          });
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/my/order/orderdetail.vue:479", "获取位置失败：", err);
        }
      });
    };
    const getshopinfo = async () => {
      const res = await service_sys_shop.shopInfo({
        shopid: orderDetails.value.shopid,
        longitude: longitude.value,
        latitude: latitude.value
      }, { hideLoad: true });
      common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:489", "reresresresresrs", res);
      if (res.data.code == "200") {
        shopinformation.value = res.data.data;
        const etaMinutes = Math.ceil(shopinformation.value.distance / 333.6);
        if (orderDetails.value.arrivetime) {
          riderPos.value = {
            longitude: parseFloat(orderDetails.value.longitude),
            latitude: parseFloat(orderDetails.value.latitude)
          };
          markers.value = [
            {
              id: 1,
              //维修人员位置
              latitude: orderDetails.value.latitude,
              longitude: orderDetails.value.longitude,
              // iconPath: '/static/rider-location.png'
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
        } else if (orderDetails.value.user_confirm == 1) {
          markers.value = [
            {
              id: 1,
              //维修人员位置
              latitude: orderDetails.value.latitude,
              longitude: orderDetails.value.longitude,
              // iconPath: '/static/rider-location.png'
              callout: {
                content: `订单已结束`,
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
        } else {
          markers.value[0].callout.content = `维修人员距我${shopinformation.value.distance >= 1e3 ? `${(shopinformation.value.distance / 1e3).toFixed(1)}km` : `${shopinformation.value.distance.toFixed(1)}m`},预计${etaMinutes}分钟到达`;
        }
      }
    };
    const goback = () => {
      common_vendor.index.redirectTo({
        url: "/pages/my/order/order"
      });
    };
    const pollingActive = common_vendor.ref(false);
    const pollInterval = common_vendor.ref(null);
    const hasShownToast = common_vendor.ref(false);
    const getRiderLocation = async (orderid2) => {
      const res = await common_vendor.index.request({
        url: `/api/service/getLocation`.replace(config_config.base.req.baseUrl, config_config.base.req.mapUrl),
        method: "POST",
        data: {
          orderid: orderid2
        }
      }, { hideLoad: true });
      common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:637", "获取 维修人员位置信息", res);
      if (res.data.code == "200") {
        getweixiuLocation.value = true;
        getlocal.value = true;
        const data = res.data.data.split(",");
        destination.value = `${data[2]},${data[3]}`;
        let distanceInKm = parseFloat(data[4]);
        let distanceInM = (distanceInKm * 1e3).toFixed(0);
        if (distanceInKm >= 1) {
          comedistance.value = distanceInKm.toFixed(2) + " 千米";
        } else {
          comedistance.value = distanceInM + "米";
        }
        common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:656", "维修人员距离我", comedistance.value, distanceInKm);
        riderPos.value.longitude = parseFloat(data[2]);
        riderPos.value.latitude = parseFloat(data[3]);
        common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:659", "riderPos", riderPos);
        const etaMinutes = Math.ceil(parseFloat(distanceInM.match(/\d+/)[0]) / 333.6);
        markers.value = [
          {
            id: 1,
            //维修人员位置
            latitude: parseFloat(data[3]),
            longitude: parseFloat(data[2]),
            // iconPath: '/static/rider-location.png'
            callout: {
              content: `维修人员距我${comedistance.value},预计${etaMinutes}分钟到达`,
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
    const togglePolling = (orderId) => {
      if (pollingActive.value) {
        stopPolling();
      } else {
        startPolling(orderId);
      }
    };
    const startPolling = (orderId) => {
      hasShownToast.value = false;
      pollingActive.value = true;
      getRiderLocation(orderId);
      pollInterval.value = setInterval(async () => {
        await getRiderLocation(orderId);
      }, 5e3);
    };
    const stopPolling = () => {
      if (pollInterval.value) {
        clearInterval(pollInterval.value);
        pollInterval.value = null;
      }
      pollingActive.value = false;
    };
    common_vendor.onUnmounted(() => {
      stopOrderDetailPolling();
      stopPolling();
    });
    const saveOrderStatusPatch = (patch) => {
      let patches = {};
      const storedPatches = common_vendor.index.getStorageSync(ORDER_STATUS_PATCHES_KEY);
      if (storedPatches) {
        try {
          patches = typeof storedPatches === "string" ? JSON.parse(storedPatches) : storedPatches;
        } catch (error) {
          patches = {};
        }
      }
      patches[String(patch.id)] = patch;
      common_vendor.index.setStorageSync(ORDER_STATUS_PATCHES_KEY, JSON.stringify(patches));
    };
    const finishOrderCancellation = (message) => {
      orderDetails.value = {
        ...orderDetails.value,
        state: 3,
        user_confirm: 0
      };
      saveOrderStatusPatch({
        id: orderid.value,
        state: 3,
        user_confirm: 0,
        updatedAt: Date.now()
      });
      stopPolling();
      stopOrderDetailPolling();
      common_vendor.index.setStorageSync("serviceOrderTargetTab", "cancelled");
      common_vendor.index.showToast({
        title: message || "订单已取消",
        icon: "none"
      });
      setTimeout(() => {
        common_vendor.index.redirectTo({
          url: "/pages/my/order/order"
        });
      }, 800);
    };
    const confirm = async () => {
      if (cancel.value)
        return;
      cancel.value = true;
      try {
        const res = await service_sys_service.userCancel({
          orderid: orderid.value,
          userid: userInfo.value.id
        });
        if (res.data.code == "200") {
          finishOrderCancellation(res.data.msg);
        }
      } finally {
        cancel.value = false;
        showCanot.value = false;
      }
    };
    const close = () => {
      showCanot.value = false;
    };
    const cancelmodal = () => {
      showCanot.value = false;
    };
    const parseOrderTime = (timeStr) => {
      const iosCompatibleStr = timeStr == null ? void 0 : timeStr.replace(/-/g, "/").replace("T", " ").split(".")[0];
      const parsedTime = new Date(iosCompatibleStr);
      return Number.isNaN(parsedTime.getTime()) ? null : parsedTime;
    };
    const getElapsedMinutes = (timeStr) => {
      const pastTime = parseOrderTime(timeStr);
      if (!pastTime)
        return 0;
      const timeDifferenceMs = Date.now() - pastTime.getTime();
      if (timeDifferenceMs < 0)
        return -1;
      return Math.floor(timeDifferenceMs / (1e3 * 60));
    };
    const getpayminutes = (timeStr) => {
      return getElapsedMinutes(timeStr);
    };
    const cancelOrder = async () => {
      if (cancel.value)
        return;
      const rescueOrderCancelMinutes = getElapsedMinutes(orderDetails.value.addtime);
      if (Number(orderDetails.value.type) === 1 && rescueOrderCancelMinutes >= 0 && rescueOrderCancelMinutes < RESCUE_CANCEL_WAIT_MINUTES) {
        common_vendor.index.showToast({
          title: "请在10分钟后取消订单",
          icon: "none"
        });
        return;
      }
      if (orderDetails.value.arrivetime || getpayminutes(orderDetails.value.paytime) > 3 || getpayminutes(orderDetails.value.paytime) == -1) {
        showCanot.value = true;
        modalcontent.value = "您的救援师傅已经在您维修的路上出发时间超过了3分钟，取消订单需要支付跑腿费，是否取消救援订单";
        return;
      }
      cancel.value = true;
      try {
        const res = await service_sys_service.userCancel({
          orderid: orderid.value,
          userid: userInfo.value.id
        });
        if (res.data.code == "200") {
          finishOrderCancellation(res.data.msg);
        }
      } finally {
        cancel.value = false;
      }
    };
    const confirmOver = async () => {
      const res = await service_sys_service.userConfirm({
        userid: userInfo.value.id,
        orderid: orderid.value
      });
      if (res.data.code == "200") {
        success.value = true;
        orderDetails.value.user_confirm = 1;
        stopPolling();
      }
    };
    const loadUsablePackets = async () => {
      var _a, _b, _c;
      if (!((_a = userInfo.value) == null ? void 0 : _a.id) || !((_b = orderDetails.value) == null ? void 0 : _b.shopid))
        return;
      const price1 = Number(price.value || 0);
      if (price1 <= 0)
        return;
      const res = await service_sys_redpacket.redpacketUsable({
        uid: userInfo.value.id,
        shopid: orderDetails.value.shopid,
        price: price1,
        order_type: 1,
        serviceid: orderDetails.value.serviceid || 0
      });
      usablePackets.value = (((_c = res == null ? void 0 : res.data) == null ? void 0 : _c.code) == "200" ? res.data.data.platform : []) || [];
      if (selectedPacket.value) {
        const still = usablePackets.value.find((item) => Number(item.id) === Number(selectedPacket.value.id));
        selectedPacket.value = still ? { ...still } : null;
      }
    };
    const choosePacket = async () => {
      if (!usablePackets.value.length) {
        common_vendor.index.showToast({ title: "暂无可用红包", icon: "none" });
        return;
      }
      const options = usablePackets.value.map((item) => `¥${item.amount} ${item.name}`);
      options.unshift("不使用红包");
      const index = await new Promise((resolve) => {
        common_vendor.index.showActionSheet({
          itemList: options,
          success: (r) => resolve(r.tapIndex),
          fail: () => resolve(-1)
        });
      });
      if (index === -1)
        return;
      if (index === 0) {
        selectedPacket.value = null;
        return;
      }
      selectedPacket.value = { ...usablePackets.value[index - 1] };
    };
    const goPay = async () => {
      var _a;
      const des = `${(_a = serviceTypes.value.find((item) => item.id === orderDetails.value.type)) == null ? void 0 : _a.name}`;
      common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:879", "des", des);
      const result = await service_sys_pay.wxpay({
        uid: userInfo.value.id,
        identity: 1,
        order_id: orderDetails.value.id,
        des,
        red_packet_id: selectedPacket.value ? selectedPacket.value.id : 0,
        money: orderDetails.value.price1 * 100
        // money:0.01*100,
      });
      if (result.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:891", result);
        const payParams = result.data.data;
        await new Promise((resolve, reject) => {
          common_vendor.wx$1.requestPayment({
            timeStamp: payParams.timeStamp,
            // 时间戳
            nonceStr: payParams.nonceStr,
            // 随机字符串
            package: payParams.package,
            // 统一下单接口返回的 prepay_id 格式如：prepay_id=***
            signType: payParams.signType,
            // 签名类型
            paySign: payParams.paySign,
            // 签名
            success(res) {
              common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:902", "支付成功", res);
              common_vendor.wx$1.showToast({
                title: "支付成功",
                icon: "success"
              });
              ispay.value = true;
            },
            fail(err) {
              common_vendor.index.__f__("error", "at pages/my/order/orderdetail.vue:913", "支付失败", err);
              common_vendor.wx$1.showToast({
                title: "支付失败",
                icon: "none"
              });
            },
            complete(res) {
              common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:920", "支付完成", res);
            }
          });
        });
      }
    };
    common_vendor.onLoad((options) => {
      common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:947", options);
      orderid.value = options.orderid;
    });
    common_vendor.onMounted(async () => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          shopServices();
          await orderDetail();
          common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:963", orderDetails.value.longitude, orderDetails.value.latitude);
          if (!orderDetails.value.price2) {
            riderPos.value = {
              longitude: parseFloat(orderDetails.value.longitude),
              latitude: parseFloat(orderDetails.value.latitude)
            };
          }
          common_vendor.index.__f__("log", "at pages/my/order/orderdetail.vue:972", "111", riderPos.value);
          if (orderDetails.value.shopid) {
            getshopinfo();
          }
          startOrderDetailPolling();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/order/orderdetail.vue:978", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/order/orderdetail.vue:981", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: common_vendor.unref(titleHeight) + "px",
        e: orderDetails.value.type == 1
      }, orderDetails.value.type == 1 ? common_vendor.e({
        f: orderDetails.value.state == 0
      }, orderDetails.value.state == 0 ? {
        g: common_vendor.p({
          name: "clock-fill",
          color: "#F3AC40",
          size: "30"
        })
      } : {}, {
        h: orderDetails.value.state == 1
      }, orderDetails.value.state == 1 ? {
        i: common_vendor.p({
          name: "rmb-circle-fill",
          color: "#F3AC40",
          size: "30"
        })
      } : {}, {
        j: orderDetails.value.state == 2 && !orderDetails.value.arrivetime
      }, orderDetails.value.state == 2 && !orderDetails.value.arrivetime ? {
        k: common_vendor.p({
          name: "rewind-right-fill",
          color: "#F3AC40",
          size: "30"
        })
      } : {}, {
        l: orderDetails.value.state == 2 && orderDetails.value.arrivetime && orderDetails.value.user_confirm == 0
      }, orderDetails.value.state == 2 && orderDetails.value.arrivetime && orderDetails.value.user_confirm == 0 ? {
        m: common_vendor.p({
          name: "clock-fill",
          color: "#F3AC40",
          size: "30"
        })
      } : {}, {
        n: orderDetails.value.user_confirm == 1
      }, orderDetails.value.user_confirm == 1 ? {
        o: common_vendor.p({
          name: "checkmark-circle-fill",
          color: "#2cc580",
          size: "30"
        })
      } : {}, {
        p: orderDetails.value.state == 3
      }, orderDetails.value.state == 3 ? {
        q: common_vendor.p({
          name: "minus-circle-fill",
          color: "#F3AC40",
          size: "30"
        })
      } : {}, {
        r: orderDetails.value.state == 0
      }, orderDetails.value.state == 0 ? {
        s: common_vendor.o(($event) => jiajiaprice.value = $event),
        t: common_vendor.p({
          type: "digit",
          placeholder: "请输入加价金额(元)",
          inputAlign: "center",
          placeholderStyle: "font-size: 12px",
          border: "bottom",
          maxlength: "5",
          customStyle: {
            width: "200rpx"
          },
          modelValue: jiajiaprice.value
        }),
        v: common_vendor.o(addprice)
      } : {}, {
        w: orderDetails.value.state !== 0
      }, orderDetails.value.state !== 0 ? common_vendor.e({
        x: (_a = orderDetails.value) == null ? void 0 : _a.price5
      }, ((_b = orderDetails.value) == null ? void 0 : _b.price5) ? {
        y: common_vendor.t(jiajiaprice.value)
      } : {}, {
        z: (_c = orderDetails.value) == null ? void 0 : _c.price4
      }, ((_d = orderDetails.value) == null ? void 0 : _d.price4) ? {
        A: common_vendor.t(orderDetails.value.price4)
      } : {}, {
        B: (_e = orderDetails.value) == null ? void 0 : _e.price3
      }, ((_f = orderDetails.value) == null ? void 0 : _f.price3) ? {
        C: common_vendor.t(orderDetails.value.price3)
      } : {}, {
        D: common_vendor.t(orderDetails.value.price1)
      }) : {}) : {}, {
        E: orderDetails.value.state !== 0
      }, orderDetails.value.state !== 0 ? {
        F: (_g = shopinformation.value) == null ? void 0 : _g.logo_img,
        G: common_vendor.t((_h = shopinformation.value) == null ? void 0 : _h.shop_name),
        H: `${common_vendor.unref(config_config.baseimg)}/phone.png`,
        I: common_vendor.o(($event) => {
          var _a2;
          return makePhone((_a2 = shopinformation.value) == null ? void 0 : _a2.contact_phone);
        }),
        J: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        K: common_vendor.t((_i = shopinformation.value) == null ? void 0 : _i.place)
      } : {}, {
        L: common_vendor.t(getServiceName(orderDetails.value.serviceid)),
        M: common_vendor.t((_j = serviceTypes.value.find((item) => item.id === orderDetails.value.type)) == null ? void 0 : _j.name),
        N: common_vendor.t(orderDetails.value.text),
        O: orderDetails.value.type == 1
      }, orderDetails.value.type == 1 ? {
        P: common_vendor.t(orderDetails.value.city),
        Q: common_vendor.t(orderDetails.value.place)
      } : {}, {
        R: common_vendor.t(timeDifference(orderDetails.value.addtime)),
        S: common_vendor.f(orderDetails.value.img, (item, index, i0) => {
          return {
            a: index,
            b: item,
            c: common_vendor.o(($event) => previewImage(index), index),
            d: common_vendor.o(($event) => onOrderImageError(index, item, $event), index)
          };
        }),
        T: orderDetails.value.type == 1
      }, orderDetails.value.type == 1 ? {
        U: riderPos.value.longitude,
        V: riderPos.value.latitude,
        W: markers.value,
        X: showCompass.value,
        Y: polyline.value
      } : {}, {
        Z: orderDetails.value.state !== 3
      }, orderDetails.value.state !== 3 ? common_vendor.e({
        aa: orderDetails.value.state == 1 && orderDetails.value.type == 1
      }, orderDetails.value.state == 1 && orderDetails.value.type == 1 ? {
        ab: common_vendor.t(selectedPacket.value ? `已优惠￥${selectedPacket.value.amount}` : usablePackets.value.length ? `${usablePackets.value.length}个红包可用` : "暂无可用红包"),
        ac: common_vendor.p({
          name: "arrow-right",
          color: "#999",
          size: "14"
        }),
        ad: common_vendor.o(choosePacket)
      } : {}, {
        ae: orderDetails.value.state == 1 && orderDetails.value.type == 1
      }, orderDetails.value.state == 1 && orderDetails.value.type == 1 ? {
        af: common_vendor.o(goPay)
      } : {}, {
        ag: orderDetails.value.arrivetime && orderDetails.value.user_confirm == 0
      }, orderDetails.value.arrivetime && orderDetails.value.user_confirm == 0 ? {
        ah: common_vendor.o(confirmOver)
      } : {}) : {}, {
        ai: orderDetails.value.user_confirm == 0 && orderDetails.value.state != 3
      }, orderDetails.value.user_confirm == 0 && orderDetails.value.state != 3 ? {
        aj: orderDetails.value.state === 0 ? 1 : "",
        ak: common_vendor.o(cancelOrder)
      } : {}, {
        al: common_vendor.o(confirm),
        am: common_vendor.o(cancelmodal),
        an: common_vendor.o(close),
        ao: common_vendor.p({
          show: showCanot.value,
          content: modalcontent.value,
          closeOnClickOverlay: true,
          showCancelButton: true,
          contentTextAlign: "center",
          confirmColor: "#F3AC40",
          width: "500rpx"
        }),
        ap: common_vendor.sr(uToastRef, "aa66160a-10", {
          "k": "uToastRef"
        }),
        aq: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-aa66160a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/order/orderdetail.js.map
