<script setup lang="ts">
// front matter の status / function_id / tags をページ先頭にバッジ表示する
import { computed } from 'vue'
import { useData } from 'vitepress'

const { frontmatter } = useData()

const badgeType = computed(() => {
  const s = frontmatter.value.status ?? ''
  if (s.includes('確定') || s.includes('完了') || s.includes('公開')) return 'tip'
  if (s.includes('レビュー') || s.includes('検討')) return 'warning'
  return 'danger' // 未着手・ドラフトなど
})
</script>

<template>
  <div v-if="frontmatter.status || frontmatter.function_id" class="status-badges">
    <Badge v-if="frontmatter.status" :type="badgeType" :text="`状態: ${frontmatter.status}`" />
    <Badge v-if="frontmatter.function_id" type="info" :text="`機能ID: ${frontmatter.function_id}`" />
    <Badge v-for="tag in frontmatter.tags ?? []" :key="tag" type="info" :text="tag" />
  </div>
</template>

<style scoped>
.status-badges {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
</style>
