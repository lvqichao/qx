"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_shop = require("../../../service/sys/shop.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
const service_sys_product = require("../../../service/sys/product.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _easycom_up_upload2 = common_vendor.resolveComponent("up-upload");
  const _easycom_up_radio2 = common_vendor.resolveComponent("up-radio");
  const _easycom_up_radio_group2 = common_vendor.resolveComponent("up-radio-group");
  (_easycom_up_icon2 + _easycom_up_upload2 + _easycom_up_radio2 + _easycom_up_radio_group2)();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_up_upload = () => "../../../uni_modules/uview-plus/components/u-upload/u-upload.js";
const _easycom_up_radio = () => "../../../uni_modules/uview-plus/components/u-radio/u-radio.js";
const _easycom_up_radio_group = () => "../../../uni_modules/uview-plus/components/u-radio-group/u-radio-group.js";
if (!Math) {
  (_easycom_up_icon + _easycom_up_upload + _easycom_up_radio + _easycom_up_radio_group)();
}
const _sfc_main = {
  __name: "addproduct",
  setup(__props) {
    const userInfo = common_vendor.ref(null);
    const brands = common_vendor.ref([]);
    const brandid = common_vendor.ref();
    const brandType = common_vendor.ref(0);
    const choosePinpaiText = common_vendor.ref("请选择品牌");
    const name = common_vendor.ref("");
    const des = common_vendor.ref("");
    const faceImgs = common_vendor.ref([]);
    const fileList1 = common_vendor.ref([]);
    const edit = common_vendor.ref(false);
    const submitting = common_vendor.ref(false);
    const productid = common_vendor.ref();
    const goodsInfo = common_vendor.ref();
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const parseUserInfo = () => {
      const userInfoData = common_vendor.index.getStorageSync("userInfo");
      if (!userInfoData)
        return null;
      if (typeof userInfoData === "object")
        return userInfoData;
      try {
        return JSON.parse(userInfoData);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myshop/addproduct.vue:148", "商家信息解析失败", error);
        return null;
      }
    };
    const hasUploadingImages = () => {
      if (fileList1.value.some((item) => item.status === "uploading"))
        return true;
      return sku.value.some((item) => {
        var _a;
        return (_a = item.fileList) == null ? void 0 : _a.some((file) => file.status === "uploading");
      });
    };
    const hasFailedImages = () => {
      if (fileList1.value.some((item) => item.status === "failed"))
        return true;
      return sku.value.some((item) => {
        var _a;
        return (_a = item.fileList) == null ? void 0 : _a.some((file) => file.status === "failed");
      });
    };
    const skuTypes = common_vendor.ref([
      {
        name: "自提",
        disabled: false,
        type: 1
      },
      {
        name: "送货上门",
        disabled: false,
        type: 2
      }
    ]);
    const sku = common_vendor.ref([
      {
        name: "",
        img: "",
        price: "",
        count: "",
        type: 1,
        fileList: []
      }
    ]);
    const getbrands = async () => {
      const res = await service_sys_shop.shopBrand({});
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:188", "brands", res.data.data);
        brands.value = res.data.data;
        if (edit.value) {
          getproductInfo();
        }
      }
    };
    const handleBrandsChange = (e) => {
      brandType.value = parseInt(e.detail.value);
      choosePinpaiText.value = brands.value[brandType.value].name;
      brandid.value = brands.value[brandType.value].id;
    };
    const groupChange = (n) => {
      sku.value.type = n;
    };
    const radioChange = (n) => {
      sku.value.type = n;
    };
    const deletePic1 = (event) => {
      fileList1.value.splice(event.index, 1);
      faceImgs.value.splice(event.index, 1);
    };
    const deletePic2 = (event, index) => {
      sku.value[index].fileList.splice(event.index, 1);
      sku.value[index].img = "";
    };
    const afterRead1 = async (event) => {
      const lists = [].concat(event.file);
      const startIndex = fileList1.value.length;
      lists.forEach((item) => {
        fileList1.value.push({
          ...item,
          status: "uploading",
          message: "上传中"
        });
      });
      try {
        const results = await Promise.all(lists.map((item) => uploadFilePromise(item.url, "faceimg")));
        results.forEach((result, index) => {
          faceImgs.value.push(result);
          fileList1.value[startIndex + index] = {
            ...lists[index],
            status: "success",
            message: "",
            url: `${config_config.baseimage}${result}`
          };
        });
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myshop/addproduct.vue:242", "商品图片上传失败", error);
        lists.forEach((item, index) => {
          fileList1.value[startIndex + index] = {
            ...item,
            status: "failed",
            message: "上传失败"
          };
        });
        common_vendor.index.showToast({ title: "商品图片上传失败，请删除后重试", icon: "none" });
      }
    };
    const afterRead2 = async (event, index) => {
      const lists = [].concat(event.file);
      let fileListLen = sku.value[index].fileList.length;
      lists.forEach((item) => {
        sku.value[index].fileList.push({
          ...item,
          status: "uploading",
          message: "上传中"
        });
      });
      try {
        for (let i = 0; i < lists.length; i++) {
          const result = await uploadFilePromise(lists[i].url, "skuimg", index);
          const item = sku.value[index].fileList[fileListLen];
          sku.value[index].fileList.splice(fileListLen, 1, {
            ...item,
            status: "success",
            message: "",
            url: `${config_config.baseimage}${result}`
          });
          fileListLen++;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myshop/addproduct.vue:277", "规格图片上传失败", error);
        const failedIndex = Math.min(fileListLen, sku.value[index].fileList.length - 1);
        if (failedIndex >= 0) {
          sku.value[index].fileList[failedIndex] = {
            ...sku.value[index].fileList[failedIndex],
            status: "failed",
            message: "上传失败"
          };
        }
        common_vendor.index.showToast({ title: "规格图片上传失败，请删除后重试", icon: "none" });
      }
    };
    const uploadFilePromise = (url, whitch, index) => {
      return new Promise((resolve, reject) => {
        common_vendor.index.uploadFile({
          url: `${config_config.base.req.mapUrl}upimg`,
          filePath: url,
          name: "img",
          formData: {
            uid: userInfo.value.id
          },
          success: (res) => {
            if (res.statusCode < 200 || res.statusCode >= 300 || !res.data) {
              reject(new Error("图片上传接口返回异常"));
              return;
            }
            if (whitch === "skuimg") {
              sku.value[index].img = res.data;
            }
            resolve(res.data);
          },
          fail: reject
        });
      });
    };
    const addGuige = async () => {
      sku.value.push({
        name: "",
        img: "",
        price: "",
        count: "",
        type: 1,
        fileList: [],
        skuid: null
      });
    };
    const delGuige = async (index) => {
      const item = sku.value[index];
      if (item.skuid) {
        sku.value.splice(index, 1);
        editDelGuige(item);
      } else {
        sku.value.splice(index, 1);
      }
      common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:336", sku.value);
    };
    const goback = () => {
      common_vendor.index.navigateBack({
        fail: () => {
          common_vendor.index.redirectTo({ url: "/pages/my/myshop/index" });
        }
      });
    };
    const getproductInfo = async () => {
      const res = await service_sys_product.productInfo({
        productid: productid.value
      });
      if (res.data.code === "200") {
        goodsInfo.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:353", "编辑时反显", goodsInfo.value);
        name.value = goodsInfo.value.name;
        brandType.value = brands.value.findIndex((brand) => brand.id === goodsInfo.value.brandid);
        choosePinpaiText.value = brands.value[brandType.value].name;
        des.value = goodsInfo.value.des;
        fileList1.value = goodsInfo.value.face_imgs.map((url) => ({ url }));
        const result = goodsInfo.value.face_imgs.map((url) => {
          const parts = url.split("qxb");
          return "qxb" + parts[1];
        });
        faceImgs.value = result;
        sku.value = goodsInfo.value.sku.map((item) => {
          const startIndex = item.small_img.indexOf("qxb");
          return {
            count: item.count,
            name: item.name,
            price: item.price,
            type: item.type,
            img: startIndex !== -1 ? item.small_img.substring(startIndex) : "",
            fileList: [{ url: item.small_img }],
            skuid: item.id
          };
        });
      }
    };
    const editAddGuige = async (sku2) => {
      const res = await service_sys_product.addSku({
        shopid: userInfo.value.id,
        productid: productid.value,
        sku_name: sku2.sku_name,
        small_img: sku2.small_img,
        price: sku2.price,
        count: sku2.count,
        type: sku2.type
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:389", "添加sku成功", res);
      }
    };
    const editDelGuige = async (sku2) => {
      const res = await service_sys_product.deleteSku({
        shopid: userInfo.value.id,
        productid: productid.value,
        skuid: sku2.skuid
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:399", "删除sku成功", res);
      }
    };
    const separateSkus = () => {
      return sku.value.reduce((acc, item) => {
        const skuData = {
          sku_name: item.name,
          small_img: item.img,
          price: item.price,
          count: item.count,
          type: item.type
        };
        if (item.skuid) {
          acc.existingSkus.push({ ...skuData, skuid: item.skuid });
        } else {
          acc.newSkus.push(skuData);
        }
        return acc;
      }, { newSkus: [], existingSkus: [] });
    };
    const editproduct = async () => {
      var _a;
      common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:422", "sku.value", sku.value);
      const { newSkus, existingSkus } = separateSkus();
      common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:426", choosePinpaiText.value, name.value, des.value, faceImgs.value.length, existingSkus.length, existingSkus);
      common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:427", !existingSkus.length || !newSkus.length);
      common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:428", existingSkus.some((item) => !Object.values(item).every(Boolean)) || newSkus.some((item) => !Object.values(item).every(Boolean)));
      if (!choosePinpaiText.value || !name.value || !des.value || !faceImgs.value.length || !existingSkus.length && !newSkus.length) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:436", existingSkus, newSkus);
      if (existingSkus.length >= 1 && existingSkus.some((item) => !Object.values(item).every(Boolean)) || newSkus.length >= 1 && newSkus.some((item) => !Object.values(item).every(Boolean))) {
        common_vendor.index.showToast({
          title: "请将规格信息填写完整",
          icon: "none"
        });
        return;
      }
      common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:447", "newSkus", newSkus);
      const promises = newSkus.map((sku2) => editAddGuige(sku2));
      await Promise.all(promises);
      common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:450", newSkus, existingSkus);
      if (!brandid.value) {
        brandid.value = (_a = brands.value.find((brand) => brand.name === choosePinpaiText.value)) == null ? void 0 : _a.id;
      }
      common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:454", "existingSkus", existingSkus);
      common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:455", brandid.value, productid.value, name.value, des.value);
      const res = await service_sys_product.productEdit({
        shopid: userInfo.value.id,
        brandid: brandid.value,
        productid: productid.value,
        name: name.value,
        des: des.value,
        face_imgs: faceImgs.value,
        sku: existingSkus,
        sale: 1
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "编辑成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: "/pages/my/myshop/index"
          });
        }, 1e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "编辑失败，请重试",
          icon: "none"
        });
      }
    };
    const delproduct = async () => {
      const res = await service_sys_product.productDown({
        shopid: userInfo.value.id,
        productid: productid.value
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "已下架",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: "/pages/my/myshop/index"
          });
        }, 1e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "下架失败，请重试",
          icon: "none"
        });
      }
    };
    const deleteProduct = async () => {
      common_vendor.index.showModal({
        title: "确认删除商品",
        content: "删除后不可恢复，确定要删除该商品吗？",
        confirmText: "删除",
        confirmColor: "#ff4d4f",
        success: async (res) => {
          if (!res.confirm)
            return;
          const result = await service_sys_product.productDelete({
            shopid: userInfo.value.id,
            productid: productid.value
          });
          if (result.data.code == "200") {
            common_vendor.index.showToast({
              title: "删除成功",
              icon: "success"
            });
            setTimeout(() => {
              common_vendor.index.redirectTo({
                url: "/pages/my/myshop/index"
              });
            }, 1e3);
          } else {
            common_vendor.index.showToast({
              title: result.data.msg || "删除失败，请重试",
              icon: "none"
            });
          }
        }
      });
    };
    const addproduct = async () => {
      var _a, _b, _c;
      if (submitting.value)
        return;
      if (!((_a = userInfo.value) == null ? void 0 : _a.id)) {
        common_vendor.index.showToast({ title: "未获取到商家信息，请重新登录后再试", icon: "none" });
        return;
      }
      if (hasUploadingImages()) {
        common_vendor.index.showToast({ title: "图片正在上传，请稍候", icon: "none" });
        return;
      }
      if (hasFailedImages()) {
        common_vendor.index.showToast({ title: "存在上传失败的图片，请删除后重试", icon: "none" });
        return;
      }
      const newItems = sku.value.map((item) => ({
        sku_name: String(item.name || "").trim(),
        small_img: item.img,
        price: item.price,
        count: item.count,
        type: item.type
      }));
      if (!brandid.value || !name.value.trim() || !des.value.trim() || !faceImgs.value.length || !newItems.length || newItems.some((item) => !Object.values(item).every((value) => value !== "" && value !== null && value !== void 0))) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      submitting.value = true;
      let created = false;
      try {
        const res = await service_sys_product.productCreat({
          shopid: userInfo.value.id,
          brandid: brandid.value,
          name: name.value.trim(),
          des: des.value.trim(),
          face_imgs: faceImgs.value,
          sku: newItems
        });
        if (String((_b = res.data) == null ? void 0 : _b.code) === "200") {
          created = true;
          common_vendor.index.showToast({
            title: "添加成功",
            icon: "success"
          });
          setTimeout(() => {
            common_vendor.index.navigateBack({
              fail: () => {
                common_vendor.index.redirectTo({ url: "/pages/my/myshop/index" });
              }
            });
          }, 800);
        } else {
          common_vendor.index.showToast({
            title: ((_c = res.data) == null ? void 0 : _c.msg) || "添加失败，请重试",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myshop/addproduct.vue:604", "添加商品失败:", error);
        common_vendor.index.showToast({
          title: (error == null ? void 0 : error.msg) || (error == null ? void 0 : error.message) || "网络异常，请重试",
          icon: "none"
        });
      } finally {
        if (!created)
          submitting.value = false;
      }
    };
    common_vendor.onMounted(() => {
      var _a;
      userInfo.value = parseUserInfo();
      if ((_a = userInfo.value) == null ? void 0 : _a.id) {
        getbrands();
      } else {
        common_vendor.index.showToast({ title: "未获取到商家信息，请重新登录后再试", icon: "none" });
      }
    });
    common_vendor.onLoad((options) => {
      edit.value = options.edit === "true";
      productid.value = parseInt(options.productid);
      common_vendor.index.__f__("log", "at pages/my/myshop/addproduct.vue:624", productid.value);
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
        e: common_vendor.t(choosePinpaiText.value),
        f: choosePinpaiText.value === "请选择品牌" ? "#999" : "#333",
        g: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        h: brandType.value,
        i: brands.value,
        j: common_vendor.o(handleBrandsChange),
        k: name.value,
        l: common_vendor.o(($event) => name.value = $event.detail.value),
        m: des.value,
        n: common_vendor.o(($event) => des.value = $event.detail.value),
        o: common_vendor.o(afterRead1),
        p: common_vendor.o(deletePic1),
        q: common_vendor.p({
          width: "85",
          height: "85",
          fileList: fileList1.value,
          name: "faceImg",
          multiple: true,
          maxCount: 8,
          uploadIcon: "plus",
          imageMode: "aspectFill",
          previewImage: true
        }),
        r: common_vendor.o(addGuige),
        s: common_vendor.f(sku.value, (spec, index, i0) => {
          return common_vendor.e({
            a: common_vendor.t(index + 1),
            b: index
          }, index ? {
            c: common_vendor.o(($event) => delGuige(index), index)
          } : {}, {
            d: spec.name,
            e: common_vendor.o(($event) => spec.name = $event.detail.value, index),
            f: spec.price,
            g: common_vendor.o(common_vendor.m(($event) => spec.price = $event.detail.value, {
              trim: true
            }), index),
            h: spec.count,
            i: common_vendor.o(common_vendor.m(($event) => spec.count = $event.detail.value, {
              trim: true
            }), index),
            j: common_vendor.f(skuTypes.value, (item, index2, i1) => {
              return {
                a: index2,
                b: common_vendor.o(radioChange, index2),
                c: "fd90bc6d-3-" + i0 + "-" + i1 + "," + ("fd90bc6d-2-" + i0),
                d: common_vendor.p({
                  customStyle: {
                    marginBottom: "8px",
                    marginRight: "8px"
                  },
                  label: item.name,
                  name: item.type,
                  labelSize: "12px",
                  labelColor: "#333",
                  activeColor: "#F3AC40"
                })
              };
            }),
            k: common_vendor.o(groupChange, index),
            l: "fd90bc6d-2-" + i0,
            m: common_vendor.o(($event) => spec.type = $event, index),
            n: common_vendor.p({
              size: "12",
              placement: "row",
              modelValue: spec.type
            }),
            o: common_vendor.o((event) => afterRead2(event, index), index),
            p: common_vendor.o((event) => deletePic2(event, index), index),
            q: "fd90bc6d-4-" + i0,
            r: common_vendor.p({
              width: "50",
              height: "50",
              fileList: spec.fileList,
              name: "skuImg",
              multiple: true,
              maxCount: 1,
              previewFullImage: true,
              uploadIcon: "plus",
              imageMode: "aspectFill",
              previewImage: true
            }),
            s: index
          });
        }),
        t: !edit.value
      }, !edit.value ? {
        v: common_vendor.t(submitting.value ? "提交中..." : "确认添加"),
        w: submitting.value ? 1 : "",
        x: common_vendor.o(addproduct)
      } : {}, {
        y: edit.value
      }, edit.value ? {
        z: common_vendor.o(editproduct)
      } : {}, {
        A: edit.value
      }, edit.value ? {
        B: common_vendor.o(delproduct)
      } : {}, {
        C: edit.value
      }, edit.value ? {
        D: common_vendor.o(deleteProduct)
      } : {}, {
        E: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-fd90bc6d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/myshop/addproduct.js.map
