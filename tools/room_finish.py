"""Denoise the Cycles output when Blender ships without OpenImageDenoise."""
from pathlib import Path
import os
import numpy as np
from PIL import Image
import oidn

dest=Path(__file__).resolve().parents[1]/'studio/public/ontwerp'
dest.mkdir(exist_ok=True)
device=oidn.NewDevice()
oidn.CommitDevice(device)
for path in Path(os.environ.get('ROOM_OUT','/tmp/rooms')).glob('*.png'):
    arr=np.array(Image.open(path).convert('RGB'),dtype=np.float32)/255
    h,w,_=arr.shape
    f=oidn.NewFilter(device,'RT')
    out=np.empty_like(arr)
    for name,pixels in [('color',arr),('output',out)]:
        oidn.SetSharedFilterImage(f,name,pixels,oidn.FORMAT_FLOAT3,w,h)
    oidn.CommitFilter(f)
    oidn.ExecuteFilter(f)
    assert np.isfinite(out).all() and out.max()>.05
    Image.fromarray((out.clip(0,1)*255).astype('uint8')).save(dest/(path.stem+'.webp'),quality=92)
    oidn.ReleaseFilter(f)
oidn.ReleaseDevice(device)
