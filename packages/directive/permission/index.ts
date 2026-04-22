import type { Directive } from 'vue'
import { hasRole, hasPermi } from './hasPermi'

/**
 * 权限指令 v-permission
 * 使用方式: v-permission="['system:user:add']" 或 v-permission:role="['admin']"
 */
export const directive: Directive = {
  mounted(el, binding) {
    const { value, arg } = binding

    if (!value || !Array.isArray(value) || value.length === 0) {
      console.error('v-permission指令需要传入权限数组')
      return
    }

    let hasAuth = false

    if (arg === 'role') {
      // 角色权限校验
      hasAuth = hasRole(value)
    } else {
      // 功能权限校验
      hasAuth = hasPermi(value)
    }

    if (!hasAuth) {
      el.parentNode && el.parentNode.removeChild(el)
    }
  }
}

export default directive
