<template>
  <div>
    <svg-icon icon-class="github" @click="goto" />
  </div>
</template>

<script setup>
import SvgIcon from '../../SvgIcon/index.vue'

const url = ref('https://gitee.com/y_project/RuoYi-Vue')

const goto = () => {
  window.open(url.value)
}
</script>