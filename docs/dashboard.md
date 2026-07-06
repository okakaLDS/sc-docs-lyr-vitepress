---
title: "進捗ダッシュボード"
exclude_from_dashboard: true
---

<script setup>
import { ref, computed } from 'vue'
import { data as pages } from './pages.data.ts'
import { withBase } from 'vitepress'

const STATUS_ORDER = ['確定', 'レビュー中', 'ドラフト', '未着手', '未設定']

const selected = ref('すべて')

const counts = computed(() => {
  const c = {}
  for (const p of pages) c[p.status] = (c[p.status] ?? 0) + 1
  return c
})

const statuses = computed(() =>
  [...new Set(pages.map(p => p.status))].sort(
    (a, b) => STATUS_ORDER.indexOf(a) - STATUS_ORDER.indexOf(b)
  )
)

const filtered = computed(() =>
  selected.value === 'すべて' ? pages : pages.filter(p => p.status === selected.value)
)

const progress = computed(() => {
  const done = counts.value['確定'] ?? 0
  return Math.round((done / pages.length) * 100)
})

const statusClass = s =>
  s === '確定' ? 'ok' : s === 'レビュー中' || s === '構成検討中' ? 'warn' : s === 'ドラフト' ? 'draft' : 'todo'
</script>

<style scoped>
.dash-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin: 20px 0; }
.dash-card {
  border: 1px solid var(--vp-c-divider); border-radius: 10px; padding: 14px 16px;
  cursor: pointer; transition: border-color .2s, transform .1s; background: var(--vp-c-bg-soft);
}
.dash-card:hover { border-color: var(--vp-c-brand-1); }
.dash-card.active { border-color: var(--vp-c-brand-1); box-shadow: 0 0 0 1px var(--vp-c-brand-1); }
.dash-card .num { font-size: 28px; font-weight: 700; line-height: 1.2; }
.dash-card .label { font-size: 13px; color: var(--vp-c-text-2); }
.dash-card.ok .num { color: var(--vp-c-green-1); }
.dash-card.warn .num { color: var(--vp-c-yellow-1); }
.dash-card.draft .num { color: var(--vp-c-text-2); }
.dash-card.todo .num { color: var(--vp-c-red-1); }

.progress-wrap { margin: 8px 0 24px; }
.progress-bar {
  height: 10px; border-radius: 5px; background: var(--vp-c-default-soft); overflow: hidden;
}
.progress-bar > div {
  height: 100%; border-radius: 5px;
  background: linear-gradient(35deg, rgba(255,138,140,.93), rgba(255,193,32,.9));
  transition: width .3s;
}
.progress-label { font-size: 13px; color: var(--vp-c-text-2); margin-top: 4px; }

.st-badge { padding: 2px 10px; border-radius: 10px; font-size: 12px; font-weight: 600; white-space: nowrap; }
.st-badge.ok { background: var(--vp-c-green-soft); color: var(--vp-c-green-1); }
.st-badge.warn { background: var(--vp-c-yellow-soft); color: var(--vp-c-yellow-1); }
.st-badge.draft { background: var(--vp-c-default-soft); color: var(--vp-c-text-2); }
.st-badge.todo { background: var(--vp-c-red-soft); color: var(--vp-c-red-1); }
.tag-chip { display: inline-block; padding: 1px 8px; margin-right: 4px; border-radius: 8px; font-size: 12px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); }
</style>

# 進捗ダッシュボード

> [!NOTE] このページは自動生成です
> 全ページのfront matter（`status:`）をビルド時に自動集計しています（VitePressのデータローダー機能）。
> 各ページのfront matterを更新してビルドするだけで、このダッシュボードも自動で最新になります。

## 全体進捗

<div class="progress-wrap">
  <div class="progress-bar"><div :style="{ width: progress + '%' }"></div></div>
  <div class="progress-label">確定 {{ counts['確定'] ?? 0 }} / 全{{ pages.length }}ページ（{{ progress }}%）</div>
</div>

## ステータス別ページ数

カードをクリックすると下の一覧が絞り込まれます。

<div class="dash-cards">
  <div class="dash-card" :class="{ active: selected === 'すべて' }" @click="selected = 'すべて'">
    <div class="num">{{ pages.length }}</div>
    <div class="label">すべて</div>
  </div>
  <div v-for="s in statuses" :key="s" class="dash-card" :class="[statusClass(s), { active: selected === s }]" @click="selected = s">
    <div class="num">{{ counts[s] }}</div>
    <div class="label">{{ s }}</div>
  </div>
</div>

## ページ一覧 <Badge type="info" :text="`${filtered.length}件`" />

<table>
  <thead>
    <tr><th>ページ</th><th>状態</th><th>タグ</th><th>機能ID</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in filtered" :key="p.url">
      <td><a :href="withBase(p.url)">{{ p.title }}</a></td>
      <td><span class="st-badge" :class="statusClass(p.status)">{{ p.status }}</span></td>
      <td><span v-for="t in p.tags" :key="t" class="tag-chip">{{ t }}</span></td>
      <td>{{ p.functionId ?? '' }}</td>
    </tr>
  </tbody>
</table>
