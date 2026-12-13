"""Align the PDOK orthophoto with the plan using the extended BAG facade lines."""
import json, math, pathlib, urllib.request, io
from PIL import Image

root=pathlib.Path(__file__).resolve().parents[1]
url='https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=2025_orthoHR&STYLES=&CRS=EPSG:28992&BBOX=91045,438350,91135,438440&WIDTH=1400&HEIGHT=1400&FORMAT=image/jpeg'
data=json.loads((root/'bron/3dbag/omgeving.json').read_text())
b=next(b for b in data['buildings'] if b['id'].startswith('NL.IMBAG.Pand.0599100000755821'))
a,b1,c,d,e,*_=b['faces'][b['types'].index('GroundSurface')][0]
def vec(p,q):
    length=math.dist(p[:2],q[:2])
    return complex(q[0]-p[0],q[1]-p[1])/length
ex=vec(a,b1)
ey=vec(d,c)
delta=complex(c[0]-b1[0],c[1]-b1[1])
corner=complex(*b1[:2])+ex*(delta/ey).imag/(ex/ey).imag
def pixel(x,y):
    p=corner+(x-9.41)*ex+(y-11.30)*ey
    return ((p.real-91045)*1400/90,(438440-p.imag)*1400/90)
if __name__=='__main__':
    photo=Image.open(io.BytesIO(urllib.request.urlopen(url).read()))
    # 16 x 16 metres. Plan origin at (150,650), 50 px/m.
    quad=sum((pixel(x,y) for x,y in [(-3,13),(-3,-3),(13,-3),(13,13)]),())
    photo.transform((800,800),Image.Transform.QUAD,quad,Image.Resampling.BICUBIC).save(root/'studio/public/dak.jpg',quality=96)
    print(corner,ex,ey)
    print([((complex(*p[:2])-corner).real*ex.real+(complex(*p[:2])-corner).imag*ex.imag+9.41, (complex(*p[:2])-corner).real*ey.real+(complex(*p[:2])-corner).imag*ey.imag+11.30) for p in (a,b1,c,d,e)])
