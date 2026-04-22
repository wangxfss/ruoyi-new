<template>
  <div class="app">
    <el-container>
      <!-- 头部 -->
      <el-header class="header">
        <div class="logo">
          <h2>若依Vue3组件库示例</h2>
        </div>
      </el-header>

      <!-- 主体 -->
      <el-container>
        <!-- 侧边栏 -->
        <el-aside width="200px" class="sidebar">
          <el-menu
            :default-active="activeMenu"
            class="el-menu-vertical-demo"
            background-color="#304156"
            text-color="#bfcbd9"
            active-text-color="#409eff"
            @select="handleSelect"
          >
            <el-menu-item index="dict-tag">
              <el-icon><Document /></el-icon>
              <span>DictTag 字典标签</span>
            </el-menu-item>
            <el-menu-item index="pagination">
              <el-icon><Document /></el-icon>
              <span>Pagination 分页</span>
            </el-menu-item>
            <el-menu-item index="toolbar">
              <el-icon><Tools /></el-icon>
              <span>RightToolbar 工具栏</span>
            </el-menu-item>
            <el-menu-item index="upload">
              <el-icon><Upload /></el-icon>
              <span>Upload 上传</span>
            </el-menu-item>
            <el-menu-item index="crontab">
              <el-icon><Clock /></el-icon>
              <span>Crontab 定时任务</span>
            </el-menu-item>
            <el-menu-item index="layout">
              <el-icon><Menu /></el-icon>
              <span>Layout 布局组件</span>
            </el-menu-item>
          </el-menu>
        </el-aside>

        <!-- 内容区 -->
        <el-main class="main">
          <!-- DictTag 示例 -->
          <div v-if="activeMenu === 'dict-tag'" class="demo-section">
            <h3>DictTag 字典标签组件</h3>
            <el-card class="demo-card">
              <div class="demo-item">
                <h4>基本用法</h4>
                <dict-tag :options="dictOptions" :value="'0'" />
              </div>
              <div class="demo-item">
                <h4>多选</h4>
                <dict-tag :options="dictOptions" :value="['0', '1']" />
              </div>
              <div class="demo-item">
                <h4>不同标签类型</h4>
                <dict-tag :options="typeOptions" :value="'success'" />
                <dict-tag :options="typeOptions" :value="'warning'" />
                <dict-tag :options="typeOptions" :value="'danger'" />
              </div>
            </el-card>
          </div>

          <!-- Pagination 示例 -->
          <div v-if="activeMenu === 'pagination'" class="demo-section">
            <h3>Pagination 分页组件</h3>
            <el-card class="demo-card">
              <div class="demo-item">
                <h4>基本用法</h4>
                <pagination
                  v-model:page="queryParams.pageNum"
                  v-model:limit="queryParams.pageSize"
                  :total="total"
                  @pagination="getList"
                />
              </div>
            </el-card>
          </div>

          <!-- RightToolbar 示例 -->
          <div v-if="activeMenu === 'toolbar'" class="demo-section">
            <h3>RightToolbar 右侧工具栏组件</h3>
            <el-card class="demo-card">
              <div class="demo-item">
                <h4>基本用法</h4>
                <div class="toolbar-demo">
                  <right-toolbar
                    v-model:showSearch="showSearch"
                    :columns="columns"
                    @queryTable="getList"
                  />
                </div>
                <el-alert :title="`showSearch: ${showSearch}`" type="info" />
              </div>
            </el-card>
          </div>

          <!-- Upload 示例 -->
          <div v-if="activeMenu === 'upload'" class="demo-section">
            <h3>Upload 上传组件</h3>
            <el-card class="demo-card">
              <div class="demo-item">
                <h4>FileUpload 文件上传</h4>
                <file-upload v-model="fileValue" />
              </div>
              <div class="demo-item">
                <h4>ImageUpload 图片上传</h4>
                <image-upload v-model="imageValue" :limit="3" />
              </div>
              <div class="demo-item">
                <h4>ImagePreview 图片预览</h4>
                <image-preview src="https://picsum.photos/200/200" width="100px" height="100px" />
              </div>
            </el-card>
          </div>

          <!-- Crontab 示例 -->
          <div v-if="activeMenu === 'crontab'" class="demo-section">
            <h3>Crontab 定时任务表达式</h3>
            <el-card class="demo-card">
              <div class="demo-item">
                <h4>Cron表达式</h4>
                <cron v-model="cronValue" />
                <div class="mt-12">
                  <el-tag type="success">当前值: {{ cronValue }}</el-tag>
                </div>
              </div>
            </el-card>
          </div>

          <!-- Layout 示例 -->
          <div v-if="activeMenu === 'layout'" class="demo-section">
            <h3>Layout 布局组件</h3>
            <el-card class="demo-card">
              <div class="demo-item">
                <h4>Hamburger 侧边栏折叠</h4>
                <hamburger :is-active="isCollapse" @toggleClick="toggleSideBar" />
                <el-alert :title="`isCollapse: ${isCollapse}`" type="info" class="mt-12" />
              </div>
              <div class="demo-item">
                <h4>Breadcrumb 面包屑</h4>
                <breadcrumb />
              </div>
              <div class="demo-item">
                <h4>Screenfull 全屏</h4>
                <screenfull />
              </div>
            </el-card>
          </div>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Document, Tools, Upload, Clock, Menu } from '@element-plus/icons-vue'
