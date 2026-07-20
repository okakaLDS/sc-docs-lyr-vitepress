---
title: "画面設計"
tags:
  - 機能定義書
status: "レビュー中"
function_id: "F001"
---

<script setup>
import { ref, computed } from 'vue'

const tokuiList = [
  { cd: 'T001', name: '山田製作所' },
  { cd: 'T002', name: '佐藤電子工業' },
  { cd: 'T003', name: '鈴木半導体' },
]
const hinmokuList = [
  { cd: 'H001', name: 'ウェハ基板 6インチ', tanka: 12000 },
  { cd: 'H002', name: 'ウェハ基板 8インチ', tanka: 18000 },
  { cd: 'H003', name: '検査治具セット', tanka: 45000 },
]

const tokuiCd = ref('')
const juchuDate = ref('')
const meisai = ref([{ hinmoku: '', suryo: 1 }])
const message = ref(null)

const addRow = () => meisai.value.push({ hinmoku: '', suryo: 1 })
const delRow = i => meisai.value.splice(i, 1)

const total = computed(() =>
  meisai.value.reduce((sum, m) => {
    const h = hinmokuList.find(x => x.cd === m.hinmoku)
    return sum + (h ? h.tanka * (m.suryo || 0) : 0)
  }, 0)
)

const register = () => {
  if (!tokuiCd.value) { message.value = { type: 'err', text: 'E001: 得意先を選択してください' }; return }
  if (!juchuDate.value) { message.value = { type: 'err', text: 'E002: 受注日を入力してください' }; return }
  if (meisai.value.some(m => !m.hinmoku)) { message.value = { type: 'err', text: 'E003: 品目が未選択の明細行があります' }; return }
  if (meisai.value.some(m => m.suryo < 1 || m.suryo > 9999)) { message.value = { type: 'err', text: 'E004: 数量は1〜9999で入力してください' }; return }
  message.value = { type: 'ok', text: `受注番号 J2026-00123 で登録しました（合計 ¥${total.value.toLocaleString()}）` }
}
const clearForm = () => {
  tokuiCd.value = ''; juchuDate.value = ''; meisai.value = [{ hinmoku: '', suryo: 1 }]; message.value = null
}
</script>

<style scoped>
.mock {
  border: 2px solid var(--vp-c-brand-1); border-radius: 10px;
  margin: 16px 0; overflow: hidden; background: var(--vp-c-bg);
}
.mock-title {
  background: var(--vp-c-brand-1); color: #fff; padding: 8px 16px;
  font-weight: 600; font-size: 14px;
}
.mock-body { padding: 16px; }
.mock-row { display: flex; gap: 12px; align-items: center; margin-bottom: 12px; flex-wrap: wrap; }
.mock-row label { width: 90px; font-size: 13px; color: var(--vp-c-text-2); }
.mock input, .mock select {
  border: 1px solid var(--vp-c-divider); border-radius: 5px; padding: 5px 10px;
  background: var(--vp-c-bg); color: var(--vp-c-text-1); font-size: 14px;
}
.mock input:focus, .mock select:focus { border-color: var(--vp-c-brand-1); outline: none; }
.mock table { width: 100%; border-collapse: collapse; margin: 8px 0; }
.mock th, .mock td { border: 1px solid var(--vp-c-divider); padding: 6px 10px; font-size: 13px; }
.mock th { background: var(--vp-c-bg-soft); }
.mock-btns { display: flex; gap: 8px; margin-top: 12px; }
.mock-btn {
  padding: 6px 20px; border-radius: 6px; font-size: 14px; cursor: pointer; border: 1px solid transparent;
}
.mock-btn.primary { background: var(--vp-c-brand-1); color: #fff; }
.mock-btn.primary:hover { background: var(--vp-c-brand-2); }
.mock-btn.sub { background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); border-color: var(--vp-c-divider); }
.mock-btn.small { padding: 2px 10px; font-size: 12px; }
.mock-msg { margin-top: 12px; padding: 8px 14px; border-radius: 6px; font-size: 13px; font-weight: 600; }
.mock-msg.err { background: var(--vp-c-red-soft); color: var(--vp-c-red-1); }
.mock-msg.ok { background: var(--vp-c-green-soft); color: var(--vp-c-green-1); }
.mock-total { text-align: right; font-weight: 700; margin-top: 4px; }
</style>

# 画面設計

:::: tabs

