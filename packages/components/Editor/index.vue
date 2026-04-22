<template>
  <div class="editor">
    <quill-editor
      ref="myQuillEditor"
      v-model:content="content"
      content-type="html"
      :options="editorOption"
      :style="{ height: height + 'px' }"
      @textChange="onTextChange"
    />
    <!-- 文件上传组件 -->
    <el-upload
      ref="uploadRef"
      action=""
      :http-request="uploadImg"
      :show-file-list="false"
      accept=".jpg,.jpeg,.png,.gif"
      class="editor-upload"
      :disabled="uploadLoading"
    >
      <el-button :loading="uploadLoading" type="primary">上传图片</el-button>
    </el-upload>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { uploadFile } from '@/utils/request'

interface Props {
  /** 绑定值 */
  modelValue: string
  /** 编辑器高度 */
  height?: number
  /** 是否只读 */
  readonly?: boolean
  /** 文件上传地址 */
  uploadUrl?: string
}

const props = withDefaults(defineProps<Props>(), {
  height: 400,
  readonly: false,
  uploadUrl: '/common/upload'
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
}>()

const uploadRef = ref()
const uploadLoading = ref(false)
const myQuillEditor = ref()

// 内容
const content = computed({
  get() {
    return props.modelValue
  },
  set(val) {
    emit('update:modelValue', val)
  }
})

// 编辑器配置
const editorOption = ref({
  placeholder: '请输入内容',
  theme: 'snow',
  readOnly: props.readonly,
  modules: {
    toolbar: {
      container: [
        ['bold', 'italic', 'underline', 'strike'], // 加粗 斜体 下划线 删除线
        ['blockquote', 'code-block'], // 引用  代码块
        [{ header: 1 }, { header: 2 }], // 1、2 级标题
        [{ list: 'ordered' }, { list: 'bullet' }], // 有序、无序列表
        [{ script: 'sub' }, { script: 'super' }], // 上标/下标
        [{ indent: '-1' }, { indent: '+1' }], // 缩进
        [{ direction: 'rtl' }], // 文本方向
        [{ size: ['small', false, 'large', 'huge'] }], // 字体大小
        [{ header: [1, 2, 3, 4, 5, 6, false] }], // 标题
        [{ color: [] }, { background: [] }], // 字体颜色、字体背景颜色
        [{ font: [] }], // 字体种类
        [{ align: [] }], // 对齐方式
        ['clean'], // 清除文本格式
        ['link', 'image', 'video'] // 链接、图片、视频
      ]
    }
  }
})

// 文本变化
const onTextChange = () => {
  emit('change', content.value)
}

// 上传图片
const uploadImg = async (params: any) => {
  const file = params.file
  uploadLoading.value = true
  try {
    const formData = new FormData()
    formData.append('file', file)
    const res: any = await uploadFile(props.uploadUrl, formData)
    // 插入图片到编辑器
    if (res.code === 200 && res.url) {
      const quill = myQuillEditor.value?.getQuill()
      const length = quill?.getSelection()?.index || 0
      quill?.insertEmbed(length, 'image', res.url)
      quill?.setSelection(length + 1)
    }
  } catch (error) {
    console.error('图片上传失败:', error)
  } finally {
    uploadLoading.value = false
  }
}

// 暴露方法
defineExpose({
  quill: myQuillEditor
})
</script>

<style scoped lang="scss">
.editor {
  position: relative;

  .editor-upload {
    position: absolute;
    right: 10px;
    top: 5px;
    z-index: 10;
  }
}
</style>
