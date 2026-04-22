<template>
  <el-scrollbar ref="scrollContainer" :vertical="false" class="scroll-container" @wheel.prevent="handleScroll">
    <slot />
  </el-scrollbar>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineEmits<{
  scroll: []
}>()

const scrollContainer = ref()

// 滚轮滚动
const handleScroll = (e: WheelEvent) => {
  const eventDelta = (e as any).wheelDelta || -e.deltaY * 40
  const $scrollWrapper = scrollContainer.value?.wrapRef
  $scrollWrapper.scrollLeft = $scrollWrapper.scrollLeft + eventDelta / 4
}

// 移动到指定视图
const moveToTarget = (currentTag: HTMLElement) => {
  const $container = scrollContainer.value?.$el
  const $containerWidth = $container.offsetWidth
  const $scrollWrapper = scrollContainer.value?.wrapRef
  const tagList = $container.querySelectorAll('.tags-view-item')

  let firstTag = null
  let lastTag = null

  // 找到第一个和最后一个标签
  if (tagList.length > 0) {
    firstTag = tagList[0]
    lastTag = tagList[tagList.length - 1]
  }

  if (firstTag === currentTag) {
    $scrollWrapper.scrollLeft = 0
  } else if (lastTag === currentTag) {
    $scrollWrapper.scrollLeft = $scrollWrapper.scrollWidth - $containerWidth
  } else {
    // 找到当前标签之前的标签
    const currentIndex = Array.from(tagList).indexOf(currentTag)
    const prevTag = tagList[currentIndex - 1]
    const nextTag = tagList[currentIndex + 1]

    const afterNextTagOffsetLeft = (nextTag as HTMLElement).offsetLeft + (nextTag as HTMLElement).offsetWidth
    const beforePrevTagOffsetLeft = (prevTag as HTMLElement).offsetLeft

    if (afterNextTagOffsetLeft > $scrollWrapper.scrollLeft + $containerWidth) {
      $scrollWrapper.scrollLeft = afterNextTagOffsetLeft - $containerWidth
    } else if (beforePrevTagOffsetLeft < $scrollWrapper.scrollLeft) {
      $scrollWrapper.scrollLeft = beforePrevTagOffsetLeft
    }
  }
}

defineExpose({
  moveToTarget
})
</script>