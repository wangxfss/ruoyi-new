import type { App } from 'vue'
import { useDict } from './utils/dict'
import { download } from './utils/request'
import { parseTime, resetForm, addDateRange, selectDictLabel, selectDictLabels, handleTree } from './utils/ruoyi'

// 导入样式
import './styles/index.scss'

// 组件导入
import DictTag from './components/DictTag/index.vue'
import Pagination from './components/Pagination/index.vue'
import RightToolbar from './components/RightToolbar/index.vue'
import SvgIcon from './components/SvgIcon/index.vue'
import Editor from './components/Editor/index.vue'
import FileUpload from './components/FileUpload/index.vue'
import ImageUpload from './components/ImageUpload/index.vue'
import ImagePreview from './components/ImagePreview/index.vue'
import TreeSelect from './components/TreeSelect/index.vue'
import Crontab from './components/Crontab/index.vue'
import Cron from './components/Crontab/cron.vue'
import TopNav from './components/TopNav/index.vue'
import TagsView from './components/TagsView/index.vue'
import Hamburger from './components/Hamburger/index.vue'
import Screenfull from './components/Screenfull/index.vue'
import Search from './components/Search/index.vue'
import Breadcrumb from './components/Breadcrumb/index.vue'
// @ts-ignore
import RuoyiGit from './components/RuoYi/Git/index.vue'
// @ts-ignore
import RuoyiDoc from './components/RuoYi/Doc/index.vue'

// 指令
import { directive as permission } from './directive/permission'
import { hasPermi, hasRole } from './directive/permission/hasPermi'

// 组件列表
const components = [
  DictTag,
  Pagination,
  RightToolbar,
  SvgIcon,
  Editor,
  FileUpload,
  ImageUpload,
  ImagePreview,
  TreeSelect,
  Crontab,
  Cron,
  TopNav,
  TagsView,
  Hamburger,
  Screenfull,
  Search,
  Breadcrumb,
  RuoyiGit,
  RuoyiDoc
]

// 安装函数
const install = (app: App) => {
  // 注册组件
  components.forEach(component => {
    if (component.name) {
      app.component(component.name, component)
    }
  })

  // 注册指令
  app.directive('permission', permission)

  // 注册全局方法
  app.config.globalProperties.useDict = useDict
  app.config.globalProperties.download = download
  app.config.globalProperties.parseTime = parseTime
  app.config.globalProperties.resetForm = resetForm
  app.config.globalProperties.addDateRange = addDateRange
  app.config.globalProperties.selectDictLabel = selectDictLabel
  app.config.globalProperties.selectDictLabels = selectDictLabels
  app.config.globalProperties.handleTree = handleTree
}

// 导出
export {
  DictTag,
  Pagination,
  RightToolbar,
  SvgIcon,
  Editor,
  FileUpload,
  ImageUpload,
  ImagePreview,
  TreeSelect,
  Crontab,
  Cron,
  TopNav,
  TagsView,
  Hamburger,
  Screenfull,
  Search,
  Breadcrumb,
  RuoyiGit,
  RuoyiDoc,
  install,
  useDict,
  download,
  parseTime,
  resetForm,
  addDateRange,
  selectDictLabel,
  selectDictLabels,
  handleTree,
  permission,
  hasPermi,
  hasRole
}

// 默认导出
export default {
  install
}
