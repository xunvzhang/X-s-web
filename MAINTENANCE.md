# 网站维护说明（重构分支预览版）

> 当前不是正式发布版本。工作分支为 `refactor/content-architecture`，线上仍为 main。完整视觉验收未完成；不要合并或修改 Pages 设置。

## 日常要编辑什么

| 要改的内容 | 文件 |
| --- | --- |
| 新演出、日期、地点、活动描述 | `content/events.json` |
| 作品封面、顺序、状态、通用页面描述 | `content/works.json` |
| 个人简介、联系信息、导航、公共英德文案 | `content/site.json` |
| Jerusalem 的正文、视频、照片 | `content/jerusalem.json` |
| 现有项目正文段落 | `content/works.json` 对应作品的 `body.paragraphs` |
| 新上传的公开图片、视频 | `assets/项目名/` |
| 特殊项目独立布局 | `content/projects/项目名.html`，通常不需日常修改 |

正常增加活动、修改简介、更换封面和调整顺序，不需要修改 `src/runtime/`、CSS 或构建脚本。已有 Moo 特殊卡片中的长文仍在独立 `src/runtime/moo.js` 中，这是本轮尚待进一步数据化的部分，不要把它误当成已完成的统一内容管理。

## 本地启动

需要 Node.js 22 或更高版本；推荐 Node.js 24。没有第三方运行依赖，不需要数据库。

在仓库目录打开终端：

```sh
npm run dev
```

访问 http://127.0.0.1:8894/portfolio/ 。修改后重新运行构建并刷新浏览器：

```sh
npm run build
npm test
```

其他命令：

```sh
npm run check   # 构建与自动测试
npm run preview # 预览已有 _site，不重新构建
npm run links   # 在线检查外部链接，报告写入 reports/external-links.json
node scripts/media-inventory.mjs
```

原版对比：

```sh
node scripts/baseline.mjs
SITE_DIR=.baseline PORT=8895 npm run preview
```

原版为 http://127.0.0.1:8895/portfolio/ 。端口被占用时更换 PORT。不要直接双击 HTML，页面需由本地服务器打开。

## 在 GitHub 编辑

进入重构分支，打开对应 JSON 文件，点击铅笔编辑。JSON 的字段名和字符串使用英文双引号；数组中相邻记录用逗号分隔，最后一条后面不加逗号。提交前确认没有把私人素材或秘密草稿上传到公开仓库。

当前 Commit 只运行校验并生成预览产物，不会发布线上。正式发布流程需要你批准后另行启用。

## 新增活动

复制 `examples/event.json` 的完整记录，追加到 `content/events.json` 数组中。该示例已经通过测试：

```json
{
  "id": "example-concert",
  "name": {"de": "Beispielkonzert", "en": "Example concert"},
  "description": {"de": "Beispielbeschreibung.", "en": "Example description."},
  "type": {"de": "Konzert", "en": "Concert"},
  "startDate": "2027-06-19",
  "endDate": "2027-06-19",
  "time": "19:00",
  "endTime": "21:00",
  "venue": "Example venue",
  "city": "Düsseldorf",
  "officialUrl": "",
  "collaborators": [],
  "works": ["overlap"],
  "status": "draft",
  "display": {"de": "", "en": ""},
  "legacyClass": ""
}
```

每次使用时给它一个新的 `id`。确认内容可公开后，把 `draft` 改成 `published`。

- 日期固定 `YYYY-MM-DD`，时间固定 `HH:MM`，均按 Europe/Berlin 理解。
- 有结束时间时，过该时刻后归档；没有结束时间时，保留至结束日期当天结束。
- 浏览器打开页面、恢复标签页时及每 30 秒重新分类；没有 Git 提交也会归档。
- Upcoming 正序，Past 倒序。没有 Upcoming 时显示 STANDBY。
- 使用访问者设备时间转换德国时区，设备时钟错误会影响判断；没有引入外部授时服务。
- `works` 填现有作品 ID，可以为空，不填作品标题。
- `display` 是为保留旧页面日期排版而设置的可选展示覆盖。修改旧活动日期和地点时，应同时更新两个语言的 display，或将它们清空，自动显示日期、时间和地点。

## 新增作品

复制 `examples/work.json`，追加到 `content/works.json`。这个示例用现有公开图片，通过了发布与草稿构建测试；正式使用时替换图片和文案：

