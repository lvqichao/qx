"use strict";
const common_vendor = require("../../../../common/vendor.js");
const uni_modules_rTextEllipsis_components_utils_index = require("../utils/index.js");
const uni_modules_rTextEllipsis_components_themes_index = require("../themes/index.js");
const componentsName = "r-text-ellipsis";
const _sfc_main = {
  __name: "r-text-ellipsis",
  props: {
    // 展示的行数
    rows: {
      type: Number,
      default: 1
    },
    // 需要展示的文本
    content: {
      type: String,
      default: ""
    },
    // 展开操作的文案
    expandText: {
      type: String,
      default: ""
    },
    // 收起操作的文案
    collapseText: {
      type: String,
      default: ""
    },
    // 省略号的文本内容
    dots: {
      type: String,
      default: "..."
    },
    //字号
    fontSize: {
      type: Number,
      default: 16
    },
    // 省略位置，可选值为 start middle
    position: {
      type: String,
      default: "end"
    },
    themeName: {
      type: String,
      default: "default"
    }
  },
  emits: ["clickAction"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const { proxy } = common_vendor.getCurrentInstance();
    const emit = __emit;
    const props = __props;
    const getComponentThemeStyle = common_vendor.computed(() => {
      let themeName = props.themeName;
      if (props.themeName != "default") {
        themeName = props.themeName;
      }
      return {
        ...uni_modules_rTextEllipsis_components_themes_index.getComponentThemeCssVar(themeName, "r-base"),
        ...uni_modules_rTextEllipsis_components_themes_index.getComponentThemeCssVar(themeName, componentsName)
      };
    });
    const text = common_vendor.ref("");
    const expanded = common_vendor.ref(false);
    const hasAction = common_vendor.ref(false);
    const actionText = common_vendor.computed(
      () => expanded.value ? props.collapseText : props.expandText
    );
    const realRect = common_vendor.ref(null);
    const realRectWidth = common_vendor.computed(() => {
      var _a;
      return ((_a = realRect.value) == null ? void 0 : _a.width) || 0;
    });
    const changeContent = common_vendor.ref("");
    const originalShadowContainer = common_vendor.ref(null);
    const calcEllipsised = async () => {
      const { content, position, dots } = props;
      const calcEllipsisText = async (container, maxHeight2) => {
        const { content: content2, position: position2, dots: dots2 } = props;
        const end = content2.length;
        const calcEllipse = async () => {
          const tail = async (left, right) => {
            if (right - left <= 1) {
              if (position2 === "end") {
                return content2.slice(0, left) + dots2;
              }
              return dots2 + content2.slice(right, end);
            }
            const middle2 = uni_modules_rTextEllipsis_components_utils_index.round((left + right) / 2);
            if (position2 === "end") {
              changeContent.value = content2.slice(0, middle2) + dots2 + actionText.value;
            } else {
              changeContent.value = dots2 + content2.slice(middle2, end) + actionText.value;
            }
            container = await uni_modules_rTextEllipsis_components_utils_index.GetRect(".r-text-ellipsis--change-shadow", proxy);
            if (container.height > maxHeight2) {
              if (position2 === "end") {
                return tail(left, middle2);
              }
              return tail(middle2, right);
            }
            if (position2 === "end") {
              return tail(middle2, right);
            }
            return tail(left, middle2);
          };
          changeContent.value = await tail(0, end);
        };
        const middleTail = async (leftPart, rightPart) => {
          if (leftPart[1] - leftPart[0] <= 1 && rightPart[1] - rightPart[0] <= 1) {
            return content2.slice(0, leftPart[0]) + dots2 + content2.slice(rightPart[1], end);
          }
          const leftMiddle = Math.floor((leftPart[0] + leftPart[1]) / 2);
          const rightMiddle = Math.ceil((rightPart[0] + rightPart[1]) / 2);
          changeContent.value = props.content.slice(0, leftMiddle) + props.dots + props.content.slice(rightMiddle, end) + props.expandText;
          container = await uni_modules_rTextEllipsis_components_utils_index.GetRect(".r-text-ellipsis--change-shadow", proxy);
          if (container.height >= maxHeight2) {
            return middleTail(
              [leftPart[0], leftMiddle],
              [rightMiddle, rightPart[1]]
            );
          }
          return middleTail([leftMiddle, leftPart[1]], [rightPart[0], rightMiddle]);
        };
        const middle = 0 + end >> 1;
        if (props.position === "middle") {
          changeContent.value = await middleTail([0, middle], [middle, end]);
        } else {
          await calcEllipse();
        }
        return changeContent.value;
      };
      if (!originalShadowContainer.value) {
        originalShadowContainer.value = await uni_modules_rTextEllipsis_components_utils_index.GetRect(".r-text-ellipsis--shadow", proxy);
      }
      const maxHeight = uni_modules_rTextEllipsis_components_utils_index.ceil(
        Number(props.rows) * getComponentThemeStyle.value["--r-text-ellipsis-line-height"] * Number(props.fontSize)
      );
      if (maxHeight < originalShadowContainer.value.height) {
        hasAction.value = true;
        text.value = await calcEllipsisText(originalShadowContainer.value, maxHeight);
      } else {
        hasAction.value = false;
        text.value = content;
      }
    };
    const toggle = (isExpanded = !expanded.value) => {
      expanded.value = isExpanded;
    };
    const onClickAction = (event) => {
      toggle();
      emit("clickAction", event);
    };
    common_vendor.watch(() => props.content, async (newContent) => {
      if (newContent && newContent.trim() !== "") {
        await common_vendor.nextTick$1();
        await calcEllipsised();
      }
    }, { immediate: true });
    common_vendor.onMounted(async () => {
      realRect.value = await uni_modules_rTextEllipsis_components_utils_index.GetRect(".r-text-ellipsis--real", proxy);
    });
    __expose({
      toggle
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: expanded.value
      }, expanded.value ? {
        b: common_vendor.t(__props.content)
      } : {
        c: common_vendor.t(text.value)
      }, {
        d: hasAction.value && actionText.value
      }, hasAction.value && actionText.value ? {
        e: common_vendor.t(actionText.value),
        f: common_vendor.o(onClickAction)
      } : {}, {
        g: !!_ctx.$slots.action && hasAction.value
      }, !!_ctx.$slots.action && hasAction.value ? {
        h: common_vendor.r("action", {
          expanded: expanded.value
        }),
        i: common_vendor.o(onClickAction)
      } : {}, {
        j: common_vendor.s(getComponentThemeStyle.value),
        k: __props.fontSize + "px",
        l: common_vendor.t(__props.content),
        m: common_vendor.s(getComponentThemeStyle.value),
        n: __props.fontSize + "px",
        o: realRectWidth.value + "px",
        p: common_vendor.t(changeContent.value),
        q: common_vendor.s(getComponentThemeStyle.value),
        r: __props.fontSize + "px",
        s: realRectWidth.value + "px"
      });
    };
  }
};
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-e2ce9e4b"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/r-text-ellipsis/components/r-text-ellipsis/r-text-ellipsis.js.map
