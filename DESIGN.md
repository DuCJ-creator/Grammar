---
version: alpha
colors:
  primary: "#AAB7C9"
  space: "#070B25"
  orbit: "#0D1235"
  panel: "#13193B"
  cyan: "#4EE6F4"
  mercury: "#AAB7C9"
  mercuryDeep: "#65748F"
  readingSurface: "#F5F6FA"
  text: "#F7F9FF"
  muted: "#9FA8C7"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Avenir Next, sans-serif"
  chinese:
    fontFamily: "Noto Serif TC, Iowan Old Style, serif"
rounded:
  portal: "27px"
  stage: "20px"
  tool: "12px"
spacing:
  portalGap: "8px"
  toolGap: "7px"
components:
  toolLink:
    height: "78px"
  stageBar:
    height: "58px"
---

# E Grammar — Mercury Design Context

## Overview

Mercury 是 Teacher Shirley 太空首頁中的「E Grammar」第一層目的地。這個 repository 將 Grammar Platform、Grammar Music Garden、CAP Grammar、不規則名詞與不規則動詞整合到同一頁，同時完整保留原始課程、測驗、歌曲、圖片與資料。

視覺概念是「語法導航艙」：銀灰 Mercury 只在頁首出現一次，第二層依學習目的分為 Core systems、Music learning 與 Irregular forms。入口的記憶點是帶有低調坑紋的銀灰 Mercury；工具導覽不再重複使用星球造型。

## Colors

入口沿用總網頁的深藍太空底色與青色訊號色。Mercury 使用銀灰 `#AAB7C9`／`#65748F`，對應總網頁中 E Grammar 的灰藍色行星，避免與 Saturn 金色、Jupiter 橘色或 Mars 紅色混淆。各工具只使用低面積辨識色，白色內容舞台保留原始頁面自己的色彩。

## Typography

Bricolage Grotesque 用於英文、工具名稱與介面資料；Noto Serif TC 用於中文標題。Grammar Platform、Music Garden 與各練習頁維持原有字體與排版。

## Layout

版面順序為：緊湊導覽列 → 小型 Mercury 身分列 → 三個工具群組 → 單一內容舞台。桌面版以三欄顯示學習目的；窄螢幕改為上下排列及水平滑動，不把五個工具縮成難以閱讀的一排，也不改成星球卡片。

## Elevation & Depth

深度只用於入口外框、選中工具與內容舞台。原始文法頁的卡片、音樂播放器、動畫與測驗狀態由各頁自行管理。

## Shapes

Mercury 是唯一的圓形天體，表面以小面積坑紋辨識。工具索引使用 12px 圓角矩形，內容舞台使用 20px 圓角；所有入口互動元件都有清楚的 hover、active 與鍵盤焦點狀態。

## Components

- Tool group：以學習目的區分核心系統、音樂課程與不規則變化。
- Tool link：使用真實網址保存 `?tool=` 狀態，JavaScript 攔截後在同頁內容舞台開啟。
- Stage bar：顯示目前工具代碼、名稱與所屬群組。
- Content stage：同源載入五個原始工具並自動調整高度，保留固定載入與錯誤空間。
- Legacy notice：舊頁提示改用非阻塞 live-region，不使用瀏覽器 alert。

所有 Grammar Platform 的內部課程與 CSV 使用 `grammar-platform/` 相對路徑；Music Garden 的 11 個課程、12 個 MP3 與封面圖片位於 `music-garden/`；CAP 題庫位於 `cap-grammar/`。不再跨舊 GitHub Pages、raw GitHub 或公開 CORS proxy 讀取內容。

Runtime token ownership 採 Model B：`styles.css` 的 `:root` 是執行時 canonical owner；本檔鏡射相同值並記錄使用意圖。`colors.mercury → --mercury`、`colors.mercuryDeep → --mercury-deep`、`colors.space → --space`、`typography.display → --display`、`rounded.tool → .tool-link`、`rounded.stage → .practice-stage`。

Grammar Platform 的既有單選控制保留 native select；平台接受作業系統管理開啟狀態、鍵盤與輔助技術行為，不要求自訂彈出層幾何。

## Do's and Don'ts

- Do：完整保留文法平台的課程結構、測驗與內部連結。
- Do：保留 Music Garden 的 11 個課程、歌曲播放器、圖片與練習內容。
- Do：Mercury 只作為第一層入口身份，工具使用清楚的扁平索引。
- Do：新增文法平台內容放入 `grammar-platform/`，音樂課程資源放入 `music-garden/`。
- Don't：不要把原始文法工具簡化成統一的單字卡或題卡。
- Don't：不要把五個工具畫成第二圈星球。
- Don't：不要重新連回舊 repository 取得 CSV、課程、圖片或 MP3。
