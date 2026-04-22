<template>
  <div class="top-nav-container">
    <el-menu
      :default-active="activeMenu"
      mode="horizontal"
      class="top-menu"
      background-color="transparent"
      text-color="#bfcbd9"
      active-text-color="#409eff"
      @select="handleSelect"
    >
      <template v-for="route in topMenus" :key="route.path">
        <el-menu-item :index="route.path" v-if="!route.hidden">
          <svg-icon v-if="route.meta?.icon" :icon-class="route.meta.icon" />
          <span>{{ route.meta?.title }}</span>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SvgIcon from '../SvgIcon/index.vue'

interface MenuRoute {
  path: string
  hidden?: boolean
  meta?: {
    title?: string
    icon?: string
  }
  children?: MenuRoute[]
}

interface Props {
  menus: MenuRoute[]
}

const props = defineProps<Props>()
const route = useRoute()
const router = useRouter()

// 顶部菜单
const topMenus = computed(() => {
  return props.menus.filter((item) => !item.hidden)
})

// 当前激活菜单
const activeMenu = computed(() => {
  const path = route.path
  let activePath = path
  // 如果当前路径有父级，找到顶级路径
  for (const menu of props.menus) {
    if (menu.children && menu.children.length > 0) {
      const childPaths = menu.children.map((child) => child.path)
      if (childPaths.some((childPath) => path.startsWith(childPath))) {
        activePath = menu.path
        break
      }
    }
  }
  return activePath
})

// 选择菜单
const handleSelect = (index: string) => {
  router.push(index)
}
</script>