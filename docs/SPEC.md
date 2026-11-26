# 项目规格说明书 v0.1（小衡宝 BalancePal）

状态：已自动签认（M1 阶段）。适用包：`@xyb-community/monogenic-obesity-workbench`。

## 1. 设计目标与角色边界

- **目标用户**：单基因非综合征性肥胖（*LEP* / *LEPR* / *POMC* / *PCSK1* / *MC4R* 通路）患儿家长、照护者与成年患者。
- **核心痛点**：基因报告专业术语难懂、儿童身高体重变化快需看 BMI SDS 而非单一公斤数、食欲亢进日常表现难以量化带给医生、Setmelanotide 滴定与皮肤色素沉着等不良反应缺乏连续记录、相关临床研究分散。
- **原则**：只整理患者/家长掌握的客观事实，不自动下诊断、不做临床试验入排资格裁定。

## 2. 布局与信息架构

采用经典两栏工作台布局（`business-first`，默认业务区 65%）：
- **左侧固定导航栏（`.sidebar`）**：品牌标识「衡 · 小衡宝 BalancePal」、可点击切换/新建的档案卡片、8 个带线性 SVG 图标的一级导航项、底部家族暖心文案与使用说明入口。
- **右侧工作区（`.work-area`）**：
  - 顶栏（`.topbar`）：面包屑、资料目录状态胶囊、设置、大字 `Aa` 切换、橙色「AI 对话」触发按钮、版本徽标、疾病概要 `?` 触发按钮。
  - 主视图区（`.main-shell`）：
    1. `dashboard`（今日看板）：当前档案关键概览、最近体格与代谢提醒、快速记一笔、待核对报告候选。
    2. `genetics`（基因与通路）：瘦素-黑皮质素通路示意图、基因变异位点事实卡、ACMG 分级与遗传方式记录。
    3. `metrics`（指标与一图秀）：含 `<nav class="subnav" role="tablist">` 二级页签（趋势一图秀 / 3D 翻转指标卡 / 食欲与饮食记录），展示 BMI SDS、身高体重、Dykens 评分、空腹胰岛素、HOMA-IR、HbA1c、ALT、TG 等 8 项核心指标。
    4. `treatments`（治疗与随访）：采用 32 号折叠卡（`.fold-card`）记录 Setmelanotide 靶向用药滴定、不良反应（黑色素沉着、恶心等）及营养运动多学科干预。
    5. `timeline`（病程时间线）：按时间倒序汇总基因检测、体格评估、化验与用药调整事件。
    6. `trials`（临床研究）：本地 SQLite 临床研究检索、通路关键词快捷筛选与就诊提问清单。
    7. `reports`（报告与数据）：MinerU 文档解析上传、结构化候选核对入库、资料目录挂载与 JSON 导出。
    8. `primer`（疾病概要）：整页四段式科普（定义与通路、指南与资料现状、治疗全景、发展趋势），链接全部指向可核实官方来源。

## 3. 数据与 API 契约

- 底层采用 SQLite（`node:sqlite`）存储 17 张核心表，严格禁止 `diagnosis`、`risk_level`、`eligible` 等判读列。
- 后端提供 `/bootstrap`、`/trials`、`/data-dir`、`/profiles`、`/profiles/:pk/:kind`、`/privacy`、`/export`、`/mineru/*`、`/health` 等 REST 端点，同时支持独立服务与 DSH 宿主挂载。
- `lib/client.js` 实现 DSH 原生 AI 对话面板 14 条标准契约（状态同步、草稿桥接、宽度持久化等）。

## 4. 外部信息与临床试验快照合同

- 临床试验快照通过 `scripts/fetch-monogenic-obesity-trials-2026.mjs` 生成，包含 `manifest.json`、`trials-2026.jsonl`、`monogenic-obesity_trials_2026.sqlite` 与 `README.md`。
- 疾病概要外部链接仅引用 OMIM、Orphanet、Endocrine Society、PubMed、FDA、EMA、NMPA/国家卫健委罕见病目录等权威公开来源。