import {
  DictTag,
  Pagination,
  RightToolbar,
  FileUpload,
  ImageUpload,
  ImagePreview,
  Crontab as Cron,
  Hamburger,
  Breadcrumb,
  Screenfull,
  SvgIcon
} from '../packages'

// 菜单选中
const activeMenu = ref('dict-tag')
const handleSelect = (index: string) => {
  activeMenu.value = index
}

// DictTag 数据
const dictOptions = [
  { label: '正常', value: '0', elTagType: 'success' },
  { label: '停用', value: '1', elTagType: 'danger' }
]

const typeOptions = [
  { label: '成功', value: 'success', elTagType: 'success' },
  { label: '警告', value: 'warning', elTagType: 'warning' },
  { label: '危险', value: 'danger', elTagType: 'danger' },
  { label: '信息', value: 'info', elTagType: 'info' }
]

// Pagination 数据
const queryParams = ref({
  pageNum: 1,
  pageSize: 10
})
const total = ref(100)
const getList = () => {
  console.log('分页参数:', queryParams.value)
}

// RightToolbar 数据
const showSearch = ref(true)
const columns = ref([
  { key: 0, label: '用户编号', visible: true },
  { key: 1, label: '用户名称', visible: true },
  { key: 2, label: '用户昵称', visible: true },
  { key: 3, label: '部门', visible: true },
  { key: 4, label: '手机号码', visible: false },
  { key: 5, label: '状态', visible: false },
  { key: 6, label: '创建时间', visible: false }
])

// Upload 数据
const fileValue = ref('')
const imageValue = ref('')

// Crontab 数据
const cronValue = ref('0 0 * * * ?')

// Layout 数据
const isCollapse = ref(false)
const toggleSideBar = () => {
  isCollapse.value = !isCollapse.value
}
</script>

<style lang="scss">
.app {
  height: 100vh;

  .header {
    background-color: #1890ff;
    color: #fff;
    display: flex;
    align-items: center;

    .logo {
      h2 {
        margin: 0;
        font-size: 20px;
      }
    }
  }

  .sidebar {
    background-color: #304156;

    .el-menu {
      border-right: none;
    }
  }

  .main {
    background-color: #f0f2f5;
    padding: 20px;
    overflow-y: auto;

    .demo-section {
      h3 {
        margin: 0 0 20px 0;
        font-size: 18px;
        color: #303133;
      }
    }

    .demo-card {
      margin-bottom: 20px;

      .demo-item {
        margin-bottom: 20px;

        &:last-child {
          margin-bottom: 0;
        }

        h4 {
          margin: 0 0 15px 0;
          font-size: 14px;
          color: #606266;
        }
      }
    }

    .toolbar-demo {
      display: flex;
      justify-content: flex-end;
      padding: 10px;
      background: #f5f7fa;
      border-radius: 4px;
    }
  }
}
</style>
