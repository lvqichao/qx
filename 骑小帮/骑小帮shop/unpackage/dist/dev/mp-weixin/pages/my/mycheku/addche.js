"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_user = require("../../../service/sys/user.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _easycom_up_upload2 = common_vendor.resolveComponent("up-upload");
  (_easycom_up_icon2 + _easycom_up_upload2)();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_up_upload = () => "../../../uni_modules/uview-plus/components/u-upload/u-upload.js";
if (!Math) {
  (_easycom_up_icon + _easycom_up_upload)();
}
const _sfc_main = {
  __name: "addche",
  setup(__props) {
    const userInfo = common_vendor.ref(null);
    const form = common_vendor.ref({
      customName: "",
      // 自定义名称
      brand: "",
      // 车辆品牌 
      type: "",
      //车辆类型  1电动车 2摩托车
      plateNumber: "",
      // 车牌号码
      xingchezheng: "",
      motor: "",
      //发动机信息
      frameNumber: "",
      // 车架号
      store: "",
      // 购车门店
      imageUrl: ""
      // 上传的图片 URL
    });
    const brandResult = common_vendor.ref("");
    const typeResult = common_vendor.ref("");
    const types = common_vendor.ref(["电动车", "摩托车"]);
    const brands = common_vendor.ref(["雅迪", "五星钻豹", "小刀"]);
    let edit = common_vendor.ref(false);
    let cycleid = common_vendor.ref();
    let upSuccess = common_vendor.ref(true);
    let fileList = common_vendor.ref([]);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const onBrandChange = (event) => {
      const index = parseInt(event.detail.value);
      form.value.brand = index + 1;
      brandResult.value = brands.value[index];
    };
    const onTypeChange = (event) => {
      const index = parseInt(event.detail.value);
      form.value.type = index + 1;
      typeResult.value = types.value[index];
    };
    const deletePic = (event) => {
      fileList.value.splice(event.index, 1);
      if (fileList.value.length === 0) {
        upSuccess.value = true;
      }
    };
    const afterRead = async (event) => {
      upSuccess.value = false;
      let lists = [].concat(event.file);
      let fileListLen = fileList.value.length;
      lists.map((item) => {
        fileList.value.push({
          ...item,
          status: "uploading",
          message: "上传中"
        });
      });
      for (let i = 0; i < lists.length; i++) {
        const result = await uploadFilePromise(lists[i].url);
        let item = fileList.value[fileListLen];
        fileList.value.splice(fileListLen, 1, {
          ...item,
          status: "success",
          message: "",
          url: `${config_config.baseimage}${result}`
        });
        fileListLen++;
      }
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
            form.value.imageUrl = res.data;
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
      if (!form.value.customName || !form.value.brand || !form.value.type || !form.value.plateNumber || !form.value.xingchezheng || !form.value.motor) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      if (!form.value.imageUrl) {
        common_vendor.index.showToast({
          title: "请上传车辆图片",
          icon: "none"
        });
        return;
      }
      const res = await service_sys_user.addCycle({
        uid: userInfo.value.id,
        name: form.value.customName,
        type: form.value.type,
        brandid: form.value.brand,
        power: form.value.motor,
        number: form.value.plateNumber,
        xcz: form.value.xingchezheng,
        img: form.value.imageUrl
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "添加车辆成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: "/pages/my/mycheku/index"
          });
        }, 1e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "添加车辆失败，请重试",
          icon: "none"
        });
      }
    };
    const getCycleInfo = async () => {
      const res = await service_sys_user.infoCycle({
        uid: userInfo.value.id,
        cycleid: cycleid.value
      });
      if (res.data.code === "200") {
        const cheInfo = res.data.data;
        upSuccess.value = false;
        form.value.customName = cheInfo.name;
        brandResult.value = brands.value[parseInt(cheInfo.brandid, 10) - 1];
        typeResult.value = types.value[parseInt(cheInfo.type, 10) - 1];
        form.value.plateNumber = cheInfo.number;
        form.value.xingchezheng = cheInfo.xcz;
        form.value.motor = cheInfo.power;
        const startIndex = cheInfo.img.indexOf("qxb");
        form.value.imageUrl = startIndex !== -1 ? cheInfo.img.substring(startIndex) : "";
        fileList.value = [
          {
            url: cheInfo.img
            // 图片的 URL
          }
        ];
        form.value.brand = parseInt(cheInfo.brandid, 10);
        form.value.type = parseInt(cheInfo.type, 10);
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
        if (userInfo.value && edit.value) {
          getCycleInfo();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/mycheku/addche.vue:292", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/mycheku/addche.vue:295", "初始化失败:", error);
      }
    });
    const editche = async () => {
      if (!form.value.customName || !form.value.brand || !form.value.type || !form.value.plateNumber || !form.value.xingchezheng || !form.value.motor) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      if (!form.value.imageUrl) {
        common_vendor.index.showToast({
          title: "请上传车辆图片",
          icon: "none"
        });
        return;
      }
      const res = await service_sys_user.editCycle({
        uid: userInfo.value.id,
        cycleid: cycleid.value,
        type: form.value.type,
        brandid: form.value.brand,
        power: form.value.motor,
        number: form.value.plateNumber,
        xcz: form.value.xingchezheng,
        img: form.value.imageUrl
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "编辑车辆成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: "/pages/my/mycheku/index"
          });
        }, 1e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "编辑车辆失败，请重试",
          icon: "none"
        });
      }
    };
    const delche = async () => {
      const res = await service_sys_user.deleteCycle({
        uid: userInfo.value.id,
        cycleid: cycleid.value
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "删除车辆成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: "/pages/my/mycheku/index"
          });
        }, 1e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "删除车辆失败，请重试",
          icon: "none"
        });
      }
    };
    const goback = () => {
      common_vendor.index.redirectTo({
        url: "/pages/my/mycheku/index"
      });
    };
    common_vendor.onLoad((options) => {
      edit.value = options.edit === "true";
      cycleid.value = options.cycleid;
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
        e: form.value.customName,
        f: common_vendor.o(($event) => form.value.customName = $event.detail.value),
        g: common_vendor.t(brandResult.value || "请选择品牌"),
        h: `${common_vendor.unref(config_config.baseimg)}/gomore2.png`,
        i: form.value.brand ? "#333" : "#999",
        j: brands.value,
        k: common_vendor.o(onBrandChange),
        l: common_vendor.t(typeResult.value || "请选择车辆类型"),
        m: `${common_vendor.unref(config_config.baseimg)}/gomore2.png`,
        n: form.value.type ? "#333" : "#999",
        o: types.value,
        p: common_vendor.o(onTypeChange),
        q: form.value.plateNumber,
        r: common_vendor.o(($event) => form.value.plateNumber = $event.detail.value),
        s: form.value.xingchezheng,
        t: common_vendor.o(($event) => form.value.xingchezheng = $event.detail.value),
        v: form.value.motor,
        w: common_vendor.o(($event) => form.value.motor = $event.detail.value),
        x: form.value.frameNumber,
        y: common_vendor.o(($event) => form.value.frameNumber = $event.detail.value),
        z: form.value.store,
        A: common_vendor.o(($event) => form.value.store = $event.detail.value),
        B: common_vendor.unref(upSuccess)
      }, common_vendor.unref(upSuccess) ? {
        C: `${common_vendor.unref(config_config.baseimg)}/up-img.png`
      } : {}, {
        D: !common_vendor.unref(upSuccess) ? 1 : "",
        E: common_vendor.o(afterRead),
        F: common_vendor.o(deletePic),
        G: common_vendor.p({
          width: "100",
          height: "100",
          fileList: common_vendor.unref(fileList),
          name: "2",
          multiple: true,
          maxCount: 1,
          previewImage: true
        }),
        H: common_vendor.unref(edit)
      }, common_vendor.unref(edit) ? {
        I: common_vendor.o(editche)
      } : {}, {
        J: common_vendor.unref(edit)
      }, common_vendor.unref(edit) ? {
        K: common_vendor.o(delche)
      } : {}, {
        L: !common_vendor.unref(edit)
      }, !common_vendor.unref(edit) ? {
        M: common_vendor.o(submitForm)
      } : {}, {
        N: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-ae78a740"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/mycheku/addche.js.map
