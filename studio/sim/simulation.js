// Adapter to the existing Woonstudio scene. World coordinates use X,Z for the plan.
function installSimulation(ctx){
 const {home,eye,scene,renderer,canvas,sun,redraw,inside}=ctx
 const pref={quality:1,hour:14,height:190,diameter:48,auto:true,sound:false,...JSON.parse(localStorage.getItem('sw115.sim')||'{}')}
 const persist=()=>localStorage.setItem('sw115.sim',JSON.stringify(pref))
 let world={blocks:[],doors:[]},rest,measure=false,points=[],chosen='',activeWall,clock=0,steps=0,audio,route=[],lastLevel=-1,lastMode=-1
 const $=s=>document.querySelector(s),clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
 const btn=(title,fn,cls='field')=>{const b=Ie('',fn,cls);b.textContent=title;return b}
 const box=(parent,tag,cls='',text='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el}
 const hud=box($('main'),'div','simHud'),hint=box($('main'),'div','simHint'),pin=box($('main'),'div','pin')
 const inspector=makeInspector(ctx)
 let picking=false,planningWall=false
 const pipette=btn('Details',()=>{
  if(measure)tape()
  selectPart(!picking)
 },'detailPick')
 function selectPart(on){
  planningWall=false;picking=on;pipette.classList.toggle('active',on);pipette.setAttribute('aria-pressed',String(on))
  canvas.style.cursor=on?'crosshair':''
  if(on){if(Ts())Yn(true);Wn('Klik op een onderdeel voor kleur en afwerking')}
 }
 $('#tools').append(pipette)
 function inspect(hit){
  hud.replaceChildren();hint.textContent=''
  if(bt!==1)openTab(1)
  Yn(false)
  const ok=inspector.show(hit)
  if(ok){const p=$('aside article');p.querySelector('.subNav').after($('#inspectPart'));p.scrollTop=0}
  return ok
 }
 const camera=box($('main'),'nav');camera.id='cameraMode';camera.setAttribute('aria-label','Perspectief')
 const tools=$('#tools')

 const more=btn('Meer',()=>expand(!tools.classList.contains('expanded')),'moreTools')
 function expand(on){
  tools.classList.toggle('expanded',on)
  more.setAttribute('aria-expanded',String(on))
  more.textContent=on?'Minder':'Meer'
  if(!on)tools.scrollTop=0
 }
 more.title='Extra bediening en snelkoppelingen'
 tools.prepend(more);$('#wall-paint-open').hidden=true
 expand(false)
 document.addEventListener('pointerdown',e=>{
  if(tools.classList.contains('expanded')&&!tools.contains(e.target)&&!e.target.closest('#quick,#pad,#cameraMode,#map,#level,#compare,#address'))expand(false)
 },true)
 tools.addEventListener('click',e=>{
  if(!e.target.closest('.moreTools,#plus,#minus,#cut'))expand(false)
 })
 window.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)})
 const shortcuts=box($('aside section'),'div','contextLine')
 function openTab(i){bt=i;Lt='';Yn(false);Ht()}
 const make=(parent,x,y,z,w,h,d,color)=>{
  const m=new yt(new un(w,h,d),new xn({color,roughness:.85}))
  m.position.set(x,y,z);parent.add(m);return m
 }
 const markers=new Ut();scene.add(markers)
 function clean(group){
  for(const m of [...group.children]){group.remove(m);m.material.dispose();m.geometry.dispose()}
 }
 function mark(p,color){return make(markers,p.x,p.y,p.z,.065,.065,.065,color)}
 function clearMarks(){points=[];route=[];clean(markers);redraw()}
 function tape(){
  inspector.restore();selectPart(false)
  clearMarks();measure=!measure;hud.replaceChildren()
  if(measure){hud.append(btn('Meting stoppen',tape,'primary'));hint.textContent='Kies twee punten in het model';Ts()&&Yn(true)}
  else hint.textContent=''
  canvas.style.cursor=measure?'crosshair':''
 }
 function measureAt(p){
  if(points.length>=2)clearMarks()
  points.push(p);mark(p,0xf17838)
  if(points.length===2){
   const [a,b]=points,len=a.distanceTo(b),mid=a.clone().lerp(b,.5)
   const m=make(markers,mid.x,mid.y,mid.z,.018,.018,Math.max(.001,len),0xff8a4c)
   m.lookAt(b);hint.textContent=Math.round(len*100)+' cm  ·  vlak '+Math.round(Math.hypot(a.x-b.x,a.z-b.z)*100)+' cm  ·  hoogte '+Math.round(Math.abs(a.y-b.y)*100)+' cm'
  }else hint.textContent='Kies het tweede punt'
  redraw()
 }
 const dividerGroup=new Ut()
 const changes=new Map()
 function partitions(){
  clean(dividerGroup);home.layers[Se].add(dividerGroup)
  for(const [m,original] of changes){m.visible=original}
  changes.clear()
  const altered=Y.structures||[]
  for(const b of altered){
   if(b.level!==Se)continue
   if(b.part)home.layers[Se].traverse(m=>{
    if(m.userData.part===b.part&&m.isMesh){
     changes.set(m,m.visible);m.visible=false
    }
   })
   if(b.removed)continue
   const gap=clamp(b.gap,0,b.len),left=clamp(b.offset??(b.len-gap)/2,0,b.len-gap)
   function part(start,len,bottom,top){
    const high=Math.min(ctx.cut,top/100),low=bottom/100
    if(len<=0||high<=low)return
    const dist=(start+(len-b.len)/2)/100,c=Math.cos(b.angle),s=Math.sin(b.angle)
    const m=make(dividerGroup,b.x+c*dist,(high+low)/2,b.z-s*dist,len/100,high-low,b.depth/100,b.color)
    m.rotation.y=b.angle;m.castShadow=m.receiveShadow=true;m.userData.divider=b.id;m.userData.above=bottom>182
   }
   part(0,left,0,b.height);part(left,gap,b.lintel,b.height);part(left+gap,b.len-left-gap,0,b.height)
  }
 }
 function editWall(mesh){
  const key=mesh.userData.part
  if(!key||!key.startsWith('muur ')){showWallPaint(mesh);return}
  const bb=new mi()
  for(const m of home.layers[Se].children)if(m.userData.part===key)bb.union(new mi().setFromObject(m))
  const d=bb.getSize(new N()),p=bb.getCenter(new N())
  if(Math.min(d.x,d.z)>.135||bb.min.y>.05||Math.max(d.x,d.z)<.35){Wn('Kies een rechte binnenwand vanaf de vloer. Buitenwanden blijven vast.');return}
  newWall({part:key,len:Math.round(Math.max(d.x,d.z)*100),depth:Math.round(Math.min(d.x,d.z)*100),x:p.x,z:p.z,angle:d.x>d.z?0:Math.PI/2,color:'#'+mesh.material.color.getHexString()})
 }
 function newWall(props={}){
  const id=crypto.randomUUID()
  const b={id,level:Se,x:ctx.walk?eye.x+1.5*Math.sin(ctx.yaw):4.8,z:ctx.walk?eye.z-1.5*Math.cos(ctx.yaw):-3,len:200,depth:10,height:265,angle:0,gap:0,lintel:220,color:'#e6d9c8',...props}
  chosen=id;bt=6;Lt='';Yn(false);vt(()=>{(Y.structures??=[]).push(b)})
 }
 function refresh(){
  const old=world.doors
  world=layoutGeometry(ctx)
  for(const {r} of old)if((r.wait||r.autoSide)&&!world.doors.some(d=>d.r===r)){
   r.wait=false;r.on=false;r.goal=0;r.autoSide=0
  }
 }
 function unlocked(d){
  for(let i=1;i<=16;i++){
   const b=d.pose(i*d.r.angle/16)
   if(world.blocks.some(o=>(o.kind==='item'||o.kind==='new')&&overlap(b,o)))return (i-1)/16
  }
  return 1
 }
 const doorKey=btn('Deur openen',()=>{},'doorKey')
 doorKey.hidden=true
 $('main').append(doorKey)
 const entry=passageAssistant(ctx,doorKey,()=>({doors:world.doors,radius:pref.diameter/200,auto:pref.auto}),toggle,tone)
 function obstacles(){return world.blocks.concat(world.doors.map(entry.barrier).filter(Boolean))}
 function free(x,z){return !obstacles().some(o=>clearance(o,x,z)<pref.diameter/200)}
 function ground(x,z){
  return inside(x,z)||[.1,.19,.24].some(e=>(inside(x-e,z)&&inside(x+e,z))||(inside(x,z-e)&&inside(x,z+e)))
 }
 function settle(){
  if(!ctx.walk||ctx.stairs||rest)return
  eye.y=(pref.height-12)/100
  if(free(eye.x,eye.z)&&ground(eye.x,eye.z))return
  for(let r=.05;r<=1.7;r+=.05)for(let i=0;i<32;i++){
   const x=eye.x+r*Math.cos(i*Math.PI/16),z=eye.z+r*Math.sin(i*Math.PI/16)
   if(inside(x,z)&&free(x,z)){eye.set(x,eye.y,z);return}
  }
 }
 function tone(freq,length=.1,gain=.035){
  if(!pref.sound||!window.AudioContext)return
  audio??=new AudioContext();audio.resume()
  const o=audio.createOscillator(),v=audio.createGain(),now=audio.currentTime
  o.frequency.setValueAtTime(freq,now);o.frequency.exponentialRampToValueAtTime(freq*.45,now+length)
  v.gain.setValueAtTime(gain,now);v.gain.exponentialRampToValueAtTime(.0001,now+length)
  o.connect(v);v.connect(audio.destination);o.start();o.stop(now+length)
 }
 function toggle(id,automatic=false){
  if(ctx.walk)ctx.person.reach()
  if(id==='pui'){
   if(automatic&&Y.slide>=99)return
   vt(()=>Y.slide=automatic||Y.slide<60?100:0);tone(165);return
  }
  const rec=home.sceneControls.get(id)
  if(!rec?.hinge){Wn(home.toggleControl(id)||'Bediening');redraw();return}
  const door=world.doors.find(d=>d.id===id)
  if(door&&entry.isDoor(id)&&rec.on){
   entry.manual(door)
   if(!automatic&&bt===4)Ht()
   return
  }
  const amount=rec.on?0:door?unlocked(door):1
  if(!automatic&&door&&rec.on&&ctx.walk){
   for(let i=0;i<=12;i++)if(clearance(door.pose(rec.hinge.rotation.y*i/12),eye.x,eye.z)<pref.diameter/200){Wn('Doe een stap opzij om de deur te sluiten');return}
  }
  if(!rec.on&&amount<1)Wn('Geblokkeerd · maximaal '+Math.round(Math.abs(amount*rec.angle)*180/Math.PI)+'°')
  if(!amount&&!rec.on){rec.failedUntil=performance.now()+1800;return}
  rec.autoSide=automatic&&door?entry.side(door):0
  rec.latched=false;rec.wait=false
  rec.on=amount>0;rec.goal=rec.angle*amount;tone(225,.19)
  if(!automatic&&bt===4)Ht()
  redraw()
 }
 function walk(dest,dir,ramp){
  if(inspector.opened())inspector.restore()
  const fixed=hit.object.userData.fixedRoom
  if(fixed!=null){
   Wn(fixed===6?'Raamwerking onbekend':'Vast glas')
   if(!document.body.classList.contains('collapsed'))windowInfo(fixed)
   else if(!rest)hud.replaceChildren(btn('Raambekleding',()=>windowInfo(fixed)))
   return true
  }
  const radius=pref.diameter/200,initial=eye.clone(),all=obstacles()
  entry.contact(dest)
  if(pref.auto)for(const o of all){
   if(!['door','slide'].includes(o.kind))continue
   const d=clearance(o,dest.x,dest.z)
   if(d<radius+.12&&d<clearance(o,eye.x,eye.z)-.002){
    if(o.kind==='slide'&&Y.slide<99)toggle('pui',true)

   }
  }
  for(const axis of ['x','z']){
   const p=eye.clone();p[axis]=dest[axis]
   if(!ramp&&!ground(p.x,p.z))continue
   if(!all.some(b=>{
    const d=clearance(b,p.x,p.z)
    return d<radius&&d<clearance(b,eye.x,eye.z)-.00001
   }))eye.copy(p)
  }
  const len=eye.distanceTo(initial)
  if(len>0){
   steps+=len;if(steps>.68){tone(92,.12,.021);steps=0}
   if(!measure&&!rest){hud.replaceChildren();hint.textContent=''}
  }
  return len>0
 }
 const sky=daylight(ctx)
 const ambient=scene.children.find(m=>m.isHemisphereLight)
 const grain=document.createElement('canvas');grain.width=grain.height=128
 const paint=grain.getContext('2d')
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){
  const n=125+((x*13+y*17+x*y)%33)+18*Math.cos(Math.PI*x/2)*Math.cos(Math.PI*y/2)
  paint.fillStyle='rgb('+n+','+n+','+n+')';paint.fillRect(x,y,1,1)
 }
 const weave=new Ma(grain);weave.wrapS=weave.wrapT=1000;weave.repeat.set(7,7)
 let lightKey=''
 function lighting(){
  const {hour,quality}=pref,key=hour+'/'+quality+'/'+Se+'/'+ot+'/'+pref.cloudy
  sky.update(pref)
  if(key===lightKey)return
  lightKey=key
  const classic=quality===1&&hour===14,day=clamp(Math.sin((hour-6)*Math.PI/14),0,1),t=(hour-13)*.215
  sun.position.set(...(classic?[13,17,1]:[4+Math.sin(t)*18,3+day*16,-5+Math.cos(t)*14]))
  sun.intensity=classic?2.1:day*(quality>=2?2.55:2)
  if(pref.cloudy)sun.intensity*=.24
  sun.color.set(classic?16773081:day>.72?0xffefdb:0xffae72)
  if(ambient){
   ambient.intensity=classic?1.9:(quality===3?.46:.76)+day*(quality===3?.97:1.05)
   ambient.color.set(classic?16775935:day>.45?0xfff7f0:0xffc892)
   ambient.groundColor.set(classic?16113612:day>.45?0xf1d6be:0x9b6b57)
  }
  if(ctx.gpu){
   renderer.shadowMap.enabled=quality!==0
   renderer.setPixelRatio(quality===0?.85:quality===1?Math.min(1.7,devicePixelRatio):Math.min(2,Math.max(1.3,devicePixelRatio)))
   scene.traverse(m=>{
    if(!m.material?.isMeshStandardMaterial)return
    const mat=m.material,key=m.userData.finish||''
    if(!/stof|linnen|bank|boucle|fluweel|gordijn|tapijt|hout|eiken|noten|kleed|kussen|sprei|roest|muur/i.test(key))return
    if(!mat.userData.base)mat.userData.base={roughness:mat.roughness}
    mat.bumpMap=quality>=2?mat.map||weave:null;mat.bumpScale=key==='muur'?.002:.014
    mat.roughness=quality>=2?(/hout|eiken|noten/i.test(key)?.43:.91):mat.userData.base.roughness
    mat.needsUpdate=true
   })
  }
  canvas.style.filter=classic?'':('brightness('+(day*.32+.68)+') saturate('+(quality>=2?1.09:1)+')')
  redraw()
 }
 function leave(restore=true){
  inspector.restore()
  if(rest&&restore){eye.copy(rest.eye);ctx.turn(rest.yaw,-.12)}
  rest=null;hud.replaceChildren();if(!measure)hint.textContent='';redraw()
 }
 function television(align=false){
  const rec=home.sceneControls.get('living-tv')
  const m=rec?.meshes.find(t=>t.userData.screen&&home.visibleInScene(t))
  if(!m||Se!==0)return
  const center=new mi().setFromObject(m).getCenter(new N())
  const delta=eye.clone().sub(center),dist=delta.length()
  if(dist<.01)return
  const normal=new N(0,0,1).transformDirection(m.matrixWorld)
  const angle=Math.acos(clamp(normal.dot(delta.clone().normalize()),-1,1))*180/Math.PI
  if(align){ctx.turn(Math.atan2(-delta.x,delta.z),-Math.asin(delta.y/dist)+(ot===3?.48:0));redraw()}
  if(rest)hint.textContent=dist.toFixed(2).replace('.',',')+' m · '+Math.round(angle)+'° uit het midden'+(angle>90?' · achter scherm':'')
  return true
 }
 function remote(){
  hud.replaceChildren(btn('Opstaan',()=>leave(),'primary'))
  if(Se===0&&/regalo|fauteuil/.test(home.items[rest.id]?.userData.code)&&television()){
   hud.append(btn('Kijk naar tv',()=>television(true)))
   for(const [id,title] of [['living-tv','Tv'],['living-soundbar','Bose']]){
    const rec=home.sceneControls.get(id)
    if(rec)hud.append(btn(title+(rec.on?' uit':' aan'),()=>{toggle(id);remote()}))
   }
  }else hint.textContent=''
  if(rest.lying)hud.append(btn('Slapen tot 08.00',()=>{pref.hour=8;persist();lighting();canvas.animate([{opacity:1},{opacity:0},{opacity:1}],1200);Wn('Goedemorgen · 08.00 uur');if(bt===5)Ht()}))
 }
 function sit(id,lying=false,point){
  const g=home.items[id],b=g&&seatPoint(world.blocks,id,g.userData.code,point,lying)
  if(!g||!b)return
  rest??={eye:eye.clone(),yaw:ctx.yaw,id}
  const target=home.items[Se?'1-bureau':'0-tv-meubel']?.position
  let yaw=target?Math.atan2(target.x-b.x,b.z-target.z):0
  if(lying)yaw=(Se?Math.PI:0)-g.rotation.y
  else if(g.userData.code==='domaso'){
   const table=home.items['0-eettafel']?.position
   if(table)yaw=Math.atan2(table.x-b.x,b.z-table.z)
  }
  yaw=b.yaw??yaw;rest.id=id;rest.lying=lying;rest.yaw=rest.yaw??ctx.yaw;rest.facing=yaw
  eye.set(b.x,lying?.82:1.21,b.z)
  ctx.turn(ot===3&&lying?yaw+Math.PI*.73:yaw,ot===3?0:lying?.24:-.09)
  remote()
  redraw()
 }
 const isGlass=id=>id?.startsWith('glass-')
 function windowInfo(id){
  et=typeof id==='number'?id:home.sceneControls.get(id).opening.room
  hud.replaceChildren();openTab(4)
 }
 function interact(m,hit){
  let g=m
  while(g&&!home.items[g.name])g=g.parent
  const {control,paint,shop,divider}=m.userData
  const edge=g?world.blocks.filter(b=>b.id===g.name).map(b=>Math.max(0,clearance(b,eye.x,eye.z))):[]
  const distance=Math.min(eye.distanceTo(hit.point),...edge)
  hud.replaceChildren()
  if(divider){chosen=divider;openTab(6);return true}
  if(control){
   toggle(control)
   if(isGlass(control)){
    if(!document.body.classList.contains('collapsed'))windowInfo(control)
    else hud.append(btn('Raambekleding',()=>windowInfo(control)))
   }else if(control==='pui'&&!document.body.classList.contains('collapsed'))openTab(3)
   return true
  }
  if(paint){
   if(bt===6&&ctx.floor<2){editWall(m);return true}
   inspect(hit);return true
  }
  if(!g&&!shop){hint.textContent='';return inspect(hit)}
  if(g){
   if(!g.userData.current&&!document.body.classList.contains('collapsed'))qc(g.name)
   const code=g.userData.code
   if(isSeat(code)){
    hud.append(btn('Zitten',()=>sit(g.name,false,hit.point),'primary'))
    if(/bed|regalo/.test(code))hud.append(btn('Liggen',()=>sit(g.name,true,hit.point)))
   }
   if(!g.userData.current&&document.body.classList.contains('collapsed'))hud.append(btn('Aanpassen',()=>{hud.replaceChildren();qc(g.name)}))
  }
  if(shop)hud.append(btn('Product',()=>showFurnitureShop(shop)))
  hud.append(btn('Kleur',()=>inspect(hit)))
  if(hud.children.length){hint.textContent=(g?as[g.userData.code]:'Product')+' · '+Math.round(distance*100)+' cm';return true}
  return false
 }
 function pick(ray){
  const meshes=[]
  home.layers[Se].traverseVisible(m=>{if(m.isMesh&&!m.userData.mask&&(picking||ctx.walk&&m.userData.fixedRoom!=null||!m.material.transparent||m.userData.control||m.userData.part?.startsWith('vloer')))meshes.push(m)})
  return ray.intersectObjects(meshes,false)[0]
 }
 const menu=furnitureActions(ctx,{pick,inspect,sit,leave,toggle,btn,isGlass,windowInfo,editWall:id=>{chosen=id;openTab(6)}})
 function tap(ray){
  if(!ctx.walk&&(Y.stack||Y.street)&&!measure&&!picking)return false
  const hit=pick(ray)
  if(measure){if(hit)measureAt(hit.point);else Wn('Klik op een oppervlak');return true}
  if(!hit){if(!rest){hud.replaceChildren();hint.textContent=''}return false}
  if(picking){
   if(planningWall){
    if(!hit.object.userData.paint){Wn('Kies een schilderbare muurzijde of druk op Escape');return true}
    selectPart(false);showWallPaint(hit.object);return true
   }
   selectPart(false)
   if(hit.object.userData.divider){chosen=hit.object.userData.divider;openTab(6);return true}
   return inspect(hit)
  }
  if(inspector.opened())inspector.restore()
  const fixed=hit.object.userData.fixedRoom
  if(fixed!=null){
   Wn(fixed===6?'Raamwerking onbekend':'Vast glas')
   if(!document.body.classList.contains('collapsed'))windowInfo(fixed)
   else if(!rest)hud.replaceChildren(btn('Raambekleding',()=>windowInfo(fixed)))
   return true
  }
  if(!ctx.walk&&bt!==6){
   if(hit.object.userData.divider){chosen=hit.object.userData.divider;openTab(6);return true}
   if(isGlass(hit.object.userData.control)){windowInfo(hit.object.userData.control);return true}
   if(hit.object.parent?.userData?.code){qc(hit.object.parent.name);return true}
   if(hit.object.userData.control&&bt!==1){toggle(hit.object.userData.control);return true}
   return inspect(hit)
  }
  if(bt===6&&!ctx.walk&&!hit.object.userData.paint&&!hit.object.userData.divider)return false
  if(rest){
   const key=hit.object.userData.control
   if(key==='living-tv'||key==='living-soundbar'){toggle(key);remote();return true}
   const group=hit.object.parent
   if(group.name===rest.id){sit(rest.id,rest.lying,hit.point);return true}
   leave();return true
  }
  return interact(hit.object,hit)||ctx.walk
 }
 function report(){
  refresh()
  const origin=Se===0?[2.48,-2.62]:Se===1?[2.45,-1.92]:[5,-3]
  const targets=_n[Se].slice(0,[8,5,3][Se]).map((r,i)=>[oa(i),r[2],r[3]])
  const bed=world.blocks.find(b=>b.id===(Se?'1-logeerbed':'0-bed'))
  if(bed)for(const side of [-1,1])targets.push([side<0?'Bed links':'Bed rechts',bed.x+bed.c*(bed.hx+.28)*side,bed.z-bed.s*(bed.hx+.28)*side])
  for(const [id,title] of [['1-werkstoel1','Werkplek 1'],['1-werkstoel2','Werkplek 2'],['0-regalo','Zithoek'],['0-eettafel','Eettafel']]){
   const b=world.blocks.find(o=>o.id===id)
   if(b)targets.push([title,b.x+(id.startsWith('1')?b.hx+.32:0),b.z-(id.startsWith('1')?0:b.hz+.28)])
  }
  const swings=world.doors.map(d=>[d,unlocked(d)])
  const solid=world.blocks.concat(swings.filter(([d,f])=>f<.85).map(([d,f])=>d.pose(d.r.angle*f)))
  const r=pref.diameter/200
  const normal=routes(ground,solid,origin,targets,r),wide=routes(ground,solid,origin,targets,r+.1)
  ws('Leefbaarheid · '+['woonlaag','boven','dak'][Se])
  const body=$('#body')
  body.replaceChildren()
  box(body,'p','', 'Vanaf de '+['hal','overloop','terrasbank'][Se]+' naar de kijkpunten. Groen past ook met 20 cm extra breedte voor een wasmand. Oranje past alleen met '+pref.diameter+' cm. Rood betekent geen route.')
  const map=box(body,'canvas','reportMap');map.width=630;map.height=Se===1?350:720
  let frame=0
  function play(i){
   cancelAnimationFrame(frame)
   const {path}=normal[i],start=performance.now()
   const step=now=>{
    if(!In.open||!map.isConnected)return
    draw(i)
    if(!path.length)return
    const index=Math.min(path.length-1,Math.floor((now-start)/26))
    const [x,z]=path[index]
    const c=map.getContext('2d')
    c.fillStyle='#17504088';c.beginPath();c.arc(x,z,r,0,Math.PI*2);c.fill()
    c.lineWidth=.04;c.strokeStyle='#12382c';c.stroke()
    if(index<path.length-1)frame=requestAnimationFrame(step)
   }
   frame=requestAnimationFrame(step)
  }
  function draw(idx){
   const c=map.getContext('2d')
   c.setTransform(60,0,0,-60,42,28);c.fillStyle='#eeeae1';c.fillRect(-1,-12,12,13)
   c.fillStyle='#fffef9'
   for(const p of Se===2?[fr]:home.plans[Se]){
    c.beginPath();for(const [x,z] of p)c.lineTo(x/(Se===2?1:100),z/(Se===2?1:100));c.fill()
   }
   for(const b of solid){c.save();c.translate(b.x,b.z);c.rotate(-Math.atan2(b.s,b.c));c.fillStyle=b.kind==='item'?'#cdad8b':'#584d40';c.fillRect(-b.hx,-b.hz,b.hx*2,b.hz*2);c.restore()}
   for(const [i,t] of normal.entries()){
    if(idx!==undefined&&idx!==i)continue
    c.fillStyle=c.strokeStyle=wide[i].path.length?'#167458':t.path.length?'#cf802d':'#ad4338'
    c.lineWidth=.065;c.lineJoin='round';c.beginPath()
    for(const [x,z] of t.path)c.lineTo(x,z)
    c.stroke();c.beginPath();c.arc(...(t.path.at(-1)||t.end),.13,0,Math.PI*2);c.fill()
   }
   c.fillStyle='#142d26';c.beginPath();c.arc(...origin,.125,0,Math.PI*2);c.fill()
  }
  draw()
  const results=box(body,'div','results')
  normal.forEach((t,i)=>{
   const ok=t.path.length,wideOk=wide[i].path.length
   const b=btn(t.name,()=>{play(i);for(const n of results.children)n.classList.toggle('picked',n===b)},'result')
   box(b,'strong',wideOk?'pass':ok?'tight':'blocked',ok?((ok-1)*.05).toFixed(1)+' m · '+(wideOk?'ruim':'krap'):'Geen route')
   results.append(b)
  })
  results.append(btn('Alle routes tonen',()=>{cancelAnimationFrame(frame);draw();results.querySelector('.picked')?.classList.remove('picked')}))
  box(body,'small','','Tik op een bestemming om de route af te spelen. De cirkel toont de ingestelde lichaamsbreedte.')
  if(!Se){
   const sofa=world.blocks.find(b=>b.id==='0-regalo'),tv=world.blocks.find(b=>b.id==='0-tv-meubel'),coffee=world.blocks.find(b=>b.id==='0-salontafel')
   if(sofa&&tv&&coffee){
    box(body,'h3','','Zithoek')
    box(body,'div','result','Bankmidden tot tv-meubelmidden · '+Math.round(Math.hypot(sofa.x-tv.x,sofa.z-tv.z)*100)+' cm')
    box(body,'div','result','Bankrand tot salontafel · '+Math.round(Math.max(0,clearance(coffee,sofa.x,sofa.z)-sofa.hz)*100)+' cm (indicatie)')
   }
  }
  box(body,'h3','','Draaicirkels')
  for(const [d,f] of swings){
   const pos=d.pose(0),near=targets.slice().sort((a,b)=>Math.hypot(pos.x-a[1],pos.z-a[2])-Math.hypot(pos.x-b[1],pos.z-b[2]))[0]
   const row=box(body,'div','result',(d.id.startsWith('guest')?'Kast':'Deur')+' bij '+near[0].toLowerCase()+' · '+d.id.split('-').at(-1))
   box(row,'strong',f<1?'blocked':'pass',Math.round(Math.abs(d.r.angle)*f*180/Math.PI)+'° · '+(f<1?'geblokkeerd':'vrij'))
  }
  box(body,'h3','','Meubels en nieuwe wanden')
  const conflicts=new Set()
  for(const a of world.blocks.filter(b=>b.kind==='item'))for(const b of world.blocks){
   if(b.id===a.id||!['item','new'].includes(b.kind)||!overlap(a,b))continue
   const name=o=>as[home.items[o.id]?.userData.code]||'Wand'
   conflicts.add([name(a),name(b)].sort().join(' + '))
  }
  box(body,'p','',conflicts.size?[...conflicts].join(' • '):'Geen overlappende grondvlakken gevonden.')
  box(body,'small','','Modelindicatie op een raster van 5 cm. Vrij draaiende deuren worden per doorgang geopend en weer gesloten, de pui in de gekozen stand. Afstanden volgen het raster. Rechthoekige grondvlakken kunnen ook overlap aangeven bij stoelen onder tafels. Controleer maten ter plaatse.')
 }
 function slider(p,label,value,min,max,unit,fn,history=false){
  const row=box(p,'label','simRange',label),el=box(row,'input'),out=box(row,'output')
  el.type='range';el.min=min;el.max=max;el.value=value;el.setAttribute('aria-label',label)
  out.value=Math.round(value)+unit
  if(history){el.onpointerdown=St;el.onkeydown=e=>{if(!e.repeat)St()}}
  el.oninput=()=>{out.value=el.value+unit;fn(+el.value)}
  return el
 }
 function building(p){
  if(Se===2){box(p,'p','','Bewerk de binnenwanden op de derde en vierde verdieping.');return}
  box(p,'h3','','Wanden en doorgangen')
  box(p,'p','','Klik op een recht binnenwanddeel of voeg een wand toe. Pas de maten in centimeters aan. Controleer de aansluitingen in bovenaanzicht.')
  p.append(btn('+ Scheidingswand',()=>newWall(),'primary field'))
  const list=(Y.structures||[]).filter(b=>b.level===Se)
  if(list.length){
   const row=box(p,'div','palette')
   list.forEach((b,i)=>row.append(btn('Wand '+(i+1),()=>{chosen=b.id;Ht()},chosen===b.id?'active':'')))
  }
  const b=list.find(b=>b.id===chosen)||list.at(-1)
  if(b){
   const update=()=>{pn();redraw()}
   const fields=[['Lengte','len',30,650],['Hoogte','height',40,265],['Dikte','depth',5,35],['Opening','gap',0,b.len],['Vanaf links','offset',0,b.len-b.gap],['Doorgang hoog','lintel',30,b.height],['X','x',0,940],['Y','z',-1130,0],['Hoek','angle',-180,180]]
   if(!b.removed)for(const [name,key,min,max] of fields){
    const scale=key==='angle'?180/Math.PI:['x','z'].includes(key)?100:1
    const input=slider(p,name,Math.round((b[key]??(b.len-b.gap)/2)*scale),min,max,key==='angle'?'°':'',v=>{
     b[key]=v/scale;b.gap=Math.min(b.len,b.gap);b.lintel=Math.min(b.height,b.lintel)
     if(b.offset!=null)b.offset=Math.min(b.offset,b.len-b.gap)
     update()
    },true)
    input.onchange=Ht
   }
   const color=box(box(p,'label','','Wandkleur'),'input');color.type='color';color.value=b.color;color.onfocus=St;color.oninput=()=>{b.color=color.value;update()}
   if(b.part)p.append(btn(b.removed?'Terugplaatsen':'Wanddeel weghalen',()=>vt(()=>b.removed=!b.removed)))
   p.append(btn(b.part?'Origineel herstellen':'Wand verwijderen',()=>vt(()=>Y.structures=Y.structures.filter(o=>o!==b))))
  }
  box(p,'small','','Ontwerpschets. De draagfunctie is onbekend. Bestaande kozijnen, wandbekleding en leidingen verplaatsen niet mee.')
 }
 function experience(p){
  box(p,'h3','','Daglicht en sfeer')
  const weather=box(p,'div','simChoices')
  for(const [name,v] of [['Helder',false],['Bewolkt',true]])weather.append(btn(name,()=>{pref.cloudy=v;persist();lighting();Ht()},!!pref.cloudy===v?'active':''))
  const view=box(p,'label','','Uitzicht door ramen')
  const show=box(view,'input');show.type='checkbox';show.checked=!pref.hideView
  show.onchange=()=>{pref.hideView=!show.checked;persist();lighting();redraw()}
  const appearance=()=>{box(p,'h3','','Beeldkwaliteit')
  const row=box(p,'div','simChoices')
  ;['Licht','Klassiek','Detail','Studio'].forEach((label,i)=>{
   const b=btn(label,()=>{pref.quality=i;persist();lighting();Ht()},pref.quality===i?'active':'')
   b.disabled=!ctx.gpu;row.append(b)
  })
  box(p,'small','',ctx.gpu?['Voor mobiel, zonder schaduwen.','De vertrouwde weergave bij 14 uur.','Meer resolutie, reliëf en warmer licht.','Contactschaduwen en lokale lichtbronnen. Geschikt voor krachtigere apparaten.'][pref.quality]:'Softwareweergave actief. Voor alle kwaliteitsstanden is WebGL 2 nodig.')
  }
  slider(p,'Tijd',pref.hour,0,23,' u',v=>{pref.hour=v;persist();lighting();times.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('active',[8,14,19,23][i]===v))})
  slider(p,'Binnenlicht',pref.indoor??80,0,100,'%',v=>{pref.indoor=v;persist();lighting();redraw()})
  const times=box(p,'div','simChoices')
  for(const [hour,label] of [[8,'Ochtend'],[14,'Dag'],[19,'Avond'],[23,'Nacht']])times.append(btn(label,()=>{pref.hour=hour;persist();lighting();Ht()},pref.hour===hour?'active':''))
  appearance()
  box(p,'h3','','Rondlopen')
  if(!ctx.walk)p.append(btn('Start in '+oa(et),()=>cn(et)))
  for(const [label,key,min,max] of [['Lengte','height',140,210],['Breedte','diameter',34,84]])
   slider(p,label,pref[key],min,max,' cm',v=>{pref[key]=v;persist();settle();redraw()})
  for(const [label,key] of [['Deuren automatisch openen','auto'],['Voetstappen en deuren','sound']]){
   const el=box(box(p,'label','',label),'input');el.type='checkbox';el.checked=pref[key]
   el.onchange=()=>{pref[key]=el.checked;persist();tone(190)}
  }
  box(p,'p','','Sleep om te kijken en loop met WASD of de pijlen. Tik op een deur, raam, stoel of bed. Met E bedien je wat je aankijkt. F bedient de dichtstbijzijnde deur. Bij automatisch openen sluit de deur na het passeren. Esc stopt de actie.')
 }
 const sidebar=studioPanel(ctx,{btn,box,inspect,selectPart,report,tape,toggle})
 function panel(p){
  shortcuts.textContent=['3e verdieping','4e verdieping','Dakterras'][Se]+'  /  '+(Lt&&home.items[Lt]?as[home.items[Lt].userData.code]:ctx.walk?oa(et):H_[ot])
  if(bt===5)experience(p)
  if(Ts())$('#tabs button.active')?.scrollIntoView({block:'nearest',inline:'nearest'})
  if(bt===6)building(p)
  if(bt===2){
   const selected=home.items[Lt]
   if(selected&&selected.userData.l===Se&&!selected.userData.current&&!selected.userData.removedByPlan){
    const {dim}=selected.userData
    const title=p.querySelectorAll('h3')[1]
    if(title){
     const card=document.createElement('div');card.className='objectCard'
     const updateDims=()=>card.firstChild.nodeValue=[dim.x*selected.scale.x,dim.z*selected.scale.z,dim.y*selected.scale.y].map(n=>Math.round(n*100)).join(' × ')+' cm · b × d × h'
     card.append(document.createTextNode(''));updateDims()
     p.querySelectorAll('input[type=range]').forEach(n=>n.addEventListener('input',updateDims))
     title.after(card)
     const actions=btn('Acties ⋯',()=>{
      const rect=actions.getBoundingClientRect()
      menu.show(selected,null,rect.left-5,rect.bottom)
     },'itemActions')
     actions.setAttribute('aria-haspopup','menu')
     actions.setAttribute('aria-controls','objectMenu')
     card.append(actions)
    }
   }
   const first=p.querySelector('button.item')
   if(first){
    const filter=document.createElement('input');filter.type='search';filter.placeholder='Zoek op deze verdieping';filter.setAttribute('aria-label',filter.placeholder)
    first.before(filter);filter.oninput=()=>p.querySelectorAll('.item').forEach(n=>n.hidden=!n.textContent.toLowerCase().includes(filter.value.toLowerCase()))
   }
  }
  if(bt===3||bt===6){
   const check=box(p,'div','planTools')
   check.append(btn('Afstand meten',tape,''),btn('Test mijn inrichting',report,''))
   p.prepend(check)
  }
  sidebar.render(p)
  if(bt===2)for(const b of p.querySelectorAll('[data-furniture]')){
   b.oncontextmenu=e=>{if(menu.show(home.items[b.dataset.furniture],null,e.clientX,e.clientY))e.preventDefault()}
  }
 }
 function sync(reset){
  menu.close()
  if(lastLevel!==Se||lastMode!==ot){
   leave(false);clearMarks();if(measure)tape()
   lastLevel=Se;lastMode=ot
  }
  partitions();refresh();lighting();if(pref.quality===3)sky.shadows(world);inspector.sync()
  if(rest&&(!home.items[rest.id]||!home.visibleInScene(home.items[rest.id])))leave()
  if(reset)settle()
  pin.hidden=!ctx.walk
  redraw()
 }
 let previousRoom=-1
 function tick(dt,now){
  if(!ht)return
  entry.tick()
  for(const r of home.sceneControls.values())if(r.goal!=null){
   const d=r.goal-r.hinge.rotation.y
   r.hinge.rotation.y+=clamp(d,-dt*3.4,dt*3.4)
   if(Math.abs(d)<.003){r.hinge.rotation.y=r.goal;delete r.goal}
   redraw()
  }
  if(!ctx.walk||ctx.stairs||measure||rest||now-clock<240)return
  clock=now
  if(bt===4)for(const b of document.querySelectorAll('[data-remote]')){
   const r=home.sceneControls.get(b.dataset.remote),text=r.wait?'Open houden':r.on?'Sluiten':'Openen'
   if(b.lastChild.textContent!==text)b.lastChild.textContent=text
  }
  if(Math.abs(eye.y-(pref.height-12)/100)>.001){settle();redraw()}
  if(Se<2&&Object.values(ctx.keys).some(Boolean)&&bt!==4){
   const x=eye.x,z=eye.z
   const room=Se?x>3.95?0:z< -3.2?x>2.95?3:2:1:
    z< -7.29?x<3.15?2:1:x>4.31&&z> -3.54?3:x>3.95&&z<=-3.54?0:x<2&&z< -3.3?5:z> -1.42&&x<3?6:4
   if(room===previousRoom&&room!==et){et=room;X_();Yc();if(bt===0)Ht();shortcuts.textContent=(Se?'4e':'3e')+' verdieping / '+oa(et);$('#tray').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.textContent===oa(et)))}
   previousRoom=room
  }
 }
 window.addEventListener('keydown',e=>{
  if(e.target.matches('input:not([type=checkbox]):not([type=range]),select,textarea')||document.querySelector('dialog[open]'))return
  if(e.key.toLowerCase()==='f'&&ctx.walk&&!e.repeat)entry.act()
  if(e.key==='Escape'){if(inspector.opened())inspector.restore();else if(picking)selectPart(false);else if(measure)tape();else leave()}
  if(e.key.toLowerCase()==='e'&&ctx.walk&&!e.repeat){
   const ray=new xl();ray.setFromCamera(new pe(0,0),ctx.camera);tap(ray)
  }
 })
 return {panel,sync,tick,tap,pickWall(){leave();if(measure)tape();selectPart(true);planningWall=true;Wn('Klik op de muur die je wilt schilderen')},height:()=>pref.height,eyeHeight:()=>(pref.height-12)/100,pose:()=>rest&&{lying:rest.lying,yaw:rest.facing},cancelEdit:inspector.restore,inspect,picking:()=>picking,free,walk,leave,measuring:()=>measure,resting:()=>!!rest,settle,report}
}
