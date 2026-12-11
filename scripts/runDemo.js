import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { draftActivityRecord, generateGradedLessonPlan } from '../src/t2Assistant.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXPORT_DIR = path.resolve(__dirname, '../data/exports');
fs.mkdirSync(EXPORT_DIR, { recursive: true });

const record = draftActivityRecord({
  date: '2026-12-09',
  activityName: '懷舊古早味童玩接力',
  goal: '促進手眼協調與正向社交互動',
  flowSummary: '先播放懷舊民謠暖身，再分兩組進行沙包傳接與套圈圈互動。',
  participants: [
    { caseId: 'Case_A01', engagement: '高', observation: '主動協助傳遞沙包，笑容豐富' },
    { caseId: 'Case_A04', engagement: '中', observation: '需口頭提示規則，完成後表現開心' },
    { caseId: 'Case_B02', engagement: '高', observation: '與鄰座長輩互動良好，肌耐力穩定' }
  ]
});

const lessonPlan = generateGradedLessonPlan({
  topic: '四季水果認知與手部肌力訓練',
  level: '基礎',
  elderCount: 10,
  durationMin: 40,
  props: ['彩色絲巾', '軟質海綿球', '大字體水果圖卡']
});

const outPath = path.join(EXPORT_DIR, '2026-12-09_T2活動紀錄與分級教案草稿.json');
fs.writeFileSync(outPath, JSON.stringify({ record, lessonPlan }, null, 2), 'utf8');

console.log('=== T2 團體活動紀錄草稿 ===');
console.log(record.recordDraft);
console.log('\n=== T2 分級教案草稿（基礎級）===');
console.log(lessonPlan.stages.motivation);
console.log(lessonPlan.stages.main);
console.log(lessonPlan.stages.wrapUp);
console.log('安全提醒：', lessonPlan.safetyChecklist);
console.log('\n✅ 已匯出至：', outPath);
