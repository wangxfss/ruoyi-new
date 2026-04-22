<template>
  <div>
    <svg-icon icon-class="question" @click="goto" />
  </div>
</template>

<script setup>
import SvgIcon from '../../SvgIcon/index.vue'

const url = ref('https://vue.ruoyi.vip')

const goto = () => {
  window.open(url.value)
}
</script>