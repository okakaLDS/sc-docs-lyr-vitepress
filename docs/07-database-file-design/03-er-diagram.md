---
title: "DB関連図（ER図）"
tags:
  - DB・ファイル設計
status: "ドラフト"
---

# DB関連図（ER図）

:::: tabs

== 本文

> [!NOTE] このページはVitePress機能のデモを兼ねたサンプルです
> MermaidのER図をテキストで管理しています。カラム追加・リレーション変更がGitの差分で追跡できます。

## 7-1. 受注まわりのER図

```mermaid
erDiagram
    TAZMT010 ||--o{ TAZSD001 : "得意先が受注を持つ"
    TAZSD001 ||--|{ TAZSD002 : "受注が明細を持つ"
    TAZMT020 ||--o{ TAZSD002 : "品目が明細で参照される"
    TAZSD001 ||--o{ TAZSD003 : "受注が出荷指示を持つ"

    TAZMT010 {
        string TOKUI_CD PK "得意先コード"
        string TOKUI_NAME "得意先名"
        string YOSHIN_KBN "与信区分"
    }
    TAZSD001 {
        string JUCHU_NO PK "受注番号"
        string TOKUI_CD FK "得意先コード"
        date JUCHU_DATE "受注日"
        string STATUS_KBN "状態区分"
        string DELETE_FLG "削除フラグ"
    }
    TAZSD002 {
        string JUCHU_NO PK, FK "受注番号"
        int MEISAI_NO PK "明細番号"
        string HINMOKU_CD FK "品目コード"
        int SURYO "数量"
    }
    TAZMT020 {
        string HINMOKU_CD PK "品目コード"
        string HINMOKU_NAME "品目名"
    }
    TAZSD003 {
        string SHUKKA_NO PK "出荷指示番号"
        string JUCHU_NO FK "受注番号"
        date SHUKKA_DATE "出荷予定日"
    }
```

> [!TIP] テーブル定義の詳細
> 各テーブルのカラム定義・型・制約は [DBレイアウト](./01-db-layout) に記載します（このER図は関連の全体像のみ）。

== 改定履歴

| 更新日 | 更新者 | 更新内容 |
|---|---|---|
| 2026-06-21 | 岡洋介 | 初版作成（スタブ） |
| 2026-07-06 | 岡洋介 | 受注まわり5テーブルのER図サンプルを作成 |

::::
