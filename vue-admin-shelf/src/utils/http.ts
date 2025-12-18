import router from '@/router'
import axios from 'axios'
import { ElMessage } from 'element-plus'
import { ngstart,ngclose } from './Ngrogress' 
import configs from '../../config'
const request = axios.create({
  baseURL: configs.BaseUrl,
  timeout: 5000
})
request.interceptors.request.use((config) => {
  ngstart();
  return config
},
  (error) => {
    return Promise.reject(error)
  })
request.interceptors.response.use((response) => {
  ngclose()

  // console.log(response.data.msg,'msg');
  // if(response.data.msg === '401'){
  //     message.error('身份过期,请重新登录')
  //     // 清除token
  //     removeToken()
  //     // 跳转登录 window的路由跳转
  //     // window.location.href = '/'

  //     // 路由实例的跳转方法
  //     router.navigate('/')

  // }

  return response
},
  (error) => {
    ngclose()

    // 添加token超时处理
    // error.response.state 状态码,401即为token失效
    if (error.response?.status === 401) {

      ElMessage.error('身份过期,请重新登录')
      // 清除token
      // 跳转登录 window的路由跳转
      // window.location.href = '/'

      // 路由实例的跳转方法
      router.push('/')
      // 返回错误信息时页面会打印,此时需要刷新页面
      window.location.reload()

    }

    return Promise.reject(error)
  })

  export default request