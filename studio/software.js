import * as T from 'three'

// Small CPU rasterizer for browsers with hardware acceleration disabled.
// Project the same world matrices and use a depth buffer for interiors.
export function software(){
 const domElement=document.createElement('canvas'),ctx=domElement.getContext('2d')
 const projection=new T.Matrix4(),matrix=new T.Matrix4(),normal=new T.Matrix3()
 const light=new T.Vector3(.5,.8,.32).normalize(),n=new T.Vector3()
 let w,h,frame,zbuf,colors
 function setSize(width,height){
  const ratio=Math.min(1,1050/Math.max(width,height))
  w=domElement.width=Math.max(1,Math.round(width*ratio))
  h=domElement.height=Math.max(1,Math.round(height*ratio))
  frame=ctx.createImageData(w,h);zbuf=new Float32Array(w*h);colors=new Uint32Array(frame.data.buffer)
 }
 function triangle(x0,y0,z0,x1,y1,z1,x2,y2,z2,color){
  const xmin=Math.max(0,Math.ceil(Math.min(x0,x1,x2))),xmax=Math.min(w-1,Math.floor(Math.max(x0,x1,x2)))
  const ymin=Math.max(0,Math.ceil(Math.min(y0,y1,y2))),ymax=Math.min(h-1,Math.floor(Math.max(y0,y1,y2)))
  if(xmin>xmax||ymin>ymax)return
  const dx1=x1-x0,dy1=y1-y0,dx2=x2-x0,dy2=y2-y0
  const area=dx1*dy2-dx2*dy1
  if(Math.abs(area)<.01)return
  const du=dy2/area,dv=-dy1/area
  for(let y=ymin;y<=ymax;y++){
   let u=(xmin-x0)*du-(y-y0)*dx2/area,v=(xmin-x0)*dv+(y-y0)*dx1/area
   for(let x=xmin,k=y*w+x;x<=xmax;x++,k++,u+=du,v+=dv){
    if(u<-.00001||v<-.00001||u+v>1.00001)continue
    const z=z0+u*(z1-z0)+v*(z2-z0)
    if(z<zbuf[k]&&z>=-1){zbuf[k]=z;colors[k]=color}
   }
  }
 }
 const byte=x=>Math.min(255,Math.round(255*Math.max(0,x)))
 function render(scene,camera){
  scene.updateMatrixWorld();camera.updateMatrixWorld()
  projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  zbuf.fill(1);colors.fill(scene.background?0xffecdfc3:0)
  scene.traverseVisible(mesh=>{
   if(!mesh.isMesh||mesh.material.transparent||mesh.material.isShadowMaterial)return
   const geo=mesh.geometry,p=geo.attributes.position,ns=geo.attributes.normal,idx=geo.index
   if(!p||!ns||p.count>90000)return
   matrix.multiplyMatrices(projection,mesh.matrixWorld);normal.getNormalMatrix(mesh.matrixWorld)
   const m=matrix.elements,c=mesh.material.color.clone().convertLinearToSRGB()
   const count=Math.min(geo.drawRange.count,idx?idx.count:p.count)
   for(let j=0;j<count;j+=3){
    const verts=[]
    for(let k=0;k<3;k++){
     const i=idx?idx.getX(j+k):j+k,x=p.getX(i),y=p.getY(i),z=p.getZ(i)
     if(!k)n.fromBufferAttribute(ns,i).applyNormalMatrix(normal)
     verts.push([m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14],m[3]*x+m[7]*y+m[11]*z+m[15]])
    }
    const poly=[]
    for(let k=0;k<3;k++){
     const a=verts[k],b=verts[(k+1)%3]
     if(a[3]>=.026)poly.push(a)
     if((a[3]>=.026)!==(b[3]>=.026)){
      const t=(.026-a[3])/(b[3]-a[3])
      poly.push(a.map((x,i)=>x+t*(b[i]-x)))
     }
    }
    if(poly.length<3)continue
    const shade=.68+.34*Math.max(0,n.dot(light))
    const color=(255<<24)|(byte(c.b*shade)<<16)|(byte(c.g*shade)<<8)|byte(c.r*shade)
    for(const v of poly){v[0]=(1+v[0]/v[3])*w/2;v[1]=(1-v[1]/v[3])*h/2;v[2]/=v[3]}
    const [a,b,d,f]=poly
    triangle(a[0],a[1],a[2],b[0],b[1],b[2],d[0],d[1],d[2],color)
    if(f)triangle(a[0],a[1],a[2],d[0],d[1],d[2],f[0],f[1],f[2],color)
   }
  })
  ctx.putImageData(frame,0,0)
 }
 return {domElement,setSize,render,shadowMap:{},setPixelRatio(){}}
}
