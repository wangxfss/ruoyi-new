<template>
  <el-image
    :src="src"
    :fit="fit"
    :lazy="lazy"
    :scroll-container="scrollContainer"
    :preview-src-list="previewList"
    :z-index="zIndex"
    :initial-index="initialIndex"
    :hide-on-click-modal="hideOnClickModal"
    class="image-preview"
    :style="{ width: width, height: height, borderRadius: borderRadius }"
  >
    <template #error>
      <div class="image-slot">
        <el-icon><Picture /></el-icon>
      </div>
    </template>
  </el-image>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Picture } from '@element-plus/icons-vue'

interface Props {
  /** 图片源地址 */
  src: string
  /** 图片宽度 */
  width?: string
  /** 图片高度 */
  height?: string
  /** 图片圆角 */
  borderRadius?: string
  /** 图片适应容器模式 */
  fit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'
  /** 是否懒加载 */
  lazy?: boolean
  /** 开启懒加载后，监听 scroll 事件的容器 */
  scrollContainer?: string | HTMLElement
  /** 预览图片列表 */
  previewSrcList?: string[]
  /** 预览层级 */
  zIndex?: number
  /** 初始预览索引 */
  initialIndex?: number
  /** 是否可以通过点击遮罩层关闭预览 */
  hideOnClickModal?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  width: '100px',
  height: '100px',
  borderRadius: '4px',
  fit: 'cover',
  lazy: false,
  zIndex: 2000,
  initialIndex: 0,
  hideOnClickModal: false
})

// 预览列表
const previewList = computed(() => {
  if (props.previewSrcList && props.previewSrcList.length > 0) {
    return props.previewSrcList
  }
  return [props.src]
})
</script>