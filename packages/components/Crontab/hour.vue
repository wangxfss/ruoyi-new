<template>
  <div class="popper-cron">
    <div class="cron-item">
      <el-radio-group v-model="radioValue" class="cron-radio-group">
        <el-radio :label="1">
          每小时 允许的通配符[, - * /]
        </el-radio>
        <el-radio :label="2">
          周期从
          <el-input-number v-model="cycle01" :min="0" :max="22" controls-position="right" size="small" />
          -
          <el-input-number v-model="cycle02" :min="cycle01 ? cycle01 + 1 : 1" :max="23" controls-position="right" size="small" />
          小时
        </el-radio>
        <el-radio :label="3">
          从
          <el-input-number v-model="average01" :min="0" :max="22" controls-position="right" size="small" />
          小时开始，每
          <el-input-number v-model="average02" :min="1" :max="23 - average01 || 0" controls-position="right" size="small" />
          小时执行一次
        </el-radio>
        <el-radio :label="4">
          指定
          <el-select v-model="checkboxList" clearable placeholder="可多选" multiple style="width: 100%">
            <el-option v-for="item in 24" :key="item - 1" :label="item - 1" :value="item - 1" />
          </el-select>
        </el-radio>
      </el-radio-group>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

const emit = defineEmits<{
  update: []
}>()

const radioValue = ref(1)
const cycle01 = ref(0)
const cycle02 = ref(1)
const average01 = ref(0)
const average02 = ref(1)
const checkboxList = ref<number[]>([])

const cronValue = computed(() => {
  switch (radioValue.value) {
    case 1:
      return '*'
    case 2:
      return `${cycle01.value}-${cycle02.value}`
    case 3:
      return `${average01.value}/${average02.value}`
    case 4:
      return checkboxList.value.join(',')
    default:
      return '*'
  }
})

// 监听变化
watch(radioValue, () => {
  emit('update')
})
watch([cycle01, cycle02], () => {
  if (radioValue.value === 2) emit('update')
})
watch([average01, average02], () => {
  if (radioValue.value === 3) emit('update')
})
watch(checkboxList, () => {
  if (radioValue.value === 4) emit('update')
})

// 清空
const clear = () => {
  radioValue.value = 1
  cycle01.value = 0
  cycle02.value = 1
  average01.value = 0
  average02.value = 1
  checkboxList.value = []
}

defineExpose({
  cronValue,
  clear
})
</script>