import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login, logout, getInfo } from '@/api/login'
import { getToken, setToken, removeToken } from '@/utils/auth'

const useUserStore = defineStore(
  'user',
  () => {
    const token = ref(getToken())
    const name = ref('')
    const avatar = ref('')
    const roles = ref<string[]>([])
    const permissions = ref<string[]>([])

    // 是否登录
    const isLogin = computed(() => !!token.value)

    // 设置token
    const setTokenAction = (newToken: string) => {
      token.value = newToken
      setToken(newToken)
    }

    // 登录
    const loginAction = (userInfo: { username: string; password: string; code: string; uuid: string }) => {
      const username = userInfo.username.trim()
      const password = userInfo.password
      const code = userInfo.code
      const uuid = userInfo.uuid
      return new Promise<void>((resolve, reject) => {
        login(username, password, code, uuid)
          .then((res: any) => {
            setTokenAction(res.token)
            resolve()
          })
          .catch((error) => {
            reject(error)
          })
      })
    }

    // 获取用户信息
    const getInfoAction = () => {
      return new Promise<any>((resolve, reject) => {
        getInfo()
          .then((res: any) => {
            const user = res.user
            const avatarUrl = user.avatar === '' ? '' : import.meta.env.VITE_APP_BASE_API + user.avatar
            if (res.roles && res.roles.length > 0) {
              // 验证返回的roles是否是一个非空数组
              roles.value = res.roles
              permissions.value = res.permissions
            } else {
              roles.value = ['ROLE_DEFAULT']
            }
            name.value = user.userName
            avatar.value = avatarUrl
            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    }

    // 退出系统
    const logOut = () => {
      return new Promise<void>((resolve, reject) => {
        logout()
          .then(() => {
            token.value = ''
            roles.value = []
            permissions.value = []
            removeToken()
            resolve()
          })
          .catch((error) => {
            reject(error)
          })
      })
    }

    return {
      token,
      name,
      avatar,
      roles,
      permissions,
      isLogin,
      setTokenAction,
      loginAction,
      getInfoAction,
      logOut
    }
  }
)

export default useUserStore
