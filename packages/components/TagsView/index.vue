<template>
  <div class="tags-view-container">
    <scroll-pane ref="scrollPaneRef" class="tags-view-wrapper" @scroll="handleScroll">
      <router-link
        v-for="tag in visitedViews"
        ref="tagRef"
        :key="tag.path"
        :class="'tags-view-item ' + (isActive(tag) ? 'active' : '')"
        :to="{ path: tag.path, query: tag.query }"
        @click.middle="!isAffix(tag) ? closeSelectedTag(tag) : ''"
        @contextmenu.prevent="openMenu(tag, $event)"
      >
        {{ tag.title }}
        <el-icon v-if="!isAffix(tag)" class="icon-close" @click.prevent.stop="closeSelectedTag(tag)">
          <Close />
        </el-icon>
      </router-link>
    </scroll-pane>
    <ul v-show="visible" :style="{ left: left + 'px', top: top + 'px' }" class="contextmenu">
      <li @click="refreshSelectedTag(selectedTag)">刷新页面</li>
      <li v-if="!isAffix(selectedTag)" @click="closeSelectedTag(selectedTag)">关闭当前</li>
      <li @click="closeOthersTags">关闭其他</li>
      <li @click="closeAllTags(selectedTag)">关闭全部</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Close } from '@element-plus/icons-vue'
import ScrollPane from './ScrollPane.vue'

interface TagView {
  name: string
  path: string
  fullPath: string
  title: string
  query?: Record<string, any>
  affix?: boolean
}

const route = useRoute()
const router = useRouter()

const visible = ref(false)
const top = ref(0)
const left = ref(0)
const selectedTag = ref<TagView>({} as TagView)
const affixTags = ref<TagView[]>([])
const scrollPaneRef = ref()
const tagRef = ref<HTMLElement[]>([])

// 访问过的视图
const visitedViews = ref<TagView[]>([
  { name: 'Index', path: '/index', fullPath: '/index', title: '首页', affix: true },
  { name: 'System', path: '/system/user', fullPath: '/system/user', title: '用户管理' },
  { name: 'SystemRole', path: '/system/role', fullPath: '/system/role', title: '角色管理' },
])

// 当前激活
const isActive = (tag: TagView) => {
  return tag.path === route.path
}

// 是否固定
const isAffix = (tag: TagView) => {
  return tag.affix
}

// 关闭标签
const closeSelectedTag = (view: TagView) => {
  const index = visitedViews.value.findIndex((v) => v.path === view.path)
  visitedViews.value.splice(index, 1)
  if (isActive(view)) {
    toLastView(visitedViews.value, view)
  }
}

// 跳转到最后一个视图
const toLastView = (visitedViews: TagView[], view: TagView) => {
  const latestView = visitedViews.slice(-1)[0]
  if (latestView) {
    router.push(latestView.fullPath)
  } else {
    if (view.name === 'Dashboard') {
      router.replace({ path: '/redirect' + view.fullPath })
    } else {
      router.push('/')
    }
  }
}

// 刷新标签
const refreshSelectedTag = (view: TagView) => {
  router.replace({ path: '/redirect' + view.fullPath })
}

// 关闭其他
const closeOthersTags = () => {
  router.push(selectedTag.value)
  visitedViews.value = visitedViews.value.filter((tag) => {
    return tag.affix || tag.path === selectedTag.value.path
  })
}

// 关闭全部
const closeAllTags = (view: TagView) => {
  visitedViews.value = visitedViews.value.filter((tag) => tag.affix)
  if (affixTags.value.some((tag) => tag.path === view.path)) {
    return
  }
  toLastView(visitedViews.value, view)
}

// 右键菜单
const openMenu = (tag: TagView, e: MouseEvent) => {
  const menuMinWidth = 105
  const offsetLeft = (scrollPaneRef.value?.$el as HTMLElement)?.getBoundingClientRect().left
  const offsetWidth = (scrollPaneRef.value?.$el as HTMLElement)?.offsetWidth
  const maxLeft = offsetWidth - menuMinWidth
  const l = e.clientX - offsetLeft + 15

  if (l > maxLeft) {
    left.value = maxLeft
  } else {
    left.value = l
  }

  top.value = e.clientY
  visible.value = true
  selectedTag.value = tag
}

// 关闭菜单
const closeMenu = () => {
  visible.value = false
}

// 滚动处理
const handleScroll = () => {
  closeMenu()
}

// 点击外部关闭菜单
onMounted(() => {
  document.addEventListener('click', closeMenu)
})
</script>