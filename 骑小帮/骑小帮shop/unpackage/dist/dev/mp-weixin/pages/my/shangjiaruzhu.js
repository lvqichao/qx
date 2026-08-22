"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_shop = require("../../service/sys/shop.js");
const config_config = require("../../config/config.js");
if (!Array) {
  const _easycom_up_upload2 = common_vendor.resolveComponent("up-upload");
  const _easycom_up_checkbox2 = common_vendor.resolveComponent("up-checkbox");
  (_easycom_up_upload2 + _easycom_up_checkbox2)();
}
const _easycom_up_upload = () => "../../uni_modules/uview-plus/components/u-upload/u-upload.js";
const _easycom_up_checkbox = () => "../../uni_modules/uview-plus/components/u-checkbox/u-checkbox.js";
if (!Math) {
  (_easycom_up_upload + _easycom_up_checkbox)();
}
const _sfc_main = {
  __name: "shangjiaruzhu",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const shoptags = common_vendor.ref();
    const sfz = common_vendor.ref(true);
    const sff = common_vendor.ref(true);
    const yyzz = common_vendor.ref(true);
    const logo = common_vendor.ref(true);
    common_vendor.ref(["电动车维修", "摩托车维修", "道路救援", "预约维修", "充电", "二手车收售"]);
    const startTime = common_vendor.ref();
    const endTime = common_vendor.ref();
    const selectedAddress = common_vendor.ref("");
    const aloneChecked = common_vendor.ref(false);
    const isPending = common_vendor.computed(() => {
      var _a;
      return ((_a = userInfo.value) == null ? void 0 : _a.state) === 1;
    });
    const isApproved = common_vendor.computed(() => {
      var _a;
      return ((_a = userInfo.value) == null ? void 0 : _a.state) === 2;
    });
    const canSubmit = common_vendor.computed(() => !isPending.value && !isApproved.value);
    const form = common_vendor.ref({
      shopname: "",
      // 店铺名称
      contact_phone: "",
      // 店铺电话
      service_time: "",
      // 营业时间
      tagid: "",
      //商家标签
      city: "",
      place: "",
      longitude: "",
      latitude: "",
      personname: "",
      // 法人姓名
      personphone: "",
      // 法人电话
      personnumber: "",
      // 法人身份证号
      sfz_face: "",
      sfz_back: "",
      yyzz_img: "",
      logo_img: ""
    });
    const onBusinessStartHoursChange = (event) => {
      startTime.value = event.detail.value;
      common_vendor.index.__f__("log", "at pages/my/shangjiaruzhu.vue:289", startTime.value);
    };
    const onBusinessEndHoursChange = (event) => {
      endTime.value = event.detail.value;
      common_vendor.index.__f__("log", "at pages/my/shangjiaruzhu.vue:293", endTime.value);
    };
    const chooseService = (item) => {
      let tagidArray = form.value.tagid ? form.value.tagid.split(",") : [];
      const index = tagidArray.indexOf(item.id.toString());
      if (index > -1) {
        tagidArray.splice(index, 1);
      } else {
        tagidArray.push(item.id.toString());
      }
      form.value.tagid = tagidArray.join(",");
      common_vendor.index.__f__("log", "at pages/my/shangjiaruzhu.vue:313", form.value.tagid);
    };
    common_vendor.ref(false);
    common_vendor.ref("");
    const chooseaddress = () => {
      common_vendor.index.navigateTo({
        url: "/pages/index/chooseaddress"
      });
    };
    const listenLocationSelected = () => {
      common_vendor.index.$on("locationSelected", (data) => {
        common_vendor.index.__f__("log", "at pages/my/shangjiaruzhu.vue:325", "接收到的位置信息：", data);
        selectedAddress.value = data.address;
        form.value.city = selectedAddress.value.match(/^(.*?市)/)[0];
        form.value.place = selectedAddress.value.replace(form.value.city, "").trim();
        form.value.latitude = data.latitude;
        form.value.longitude = data.longitude;
      });
    };
    const removeListener = () => {
      common_vendor.index.$off("locationSelected");
    };
    let fileList1 = common_vendor.ref([]);
    let fileList2 = common_vendor.ref([]);
    let fileList3 = common_vendor.ref([]);
    let fileList4 = common_vendor.ref([]);
    const deletePic1 = (event) => {
      fileList1.value.splice(event.index, 1);
      if (fileList1.value.length === 0) {
        sfz.value = true;
      }
    };
    const deletePic2 = (event) => {
      fileList2.value.splice(event.index, 1);
      if (fileList2.value.length === 0) {
        sff.value = true;
      }
    };
    const deletePic3 = (event) => {
      fileList3.value.splice(event.index, 1);
      if (fileList3.value.length === 0) {
        yyzz.value = true;
      }
    };
    const deletePic4 = (event) => {
      fileList4.value.splice(event.index, 1);
      if (fileList4.value.length === 0) {
        logo.value = true;
      }
    };
    const afterRead1 = async (event) => {
      sfz.value = false;
      let lists = [].concat(event.file);
      let fileListLen = fileList1.value.length;
      lists.map((item) => {
        fileList1.value.push({
          ...item,
          status: "uploading",
          message: "上传中"
        });
      });
      for (let i = 0; i < lists.length; i++) {
        const result = await uploadFilePromise(lists[i].url, "zheng");
        let item = fileList1.value[fileListLen];
        fileList1.value.splice(fileListLen, 1, {
          ...item,
          status: "success",
          message: "",
          url: `${config_config.baseimage}${result}`
        });
        fileListLen++;
      }
    };
    const afterRead2 = async (event) => {
      sff.value = false;
      let lists = [].concat(event.file);
      let fileListLen2 = fileList2.value.length;
      lists.map((item) => {
        fileList2.value.push({
          ...item,
          status: "uploading",
          message: "上传中"
        });
      });
      for (let i = 0; i < lists.length; i++) {
        const result = await uploadFilePromise(lists[i].url, "fan");
        let item = fileList2.value[fileListLen2];
        fileList2.value.splice(fileListLen2, 1, {
          ...item,
          status: "success",
          message: "",
          url: `${config_config.baseimage}${result}`
        });
        fileListLen2++;
      }
    };
    const afterRead3 = async (event) => {
      yyzz.value = false;
      let lists = [].concat(event.file);
      let fileListLen3 = fileList3.value.length;
      lists.map((item) => {
        fileList3.value.push({
          ...item,
          status: "uploading",
          message: "上传中"
        });
      });
      for (let i = 0; i < lists.length; i++) {
        const result = await uploadFilePromise(lists[i].url, "yyzz");
        let item = fileList3.value[fileListLen3];
        fileList3.value.splice(fileListLen3, 1, {
          ...item,
          status: "success",
          message: "",
          url: `${config_config.baseimage}${result}`
        });
        fileListLen3++;
      }
    };
    const afterRead4 = async (event) => {
      logo.value = false;
      let lists = [].concat(event.file);
      let fileListLen4 = fileList4.value.length;
      lists.map((item) => {
        fileList4.value.push({
          ...item,
          status: "uploading",
          message: "上传中"
        });
      });
      for (let i = 0; i < lists.length; i++) {
        const result = await uploadFilePromise(lists[i].url, "logo");
        let item = fileList4.value[fileListLen4];
        fileList4.value.splice(fileListLen4, 1, {
          ...item,
          status: "success",
          message: "",
          url: `${config_config.baseimage}${result}`
        });
        fileListLen4++;
      }
    };
    const uploadFilePromise = (url, type) => {
      return new Promise((resolve, reject) => {
        common_vendor.index.uploadFile({
          url: `${config_config.base.req.mapUrl}upimg`,
          // 示例接口地址
          filePath: url,
          name: "img",
          //文件参数名
          formData: {
            uid: userInfo.value.id
          },
          success: (res) => {
            common_vendor.index.__f__("log", "at pages/my/shangjiaruzhu.vue:503", res);
            if (type === "zheng") {
              form.value.sfz_face = res.data;
            } else if (type === "fan") {
              form.value.sfz_back = res.data;
            } else if (type === "yyzz") {
              form.value.yyzz_img = res.data;
            } else if (type === "logo") {
              form.value.logo_img = res.data;
            }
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
    function checkMobile(phoneNum) {
      const regPhone = /^[1][3-9][0-9]{9}$/;
      if (!regPhone.test(phoneNum)) {
        common_vendor.index.$u.toast("请输入正确的手机号格式");
        return false;
      } else {
        return true;
      }
    }
    const validateIdCard = (idCard) => {
      const idCardRegex = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])\d{3}[\dXx]$/;
      if (!idCardRegex.test(idCard)) {
        common_vendor.index.$u.toast("请输入有效的18位身份证号");
        return false;
      } else {
        return true;
      }
    };
    const submitForm = async () => {
      if (!canSubmit.value) {
        common_vendor.index.showToast({
          title: isApproved.value ? "您已完成认证，无需重复提交" : "资料审核中，请耐心等待",
          icon: "none"
        });
        return;
      }
      common_vendor.index.__f__("log", "at pages/my/shangjiaruzhu.vue:595", form.value);
      if (!form.value.shopname || !form.value.contact_phone || !startTime.value || !endTime.value || !form.value.tagid || !form.value.city || !form.value.place || !form.value.personname || !form.value.personphone || !form.value.personnumber || !form.value.sfz_face || !form.value.sfz_back || !form.value.yyzz_img || !form.value.logo_img) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      if (startTime.value == endTime.value) {
        form.value.service_time = "24小时营业";
      } else {
        form.value.service_time = `${startTime.value}-${endTime.value}`;
      }
      if (!checkMobile(form.value.contact_phone) || !checkMobile(form.value.personphone)) {
        common_vendor.index.showToast({
          title: "请输入正确的手机号格式",
          icon: "none"
        });
        return;
      }
      if (!form.value.longitude || !form.value.latitude) {
        common_vendor.index.showToast({
          title: "地址解析失败",
          icon: "none"
        });
        return;
      }
      if (!validateIdCard(form.value.personnumber)) {
        common_vendor.index.$u.toast("请输入有效的18位身份证号");
        return;
      }
      if (!checkAgreement()) {
        return;
      }
      common_vendor.index.__f__("log", "at pages/my/shangjiaruzhu.vue:630", "提交的表单数据:", form.value);
      common_vendor.index.__f__("log", "at pages/my/shangjiaruzhu.vue:631", form.value);
      try {
        const res = await service_sys_shop.shopAuth({
          shopid: userInfo.value.id,
          ...form.value
        });
        if (String(res.data.code) === "200") {
          common_vendor.index.__f__("log", "at pages/my/shangjiaruzhu.vue:638", res);
          common_vendor.index.showToast({
            title: res.data.msg,
            icon: "success"
          });
          if (userInfo.value) {
            userInfo.value = {
              ...userInfo.value,
              state: 1
            };
          } else {
            userInfo.value = { state: 1 };
          }
          common_vendor.index.setStorageSync("userInfo", JSON.stringify(userInfo.value));
          await bossInfo();
          setTimeout(() => {
            common_vendor.index.switchTab({
              url: "/pages/my/index"
            });
          }, 2e3);
        } else {
          common_vendor.index.showToast({
            title: res.data.msg || "认证失败，请重试",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/shangjiaruzhu.vue:665", "商家认证提交失败:", error);
      }
    };
    const tags = async () => {
      const res = await service_sys_shop.shopTag({});
      common_vendor.index.__f__("log", "at pages/my/shangjiaruzhu.vue:670", res);
      shoptags.value = res.data.data;
    };
    const checkboxChange = (n) => {
      aloneChecked.value = n;
      common_vendor.index.__f__("log", "at pages/my/shangjiaruzhu.vue:675", "用户是否同意协议:", aloneChecked.value);
    };
    const checkAgreement = () => {
      if (!aloneChecked.value) {
        common_vendor.index.showToast({
          title: "请勾选“我已阅读并同意《用户服务协议》《隐私协议》”！",
          icon: "none"
        });
        return false;
      }
      return true;
    };
    const toservicexieyi = () => {
      common_vendor.index.navigateTo({
        url: "/pages/login/hetong"
      });
    };
    const shopInfoMsg = common_vendor.ref({ tag: [] });
    const bossInfo = async () => {
      try {
        const res = await service_sys_shop.shopInfo({
          shopid: userInfo.value.id,
          longitude: "",
          //用户位置
          latitude: ""
        });
        if (res.data.code == "200") {
          shopInfoMsg.value = res.data.data || {};
          if (!shopInfoMsg.value.tag) {
            shopInfoMsg.value.tag = [];
          }
          if (userInfo.value) {
            userInfo.value = {
              ...userInfo.value,
              shop_name: shopInfoMsg.value.shop_name || userInfo.value.shop_name,
              contact_phone: shopInfoMsg.value.contact_phone || userInfo.value.contact_phone,
              logo_img: shopInfoMsg.value.logo_img || userInfo.value.logo_img
            };
            common_vendor.index.setStorageSync("userInfo", JSON.stringify(userInfo.value));
          }
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/shangjiaruzhu.vue:716", "获取商家详情失败:", error);
      }
    };
    common_vendor.onMounted(() => {
      listenLocationSelected();
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          tags();
          bossInfo();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/shangjiaruzhu.vue:734", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/shangjiaruzhu.vue:737", "初始化失败:", error);
      }
    });
    common_vendor.onUnmounted(() => {
      removeListener();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isPending.value
      }, isPending.value ? {} : isApproved.value ? {} : {}, {
        b: isApproved.value,
        c: !isPending.value && !isApproved.value
      }, !isPending.value && !isApproved.value ? common_vendor.e({
        d: form.value.shopname,
        e: common_vendor.o(($event) => form.value.shopname = $event.detail.value),
        f: form.value.contact_phone,
        g: common_vendor.o(($event) => form.value.contact_phone = $event.detail.value),
        h: common_vendor.t(startTime.value || "营业起始时间"),
        i: `${common_vendor.unref(config_config.baseimg)}/gomore2.png`,
        j: startTime.value ? "#333" : "#999",
        k: startTime.value,
        l: common_vendor.o(onBusinessStartHoursChange),
        m: common_vendor.t(endTime.value || "营业结束时间"),
        n: `${common_vendor.unref(config_config.baseimg)}/gomore2.png`,
        o: endTime.value ? "#333" : "#999",
        p: endTime.value,
        q: common_vendor.o(onBusinessEndHoursChange),
        r: common_vendor.f(shoptags.value, (item, index, i0) => {
          return common_vendor.e({
            a: form.value.tagid.includes(item.id)
          }, form.value.tagid.includes(item.id) ? {
            b: `${common_vendor.unref(config_config.baseimg)}/yes.png`
          } : {}, {
            c: !form.value.tagid.includes(item.id)
          }, !form.value.tagid.includes(item.id) ? {
            d: `${common_vendor.unref(config_config.baseimg)}/no.png`
          } : {}, {
            e: common_vendor.t(item.name),
            f: index,
            g: common_vendor.o(($event) => chooseService(item), index)
          });
        }),
        s: common_vendor.t(selectedAddress.value ? selectedAddress.value : "请选择工作地址"),
        t: !selectedAddress.value
      }, !selectedAddress.value ? {
        v: `${common_vendor.unref(config_config.baseimg)}/gomore2.png`
      } : {}, {
        w: selectedAddress.value ? "#333" : "#999",
        x: common_vendor.o(chooseaddress),
        y: sfz.value
      }, sfz.value ? {
        z: `${common_vendor.unref(config_config.baseimg)}/zheng.png`
      } : {}, {
        A: !sfz.value ? 1 : "",
        B: common_vendor.o(afterRead1),
        C: common_vendor.o(deletePic1),
        D: common_vendor.p({
          width: "215",
          height: "130",
          fileList: common_vendor.unref(fileList1),
          name: "1",
          multiple: true,
          maxCount: 1,
          previewImage: true
        }),
        E: sff.value
      }, sff.value ? {
        F: `${common_vendor.unref(config_config.baseimg)}/fan.png`
      } : {}, {
        G: !sff.value ? 1 : "",
        H: common_vendor.o(afterRead2),
        I: common_vendor.o(deletePic2),
        J: common_vendor.p({
          width: "215",
          height: "130",
          fileList: common_vendor.unref(fileList2),
          name: "2",
          multiple: true,
          maxCount: 1,
          previewImage: true
        }),
        K: form.value.personname,
        L: common_vendor.o(($event) => form.value.personname = $event.detail.value),
        M: form.value.personphone,
        N: common_vendor.o(($event) => form.value.personphone = $event.detail.value),
        O: form.value.personnumber,
        P: common_vendor.o(($event) => form.value.personnumber = $event.detail.value),
        Q: yyzz.value
      }, yyzz.value ? {
        R: `${common_vendor.unref(config_config.baseimg)}/add.png`
      } : {}, {
        S: !yyzz.value ? 1 : "",
        T: common_vendor.o(afterRead3),
        U: common_vendor.o(deletePic3),
        V: common_vendor.p({
          width: "92",
          height: "92",
          fileList: common_vendor.unref(fileList3),
          name: "3",
          multiple: true,
          maxCount: 1,
          previewImage: true
        }),
        W: logo.value
      }, logo.value ? {
        X: `${common_vendor.unref(config_config.baseimg)}/add.png`
      } : {}, {
        Y: !logo.value ? 1 : "",
        Z: common_vendor.o(afterRead4),
        aa: common_vendor.o(deletePic4),
        ab: common_vendor.p({
          width: "92",
          height: "92",
          fileList: common_vendor.unref(fileList4),
          name: "4",
          multiple: true,
          maxCount: 1,
          previewImage: true
        }),
        ac: common_vendor.o(checkboxChange),
        ad: common_vendor.o(($event) => aloneChecked.value = $event),
        ae: common_vendor.p({
          customStyle: {
            marginBottom: "8px"
          },
          label: "",
          name: "agree",
          usedAlone: true,
          shape: "circle",
          activeColor: "#F3AC40",
          iconSize: "13px",
          size: "15px",
          checked: aloneChecked.value
        }),
        af: common_vendor.o(toservicexieyi),
        ag: !canSubmit.value ? 1 : "",
        ah: common_vendor.o(submitForm)
      }) : common_vendor.e({
        ai: isPending.value
      }, isPending.value ? {} : {}, {
        aj: common_vendor.t(shopInfoMsg.value.shop_name),
        ak: common_vendor.t(shopInfoMsg.value.contact_phone),
        al: common_vendor.t(shopInfoMsg.value.service_time),
        am: common_vendor.f(shopInfoMsg.value.tag, (item, index, i0) => {
          return {
            a: common_vendor.t(item),
            b: index
          };
        }),
        an: common_vendor.t(shopInfoMsg.value.city),
        ao: common_vendor.t(shopInfoMsg.value.place),
        ap: shopInfoMsg.value.logo_img
      }), {
        aq: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-cbcb7df9"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/shangjiaruzhu.js.map
