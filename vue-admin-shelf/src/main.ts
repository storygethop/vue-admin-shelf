import { createApp } from 'vue'
import App from './App.vue'
import 'element-plus/dist/index.css'
import "element-plus/theme-chalk/dark/css-vars.css"
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import router from './router'
import { loadPlugins } from "@/plugins"
import '@/style/index.scss'
import '@/mock/test';  // 导入 mock 配置
import pinia from '@/store'
/** 加载插件 */
const app = createApp(App)
loadPlugins(app)  
app.use(router)
app.use(pinia.use(piniaPluginPersistedstate))
router.isReady().then(() => {
  app.mount("#app")
})
