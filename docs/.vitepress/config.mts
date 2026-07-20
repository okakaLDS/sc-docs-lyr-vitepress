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
      '> 半導体顧客向けの基本設計書サイト。各ページは「本文」と「改定履歴」のタブで構成される。',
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
    config(md) {
      md.use(tabsMarkdownPlugin)
    },
  },

  themeConfig: {
    logo: '/images/logo.png',

    // サイドバーは使わず、章をヘッダーのドロップダウンメニューに配置する
    nav: [
      { text: 'ホーム', link: '/' },
      { text: '🏷️ タグ', link: '/tags' },
      { text: '表紙', link: '/01-cover/' },
      {
        text: '要件・方針',
        items: [
          { text: '背景・目的', link: '/02-system-requirements/01-background-purpose' },
          { text: '開発方針', link: '/02-system-requirements/02-development-policy' },
        ],
      },
      {
        text: '業務設計',
        items: [
          { text: '業務フロー', link: '/03-business-design/01-business-flow' },
          { text: 'ビジネスルール', link: '/03-business-design/02-business-rules' },
          { text: '用語集', link: '/03-business-design/03-glossary' },
        ],
      },
      {
        text: '共通機能',
        items: [
          { text: '共通機能一覧', link: '/04-common-function-design/01-common-function-list' },
          { text: '共通機能処理概要', link: '/04-common-function-design/02-common-function-overview' },
        ],
      },
      {
        text: '全体設計',
        items: [
          { text: 'システム関連図', link: '/05-system-design-overall/01-system-relation-diagram' },
          { text: '運用フロー概要', link: '/05-system-design-overall/02-operation-flow-overview' },
          { text: 'システムフロー・データフロー', link: '/05-system-design-overall/03-system-flow-dataflow' },
          { text: '排他制御マトリクス', link: '/05-system-design-overall/04-exclusive-control-matrix' },
          { text: 'CRUD表', link: '/05-system-design-overall/05-crud-table' },
          { text: '状態遷移図', link: '/05-system-design-overall/06-state-transition-diagram' },
          { text: 'メニュー構成表', link: '/05-system-design-overall/07-menu-structure-table' },
          { text: 'ユーザーグループ・権限', link: '/05-system-design-overall/08-user-group-permissions' },
          { text: '標準設計', link: '/05-system-design-overall/09-standard-design' },
        ],
      },
      {
        text: '一覧・台帳',
        items: [
          {
            text: '一覧',
            items: [
              { text: 'システム機能一覧', link: '/06-system-design-lists/01-system-function-list' },
              { text: '画面一覧', link: '/06-system-design-lists/02-screen-list' },
              { text: '帳票一覧', link: '/06-system-design-lists/03-report-list' },
              { text: 'ファイル一覧', link: '/06-system-design-lists/04-file-list' },
              { text: 'IF一覧', link: '/06-system-design-lists/05-interface-list' },
              { text: 'DB一覧', link: '/06-system-design-lists/06-database-list' },
              { text: 'レスポンス一覧', link: '/06-system-design-lists/08-response-list' },
            ],
          },
          {
            text: 'システム環境設定・管理台帳',
            items: [
              { text: '採番一覧', link: '/06-system-design-lists/07-system-env-config-ledger/01-numbering-list' },
              { text: '汎用コードマスタ項目', link: '/06-system-design-lists/07-system-env-config-ledger/02-general-code-master-items' },
            ],
          },
        ],
      },
      {
        text: 'DB・ファイル',
        items: [
          { text: 'DBレイアウト', link: '/07-database-file-design/01-db-layout' },
          { text: 'ファイルレイアウト', link: '/07-database-file-design/02-file-layout' },
          { text: 'ER図', link: '/07-database-file-design/03-er-diagram' },
        ],
      },
      {
        text: '機能設計',
        items: [
          { text: '機能定義書（一覧）', link: '/08-system-function-design/01-function-spec/' },
          {
            text: '機能A',
            items: [
              { text: '表紙', link: '/08-system-function-design/01-function-spec/01-function-a/01-cover' },
              { text: '画面設計', link: '/08-system-function-design/01-function-spec/01-function-a/02-screen-design' },
              { text: 'チェック処理概要', link: '/08-system-function-design/01-function-spec/01-function-a/03-check-process-overview' },
              { text: 'ファイル出力仕様', link: '/08-system-function-design/01-function-spec/01-function-a/04-file-output-spec' },
              { text: '更新条件表', link: '/08-system-function-design/01-function-spec/01-function-a/05-update-condition-table' },
              { text: '検索条件表', link: '/08-system-function-design/01-function-spec/01-function-a/06-search-condition-table' },
            ],
          },
        ],
      },
      {
        text: '運用・インフラ',
        items: [
          { text: '運用方針', link: '/09-operation-design/01-operation-policy' },
          { text: 'タイムチャート', link: '/09-operation-design/02-time-chart' },
          { text: '機器構成', link: '/10-infra-design/01-equipment-configuration' },
        ],
      },
    ],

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
