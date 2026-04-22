<template>
  <div class="top-right-btn">
    <el-row>
      <el-tooltip class="item" effect="dark" :content="showSearch ? '隐藏搜索' : '显示搜索'" placement="top" v-if="search">
        <el-button circle icon="Search" @click="toggleSearch()" />
      </el-tooltip>
      <el-tooltip class="item" effect="dark" content="刷新" placement="top">
        <el-button circle icon="Refresh" @click="refresh()" />
      </el-tooltip>
      <el-tooltip class="item" effect="dark" content="显隐列" placement="top" v-if="columns">
        <el-button circle icon="Menu" @click="showColumn()" />
      </el-tooltip>
    </el-row>
    <el-dialog :title="title" v-model="open" append-to-body>
      <el-transfer
        :titles="['显示', '隐藏']"
        v-model="value"
        :data="options"
        @change="dataChange"
      ></el-transfer>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface Column {
  key: string | number
  label: string
  visible: boolean
  disabled?: boolean
}

interface Props {
  showSearch?: boolean
  columns?: Column[]
  search?: boolean
  gutter?: number
}

const props = withDefaults(defineProps<Props>(), {
  showSearch: true,
  search: true,
  gutter: 10
})

const emit = defineEmits<{
  'update:showSearch': [value: boolean]
  queryTable: []
}>()

// 显隐数据
const value = ref<(string | number)[]>([])
// 弹窗显示
const open = ref(false)
// 标题
const title = ref('显示/隐藏')
// 显隐数据列表
const options = ref<{ key: string | number; label: string; disabled: boolean }[]>([])

watch(
  () => props.columns,
  (val) => {
    if (val) {
      options.value = []
      value.value = []
      for (const item in val) {
        options.value.push({
          key: val[item].key,
          label: val[item].label,
          disabled: val[item].disabled || false
        })
        if (val[item].visible === false) {
          value.value.push(val[item].key)
        }
      }
    }
  },
  { immediate: true }
)

// 搜索
const toggleSearch = () => {
  emit('update:showSearch', !props.showSearch)
}

// 刷新
const refresh = () => {
  emit('queryTable')
}

// 右侧列表元素变化
const dataChange = (data: (string | number)[]) => {
  if (props.columns) {
    for (const item in props.columns) {
      const key = props.columns[item].key
      props.columns[item].visible = !data.includes(key)
    }
  }
}

// 打开显隐列dialog
const showColumn = () => {
  open.value = true
}
</script>

<style scoped lang="scss">
:deep(.el-transfer__button) {
  border-radius: 50%;
  padding: 12px;
  display: block;
  margin-left: 0px;
}
:deep(.el-transfer__button:first-child) {
  margin-bottom: 10px;
}
</style>
