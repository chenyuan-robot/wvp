import axios from 'axios'
import { MessageBox, Message } from 'element-ui'
import store from '@/store'
import router from '@/router'
import { getToken } from '@/utils/auth'

let showLoginConfirm = false

// create an axios instance
const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API, // url = base url + request url
  // withCredentials: true, // send cookies when cross-domain requests
  timeout: 30000 // request timeout
})

// request interceptor
service.interceptors.request.use(
  config => {
    // do something before request is sent
    if (store.getters.token && config.url.indexOf('api/user/login') < 0) {
      config.headers['Authorization'] = `Bearer ${getToken()}`
    }
    return config
  },
  error => {
    // do something with request error
    console.log(error) // for debug
    return Promise.reject(error)
  }
)

// response interceptor
service.interceptors.response.use(
  /**
   * If you want to get http information such as headers or status
   * Please return  response => response
  */

  /**
   * Determine the request status by custom code
   * Here is just an example
   * You can also judge the status by HTTP Status Code
   */
  response => {
    if (response.config.url.indexOf('/api/user/logout') >= 0) {
      return response
    }
    const res = response.data
    // 如果响应不是对象（可能是纯文本），直接返回
    if (!res || typeof res !== 'object') {
      return response
    }
    // 检查外层 code
    if (res.code && res.code !== 200) {
      // 检查是否为 token 错误
      const errorMsg = res.message || res.msg || ''
      const isTokenError = errorMsg.toString().includes('Token') || errorMsg.toString().includes('token') || errorMsg.toString().includes('TokenDecodeErr')
      if (isTokenError || res.code === 401) {
        store.dispatch('user/resetToken')
        router.push({ path: '/login', query: { tokenError: '1' } })
        return
      }
      // 抛出错误信息，优先使用 message 字段
      throw res.message || res.msg || '请求失败'
    }
    // 检查内层 message.code（某些接口错误信息在这里）
    if (res.message && res.message.code && res.message.code !== 0 && res.message.code !== 200) {
      // 检查是否为 token 错误
      const errorMsg = res.message.msg || res.message.message || ''
      const isTokenError = errorMsg.toString().includes('Token') || errorMsg.toString().includes('token') || errorMsg.toString().includes('TokenDecodeErr')
      if (isTokenError || res.message.code === 401) {
        store.dispatch('user/resetToken')
        router.push({ path: '/login', query: { tokenError: '1' } })
        return
      }
      throw res.message.msg || res.message.message || '请求失败'
    }
    return response
  },
  error => {
    console.log(error) // for debug

    // 检查是否为 token 解析错误或 401 未授权错误
    const errorMsg = error.message || ''
    const isTokenError = errorMsg.includes('Token') || errorMsg.includes('token') || errorMsg.includes('TokenDecodeErr')

    // 检查响应数据中是否包含 token 错误
    let data = error.response ? error.response.data : null
    let responseTokenError = false
    if (data) {
      const responseMsg = data.message || data.msg || ''
      responseTokenError = responseMsg.toString().includes('Token') ||
        responseMsg.toString().includes('token') ||
        responseMsg.toString().includes('TokenDecodeErr') ||
        data.code === 401
    }

    if (error.response && (error.response.status === 401 || error.response.data.code === 401 || isTokenError || responseTokenError)) {
      // 清除 token
      store.dispatch('user/resetToken')
      // 跳转到登录页面，并带上错误提示参数
      router.push({ path: '/login', query: { tokenError: '1' } })
      return
    }

    // 其他错误处理
    if (!store.getters.showConfirmBoxForLoginLose) {
      return
    }
    // 优先使用 message 字段
    if (data && (data.message || data.msg)) {
      Message.error({
        message: data.message || data.msg,
        showClose: true
      })
    } else {
      Message.error({
        message: error.message || '请求失败',
        showClose: true
      })
    }
  }
)

export default service
