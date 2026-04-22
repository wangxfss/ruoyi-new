<template>
  <div class="tree-select">
    <el-select
      ref="treeSelect"
      v-model="valueId"
      :style="{ width: width }"
      :clearable="clearable"
      :disabled="disabled"
      :placeholder="placeholder"
      :multiple="multiple"
      :collapse-tags="collapseTags"
      :collapse-tags-tooltip="collapseTagsTooltip"
      class="tree-select-input"
      @clear="clearHandle"
      @remove-tag="removeTag"
    >
      <el-option :value="valueId" :label="valueTitle" class="tree-select-option">
        <el-tree
          id="tree-option"
          ref="tree"
          :accordion="accordion"
          :data="options"
          :props="props"
          :node-key="nodeKey"
          :expand-on-click-node="false"
          :default-expanded-keys="defaultExpandedKey"
          :filter-node-method="filterNode"
          @node-click="handleNodeClick"
        >
          <template #default="{ node, data }">
            <span class="el-tree-node__label">
              <slot :node="node" :data="data">
                {{ node.label }}
              </slot>
            </span>
          </template>
        </el-tree>
      </el-option>
    </el-select>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'

interface TreeNode {
  label: string
  value: string | number
  children?: TreeNode[]
  disabled?: boolean
  [key: string]: any
}

interface Props {
  /** 选中值 */
  modelValue: string | number | string[] | number[]
  /** 树形数据 */
  options: TreeNode[]
  /** 配置选项 */
  props?: {
    value?: string
    label?: string
    children?: string
    disabled?: string
  }
  /** 选择框宽度 */
  width?: string
  /** 占位符 */
  placeholder?: string
  /** 是否可清空 */
  clearable?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 是否多选 */
  multiple?: boolean
  /** 是否折叠标签 */
  collapseTags?: boolean
  /** 折叠标签时是否显示tooltip */
  collapseTagsTooltip?: boolean
  /** 是否每次只打开一个同级树节点 */
  accordion?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  props: () => ({
    value: 'id',
    label: 'label',
    children: 'children',
    disabled: 'disabled'
  }),
  width: '100%',
  placeholder: '请选择',
  clearable: true,
  disabled: false,
  multiple: false,
  collapseTags: false,
  collapseTagsTooltip: false,
  accordion: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number | (string | number)[]]
}>()

const tree = ref()
const treeSelect = ref()
const nodeKey = computed(() => props.props?.value || 'id')
const valueId = computed({
  get() {
    return props.modelValue
  },
  set(val) {
    emit('update:modelValue', val)
  }
})
const valueTitle = ref('')
const defaultExpandedKey = ref<(string | number)[]>([])

// 初始化显示
const initHandle = () => {
  nextTick(() => {
    if (props.modelValue) {
      if (props.multiple && Array.isArray(props.modelValue)) {
        // 多选情况
        const labels: string[] = []
        props.modelValue.forEach((id) => {
          const node = tree.value?.getNode(id)
          if (node) {
            labels.push(node.label)
          }
        })
        valueTitle.value = labels.join(', ')
      } else {
        // 单选情况
        const node = tree.value?.getNode(props.modelValue)
        if (node) {
          valueTitle.value = node.data[props.props.label || 'label']
          tree.value.setCurrentKey(props.modelValue)
          defaultExpandedKey.value = [props.modelValue] as (string | number)[]
        }
      }
    } else {
      valueTitle.value = ''
      tree.value?.setCurrentKey(null)
    }
  })
}

// 监听值变化
watch(() => props.modelValue, initHandle, { immediate: true })

// 点击节点
const handleNodeClick = (node: TreeNode) => {
  if (node.disabled) return
  if (props.multiple) {
    // 多选处理
    const currentValue = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const index = currentValue.indexOf(node[props.props.value || 'value'])
    if (index === -1) {
      currentValue.push(node[props.props.value || 'value'])
    } else {
      currentValue.splice(index, 1)
    }
    emit('update:modelValue', currentValue)
  } else {
    // 单选处理
    valueTitle.value = node[props.props.label || 'label']
    valueId.value = node[props.props.value || 'value']
    treeSelect.value.blur()
  }
}

// 清空
const clearHandle = () => {
  valueTitle.value = ''
  valueId.value = props.multiple ? [] : ''
  tree.value?.setCurrentKey(null)
  defaultExpandedKey.value = []
  emit('update:modelValue', props.multiple ? ([] as (string | number)[]) : ('' as string | number))
}

// 移除标签
const removeTag = (tagValue: any) => {
  if (Array.isArray(props.modelValue)) {
    const newValue = props.modelValue.filter((item) => item !== tagValue)
    emit('update:modelValue', newValue)
  }
}

// 过滤节点
const filterNode = (value: string, data: TreeNode) => {
  if (!value) return true
  return data[props.props.label || 'label'].indexOf(value) !== -1
}
</script>