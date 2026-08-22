"use strict";
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = {
  name: "up-select",
  emits: ["update:current", "select"],
  props: {
    label: {
      type: String,
      default: "选项"
    },
    options: {
      type: Array,
      default: () => {
        return [];
      }
    },
    keyName: {
      type: String,
      default: "id"
    },
    current: {
      type: [String, Number],
      default: ""
    },
    zIndex: {
      type: Number,
      default: 10
    },
    itemColor: {
      type: String,
      default: "#333333"
    },
    iconColor: {
      type: String,
      default: ""
    },
    iconSize: {
      type: [String],
      default: "13px"
    }
  },
  data() {
    return {
      isOpen: false
    };
  },
  mounted() {
  },
  methods: {
    openSelect() {
      this.isOpen = !this.isOpen;
    },
    selectItem(item) {
      this.isOpen = false;
      this.$emit("update:current", item[this.keyName]);
      this.$emit("select", item);
    }
  }
};
if (!Array) {
  const _easycom_u_icon2 = common_vendor.resolveComponent("u-icon");
  _easycom_u_icon2();
}
const _easycom_u_icon = () => "../u-icon/u-icon.js";
if (!Math) {
  _easycom_u_icon();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($props.label),
    b: common_vendor.p({
      name: "arrow-down",
      size: $props.iconSize,
      color: $props.iconColor
    }),
    c: common_vendor.o((...args) => $options.openSelect && $options.openSelect(...args)),
    d: $data.isOpen
  }, $data.isOpen ? {
    e: common_vendor.f($props.options, (item, index, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: "optionItem-" + i0,
        c: common_vendor.r("optionItem", {
          item
        }, i0),
        d: common_vendor.n($props.current == item[$props.keyName] ? "active" : ""),
        e: index,
        f: common_vendor.o(($event) => $options.selectItem(item), index)
      };
    }),
    f: $props.itemColor,
    g: $props.zIndex
  } : {}, {
    h: common_vendor.gei(_ctx, "")
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-791c325c"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/uview-plus/components/u-select/u-select.js.map
