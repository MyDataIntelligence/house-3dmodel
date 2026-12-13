import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

export const catalog = {
 regalo:'Hoekbank Regalo',salontafel:'Druppeltafel',vloerkleed:'Vloerkleed',eettafel:'Eettafel',domaso:'Stoel Domaso',
 'tv-meubel':'TV-meubel',leesfauteuil:'Leesfauteuil',paradijsvogel:'Strelitzia',boekenkast:'Boekenkast',plant:'Plant',
 leeslamp:'Leeslamp',vloerlamp:'Vloerlamp',bed:'Tweepersoonsbed',kledingkast:'Kledingkast',halbankje:'Halbankje',
 bureau:'Bureau',slaapbank:'Slaapbank',fauteuil:'Fauteuil',waskast:'Waskast',loungebank:'Loungebank',tuintafel:'Tuintafel',
 tuinstoel:'Tuinstoel',loungetafel:'Loungetafel',parasol:'Parasol',bbq:'Barbecue',kaptafel:'Kaptafel',krukje:'Krukje'
}
export const palettes={
 'Statenweg':['#b4603d','#ab5839','#913f27','#76472e','#dec39e','#f3eee6','#838154'],
 'Duinzand':['#dfd0ba','#ded2be','#b7926a','#b48c64','#e2c89f','#fff8ec','#acb499'],
 'Botanisch':['#547563','#d6ae77','#426752','#784831','#c5a67c','#f0eadc','#394e40'],
 'Bauhaus':['#bc3022','#e1b641','#254d93','#312821','#e6c698','#faf6ef','#237463'],
 'Amsterdam':['#93515a','#bb7343','#93404b','#53392e','#b6936e','#e4d7c7','#384555'],
 'Nachtblauw':['#253e53','#a67f6f','#456274','#453129','#ad8968','#dedfdc','#576259']
}
export const fields=['Bank','Accentwand','Stoelen','Walnoot','Vloer','Muren','Lambrisering']
const paint=['regalo roest','terracotta kalkverf','domaso roest tweed','walnoot','pvc eiken','muur','olijfgroen']
function surface(kind){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=512
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#fff';ctx.fillRect(0,0,512,512)
 if(kind==='rug'){
  ctx.fillStyle='#955b42'
  for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)ctx.fillRect(i*64,j*64,64,64)
 }else{
  let seed=5
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  for(let i=0;i<8;i++){
   ctx.fillStyle='rgba(60,30,10,'+rand()*.1+')'
   ctx.fillRect(i*64,0,64,512)
   ctx.fillStyle='#33221546';ctx.fillRect(i*64,0,1.5,512);ctx.fillRect(i*64,rand()*512,64,1.2)
  }
  for(let i=0;i<8000;i++){
   ctx.fillStyle='rgba(95,55,25,'+rand()*.1+')';ctx.fillRect(rand()*512,rand()*512,rand()*2,rand()*130)
  }
 }
 const tex=new T.CanvasTexture(canvas)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 return tex
}

