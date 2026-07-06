-- 受注一覧検索（検索条件1: 受注番号指定）
SELECT
    A.JUCHU_NO,      -- 受注番号
    A.TOKUI_CD,      -- 得意先コード
    B.TOKUI_NAME,    -- 得意先名
    A.JUCHU_DATE,    -- 受注日
    A.STATUS_KBN     -- 状態区分
FROM TAZSD001 A
INNER JOIN TAZMT010 B
    ON A.TOKUI_CD = B.TOKUI_CD
WHERE A.JUCHU_NO = :juchu_no
  AND A.DELETE_FLG = '0'
ORDER BY A.JUCHU_NO
