# 架构重构记录（进行中，尚未验收）

## 可恢复基线

当前线上提交：`2deb08d`。GitHub 备份分支：`backup/pre-architecture-2026-11-30`。
工作分支：`refactor/content-architecture`。未经完整验收不得合并 main 或改变 Pages 发布来源。

## 已发现的问题

- 12 份相同入口 HTML 由手动同步维护，未来容易遗漏。
- content.json 不是最终显示内容：Nachtorchidee 仍保存旧名称 Resonante Bühne，部分说明保留已删除的 Role/Tools。
- HTML 内双语覆盖函数、script.js 的语言状态、content.js 异步覆盖并存。
- 卡片点击与项目通过固定编号对应，增加或隐藏作品容易错位。
- 活动为硬编码 HTML，没有按 Europe/Berlin 自动归档。
- 发布仓库包含 238 个素材文件，约 291 MB；需要先核对实际引用再清理重复，不能删除原片。
- noindex 是搜索引擎策略，不是隐私保护；公开 Git 仓库中的 Draft 数据仍可被读取。

## 选择的方案

保留原生 HTML/CSS/JavaScript，不迁移大型框架。使用 Node LTS 静态构建，将可编辑 JSON 数据与模板、运行逻辑分离。所有独立目录入口由同一源模板生成至 _site，GitHub Actions 仅上传 _site。构建检查失败禁止部署。

计划维护入口：

- content/site.json：导航、个人简介、联系方式、公共英德文案。
- content/works.json：稳定项目 ID、双语内容、状态、排序、素材、视频、署名、合作者和页面模块。
- content/events.json：ISO 日期、时间、Europe/Berlin 时区、场馆城市、关联作品与发布状态。
- config/routes.json：稳定页面 ID 和双语路径，兼容旧 hash。
- projects/<id>/：可选独立模板、CSS、JavaScript。现有独立艺术表达保留，不套统一模板。
- assets/<id>/：公开素材；原片单独保存，禁止将私人素材提交到公开仓库。

不能把未经确认的缺失德文自动翻译。迁移时逐字段记录当前显示值；相同作品名、专业术语和原先英文项目正文保留原文并明确标记，而非伪造新译文。

活动日期规则：含结束日期的活动在德国当地结束日之后归档；有精确结束时刻则按时刻归档。仅提供开始时间的活动保持至当日结束，避免演出开始后即消失。排序及夏令时必须有测试。

发布状态规则：draft 不生成页面、索引或素材清单；archived 默认不在首页，既有公开 URL 保留；published 按配置展示。秘密草稿不能放在公开仓库，即使构建忽略也不安全。

## 验收清单（尚未执行）

- 固定基线视口：桌面、移动；DE 默认与 EN。
- 比对 Work 卡片顺序、滚动轨道、Hover、文字细线、动态扫描线。
- 比对个人页、Kontakt、Termine 和全部项目页。
- Moo 所有家族、产品、追溯、Subject 链路及键盘操作。
- Jerusalem 首次从 5 秒播放、自然循环；Nachtorchidee 滚动动画；Overlap 视频入口。
- 各路径直接打开、刷新、旧 hash、语言互换、前进/后退。
- 柏林日期、夏令时、跨日活动、无活动 STANDBY、草稿过滤、缺失翻译和素材。
- 构建失败不部署，CNAME 和 noindex 不变，公开产物不含草稿。

本文件是实施计划，不代表上述功能已实现。MAINTENANCE.md 应在数据格式实现、示例实际通过构建后交付，避免给出不能使用的说明。
