from pathlib import Path
from PIL import Image,ImageChops,ImageStat,ImageDraw
import json,html
root=Path('reports/visual');results=[]
for size in ['desktop','mobile']:
 for lang in ['de','en']:
  pairs=[]
  for before in sorted(root.glob(f'{size}-{lang}-*-before.jpg')):
   after=Path(str(before).replace('-before.jpg','-after.jpg'))
   a=Image.open(before).convert('RGB');b=Image.open(after).convert('RGB');diff=ImageChops.difference(a,b)
   name=before.name.removesuffix('-before.jpg');score=sum(ImageStat.Stat(diff).mean)/3
   results.append(dict(name=name,meanAbsolutePixelDifference=round(score,3),before=before.name,after=after.name))
   cell=Image.new('RGB',(660,260),'white');draw=ImageDraw.Draw(cell);draw.text((8,5),name+' | before / after',fill='black')
   for x,im in [(0,a),(330,b)]:im.thumbnail((325,230));cell.paste(im,(x,25))
   pairs.append(cell)
  sheet=Image.new('RGB',(660,260*len(pairs)),'white')
  for i,im in enumerate(pairs):sheet.paste(im,(0,260*i))
  sheet.save(root/f'{size}-{lang}-overview.jpg')
(root/'metrics.json').write_text(json.dumps(results,indent=2))
page='<!doctype html><meta charset="utf-8"><title>重构视觉对比</title><style>body{font:16px sans-serif;margin:30px}section{margin:40px 0}img{max-width:49%;border:1px solid #aaa}a{color:#333}</style><h1>重构前后视觉对比</h1><p>左：基线 2deb08d；右：重构本地预览。截图为各页面初始视口，视频帧、加载图片与动态扫描线会导致像素差异；数字不代表自动验收通过。</p>'
for r in results:page+='<section><h2>'+html.escape(r['name'])+'</h2><p>平均像素差：'+str(r['meanAbsolutePixelDifference'])+'</p><a href="'+r['before']+'"><img src="'+r['before']+'"></a><a href="'+r['after']+'"><img src="'+r['after']+'"></a></section>'
(root/'index.html').write_text(page)
print(len(results),'comparison pairs')