== 本文

> [!NOTE] このページはVitePress機能のデモを兼ねたサンプルです
> 画面イメージを静止画ではなく、**実際に操作できるVue製の画面モック**として埋め込んでいます。
> 入力チェック（E001〜E004）の挙動もこのページ上でそのまま確認できます。

## 2-1. 画面レイアウト（動くモック）

下のモックは実際に操作できます。未入力のまま「登録」を押すとエラーメッセージの動きも確認できます。

<div class="mock">
  <div class="mock-title">受注登録（F001） — SCR-F001-01</div>
  <div class="mock-body">
    <div class="mock-row">
      <label>得意先 *</label>
      <select v-model="tokuiCd">
        <option value="">（選択してください）</option>
        <option v-for="t in tokuiList" :key="t.cd" :value="t.cd">{{ t.cd }}: {{ t.name }}</option>
      </select>
    </div>
    <div class="mock-row">
      <label>受注日 *</label>
      <input type="date" v-model="juchuDate" />
    </div>
    <table>
      <thead>
        <tr><th>#</th><th>品目 *</th><th>数量 *</th><th>単価</th><th>金額</th><th></th></tr>
      </thead>
      <tbody>
        <tr v-for="(m, i) in meisai" :key="i">
          <td>{{ i + 1 }}</td>
          <td>
            <select v-model="m.hinmoku">
              <option value="">（選択）</option>
              <option v-for="h in hinmokuList" :key="h.cd" :value="h.cd">{{ h.name }}</option>
            </select>
          </td>
          <td><input type="number" v-model.number="m.suryo" min="1" max="9999" style="width:80px" /></td>
          <td>{{ hinmokuList.find(h => h.cd === m.hinmoku)?.tanka.toLocaleString() ?? '-' }}</td>
          <td>{{ m.hinmoku ? (hinmokuList.find(h => h.cd === m.hinmoku).tanka * (m.suryo || 0)).toLocaleString() : '-' }}</td>
          <td><button class="mock-btn sub small" @click="delRow(i)" :disabled="meisai.length === 1">削除</button></td>
        </tr>
      </tbody>
    </table>
    <button class="mock-btn sub small" @click="addRow">＋ 明細行を追加</button>
    <div class="mock-total">合計金額: ¥{{ total.toLocaleString() }}</div>
    <div class="mock-btns">
      <button class="mock-btn primary" @click="register">登録</button>
      <button class="mock-btn sub" @click="clearForm">クリア</button>
    </div>
    <div v-if="message" class="mock-msg" :class="message.type">{{ message.text }}</div>
  </div>
</div>

## 2-2. 画面項目定義

| No | 項目名 | 種別 | 必須 | 桁数/範囲 | 備考 |
|---|---|---|---|---|---|
| 1 | 得意先 | プルダウン | ○ | - | 得意先マスタ（TAZMT010）から取得 |
| 2 | 受注日 | 日付 | ○ | YYYY-MM-DD | 未来日は警告（W001） |
| 3 | 品目（明細） | プルダウン | ○ | - | 品目マスタ（TAZMT020）から取得 |
| 4 | 数量（明細） | 数値 | ○ | 1〜9999 | 範囲外はE004 |
| 5 | 単価（明細） | 表示のみ | - | - | 品目マスタの単価を自動表示 |
| 6 | 金額（明細） | 表示のみ | - | - | 単価×数量を自動計算 |
| 7 | 合計金額 | 表示のみ | - | - | 明細金額の合計を自動計算 |

## 2-3. メッセージ定義

| ID | 種別 | メッセージ | 発生条件 |
|---|---|---|---|
| E001 | エラー | 得意先を選択してください | 得意先未選択で登録押下 |
| E002 | エラー | 受注日を入力してください | 受注日未入力で登録押下 |
| E003 | エラー | 品目が未選択の明細行があります | 明細に品目未選択行あり |
| E004 | エラー | 数量は1〜9999で入力してください | 数量が範囲外 |
| W001 | 警告 | 受注日が未来日です。よろしいですか？ | 受注日 > システム日付（モック未実装） |

== 改定履歴

| 更新日 | 更新者 | 更新内容 |
|---|---|---|
| 2026-06-21 | 岡洋介 | 初版作成（スタブ） |
| 2026-07-06 | 岡洋介 | 動く画面モック・項目定義・メッセージ定義のサンプルを作成 |

::::
