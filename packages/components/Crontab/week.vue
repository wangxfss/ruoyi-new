<template>
  <div class="popper-cron">
    <div class="cron-item">
      <el-radio-group v-model="radioValue" class="cron-radio-group">
        <el-radio :label="1">
          每周 允许的通配符[, - * / L #]
        </el-radio>
        <el-radio :label="2">
          不指定
        </el-radio>
        <el-radio :label="3">
          周期从星期
          <el-select v-model="cycle01" placeholder="请选择" size="small" style="width: 100px">
            <el-option v-for="(item, index) in weekList" :key="index" :label="item" :value="index" />
          </el-select>
          -
          <el-select v-model="cycle02" placeholder="请选择" size="small" style="width: 100px">
            <el-option v-for="(item, index) in weekList" :key="index" :label="item" :value="index" />
          </el-select>
        </el-radio>
        <el-radio :label="4">
          第
          <el-input-number v-model="average01" :min="1" :max="4" controls-position="right" size="small" />
          周的星期
          <el-select v-model="average02" placeholder="请选择" size="small" style="width: 100px">
            <el-option v-for="(item, index) in weekList" :key="index" :label="item" :value="index" />
          </el-select>
        </el-radio>
        <el-radio :label="5">
          本月最后一个星期
          <el-select v-model="weekday" placeholder="请选择" size="small" style="width: 100px">
            <el-option v-for="(item, index) in weekList" :key="index" :label="item" :value="index" />
          </el-select>
        </el-radio>
        <el-radio :label="6">
          指定
          <el-select v-model="checkboxList" clearable placeholder="可多选" multiple style="width: 100%">
            <el-option v-for="(item, index) in weekList" :key="index" :label="item" :value="index" />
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

const weekList = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

const radioValue = ref(2)
const cycle01 = ref(1)
const cycle02 = ref(2)
const average01 = ref(1)
const average02 = ref(1)
const weekday = ref(1)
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
      return `${average02.value}#${average01.value}`
    case 5:
      return `${weekday.value}L`
    case 6:
      return checkboxList.value.join(',')
    default:
      return '?'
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
watch(weekday, () => {
  if (radioValue.value === 5) emit('update')
})
watch(checkboxList, () => {
  if (radioValue.value === 6) emit('update')
})

// 清空
const clear = () => {
  radioValue.value = 2
  cycle01.value = 1
  cycle02.value = 2
  average01.value = 1
  average02.value = 1
  weekday.value = 1
  checkboxList.value = []
}

defineExpose({
  cronValue,
  clear
})
</script>