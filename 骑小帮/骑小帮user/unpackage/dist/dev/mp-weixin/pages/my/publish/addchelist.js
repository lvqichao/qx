"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_let = require("../../../service/sys/let.js");
if (!Array) {
  const _easycom_up_select2 = common_vendor.resolveComponent("up-select");
  const _easycom_up_input2 = common_vendor.resolveComponent("up-input");
  const _easycom_up_upload2 = common_vendor.resolveComponent("up-upload");
  (_easycom_up_select2 + _easycom_up_input2 + _easycom_up_upload2)();
}
const _easycom_up_select = () => "../../../uni_modules/uview-plus/components/u-select/u-select.js";
const _easycom_up_input = () => "../../../uni_modules/uview-plus/components/u-input/u-input.js";
const _easycom_up_upload = () => "../../../uni_modules/uview-plus/components/u-upload/u-upload.js";
if (!Math) {
  (_easycom_up_select + _easycom_up_input + _easycom_up_upload)();
}
const _sfc_main = {
  __name: "addchelist",
  setup(__props) {
    const shangInfo = common_vendor.ref();
    const name = common_vendor.ref("");
    const price = common_vendor.ref();
    const overPrice = common_vendor.ref("");
    const des = common_vendor.ref("");
    const edit = common_vendor.ref(false);
    const upSuccess = common_vendor.ref(false);
    const fileList = common_vendor.ref([]);
    const imageUrl = common_vendor.ref([]);
    const letid = common_vendor.ref();
    const cateId = common_vendor.ref("");
    const cateList = common_vendor.ref([
      {
        id: "1",
        name: "月租"
      },
      {
        id: "2",
        name: "周租"
      },
      {
        id: "3",
        name: "日租"
      }
    ]);
    const selectItem = (item) => {
    };
    const deletePic = (event) => {
      fileList.value.splice(event.index, 1);
      imageUrl.value.splice(event.index, 1);
      if (fileList.value.length === 0) {
        upSuccess.value = false;
      }
    };
    const afterRead = async (event) => {
      upSuccess.value = true;
      let lists = [].concat(event.file);
      fileList.value.length;
      lists.map((item) => {
        fileList.value.push({
          ...item,
          status: "uploading",
          message: "上传中"
        });
      });
      const uploadPromises = lists.map((list) => uploadFilePromise(list.url));
      const results = await Promise.all(uploadPromises);
      results.forEach((result, index) => {
        const fileIndex = fileList.value.length - lists.length + index;
        fileList.value[fileIndex] = {
          ...lists[index],
          status: "success",
          message: "",
          url: `${config_config.baseimage}${result}`
        };
      });
    };
    const uploadFilePromise = (url) => {
      return new Promise((resolve, reject) => {
        common_vendor.index.uploadFile({
          url: `${config_config.base.req.mapUrl}upimg`,
          // 示例接口地址
          filePath: url,
          name: "img",
          formData: {
            uid: shangInfo.value.id
          },
          success: (res) => {
            imageUrl.value.push(res.data);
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
    const creatCheSuccess = async () => {
      if (!name.value || !cateId.value || !price.value || !des.value) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      } else {
        if (cateId.value == "月租") {
          overPrice.value = `${price.value}/月`;
        } else if (cateId.value == "周租") {
          overPrice.value = `${price.value}/周`;
        } else if (cateId.value == "日租") {
          overPrice.value = `${price.value}/天`;
        }
      }
      if (!imageUrl.value.length) {
        common_vendor.index.showToast({
          title: "请上传至少一张车辆图片",
          icon: "none"
        });
        return;
      }
      const res = await service_sys_let.createChe({
        shopid: shangInfo.value.id,
        name: name.value,
        des: des.value,
        img: imageUrl.value,
        price: overPrice.value
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "发布车辆成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: "/pages/my/publish/zupublish"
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
      const res = await service_sys_let.showChe({
        letid: letid.value
      });
      if (res.data.code === "200") {
        const letInfo = res.data.data;
        upSuccess.value = true;
        name.value = letInfo.name;
        const match = letInfo.price.match(/^(\d+)(?:\/(月|周|天))?$/);
        if (match) {
          price.value = match[1];
          const unit = match[2];
          switch (unit) {
            case "月":
              cateId.value = "月租";
              break;
            case "周":
              cateId.value = "周租";
              break;
            case "天":
              cateId.value = "日租";
              break;
            default:
              cateId.value = "";
          }
        }
        des.value = letInfo.des;
        const result = letInfo.img.map((url) => {
          const parts = url.split("qxb");
          return "qxb" + parts[1];
        });
        imageUrl.value = result;
        fileList.value = letInfo.img.map((item) => ({ url: item }));
      }
    };
    const editche = async () => {
      if (!name.value || !cateId.value || !price.value || !des.value) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      } else {
        if (cateId.value == "月租") {
          overPrice.value = `${price.value}/月`;
        } else if (cateId.value == "周租") {
          overPrice.value = `${price.value}/周`;
        } else if (cateId.value == "日租") {
          overPrice.value = `${price.value}/天`;
        }
      }
      if (!imageUrl.value) {
        common_vendor.index.showToast({
          title: "请上传车辆图片",
          icon: "none"
        });
        return;
      }
      const res = await service_sys_let.editChe({
        letid: letid.value,
        name: name.value,
        des: des.value,
        img: imageUrl.value,
        price: overPrice.value
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "编辑车辆成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: "/pages/my/publish/zupublish"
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
      const res = await service_sys_let.deleteChe({
        letid: letid.value
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "删除车辆成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: "/pages/my/publish/zupublish"
          });
        }, 1e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "删除车辆失败，请重试",
          icon: "none"
        });
      }
    };
    common_vendor.onLoad((options) => {
      edit.value = options.edit === "true";
      letid.value = options.letid;
    });
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          shangInfo.value = JSON.parse(userInfoStr);
        } else {
          shangInfo.value = null;
        }
        if (shangInfo.value && edit.value) {
          getCycleInfo();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/publish/addchelist.vue:336", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/publish/addchelist.vue:339", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: name.value,
        b: common_vendor.o(common_vendor.m(($event) => name.value = $event.detail.value, {
          trim: true
        })),
        c: common_vendor.o(selectItem),
        d: common_vendor.o(($event) => cateId.value = $event),
        e: common_vendor.p({
          label: cateId.value || "请选择租赁类型",
          keyName: "name",
          options: cateList.value,
          current: cateId.value
        }),
        f: common_vendor.o(common_vendor.m(($event) => price.value = $event, {
          trim: true
        }, true)),
        g: common_vendor.p({
          placeholder: "请输入价格",
          type: "number",
          border: "none",
          placeholderStyle: "font-size: 28rpx; color: #999;",
          inputAlign: "right",
          fontSize: "28rpx",
          color: "#333",
          modelValue: price.value
        }),
        h: des.value,
        i: common_vendor.o(common_vendor.m(($event) => des.value = $event.detail.value, {
          trim: true
        })),
        j: common_vendor.o(afterRead),
        k: common_vendor.o(deletePic),
        l: common_vendor.p({
          uploadIcon: "plus",
          width: "83",
          height: "83",
          fileList: fileList.value,
          name: "2",
          multiple: true,
          maxCount: 3,
          previewImage: true
        }),
        m: edit.value
      }, edit.value ? {
        n: common_vendor.o(editche)
      } : {}, {
        o: edit.value
      }, edit.value ? {
        p: common_vendor.o(delche)
      } : {}, {
        q: !edit.value
      }, !edit.value ? {
        r: common_vendor.o(creatCheSuccess)
      } : {}, {
        s: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-c00ed52e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/publish/addchelist.js.map
