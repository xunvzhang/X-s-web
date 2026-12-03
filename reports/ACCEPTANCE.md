> 2026-12-03 更新：用户已批准正式上线及开放 Google 收录。此次启用 `.github/workflows/deploy.yml`；下文“禁止部署／未批准上线／保留 noindex”均为此前验收阶段的历史记录。今后 main 提交通过构建与测试后自动部署，收录设置为 index, follow，并生成 robots.txt 与 sitemap.xml。

# 本地验收记录（未批准上线）

日期：2026-12-01。原版基线：`2deb08d`；工作分支：`refactor/content-architecture`。未合并 main，未改 Pages 发布来源，未部署。

## 自动检查

运行 `npm run check`，结果保存在 `tests.txt`。覆盖真实数据、重复 ID、状态、非法日期/时间、作品关联、缺失翻译、素材路径、路由冲突、Markdown 转义、视频与署名渲染、隐藏作品、构建失败保留旧产物、原素材一致性和 PNG 无损处理。

`node scripts/check-baseline.mjs` 检查所有原页面目录入口、页面 ID、自定义域名及 noindex。全部原公开素材共 238 个，逐字节与构建产物相同。样式文件和字体没有重写。

测试通过不代表用户已经接受视觉，也不能替代真实手机和第三方视频播放检查。

## 截图对比

`visual/index.html` 包含 36 组并排对比、72 张原截图：9 个页面 × DE/EN × 桌面 1440×900 / 移动 390×844。四张 overview 便于总览，原图可点击查看。`visual/metrics.json` 保存像素差异统计。

已人工查看四组总览，未发现明显的布局、字号或配色退化。截图为视口截图，不是全页所有滚动位置。动态视频、扫描线和入场动画的不同帧会产生像素差异，差异数字不是自动验收结论。后续无文案变化的数据提取及 STANDBY 修复另有功能复查。

## 浏览器实际验证

- 9 个主页面可直接进入；DE → EN 保留对应页面，Kontakt 对应 Contact、Termine 对应 Events。
- Events 语言切换后，浏览器后退返回德语 Termine，前进返回英语 Events；刷新仍为对应页面。
- 移动 390×844 菜单展开、选择 Termine、再切英文 Events 正常。
- Moo 全部 17 个家族均打开产品卡片，并通过点击图片进入训练卡片及对应 Subject 档案；档案正文正常显示。
- Jerusalem 首页卡片入口和直接刷新已检查；视频首轮 5 秒起播与原生 loop 逻辑保留。未等待每条视频完整播完，不能把循环播放体验写成全部实测通过。
- 隔离示例站 `scripts/preview-example.mjs` 验证新 generic 作品可生成独立 URL、展示德文 Markdown，切英文仍在同一作品并显示英文正文。示例不写入真实作品数据。
- 新增作品发布/隐藏、全部旧作品设为 draft 后页面与专属模块不输出、无效数据构建不覆盖旧产物，均通过自动测试。

## 已知有意变化

活动按时间自动排序，因此 Fifth Box（2024-12-27）在群展（2024-12-11）之前。未改变活动文案。没有结束时间的活动保留至德国当地结束日期当天结束。页面加载、恢复可见和每 30 秒重算，无需 Git 提交。

## 需要人工确认 / 外部限制

1. 开放日的原官方 RSH 链接返回 HTTP 404。保留原地址，没有猜测替换链接。
2. Nachtorchidee 的 YouTube 嵌入在本地浏览器显示“视频不可用”，但地址 HTTP 200。需在普通浏览器/YouTube 账户中确认视频公开与嵌入权限；迁移没有更改链接。
3. 独立作品原来没有德文的正文继续显示原英文，未擅自翻译。艺术标签和独立结构也不自动翻译。
4. 46 个历史素材没有直接活动引用，仍完整保留；不能据此删除。参考 `media-inventory.json`。
5. 移动验证使用浏览器视口模拟，不等同于 iPhone Safari / Android 真机验证。精细动画、触控手势、全部滚动位置仍请人工确认。
6. 公开 Git 仓库中的草稿源文件与历史不是秘密存储；draft 只控制发布产物。私人素材不得上传公开仓库。

## 人工验收入口

`npm run dev`：http://127.0.0.1:8894/portfolio/

原版：先 `node scripts/baseline.mjs`，再 `SITE_DIR=.baseline PORT=8895 npm run preview`。

按相同语言、视口和滚动位置比较 portfolio、termine/events、xinyun-zhang、kontakt/contact、ein-traum-von-jerusalem、overlap、post-symphonic-poem、moo、nachtorchidee。批准之前保持本地预览，不上线。

## 2026-12-03 人工验收反馈修订

用户确认日期排序。已替换开放日链接（新地址 HTTP 200），活动改为同组 details 单项展开；Moo 拼贴沿用 physical-stage 的动态背景颜色、透明度及扫描线。Nachtorchidee 使用用户给出的短链接，运行时转换为嵌入地址并明确 Referrer Policy；视频 ID 未变，尚不能保证外部播放限制解除。

语言地址取消 lang 参数，浏览器保存选择；兼容旧链接并清除参数。首次默认德语，独立英语路径 events/contact 仍识别为英语。此前截图与语言 URL 测试记录为修订前基线，此次反馈需重新人工查看。
