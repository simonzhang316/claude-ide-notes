// VitePress 配置文件
// 这里定义：网站标题、导航栏、侧边栏、主题等

const tokenizeSearchText = (text) =>
  text.match(/[\p{Script=Han}]|(?:(?!\p{Script=Han})[\p{L}\p{N}_])+/gu) ?? []

export default {
  // 网站标题（浏览器标签会显示）
  title: 'Claude IDE 学习档',
  description: '新手视角的 Claude Code 笔记',
  lang: 'zh-CN',

  // 构建产物路径 · 匹配 Cloudflare Dashboard 里设置的 docs/.vitepress/dist
  // 这样 Cloudflare 找得到产物，无需进 Dashboard 改配置
  outDir: './docs/.vitepress/dist',

  // 主题配置
  themeConfig: {
    // 顶部导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '术语表', link: '/02-术语对照表' },
      { text: '路线图', link: '/06-学习路线图' },
    ],

    // 侧边栏（按顺序展示所有笔记）
    sidebar: [
      {
        text: '📚 学习档',
        items: [
          { text: '01 · 左侧栏图解', link: '/01-左侧栏图解' },
          { text: '02 · 术语对照表', link: '/02-术语对照表' },
          { text: '03 · PR 和 Git 基础', link: '/03-PR和Git基础' },
          { text: '04 · 过滤器和 PR 选项', link: '/04-过滤器和PR创建选项' },
          { text: '05 · Routines 入门', link: '/05-Routines入门' },
          { text: '06 · 学习路线图', link: '/06-学习路线图' },
        ]
      }
    ],

    // 底部版权
    footer: {
      message: '欣然的 Claude Code 学习笔记',
      copyright: '© 2026'
    },

    // 搜索（本地全文搜索，免费）
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: { tokenize: tokenizeSearchText },
          searchOptions: { tokenize: tokenizeSearchText, combineWith: 'AND' }
        }
      }
    }
  }
}
