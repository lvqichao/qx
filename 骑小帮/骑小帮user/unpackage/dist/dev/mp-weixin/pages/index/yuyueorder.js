"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_shop = require("../../service/sys/shop.js");
const service_sys_service = require("../../service/sys/service.js");
const service_sys_user = require("../../service/sys/user.js");
const utils_authGuard = require("../../utils/authGuard.js");
if (!Array) {
  const _easycom_up_datetime_picker2 = common_vendor.resolveComponent("up-datetime-picker");
  const _easycom_up_upload2 = common_vendor.resolveComponent("up-upload");
  (_easycom_up_datetime_picker2 + _easycom_up_upload2)();
}
const _easycom_up_datetime_picker = () => "../../uni_modules/uview-plus/components/u-datetime-picker/u-datetime-picker.js";
const _easycom_up_upload = () => "../../uni_modules/uview-plus/components/u-upload/u-upload.js";
if (!Math) {
  (_easycom_up_datetime_picker + _easycom_up_upload)();
}
const _sfc_main = {
  __name: "yuyueorder",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const shopid = common_vendor.ref();
    const longitude = common_vendor.ref();
    const latitude = common_vendor.ref();
    const longitudeS = common_vendor.ref();
    const latitudeS = common_vendor.ref();
    const shangjiadetails = common_vendor.ref({});
    const text = common_vendor.ref();
    const vehicles = common_vendor.ref([]);
    const chooseVehicle = common_vendor.ref("请选择预约车辆");
    const vehicleIndex = common_vendor.ref(0);
    const faultTypes = common_vendor.ref([]);
    const chooseFaultType = common_vendor.ref("请选择故障类型");
    const faultTypeIndex = common_vendor.ref(0);
    const show = common_vendor.ref(false);
    const nowTime = common_vendor.ref((/* @__PURE__ */ new Date()).getTime());
    const yuyueTime = common_vendor.ref("请选择预约时间");
    const fileList = common_vendor.ref([]);
    const img = common_vendor.ref([]);
    common_vendor.ref("");
    common_vendor.ref("");
    common_vendor.ref("");
    const getshopinfo = async () => {
      const res = await service_sys_shop.shopInfo({
        shopid: shopid.value,
        longitude: longitude.value,
        latitude: latitude.value
      });
      if (res.data.code == "200") {
        shangjiadetails.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/index/yuyueorder.vue:176", "商家详情", shangjiadetails.value);
        longitudeS.value = parseFloat(shangjiadetails.value.longitude);
        latitudeS.value = parseFloat(shangjiadetails.value.latitude);
      }
    };
    const openNavigation = () => {
      common_vendor.index.__f__("log", "at pages/index/yuyueorder.vue:182", "open");
      common_vendor.index.openLocation({
        latitude: latitudeS.value,
        longitude: longitudeS.value,
        name: shangjiadetails.value.shop_name,
        address: shangjiadetails.value.place,
        scale: 18
        // 缩放比例
      });
    };
    const makePhone = async () => {
      if (!await utils_authGuard.ensureLogin())
        return;
      common_vendor.index.makePhoneCall({
        phoneNumber: shangjiadetails.value.contact_phone
      });
    };
    const getMyCycleLists = async () => {
      const res = await service_sys_user.getCycleList({
        uid: userInfo.value.id
      });
      if (res.data.code == "200") {
        vehicles.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/index/yuyueorder.vue:203", "车辆列表", vehicles.value);
      }
    };
    const shopServices = async () => {
      const res = await service_sys_shop.shopService({});
      if (res) {
        faultTypes.value = res.data.data;
      }
    };
    const handleVehicleChange = (e) => {
      vehicleIndex.value = e.detail.value;
      chooseVehicle.value = vehicles.value[vehicleIndex.value].name;
    };
    const handleFaultTypeChange = (e) => {
      faultTypeIndex.value = e.detail.value;
      chooseFaultType.value = faultTypes.value[faultTypeIndex.value].name;
    };
    const chooseYuyueTime = () => {
      show.value = true;
    };
    const closeTime = () => {
      show.value = false;
    };
    function formatDateTime(timestamp) {
      const date = new Date(timestamp);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    }
    const confirmTime = (e) => {
      common_vendor.index.__f__("log", "at pages/index/yuyueorder.vue:232", e);
      yuyueTime.value = formatDateTime(e.value);
      common_vendor.index.__f__("log", "at pages/index/yuyueorder.vue:234", yuyueTime.value);
      show.value = false;
    };
    const cancelTime = () => {
      show.value = false;
    };
    const deletePic = (event) => {
      fileList.value.splice(event.index, 1);
      jobdetails.value.img.splice(event.index, 1);
    };
    const afterRead = async (event) => {
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      userInfo.value = utils_authGuard.getStoredUserInfo();
      let lists = [].concat(event.file);
      fileList.value.length;
      lists.map((item) => {
        fileList.value.push({
          ...item,
          status: "uploading",
          message: "上传中"
        });
      });
      common_vendor.index.__f__("log", "at pages/index/yuyueorder.vue:261", lists);
      const uploadPromises = lists.map((list) => uploadFilePromise(list.url));
      const results = await Promise.all(uploadPromises);
      results.forEach((result, index) => {
        const fileIndex = fileList.value.length - lists.length + index;
        fileList.value[fileIndex] = {
          ...lists[index],
          status: "success",
          message: "",
          // url: result,
          url: `${config_config.baseimage}${result}`
        };
      });
      common_vendor.index.__f__("log", "at pages/index/yuyueorder.vue:275", "fileList.value", fileList.value);
    };
    const uploadFilePromise = (url) => {
      return new Promise((resolve, reject) => {
        common_vendor.index.uploadFile({
          url: `${config_config.base.req.mapUrl}upimg`,
          // 示例接口地址
          filePath: url,
          name: "img",
          formData: {
            uid: userInfo.value.id
          },
          success: (res) => {
            img.value.push(res.data);
            setTimeout(() => {
              resolve(res.data);
            }, 1e3);
          },
          fail: (err) => {
            reject(err);
          }
        });
      });
    };
    const onSubmit = async () => {
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      userInfo.value = utils_authGuard.getStoredUserInfo();
      if (!(vehicleIndex.value + 1) || !(faultTypeIndex.value + 1) || !text.value || !img.value.length || !yuyueTime.value) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      const res = await service_sys_service.publishTwo({
        uid: userInfo.value.id,
        shopid: shopid.value,
        cycleid: vehicles.value[vehicleIndex.value].id,
        serviceid: faultTypes.value[faultTypeIndex.value].id,
        text: text.value,
        img: img.value,
        servetime: yuyueTime.value
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "预约成功",
          icon: "success"
        });
      }
    };
    common_vendor.onLoad((options) => {
      common_vendor.index.__f__("log", "at pages/index/yuyueorder.vue:329", options);
      shopid.value = parseInt(options.shopid);
      longitude.value = parseFloat(options.longitudeUser);
      latitude.value = parseFloat(options.latitudeUser);
      getshopinfo();
    });
    common_vendor.onMounted(async () => {
      try {
        if (await utils_authGuard.ensureLoginAndCertified()) {
          userInfo.value = utils_authGuard.getStoredUserInfo();
          getMyCycleLists();
          shopServices();
        } else {
          userInfo.value = null;
          common_vendor.index.__f__("warn", "at pages/index/yuyueorder.vue:343", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/yuyueorder.vue:346", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d;
      return {
        a: (_a = shangjiadetails.value) == null ? void 0 : _a.logo_img,
        b: common_vendor.t((_b = shangjiadetails.value) == null ? void 0 : _b.shop_name),
        c: `${common_vendor.unref(config_config.baseimg)}/xing.png`,
        d: common_vendor.f((_c = shangjiadetails.value) == null ? void 0 : _c.tag, (serviceItem, sIndex, i0) => {
          return {
            a: common_vendor.t(serviceItem),
            b: sIndex
          };
        }),
        e: common_vendor.t((_d = shangjiadetails.value) == null ? void 0 : _d.service_time),
        f: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        g: common_vendor.t(shangjiadetails.value.city),
        h: common_vendor.t(shangjiadetails.value.place),
        i: common_vendor.t(shangjiadetails.value.distance.toFixed(1)),
        j: `${common_vendor.unref(config_config.baseimg)}/nav.png`,
        k: common_vendor.o(openNavigation),
        l: `${common_vendor.unref(config_config.baseimg)}/phone.png`,
        m: common_vendor.o(makePhone),
        n: common_vendor.t(chooseVehicle.value),
        o: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        p: chooseVehicle.value === "请选择预约车辆" ? "#999" : "#000",
        q: vehicles.value,
        r: common_vendor.o(handleVehicleChange),
        s: common_vendor.t(chooseFaultType.value),
        t: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        v: chooseFaultType.value === "请选择故障类型" ? "#999" : "#333",
        w: faultTypes.value,
        x: common_vendor.o(handleFaultTypeChange),
        y: text.value,
        z: common_vendor.o(($event) => text.value = $event.detail.value),
        A: common_vendor.o(closeTime),
        B: common_vendor.o(cancelTime),
        C: common_vendor.o(confirmTime),
        D: common_vendor.o(($event) => yuyueTime.value = $event),
        E: common_vendor.p({
          show: show.value,
          minDate: nowTime.value,
          mode: "date",
          confirmColor: "#07c160",
          closeOnClickOverlay: true,
          modelValue: yuyueTime.value
        }),
        F: common_vendor.t(yuyueTime.value),
        G: yuyueTime.value === "请选择预约时间" ? "#999" : "#000",
        H: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        I: common_vendor.o(chooseYuyueTime),
        J: common_vendor.o(afterRead),
        K: common_vendor.o(deletePic),
        L: common_vendor.p({
          width: "82",
          height: "82",
          fileList: fileList.value,
          name: "default",
          multiple: true,
          maxCount: 6,
          previewImage: true,
          uploadIcon: "plus",
          imageMode: "aspectFill",
          previewImage: true
        }),
        M: common_vendor.o(onSubmit),
        N: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-34941f5a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/yuyueorder.js.map
