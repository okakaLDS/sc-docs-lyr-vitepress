import { withMermaid } from 'vitepress-plugin-mermaid'
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'

export default withMermaid({
  lang: 'ja',
  title: '半導体顧客向け基本設計書',
  description: '半導体顧客向け基本設計書（VitePress版）',
  base: '/sc-docs-lyr-vitepress/',
  head: [['link', { rel: 'icon', href: '/sc-docs-lyr-vitepress/images/favicon.png' }]],

  // Gitのコミット履歴からページ下部に最終更新日を自動表示
  lastUpdated: true,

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
      { text: '📊 進捗', link: '/dashboard' },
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

  mermaid: {},
})
