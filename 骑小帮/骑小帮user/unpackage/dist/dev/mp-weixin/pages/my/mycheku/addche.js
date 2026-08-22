"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_user = require("../../../service/sys/user.js");
const service_sys_shop = require("../../../service/sys/shop.js");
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
    const fallbackBrands = [
      { id: 1, name: "雅迪" },
      { id: 6, name: "爱玛" },
      { id: 24, name: "小刀" }
    ];
    const vehicleTypes = [
      { value: 1, label: "电动车" },
      { value: 2, label: "摩托车" }
    ];
    const userInfo = common_vendor.ref(null);
    const edit = common_vendor.ref(false);
    const cycleid = common_vendor.ref("");
    const brandsLoading = common_vendor.ref(false);
    const isUploading = common_vendor.ref(false);
    const isSubmitting = common_vendor.ref(false);
    const isDeleting = common_vendor.ref(false);
    const brandOptions = common_vendor.ref([]);
    const fileList = common_vendor.ref([]);
    const form = common_vendor.ref({
      customName: "",
      brand: "",
      type: "",
      plateNumber: "",
      imageUrl: ""
    });
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const pageTitle = common_vendor.computed(() => edit.value ? "编辑车辆" : "添加车辆");
    const isBusy = common_vendor.computed(() => isSubmitting.value || isDeleting.value);
    const primaryButtonText = common_vendor.computed(() => {
      if (isSubmitting.value)
        return edit.value ? "保存中..." : "添加中...";
      return edit.value ? "保存车辆" : "确认添加";
    });
    const selectedBrandName = common_vendor.computed(() => {
      const selected = brandOptions.value.find((item) => String(item.id) === String(form.value.brand));
      return (selected == null ? void 0 : selected.name) || "";
    });
    const selectedTypeName = common_vendor.computed(() => {
      var _a;
      return ((_a = vehicleTypes.find((item) => item.value === Number(form.value.type))) == null ? void 0 : _a.label) || "";
    });
    const getStoredUserInfo = () => {
      const stored = common_vendor.index.getStorageSync("userInfo");
      if (!stored)
        return null;
      if (typeof stored === "object")
        return stored;
      try {
        return JSON.parse(stored);
      } catch (error) {
        return null;
      }
    };
    const loadBrands = async () => {
      var _a;
      brandsLoading.value = true;
      try {
        const res = await service_sys_shop.shopBrand({}, { hideLoad: true, hideErrorToast: true });
        const list = Array.isArray((_a = res.data) == null ? void 0 : _a.data) ? res.data.data : [];
        brandOptions.value = list.filter((item) => (item == null ? void 0 : item.id) && (item == null ? void 0 : item.name) && !/电池|储能/.test(String(item.name))).map((item) => ({ id: item.id, name: String(item.name).trim() }));
        if (!brandOptions.value.length)
          brandOptions.value = fallbackBrands;
      } catch (error) {
        brandOptions.value = fallbackBrands;
      } finally {
        brandsLoading.value = false;
      }
    };
    const selectType = (item) => {
      form.value.type = item.value;
    };
    const onBrandChange = (event) => {
      const selected = brandOptions.value[Number(event.detail.value)];
      if (selected)
        form.value.brand = selected.id;
    };
    const normalizePlateNumber = () => {
      form.value.plateNumber = String(form.value.plateNumber || "").trim().replace(/\s+/g, "").toUpperCase();
    };
    const normalizeUploadPath = (data) => {
      if (data === null || data === void 0)
        return "";
      if (typeof data === "object") {
        return normalizeUploadPath(data.data ?? data.url ?? data.path ?? data.file);
      }
      if (typeof data !== "string")
        return typeof data === "number" ? String(data) : "";
      const value = data.trim();
      if (!value)
        return "";
      try {
        const parsed = JSON.parse(value);
        return parsed === value ? value : normalizeUploadPath(parsed);
      } catch (error) {
        return value.replace(/^"|"$/g, "");
      }
    };
    const toStoredImagePath = (value) => {
      const path = normalizeUploadPath(value);
      if (!path)
        return "";
      const markerIndex = path.indexOf("/qxb/");
      return markerIndex >= 0 ? path.slice(markerIndex + 1) : path.replace(/^\/+/, "");
    };
    const uploadFilePromise = (url) => {
      return new Promise((resolve, reject) => {
        common_vendor.index.uploadFile({
          url: `${config_config.base.req.mapUrl}upimg`,
          filePath: url,
          name: "img",
          formData: { uid: userInfo.value.id },
          success: (res) => {
            const imagePath = toStoredImagePath(res.data);
            if (res.statusCode !== 200 || !imagePath) {
              reject(new Error("图片上传失败"));
              return;
            }
            resolve(imagePath);
          },
          fail: reject
        });
      });
    };
    const afterRead = async (event) => {
      var _a;
      if (!((_a = userInfo.value) == null ? void 0 : _a.id) || isUploading.value)
        return;
      const file = Array.isArray(event.file) ? event.file[0] : event.file;
      if (!(file == null ? void 0 : file.url))
        return;
      isUploading.value = true;
      fileList.value = [{ ...file, status: "uploading", message: "上传中" }];
      try {
        const imagePath = await uploadFilePromise(file.url);
        form.value.imageUrl = imagePath;
        fileList.value = [{
          ...file,
          status: "success",
          message: "",
          url: config_config.normalizeImageUrl(imagePath)
        }];
      } catch (error) {
        form.value.imageUrl = "";
        fileList.value = [];
        common_vendor.index.showToast({ title: "图片上传失败，请重试", icon: "none" });
      } finally {
        isUploading.value = false;
      }
    };
    const deletePic = () => {
      form.value.imageUrl = "";
      fileList.value = [];
    };
    const getCycleInfo = async () => {
      var _a;
      try {
        const res = await service_sys_user.infoCycle({
          uid: userInfo.value.id,
          cycleid: cycleid.value
        }, { hideLoad: true, hideErrorToast: true });
        const vehicle = (_a = res.data) == null ? void 0 : _a.data;
        if (!vehicle)
          throw new Error("车辆信息不存在");
        form.value.customName = vehicle.name || "";
        form.value.brand = vehicle.brandid ?? "";
        form.value.type = vehicle.type ?? "";
        form.value.plateNumber = vehicle.number || "";
        form.value.imageUrl = toStoredImagePath(vehicle.img);
        fileList.value = vehicle.img ? [{ url: config_config.normalizeImageUrl(vehicle.img) }] : [];
        if (form.value.brand && !selectedBrandName.value) {
          brandOptions.value.push({ id: form.value.brand, name: "其他品牌" });
        }
      } catch (error) {
        common_vendor.index.showToast({ title: "车辆信息加载失败", icon: "none" });
      }
    };
    const validateForm = () => {
      var _a;
      if (!form.value.type) {
        common_vendor.index.showToast({ title: "请选择车辆类型", icon: "none" });
        return false;
      }
      if (!form.value.brand) {
        common_vendor.index.showToast({ title: "请选择车辆品牌", icon: "none" });
        return false;
      }
      if (!((_a = userInfo.value) == null ? void 0 : _a.id)) {
        common_vendor.index.showToast({ title: "登录信息已失效，请重新登录", icon: "none" });
        return false;
      }
      return true;
    };
    const returnToVehicleList = () => {
      common_vendor.index.navigateBack({
        delta: 1,
        fail: () => common_vendor.index.redirectTo({ url: "/pages/my/mycheku/index" })
      });
    };
    const saveVehicle = async () => {
      if (isBusy.value || isUploading.value || !validateForm())
        return;
      normalizePlateNumber();
      isSubmitting.value = true;
      const vehicleName = String(form.value.customName || "").trim() || `${selectedBrandName.value}${selectedTypeName.value}`;
      const payload = {
        uid: userInfo.value.id,
        name: vehicleName,
        type: Number(form.value.type),
        brandid: form.value.brand,
        number: form.value.plateNumber,
        img: form.value.imageUrl
      };
      try {
        if (edit.value) {
          await service_sys_user.editCycle({ ...payload, cycleid: cycleid.value }, { hideLoad: true, hideErrorToast: true });
        } else {
          await service_sys_user.addCycle({ ...payload, power: "", xcz: "" }, { hideLoad: true, hideErrorToast: true });
        }
        common_vendor.index.showToast({ title: edit.value ? "车辆已保存" : "车辆添加成功", icon: "success" });
        setTimeout(returnToVehicleList, 500);
      } catch (error) {
        common_vendor.index.showToast({
          title: typeof (error == null ? void 0 : error.msg) === "string" ? error.msg : "保存失败，请重试",
          icon: "none"
        });
      } finally {
        isSubmitting.value = false;
      }
    };
    const confirmDelete = () => {
      if (isBusy.value)
        return;
      common_vendor.index.showModal({
        title: "删除车辆",
        content: "删除后，下单时将无法再选择该车辆。",
        confirmText: "确认删除",
        confirmColor: "#E5484D",
        success: (result) => {
          if (result.confirm)
            removeVehicle();
        }
      });
    };
    const removeVehicle = async () => {
      isDeleting.value = true;
      try {
        await service_sys_user.deleteCycle({
          uid: userInfo.value.id,
          cycleid: cycleid.value
        }, { hideLoad: true, hideErrorToast: true });
        common_vendor.index.showToast({ title: "车辆已删除", icon: "success" });
        setTimeout(returnToVehicleList, 500);
      } catch (error) {
        common_vendor.index.showToast({
          title: typeof (error == null ? void 0 : error.msg) === "string" ? error.msg : "删除失败，请重试",
          icon: "none"
        });
      } finally {
        isDeleting.value = false;
      }
    };
    const goback = () => returnToVehicleList();
    common_vendor.onLoad((options) => {
      edit.value = options.edit === "true";
      cycleid.value = options.cycleid || "";
    });
    common_vendor.onMounted(async () => {
      var _a;
      userInfo.value = getStoredUserInfo();
      if (!((_a = userInfo.value) == null ? void 0 : _a.id)) {
        common_vendor.index.showToast({ title: "请先登录", icon: "none" });
        return;
      }
      await loadBrands();
      if (edit.value && cycleid.value)
        await getCycleInfo();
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
        d: common_vendor.t(pageTitle.value),
        e: common_vendor.unref(titleHeight) + "px",
        f: common_vendor.f(vehicleTypes, (item, k0, i0) => {
          return {
            a: common_vendor.t(item.label),
            b: item.value,
            c: Number(form.value.type) === item.value ? 1 : "",
            d: common_vendor.o(($event) => selectType(item), item.value)
          };
        }),
        g: common_vendor.t(selectedBrandName.value || (brandsLoading.value ? "品牌加载中..." : "请选择")),
        h: common_vendor.p({
          size: "18",
          color: "#999",
          name: "arrow-right"
        }),
        i: !selectedBrandName.value ? 1 : "",
        j: brandOptions.value,
        k: brandsLoading.value,
        l: common_vendor.o(onBrandChange),
        m: form.value.customName,
        n: common_vendor.o(($event) => form.value.customName = $event.detail.value),
        o: common_vendor.o(normalizePlateNumber),
        p: form.value.plateNumber,
        q: common_vendor.o(($event) => form.value.plateNumber = $event.detail.value),
        r: common_vendor.p({
          size: "26",
          color: "#F3AC40",
          name: "camera"
        }),
        s: common_vendor.t(isUploading.value ? "上传中" : "添加照片"),
        t: common_vendor.o(afterRead),
        v: common_vendor.o(deletePic),
        w: common_vendor.p({
          fileList: fileList.value,
          name: "vehicle",
          multiple: false,
          maxCount: 1,
          previewImage: true,
          disabled: isUploading.value || isBusy.value,
          width: "112",
          height: "112"
        }),
        x: common_vendor.t(primaryButtonText.value),
        y: isBusy.value,
        z: common_vendor.o(saveVehicle),
        A: edit.value
      }, edit.value ? {
        B: isBusy.value,
        C: common_vendor.o(confirmDelete)
      } : {}, {
        D: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-ae78a740"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/mycheku/addche.js.map
