import { createApp } from 'vue'
import axios from 'axios'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import * as ElIcons from '@element-plus/icons-vue'
import App from './App.vue'
import router from './router'
import { initTheme } from './composables/useTheme'
import { authToken } from './apiAuth'

// 先定主题再挂载，避免首屏闪白
initTheme()

// 可选鉴权：配置了 token 时所有 axios 请求统一带 Authorization 头
const apiToken = authToken()
if (apiToken) axios.defaults.headers.common.Authorization = `Bearer ${apiToken}`

const app = createApp(App)
for (const [name, comp] of Object.entries(ElIcons)) {
  app.component(name, comp)
}
app.use(ElementPlus).use(router).mount('#app')
