<template>
  <div class="header-search" :class="{ show: show }">
    <el-icon class="search-icon" @click.stop="click">
      <Search />
    </el-icon>
    <el-select
      ref="headerSearchSelectRef"
      v-model="search"
      :remote-method="querySearch"
      filterable
      default-first-option
      remote
      placeholder="Search"
      class="header-search-select"
      @change="change"
    >
      <el-option v-for="item in options" :key="item.path" :value="item" :label="item.title.join(' > ')" />
    </el-select>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
import Fuse from 'fuse.js'
import path from 'path-browserify'

interface RouteItem {
  path: string
  title: string[]
}

const router = useRouter()

const search = ref('')
const options = ref<RouteItem[]>([])
const searchPool = ref<RouteItem[]>([])
const show = ref(false)
const fuse = ref<any>(undefined)
const headerSearchSelectRef = ref()

// 点击搜索
const click = () => {
  show.value = !show.value
  if (show.value) {
    headerSearchSelectRef.value?.focus()
  }
}

// 关闭搜索
const close = () => {
  headerSearchSelectRef.value?.blur()
  options.value = []
  show.value = false
}

// 选择项变化
const change = (val: RouteItem) => {
  router.push(val.path)
  search.value = ''
  options.value = []
  nextTick(() => {
    show.value = false
  })
}

// 搜索
const querySearch = (query: string) => {
  if (query !== '') {
    options.value = fuse.value.search(query).map((item: any) => item.item)
  } else {
    options.value = []
  }
}

// 生成路由池
const generateRoutes = (routes: any[], basePath = '/', prefixTitle: string[] = []): RouteItem[] => {
  let res: RouteItem[] = []

  for (const router of routes) {
    // skip hidden router
    if (router.hidden) { continue }

    const data: RouteItem = {
      path: path.resolve(basePath, router.path),
      title: [...prefixTitle]
    }

    if (router.meta && router.meta.title) {
      data.title = [...data.title, router.meta.title]

      if (router.redirect !== 'noRedirect') {
        // only push the routes with title
        // special case: need to exclude parent router without redirect
        res.push(data)
      }
    }

    // recursive child routes
    if (router.children) {
      const tempRoutes = generateRoutes(router.children, data.path, data.title)
      if (tempRoutes.length >= 1) {
        res = [...res, ...tempRoutes]
      }
    }
  }
  return res
}

// 初始化Fuse
const initFuse = (list: RouteItem[]) => {
  fuse.value = new Fuse(list, {
    shouldSort: true,
    threshold: 0.4,
    location: 0,
    distance: 100,
    minMatchCharLength: 1,
    keys: [{
      name: 'title',
      weight: 0.7
    }, {
      name: 'path',
      weight: 0.3
    }]
  })
}

// 模拟数据
onMounted(() => {
  const mockRoutes = [
    { path: '/index', meta: { title: '首页' } },
    { path: '/system', meta: { title: '系统管理' }, children: [
      { path: 'user', meta: { title: '用户管理' } },
      { path: 'role', meta: { title: '角色管理' } },
      { path: 'menu', meta: { title: '菜单管理' } },
    ]},
    { path: '/monitor', meta: { title: '系统监控' }, children: [
      { path: 'online', meta: { title: '在线用户' } },
      { path: 'job', meta: { title: '定时任务' } },
    ]},
  ]
  searchPool.value = generateRoutes(mockRoutes)
  initFuse(searchPool.value)
})

// 点击外部关闭
watch(show, (value) => {
  if (value) {
    document.body.addEventListener('click', close)
  } else {
    document.body.removeEventListener('click', close)
  }
})
</script>

<style scoped lang="scss">
.header-search {
  font-size: 0 !important;

  .search-icon {
    cursor: pointer;
    font-size: 18px;
    vertical-align: middle;
    color: #5a5e66;
    padding: 0 10px;
    height: 50px;
    line-height: 50px;
  }

  .header-search-select {
    font-size: 18px;
    transition: width 0.2s;
    width: 0;
    overflow: hidden;
    background: transparent;
    border-radius: 0;
    display: inline-block;
    vertical-align: middle;

    :deep(.el-input__inner) {
      border-radius: 0;
      border: 0;
      padding-left: 0;
      padding-right: 0;
      box-shadow: none !important;
      border-bottom: 1px solid #d9d9d9;
      vertical-align: middle;
    }
  }

  &.show {
    .header-search-select {
      width: 210px;
      margin-left: 10px;
    }
  }
}
</style>