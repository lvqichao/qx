"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_user = require("../../../service/sys/user.js");
const utils_authGuard = require("../../../utils/authGuard.js");
if (!Array) {
  const _easycom_up_upload2 = common_vendor.resolveComponent("up-upload");
  _easycom_up_upload2();
}
const _easycom_up_upload = () => "../../../uni_modules/uview-plus/components/u-upload/u-upload.js";
if (!Math) {
  _easycom_up_upload();
}
const _sfc_main = {
  __name: "mycertify",
  setup(__props) {
    const form = common_vendor.ref({
      name: "",
      // 用户姓名
      sfz_number: "",
      shenZheng: "",
      // 身份证人像面图片路径
      shenFan: ""
      // 身份证国徽面图片路径
    });
    const userInfo = common_vendor.ref([]);
    let sfz = common_vendor.ref(true);
    let sff = common_vendor.ref(true);
    let fileList1 = common_vendor.ref([]);
    let fileList2 = common_vendor.ref([]);
    const deletePic = (event) => {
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
    const afterRead = async (event) => {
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
            if (type === "zheng") {
              form.value.shenZheng = res.data;
            } else if (type === "fan") {
              form.value.shenFan = res.data;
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
    const submitForm = async () => {
      if (!form.value.name || !form.value.sfz_number || !form.value.shenZheng || !form.value.shenFan) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      const idCardRegex = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])\d{3}[\dXx]$/;
      if (!idCardRegex.test(form.value.sfz_number)) {
        common_vendor.index.$u.toast("请输入有效的18位身份证号");
        return false;
      }
      const res = await service_sys_user.userAuth({
        uid: userInfo.value.id,
        name: form.value.name,
        sfz_number: form.value.sfz_number,
        sfz_face: form.value.shenZheng,
        sfz_back: form.value.shenFan
      });
      if (res.data.code === "200") {
        common_vendor.index.__f__("log", "at pages/my/mycertify/mycertify.vue:206", "认证", res);
        userInfo.value = utils_authGuard.updateStoredUserInfo({
          state: 1,
          name: form.value.name,
          sfz_number: form.value.sfz_number,
          sfz_face: form.value.shenZheng,
          sfz_back: form.value.shenFan
        });
        common_vendor.index.showToast({
          title: res.data.msg,
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.switchTab({
            url: "/pages/my/index"
          });
        }, 1500);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "认证失败，请重试",
          icon: "none"
        });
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
        common_vendor.index.__f__("error", "at pages/my/mycertify/mycertify.vue:242", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: form.value.name,
        b: common_vendor.o(($event) => form.value.name = $event.detail.value),
        c: form.value.sfz_number,
        d: common_vendor.o(($event) => form.value.sfz_number = $event.detail.value),
        e: common_vendor.unref(sfz)
      }, common_vendor.unref(sfz) ? {
        f: `${common_vendor.unref(config_config.baseimg)}/zheng.png`
      } : {}, {
        g: !common_vendor.unref(sfz) ? 1 : "",
        h: common_vendor.o(afterRead),
        i: common_vendor.o(deletePic),
        j: common_vendor.p({
          width: "215",
          height: "128",
          fileList: common_vendor.unref(fileList1),
          name: "1",
          multiple: true,
          maxCount: 1,
          previewImage: true
        }),
        k: common_vendor.unref(sff)
      }, common_vendor.unref(sff) ? {
        l: `${common_vendor.unref(config_config.baseimg)}/fan.png`
      } : {}, {
        m: !common_vendor.unref(sff) ? 1 : "",
        n: common_vendor.o(afterRead2),
        o: common_vendor.o(deletePic2),
        p: common_vendor.p({
          width: "215",
          height: "128",
          fileList: common_vendor.unref(fileList2),
          name: "2",
          multiple: true,
          maxCount: 1,
          previewImage: true
        }),
        q: common_vendor.o(submitForm),
        r: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-67ca1e7c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/mycertify/mycertify.js.map
