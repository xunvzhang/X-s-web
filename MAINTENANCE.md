> 2026-12-03 更新：用户已批准正式上线及开放 Google 收录。此次启用 `.github/workflows/deploy.yml`；下文“禁止部署／未批准上线／保留 noindex”均为此前验收阶段的历史记录。今后 main 提交通过构建与测试后自动部署，收录设置为 index, follow，并生成 robots.txt 与 sitemap.xml。

# 网站维护说明（重构分支预览版）

> 当前不是正式发布版本。工作分支为 `refactor/content-architecture`，线上仍为 main。已提供逐页截图与本地预览，等待人工视觉验收；不要合并或修改 Pages 设置。

## 日常要编辑什么

| 要改的内容 | 文件 |
| --- | --- |
| 新演出、日期、地点、活动描述 | `content/events.json` |
| 作品封面、顺序、状态、通用页面描述 | `content/works.json` |
| 个人简介、联系信息、导航、公共英德文案 | `content/site.json` |
| Jerusalem 的正文、视频、照片 | `content/works.json` 中的 `ein-traum` |
| Moo 的卡片文案 | `content/moo-copy.json`、`content/moo-families.json` |
| 现有项目正文段落 | `content/works.json` 对应作品的 `body.paragraphs` |
| 新上传的公开图片、视频 | `assets/项目名/` |
| 特殊项目独立布局 | `content/projects/项目名.html`，通常不需日常修改 |

正常增加活动、修改简介、更换封面和调整顺序，不需要修改 `src/runtime/`、CSS 或构建脚本。Moo 独立卡片的文案已提取到上述两个数据文件；含 HTML 的卡片片段只改标签之间的文字，保留标签与类名。新增特殊卡片结构属于交互开发。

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
- `display` 是为保留旧页面日期排版而设置的可选展示覆盖。旧记录有 `displaySnapshot`，只要日期、时间、场馆或城市改变，旧显示覆盖自动失效，改用新字段。无需同步改两个地方；新记录让 display 为空即可。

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

通用项目支持普通文本和轻量 Markdown。可增加以下 `body` 字段；支持段落、1–3 级标题、列表、粗体和斜体，原始 HTML 会转义：

```json
"body": {
  "format": "markdown",
  "source": {
    "de": "## Hintergrund\n\nBeispieltext.",
    "en": "## Background\n\nExample text."
  }
}
```

通用项目的 `video`、`photography`、`collaborators`、`technicalSupport`、`performances` 会显示在页面上。例如：

```json
"video": [{"id": "film", "url": "https://youtu.be/njBh38roZPc", "title": "Project film"}],
"photography": [{"file": "assets/overlap-cover.jpg", "credit": "© Photographer"}],
"collaborators": ["Collaborator name"],
"technicalSupport": ["Support name"],
"performances": ["2027 · Venue · City"]
```

以上只是维护示例，不会自动加入真实作品。作品 URL 在该作品 `url.de/en` 中管理；共用页面的路由在 `config/routes.json`。不要随意改已公开 URL，避免外部旧链接失效。

独立项目仍使用自己的 HTML 与交互模块。扩展时可设置 `module.css`、`module.js`，文件放在 `src/projects/项目名/`，构建会自动载入。这是新增艺术表达的开发入口，不影响现有作品。

## 换图片与视频

在 GitHub 的 `assets/项目名/` 上传可公开文件，名称建议小写英文字母、数字、短横线，不用空格。修改作品的 `cover` 和 `hover`。通用封面和 Hover 会自动进入构建产物。其他新增项目素材列入作品 `media` 数组。

独立项目的视频统一在 `content/works.json` 对应作品的 `video` 中，保留原来的 `id`，只替换 `url`。Jerusalem 的 `visual-loop` 是本地循环视频，`full-performance` 是完整演出链接；首轮 5 秒起播及后续自然循环保留在独立模块中。其他视频也保留原来的自动播放设置。

摄影路径与署名在作品 `photography` 中。原素材不删除、不覆盖；替换时用新文件名。既有 238 个公开素材逐字节保留，现有预览缩略图继续复用。新 PNG 只做无损压缩，解压后的图像数据必须一致，不会自动缩小图片或降低视频质量。报告在 `reports/build-media.json`。如需额外缩略图尺寸或有损压缩，需要另行确认画质。

`reports/media-inventory.json` 包含全部素材的大小、校验值、静态和已展开动态引用。没有找到直接引用的文件仍保留，不把它们自动视为可删除文件。

## 顺序、隐藏与重新发布

`order` 越小，首页越靠前。作品 ID 与顺序无关，不要为了排序改 ID。

- `published`：首页可见，生成项目页。
- `archived`：从首页隐藏，保留旧项目 URL。
- `draft`：不生成该项目页，不进入公开作品数据。

公开仓库里的 Draft 源文件和 Git 历史仍可被别人读取。秘密草稿、未经许可照片和私人文件必须留在仓库外。既有公开素材清单会保留旧媒体，隐藏作品不代表撤回历史上已经公开的媒体。

## 英德双语与简介

每个双语字段包含 `de` 与 `en`。不懂或未确认的翻译不要编写；现有两种语言中原本相同的专业术语和英文项目正文按原样保留。

简介在 `content/site.json` 的 `about.de`、`about.en`，可按段落编辑。联系信息在同一文件的 `contact`。导航在 `navigation`。

独立项目正文段落在 `body.paragraphs`，英德字段已绑定语言切换。原来没有德文版本的段落，两种语言保留相同原文。独立页面中的固定艺术标签、特殊卡片结构仍保留在对应 HTML 片段，不自动翻译。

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

## 如何看预览与验收结果

打开 `reports/visual/index.html`，可以并排看 9 个页面、两种语言、桌面与移动尺寸的 36 组对比（72 张原截图）。完整记录在 `reports/ACCEPTANCE.md`；截图是视口截图，不等于每个动画帧和所有滚动位置已验证。

本地 `npm run check` 成功不代表已经上线。在 GitHub 的 Actions 查看验证工作流是否绿色，可下载 `portfolio-preview` 产物；正式启用部署以后，还需要确认部署任务成功，并在自定义域名刷新核对内容。当前分支不会部署。

## 2026-12-03 语言地址调整

现在切换语言不会添加 `?lang=de/en`，浏览器会记住选择。首次默认德语；旧带 lang 的链接仍可访问，随后自动清除参数。英语 Events / Contact 仍使用对应英文路径。截图对比中的旧参数地址仅用于此前验收记录。
