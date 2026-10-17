import { withMermaid } from 'vitepress-plugin-mermaid'
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'
import fs from 'node:fs'
import path from 'node:path'

// 公開先はCloudflare Pages（Access認証付き）のみ
const BASE = '/'
const SITE_URL = 'https://sc-docs-lyr-vitepress.pages.dev/'

/** docs/ 配下の .md を再帰収集（.vitepress や snippets は除外） */
function collectMdFiles(dir: string, base: string): string[] {
  const results: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'snippets' || entry.name === 'parts') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) results.push(...collectMdFiles(full, base))
    else if (entry.name.endsWith('.md')) results.push(path.relative(base, full))
  }
  return results.sort()
}

function parseFrontmatter(src: string): { title: string; status: string; body: string } {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  const fm = m?.[1] ?? ''
  const title = fm.match(/^title:\s*"?([^"\r\n]+)"?/m)?.[1] ?? ''
  const status = fm.match(/^status:\s*"?([^"\r\n]+)"?/m)?.[1] ?? ''
  return { title, status, body: m ? src.slice(m[0].length) : src }
}


// ---- ナビ／サイドバーの自動生成（2026-10-05 KC承認済み構成） ----
// 各ドキュメントは 1フォルダ＝【使い方】／【Template】／【Sample】 の3種。
// VitePress は [英数字] を含むファイル名を動的ルートとみなすため、角括弧は全角【】にしている。
const DOCS_DIR = path.resolve(__dirname, '..')
const GROUP_ORDER = ['【使い方】', '【Template】', '【Sample】']

function naturalKey(name: string): (string | number)[] {
  return name.split(/(\d+)/).map((s) => (/^\d+$/.test(s) ? Number(s) : s))
}
function compareNames(a: string, b: string): number {
  const ga = GROUP_ORDER.findIndex((g) => a.startsWith(g))
  const gb = GROUP_ORDER.findIndex((g) => b.startsWith(g))
  const ra = ga < 0 ? GROUP_ORDER.length : ga
  const rb = gb < 0 ? GROUP_ORDER.length : gb
  if (ra !== rb) return ra - rb
  const ka = naturalKey(a), kb = naturalKey(b)
  for (let i = 0; i < Math.max(ka.length, kb.length); i++) {
    const x = ka[i] ?? '', y = kb[i] ?? ''
    if (x === y) continue
    if (typeof x === 'number' && typeof y === 'number') return x - y
    return String(x).localeCompare(String(y), 'ja')
  }
  return 0
}
function listDir(dir: string) {
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => !e.name.startsWith('.') && (e.isDirectory() || e.name.endsWith('.md')))
    .sort((a, b) => compareNames(a.name, b.name))
}
function toLink(rel: string): string {
  return '/' + rel.replace(/\\/g, '/').replace(/index\.md$/, '').replace(/\.md$/, '')
}
function firstMd(dir: string): string | undefined {
  for (const e of listDir(dir)) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) { const f = firstMd(full); if (f) return f }
    else return full
  }
}
function sidebarItems(dir: string): any[] {
  return listDir(dir).flatMap((e) => {
    const full = path.join(dir, e.name)
    if (!e.isDirectory()) {
      if (e.name === 'index.md') return []
      return [{ text: e.name.replace(/\.md$/, ''), link: toLink(path.relative(DOCS_DIR, full)) }]
    }
    const hasIndex = fs.existsSync(path.join(full, 'index.md'))
    return [{
      text: e.name,
      collapsed: true,
      ...(hasIndex ? { link: toLink(path.relative(DOCS_DIR, path.join(full, 'index.md'))) } : {}),
      items: sidebarItems(full),
    }]
  })
}
const CHAPTERS = fs.readdirSync(DOCS_DIR, { withFileTypes: true })
  .filter((e) => e.isDirectory() && /^\d\d-/.test(e.name))
  .map((e) => e.name)
  .sort()
function chapterNav(ch: string) {
  const dir = path.join(DOCS_DIR, ch)
  const text = ch.replace(/^(\d\d)-/, (_, n) => `${Number(n)}. `)
  const entries = listDir(dir)
  if (entries.length === 1) {
    return { text, link: toLink(path.relative(DOCS_DIR, firstMd(dir)!)) }
  }
  // 章直下のファイルとフォルダを混在させたまま、自然順（5-1 … 5-8, 5-9）に並べる
  const label = (name: string) => name.replace(/^【Sample】/, '').replace(/\.md$/, '')
  const items = entries
    .map((e) => {
      const full = path.join(dir, e.name)
      return { text: label(e.name), link: toLink(path.relative(DOCS_DIR, e.isDirectory() ? firstMd(full)! : full)) }
    })
    .sort((a, b) => compareNames(a.text, b.text))
  return { text, items }
}

