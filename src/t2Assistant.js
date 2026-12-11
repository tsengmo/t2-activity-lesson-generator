/**
 * T2 活動紀錄草擬與分級活動教案生成模組
 * 對應痛點：痛點 5（團體活動紀錄撰寫）、痛點 7（無外聘師資活動設計）
 */

export const AI_DISCLAIMER =
  '本內容為 AI 草擬稿，須由專業照服員/社工審閱確認安全性（如吞嚥、跌倒風險）後方可使用與入檔。';

const LEVEL_TEMPLATES = {
  基礎: {
    targetGroup: '重度失智／坐姿輪椅或手部精細動作較弱長輩',
    warmup: '帶領深呼吸與肩頸伸展（5分鐘），以懷舊老歌引導長輩拍手打節拍，建立安全感。',
    mainActivity: '採用大尺寸軟質器材（如彩色絲巾傳接、大球滾動），每步驟放慢節奏並採一對一視覺示範。',
    cooldown: '引導長輩分享今日最喜歡的顏色或旋律，給予口頭正向鼓勵並協助補充水分。',
    safetyNote: '全程採坐姿進行，避免突然起身；器材需質輕無尖角。'
  },
  進階: {
    targetGroup: '輕中度失智／可維持坐姿專注 20–30 分鐘之長輩',
    warmup: '手指操搭配節奏問答（如說出季節水果），喚醒注意力（8分鐘）。',
    mainActivity: '分組進行懷舊拼貼或桌面投準遊戲，結合記憶提示卡與輪流計分，促進同儕互動。',
    cooldown: '邀請各組展示作品並給予掌聲肯定，引導回憶相關生活經驗。',
    safetyNote: '留意剪刀或小零件使用安全，避免誤食；注意組間空間動線防絆倒。'
  },
  挑戰: {
    targetGroup: '亞健康或輕度衰弱／具備站立平衡與指令理解能力之長輩',
    warmup: '坐姿暖身後，於椅背輔助下進行原地踏步與重心轉移（8分鐘）。',
    mainActivity: '設計認知＋肢體雙重任務（Dual-Task），如依顏色指令踩踏或接球同時回答算術／成語接龍。',
    cooldown: '緩和伸展小腿與手臂，記錄長輩反應速度與參與持久度。',
    safetyNote: '站立活動旁須備妥穩固扶手或照服員於側保護，嚴防跌倒風險。'
  }
};

/**
 * 產出符合評鑑規範（B5/B7）之團體活動紀錄草稿
 */
export function draftActivityRecord({ date, activityName, goal, flowSummary, participants = [] }) {
  const participantLines = participants.map(
    (p) => `- ${p.caseId}：參與度「${p.engagement}」，觀察反應：${p.observation}`
  );

  return {
    type: 'T2_Activity_Record_Draft',
    reviewStatus: 'DRAFT（待社工/照服員審閱）',
    date,
    activityName,
    evaluationIndicator: 'B5 / B7 團體活動紀錄',
    goal,
    recordDraft: [
      `【活動日期】${date}`,
      `【活動名稱】${activityName}`,
      `【活動目標】${goal}`,
      `【活動流程摘要】${flowSummary}`,
      `【長輩參與情形（去識別化）】`,
      ...participantLines
    ].join('\n'),
    familyBlurbDraft: `今日中心舉辦「${activityName}」，長輩們在照護團隊陪伴下積極互動，透過${goal}促進身心活化與同儕交流，現場氣氛溫馨愉快！`,
    disclaimer: AI_DISCLAIMER
  };
}

/**
 * 依長輩功能分級（基礎／進階／挑戰）生成三段式活動教案草稿
 */
export function generateGradedLessonPlan({ topic, level = '進階', elderCount = 12, durationMin = 45, props = [] }) {
  const tpl = LEVEL_TEMPLATES[level] || LEVEL_TEMPLATES['進階'];
  return {
    type: 'T2_Graded_Lesson_Plan_Draft',
    reviewStatus: 'DRAFT（待專業人員審閱）',
    topic,
    level,
    elderCount,
    durationMin,
    props,
    targetGroup: tpl.targetGroup,
    stages: {
      motivation: `1. 引起動機（約 ${Math.round(durationMin * 0.2)} 分鐘）：${tpl.warmup}`,
      main: `2. 主要活動（約 ${Math.round(durationMin * 0.6)} 分鐘）：圍繞「${topic}」主題，運用器材（${props.join('、') || '現有教具'}）。${tpl.mainActivity}`,
      wrapUp: `3. 綜合活動（約 ${Math.round(durationMin * 0.2)} 分鐘）：${tpl.cooldown}`
    },
    safetyChecklist: tpl.safetyNote,
    disclaimer: AI_DISCLAIMER
  };
}
