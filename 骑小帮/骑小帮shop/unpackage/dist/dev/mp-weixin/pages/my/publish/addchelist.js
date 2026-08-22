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
    const isSubmitting = common_vendor.ref(false);
    const uploadingCount = common_vendor.ref(0);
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
      const [removedFile] = fileList.value.splice(event.index, 1);
      const uploadedPath = removedFile == null ? void 0 : removedFile.uploadedPath;
      const imageIndex = uploadedPath ? imageUrl.value.indexOf(uploadedPath) : event.index;
      if (imageIndex >= 0 && imageIndex < imageUrl.value.length) {
        imageUrl.value.splice(imageIndex, 1);
      }
      if (fileList.value.length === 0) {
        upSuccess.value = false;
      }
    };
    const afterRead = async (event) => {
      const lists = [].concat(event.file || []).filter((item) => item == null ? void 0 : item.url);
      if (!lists.length)
        return;
      upSuccess.value = true;
      const startIndex = fileList.value.length;
      lists.forEach((item) => {
        fileList.value.push({
          ...item,
          status: "uploading",
          message: "上传中"
        });
      });
      uploadingCount.value += lists.length;
      const results = await Promise.allSettled(lists.map((item) => uploadFilePromise(item.url)));
      let failedCount = 0;
      results.forEach((result, index) => {
        const fileIndex = startIndex + index;
        if (result.status === "fulfilled") {
          const uploadedPath = result.value;
          imageUrl.value.push(uploadedPath);
          fileList.value[fileIndex] = {
            ...fileList.value[fileIndex],
            status: "success",
            message: "",
            uploadedPath,
            url: /^https?:\/\//.test(uploadedPath) ? uploadedPath : `${config_config.baseimage}${uploadedPath}`
          };
        } else {
          failedCount += 1;
          fileList.value[fileIndex] = {
            ...fileList.value[fileIndex],
            status: "failed",
            message: "上传失败"
          };
        }
      });
      uploadingCount.value = Math.max(0, uploadingCount.value - lists.length);
      if (failedCount) {
        common_vendor.index.showToast({
          title: `${failedCount}张图片上传失败，请删除后重试`,
          icon: "none"
        });
      }
    };
    const parseUploadResponse = (data) => {
      var _a;
      let payload = data;
      if (typeof payload === "string") {
        const text = payload.trim();
        try {
          payload = JSON.parse(text);
        } catch (error) {
          payload = text;
        }
      }
      if (payload && typeof payload === "object") {
        if (payload.code !== void 0 && String(payload.code) !== "200") {
          throw new Error(payload.msg || "图片上传失败");
        }
        payload = ((_a = payload.data) == null ? void 0 : _a.url) || payload.data || payload.url;
      }
      const path = String(payload || "").trim().replace(/^"|"$/g, "");
      if (!path)
        throw new Error("图片上传结果为空");
      return path;
    };
    const uploadFilePromise = (url) => {
      return new Promise((resolve, reject) => {
        common_vendor.index.uploadFile({
          url: `${config_config.base.req.mapUrl}upimg`,
          filePath: url,
          name: "img",
          formData: {
            uid: shangInfo.value.id
          },
          success: (res) => {
            try {
              if (res.statusCode < 200 || res.statusCode >= 300) {
                throw new Error(`图片上传失败 [${res.statusCode}]`);
              }
              resolve(parseUploadResponse(res.data));
            } catch (error) {
              reject(error);
            }
          },
          fail: reject
        });
      });
    };
    const getPriceText = () => {
      const unitMap = {
        月租: "月",
        周租: "周",
        日租: "天"
      };
      const unit = unitMap[cateId.value];
      return unit ? `${Number(price.value)}/${unit}` : "";
    };
    const validateForm = () => {
      var _a;
      if (!((_a = shangInfo.value) == null ? void 0 : _a.id)) {
        common_vendor.index.showToast({ title: "未获取到商家信息，请重新登录", icon: "none" });
        return false;
      }
      if (!name.value || !cateId.value || !price.value || !des.value) {
        common_vendor.index.showToast({ title: "请填写完整信息", icon: "none" });
        return false;
      }
      if (!Number.isFinite(Number(price.value)) || Number(price.value) <= 0) {
        common_vendor.index.showToast({ title: "请输入有效的租赁价格", icon: "none" });
        return false;
      }
      if (uploadingCount.value > 0) {
        common_vendor.index.showToast({ title: "图片正在上传，请稍候", icon: "none" });
        return false;
      }
      if (fileList.value.some((item) => item.status === "failed")) {
        common_vendor.index.showToast({ title: "请删除上传失败的图片后重试", icon: "none" });
        return false;
      }
      if (!imageUrl.value.length) {
        common_vendor.index.showToast({ title: "请上传至少一张车辆图片", icon: "none" });
        return false;
      }
      overPrice.value = getPriceText();
      return Boolean(overPrice.value);
    };
    const returnToList = () => {
      setTimeout(() => {
        common_vendor.index.navigateBack({
          delta: 1,
          fail: () => {
            common_vendor.index.redirectTo({ url: "/pages/my/publish/zupublish" });
          }
        });
      }, 600);
    };
    const creatCheSuccess = async () => {
      var _a, _b;
      if (isSubmitting.value || !validateForm())
        return;
      isSubmitting.value = true;
      let published = false;
      try {
        const res = await service_sys_let.createChe({
          shopid: shangInfo.value.id,
          name: name.value,
          des: des.value,
          img: imageUrl.value,
          price: overPrice.value
        }, {
          hideErrorToast: true
        });
        if (String((_a = res.data) == null ? void 0 : _a.code) !== "200") {
          throw new Error(((_b = res.data) == null ? void 0 : _b.msg) || "发布车辆失败，请重试");
        }
        common_vendor.index.showToast({
          title: "发布车辆成功",
          icon: "success"
        });
        published = true;
        returnToList();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/publish/addchelist.vue:281", "发布租车信息失败", error);
        common_vendor.index.showToast({
          title: (error == null ? void 0 : error.msg) || (error == null ? void 0 : error.message) || "发布车辆失败，请重试",
          icon: "none"
        });
      } finally {
        if (!published)
          isSubmitting.value = false;
      }
    };
    const normalizeSourceImages = (images) => {
      if (Array.isArray(images))
        return images.filter(Boolean);
      if (typeof images !== "string" || !images.trim())
        return [];
      try {
        const parsed = JSON.parse(images);
        return Array.isArray(parsed) ? parsed.filter(Boolean) : [images];
      } catch (error) {
        return images.split(",").map((item) => item.trim()).filter(Boolean);
      }
    };
    const toStoredPath = (url) => {
      const value = String(url || "").trim();
      const startIndex = value.indexOf("qxb");
      return startIndex >= 0 ? value.substring(startIndex) : value;
    };
    const getCycleInfo = async () => {
      var _a, _b, _c;
      if (!letid.value)
        return;
      try {
        const res = await service_sys_let.showChe({
          letid: letid.value
        }, {
          hideErrorToast: true
        });
        if (String((_a = res.data) == null ? void 0 : _a.code) !== "200" || !((_b = res.data) == null ? void 0 : _b.data)) {
          throw new Error(((_c = res.data) == null ? void 0 : _c.msg) || "车辆信息加载失败");
        }
        const letInfo = res.data.data;
        name.value = letInfo.name || "";
        des.value = letInfo.des || "";
        const match = String(letInfo.price || "").match(/^(\d+(?:\.\d+)?)(?:\/(月|周|天))?$/);
        if (match) {
          price.value = match[1];
          const unitMap = {
            月: "月租",
            周: "周租",
            天: "日租"
          };
          cateId.value = unitMap[match[2]] || "";
        }
        const imageEntries = normalizeSourceImages(letInfo.img).map((item) => ({
          url: String(item || "").trim(),
          uploadedPath: toStoredPath(item)
        })).filter((item) => item.url && item.uploadedPath);
        imageUrl.value = imageEntries.map((item) => item.uploadedPath);
        fileList.value = imageEntries.map((item) => ({
          ...item,
          status: "success",
          message: ""
        }));
        upSuccess.value = fileList.value.length > 0;
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/publish/addchelist.vue:348", "车辆信息加载失败", error);
        common_vendor.index.showToast({
          title: (error == null ? void 0 : error.msg) || (error == null ? void 0 : error.message) || "车辆信息加载失败，请重试",
          icon: "none"
        });
      }
    };
    const editche = async () => {
      var _a, _b;
      if (isSubmitting.value || !validateForm())
        return;
      if (!letid.value) {
        common_vendor.index.showToast({ title: "车辆信息异常，请返回后重试", icon: "none" });
        return;
      }
      isSubmitting.value = true;
      let updated = false;
      try {
        const res = await service_sys_let.editChe({
          letid: letid.value,
          name: name.value,
          des: des.value,
          img: imageUrl.value,
          price: overPrice.value
        }, {
          hideErrorToast: true
        });
        if (String((_a = res.data) == null ? void 0 : _a.code) !== "200") {
          throw new Error(((_b = res.data) == null ? void 0 : _b.msg) || "编辑车辆失败，请重试");
        }
        common_vendor.index.showToast({
          title: "编辑车辆成功",
          icon: "success"
        });
        updated = true;
        returnToList();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/publish/addchelist.vue:383", "编辑租车信息失败", error);
        common_vendor.index.showToast({
          title: (error == null ? void 0 : error.msg) || (error == null ? void 0 : error.message) || "编辑车辆失败，请重试",
          icon: "none"
        });
      } finally {
        if (!updated)
          isSubmitting.value = false;
      }
    };
    const delche = () => {
      if (isSubmitting.value || !letid.value)
        return;
      common_vendor.index.showModal({
        title: "确认删除车辆",
        content: "删除后不可恢复，确定删除这条租车信息吗？",
        confirmText: "删除",
        confirmColor: "#E5484D",
        success: async (result) => {
          var _a, _b;
          if (!result.confirm)
            return;
          isSubmitting.value = true;
          let deleted = false;
          try {
            const res = await service_sys_let.deleteChe({
              letid: letid.value
            }, {
              hideErrorToast: true
            });
            if (String((_a = res.data) == null ? void 0 : _a.code) !== "200") {
              throw new Error(((_b = res.data) == null ? void 0 : _b.msg) || "删除车辆失败，请重试");
            }
            common_vendor.index.showToast({ title: "删除成功", icon: "success" });
            deleted = true;
            returnToList();
          } catch (error) {
            common_vendor.index.__f__("error", "at pages/my/publish/addchelist.vue:416", "删除租车信息失败", error);
            common_vendor.index.showToast({
              title: (error == null ? void 0 : error.msg) || (error == null ? void 0 : error.message) || "删除车辆失败，请重试",
              icon: "none"
            });
          } finally {
            if (!deleted)
              isSubmitting.value = false;
          }
        }
      });
    };
    common_vendor.onLoad((options) => {
      edit.value = options.edit === "true";
      letid.value = options.letid;
    });
    common_vendor.onMounted(() => {
      const userInfoData = common_vendor.index.getStorageSync("userInfo");
      if (!userInfoData) {
        shangInfo.value = null;
        common_vendor.index.showToast({ title: "未获取到商家信息，请重新登录", icon: "none" });
        return;
      }
      try {
        shangInfo.value = typeof userInfoData === "object" ? userInfoData : JSON.parse(userInfoData);
        if (edit.value)
          getCycleInfo();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/publish/addchelist.vue:445", "商家信息初始化失败", error);
        shangInfo.value = null;
        common_vendor.index.showToast({ title: "商家信息异常，请重新登录", icon: "none" });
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
          maxCount: 6,
          previewImage: true
        }),
        m: edit.value
      }, edit.value ? {
        n: common_vendor.t(isSubmitting.value ? "保存中..." : uploadingCount.value > 0 ? "图片上传中..." : "确认编辑"),
        o: isSubmitting.value || uploadingCount.value > 0 ? 1 : "",
        p: common_vendor.o(editche)
      } : {}, {
        q: edit.value
      }, edit.value ? {
        r: isSubmitting.value ? 1 : "",
        s: common_vendor.o(delche)
      } : {}, {
        t: !edit.value
      }, !edit.value ? {
        v: common_vendor.t(isSubmitting.value ? "发布中..." : uploadingCount.value > 0 ? "图片上传中..." : "发布"),
        w: isSubmitting.value || uploadingCount.value > 0 ? 1 : "",
        x: common_vendor.o(creatCheSuccess)
      } : {}, {
        y: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-c00ed52e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/publish/addchelist.js.map
