"""
Contour d'une icône UIcons Rounded (@flaticon/flaticon-uicons 3.3.1) pour src/components/icons.data.ts.
Usage : python3 scripts/uicons-glyph.py <police .woff> <code hexadécimal> (code lu dans css/<style>/rounded.css).
Nécessite fontTools (pip install fonttools).
"""
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
font=TTFont(sys.argv[1]); cp=int(sys.argv[2],16)
name=font.getBestCmap()[cp]
gs=font.getGlyphSet(); upm=font['head'].unitsPerEm
asc=font['hhea'].ascent
g=gs[name]

s=24/upm
def fmt(v):
    t=('%.2f'%v).rstrip('0').rstrip('.')
    return '0' if t=='-0' else t
pen=SVGPathPen(gs, ntos=fmt)
tp=TransformPen(pen,(s,0,0,-s,0,float(sys.argv[3]) if len(sys.argv)>3 else asc*s))
g.draw(tp)
print(pen.getCommands())
