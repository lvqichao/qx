"use strict";
const common_vendor = require("../../../common/vendor.js");
const service_sys_job = require("../../../service/sys/job.js");
const config_config = require("../../../config/config.js");
const service_sys_user = require("../../../service/sys/user.js");
const service_sys_shop = require("../../../service/sys/shop.js");
if (!Array) {
  const _easycom_r_text_ellipsis2 = common_vendor.resolveComponent("r-text-ellipsis");
  _easycom_r_text_ellipsis2();
}
const _easycom_r_text_ellipsis = () => "../../../uni_modules/r-text-ellipsis/components/r-text-ellipsis/r-text-ellipsis.js";
if (!Math) {
  _easycom_r_text_ellipsis();
}
const _sfc_main = {
  __name: "zhaopindetails",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const jobid = common_vendor.ref();
    const addid = common_vendor.ref();
    const addidentity = common_vendor.ref();
    const addUserInfo = common_vendor.ref();
    const addinfoShopName = common_vendor.ref();
    const addinfoImg = common_vendor.ref();
    const jobDetails = common_vendor.ref();
    const jobTypes = common_vendor.ref([]);
    const chooseType = common_vendor.ref();
    const isEdit = common_vendor.ref(false);
    const places = common_vendor.ref();
    const selectedAddress = common_vendor.ref("");
    const showRows = common_vendor.ref(10);
    const contactPhone = common_vendor.computed(() => {
      var _a, _b, _c, _d;
      const phone = ((_a = jobDetails.value) == null ? void 0 : _a.phone) || ((_b = addUserInfo.value) == null ? void 0 : _b.contact_phone) || ((_c = addUserInfo.value) == null ? void 0 : _c.phone) || ((_d = addUserInfo.value) == null ? void 0 : _d.mobile);
      return phone ? String(phone).trim() : "";
    });
    const amapFile = require("../../../static/libs/amap-wx.130.js");
    const amap = new amapFile.AMapWX({
      key: config_config.apiKey
      // 👈 这里填高德小程序Key
    });
    let longitude = common_vendor.ref(116.39742);
    let latitude = common_vendor.ref(39.909);
    common_vendor.ref(null);
    let markers = common_vendor.ref([
      {
        id: 1,
        latitude: 39.909,
        // 标记点纬度
        longitude: 116.39742,
        // 标记点经度
        // iconPath: `${baseimg}/biaodian2.png`, // 标记图标路径
        // width: 30,                    // 图标宽度
        // height: 30,                   // 图标高度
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
    ]);
    const getzhaopinDetails = async () => {
      var _a;
      const res = await service_sys_job.jobInfo({
        jobid: jobid.value
      });
      if (res.data.code == "200") {
        jobDetails.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/my/publish/zhaopindetails.vue:173", "jobDetails", jobDetails.value);
        longitude.value = parseFloat(jobDetails.value.longitude);
        latitude.value = parseFloat(jobDetails.value.latitude);
        addid.value = jobDetails.value.add_id;
        addidentity.value = jobDetails.value.add_identity;
        await getAddressFromCoordinates(latitude.value, longitude.value);
        if (addidentity.value == 1) {
          await getAddUserInfo(addid.value);
          addinfoImg.value = `${config_config.baseimage}${addUserInfo.value.head_img}`;
          addinfoShopName.value = addUserInfo.value.nickname;
        } else if (addidentity.value == 2) {
          await getAddShangInfo(addid.value);
          addinfoShopName.value = addUserInfo.value.shop_name;
          addinfoImg.value = addUserInfo.value.logo_img;
        }
        common_vendor.index.__f__("log", "at pages/my/publish/zhaopindetails.vue:189", "addUserInfo", addUserInfo.value);
      }
      const resUser = await service_sys_job.jobtypelist({
        uid: userInfo.value.id,
        identity: 1
      });
      const jobTypesUser = resUser.data.data;
      const resShang = await service_sys_job.jobtypelist({
        uid: userInfo.value.id,
        identity: 2
      });
      const jobTypesShang = resShang.data.data;
      jobTypes.value = [...jobTypesUser, ...jobTypesShang].reduce((acc, current) => {
        if (!acc.some((item) => item.id === current.id)) {
          acc.push(current);
        }
        return acc;
      }, []);
      chooseType.value = (_a = jobTypes.value.find((jobType) => jobType.id === jobDetails.value.job_type)) == null ? void 0 : _a.name;
    };
    const getAddUserInfo = async (id) => {
      const res = await service_sys_user.getuserInfo({
        uid: id
      });
      if (res.data.code == "200") {
        addUserInfo.value = res.data.data;
      }
    };
    const getAddShangInfo = async (id) => {
      const res = await service_sys_shop.shopInfo({
        shopid: id,
        latitude: "",
        longitude: ""
      });
      if (res.data.code == "200") {
        addUserInfo.value = res.data.data;
      }
    };
    const extractDetailedAddress = (fullAddress) => {
      const regex = /.*?省(.*)/;
      const match = fullAddress.match(regex);
      return match ? match[1].trim() : fullAddress.trim();
    };
    const getAddressFromCoordinates = async (latitude2, longitude2) => {
      var _a;
      try {
        const res = await new Promise((resolve, reject) => {
          amap.getRegeo({
            location: `${longitude2},${latitude2}`,
            success: resolve,
            fail: reject
          });
        });
        if (res && res.length > 0) {
          const regeocodeData = res[0].regeocodeData;
          const addressComponent = regeocodeData.addressComponent;
          const city = !addressComponent.city || addressComponent.city.length === 0 ? addressComponent.province : addressComponent.city.replace(/市$/, "");
          places.value = `${city} · ${addressComponent.district} · ${addressComponent.township}`;
          selectedAddress.value = extractDetailedAddress(regeocodeData.formatted_address);
          markers.value = [{
            ...markers.value[0],
            latitude: latitude2,
            longitude: longitude2,
            callout: {
              ...(_a = markers.value[0]) == null ? void 0 : _a.callout,
              content: selectedAddress.value || "未知位置"
            }
          }];
        } else {
          throw new Error("未返回有效地址数据");
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/my/publish/zhaopindetails.vue:273", "逆地理编码失败:", err);
        common_vendor.index.showToast({
          title: err.info || "获取地址失败",
          icon: "none"
        });
        markers.value[0].callout.content = "未知位置";
      }
    };
    const editZhaoPinDetail = () => {
      common_vendor.index.navigateTo({
        url: `/pages/my/publish/addjoblist?jobid=${jobid.value}&isEdit=true`
      });
    };
    const contactPublisher = () => {
      if (!contactPhone.value) {
        common_vendor.index.showToast({
          title: "发布者暂未填写联系电话",
          icon: "none"
        });
        return;
      }
      common_vendor.index.showModal({
        title: "联系招聘方",
        content: `是否拨打 ${contactPhone.value}？`,
        confirmText: "拨打",
        confirmColor: "#F3AC40",
        success: (res) => {
          if (!res.confirm)
            return;
          common_vendor.index.makePhoneCall({
            phoneNumber: contactPhone.value.replace(/\s+/g, ""),
            fail: (error) => {
              if (/cancel/i.test((error == null ? void 0 : error.errMsg) || ""))
                return;
              common_vendor.index.showToast({ title: "拨号失败，请稍后重试", icon: "none" });
            }
          });
        }
      });
    };
    const openNavigation = () => {
      common_vendor.index.__f__("log", "at pages/my/publish/zhaopindetails.vue:314", "点击地图");
      common_vendor.index.openLocation({
        latitude: parseFloat(jobDetails.value.latitude),
        longitude: parseFloat(jobDetails.value.longitude),
        name: jobDetails.value.place,
        address: `${jobDetails.value.city}${jobDetails.value.place}`,
        scale: 18
        // 缩放比例
      });
    };
    const toMoreJob = (id, identity) => {
      common_vendor.index.navigateTo({
        url: `/pages/index/morejob?addId=${id}&identity=${identity}`
      });
    };
    const delJob = async () => {
      const res = await service_sys_job.jobDelete({
        jobid: jobid.value
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "删除成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: "/pages/my/publish/zhaopublish"
          });
        }, 1e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "删除车辆失败，请重试",
          icon: "none"
        });
      }
    };
    const previewImage = (currentIndex) => {
      common_vendor.index.previewImage({
        current: currentIndex,
        // 当前显示的图片 URL
        urls: jobDetails.value.imgs,
        // 需要预览的图片 URL 列表
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/my/publish/zhaopindetails.vue:356", "预览成功", res);
        },
        fail: (err) => {
        }
      });
    };
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          getzhaopinDetails();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/publish/zhaopindetails.vue:376", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/publish/zhaopindetails.vue:379", "初始化失败:", error);
      }
    });
    common_vendor.onLoad((options) => {
      jobid.value = options.jobid;
      if (options.isEdit) {
        isEdit.value = JSON.parse(options.isEdit);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g;
      return common_vendor.e({
        a: common_vendor.t((_a = jobDetails.value) == null ? void 0 : _a.title),
        b: common_vendor.t((_b = jobDetails.value) == null ? void 0 : _b.pay),
        c: `${common_vendor.unref(config_config.baseimg)}/weizhi.png`,
        d: common_vendor.t(places.value),
        e: `${common_vendor.unref(config_config.baseimg)}/xueli.png`,
        f: common_vendor.t((_c = jobDetails.value) == null ? void 0 : _c.xl),
        g: `${common_vendor.unref(config_config.baseimg)}/jingyan.png`,
        h: common_vendor.t((_d = jobDetails.value) == null ? void 0 : _d.years),
        i: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        j: common_vendor.o(($event) => toMoreJob(jobDetails.value.add_id, jobDetails.value.add_identity)),
        k: common_vendor.p({
          rows: showRows.value,
          content: (_e = jobDetails.value) == null ? void 0 : _e.text,
          expandText: "展开",
          collapseText: "收起",
          fontSize: 12
        }),
        l: addUserInfo.value.head_img ? addinfoImg.value : `${common_vendor.unref(config_config.baseimg)}/logo.png`,
        m: common_vendor.t(addinfoShopName.value),
        n: common_vendor.t((_f = jobDetails.value) == null ? void 0 : _f.time),
        o: common_vendor.f((_g = jobDetails.value) == null ? void 0 : _g.imgs, (item, index, i0) => {
          return {
            a: item,
            b: index,
            c: common_vendor.o(($event) => previewImage(index), index)
          };
        }),
        p: common_vendor.unref(longitude),
        q: common_vendor.unref(latitude),
        r: common_vendor.unref(markers),
        s: common_vendor.o(openNavigation),
        t: common_vendor.o(openNavigation),
        v: isEdit.value
      }, isEdit.value ? {
        w: common_vendor.o(editZhaoPinDetail)
      } : {}, {
        x: isEdit.value
      }, isEdit.value ? {
        y: common_vendor.o(delJob)
      } : {}, {
        z: !isEdit.value
      }, !isEdit.value ? {
        A: common_vendor.t(contactPhone.value || "发布者暂未填写联系电话"),
        B: !contactPhone.value ? 1 : "",
        C: !contactPhone.value ? 1 : "",
        D: common_vendor.o(contactPublisher)
      } : {}, {
        E: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-8558dc2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/publish/zhaopindetails.js.map
