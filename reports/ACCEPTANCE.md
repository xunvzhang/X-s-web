# 验收记录（未批准上线）

基线：2deb08d，当前分支 refactor/content-architecture。线上 main 未改变。

## 已验证

- 本地构建成功，独立目录自动生成；CNAME、noindex 保留。
- 单元测试结果见 tests.txt。
- 全部 238 个原公开素材与构建产物逐字节相同；没有重编码、删除或降低质量。
- 浏览器确认：首页卡片进入 Jerusalem、直接打开/刷新 Jerusalem、Moo 产品 10 → Trace → Subject 10 链路。
- Jerusalem 页面和视频入口正常，原生循环逻辑未改写。
- 当前样式文件未经修改，字体文件与媒体未经修改。

## 尚未完成，不能标记为视觉验收通过

- 桌面和移动、英德双语、所有页面的逐页截图矩阵及像素对比。
- 全部 17 个 Moo 家族、Nacht 滚动、触控/键盘、各路由前进后退的完整回归。
- 新增 generic 项目的完整浏览器交互回归及完整私人草稿隔离审计。
- 所有动态媒体路径已能匹配的完整引用清单；media-inventory.json 无静态引用的项目不代表可删除。

## 已知行为变化

活动按时间排序，Fifth Box（2024-12-27）排在群展（2024-12-11）前面。没有变更文案。
没有精确结束时间时，活动保留到德国当地当天结束。每 30 秒及页面恢复可见时重新判断。

## 人工对比方法

运行 scripts/baseline.mjs，在 8895 预览原版；8894 预览重构版。使用同一浏览器、同样视口（建议 1440×900、390×844），分别检查以下路径的 DE 和 ?lang=en：
portfolio、termine/events、xinyun-zhang、kontakt/contact、ein-traum-von-jerusalem、overlap、post-symphonic-poem、moo、nachtorchidee。
动态视频/扫描线随时间变化，不能把不同动画帧当成布局退化；需要同一阶段交互对比。
