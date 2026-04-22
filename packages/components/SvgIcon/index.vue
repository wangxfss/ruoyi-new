<template>
  <svg
    :class="svgClass"
    aria-hidden="true"
    :width="size"
    :height="size"
    :style="iconStyle"
  >
    <use :xlink:href="iconName" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  /** SVG图标名称 */
  iconClass: string
  /** 自定义类名 */
  className?: string
  /** 图标大小 */
  size?: string | number
  /** 图标颜色 */
  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 16,
  className: ''
})

const iconName = computed(() => {
  return `#icon-${props.iconClass}`
})

const svgClass = computed(() => {
  if (props.className) {
    return 'svg-icon ' + props.className
  }
  return 'svg-icon'
})

const iconStyle = computed(() => {
  const style: Record<string, string> = {}
  if (props.color) {
    style.color = props.color
    style.fill = props.color
  }
  return style
})
</script>

<style scoped>
.svg-icon {
  fill: currentColor;
  vertical-align: middle;
  overflow: hidden;
}
</style>
