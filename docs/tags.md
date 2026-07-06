---
title: "タグ一覧"
exclude_from_dashboard: true
---

<script setup>
import { ref, computed } from 'vue'
import { data as pages } from './pages.data.ts'
import { withBase } from 'vitepress'

const selected = ref(null)

const tagCounts = computed(() => {
  const m = new Map()
  for (const p of pages) for (const t of p.tags) m.set(t, (m.get(t) ?? 0) + 1)
  return [...m.entries()].sort((a, b) => b[1] - a[1])
})

const tagged = computed(() =>
  selected.value ? pages.filter(p => p.tags.includes(selected.value)) : []
)
</script>

<style scoped>
.tag-cloud { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0; }
.tag-btn {
  padding: 5px 14px; border-radius: 16px; font-size: 14px; cursor: pointer;
  background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1);
  border: 1px solid transparent; transition: border-color .2s;
}
.tag-btn:hover { border-color: var(--vp-c-brand-1); }
.tag-btn.active {
  background: var(--vp-c-brand-1); color: white;
}
.tag-btn .cnt { opacity: .7; font-size: 12px; margin-left: 4px; }
</style>

# タグ一覧

> [!NOTE] このページは自動生成です
> 全ページのfront matter（`tags:`）をビルド時に自動集計しています。
> mkdocs版のtagsプラグイン相当の機能を、VitePressのデータローダーで自作したものです。

タグをクリックすると、該当ページの一覧が表示されます。

<div class="tag-cloud">
  <button v-for="[tag, cnt] in tagCounts" :key="tag" class="tag-btn" :class="{ active: selected === tag }" @click="selected = selected === tag ? null : tag">
    {{ tag }}<span class="cnt">({{ cnt }})</span>
  </button>
</div>

<template v-if="selected">

## 「{{ selected }}」のページ <Badge type="info" :text="`${tagged.length}件`" />

<ul>
  <li v-for="p in tagged" :key="p.url">
    <a :href="withBase(p.url)">{{ p.title }}</a>
    <Badge type="info" :text="p.status" />
  </li>
</ul>

</template>
<template v-else>

*（タグ未選択）*

</template>
