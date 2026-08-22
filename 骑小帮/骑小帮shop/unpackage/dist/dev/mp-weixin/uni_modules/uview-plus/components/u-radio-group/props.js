"use strict";
const uni_modules_uviewPlus_libs_vue = require("../../libs/vue.js");
const uni_modules_uviewPlus_libs_config_props = require("../../libs/config/props.js");
const props = uni_modules_uviewPlus_libs_vue.defineMixin({
  props: {
    // 绑定的值
    modelValue: {
      type: [String, Number, Boolean],
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.value
    },
    // 是否禁用全部radio
    disabled: {
      type: Boolean,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.disabled
    },
    // 形状，circle-圆形，square-方形
    shape: {
      type: String,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.shape
    },
    // 选中状态下的颜色，如设置此值，将会覆盖parent的activeColor值
    activeColor: {
      type: String,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.activeColor
    },
    // 未选中的颜色
    inactiveColor: {
      type: String,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.inactiveColor
    },
    // 标识符
    name: {
      type: String,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.name
    },
    // 整个组件的尺寸，默认px
    size: {
      type: [String, Number],
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.size
    },
    // 布局方式，row-横向，column-纵向
    placement: {
      type: String,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.placement
    },
    // label的文本
    label: {
      type: [String],
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.label
    },
    // label的颜色 （默认 '#303133' ）
    labelColor: {
      type: [String],
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.labelColor
    },
    // label的字体大小，px单位
    labelSize: {
      type: [String, Number],
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.labelSize
    },
    // 是否禁止点击文本操作checkbox(默认 false )
    labelDisabled: {
      type: Boolean,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.labelDisabled
    },
    // 图标颜色
    iconColor: {
      type: String,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.iconColor
    },
    // 图标的大小，单位px
    iconSize: {
      type: [String, Number],
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.iconSize
    },
    // 竖向配列时，是否显示下划线
    borderBottom: {
      type: Boolean,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.borderBottom
    },
    // 图标与文字的对齐方式
    iconPlacement: {
      type: String,
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radio.iconPlacement
    },
    // item 之间的间距
    gap: {
      type: [String, Number],
      default: () => uni_modules_uviewPlus_libs_config_props.defProps.radioGroup.gap
    }
  }
});
exports.props = props;
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/uview-plus/components/u-radio-group/props.js.map
