---
title: "システム機能一覧"
tags:
  - 管理台帳
status: "レビュー中"
---

<script setup>
import { ref, computed } from 'vue'

const keyword = ref('')
const statusFilter = ref('すべて')

const rows = [
  { id: 'F001', name: '受注登録', category: '受注', status: '確定', summary: '受注情報の新規登録・修正・キャンセル' },
  { id: 'F002', name: '受注一覧照会', category: '受注', status: 'レビュー中', summary: '受注データの検索・一覧表示' },
  { id: 'F003', name: '出荷指示', category: '出荷', status: 'ドラフト', summary: '受注に対する出荷指示の作成' },
  { id: 'F004', name: '出荷実績登録', category: '出荷', status: 'ドラフト', summary: '出荷実績の登録とステータス更新' },
  { id: 'F005', name: '請求データ作成', category: '請求', status: '未着手', summary: '月次請求データの一括作成バッチ' },
  { id: 'F006', name: '得意先マスタ保守', category: 'マスタ', status: '確定', summary: '得意先マスタのメンテナンス画面' },
  { id: 'F007', name: '品目マスタ保守', category: 'マスタ', status: 'レビュー中', summary: '品目マスタのメンテナンス画面' },
]

const statuses = ['すべて', '確定', 'レビュー中', 'ドラフト', '未着手']

const filtered = computed(() =>
  rows.filter(r =>
    (statusFilter.value === 'すべて' || r.status === statusFilter.value) &&
    (keyword.value === '' ||
      r.id.toLowerCase().includes(keyword.value.toLowerCase()) ||
      r.name.includes(keyword.value) ||
      r.summary.includes(keyword.value))
  )
)

const badgeClass = s =>
  s === '確定' ? 'fn-badge ok' : s === 'レビュー中' ? 'fn-badge warn' : 'fn-badge draft'
</script>

<style scoped>
.fn-toolbar { display: flex; gap: 12px; margin: 16px 0; flex-wrap: wrap; }
.fn-toolbar input, .fn-toolbar select {
  border: 1px solid var(--vp-c-divider); border-radius: 6px;
  padding: 6px 12px; background: var(--vp-c-bg); color: var(--vp-c-text-1);
}
.fn-toolbar input:focus, .fn-toolbar select:focus { border-color: var(--vp-c-brand-1); outline: none; }
.fn-badge { padding: 2px 10px; border-radius: 10px; font-size: 12px; font-weight: 600; white-space: nowrap; }
.fn-badge.ok { background: var(--vp-c-green-soft); color: var(--vp-c-green-1); }
.fn-badge.warn { background: var(--vp-c-yellow-soft); color: var(--vp-c-yellow-1); }
.fn-badge.draft { background: var(--vp-c-default-soft); color: var(--vp-c-text-2); }
.fn-count { color: var(--vp-c-text-2); font-size: 13px; align-self: center; }
</style>

# システム機能一覧

:::: tabs

== 本文

> [!NOTE] このページはVitePress機能のデモを兼ねたサンプルです
> Markdown内にVueコンポーネントを直接書き、**キーワード検索＋状態フィルタ付きの機能一覧表**にしています。
> データはページ内のJavaScriptオブジェクトです（将来的には外部JSONやAPIから読むこともできます）。

各機能には機能IDを付与し、[機能定義書](../08-system-function-design/01-function-spec/index.md)の
機能フォルダと1対1で対応させます。機能を追加した場合は、この表の行と
`08-system-function-design/01-function-spec/` 配下の機能フォルダを両方追加してください。

<div class="fn-toolbar">
  <input v-model="keyword" placeholder="機能ID・機能名・概要で絞り込み" />
  <select v-model="statusFilter">
    <option v-for="s in statuses" :key="s">{{ s }}</option>
  </select>
  <span class="fn-count">{{ filtered.length }} / {{ rows.length }} 件</span>
</div>

<table>
  <thead>
    <tr><th>機能ID</th><th>機能名</th><th>分類</th><th>状態</th><th>概要</th></tr>
  </thead>
  <tbody>
    <tr v-for="r in filtered" :key="r.id">
      <td><a href="./../08-system-function-design/01-function-spec/01-function-a/01-cover.html">{{ r.id }}</a></td>
      <td>{{ r.name }}</td>
      <td>{{ r.category }}</td>
      <td><span :class="badgeClass(r.status)">{{ r.status }}</span></td>
      <td>{{ r.summary }}</td>
    </tr>
    <tr v-if="filtered.length === 0">
      <td colspan="5">該当する機能がありません</td>
    </tr>
  </tbody>
</table>

> [!TIP]
> 機能IDのリンク先は現在すべて機能A（F001）のサンプルページです。機能ごとのフォルダを増やしたら、行ごとに正しいリンクへ差し替えてください。

== 改定履歴

| 更新日 | 更新者 | 更新内容 |
|---|---|---|
| 2026-06-21 | 岡洋介 | 初版作成（スタブ） |
| 2026-07-06 | 岡洋介 | サンプル機能7件を登録、検索・フィルタ機能付きの表に変更 |

::::
