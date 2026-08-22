"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_user = require("../../../service/sys/user.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _easycom_c_city2 = common_vendor.resolveComponent("c-city");
  const _easycom_up_switch2 = common_vendor.resolveComponent("up-switch");
  (_easycom_up_icon2 + _easycom_c_city2 + _easycom_up_switch2)();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_c_city = () => "../../../uni_modules/c-city/components/c-city/c-city.js";
const _easycom_up_switch = () => "../../../uni_modules/uview-plus/components/u-switch/u-switch.js";
if (!Math) {
  (_easycom_up_icon + _easycom_c_city + _easycom_up_switch)();
}
const _sfc_main = {
  __name: "addaddress",
  setup(__props) {
    let isShow = common_vendor.ref(false);
    let choosecity = common_vendor.ref("");
    let userName = common_vendor.ref("");
    let phoneNum = common_vendor.ref("");
    let city = common_vendor.ref("");
    let detail = common_vendor.ref("");
    let isdafault = common_vendor.ref(false);
    let area = common_vendor.ref({
      province: "",
      city: "",
      area: ""
    });
    let edit = common_vendor.ref(false);
    let editItem = common_vendor.ref();
    const userInfo = common_vendor.ref(null);
    common_vendor.ref([]);
    common_vendor.ref({
      province: "",
      city: "",
      area: ""
    });
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const goback = () => {
      common_vendor.index.navigateTo({
        url: "/pages/my/address/index"
      });
    };
    const showPicker = () => {
      isShow.value = true;
    };
    const closePicker = () => {
      isShow.value = false;
    };
    function checkMobile(phoneNum2) {
      const regPhone = /^[1][3-9][0-9]{9}$/;
      if (!regPhone.test(phoneNum2)) {
        common_vendor.index.$u.toast("请输入正确的手机号格式");
        return false;
      } else {
        return true;
      }
    }
    const pickerFun = (e) => {
      common_vendor.index.__f__("log", "at pages/my/address/addaddress.vue:106", e);
      isShow.value = false;
      if (e.province && e.city && e.area) {
        common_vendor.index.__f__("log", "at pages/my/address/addaddress.vue:109", e);
        choosecity.value = `${e.province}${e.city}${e.area}`;
        city.value = choosecity.value;
        area.value.province = e.province;
        area.value.city = e.city;
        area.value.area = e.area;
      } else if (!e.province || !e.city || !e.area) {
        choosecity.value = "";
      }
    };
    const change = (e) => {
      common_vendor.index.__f__("log", "at pages/my/address/addaddress.vue:121", "默认地址", e);
      isdafault.value = e;
    };
    common_vendor.onLoad((options) => {
      if (Object.keys(options).length) {
        const item = JSON.parse(decodeURIComponent(options.item));
        editItem.value = item;
        edit.value = options.edit;
        common_vendor.index.__f__("log", "at pages/my/address/addaddress.vue:133", item);
        userName.value = item.name;
        phoneNum.value = item.phone;
        choosecity.value = `${item.province}${item.city}${item.district}`;
        detail.value = item.place;
        isdafault.value = item.is_default ? true : false;
      }
    });
    const addData = async () => {
      common_vendor.index.__f__("log", "at pages/my/address/addaddress.vue:146", edit.value);
      if (!checkMobile(phoneNum.value)) {
        return;
      }
      if (userName.value == "" || phoneNum.value == "" || choosecity.value == "" || detail.value == "") {
        common_vendor.index.$u.toast("请输入完整数据");
        return;
      }
      if (!edit.value) {
        const resAdd = await service_sys_user.addAddress({
          uid: userInfo.value.id,
          name: userName.value,
          phone: phoneNum.value,
          province: area.value.province,
          city: area.value.city,
          district: area.value.area,
          place: detail.value
          // isdafault:isdafault.value ? '默认地址' : ''
        });
        if (resAdd.data.code == 200) {
          common_vendor.index.$u.toast("添加地址成功");
        }
      } else {
        const resEdit = await service_sys_user.editAddress({
          uid: userInfo.value.id,
          addressid: editItem.value.id,
          name: userName.value,
          phone: phoneNum.value,
          province: area.value.province,
          city: area.value.city,
          district: area.value.area,
          place: detail.value
        });
        if (resEdit.data.code == 200) {
          common_vendor.index.__f__("log", "at pages/my/address/addaddress.vue:181", resEdit.data);
          common_vendor.index.$u.toast("修改数据成功");
          if (isdafault.value) {
            const resDefault = await service_sys_user.defaultAddress({
              uid: userInfo.value.id,
              addressid: editItem.value.id
            });
            if (resDefault.data.code == 200)
              ;
          }
        }
      }
      common_vendor.index.navigateTo({
        url: "/pages/my/address/index"
      });
    };
    const del = async () => {
      const res = await service_sys_user.deleteAddress({
        uid: userInfo.value.id,
        addressid: editItem.value.id
      });
      if (res.data.code == 200) {
        common_vendor.index.__f__("log", "at pages/my/address/addaddress.vue:209", res.data);
        common_vendor.index.$u.toast("删除数据成功");
        setTimeout(() => {
          common_vendor.index.navigateTo({
            url: "/pages/my/address/index"
          });
        }, 1500);
      }
    };
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/address/addaddress.vue:230", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: common_vendor.unref(titleHeight) + "px",
        e: common_vendor.unref(userName),
        f: common_vendor.o(common_vendor.m(($event) => common_vendor.isRef(userName) ? userName.value = $event.detail.value : userName = $event.detail.value, {
          trim: true
        })),
        g: common_vendor.unref(phoneNum),
        h: common_vendor.o(common_vendor.m(($event) => common_vendor.isRef(phoneNum) ? phoneNum.value = $event.detail.value : phoneNum = $event.detail.value, {
          trim: true
        })),
        i: common_vendor.t(common_vendor.unref(choosecity) ? common_vendor.unref(choosecity) : "请选择地区"),
        j: common_vendor.unref(choosecity) ? "#333" : "#999",
        k: `${common_vendor.unref(config_config.baseimg)}/gomore2.png`,
        l: common_vendor.o(showPicker),
        m: common_vendor.o(pickerFun),
        n: common_vendor.o(closePicker),
        o: common_vendor.p({
          show: common_vendor.unref(isShow)
        }),
        p: common_vendor.unref(detail),
        q: common_vendor.o(common_vendor.m(($event) => common_vendor.isRef(detail) ? detail.value = $event.detail.value : detail = $event.detail.value, {
          trim: true
        })),
        r: common_vendor.unref(edit)
      }, common_vendor.unref(edit) ? {
        s: common_vendor.o(change),
        t: common_vendor.o(($event) => common_vendor.isRef(isdafault) ? isdafault.value = $event : isdafault = $event),
        v: common_vendor.p({
          modelValue: common_vendor.unref(isdafault)
        })
      } : {}, {
        w: common_vendor.o(addData),
        x: common_vendor.unref(edit)
      }, common_vendor.unref(edit) ? {
        y: common_vendor.o(del)
      } : {}, {
        z: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-dd749c04"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/address/addaddress.js.map
