# 半導体顧客向け基本設計書サイト（VitePress版）

VitePressで構築した基本設計書サイト。Cloudflare Pages + Access（メールOTP認証）で
許可された閲覧者にのみ公開する。

- 公開URL: https://sc-docs-lyr-vitepress.pages.dev/ （要認証）
- リポジトリ: https://github.com/okakaLDS/sc-docs-lyr-vitepress

## 運用フロー

```
ローカルで docs/ 配下のMarkdownを編集
  → git add / commit / push
  → GitHub Actions が自動ビルド
  → Cloudflare Pages に自動デプロイ（約1分）
```

pushする以外の操作は不要。認証セッションはデプロイの影響を受けない。

## ローカルプレビュー

```bash
npm install
```

```bash
npm run docs:dev
```

http://localhost:5173/ で確認（保存すると自動リロード）。

## 閲覧者の管理（Cloudflare Access）

- 追加/削除: Zero Trustダッシュボード → Access → Applications →
  本アプリのポリシー（Include: Emails）を編集
- 即時遮断: My Team → Users → 対象ユーザーのセッションを Revoke
- セッション期間: 1ヶ月（Applications → Additional settings → Session Duration）
- 無料枠: 50ユーザーまで

## 構成メモ

| 要素 | 実現方法 |
|---|---|
| ドキュメント構成 | 2026-10-05 KC承認済み構成（1ドキュメント＝1フォルダ、【使い方】／【Template】／【Sample】）。原本はSVN `20261005_KC承認済み` |
| ヘッダーメニュー／サイドバー | config.mts がフォルダ構成から自動生成（章＝ドロップダウン、章内の全ページ＝サイドバー） |
| 本文/改定履歴タブ | vitepress-plugin-tabs（`:::: tabs` / `== タブ名`）。現行ページは未使用 |
| Mermaid図解 | vitepress-plugin-mermaid（ブランドカラーは config.mts の themeVariables） |
| statusバッジ自動表示 | front matter の `status:` 等を `theme/StatusBadge.vue` が表示 |
| タグ一覧（/tags） | `docs/pages.data.ts`（データローダー）で全ページのfront matterを自動集計 |
| llms.txt / llms-full.txt | config.mts の `buildEnd` フックでビルド時に自動生成 |
| 数式 | `markdown: { math: true }`（markdown-it-mathjax3） |
| 最終更新日 | `lastUpdated: true`（Gitコミット履歴から自動表示） |

## ページ作成ルール（要点）

- front matter に `title` / `tags` / `status` を必ず書く（statusはバッジ・タグ一覧に反映される）
- 集計対象から外すページは `exclude_from_dashboard: true` を付ける
- ページを追加してもメニュー・サイドバーは自動で反映される（config.mts の手修正は不要）。表示順は【使い方】→【Template】→【Sample】→その他（数字は自然順）
- **ファイル名の接頭辞は全角【】を使う**。VitePress は `[英数字]` を含むファイル名を動的ルートとして扱うため、原本の `[Template]` 等の半角は使えない
- `{xxx}` 属性記法は無効化している（`{機能ID}` 等のプレースホルダーが見出しから消えるため）
- MermaidのER図で複合キーは `PK, FK` と書く（`PK_FK` はSyntax errorになる）

## デプロイの仕組み

- `.github/workflows/deploy.yml` が main への push で起動し、
  `cloudflare/wrangler-action` で `docs/.vitepress/dist` をアップロードする
- 必要なGitHub Secrets: `CLOUDFLARE_API_TOKEN`（権限: Cloudflare Pages:Edit）、`CLOUDFLARE_ACCOUNT_ID`
- 手動デプロイする場合: `npx wrangler pages deploy docs/.vitepress/dist --project-name=sc-docs-lyr-vitepress --branch=main`
