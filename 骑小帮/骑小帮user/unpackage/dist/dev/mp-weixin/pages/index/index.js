"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const config_config = require("../../config/config.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
const service_sys_shop = require("../../service/sys/shop.js");
const utils_authGuard = require("../../utils/authGuard.js");
const static_libs_amapWx_130 = require("../../static/libs/amap-wx.130.js");
if (!Array) {
  const _easycom_cc_myTabbar2 = common_vendor.resolveComponent("cc-myTabbar");
  _easycom_cc_myTabbar2();
}
const _easycom_cc_myTabbar = () => "../../uni_modules/cc-myTabbar/components/cc-myTabbar/cc-myTabbar.js";
if (!Math) {
  _easycom_cc_myTabbar();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const longitude = common_vendor.ref();
    const latitude = common_vendor.ref();
    const shangjialists = common_vendor.ref([]);
    const allShangjialists = common_vendor.ref([]);
    const searchKeyword = common_vendor.ref("");
    const searchCategories = common_vendor.ref(["维修", "换电", "租车", "充电", "保养", "预约上门"]);
    const currentCity = common_vendor.ref();
    common_vendor.ref([]);
    const bannerList = common_vendor.ref([{ img: `${config_config.baseimg}/wash.png` }]);
    const amap = new static_libs_amapWx_130.AMapWX({
      key: config_config.apiKey
      // 👈 这里填高德小程序Key
    });
    const positionX = common_vendor.ref(common_vendor.index.getSystemInfoSync().windowWidth - 60);
    const positionY = common_vendor.ref(300);
    const startX = common_vendor.ref(0);
    const startY = common_vendor.ref(0);
    const isMoving = common_vendor.ref(false);
    const ordercount = common_vendor.ref(0);
    common_vendor.onShow(() => {
      ordercount.value = parseInt(common_vendor.index.getStorageSync("ordercount"));
      common_vendor.index.__f__("log", "at pages/index/index.vue:192", common_vendor.index.getStorageSync("ordercount"), ordercount.value);
      if (currentCity.value) {
        getHomeBannerList(currentCity.value);
      }
    });
    common_vendor.onShareAppMessage(() => {
      return {
        title: "骑小帮出行",
        path: "/pages/index/index"
      };
    });
    common_vendor.onShareTimeline(() => {
      return {
        title: "骑小帮出行"
      };
    });
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        userInfo.value = userInfoStr ? JSON.parse(userInfoStr) : null;
      } catch (error) {
        userInfo.value = null;
        common_vendor.index.__f__("error", "at pages/index/index.vue:216", "用户信息解析失败:", error);
      }
      getCurrentLocation();
    });
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    let tools = common_vendor.ref([
      {
        icon: `${config_config.baseimg}/yuyue.png`,
        text: "预约上门",
        url: "/pages/index/yuyueshangmen"
      },
      {
        icon: `${config_config.baseimg}/jingxuan.png`,
        text: "精选商城",
        url: "/pages/index/jingshop"
      },
      {
        icon: `${config_config.baseimg}/zuche.png`,
        text: "租车服务",
        url: "/pages/index/zucheservice"
      },
      {
        icon: `${config_config.baseimg}/linggong.png`,
        text: "零工之家",
        url: "/pages/index/linggonghome"
      },
      {
        icon: `${config_config.baseimg}/jingxuan.png`,
        text: "红包中心",
        url: "/pages/index/redpacket"
      }
    ]);
    let manners = common_vendor.ref([
      {
        text: "充电",
        img: `${config_config.baseimg}/chongdian.png`,
        url: ""
      },
      {
        text: "换电",
        img: `${config_config.baseimg}/huandian.png`,
        url: ""
      },
      {
        text: "商家入驻",
        img: `${config_config.baseimg}/shangru.png`,
        url: ""
        // url:"/pages/my/shangjiaruzhu"
      }
    ]);
    const getCurrentLocation = () => {
      common_vendor.index.getLocation({
        type: "gcj02",
        // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
        success: (res) => {
          latitude.value = res.latitude;
          longitude.value = res.longitude;
          getshoplist();
          amap.getRegeo({
            location: `${longitude.value},${latitude.value}`,
            success: (res2) => {
              if (res2[0] && res2[0].regeocodeData) {
                common_vendor.index.__f__("log", "at pages/index/index.vue:282", "ress", res2);
                const addressComponent = res2[0].regeocodeData.addressComponent;
                currentCity.value = addressComponent.city.replace(/市$/, "");
                getHomeBannerList(currentCity.value);
              } else {
                common_vendor.index.showToast({
                  title: "获取地址失败",
                  icon: "none"
                });
              }
            },
            fail: (err) => {
              common_vendor.index.__f__("error", "at pages/index/index.vue:294", "逆地理编码失败：", err);
              common_vendor.index.showToast({
                title: "获取地址失败，请稍后重试",
                icon: "none"
              });
            }
          });
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/index/index.vue:303", "获取位置失败：", err);
          getshoplist();
          getHomeBannerList(currentCity.value);
        }
      });
    };
    const getShopSearchText = (item = {}) => {
      const tagText = Array.isArray(item.tag) ? item.tag.join(" ") : item.tag;
      return [
        item.shop_name,
        item.name,
        item.city,
        item.place,
        item.address,
        item.type_name,
        item.category,
        item.cate_name,
        item.service_name,
        item.service,
        tagText
      ].filter((value) => value !== void 0 && value !== null).join(" ").toLowerCase();
    };
    const applyShopSearch = () => {
      const keywords = searchKeyword.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      if (!keywords.length) {
        shangjialists.value = [...allShangjialists.value];
        return;
      }
      shangjialists.value = allShangjialists.value.filter((item) => {
        const searchText = getShopSearchText(item);
        return keywords.every((keyword) => searchText.includes(keyword));
      });
    };
    const onSearchInput = (event) => {
      var _a;
      searchKeyword.value = ((_a = event == null ? void 0 : event.detail) == null ? void 0 : _a.value) || "";
      applyShopSearch();
    };
    const handleSearch = () => {
      applyShopSearch();
      if (searchKeyword.value.trim() && shangjialists.value.length === 0) {
        common_vendor.index.showToast({
          title: "暂无相关商家/服务",
          icon: "none"
        });
      }
    };
    const chooseSearchCategory = (keyword) => {
      searchKeyword.value = keyword;
      applyShopSearch();
    };
    const clearSearch = () => {
      searchKeyword.value = "";
      applyShopSearch();
    };
    const getShopLogoUrl = (item = {}) => {
      return config_config.normalizeImageUrl(
        item.logo_img || item.logo || item.shop_img || item.store_img || item.image || item.img || item.pic || item.avatar || item.head_img || ""
      );
    };
    const getBannerImageUrl = (item = {}) => {
      return config_config.normalizeImageUrl(
        item.img || item.image || item.image_url || item.pic || item.url || item.banner_img || item.cover || ""
      );
    };
    const getBannerProductId = (item = {}) => {
      return item.productid || item.product_id || item.goodsid || item.goods_id || item.productId || item.goodsId || item.pid || item.target_id || "";
    };
    const getHomeBannerList = async (city = currentCity.value) => {
      try {
        const requestCity = String(city || "").replace(/市$/, "");
        const res = await service_sys_shop.bannerList({ city: requestCity }, { hideLoad: true, hideErrorToast: true });
        const list = Array.isArray(res.data.data) ? res.data.data : [];
        const normalizedList = list.map((item) => ({
          ...item,
          img: getBannerImageUrl(item),
          productid: getBannerProductId(item)
        })).filter((item) => item.img);
        if (normalizedList.length) {
          bannerList.value = normalizedList;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:417", "首页轮播图获取失败", error);
      }
    };
    const getshoplist = async () => {
      try {
        const res = await service_sys_shop.shoplist({
          longitude: longitude.value || "",
          latitude: latitude.value || ""
        });
        common_vendor.index.__f__("log", "at pages/index/index.vue:428", "首页商户列表", res);
        if (res.data.code == "200") {
          const list = Array.isArray(res.data.data) ? res.data.data : [];
          allShangjialists.value = list.map((item) => ({
            ...item,
            distance: Number(item.distance || 0),
            logo_img: getShopLogoUrl(item)
          })).sort((a, b) => {
            return Number(a.distance || 0) - Number(b.distance || 0);
          });
          applyShopSearch();
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:441", "首页商户列表获取失败", error);
        allShangjialists.value = [];
        shangjialists.value = [];
      }
    };
    const onShopLogoError = (index, url, event) => {
      var _a;
      common_vendor.index.__f__("error", "at pages/index/index.vue:447", "商家图片加载失败", {
        shop: (_a = shangjialists.value[index]) == null ? void 0 : _a.shop_name,
        url,
        event
      });
      if (shangjialists.value[index]) {
        const id = shangjialists.value[index].id;
        shangjialists.value[index].logo_img = `${config_config.baseimg}/logo.png`;
        const sourceIndex = allShangjialists.value.findIndex((item) => item.id === id);
        if (sourceIndex !== -1) {
          allShangjialists.value[sourceIndex].logo_img = `${config_config.baseimg}/logo.png`;
        }
      }
    };
    common_vendor.onReady(() => {
      common_vendor.index.hideTabBar();
    });
    const toNewPage = (url) => {
      common_vendor.index.navigateTo({
        url
      });
    };
    const toUrl = (item) => {
      common_vendor.index.navigateTo({
        url: item.url
      });
    };
    const toBanner = (item = {}) => {
      const productid = getBannerProductId(item);
      if (productid) {
        common_vendor.index.navigateTo({
          url: `/pages/index/productdetails?productid=${productid}`
        });
        return;
      }
      const url = item.link || item.link_url || item.path || item.href || item.jump_url || item.url;
      if (!url)
        return;
      if (/^https?:\/\//.test(url))
        return;
      common_vendor.index.navigateTo({
        url
      });
    };
    common_vendor.onPullDownRefresh(async () => {
      common_vendor.index.__f__("log", "at pages/index/index.vue:492", "下拉刷新触发");
      try {
        await getCurrentLocation();
        common_vendor.index.showToast({ title: "刷新成功", icon: "none" });
      } catch (err) {
        common_vendor.index.showToast({ title: "刷新失败: " + err.message, icon: "none" });
      } finally {
        common_vendor.index.stopPullDownRefresh();
      }
    });
    const toDetail = (id) => {
      common_vendor.index.navigateTo({
        url: `/pages/index/shangjiaDetail?shopid=${id}`
      });
    };
    const onTouchStart = (e) => {
      e.preventDefault();
      e.stopPropagation();
      startX.value = e.touches[0].clientX;
      startY.value = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      isMoving.value = true;
      const moveX = e.touches[0].clientX - startX.value;
      const moveY = e.touches[0].clientY - startY.value;
      positionX.value += moveX;
      positionY.value += moveY;
      const windowWidth = common_vendor.index.getSystemInfoSync().windowWidth;
      const windowHeight = common_vendor.index.getSystemInfoSync().windowHeight;
      positionX.value = Math.max(0, Math.min(positionX.value, windowWidth - 60));
      positionY.value = Math.max(0, Math.min(positionY.value, windowHeight - 60));
      startX.value = e.touches[0].clientX;
      startY.value = e.touches[0].clientY;
    };
    const onTouchEnd = () => {
      setTimeout(() => {
        isMoving.value = false;
        handleClick();
      }, 200);
    };
    const handleClick = async () => {
      common_vendor.index.__f__("log", "at pages/index/index.vue:541", isMoving.value);
      if (!isMoving.value && await utils_authGuard.ensureLogin()) {
        common_vendor.index.navigateTo({
          url: "/pages/my/order/order"
        });
      }
    };
    const lookall = () => {
      common_vendor.index.navigateTo({
        url: "/pages/index/yuyueshangmen"
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.p({
          tabBarShow: 0
        }),
        b: `${common_vendor.unref(config_config.baseimg)}/bg-1.png`,
        c: `${common_vendor.unref(config_config.baseimg)}/map.png`,
        d: common_vendor.t(currentCity.value),
        e: `${common_vendor.unref(config_config.baseimg)}/shen.png`,
        f: `${common_vendor.unref(config_config.baseimg)}/search.png`,
        g: searchKeyword.value,
        h: common_vendor.o(onSearchInput),
        i: common_vendor.o(handleSearch),
        j: common_vendor.o(handleSearch),
        k: common_vendor.f(searchCategories.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item),
            b: index,
            c: common_vendor.o(($event) => chooseSearchCategory(item), index)
          };
        }),
        l: searchKeyword.value
      }, searchKeyword.value ? {
        m: common_vendor.o(clearSearch)
      } : {}, {
        n: common_vendor.f(bannerList.value, (item, index, i0) => {
          return {
            a: item.img,
            b: common_vendor.o(($event) => toBanner(item), index),
            c: index
          };
        }),
        o: bannerList.value.length > 1,
        p: bannerList.value.length > 1,
        q: common_vendor.unref(whiteHeight) + common_vendor.unref(titleHeight) + "px",
        r: common_vendor.f(common_vendor.unref(tools), (item, index, i0) => {
          return {
            a: item.icon,
            b: common_vendor.t(item.text),
            c: index,
            d: common_vendor.o(($event) => toNewPage(item.url), index)
          };
        }),
        s: common_vendor.f(common_vendor.unref(manners), (item, index, i0) => {
          return {
            a: index,
            b: item.img,
            c: common_vendor.o(($event) => toUrl(item), index)
          };
        }),
        t: common_vendor.t(searchKeyword.value.trim() ? "搜索结果" : "附近商家"),
        v: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        w: common_vendor.o(lookall),
        x: common_vendor.f(shangjialists.value.slice(0, searchKeyword.value.trim() ? shangjialists.value.length : 15), (item, index, i0) => {
          return {
            a: item.logo_img,
            b: common_vendor.o(($event) => onShopLogoError(index, item.logo_img, $event), index),
            c: common_vendor.t(item.shop_name),
            d: common_vendor.f(item.tag, (serviceItem, sIndex, i1) => {
              return {
                a: common_vendor.t(serviceItem),
                b: sIndex
              };
            }),
            e: common_vendor.t(item.distance < 1 ? (item.distance * 1e3).toFixed(0) + "m" : item.distance.toFixed(1) + "km"),
            f: common_vendor.t(item.city),
            g: common_vendor.t(item.place),
            h: index,
            i: common_vendor.o(($event) => toDetail(item.id), index)
          };
        }),
        y: `${common_vendor.unref(config_config.baseimg)}/xing.png`,
        z: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        A: shangjialists.value.length === 0
      }, shangjialists.value.length === 0 ? {
        B: common_vendor.t(searchKeyword.value.trim() ? "暂无相关商家/服务" : "暂无附近商家")
      } : searchKeyword.value.trim() || shangjialists.value.length <= 15 ? {} : {
        D: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        E: common_vendor.o(lookall)
      }, {
        C: searchKeyword.value.trim() || shangjialists.value.length <= 15,
        F: common_assets._imports_0,
        G: ordercount.value > 0
      }, ordercount.value > 0 ? {
        H: common_vendor.t(ordercount.value)
      } : {}, {
        I: positionY.value + "px",
        J: common_vendor.o(onTouchStart),
        K: common_vendor.o(onTouchMove),
        L: common_vendor.o(onTouchEnd),
        M: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-1cf27b2a"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
