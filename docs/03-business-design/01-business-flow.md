---
title: "業務フロー"
tags:
  - 業務設計
status: "レビュー中"
---

# 業務フロー

:::: tabs

== 本文

> [!NOTE] このページはVitePress機能のデモを兼ねたサンプルです
> Mermaidのフローチャート・シーケンス図と、GitHub風アラート（NOTE/WARNING）を使っています。

## 3-1. 受注〜出荷の業務フロー

```mermaid
flowchart LR
    subgraph 営業部門
        A[受注受付] --> B{与信チェック}
    end
    subgraph 出荷部門
        C[出荷指示] --> D[ピッキング]
        D --> E[出荷実績登録]
    end
    subgraph 経理部門
        F[請求データ作成] --> G[請求書発行]
    end
    B -- OK --> C
    B -- NG --> H[営業へ差し戻し]
    E --> F
```

> [!WARNING] 与信NGの場合の運用
> 与信チェックNGとなった受注は自動キャンセルせず、**必ず営業担当へ差し戻し**ます。
> 顧客への連絡は営業部門の責任範囲です（システムからの自動通知は行いません）。

## 3-2. 受注登録のシステム連携シーケンス

```mermaid
sequenceDiagram
    actor 営業 as 営業担当
    participant 画面 as 受注登録画面
    participant API as 受注API
    participant DB as 受注DB
    participant 与信 as 与信システム(外部)

    営業->>画面: 受注情報を入力
    画面->>API: 登録リクエスト
    API->>与信: 与信チェック依頼
    与信-->>API: チェック結果
    alt 与信OK
        API->>DB: 受注データ登録
        DB-->>API: 登録完了
        API-->>画面: 受注番号を返却
    else 与信NG
        API-->>画面: エラー（与信NG）
    end
```

== 改定履歴

| 更新日 | 更新者 | 更新内容 |
|---|---|---|
| 2026-06-21 | 岡洋介 | 初版作成（スタブ） |
| 2026-07-06 | 岡洋介 | サンプルの業務フロー・シーケンス図を作成 |

::::
