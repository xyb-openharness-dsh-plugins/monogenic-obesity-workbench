/* 36 号 · 疾病概要数据（小衡宝 · 单基因非综合征性肥胖） */
(function (global) {
  'use strict';

  global.DISEASE_PRIMER = {
    title: '单基因非综合征性肥胖（Monogenic Non-syndromic Obesity）',
    subtitle: '第 ② 层患者向解释 · 不构成诊断或治疗选择 · 具体方案请以主诊医生评估为准',
    disclaimer: '本页仅用于帮助患者与家长理解公开医学资料与就诊沟通背景；「选哪个方案 / 是否适合某项靶向治疗」固定出口：这一句需要问你的医生。',
    sections: [
      {
        id: 'definition',
        title: '定义',
        intro: '单基因非综合征性肥胖是指由单个基因致病性变异引起的早发重度肥胖，主要累及下丘脑瘦素-黑皮质素（Leptin–Melanocortin）饱腹感调控通路，通常不伴随智力障碍、多指/趾畸形或视网膜色素变性等综合征表现。',
        points: [
          '核心致病基因包括 LEP（瘦素）、LEPR（瘦素受体）、POMC（阿黑皮素原）、PCSK1（前蛋白转化酶 1）及 MC4R（黑皮质素-4 受体）等。',
          '典型临床特征为婴幼儿期（常 < 5 岁）起病的快速体重增长、显著的食欲亢进（Hyperphagia，持续饥饿与觅食行为）以及部分通路伴随的垂体/肾上腺轴异常。',
          '本工作台仅记录已确认的基因检测、体格测量与化验事实，不替代遗传咨询或内分泌科诊断。'
        ],
        sources: [
          {
            org: 'Orphanet',
            doc: 'Non-syndromic genetic obesity (ORPHA:98267 / ORPHA:77828)',
            version: '官方罕见病目录条目',
            url: 'https://www.orpha.net/en/disease/detail/98267',
            entry: true,
            kind: 'hub',
            note: 'Orphanet 公开罕见病知识库条目'
          },
          {
            org: 'OMIM',
            doc: 'LEPR (#601665) / MC4R (#155541) / POMC (#609734)',
            version: 'Online Mendelian Inheritance in Man',
            url: 'https://omim.org/entry/601665',
            entry: true,
            kind: 'hub',
            note: 'OMIM 公开基因与表型数据库'
          }
        ]
      },
      {
        id: 'evidence',
        title: '医学资料规范和指南情况',
        intro: '国际内分泌学会与欧美罕见病协作组已针对儿童早发重度肥胖及单基因肥胖发布诊疗共识，强调早筛基因、综合管理与定期代谢评估。',
        points: [
          'Endocrine Society 2017 儿童肥胖临床实践指南：建议对 5 岁前起病的重度肥胖、伴显著食欲亢进或家族史的患儿进行单基因肥胖基因检测评估。',
          '中国《第二批罕见病目录》（2023 年公布）第 50 号已正式纳入「单基因非综合征性肥胖」，推动国内多学科诊疗与基因检测规范化。',
          '临床随访重视年龄性别校正的 BMI SDS（Z-score）与身高同步变化，结合 Dykens 食欲亢进问卷与胰岛素抵抗、肝功能（ALT）及血脂定期复查。'
        ],
        sources: [
          {
            org: 'Endocrine Society / PubMed',
            doc: 'Pediatric Obesity—Assessment, Treatment, and Prevention (PMID 28323919)',
            version: '2017 · PMID 28323919',
            url: 'https://pubmed.ncbi.nlm.nih.gov/28323919/',
            original: true,
            kind: 'fulltext',
            note: 'PubMed 官方题录与摘要页'
          }
        ]
      },
      {
        id: 'landscape',
        title: '目前治疗全景概要',
        ordering: {
          mode: 'source-order',
          sourceUrl: 'https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-first-treatment-weight-management-people-certain-rare-genetic-conditions',
          rationale: '按基础生活方式干预、替代/靶向药物与多学科随访的公开指南顺序呈现，不作方案优劣排序'
        },
        intro: '单基因非综合征性肥胖的管理需要「结构化生活环境干预 + 病因特异性靶向/替代治疗 + 代谢共病监测」多学科协同。',
        points: [
          '多学科饮食与行为干预：是所有基因亚型的基础，重点在于家庭食物环境控制、规律进餐结构、适龄运动与心理支持，减轻家长与患儿照护负担。',
          '病因特异性药物：极少数 LEP 基因双等位基因功能缺失患者可在专科评估下使用重组人瘦素（Metreleptin）；POMC、PCSK1 或 LEPR 双等位基因致病性变异患者，国际已获批 MC4R 激动剂 Setmelanotide（国内可及性与适应证请咨询主诊医生与核对官方说明书）。',
          '代谢共病管理：定期监测空腹胰岛素、HOMA-IR、HbA1c、ALT 及血脂。以上全景仅列公开医学路径，不代表任何一项适合你，具体「是否适合某种药物或剂量如何调整」，这一句需要问你的医生。'
        ],
        table: {
          head: ['干预维度', '公开常见路径（不替代个体化医嘱）'],
          rows: [
            ['基础干预', '家庭食物环境管理、个体化营养支持与适龄体能活动'],
            ['通路靶向/替代', 'Setmelanotide（MC4R 激动剂，针对特定 POMC/PCSK1/LEPR 变异）或 Metreleptin（LEP 缺乏）'],
            ['共病随访', '定期评估 BMI SDS、Dykens 食欲评分、糖脂代谢与肝脏超声']
          ]
        },
        sources: [
          {
            org: 'FDA',
            doc: 'FDA approves Setmelanotide (IMCIVREE) for chronic weight management in POMC, PCSK1, or LEPR deficiency',
            version: '2020-11 官方公告',
            url: 'https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-first-treatment-weight-management-people-certain-rare-genetic-conditions',
            entry: true,
            kind: 'hub',
            note: 'FDA 官方批准新闻稿与适应证说明'
          },
          {
            org: 'EMA',
            doc: 'Imcivree (setmelanotide) EPAR',
            version: 'EMA 官方评估报告入口',
            url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/imcivree',
            entry: true,
            kind: 'hub',
            note: '欧洲药品管理局公开药品评估页'
          }
        ]
      },
      {
        id: 'trend',
        title: '发展趋势',
        intro: '以下仅列已发表或已公开登记的客观临床研究与药物研发事实，不作疗效推荐或预后推断。',
        points: [
          '2020 年：Clément 等人在《The Lancet Diabetes & Endocrinology》发表 III 期研究（PMID 33137293），报道 Setmelanotide 在 POMC 与 LEPR 缺乏重度肥胖患者中的体重与饥饿感变化结果。',
          '2022–2025 年：Setmelanotide 适应证扩展及针对低龄儿童（2–5 岁）、杂合子 MC4R 通路变异及下丘脑性肥胖的多项临床研究持续推进（如 EMANATE 等）。',
          '新型口服 MC4R 激动剂与 GLP-1 受体激动剂在单基因肥胖人群中的联合或序贯探索，正在国际多中心临床试验中陆续开展。'
        ],
        sources: [
          {
            org: 'The Lancet Diabetes & Endocrinology / PubMed',
            doc: 'Efficacy and safety of setmelanotide in individuals with obesity due to POMC or LEPR deficiency (Phase 3)',
            version: '2020 · PMID 33137293',
            url: 'https://pubmed.ncbi.nlm.nih.gov/33137293/',
            original: true,
            kind: 'fulltext',
            note: 'PubMed 官方题录与摘要页'
          }
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
