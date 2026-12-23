"""Generate the conceptual Stackwise warehouse illustration."""
from pathlib import Path
from random import Random

random = Random(12)
parts = ['''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
<defs>
 <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#152725"/><stop offset="1" stop-color="#1d3540"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#81d5b5" stop-opacity=".3"/><stop offset="1" stop-color="#81d5b5" stop-opacity="0"/></radialGradient>
 <pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#a3d5c3" stroke-opacity=".12"/></pattern>
</defs>
<path d="M0 0h800v450H0z" fill="url(#bg)"/><path d="M0 0h800v450H0z" fill="url(#grid)"/>
<ellipse cx="410" cy="245" rx="330" ry="200" fill="url(#glow)"/>
<path d="M400 73 728 236 400 400 72 236Z" fill="#203c37" stroke="#86c9b2" stroke-width="2"/>
<path d="M72 236v12l328 164 328-164v-12L400 400Z" fill="#182d2a" stroke="#69a494"/>
''']
def point(x, y, z=0):
    return (400 + (x-y)*29, 91 + (x+y)*14.5-z*32)
def coords(points):
    return " ".join(f"{x:.1f},{y:.1f}" for x,y in points)
def poly(points, fill, stroke="#172e2b"):
    parts.append(f'<polygon points="{coords(points)}" fill="{fill}" stroke="{stroke}" stroke-width="1.2" stroke-linejoin="round"/>')
for i in range(1, 11):
    for a,b in ((point(i,0),point(i,10)),(point(0,i),point(10,i))):
        parts.append(f'<path d="M{a[0]} {a[1]}L{b[0]} {b[1]}" stroke="#77b49f" stroke-opacity=".32"/>')
palette = [("#b9dfb4","#65a58a","#397b67"),("#eed1a1","#c49561","#93653f"),("#b3c9ef","#7597c9","#496a9a")]
for x,y in sorted(((x,y) for x in range(1,9) for y in range(1,9) if x not in (4,5) and y not in (4,5)),key=lambda p:sum(p)):
    if random.random() < .23: continue
    h=random.choice([.65,1,1.4,1.8])
    a,b=x+.12,y+.12
    c,d=x+.88,y+.88
    top,left,right=palette[random.randrange(3)]
    poly([point(a,d),point(c,d),point(c,d,h),point(a,d,h)],left)
    poly([point(c,b),point(c,d),point(c,d,h),point(c,b,h)],right)
    poly([point(a,b,h),point(c,b,h),point(c,d,h),point(a,d,h)],top)
parts.append('''<g fill="#c3e1d1" font-family="monospace" font-size="12" letter-spacing="2">
<text x="27" y="33">STACKWISE / WAREHOUSE LAB</text><text x="27" y="425">PLACEMENT SIMULATION</text>
</g><path d="M662 414h108m-75 6h75" stroke="#8dd3b5" stroke-width="2"/></svg>''')
(Path(__file__).resolve().parent / "assets" / "warehouse.svg").write_text("".join(parts),encoding="utf-8")
