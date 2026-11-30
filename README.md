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
