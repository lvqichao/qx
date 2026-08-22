"use strict";
const common_vendor = require("../../../common/vendor.js");
const service_sys_review = require("../../../service/sys/review.js");
if (!Array) {
  const _easycom_up_rate2 = common_vendor.resolveComponent("up-rate");
  const _easycom_up_checkbox2 = common_vendor.resolveComponent("up-checkbox");
  (_easycom_up_rate2 + _easycom_up_checkbox2)();
}
const _easycom_up_rate = () => "../../../uni_modules/uview-plus/components/u-rate/u-rate.js";
const _easycom_up_checkbox = () => "../../../uni_modules/uview-plus/components/u-checkbox/u-checkbox.js";
if (!Math) {
  (_easycom_up_rate + _easycom_up_checkbox)();
}
const _sfc_main = {
  __name: "review",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const content = common_vendor.ref("");
    common_vendor.ref([]);
    common_vendor.ref("添加图片");
    const orderid = common_vendor.ref(null);
    const rateValue = common_vendor.ref(0);
    const aloneChecked = common_vendor.ref(false);
    const shopid = common_vendor.ref(null);
    const type = common_vendor.ref();
    const showEmojiPanel = common_vendor.ref(false);
    const emojiList = ["😀", "😃", "😄", "😁", "😊", "😍", "😘", "😋", "😎", "😢", "😭", "😡", "👍", "👎", "👏", "🙏", "❤️", "🌹", "🎉", "⭐"];
    const checkboxChange = (n) => {
      aloneChecked.value = n;
      common_vendor.index.__f__("log", "at pages/my/productOrder/review.vue:77", "用户是否匿名:", aloneChecked.value);
    };
    const appendText = (text) => {
      content.value = `${content.value}${text}`;
    };
    const addSpace = () => {
      appendText(" ");
    };
    const toggleEmojiPanel = () => {
      showEmojiPanel.value = !showEmojiPanel.value;
    };
    const appendEmoji = (emoji) => {
      appendText(emoji);
    };
    const addReview = async () => {
      if (!content.value.trim() || !rateValue.value) {
        common_vendor.index.showToast({
          title: "请填写评价内容并选择评分",
          icon: "none"
        });
        return;
      }
      const res = await service_sys_review.reviewAdd({
        uid: userInfo.value.id,
        oid: orderid.value,
        type: type.value,
        content: content.value,
        rate: rateValue.value,
        is_anonymous: aloneChecked.value ? 1 : 0,
        masterid: shopid.value
      });
      if (res.data.code == "200") {
        common_vendor.index.navigateBack();
      }
    };
    common_vendor.onLoad((options) => {
      common_vendor.index.__f__("log", "at pages/my/productOrder/review.vue:173", options);
      orderid.value = parseInt(options.oid);
      shopid.value = parseInt(options.shopid);
      type.value = parseInt(options.type);
    });
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
        } else {
          common_vendor.index.__f__("warn", "at pages/my/productOrder/review.vue:191", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/productOrder/review.vue:194", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: content.value,
        b: common_vendor.o(($event) => content.value = $event.detail.value),
        c: common_vendor.o(addSpace),
        d: common_vendor.o(toggleEmojiPanel),
        e: common_vendor.t(content.value.length),
        f: showEmojiPanel.value
      }, showEmojiPanel.value ? {
        g: common_vendor.f(emojiList, (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item,
            c: common_vendor.o(($event) => appendEmoji(item), item)
          };
        })
      } : {}, {
        h: common_vendor.o(($event) => rateValue.value = $event),
        i: common_vendor.p({
          count: "5",
          modelValue: rateValue.value
        }),
        j: common_vendor.o(addReview),
        k: common_vendor.o(checkboxChange),
        l: common_vendor.o(($event) => aloneChecked.value = $event),
        m: common_vendor.p({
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
        n: common_vendor.gei(_ctx, "")
      });
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/productOrder/review.js.map
