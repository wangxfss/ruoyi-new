<template>
  <div class="popper-cron">
    <div class="cron-item">
      <el-radio-group v-model="radioValue" class="cron-radio-group">
        <el-radio :label="1">
          每日 允许的通配符[, - * / L W]
        </el-radio>
        <el-radio :label="2">
          不指定
        </el-radio>
        <el-radio :label="3">
          周期从
          <el-input-number v-model="cycle01" :min="1" :max="30" controls-position="right" size="small" />
          -
          <el-input-number v-model="cycle02" :min="cycle01 ? cycle01 + 1 : 2" :max="31" controls-position="right" size="small" />
          日
        </el-radio>
        <el-radio :label="4">
          从
          <el-input-number v-model="average01" :min="1" :max="30" controls-position="right" size="small" />
          日开始，每
          <el-input-number v-model="average02" :min="1" :max="31 - average01 || 0" controls-position="right" size="small" />
          日执行一次
        </el-radio>
        <el-radio :label="5">
          每月
          <el-input-number v-model="workday" :min="1" :max="31" controls-position="right" size="small" />
          号最近的那个工作日
        </el-radio>
        <el-radio :label="6">
          本月最后一天
        </el-radio>
        <el-radio :label="7">
          指定
          <el-select v-model="checkboxList" clearable placeholder="可多选" multiple style="width: 100%">
            <el-option v-for="item in 31" :key="item" :label="item" :value="item" />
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
const cycle01 = ref(1)
const cycle02 = ref(2)
const average01 = ref(1)
const average02 = ref(1)
const workday = ref(1)
const checkboxList = ref<number[]>([])

const cronValue = computed(() => {
  switch (radioValue.value) {
    case 1:
      return '*'
    case 2:
      return '?'
    case 3:
      return `${cycle01.value}-${cycle02.value}`
    case 4:
      return `${average01.value}/${average02.value}`
    case 5:
      return `${workday.value}W`
    case 6:
      return 'L'
    case 7:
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
  if (radioValue.value === 3) emit('update')
})
watch([average01, average02], () => {
  if (radioValue.value === 4) emit('update')
})
watch(workday, () => {
  if (radioValue.value === 5) emit('update')
})
watch(checkboxList, () => {
  if (radioValue.value === 7) emit('update')
})

// 清空
const clear = () => {
  radioValue.value = 1
  cycle01.value = 1
  cycle02.value = 2
  average01.value = 1
  average02.value = 1
  workday.value = 1
  checkboxList.value = []
}

defineExpose({
  cronValue,
  clear
})
</script>