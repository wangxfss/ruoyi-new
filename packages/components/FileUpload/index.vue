<template>
  <div class="upload-file">
    <el-upload
      ref="uploadRef"
      :action="uploadUrl"
      :headers="headers"
      :auto-upload="autoUpload"
      :before-remove="beforeRemove"
      :before-upload="beforeUpload"
      :drag="drag"
      :file-list="fileList"
      :limit="limit"
      :multiple="multiple"
      :on-error="handleUploadError"
      :on-exceed="handleExceed"
      :on-remove="handleRemove"
      :on-success="handleUploadSuccess"
      :show-file-list="true"
      class="upload-file-uploader"
    >
      <template #trigger>
        <el-button type="primary" :disabled="fileList.length >= limit">
          <el-icon class="mr-4"><Upload /></el-icon>选取文件
        </el-button>
      </template>
      <template #tip>
        <div class="el-upload__tip" v-if="showTip">
          请上传大小不超过 <b style="color: #f56c6c">{{ fileSize }}MB</b>
          <template v-if="fileType.length > 0">
            格式为 <b style="color: #f56c6c">{{ fileType.join('/') }}</b>
          </template>
          的文件
        </div>
      </template>
    </el-upload>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Upload } from '@element-plus/icons-vue'
import { getToken } from '@/utils/auth'

interface Props {
  /** 绑定的值 */
  modelValue: string | string[]
  /** 值分隔符 */
  valueSeparator?: string
  /** 文件上传地址 */
  uploadUrl?: string
  /** 是否自动上传 */
  autoUpload?: boolean
  /** 上传文件大小限制(MB) */
  fileSize?: number
  /** 上传文件类型限制 */
  fileType?: string[]
  /** 是否支持拖拽上传 */
  drag?: boolean
  /** 是否支持多文件上传 */
  multiple?: boolean
  /** 上传数量限制 */
  limit?: number
  /** 是否显示提示 */
  showTip?: boolean
  /** 是否禁用 */
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  valueSeparator: ',',
  uploadUrl: '/common/upload',
  autoUpload: true,
  fileSize: 5,
  fileType: () => ['.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx', '.pdf', '.txt', '.zip', '.rar'],
  drag: false,
  multiple: false,
  limit: 5,
  showTip: true,
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string | string[]]
}>()

const uploadRef = ref()

// 上传头
const headers = ref({
  Authorization: 'Bearer ' + getToken()
})

// 文件列表
const fileList = ref<any[]>([])

// 监听值变化
watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      const temp = Array.isArray(val) ? val : val.split(props.valueSeparator)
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
  const fileSuffix = fileName.substring(fileName.lastIndexOf('.'))

  // 校检文件类型
  if (props.fileType.length > 0 && !props.fileType.includes(fileSuffix.toLowerCase())) {
    ElMessage.error(`文件格式不正确，请上传${props.fileType.join('/')}格式的文件!`)
    return false
  }
  // 校检文件大小
  if (props.fileSize && fileSize > props.fileSize * 1024 * 1024) {
    ElMessage.error(`上传文件大小不能超过${props.fileSize}MB!`)
    return false
  }
  return true
}

// 文件个数超出
const handleExceed = () => {
  ElMessage.error(`上传文件数量不能超过${props.limit}个!`)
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
    const newValue = props.multiple ? urls : urls[0] || ''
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

// 删除前提示
const beforeRemove = (file: any) => {
  return ElMessageBox.confirm(`确定移除 ${file.name}？`)
}

// 删除文件
const handleRemove = (file: any) => {
  const index = fileList.value.findIndex((item) => item.uid === file.uid)
  if (index !== -1) {
    fileList.value.splice(index, 1)
  }
  // 更新值
  const urls = fileList.value.map((item) => item.url || item.response?.url).filter(Boolean)
  const newValue = props.multiple ? urls : urls[0] || ''
  emit('update:modelValue', newValue)
}
</script>