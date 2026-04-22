<template>
  <div class="popper-cron">
    <div class="cron-item">
      <el-radio-group v-model="radioValue" class="cron-radio-group">
        <el-radio :label="1">
          每年 允许的通配符[, - * /] (非必填)
        </el-radio>
        <el-radio :label="2">
          不指定
        </el-radio>
        <el-radio :label="3">
          周期从
          <el-input-number v-model="cycle01" :min="new Date().getFullYear()" :max="2099" controls-position="right" size="small" />
          -
          <el-input-number v-model="cycle02" :min="cycle01 ? cycle01 + 1 : new Date().getFullYear() + 1" :max="2099" controls-position="right" size="small" />
          年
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

const radioValue = ref(2)
const cycle01 = ref(new Date().getFullYear())
const cycle02 = ref(new Date().getFullYear() + 1)

const cronValue = computed(() => {
  switch (radioValue.value) {
    case 1:
      return '*'
    case 2:
      return ''
    case 3:
      return `${cycle01.value}-${cycle02.value}`
    default:
      return ''
  }
})

// 监听变化
watch(radioValue, () => {
  emit('update')
})
watch([cycle01, cycle02], () => {
  if (radioValue.value === 3) emit('update')
})

// 清空
const clear = () => {
  radioValue.value = 2
  cycle01.value = new Date().getFullYear()
  cycle02.value = new Date().getFullYear() + 1
}

defineExpose({
  cronValue,
  clear
})
</script>