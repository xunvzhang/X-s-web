# 网站文字

| 页面 | 在 GitHub 编辑 | 查找 |
| --- | --- | --- |
| 个人介绍 | [简介](https://github.com/xunvzhang/X-s-web/edit/main/content/site.json) | `about`，每段一行 |
| Kontakt / Contact | [邮箱和联系页](https://github.com/xunvzhang/X-s-web/edit/main/content/site.json) | `contact` 下的 `email` 和 `sections` |
| Termine / Events | [演出与展览](https://github.com/xunvzhang/X-s-web/edit/main/content/events.json) | 搜活动名，修改 `name`、`description`、`startDate`、`endDate`、`time`、`venue`、`city` |
| 导航和活动栏目 | [栏目名称](https://github.com/xunvzhang/X-s-web/edit/main/content/site.json) | `navigation` 和 `events` |
| Arbeiten / Work | [作品列表](https://github.com/xunvzhang/X-s-web/edit/main/content/works.json) | `title`、`category`、`cover`、`hover`、`order` |

## 作品正文

打开 [works.json 编辑页](https://github.com/xunvzhang/X-s-web/edit/main/content/works.json)，按 ⌘F 或 Ctrl+F 搜索网页上的一句原文。也可以先用下表左侧的链接定位作品，再点铅笔。

| 作品 | 正文位置 |
| --- | --- |
| [Ein Traum von Jerusalem](works.json#L3) | `description` 是页面加载后显示的介绍。下方 `paragraphs` 最后三段是初始页面的同一份文字，修改时两处保持一致。 |
| [Overlap](works.json#L111) | `body` → `paragraphs`，依次为介绍、演出记录和技术支持 |
| [Post-Symphonic Poem](works.json#L198) | `body` → `paragraphs`，视频下方的两段介绍 |
| [Moo(?)](works.json#L259) | `body` → `paragraphs`，介绍与团队署名。互动卡片另见 [卡片文字](https://github.com/xunvzhang/X-s-web/edit/main/content/moo-copy.json) 和 [系列与追溯档案](https://github.com/xunvzhang/X-s-web/edit/main/content/moo-families.json)。 |
| [Nachtorchidee](works.json#L326) | `body` → `paragraphs`，目前只有摄影占位文字 |

部分固定小标题和图注仍在 [projects](projects/) 里的同名文件，例如 Overlap 的照片日期和 Post-Symphonic Poem 的 Camel、Lion、Child。只改标签之间的文字，保留双花括号里的占位符。

## 保存

`de` 对应德语页面，`en` 对应英语页面。部分作品在两个版本都使用英文。保留引号、逗号及段落中的 `<em>`、`<br>` 等格式标记。

点击 **Commit changes** 提交到 `main` 后，网站会自动检查和发布。可在 [Actions](https://github.com/xunvzhang/X-s-web/actions/workflows/deploy.yml) 查看结果。

[新增活动、上传图片与恢复旧版本](../MAINTENANCE.md)
