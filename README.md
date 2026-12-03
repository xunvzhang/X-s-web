> 2026-12-03 更新：用户已批准正式上线及开放 Google 收录。此次启用 `.github/workflows/deploy.yml`；下文“禁止部署／未批准上线／保留 noindex”均为此前验收阶段的历史记录。今后 main 提交通过构建与测试后自动部署，收录设置为 index, follow，并生成 robots.txt 与 sitemap.xml。

# Xinyun Zhang portfolio — refactor preview

No production deployment is enabled on this branch. See [MAINTENANCE.md](MAINTENANCE.md) for Chinese maintenance instructions and [reports/ACCEPTANCE.md](reports/ACCEPTANCE.md) for actual acceptance status.

```sh
npm run dev
npm run check
```

```
content/          editable site, works, events, independent project bodies
config/           centralized routes and existing public media inventory
src/templates/    shared page shell and preserved card layouts
src/runtime/      router, background, isolated project interactions
assets/           original public media, unchanged
scripts/          build, local preview, validation, baseline and inventory
examples/         tested example content records
tests/            automated data and build tests
reports/          test results, asset inventory, link and acceptance results
_site/            generated preview (ignored; do not edit)
architecture/     design record and inactive deployment proposal
```

Optional isolated sample preview (does not edit live content):

```sh
node scripts/preview-example.mjs
# http://127.0.0.1:8897/example-work/
```

The 72 comparison screenshots and visual review index are in `reports/visual/`.
Project URLs belong to `content/works.json`; shared routes belong to `config/routes.json`.
Moo's content is in `content/moo-copy.json` and `content/moo-families.json`; its interaction logic remains independent.
