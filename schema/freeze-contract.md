# 数据契约冻结声明（monogenic-obesity-workbench）

- **冻结基准**：`schema/0001_initial.sql`
- **SHA-256**：`502b2877205bd5211d6847ba4aa920474153c86fa40f134e7774ee2e8dda1ae7`
- **迁移纪律**：只增不改，所有结构变更均以增量迁移文件追加；严禁出现 `diagnosis`、`risk_level`、`eligible` 等判读类列名。
