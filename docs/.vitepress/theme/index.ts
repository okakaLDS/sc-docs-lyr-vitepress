import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client'
import type { EnhanceAppContext } from 'vitepress'
import StatusBadge from './StatusBadge.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  // 全ページの本文先頭に front matter 由来のバッジを自動挿入（レイアウトスロット機能）
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(StatusBadge),
    })
  },
  enhanceApp({ app }: EnhanceAppContext) {
    enhanceAppWithTabs(app)
  },
}
