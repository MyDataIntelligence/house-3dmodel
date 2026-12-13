import {bathroom} from './bathroom.js'
import {zone,fixture} from './compare.js'
import {laundry} from './laundry.js'
import {dressWindows} from './windows.js'
import {swatch} from './materials.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

export const catalog = {
 regalo:'Hoekbank Regalo',salontafel:'Druppeltafel',vloerkleed:'Vloerkleed',eettafel:'Eettafel · eiken',domaso:'Stoel Domaso',
 'tv-meubel':'TV-meubel',leesfauteuil:'Relaxfauteuil met poef',paradijsvogel:'Strelitzia',boekenkast:'Boekenkast',plant:'Plant',
 leeslamp:'Leeslamp',vloerlamp:'Vloerlamp',bed:'Tweepersoonsbed',kledingkast:'Kledingkast',schoenenbank:'Schoenenbank',garenkast:'Garenkast',haaktafel:'Haaktafel',haakstoel:'Haakstoel',haakkruk:'Krukje',haakmand:'Haakmand',werkstoel1:'Bureaustoel links',werkstoel2:'Bureaustoel rechts',logeerbed:'Logeerbed',hoge:'Keukenkasten',
 bureau:'Duobureau',fauteuil:'Fauteuil',waskast:'Wasmachine + droger',loungebank:'Loungebank',tuintafel:'Tuintafel',
 tuinstoel:'Tuinstoel',loungetafel:'Loungetafel',parasol:'Parasol',bbq:'Barbecue',kaptafel:'Kaptafel',krukje:'Krukje'
}
export const palettes={
 'Statenweg':['#b4603d','#71272f','#e1d3bf','#76472e','#dec39e','#f3eee6','#838154'],
 'Duinzand':['#dfd0ba','#ded2be','#b7926a','#b48c64','#e2c89f','#fff8ec','#acb499'],
 'Botanisch':['#547563','#d6ae77','#426752','#784831','#c5a67c','#f0eadc','#394e40'],
 'Bauhaus':['#bc3022','#e1b641','#254d93','#312821','#e6c698','#faf6ef','#237463'],
 'Amsterdam':['#93515a','#bb7343','#93404b','#53392e','#b6936e','#e4d7c7','#384555'],
 'Nachtblauw':['#253e53','#a67f6f','#456274','#453129','#ad8968','#dedfdc','#576259']
}
export const fields=['Bank','Vakkenwand','Stoelen','Walnoot','Vloer','Muren','Lambrisering']
const paint=['regalo roest','bordeaux','domaso roest tweed','walnoot','pvc eiken','muur','olijfgroen']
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
  if(kind!=='oak')for(let i=0;i<8;i++){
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
 const wood=surface('wood'),oak=surface('oak'),rug=swatch('maze'),stone=swatch('terrazzo'),wool=swatch('wool')
 const wallCanvas=document.createElement('canvas')
 wallCanvas.width=wallCanvas.height=128
 const ctx=wallCanvas.getContext('2d')
 ctx.fillStyle='#eddac9';ctx.fillRect(0,0,128,128)
 ctx.fillStyle='#fafafa';ctx.fillRect(17,21,94,77)
 ctx.fillStyle='#506b79';ctx.fillRect(20,25,42,69);ctx.fillRect(65,25,42,69)
 const facade=new T.CanvasTexture(wallCanvas)
 facade.wrapS=facade.wrapT=T.RepeatWrapping;facade.colorSpace=T.SRGBColorSpace
 const sections=[],materials={},items={},chunks=new Map(),layers=[],walls=[],ceilings=[],obstacles=[]
 for(let i=0;i<4;i++){layers.push(new T.Group());scene.add(layers[i])}
 for(const [key,rgb] of Object.entries(data.colors)){
  const glass=key==='glas'
  const color=new T.Color(...rgb)
  if(key==='naturel eiken')color.set('#dab279')
  if(key==='boucle room')color.set('#fff2d6')
  if(key==='gloeilamp')color.set('#fff0bc')
  if(key.startsWith('gevel'))color.set('#b19680')
  if(key.startsWith('kleed blokken'))color.set('#ffeacf')
  if(key==='hardhouten vlonder')color.set('#ae805e')
  materials[key]=new T.MeshStandardMaterial({color,emissive:key==='gloeilamp'?0xffcb71:0,vertexColors:key==="bordeaux",roughness:key==='okerrood'?.24:.85,side:T.DoubleSide,
   transparent:glass,opacity:glass?.13:1,depthWrite:!glass,
   map:key==='naturel eiken'?oak:key==="terrazzo"?stone:/boucle|tapijt|wol |salie|vlas|regalo roest/.test(key)?wool:key.startsWith("gevel")?facade:/vlonder|pvc|walnoot/.test(key)?wood:key.startsWith('kleed blokken')?rug:null})
 }
 for(const [l,n,sourceKey,v,idx] of data.meshes){
  const key=l===1&&/^bureau (werkblad|wandplank)/.test(n)&&materials['naturel eiken']?'naturel eiken':sourceKey
  if(n.startsWith('waskast')||n.startsWith('wasmachine '))continue
  if(/^(hoofddak|dak\b|buurwoning)/.test(n))continue
  // The lower flight continues below the apartment. Show only its stairwell.
  if(n.startsWith('trapopgang')&&Math.min(...v.filter((_,k)=>k%3===2))< -3230)continue
  let code=n.split(' ')[0].split('.')[0]
  if(/^tv( |$)|^speaker/.test(n)&&!l)code='tv-meubel'
  if(code==='bedlamp')code='bed'
  if(code==='hanglamp')code='pendant'
  if(n.startsWith('bureau wandplank')||n.startsWith('bureau boek')||n.startsWith('bureau groen'))code='wandplank'
  if(n.startsWith('vloerlamp bank'))continue
  if(n.startsWith('haaktafel prikbord')||/^haaktafel (peg|plank|garen)/.test(n))code='pegboard'
  const id=catalog[code]?l+'-'+code+(['domaso','plant','tuinstoel'].includes(code)?'-'+n.split(' ')[1]:''):''
  if(id&&!items[id]){
   const g=items[id]=new T.Group()
   g.name=id;g.userData={code,l};layers[l].add(g)
  }
  const geo=new T.BufferGeometry()
  const pos=new Float32Array(v.length),uv=new Float32Array(v.length/3*2)
  for(let j=0;j<v.length;j+=3){
   pos[j]=v[j]/1000;pos[j+1]=v[j+1]/1000-(l===2?5.83:0);pos[j+2]=v[j+2]/1000
   // Rotate and shorten the desk arrangement to fit between the north wall and office doorway.
   if(l===1&&/^(bureau |werkstoel[12])/.test(n)){
    const x=pos[j],z=pos[j+2];pos[j]=4.39-(z+.555);pos[j+2]=-1.22+(x-5.59)*.66
   }
   uv[j/3*2]=pos[j]/2;uv[j/3*2+1]=pos[j+2]/2
   if(key==='naturel eiken'){
    uv[j/3*2]=pos[j+2]/1.3;uv[j/3*2+1]=pos[j]/3
   }else if(key==='boucle room'){
    uv[j/3*2]=(pos[j]+.49*pos[j+2])/.92
    uv[j/3*2+1]=(pos[j+1]+.64*pos[j+2])/.92
   }
  }
  geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setIndex(idx)
  geo.setAttribute('uv',new T.BufferAttribute(uv,2))
  if(key.startsWith('gevel')){
   for(let j=0;j<v.length;j+=3){
    uv[j/3*2]=(pos[j]+pos[j+2]*.74)/2.45
    uv[j/3*2+1]=pos[j+1]/2.9
   }
  }
  const type=/^(plan penant|plan bovenstrook|muur|window|door |tv-wand|slaapkamer achterwand|kantoor accentwand|wc verf|wandtegels|lambrisering)/.test(n)?'wall':n.startsWith('plafond')?'ceiling':'other'
  const feature=fixture(l,n)||(l!==0?'':/^muur (2|3|10|11|30|35)\.0$/.test(n)?'original':n==='plan bovenstrook'?'lintel':n==='plan plafond'?'soffit':n.startsWith('plan ')?'opening':
    /^(ruit|spikkel|pui)/.test(n)?code:'')
  const group=[l,id,key,type,feature].join('/')
  if(!chunks.has(group))chunks.set(group,[])
  const flat=geo.toNonIndexed();flat.computeVertexNormals()
  // Give the recesses depth even on devices without shadow maps.
  if(key==='bordeaux'){
   const gain=n.startsWith('vakkenwand rug')?.54:/^vakkenwand (romp|flank)/.test(n)?.62:
    /^vakkenwand (stijl|horizontaal|midden|blad)/.test(n)?1.38:1
   flat.setAttribute('color',new T.BufferAttribute(new Float32Array(flat.attributes.position.count*3).fill(gain),3))
  }
  chunks.get(group).push(flat)
 }
 for(const [group,geos] of chunks){
  const [l,id,key,type,feature]=group.split('/')
  const mesh=new T.Mesh(mergeGeometries(geos),materials[key])
  mesh.castShadow=key!=='glas'&&type!=='ceiling'&&l!=='3'
  mesh.receiveShadow=true
  if(feature){
   sections.push({mesh,feature})
   if(feature.startsWith('pui')&&key==='glas')obstacles.push(mesh)
  }
  if(type==='ceiling')ceilings.push(mesh)
  if(type==='wall'){walls.push(mesh);if(key==='muur'||key==='bordeaux'||key==='donkergroen')obstacles.push(mesh)}
  ;(items[id]||layers[l]).add(mesh)
 }
 // Office finishes and console gaming, separate from the architectural shell.
 const office=new T.Group();layers[1].add(office)
 const mat=(color,emissive=0)=>new T.MeshStandardMaterial({color,emissive,roughness:.65})
 const oakSlat=mat('#b28a5d'),felt=mat('#292e28'),green=mat('#354638'),dark=mat('#222426'),white=mat('#eeeae2'),screen=mat('#172747'),amber=mat('#ffd29a',0xffa64a)
 function officeBox(m,x,y,z,w,h,d){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;o.userData.baseY=y;o.userData.wallFinish=m===green||m===felt||(m===oakSlat&&h>2);office.add(o);return o}
 // Left wall stops before the existing 90 cm doorway (z=-2.34).
 officeBox(green,4.004,1.305,-1.23,.018,2.61,2.16)
 officeBox(felt,4.022,1.305,-1.22,.025,2.61,2.04)
 for(let i=0;i<34;i++)officeBox(oakSlat,4.045,1.305,-.23-i*.06,.035,2.61,.035)
 officeBox(amber,4.07,1.53,-1.22,.012,.014,1.99)
 // The blank north wall faces the double bed; avoid the balcony glazing on the east wall.
 officeBox(green,6.65,1.305,-.151,3.54,2.61,.012)
 officeBox(oakSlat,7.06,.31,-.34,1.45,.42,.34)
 officeBox(dark,7.06,1.35,-.19,1.23,.72,.045)
 officeBox(screen,7.06,1.35,-.219,1.19,.67,.012)
 officeBox(white,7.55,.68,-.34,.105,.32,.24)
 officeBox(dark,7.55,.68,-.465,.035,.28,.014)
 officeBox(white,6.83,.545,-.35,.17,.045,.10)
 officeBox(dark,6.83,.57,-.35,.09,.014,.06)
 const stack=laundry();items[stack.name]=stack;layers[1].add(stack)
 for(const g of Object.values(items)){
  const bounds=new T.Box3().setFromObject(g)
  const p=bounds.getCenter(new T.Vector3());p.y=0
  g.userData.dim=bounds.getSize(new T.Vector3())
  g.userData.bottom=bounds.min.y
  g.children.forEach(o=>o.geometry.translate(-p.x,0,-p.z));g.position.copy(p);g.userData.origin=p
 }
 const art=new T.Mesh(new T.PlaneGeometry(1.48,1),new T.MeshBasicMaterial({side:T.DoubleSide}))
 art.position.set(8.15,1.94,-7.10);layers[0].add(art)
 const newBath=bathroom(layers[1])
 const shades=dressWindows(layers)
 let artUrl
 function apply(state,level,walk,cut){
  newBath.visible=state.bathUp
  office.visible=!state.now.office
  for(const o of office.children){if(!o.userData.wallFinish)continue;const h=o.geometry.parameters.height;const bottom=o.userData.baseY-h/2;const visibleHeight=walk?h:Math.max(0,Math.min(h,cut-bottom));o.scale.y=visibleHeight/h;o.position.y=bottom+visibleHeight/2;o.visible=visibleHeight>0}
  shades(state,walk,cut)
  layers.forEach((g,i)=>g.visible=i===level||i===3&&walk)
  layers[3].position.y=-[0,2.77,5.83][level]
  ceilings.forEach(o=>o.visible=walk)
  paint.forEach((k,i)=>materials[k].color.set(state.colors[i]))
  if(state.now.living)materials.bordeaux.color.set('#ede9df')
  for(const {mesh,feature} of sections){
   mesh.visible=feature==='storage'||feature==='oldBath'?!state.bathUp:
    feature.startsWith('design-')?!state.now[feature.slice(7)]:
    feature==='lintel'?(walk||cut>=2.30)&&!!state.openKitchen:feature==='soffit'?walk&&!!state.openKitchen:feature==='original'?!state.openKitchen:feature==='opening'?!!state.openKitchen:
    feature.startsWith('pui')?!!state.partition:feature===(state.tile||'ruit')
   if(feature==='pui1'||feature==='pui2')mesh.position.x=(feature==='pui1'?-1:1)*.824*(state.slide||0)/100
  }
  materials['tapijt kiezel'].color.set(state.carpet||'#beae96')
  materials['donkergroen'].color.set('#385344')
  for(const [id,cfg] of Object.entries(state.objects)){
   if(cfg.from&&!items[id]){
    const src=items[cfg.from]
    if(!src)continue
    const g=new T.Group()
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
   const code=g.userData.code
   const current=!!state.now[zone(code,g.userData.l,id)]
   const cfg=current?{}:state.objects[id]||{}
   g.userData.current=current
   g.userData.removedByPlan=state.openKitchen&&(id==='0-hoge'||cfg.from==='0-hoge'&&g.userData.l===0)
   g.visible=!cfg.hidden&&!g.userData.removedByPlan&&(!current||(!g.userData.added&&['hoge','waskast'].includes(code)))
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
   const scale=cfg.size||1
   const sy=cfg.height?cfg.height/100/g.userData.dim.y:scale
   g.scale.set(scale,sy,scale)
   g.position.y=g.userData.bottom*(1-sy)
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
