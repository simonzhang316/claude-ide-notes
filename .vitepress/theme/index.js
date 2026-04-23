// 自定义主题 · 扩展 VitePress 默认主题
// 只注入样式，不改站点结构和行为

import DefaultTheme from 'vitepress/theme'
import './custom.css'

export default {
  extends: DefaultTheme,
}
