import * as T from 'three'

// Model units are metres. These swatches repeat in object space.
export function swatch(name) {
 const c=document.createElement('canvas')
 c.width=c.height=512
 const ctx=c.getContext('2d')
 let seed=115
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647
 ctx.fillStyle='#fff';ctx.fillRect(0,0,512,512)
 if(name==='terrazzo'){
  for(let i=0;i<1650;i++){
   ctx.save();ctx.translate(rnd()*512,rnd()*512);ctx.rotate(rnd()*6)
   ctx.fillStyle=['#a35439','#dbb38e','#685550','#c49879','#fbf3de'][i%5]
   const s=1+Math.pow(rnd(),2)*7
   ctx.beginPath();ctx.moveTo(-s,0);ctx.lineTo(-.5*s,s);ctx.lineTo(s,.5*s);ctx.lineTo(s*.27,-s);ctx.fill()
   ctx.restore()
  }
 }else if(name==='maze'){
  ctx.strokeStyle='#914f31';ctx.lineWidth=44
  for(let j=0;j<2;j++)for(let i=0;i<2;i++){
   ctx.save();ctx.translate(i*256+128,j*256+128);ctx.rotate(Math.PI/2*(i+2*j))
   ctx.beginPath();ctx.moveTo(-128,-95);ctx.lineTo(91,-95);ctx.lineTo(91,128)
   ctx.moveTo(-128,0);ctx.lineTo(0,0);ctx.lineTo(0,128);ctx.stroke();ctx.restore()
  }
 }else{
  const image=ctx.createImageData(512,512)
  for(let i=0;i<image.data.length;i+=4){
   const b=188+67*rnd()
   image.data.set([b,b,b,255],i)
  }
  ctx.putImageData(image,0,0)
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4
 return tex
}

export function photoScene(scene){
 const loader=new T.TextureLoader()
 function photo(url){
  const map=loader.load(url)
  map.colorSpace=T.SRGBColorSpace
  return new T.MeshBasicMaterial({map,side:T.DoubleSide,fog:false})
 }
 const views=new T.Group(),facade=new T.Group()
 scene.add(views,facade)
 function quad(target,mat,xyz,uv){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz.flat(),3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv.flat(),2))
  geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals()
  target.add(new T.Mesh(geo,mat))
 }
 // Photo backdrops for the two perpendicular window walls. Balcony edges are cropped.
 quad(views,photo('./media/17.webp'),[[-12,-9,-23],[22,-9,-23],[22,13,-23],[-12,13,-23]],[[.01,.04],[.81,.04],[.81,.97],[.01,.97]])
 quad(views,photo('./media/21.webp'),[[22,-12,-23],[22,-12,13],[22,13,13],[22,13,-23]],[[.21,.06],[.99,.06],[.99,.99],[.21,.99]])
 const portrait=photo('./ontwerp/referentie-wand.webp')
 quad(views,portrait,[[7.176,1.17,-4.04],[6.626,1.17,-4.04],[6.626,2.105,-4.04],[7.176,2.105,-4.04]],[[.445,.458],[.512,.456],[.512,.647],[.445,.637]])
 const art=views.children.at(-1)
 art.removeFromParent();scene.add(art)
 // Perspective-correct each face separately at the chamfer in the broker's street photo.
 const street=photo('./media/02.webp')
 const corners=[[9.39,.01,396,140,352],[9.41,-9.84,536,106,354],[7.98,-11.3,559,106,354],[-.59,-11.28,633,146,351]]
 for(let i=0;i<3;i++){
  const [x,z,u,v,y]=corners[i],[X,Z,U,V,Y]=corners[i+1]
  function point(t){
   const k=t*(Y-V)/((1-t)*(y-v)+t*(Y-V))
   return {x:x+t*(X-x),z:z+t*(Z-z),u:(u+k*(U-u))/800,top:1-(v+k*(V-v))/533,bottom:1-(y+k*(Y-y))/533}
  }
  for(let j=0;j<20;j++){
   const a=point(j/20),b=point((j+1)/20)
   quad(facade,street,[[a.x,-16.18,a.z],[b.x,-16.18,b.z],[b.x,-.1,b.z],[a.x,-.1,a.z]],[[a.u,a.bottom],[b.u,b.bottom],[b.u,b.top],[a.u,a.top]])
  }
 }
 return {views,facade,art}
}