export async function makeHome(scene){
 const response=await fetch('./home.bin')
 const data=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json()
 const wood=surface('wood'),rug=surface('rug')
 const wallCanvas=document.createElement('canvas')
 wallCanvas.width=wallCanvas.height=128
 const ctx=wallCanvas.getContext('2d')
 ctx.fillStyle='#eddac9';ctx.fillRect(0,0,128,128)
 ctx.fillStyle='#fafafa';ctx.fillRect(17,21,94,77)
 ctx.fillStyle='#506b79';ctx.fillRect(20,25,42,69);ctx.fillRect(65,25,42,69)
 const facade=new T.CanvasTexture(wallCanvas)
 facade.wrapS=facade.wrapT=T.RepeatWrapping;facade.colorSpace=T.SRGBColorSpace
 const materials={},items={},chunks=new Map(),layers=[],walls=[],ceilings=[],obstacles=[]
 for(let i=0;i<4;i++){layers.push(new T.Group());scene.add(layers[i])}
 for(const [key,rgb] of Object.entries(data.colors)){
  const glass=key==='glas'
  const color=new T.Color(...rgb)
  if(key.startsWith('gevel'))color.set('#b19680')
  if(key.startsWith('kleed blokken'))color.set('#ffeacf')
  if(key==='hardhouten vlonder')color.set('#ae805e')
  materials[key]=new T.MeshStandardMaterial({color,roughness:.85,side:T.DoubleSide,
   transparent:glass,opacity:glass?.13:1,depthWrite:!glass,
   map:key.startsWith("gevel")?facade:/vlonder|pvc|walnoot/.test(key)?wood:key.startsWith('kleed blokken')?rug:null})
 }
 for(const [l,n,key,v,idx] of data.meshes){
  if(/^(hoofddak|dak\b|buurwoning|door \d+ (deurblad|greep|glas))/.test(n))continue
  // The lower flight continues below the apartment. Show only its stairwell.
  if(n.startsWith('trapopgang')&&Math.min(...v.filter((_,k)=>k%3===2))< -3230)continue
  let code=n.split(' ')[0].split('.')[0]
  if(/^tv( |$)|^speaker/.test(n)&&!l)code='tv-meubel'
  if(code==='bedlamp')code='bed'
  if(code==='hanglamp')code='eettafel'
  const id=catalog[code]?l+'-'+code+(['domaso','plant','tuinstoel'].includes(code)?'-'+n.split(' ')[1]:''):''
  if(id&&!items[id]){
   const g=items[id]=new T.Group()
   g.name=id;g.userData={code,l};layers[l].add(g)
  }
  const geo=new T.BufferGeometry()
  const pos=new Float32Array(v.length),uv=new Float32Array(v.length/3*2)
  for(let j=0;j<v.length;j+=3){
   pos[j]=v[j]/1000;pos[j+1]=v[j+1]/1000-(l===2?5.83:0);pos[j+2]=v[j+2]/1000
   uv[j/3*2]=pos[j]/2;uv[j/3*2+1]=pos[j+2]/2
  }
  geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setIndex(idx)
  geo.setAttribute('uv',new T.BufferAttribute(uv,2))
  if(key.startsWith('gevel')){
   for(let j=0;j<v.length;j+=3){
    uv[j/3*2]=(pos[j]+pos[j+2]*.74)/2.45
    uv[j/3*2+1]=pos[j+1]/2.9
   }
  }
  const type=/^(muur|window|door |tv-wand|slaapkamer achterwand|kantoor accentwand|wc verf|wandtegels|lambrisering)/.test(n)?'wall':n.startsWith('plafond')?'ceiling':'other'
  const group=[l,id,key,type].join('/')
  if(!chunks.has(group))chunks.set(group,[])
  const flat=geo.toNonIndexed();flat.computeVertexNormals()
  chunks.get(group).push(flat)
 }
 for(const [group,geos] of chunks){
  const [l,id,key,type]=group.split('/')
  const mesh=new T.Mesh(mergeGeometries(geos),materials[key])
  mesh.castShadow=key!=='glas'&&type!=='ceiling'&&l!=='3'
  mesh.receiveShadow=true
  if(type==='ceiling')ceilings.push(mesh)
  if(type==='wall'){walls.push(mesh);if(key==='muur'||key==='terracotta kalkverf'||key==='donkergroen')obstacles.push(mesh)}
  ;(items[id]||layers[l]).add(mesh)
 }
 for(const g of Object.values(items)){
  const p=new T.Box3().setFromObject(g).getCenter(new T.Vector3());p.y=0
  g.children.forEach(o=>o.geometry.translate(-p.x,0,-p.z));g.position.copy(p);g.userData.origin=p
 }
 const art=new T.Mesh(new T.PlaneGeometry(1.48,1),new T.MeshBasicMaterial({side:T.DoubleSide}))
 art.position.set(6.6,1.95,-4.06);art.rotation.y=Math.PI;layers[0].add(art)
 let artUrl
 function apply(state,level,walk,cut){
  layers.forEach((g,i)=>g.visible=i===level||i===3&&walk)
  layers[3].position.y=-[0,2.77,5.83][level]
  ceilings.forEach(o=>o.visible=walk)
  paint.forEach((k,i)=>materials[k].color.set(state.colors[i]))
  materials['slaapbank grijs'].color.set(state.colors[0])
  materials['donkergroen'].color.set(state.colors[1])
  for(const [id,cfg] of Object.entries(state.objects)){
   if(cfg.from&&!items[id]){
    const src=items[cfg.from],g=new T.Group()
    for(const child of src.children){
     const m=new T.Mesh(child.geometry,child.userData.baseMaterial||child.material)
     m.castShadow=m.receiveShadow=true;g.add(m)
    }
    g.userData={...src.userData,l:cfg.level,origin:src.userData.origin.clone(),added:true}
    g.name=id;items[id]=g;layers[cfg.level].add(g)
   }
  }
  for(const [id,g] of Object.entries(items)){
   if(g.userData.added&&!state.objects[id]){g.removeFromParent();delete items[id]}
  }
  for(const w of walls){
   if(!w.userData.original){w.userData.original=w.material;w.material=w.material.clone()}
   w.material.color.copy(w.userData.original.color)
   
   // Flatten the tops to keep solid cross-sections in cutaway mode.
   const pos=w.geometry.attributes.position
   w.userData.originalPoints??=pos.array.slice()
   for(let j=1;j<pos.array.length;j+=3)pos.array[j]=walk?w.userData.originalPoints[j]:Math.min(cut,w.userData.originalPoints[j])
   pos.needsUpdate=true
  }
  for(const [id,g] of Object.entries(items)){
   const cfg=state.objects[id]||{}
   g.visible=!cfg.hidden
   for(const mesh of g.children){
    if(cfg.tint){
     if(!mesh.userData.baseMaterial){mesh.userData.baseMaterial=mesh.material;mesh.material=mesh.material.clone()}
     mesh.material.color.set(cfg.tint)
    }else if(mesh.userData.baseMaterial){
     mesh.material.dispose();mesh.material=mesh.userData.baseMaterial;delete mesh.userData.baseMaterial
    }
   }
   g.position.set(cfg.x??g.userData.origin.x,0,cfg.z??g.userData.origin.z)
   g.rotation.y=(cfg.r||0)*Math.PI/180
   g.scale.setScalar(cfg.size||1)
  }
  art.visible=!!state.art
  if(artUrl!==state.art){
   artUrl=state.art;art.material.map?.dispose()
   if(artUrl){art.material.map=new T.TextureLoader().load(artUrl);art.material.map.colorSpace=T.SRGBColorSpace}
   else art.material.map=null
   art.material.needsUpdate=true
  }
 }
 return {items,layers,plans:data.plans,apply,obstacles}
}
