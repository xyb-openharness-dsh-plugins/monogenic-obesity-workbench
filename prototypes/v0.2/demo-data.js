/* 小衡宝（BalancePal）· 单基因非综合征性肥胖工作台 · 唯一演示数据源（合成示例） */
(function (global) {
  'use strict';

  var APP_INFO = {
    slug: 'monogenic-obesity',
    brandZh: '小衡宝',
    brandEn: 'BalancePal',
    title: '小衡宝 · 单基因非综合征性肥胖工作台',
    version: '0.1.0',
    notice: '以下「合成示例」档案仅供界面演示，不代表真实病例；所有指标参考范围与研究对照均需主诊医生核对。'
  };

  var METRIC_GROUPS = [
    { key: 'growth', title: '体格生长与 BMI SDS', order: 1, desc: '儿童期需结合身高增长同步看 BMI SDS (Z-score)，不单看绝对体重' },
    { key: 'appetite', title: '食欲与摄食行为（离散节点）', order: 2, desc: 'Dykens 食欲亢进问卷总分（11–55 分），主观量表仅画离散节点，不作连线插值' },
    { key: 'glucose_insulin', title: '糖代谢与胰岛素', order: 3, desc: '监测早发胰岛素抵抗与糖耐量变化' },
    { key: 'liver_lipid', title: '肝功能与血脂', order: 4, desc: '关注 ALT（脂肪肝筛查）与甘油三酯变化' }
  ];

  var METRIC_DEFS = [
    { code: 'bmi_sds', title: 'BMI SDS (Z-score)', unit: 'SD', group: 'growth', kind: 'numeric', refRange: '-2.0 ~ +2.0' },
    { code: 'height_cm', title: '身高', unit: 'cm', group: 'growth', kind: 'numeric', refRange: '按年龄性别百分位' },
    { code: 'weight_kg', title: '体重', unit: 'kg', group: 'growth', kind: 'numeric', refRange: '结合身高与 BMI SDS' },
    { code: 'dykens_total', title: 'Dykens 食欲总分', unit: '分', group: 'appetite', kind: 'categorical', refRange: '11–55（越低越轻）' },
    { code: 'fasting_insulin', title: '空腹胰岛素', unit: 'μIU/mL', group: 'glucose_insulin', kind: 'numeric', refRange: '2.6–24.9' },
    { code: 'homa_ir', title: 'HOMA-IR 指数', unit: '', group: 'glucose_insulin', kind: 'numeric', refRange: '< 2.5' },
    { code: 'hba1c', title: '糖化血红蛋白 HbA1c', unit: '%', group: 'glucose_insulin', kind: 'numeric', refRange: '4.0–5.6' },
    { code: 'alt', title: '谷丙转氨酶 ALT', unit: 'U/L', group: 'liver_lipid', kind: 'numeric', refRange: '7–40' },
    { code: 'triglycerides', title: '甘油三酯 TG', unit: 'mmol/L', group: 'liver_lipid', kind: 'numeric', refRange: '< 1.70' }
  ];

  var PROFILES = {
    'mo-a': {
      profileKey: 'mo-a',
      name: '乐乐（合成示例 · 新确诊待基因确认）',
      tag: '合成示例 · 基因分型期',
      is_demo: 1,
      createdOn: '2026-10-12',
      meta: {
        stageLabel: '4 岁 · 早发重度肥胖基因送检第 14 天（合成示例）',
        subtypeNote: '待确认（6 月龄起体重快速增长，伴显著觅食行为；全外显子组 WES 与肥胖 Panel 送检中）',
        conditionNote: '早发重度肥胖待基因分型（怀疑瘦素-黑皮质素通路）',
        geneSymbol: 'LEPR / MC4R（送检待回报）',
        genomicStatus: '全外显子组测序（WES）+ 家系验证样本已送检，预计 15 个工作日出报告',
        preferInterventional: true
      },
      actionPlan: [
        '跟进全外显子组（WES）与父母家系验证报告出具时间',
        '记录连续 7 天餐前/睡前饥饿表现与 Dykens 食欲评分基线',
        '下次儿科内分泌门诊携带近 1 年身高体重生长曲线与空腹化验单'
      ],
      genetics: [
        { id: 'ga-1', date: '2026-10-06', gene: 'WES + 肥胖单基因 Panel', variant: '样本已采集（待报告）', zygosity: '家系 trio 送检', acmg: '检测中', pathway: '瘦素-黑皮质素通路', status: '待确认', source: '示例儿童医院遗传代谢科' },
        { id: 'ga-2', date: '2026-10-08', gene: 'Prader-Willi 甲基化筛查', variant: '15q11-q13 甲基化正常', zygosity: '阴性', acmg: '已排除', pathway: '综合征型鉴别', status: '已确认', source: '示例儿童医院检验科' }
      ],
      labs: [
        { id: 'la-1', code: 'bmi_sds', value: 3.85, unit: 'SD', date: '2026-10-05', org: '示例儿童医院', method: 'WHO标准计算', refRange: '-2.0 ~ +2.0', source: '初诊评估' },
        { id: 'la-2', code: 'height_cm', value: 108.5, unit: 'cm', date: '2026-10-05', org: '示例儿童医院', method: '立位身高仪', refRange: '按年龄性别百分位', source: '初诊评估' },
        { id: 'la-3', code: 'weight_kg', value: 31.2, unit: 'kg', date: '2026-10-05', org: '示例儿童医院', method: '电子体重秤', refRange: '结合身高与 BMI SDS', source: '初诊评估' },
        { id: 'la-4', code: 'fasting_insulin', value: 19.8, unit: 'μIU/mL', date: '2026-10-06', org: '示例儿童医院', method: '化学发光', refRange: '2.6–24.9', source: '初诊空腹血检' },
        { id: 'la-5', code: 'homa_ir', value: 4.32, unit: '', date: '2026-10-06', org: '示例儿童医院', method: '计算值', refRange: '< 2.5', source: '初诊空腹血检' },
        { id: 'la-6', code: 'hba1c', value: 5.5, unit: '%', date: '2026-10-06', org: '示例儿童医院', method: 'HPLC', refRange: '4.0–5.6', source: '初诊空腹血检' },
        { id: 'la-7', code: 'alt', value: 34, unit: 'U/L', date: '2026-10-06', org: '示例儿童医院', method: '酶法', refRange: '7–40', source: '初诊空腹血检' },
        { id: 'la-8', code: 'dykens_total', value: 44, unit: '分', date: '2026-10-10', org: '家长居家填写', method: 'Dykens 问卷', refRange: '11–55', source: '基线自评' }
      ],
      treatments: [
        { id: 'ta-1', kind: 'lifestyle', date: '2026-10-06', endDate: '', title: '多学科结构化饮食与食物环境管理', category: '多学科干预', detail: '营养师制定分餐定额（1100 kcal/d），家中零食锁闭管理，每日户外活动 45 分钟', status: '进行中', org: '示例儿童医院临床营养科', adverseNote: '无药物不良反应' }
      ],
      questions: [
        { id: 'qa-1', date: '2026-10-12', text: '如果 WES 检出 LEPR 或 POMC 变异，目前国内有哪些规范随访路径或可关注的临床研究？', status: '待问医生', is_private: false }
      ],
      hospitals: [
        { id: 'ha-1', name: '示例儿童医院（内分泌遗传代谢科）', role: '首诊与基因送检医院', note: '已建立儿童生长曲线档案' }
      ],
      reports: [
        { id: 'ra-1', title: '儿科内分泌初诊病历及空腹代谢化验单', date: '2026-10-06', type: '检验报告', status: '已整理', source: '手工录入（合成示例）' }
      ],
      mind: [
        { id: 'ma-1', kind: 'burden', role: '家长（母亲）', date: '2026-10-11', text: '孩子半夜总是饿醒找吃的，不给就哭闹，家里老人觉得是孩子能吃长身体，沟通起来压力很大。', impact: '家庭照护分歧', is_private: false }
      ],
      savedTrials: []
    },
    'mo-b': {
      profileKey: 'mo-b',
      name: '小宇（合成示例 · LEPR 长期随访）',
      tag: '合成示例 · 靶向随访期',
      is_demo: 1,
      createdOn: '2026-04-15',
      meta: {
        stageLabel: '10 岁 · LEPR 纯合变异 Setmelanotide 随访第 24 周（合成示例）',
        subtypeNote: '已确认 LEPR 基因复合杂合致病性变异（c.1835G>A / c.2357T>C），接受 MC4R 激动剂靶向随访',
        conditionNote: '单基因非综合征性肥胖（LEPR 缺乏型）',
        geneSymbol: 'LEPR',
        genomicStatus: '已确认 LEPR 复合杂合致病性变异（ACMG: Pathogenic）',
        preferInterventional: true
      },
      actionPlan: [
        '第 24 周复测空腹胰岛素、HOMA-IR 与 ALT，对照基线评估代谢改善',
        '记录本周皮肤黑色素沉着变化（面部及手背色素加深情况）供皮肤科/内分泌复核',
        '维持结构化高蛋白低升糖指数饮食与每日 60 分钟中等强度运动'
      ],
      genetics: [
        { id: 'gb-1', date: '2026-04-18', gene: 'LEPR', variant: 'c.1835G>A (p.Arg612His) / c.2357T>C (p.Leu786Pro)', zygosity: '复合杂合', acmg: '致病 (Pathogenic)', pathway: '瘦素-黑皮质素通路', status: '已确认', source: '示例医学遗传中心' }
      ],
      labs: [
        { id: 'lb-1', code: 'bmi_sds', value: 4.12, unit: 'SD', date: '2026-04-20', org: '示例儿童医学中心', method: 'WHO标准计算', refRange: '-2.0 ~ +2.0', source: '基线' },
        { id: 'lb-2', code: 'bmi_sds', value: 3.74, unit: 'SD', date: '2026-06-18', org: '示例儿童医学中心', method: 'WHO标准计算', refRange: '-2.0 ~ +2.0', source: '8周随访' },
        { id: 'lb-3', code: 'bmi_sds', value: 3.35, unit: 'SD', date: '2026-08-15', org: '示例儿童医学中心', method: 'WHO标准计算', refRange: '-2.0 ~ +2.0', source: '16周随访' },
        { id: 'lb-4', code: 'bmi_sds', value: 3.08, unit: 'SD', date: '2026-10-14', org: '示例儿童医学中心', method: 'WHO标准计算', refRange: '-2.0 ~ +2.0', source: '24周随访' },
        { id: 'lb-5', code: 'weight_kg', value: 68.4, unit: 'kg', date: '2026-04-20', org: '示例儿童医学中心', method: '电子体重秤', refRange: '结合身高与 BMI SDS', source: '基线' },
        { id: 'lb-6', code: 'weight_kg', value: 65.2, unit: 'kg', date: '2026-06-18', org: '示例儿童医学中心', method: '电子体重秤', refRange: '结合身高与 BMI SDS', source: '8周随访' },
        { id: 'lb-7', code: 'weight_kg', value: 62.1, unit: 'kg', date: '2026-08-15', org: '示例儿童医学中心', method: '电子体重秤', refRange: '结合身高与 BMI SDS', source: '16周随访' },
        { id: 'lb-8', code: 'weight_kg', value: 60.5, unit: 'kg', date: '2026-10-14', org: '示例儿童医学中心', method: '电子体重秤', refRange: '结合身高与 BMI SDS', source: '24周随访' },
        { id: 'lb-9', code: 'height_cm', value: 141.0, unit: 'cm', date: '2026-04-20', org: '示例儿童医学中心', method: '立位身高仪', refRange: '按年龄性别百分位', source: '基线' },
        { id: 'lb-10', code: 'height_cm', value: 142.2, unit: 'cm', date: '2026-06-18', org: '示例儿童医学中心', method: '立位身高仪', refRange: '按年龄性别百分位', source: '8周随访' },
        { id: 'lb-11', code: 'height_cm', value: 143.5, unit: 'cm', date: '2026-08-15', org: '示例儿童医学中心', method: '立位身高仪', refRange: '按年龄性别百分位', source: '16周随访' },
        { id: 'lb-12', code: 'height_cm', value: 144.6, unit: 'cm', date: '2026-10-14', org: '示例儿童医学中心', method: '立位身高仪', refRange: '按年龄性别百分位', source: '24周随访' },
        { id: 'lb-13', code: 'fasting_insulin', value: 32.4, unit: 'μIU/mL', date: '2026-04-20', org: '示例儿童医学中心', method: '化学发光', refRange: '2.6–24.9', source: '基线' },
        { id: 'lb-14', code: 'fasting_insulin', value: 24.6, unit: 'μIU/mL', date: '2026-08-15', org: '示例儿童医学中心', method: '化学发光', refRange: '2.6–24.9', source: '16周随访' },
        { id: 'lb-15', code: 'fasting_insulin', value: 18.2, unit: 'μIU/mL', date: '2026-10-14', org: '示例儿童医学中心', method: '化学发光', refRange: '2.6–24.9', source: '24周随访' },
        { id: 'lb-16', code: 'homa_ir', value: 7.45, unit: '', date: '2026-04-20', org: '示例儿童医学中心', method: '计算值', refRange: '< 2.5', source: '基线' },
        { id: 'lb-17', code: 'homa_ir', value: 4.18, unit: '', date: '2026-10-14', org: '示例儿童医学中心', method: '计算值', refRange: '< 2.5', source: '24周随访' },
        { id: 'lb-18', code: 'hba1c', value: 5.9, unit: '%', date: '2026-04-20', org: '示例儿童医学中心', method: 'HPLC', refRange: '4.0–5.6', source: '基线' },
        { id: 'lb-19', code: 'hba1c', value: 5.4, unit: '%', date: '2026-10-14', org: '示例儿童医学中心', method: 'HPLC', refRange: '4.0–5.6', source: '24周随访' },
        { id: 'lb-20', code: 'alt', value: 58, unit: 'U/L', date: '2026-04-20', org: '示例儿童医学中心', method: '酶法', refRange: '7–40', source: '基线' },
        { id: 'lb-21', code: 'alt', value: 36, unit: 'U/L', date: '2026-10-14', org: '示例儿童医学中心', method: '酶法', refRange: '7–40', source: '24周随访' },
        { id: 'lb-22', code: 'triglycerides', value: 2.15, unit: 'mmol/L', date: '2026-04-20', org: '示例儿童医学中心', method: '酶法', refRange: '< 1.70', source: '基线' },
        { id: 'lb-23', code: 'triglycerides', value: 1.48, unit: 'mmol/L', date: '2026-10-14', org: '示例儿童医学中心', method: '酶法', refRange: '< 1.70', source: '24周随访' },
        { id: 'lb-24', code: 'dykens_total', value: 48, unit: '分', date: '2026-04-20', org: '家长填写', method: 'Dykens 问卷', refRange: '11–55', source: '基线' },
        { id: 'lb-25', code: 'dykens_total', value: 29, unit: '分', date: '2026-08-15', org: '家长填写', method: 'Dykens 问卷', refRange: '11–55', source: '16周随访' },
        { id: 'lb-26', code: 'dykens_total', value: 24, unit: '分', date: '2026-10-14', org: '家长填写', method: 'Dykens 问卷', refRange: '11–55', source: '24周随访' }
      ],
      treatments: [
        { id: 'tb-1', kind: 'targeted', date: '2026-04-28', endDate: '2026-05-12', title: 'Setmelanotide 起始滴定（1.0 mg 每日一次皮下注射）', category: 'MC4R 靶向激动剂', detail: '按专科方案起始 1.0 mg/d，前 3 天出现轻度餐后恶心，第 5 天缓解', status: '已完成滴定', org: '示例儿童医学中心', adverseNote: '轻度恶心（自限）' },
        { id: 'tb-2', kind: 'targeted', date: '2026-05-13', endDate: '', title: 'Setmelanotide 维持剂量（2.0 mg 每日一次皮下注射）', category: 'MC4R 靶向激动剂', detail: '维持 2.0 mg/d，食欲明显下降，皮肤及色素痣轻度黑色素沉着加深，定期防晒与皮肤科随访', status: '持续使用中', org: '示例儿童医学中心', adverseNote: '轻度皮肤黑色素沉着' },
        { id: 'tb-3', kind: 'lifestyle', date: '2026-04-20', endDate: '', title: '多学科营养与体能干预', category: '多学科干预', detail: '每周 5 次有氧与抗阻结合训练，家长配合膳食结构记录', status: '持续进行中', org: '示例儿童医学中心营养科', adverseNote: '无' }
      ],
      questions: [
        { id: 'qb-1', date: '2026-10-15', text: '目前 BMI SDS 已下降超过 1.0 SD，Setmelanotide 是否维持 2.0 mg/d？皮肤黑色素沉着多久复查一次皮肤镜？', status: '待问医生', is_private: false }
      ],
      hospitals: [
        { id: 'hb-1', name: '示例儿童医学中心（内分泌科 / 皮肤科）', role: '长期随访医院', note: '已登记罕见病随访编号' }
      ],
      reports: [
        { id: 'rb-1', title: 'LEPR 基因检测及家系 Sanger 验证报告', date: '2026-04-18', type: '基因报告', status: '已整理', source: '手工录入（合成示例）' },
        { id: 'rb-2', title: '第 24 周代谢共病与肝脏超声复查单', date: '2026-10-14', type: '检验报告', status: '已整理', source: '手工录入（合成示例）' }
      ],
      mind: [
        { id: 'mb-1', kind: 'feel', role: '家长（父亲）', date: '2026-10-14', text: '孩子最近不再半夜翻冰箱了，在学校体育课也能跟上同学，全家都松了一口气。', impact: '生活质量改善', is_private: false }
      ],
      savedTrials: []
    }
  };

  var FICTIONAL_TRIALS = [
    {
      trialKey: 'FICTIONAL-MO-01',
      fictional: true,
      title: '【虚构示例】LEPR/POMC/PCSK1 双等位基因肥胖患者 MC4R 激动剂长期随访观察研究',
      studyType: 'Interventional',
      phase: 'Phase 3',
      status: 'RECRUITING',
      country: 'China',
      sponsor: '示例儿科内分泌协作组（虚构）',
      registryNumbers: [],
      sourceUrl: '',
      note: '仅用于演示匹配卡片结构，不含真实临床登记号。'
    },
    {
      trialKey: 'FICTIONAL-MO-02',
      fictional: true,
      title: '【虚构示例】早发重度肥胖儿童基因分型与 Dykens 食欲行为自然史队列研究',
      studyType: 'Observational',
      phase: 'N/A',
      status: 'RECRUITING',
      country: 'Global',
      sponsor: '示例罕见病登记网络（虚构）',
      registryNumbers: [],
      sourceUrl: '',
      note: '仅用于演示观察性研究对照差异，不含真实临床登记号。'
    }
  ];

  var SNAPSHOT_META = {
    snapshotDate: '2026-11-26',
    recordCount: 89,
    relevant: 35,
    channels: [
      { sourceId: 'ctv', state: 'SUCCESS' }
    ]
  };

  var REAL_SAMPLE_TRIALS = [];

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  global.DEMO_DATA = {
    APP_INFO: APP_INFO,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    PROFILES: PROFILES,
    FICTIONAL_TRIALS: FICTIONAL_TRIALS,
    REAL_SAMPLE_TRIALS: REAL_SAMPLE_TRIALS,
    SNAPSHOT_META: SNAPSHOT_META,
    clone: clone
  };
})(typeof window !== 'undefined' ? window : globalThis);
