<template>
  <el-popover v-model:visible="visible" placement="bottom" width="700px" trigger="click">
    <template #reference>
      <el-input v-model="cronValue" placeholder="请输入cron执行表达式" readonly>
        <template #append>
          <el-button>生成表达式</el-button>
        </template>
      </el-input>
    </template>
    <Crontab v-model="cronValue" @hide="visible = false" />
  </el-popover>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Crontab from './index.vue'

interface Props {
  modelValue: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const visible = ref(false)

const cronValue = computed({
  get() {
    return props.modelValue
  },
  set(val) {
    emit('update:modelValue', val)
  }
})
</script>