# 开发计划（DEV-PLAN · monogenic-obesity-workbench）

## 1. 选定理由与认领
- **病种**：单基因非综合征性肥胖（罕见病 #50 / 288 · 小衡宝 BalancePal）
- **认领 Issue**：`xyb-openharness-dsh-plugins/.github#159`（已带 `claim` + `claimed` 标签）
- **选定原因**：R3 罕见遗传内分泌疾病，随访高度结构化（LEPR/MC4R/POMC/PCSK1/LEP 基因分型 + BMI SDS + Dykens 食欲评分 + Setmelanotide 用药），与既有代谢/普通肿瘤工作台差异明显。

## 2. 里程碑规划（M0–M9）
- M0 骨架与基线 check
- M1 医学约束调研、用户研究（诚实标注 0 访谈/0 审核）、SPEC 与 G1 签认
- M2 交互原型（两套合成档案 `mo-a`/`mo-b`、两栏导航、3D 指标卡、一图秀、疾病概要整页）与 G2 签认
- M3 17 表 SQLite Schema 冻结与 G3 签认
- M4 `unified-trial-mcp` 临床试验真实快照（89 条）
- M5 全栈 `dsh/` 双形态、MinerU 六部件、14 条自定义 AI 面板契约、10 项单测与 V1
- M6 实渲截图验收、npm pack 与本机 DSH Desktop profile 装机
