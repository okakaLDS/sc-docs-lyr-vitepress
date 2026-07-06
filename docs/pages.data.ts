// 全ページの front matter をビルド時に収集するデータローダー
// ダッシュボード・タグ一覧ページから import して使う
import { createContentLoader } from 'vitepress'

export interface PageMeta {
  url: string
  title: string
  status: string
  tags: string[]
  functionId?: string
}

declare const data: PageMeta[]
export { data }

export default createContentLoader('**/*.md', {
  transform(raw): PageMeta[] {
    return raw
      .filter(p => p.frontmatter?.title && !p.frontmatter?.exclude_from_dashboard)
      .map(({ url, frontmatter }) => ({
        url,
        title: frontmatter.title as string,
        status: (frontmatter.status as string) ?? '未設定',
        tags: (frontmatter.tags as string[]) ?? [],
        functionId: frontmatter.function_id as string | undefined,
      }))
      .sort((a, b) => a.url.localeCompare(b.url, 'ja'))
  },
})
