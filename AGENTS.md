# AGENTS.md — 番茄鐘與高效學習系列講義網站開發規範

## 1. 專案定位與目標 (Project Purpose)
- **專案名稱**：番茄鐘與高效學習系列講義（Pomodoro & Study Methods Lessons）
- **核心目標**：將 `notes/` 知識庫中的認知心理學與時間管理實證研究，轉化為結構統一、易於閱讀的系列網頁講義（參考「呆一布講義」架構）。
- **核心設計原則（可擴充性）**：本專案並非一次性單頁網頁，而是「持續擴充的教學網站」。任何 AI 代理在閱讀本文件後，必須能依照完全相同的視覺風格、HTML 結構與檔案命名規則，快速生成新的講義頁面並自動掛載至首頁目錄。
- **目標受眾與語氣**：大學生與研究生。語氣清晰、具學術根據但不生硬，所有專有名詞皆須採 `繁體中文 (English Term)` 雙語標示。

## 2. 專案目錄與檔案命名規範 (Directory & Naming Rules)
- **根目錄 (`./`)**：僅放置全域核心檔案，以利 GitHub Pages 直接部署：
  - `AGENTS.md`：本專案開發與擴充規範書。
  - `README.md`：專案說明文件。
  - `index.html`：系列講義總目錄首頁（展示所有單元的卡片列表與學習路徑）。
  - `style.css`：全站共用樣式表（禁止在單一 HTML 內寫大量 `<style>`）。
  - `app.js`：全站共用互動腳本（頂部閱讀進度條、章節導覽高亮、互動小測驗）。
- **講義內頁目錄 (`lessons/`)**：
  - 所有獨立講義頁面**必須**存放於 `lessons/` 資料夾下。
  - 命名格式**嚴格統一為**：`lesson-XX.html`（兩位數編號，例如 `lesson-01.html`、`lesson-02.html`、`lesson-03.html`）。
- **知識庫目錄 (`notes/`)**：
  - 存放原始文獻摘要與概念筆記（`notes/index.md`、`notes/log.md`、`notes/wiki/`），作為生成講義內容的唯一事實來源。

## 3. 網頁整體視覺與 UI 風格 (Design System)
- **設計風格**：清新學術風（Clean Academic & Editorial），強調高可讀性、留白與重點層次，適合長文閱讀與課堂投影片展示。
- **色彩系統 (CSS Variables)**：
  - 主背景色：`#F8FAFC`（極淺灰藍，降低長時間閱讀視覺疲勞）
  - 卡片背景：`#FFFFFF`（純白，搭配 `1px solid #E2E8F0` 細邊框與柔和陰影）
  - 主強調色（番茄紅）：`#E11D48`（用於單元編號標籤、重點強調、進度條）
  - 學術藍（理論與引用）：`#0284C7`（用於引用徽章 `Citation Badge` 與概念卡片左邊框）
  - 行動綠（實戰與練習）：`#059669`（用於大學生實戰步驟與小測驗提示）
  - 文字主色：`#1E293B`（深石板灰），次要文字：`#475569`。
- **版面配置**：
  - 頂部固定導覽列（Top Navbar）：左側顯示網站標題與回首頁連結（`../index.html`），右側顯示快速章節跳轉。
  - 內文最大寬度：`840px` 置中單欄排版（確保最佳閱讀字數寬度），搭配網格卡片（Grid Cards）呈現對比與步驟。

## 4. 講義內頁標準結構模板 (Standard Lesson Template)
每一個 `lessons/lesson-XX.html` **必須**包含以下 6 個標準區塊（由上而下）：
1. **頂部進度條與導覽列 (`<header class="site-header">`)**：包含麵包屑導覽（首頁 / 第 XX 講）。
2. **講義標頭區 (`<section class="lesson-hero">`)**：
   - 單元標籤（如 `LESSON 01 · 核心理論篇`）
   - 主標題（`<h1>`）與副標題（一句話點出本講學習目標）
   - 閱讀時間與引用來源徽章（`<div class="citation-badges">`）
3. **核心觀念網格 (`<section class="concept-grid">`)**：使用 `.card` 元件拆解 2～3 個核心概念或實證數據。
4. **深度解析與實戰步驟 (`<section class="lesson-body">`)**：條列式說明操作方法、對比表格（`.comparison-table`）或常見誤區提醒（`.callout-warning`）。
5. **課後自我檢測 (`<section class="quiz-box">`)**：提供 1 題互動式情境思考題（點擊按鈕展開解析，由 `app.js` 控制）。
6. **底部單元切換器 (`<nav class="lesson-pagination">`)**：提供「上一講」、「返回講義總目錄（`../index.html`）」與「下一講」按鈕。

## 5. AI 新增或修改內容的強制執行規則 (SOP for AI)
當使用者要求「新增一堂課 / 新增一個頁面」時，AI **必須**依序執行以下 4 個步驟，不可遺漏任何一項：
1. **確認編號與主題**：檢查現有 `lessons/` 下的最大編號，自動遞增為 `lesson-XX.html`，並從 `notes/` 知識庫萃取對應理論與引用來源（嚴禁憑空捏造數據）。
2. **生成標準內頁**：嚴格套用第 4 節的 6 個標準區塊模板建立 `lessons/lesson-XX.html`，並正確引入 `../style.css` 與 `../app.js`。
3. **同步更新首頁目錄 (`index.html`)**：在 `index.html` 的 `<div class="lessons-grid">` 區塊中，新增一張對應的講義卡片（包含單元編號、標題、簡介、標籤與 `<a href="lessons/lesson-XX.html">` 連結），同時更新上一講底部的「下一講」按鈕連結。
4. **記錄演進日誌 (`notes/log.md`)**：在 `notes/log.md` 最底部新增一筆 `[YYYY-MM-DD] build | 新增講義 lesson-XX.html` 紀錄，維持專案可追溯性。
