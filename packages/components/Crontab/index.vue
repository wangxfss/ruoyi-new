<template>
  <div class="crontab-container">
    <el-tabs v-model="activeName" type="border-card">
      <el-tab-pane label="秒" name="second">
        <CrontabSecond @update="updateCronValue" :check="checkNumber" ref="cronsecond" />
      </el-tab-pane>
      <el-tab-pane label="分钟" name="min">
        <CrontabMin @update="updateCronValue" :check="checkNumber" ref="cronmin" />
      </el-tab-pane>
      <el-tab-pane label="小时" name="hour">
        <CrontabHour @update="updateCronValue" :check="checkNumber" ref="cronhour" />
      </el-tab-pane>
      <el-tab-pane label="日" name="day">
        <CrontabDay @update="updateCronValue" :check="checkNumber" ref="cronday" />
      </el-tab-pane>
      <el-tab-pane label="月" name="month">
        <CrontabMonth @update="updateCronValue" :check="checkNumber" ref="cronmonth" />
      </el-tab-pane>
      <el-tab-pane label="周" name="week">
        <CrontabWeek @update="updateCronValue" :check="checkNumber" ref="cronweek" />
      </el-tab-pane>
      <el-tab-pane label="年" name="year">
        <CrontabYear @update="updateCronValue" :check="checkNumber" ref="cronyear" />
      </el-tab-pane>
    </el-tabs>
    <div class="crontab-info">
      <div class="crontab-info-title">表达式：</div>
      <div class="crontab-info-value">
        <el-input v-model="cronValue" readonly>
          <template #append>
            <el-button @click="clearCron">重置</el-button>
          </template>
        </el-input>
      </div>
    </div>
    <div class="crontab-info">
      <div class="crontab-info-title">Cron最近5次运行时间：</div>
      <div class="crontab-info-list">
        <div v-for="(item, index) in runTimeList" :key="index" class="crontab-info-item">
          {{ item }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import CrontabSecond from './second.vue'
import CrontabMin from './min.vue'
import CrontabHour from './hour.vue'
import CrontabDay from './day.vue'
import CrontabMonth from './month.vue'
import CrontabWeek from './week.vue'
import CrontabYear from './year.vue'

interface Props {
  modelValue: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const activeName = ref('second')
const cronsecond = ref()
const cronmin = ref()
const cronhour = ref()
const cronday = ref()
const cronmonth = ref()
const cronweek = ref()
const cronyear = ref()

const cronValue = computed({
  get() {
    return props.modelValue
  },
  set(val) {
    emit('update:modelValue', val)
  }
})

// 运行时间列表
const runTimeList = ref<string[]>([])

// 更新Cron值
const updateCronValue = () => {
  const second = cronsecond.value?.cronValue || '*'
  const min = cronmin.value?.cronValue || '*'
  const hour = cronhour.value?.cronValue || '*'
  const day = cronday.value?.cronValue || '*'
  const month = cronmonth.value?.cronValue || '*'
  const week = cronweek.value?.cronValue || '?'
  const year = cronyear.value?.cronValue || ''

  if (week !== '?') {
    cronday.value.clear()
  }
  if (day !== '*') {
    cronweek.value.clear()
  }

  const value = `${second} ${min} ${hour} ${day} ${month} ${week}${year ? ' ' + year : ''}`
  cronValue.value = value

  // 计算下次运行时间
  calculateRunTime(value)
}

// 清空Cron
const clearCron = () => {
  cronsecond.value?.clear()
  cronmin.value?.clear()
  cronhour.value?.clear()
  cronday.value?.clear()
  cronmonth.value?.clear()
  cronweek.value?.clear()
  cronyear.value?.clear()
  cronValue.value = ''
  runTimeList.value = []
}

// 校检数字
const checkNumber = (value: string, minLimit: number, maxLimit: number) => {
  const val = parseInt(value)
  if (value === '*') {
    return true
  }
  if (isNaN(val)) {
    return false
  }
  if (val < minLimit || val > maxLimit) {
    return false
  }
  return true
}

// 计算下次运行时间
const calculateRunTime = (_cron: string) => {
  try {
    // 简单的模拟计算，实际项目中可以使用cron-parser库
    runTimeList.value = []
    const now = new Date()
    for (let i = 0; i < 5; i++) {
      const next = new Date(now.getTime() + (i + 1) * 60000)
      runTimeList.value.push(next.toLocaleString())
    }
  } catch (e) {
    runTimeList.value = []
  }
}

// 初始化解析Cron
const initCron = () => {
  if (props.modelValue) {
    const parts = props.modelValue.split(' ')
    if (parts.length >= 6) {
      // 解析各部分
    }
  }
}

watch(() => props.modelValue, initCron, { immediate: true })
</script>