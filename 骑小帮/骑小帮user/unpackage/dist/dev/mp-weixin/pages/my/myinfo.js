"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_user = require("../../service/sys/user.js");
const config_config = require("../../config/config.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _component_uni_cropper = common_vendor.resolveComponent("uni-cropper");
  const _component_uni_popup = common_vendor.resolveComponent("uni-popup");
  (_easycom_up_icon2 + _component_uni_cropper + _component_uni_popup)();
}
const _easycom_up_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const _sfc_main = {
  __name: "myinfo",
  setup(__props) {
    const from = common_vendor.ref();
    const upSuccess = common_vendor.ref(true);
    const imageUrl = common_vendor.ref("");
    const allimhurl = common_vendor.ref();
    const nickName = common_vendor.ref("");
    const userInfo = common_vendor.ref(null);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const tempImagePath = common_vendor.ref("");
    const showCropper = common_vendor.ref(false);
    const cropperPopup = common_vendor.ref(null);
    const changeAvatar = async () => {
      try {
        const res = await common_vendor.index.chooseImage({
          count: 1,
          sourceType: ["album", "camera"],
          sizeType: ["compressed"]
        });
        tempImagePath.value = res.tempFilePaths[0];
        console.log();
        uploadFilePromise(tempImagePath.value);
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/my/myinfo.vue:71", "选择图片失败:", err);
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
            common_vendor.index.__f__("log", "at pages/my/myinfo.vue:91", "图片上传成功", res);
            imageUrl.value = res.data;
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
    const sureInfo = async () => {
      if (!imageUrl.value || !nickName.value) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
      }
      const res = await service_sys_user.userEdit(
        {
          uid: userInfo.value.id,
          head_img: imageUrl.value,
          nickname: nickName.value
        }
      );
      if (res.data.code == "200") {
        userInfo.value.head_img = tempImagePath.value;
        userInfo.value.nickname = nickName.value;
        common_vendor.index.__f__("log", "at pages/my/myinfo.vue:119", allimhurl.value);
        common_vendor.index.setStorageSync("userInfo", JSON.stringify(userInfo.value));
        if (from.value == "set") {
          common_vendor.index.redirectTo({
            url: "/pages/my/myset/index"
          });
        } else {
          common_vendor.index.switchTab({
            url: "/pages/my/index"
          });
        }
      }
    };
    const goback = () => {
      if (from.value == "set") {
        common_vendor.index.redirectTo({
          url: "/pages/my/myset/index"
        });
      } else {
        common_vendor.index.switchTab({
          url: "/pages/my/index"
        });
      }
    };
    common_vendor.onLoad((options) => {
      from.value = options.from;
    });
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
          common_vendor.index.__f__("log", "at pages/my/myinfo.vue:152", userInfo.value);
          if (userInfo.value.head_img) {
            const startIndex = userInfo.value.head_img.indexOf("qxb");
            imageUrl.value = startIndex !== -1 ? userInfo.value.head_img.substring(startIndex) : "";
            upSuccess.value = false;
          }
          nickName.value = userInfo.value.nickname || "";
          common_vendor.index.__f__("log", "at pages/my/myinfo.vue:159", nickName.value);
        } else {
          userInfo.value = null;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myinfo.vue:164", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e;
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: common_vendor.unref(titleHeight) + "px",
        e: !((_a = userInfo.value) == null ? void 0 : _a.head_img)
      }, !((_b = userInfo.value) == null ? void 0 : _b.head_img) ? {
        f: tempImagePath.value ? tempImagePath.value : `${common_vendor.unref(config_config.baseimg)}/my-kong.png`
      } : {}, {
        g: (_c = userInfo.value) == null ? void 0 : _c.head_img
      }, ((_d = userInfo.value) == null ? void 0 : _d.head_img) ? {
        h: tempImagePath.value ? tempImagePath.value : (_e = userInfo.value) == null ? void 0 : _e.head_img
      } : {}, {
        i: common_vendor.t(),
        j: `${common_vendor.unref(config_config.baseimg)}/paizhao.png`,
        k: common_vendor.o(changeAvatar),
        l: nickName.value,
        m: common_vendor.o(($event) => nickName.value = $event.detail.value),
        n: common_vendor.o(sureInfo),
        o: showCropper.value
      }, showCropper.value ? {
        p: common_vendor.o(_ctx.handleCropConfirm),
        q: common_vendor.o(($event) => showCropper.value = false),
        r: common_vendor.p({
          image: tempImagePath.value
        })
      } : {}, {
        s: common_vendor.sr(cropperPopup, "05ea7ea6-1", {
          "k": "cropperPopup"
        }),
        t: common_vendor.p({
          type: "bottom"
        }),
        v: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-05ea7ea6"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/myinfo.js.map