export default withMermaid({
  lang: 'ja',
  title: '半導体顧客向け基本設計書',
  description: '半導体顧客向け基本設計書（VitePress版）',
  base: BASE,
  head: [['link', { rel: 'icon', href: `${BASE}images/favicon.png` }]],

  // Gitのコミット履歴からページ下部に最終更新日を自動表示
  lastUpdated: true,

  // ビルド完了後に llms.txt / llms-full.txt を生成する（AI向けサイト索引）
  async buildEnd(siteConfig) {
    const srcDir = siteConfig.srcDir
    const files = collectMdFiles(srcDir, srcDir)

    const indexLines: string[] = [
      '# 半導体顧客向け基本設計書',
      '',
      '> 半導体顧客向けの基本設計書サイト。各ドキュメントは【使い方】（記載ルール）／【Template】（空テンプレート）／【Sample】（記入例）の3種で構成される。',
      '> このファイルはビルド時に全ページから自動生成されている。',
      '',
      '## ページ一覧',
      '',
    ]
    const fullParts: string[] = []

    for (const rel of files) {
      const src = fs.readFileSync(path.join(srcDir, rel), 'utf-8')
      const { title, status, body } = parseFrontmatter(src)
      if (!title) continue
      const urlPath = rel.replace(/\\/g, '/').replace(/index\.md$/, '').replace(/\.md$/, '.html')
      const url = SITE_URL + urlPath
      indexLines.push(`- [${title}](${url})${status ? `（状態: ${status}）` : ''}`)
      fullParts.push(`\n\n---\nURL: ${url}\nタイトル: ${title}\n状態: ${status}\n---\n\n${body.trim()}`)
    }

    fs.writeFileSync(path.join(siteConfig.outDir, 'llms.txt'), indexLines.join('\n') + '\n')
    fs.writeFileSync(
      path.join(siteConfig.outDir, 'llms-full.txt'),
      '# 半導体顧客向け基本設計書（全文）' + fullParts.join('') + '\n'
    )
    console.log(`✓ llms.txt / llms-full.txt generated (${files.length} pages)`)
  },

  markdown: {
    // 数式（LaTeX）を有効化
    math: true,
    // 画像の遅延読み込み
    image: { lazyLoading: true },
    // {xxx} 属性記法を無効化。設計書は {機能ID} 等を記入欄のプレースホルダーに使うため、
    // 有効だと見出し末尾の {テーブル名} などが属性とみなされて消える
    attrs: { disable: true },
    config(md) {
      md.use(tabsMarkdownPlugin)
    },
  },

  themeConfig: {
    logo: '/images/logo.png',

    // 章をヘッダーのドロップダウンに、章内の全ページを左サイドバーに配置する（どちらもフォルダから自動生成）
    nav: [
      { text: 'ホーム', link: '/' },
      { text: '🏷️ タグ', link: '/tags' },
      ...CHAPTERS.map(chapterNav),
    ],
    sidebar: Object.fromEntries(
      CHAPTERS.map((ch) => [`/${ch}/`, [{ text: ch, items: sidebarItems(path.join(DOCS_DIR, ch)) }]])
    ),

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '検索', buttonAriaLabel: '検索' },
          modal: {
            noResultsText: '見つかりませんでした',
            resetButtonTitle: 'クリア',
            footer: { selectText: '選択', navigateText: '移動', closeText: '閉じる' },
          },
        },
      },
    },

    outline: { label: '目次', level: [2, 3] },
    lastUpdated: { text: '最終更新', formatOptions: { dateStyle: 'medium' } },
    docFooter: { prev: '前へ', next: '次へ' },
    darkModeSwitchLabel: 'ダークモード切り替え',
    sidebarMenuLabel: 'メニュー',
    returnToTopLabel: 'ページトップへ戻る',
  },

  // Mermaid図をサイトのブランドカラー（インディゴ×アンバー）に統一
  mermaid: {
    theme: 'base',
    themeVariables: {
      primaryColor: '#4051b5',
      primaryTextColor: '#ffffff',
      primaryBorderColor: '#303f9f',
      lineColor: '#e8912d',
      secondaryColor: '#fff3d6',
      secondaryBorderColor: '#ffc120',
      tertiaryColor: '#eef0fb',
      tertiaryBorderColor: '#9fa8da',
      noteBkgColor: '#fff3d6',
      noteBorderColor: '#ffc120',
      actorBkg: '#4051b5',
      actorTextColor: '#ffffff',
      actorBorder: '#303f9f',
      signalColor: '#3c3c43',
      // 白背景上に直接乗るテキストは濃色にする（primaryTextColorの白を継承させない）
      textColor: '#3c3c43',
      signalTextColor: '#3c3c43',
      labelTextColor: '#3c3c43',
      loopTextColor: '#3c3c43',
      noteTextColor: '#3c3c43',
      actorLineColor: '#9fa8da',
      labelBoxBkgColor: '#eef0fb',
      clusterBkg: '#f6f7fd',
      clusterBorder: '#9fa8da',
      edgeLabelBackground: '#fff3d6',
      attributeBackgroundColorOdd: '#f6f7fd',
      attributeBackgroundColorEven: '#ffffff',
    },
  },
})
