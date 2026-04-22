<template>
  <div class="component-upload-image">
    <el-upload
      ref="imageUpload"
      :action="uploadUrl"
      :before-upload="beforeUpload"
      :class="{ hide: fileList.length >= limit }"
      :file-list="fileList"
      :headers="headers"
      :limit="limit"
      :list-type="listType"
      :multiple="multiple"
      :on-error="handleUploadError"
      :on-exceed="handleExceed"
      :on-remove="handleRemove"
      :on-success="handleUploadSuccess"
      accept=".jpg,.jpeg,.png,.gif"
      class="upload-image"
      drag
    >
      <el-icon class="el-icon--upload"><plus /></el-icon>
      <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
      <template #tip>
        <div class="el-upload__tip" v-if="showTip">
          请上传大小不超过 <b style="color: #f56c6c">{{ fileSize }}MB</b>
          格式为 <b style="color: #f56c6c">jpg/png/gif</b> 的文件
        </div>
      </template>
    </el-upload>
    <!-- 预览 -->
    <el-dialog v-model="dialogVisible" title="图片预览" width="800px" append-to-body>
      <img :src="dialogImageUrl" style="display: block; max-width: 100%; margin: 0 auto" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { getToken } from '@/utils/auth'

interface Props {
  /** 绑定的值 */
  modelValue: string | string[]
  /** 值分隔符 */
  valueSeparator?: string
  /** 文件上传地址 */
  uploadUrl?: string
  /** 上传文件大小限制(MB) */
  fileSize?: number
  /** 是否支持多文件上传 */
  multiple?: boolean
  /** 上传数量限制 */
  limit?: number
  /** 列表类型 */
  listType?: 'text' | 'picture' | 'picture-card'
  /** 是否显示提示 */
  showTip?: boolean
  /** 是否禁用 */
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  valueSeparator: ',',
  uploadUrl: '/common/upload',
  fileSize: 5,
  multiple: false,
  limit: 5,
  listType: 'picture-card',
  showTip: true,
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string | string[]]
}>()

// 上传头
const headers = ref({
  Authorization: 'Bearer ' + getToken()
})

// 文件列表
const fileList = ref<any[]>([])
const dialogImageUrl = ref('')
const dialogVisible = ref(false)

// 监听值变化
watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      const temp = Array.isArray(val) ? val : val.split(props.valueSeparator).filter((item) => item !== '')
      fileList.value = temp.map((item, index) => {
        if (typeof item === 'object') {
          return item
        }
        return { name: getFileName(item), url: item, fileId: index }
      })
    } else {
      fileList.value = []
    }
  },
  { immediate: true, deep: true }
)

// 获取文件名
const getFileName = (url: string) => {
  if (url.lastIndexOf('/') > -1) {
    return url.slice(url.lastIndexOf('/') + 1)
  }
  return url
}

// 上传前校检格式和大小
const beforeUpload = (file: File) => {
  const fileName = file.name
  const fileSize = file.size
  const fileSuffix = fileName.substring(fileName.lastIndexOf('.')).toLowerCase()

  // 校检文件类型
  const acceptTypes = ['.jpg', '.jpeg', '.png', '.gif']
  if (!acceptTypes.includes(fileSuffix)) {
    ElMessage.error(`文件格式不正确，请上传jpg/png/gif格式的图片!`)
    return false
  }
  // 校检文件大小
  if (props.fileSize && fileSize > props.fileSize * 1024 * 1024) {
    ElMessage.error(`上传图片大小不能超过${props.fileSize}MB!`)
    return false
  }
  return true
}

// 文件个数超出
const handleExceed = () => {
  ElMessage.error(`上传图片数量不能超过${props.limit}个!`)
}

// 上传失败
const handleUploadError = (err: any) => {
  ElMessage.error('上传失败，请重试')
  console.error(err)
}

// 上传成功回调
const handleUploadSuccess = (res: any, file: any) => {
  if (res.code === 200) {
    ElMessage.success('上传成功')
    // 更新值
    const urls = fileList.value.map((item) => item.url || item.response?.url).filter(Boolean)
    const newValue = props.multiple ? urls.join(props.valueSeparator) : urls[0] || ''
    emit('update:modelValue', newValue)
  } else {
    ElMessage.error(res.msg || '上传失败')
    // 移除失败文件
    const index = fileList.value.findIndex((item) => item.uid === file.uid)
    if (index !== -1) {
      fileList.value.splice(index, 1)
    }
  }
}

// 删除图片
const handleRemove = (file: any) => {
  const index = fileList.value.findIndex((item) => item.uid === file.uid)
  if (index !== -1) {
    fileList.value.splice(index, 1)
  }
  // 更新值
  const urls = fileList.value.map((item) => item.url || item.response?.url).filter(Boolean)
  const newValue = props.multiple ? urls.join(props.valueSeparator) : urls[0] || ''
  emit('update:modelValue', newValue)
}
</script>