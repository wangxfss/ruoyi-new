<template>
  <div>
    <template v-for="(item, index) in options">
      <template v-if="values.includes(item.value)">
        <el-tag
          :key="item.value"
          :index="index"
          :type="item.elTagType === 'primary' ? '' : item.elTagType"
          :class="item.elTagClass"
          :size="props.size"
          :round="props.round"
          :closable="props.closable"
          :disable-transitions="props.disableTransitions ?? true"
          @close="props.onClose"
        >
          {{ item.label + ' ' }}
        </el-tag>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  /** 数据 */
  options: any[]
  /** 当前的值 */
  value: string | number | string[]
  /** 分隔符 */
  separator?: string
  /** 标签类型 */
  type?: '' | 'success' | 'info' | 'warning' | 'danger'
  /** 标签大小 */
  size?: 'large' | 'default' | 'small'
  /** 是否为圆形 */
  round?: boolean
  /** 是否可关闭 */
  closable?: boolean
  /** 是否禁用渐变动画 */
  disableTransitions?: boolean
  /** 触发关闭时的事件 */
  onClose?: (e: MouseEvent) => void
}

const props = defineProps<Props>()

const values = computed(() => {
  if (props.value !== null && typeof props.value !== 'undefined') {
    return Array.isArray(props.value) ? props.value : [String(props.value)]
  }
  return []
})
</script>
