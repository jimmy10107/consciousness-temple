# 文案用到新字時重做補字檔：npm i --no-save @fontsource-variable/noto-serif-tc && python3 tools/font.py
import glob,json,io,sys
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib import instancer
from fontTools.merge import Merger
R='./'
have=set(TTFont(R+'src/serif.woff2').getBestCmap())|set(TTFont(R+'src/serif1.woff2').getBestCmap())
d=open(R+'src/copy.json',encoding='utf8').read()+open(R+'src/world/core.js',encoding='utf8').read().split("PARTS = [")[1].split(']')[0]
need={ord(c) for c in d if ord(c)>0x7f}-have
parts=[];left=set(need)
for f in sorted(glob.glob('node_modules/@fontsource-variable/noto-serif-tc/files/*wght-normal.woff2')):
    t=TTFont(f);c=set(t.getBestCmap())&left
    if not c: continue
    left-=c
    o=subset.Options();o.layout_features=[];o.hinting=False;o.notdef_outline=True;o.name_IDs=[0,1,2,13,14];s=subset.Subsetter(o);s.populate(unicodes=c);s.subset(t)
    t=instancer.instantiateVariableFont(t,{'wght':500});t.flavor=None;p=f'/tmp/yishi-p{len(parts)}.ttf';t.save(p);parts.append(p)
print('left',[chr(x) for x in left],len(parts))
m=Merger().merge(parts) if len(parts)>1 else TTFont(parts[0])
for tag in ('GSUB','GPOS','GDEF','STAT','vhea','vmtx','VORG'):
    if tag in m: del m[tag]
m.flavor='woff2';m.save(R+'src/serif2.woff2')
u=sorted(need-left);print(len(u));rng=','.join(f'U+{x:X}' for x in u)
css=open(R+'src/style.css',encoding='utf8').read()
import re
line='@font-face { font-family: "Yishi Serif"; src: url("FONT2") format("woff2"); unicode-range: %s; font-weight: 200 900; font-display: swap; }\n'%rng
css=re.sub(r'@font-face \{ font-family: "Yishi Serif"; src: url\("FONT2"\).*?\}\n','',css)
i=css.index(':root {');css=css[:i]+line+css[i:]
open(R+'src/style.css','w',encoding='utf8').write(css)
