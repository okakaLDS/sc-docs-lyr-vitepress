---
layout: home

hero:
  name: "半導体顧客向け基本設計書"
  text: "設計書サイトのサンプル"
  tagline: VitePress版 — Markdownで書き、pushで公開し、AIが読める設計書
  image:
    src: /images/logo.png
    alt: サイトロゴ
  actions:
    - theme: brand
      text: 章の構成を見る
      link: '#章の構成'
    - theme: alt
      text: 機能定義書サンプル（F001）
      link: /08-system-function-design/01-function-spec/01-function-a/01-cover

features:
  - icon: 📋
    title: システム化の要件・基本方針
    details: 背景・目的、開発方針
    link: /02-system-requirements/01-background-purpose
  - icon: 🏢
    title: 業務設計書
    details: 業務フロー、ビジネスルール、用語集
    link: /03-business-design/01-business-flow
  - icon: 🧩
    title: 共通機能設計書
    details: 共通機能一覧、処理概要
    link: /04-common-function-design/01-common-function-list
  - icon: 🗺️
    title: システム設計書（全体）
    details: 関連図、フロー、CRUD表、状態遷移図 等
    link: /05-system-design-overall/01-system-relation-diagram
  - icon: 📚
    title: システム設計書（一覧、管理台帳）
    details: 機能/画面/帳票/ファイル/IF/DB一覧、管理台帳
    link: /06-system-design-lists/01-system-function-list
  - icon: 🗄️
    title: データベース・ファイル設計書
    details: DB/ファイルレイアウト、ER図
    link: /07-database-file-design/01-db-layout
  - icon: ⚙️
    title: システム機能設計書
    details: 機能定義書（機能ごとにフォルダ分けで作成）
    link: /08-system-function-design/01-function-spec/
  - icon: 🕐
    title: 運用設計・インフラ設計
    details: 運用方針、タイムチャート、機器構成
    link: /09-operation-design/01-operation-policy
---

## 章の構成 {#章の構成}

| 章 | 内容 |
|---|---|
| [1. 表紙](01-cover/index.md) | |
| [2. システム化の要件・基本方針](02-system-requirements/01-background-purpose.md) | 背景・目的、開発方針 |
| [3. 業務設計書](03-business-design/01-business-flow.md) | 業務フロー、ビジネスルール、用語集 |
| [4. 共通機能設計書](04-common-function-design/01-common-function-list.md) | 共通機能一覧、処理概要 |
| [5. システム設計書（全体）](05-system-design-overall/01-system-relation-diagram.md) | 関連図、フロー、マトリクス、CRUD表、状態遷移図 等 |
| [6. システム設計書（一覧、管理台帳）](06-system-design-lists/01-system-function-list.md) | 機能/画面/帳票/ファイル/IF/DB一覧、管理台帳 |
| [7. データベース・ファイル設計書](07-database-file-design/01-db-layout.md) | DB/ファイルレイアウト、ER図 |
| [8. システム機能設計書](08-system-function-design/01-function-spec/index.md) | 機能定義書（機能ごとにフォルダを分けて作成） |
| [9. 運用設計](09-operation-design/01-operation-policy.md) | 運用方針、タイムチャート |
| [10. インフラ設計](10-infra-design/01-equipment-configuration.md) | 機器構成 |

> [!NOTE] このサイトについて
> このサイトはVitePressの機能を試すための**サンプルサイト**です。
> 一部のページにはVitePress独自機能のデモを兼ねたサンプル内容が入っています。

**改定履歴**

| 更新日 | 更新者 | 更新内容 |
|---|---|---|
| 2026-06-21 | 岡洋介 | 初版作成（土台のみ） |
| 2026-06-21 | 岡洋介 | 章立て構成を反映（全ページスタブ作成） |
| 2026-06-21 | 岡洋介 | 機能定義書を機能ごとのフォルダ構成に変更 |
| 2026-07-06 | 岡洋介 | VitePress版として移植、ヒーローレイアウト化 |
