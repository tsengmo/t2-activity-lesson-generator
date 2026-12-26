# T2 活動紀錄草擬與分級活動教案生成

本專案為 115 智慧雨林人才培育計畫的技術痛點方案之一，對應痛點 5（團體活動紀錄撰寫）與痛點 7（無外聘師資日之活動設計）。它提供兩個純本機、零依賴的 Node.js 功能：依長輩功能分級（基礎／進階／挑戰）生成「引起動機、主要活動、綜合活動」三段式團體活動教案草稿，以及套用評鑑規範（B5／B7）格式產出團體活動紀錄草稿（含去識別化參與情形與家屬通知小語）。所有產出皆標示為草稿，須由專業照服員／社工審閱確認安全性（如吞嚥、跌倒風險）後方可使用與入檔，AI 不取代對長輩個別需求的觀察。

## 檔案說明

| 檔案 | 說明 |
| --- | --- |
| `src/t2Assistant.js` | 核心邏輯（ES Module）。匯出 `AI_DISCLAIMER`、`draftActivityRecord()`（活動紀錄草稿）、`generateGradedLessonPlan()`（分級教案草稿），內含基礎／進階／挑戰三級活動模板。 |
| `scripts/runDemo.js` | 示範腳本：以一組範例資料呼叫上述兩個函式，將結果印出並寫入 `data/exports/`。 |
| `package.json` | 專案設定（`"type": "module"`，零依賴），提供 `npm run demo` 指令。 |
| `data/exports/2026-12-09_T2活動紀錄與分級教案草稿.json` | 示範執行產出的範例輸出，包含一筆活動紀錄草稿與一筆基礎級教案草稿。 |
| `index.html` | 瀏覽器版：核心邏輯改寫為可在瀏覽器直接執行的版本，附簡易操作介面，無需安裝 Node.js。 |
| `docs/程式及步驟.md` | 原始說明文件：對應痛點、系統流程、倫理限制與執行步驟。 |

## 使用方式

### 安裝步驟

本專案零依賴，不需安裝任何套件，只需 Node.js（建議 v18 以上）。

```bash
# 1. 進入專案目錄
cd t2-activity-lesson-generator

# 2. （可選）確認 Node.js 版本
node --version
```

### 執行示範

```bash
node scripts/runDemo.js
# 或
npm run demo
```

執行後會在終端機印出活動紀錄草稿與分級教案草稿，並將完整結果寫入 `data/exports/2026-12-09_T2活動紀錄與分級教案草稿.json`。

### 在程式中使用

```js
import { draftActivityRecord, generateGradedLessonPlan } from './src/t2Assistant.js';

const lessonPlan = generateGradedLessonPlan({
  topic: '四季水果認知與手部肌力訓練',
  level: '基礎',          // '基礎' | '進階' | '挑戰'
  elderCount: 10,
  durationMin: 40,
  props: ['彩色絲巾', '軟質海綿球', '大字體水果圖卡']
});

const record = draftActivityRecord({
  date: '2026-12-09',
  activityName: '懷舊古早味童玩接力',
  goal: '促進手眼協調與正向社交互動',
  flowSummary: '先播放懷舊民謠暖身，再分兩組進行沙包傳接與套圈圈互動。',
  participants: [
    { caseId: 'Case_A01', engagement: '高', observation: '主動協助傳遞沙包，笑容豐富' }
  ]
});
```

### 瀏覽器版

直接用瀏覽器開啟根目錄的 `index.html` 即可使用：選擇功能分級、輸入活動主題、人數、時間與器材後按「生成教案」；或填寫活動資訊後按「生成活動紀錄」。亦可按「載入範例」填入與 `data/exports/` 相同的範例資料，或按「下載 JSON」將結果存檔。瀏覽器版的核心邏輯與 `src/t2Assistant.js` 相同，僅將 Node.js 專用 API（檔案讀寫）改為瀏覽器等效做法（畫面顯示與 Blob 下載）。

## 技術棧

- **語言**：JavaScript（ES Module）
- **執行環境**：Node.js（建議 v18 以上），零依賴、無第三方套件
- **瀏覽器版**：純 HTML + CSS + JavaScript，無框架、無建置步驟，雙擊 `index.html` 即可開啟
- **資料格式**：JSON（`data/exports/` 範例輸出）

## 注意事項

- 本專案產出皆為 AI 草擬稿，狀態標示為 `DRAFT（待社工/照服員審閱）`，使用前務必由專業人員審閱安全性。
- 活動紀錄中的長輩資料採去識別化代號（如 `Case_A01`），請勿填入真實姓名或可識別個資。

## 台語語音模組（Breeze 4 整合方向）

老人長照場域很多長輩習慣講台語。本專案規劃整合 **Breeze 4** 台語語音辨識（台大學生發起、聯發創新基地與聯發科教育基金會支持的台語 ASR 共創計畫）：活動帶領者或長輩用台語口述活動過程與反應，辨識成文字後當活動紀錄草稿的輸入，再生成分級教案。

- 計畫介紹：https://mashdigi.com/breeze-4-taiwanese-ai-project/
- **整合方式**：模型本體不塞進本 repo，改用 API 呼叫或官方下載連結取得模型後推論；本專案只負責錄音、接收辨識文字與後續處理。
- **狀態**：待 Breeze 4 釋出可用模型／API 後接上，目前功能不受影響。

## 展示與下載

- 線上展示（GitHub Pages）：https://tsengmo.github.io/t2-activity-lesson-generator/
- 下載最新版（APK／EXE）：https://github.com/tsengmo/t2-activity-lesson-generator/releases/latest