```json
{
  "id": "example-work",
  "title": "EXAMPLE WORK",
  "year": 2027,
  "category": {"de": "Installation · 2027", "en": "Installation · 2027"},
  "description": {"de": "Beispieltext für ein neues Werk.", "en": "Example description for a new work."},
  "cover": "assets/overlap-cover.jpg",
  "hover": "assets/overlap-hover.jpg",
  "url": {"de": "example-work", "en": "example-work"},
  "order": 5,
  "status": "draft",
  "template": "generic",
  "video": [],
  "photography": [],
  "collaborators": [],
  "technicalSupport": [],
  "performances": [],
  "media": []
}
```

`generic` 用于普通项目，不会替换现有作品的独立布局。`independent` 保留完全独立的页面结构与交互。首次设计全新独立交互仍需要开发，不应该承诺任意艺术表达都能只靠数据配置完成。

正文格式目前是普通段落及现有 HTML 片段。`body.format` 是后续 Markdown/CMS 适配入口，当前未实现 Markdown 解析；不要将 Markdown 当成已支持格式。

`video`、摄影、合作者和技术支持字段已预留，但通用模板尚未自动呈现所有这些字段；独立项目原有署名保留在片段中。新增视频展示仍需完成模板适配，不能仅填写空闲字段就认为已经显示。

## 换图片与视频

在 GitHub 的 `assets/项目名/` 上传可公开文件，名称建议小写英文字母、数字、短横线，不用空格。修改作品的 `cover` 和 `hover`。通用封面和 Hover 会自动进入构建产物。其他新增项目素材列入作品 `media` 数组。

Jerusalem 的 `visualVideo` 与 `youtubeUrl` 在 `content/jerusalem.json` 中。其首轮 5 秒起播及后续自然循环逻辑保留在独立模块，日常只换链接，不修改播放代码。

现有其他独立项目的视频链接仍在对应 `content/projects/*.html` 中；统一视频字段映射尚未全部完成。

原素材不删除、不覆盖；替换时使用新文件名。构建当前逐字节复制素材，没有有损压缩。完整的动态引用审核完成前，不实施自动清理。原始摄影署名要和对应作品一起保留。

## 顺序、隐藏与重新发布

`order` 越小，首页越靠前。作品 ID 与顺序无关，不要为了排序改 ID。

- `published`：首页可见，生成项目页。
- `archived`：从首页隐藏，保留旧项目 URL。
- `draft`：不生成该项目页，不进入公开作品数据。

公开仓库里的 Draft 源文件和 Git 历史仍可被别人读取。秘密草稿、未经许可照片和私人文件必须留在仓库外。既有公开素材清单会保留旧媒体，隐藏作品不代表撤回历史上已经公开的媒体。

## 英德双语与简介

每个双语字段包含 `de` 与 `en`。不懂或未确认的翻译不要编写；现有两种语言中原本相同的专业术语和英文项目正文按原样保留。

简介在 `content/site.json` 的 `about.de`、`about.en`，各有三段。联系信息在同一文件的 `contact`。导航在 `navigation`。

独立项目 `body.paragraphs` 的语言切换绑定尚未全部实现；当前使用既有英文正文，符合原显示内容，但不能承诺改 de 字段后所有独立模块都会同步显示。

## 校验与失败恢复

`npm run check` 检查数据、重复 ID、路径、时间、关联、素材以及构建产物。外部网站可用性另运行 `npm run links`，因为第三方限流、离线或迁移可能导致失败。

构建先在临时目录生成，成功后替换本地 `_site`。校验失败不会覆盖已有预览。测试报告见 `reports/tests.txt`。

## 正式部署：当前禁止操作

已经提供 `architecture/deploy.yml.example`，它不是生效工作流。待完整验收和你明确批准后，才可将其启用，并把 Pages 的来源调整为 GitHub Actions。它只在构建和测试成功后发布 `_site`，保留 CNAME 和 noindex。

目前 `.github/workflows/validate.yml` 只有验证及下载预览产物，不包含部署步骤。当前不要合并 main；原来根目录直接发布方式不能直接用于重构源代码。

## 撤销与回滚

普通内容改错：在 GitHub 找到错误提交，用 Revert 创建反向提交；或用编辑界面恢复该文件之前的内容，再运行校验。不使用强制推送。

本地撤销一个提交：

```sh
git revert 提交编号
npm run check
```

重构前完整备份是 `backup/pre-architecture-2026-11-30`，对应 `2deb08d`。在正式迁移发布方式后回滚旧站，不仅要恢复旧代码，还要恢复原 Pages 分支根目录发布设置；这属于正式部署操作，需批准。重构期间线上未改变，无需回滚线上。

## 尚未完成的验收

请查看 `reports/ACCEPTANCE.md`。当前不能宣称已经完成全站移动端、双语逐页截图对比，也不能宣称所有旧交互和私人草稿处理已完全验收。
