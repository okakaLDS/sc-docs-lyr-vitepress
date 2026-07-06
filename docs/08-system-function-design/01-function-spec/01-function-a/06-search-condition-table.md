---
title: "検索条件表"
tags:
  - 機能定義書
status: "確定"
function_id: "F001"
---

# 検索条件表

:::: tabs

== 本文

> [!NOTE] このページはVitePress機能のデモを兼ねたサンプルです
> code-group（コードのタブ切り替え）・行ハイライト・差分表示・SQLファイル埋め込みを使っています。

## 4-0. テーブルエイリアス定義

本ページのSQLで使用するテーブルの別名を以下に定義します。以降の表では `A.カラム名` の形式で表記します。

| エイリアス | テーブルID | テーブル名 |
|---|---|---|
| A | TAZSD001 | 受注ヘッダ |
| B | TAZMT010 | 得意先マスタ |
| C | TAZSD002 | 受注明細 |

## 4-1. 検索条件1: 受注番号指定

画面上部の「受注番号」欄に入力して検索ボタンを押下した場合の検索仕様です。

| 区分 | 内容 |
|---|---|
| SELECT | A.JUCHU_NO<br>A.TOKUI_CD<br>B.TOKUI_NAME<br>A.JUCHU_DATE<br>A.STATUS_KBN |
| JOIN | 下表参照 |
| WHERE | A.JUCHU_NO = 画面.受注番号<br>A.DELETE_FLG = '0' |
| ORDER BY | A.JUCHU_NO |

**JOIN定義**

| 結合先 | 結合キー | 種別 | 備考 |
|---|---|---|---|
| B（得意先マスタ） | A.TOKUI_CD = B.TOKUI_CD | INNER | 得意先名の取得用 |

**SQLイメージ**（`<<<` 記法で実SQLファイル `docs/snippets/orders-search.sql` を直接埋め込み。10〜11行目がJOIN部）:

<<< @/snippets/orders-search.sql{10-11 sql}

## 4-2. 検索条件2: 得意先＋期間指定

「得意先コード」と「受注日From/To」を指定して検索した場合の仕様です。
概要表とSQLイメージをタブで切り替えられます（code-group機能）。

::: code-group

```text [概要表]
SELECT   : A.JUCHU_NO, A.TOKUI_CD, B.TOKUI_NAME, A.JUCHU_DATE, A.STATUS_KBN
JOIN     : B（得意先マスタ） INNER  A.TOKUI_CD = B.TOKUI_CD
WHERE    : A.TOKUI_CD = 画面.得意先コード
           A.JUCHU_DATE BETWEEN 画面.受注日From AND 画面.受注日To
           A.DELETE_FLG = '0'
ORDER BY : A.JUCHU_DATE DESC, A.JUCHU_NO
```

```sql [SQLイメージ]
SELECT
    A.JUCHU_NO,
    A.TOKUI_CD,
    B.TOKUI_NAME,
    A.JUCHU_DATE,
    A.STATUS_KBN
FROM TAZSD001 A
INNER JOIN TAZMT010 B
    ON A.TOKUI_CD = B.TOKUI_CD
WHERE A.TOKUI_CD = :tokui_cd
  AND A.JUCHU_DATE BETWEEN :date_from AND :date_to
  AND A.DELETE_FLG = '0'
ORDER BY A.JUCHU_DATE DESC, A.JUCHU_NO
```

:::

## 4-3. 検索条件3: 状態区分指定（仕様変更あり）

状態区分での絞り込み検索です。**行ハイライト**（4行目）と**差分表示**で、
2026-07-06の仕様変更（キャンセル済みを除外）を表現しています。

```sql {4}
SELECT
    A.JUCHU_NO,
    A.STATUS_KBN,
    A.JUCHU_DATE    -- 並び替えキーのため必ず取得すること
FROM TAZSD001 A
WHERE A.STATUS_KBN = :status_kbn -- [!code --]
WHERE A.STATUS_KBN = :status_kbn -- [!code ++]
  AND A.STATUS_KBN <> '9'        -- キャンセル済みを除外 -- [!code ++]
  AND A.DELETE_FLG = '0'
ORDER BY A.JUCHU_DATE DESC
```

> [!IMPORTANT] 状態区分 '9'（キャンセル）の扱い
> 2026-07-06の仕様変更により、状態区分指定の検索でも**キャンセル済みデータは常に除外**します。
> キャンセルデータを参照したい場合は専用の照会画面（今後作成）を使用してください。

> [!CAUTION] 性能に関する注意
> `TAZSD001` は大量データが想定されるため、`JUCHU_DATE` 単独での全期間検索は禁止します。
> 期間指定は最大1年間に制限してください（画面側でチェック）。

== 改定履歴

| 更新日 | 更新者 | 更新内容 |
|---|---|---|
| 2026-06-21 | 岡洋介 | 初版作成（スタブ） |
| 2026-07-06 | 岡洋介 | サンプル内容を作成（検索条件3件、テーブルエイリアス定義） |
| 2026-07-06 | 岡洋介 | 検索条件3にキャンセル除外の仕様変更を反映 |

::::
