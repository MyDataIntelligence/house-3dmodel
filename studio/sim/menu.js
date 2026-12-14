// The same menu is used for right click, long press and the furniture list.
function furnitureActions(ctx,{pick,inspect,sit,leave,toggle,btn,isGlass,windowInfo,editWall}){
 const {canvas,home}=ctx
 const menu=document.createElement('div')
 menu.id='objectMenu';menu.hidden=true;menu.setAttribute('role','menu')
 // A missing stylesheet must never let this overlay shrink the flex layout.
 menu.style.position='fixed'
 document.body.append(menu)
 if(getComputedStyle(menu).zIndex==='auto'){
  Object.assign(menu.style,{zIndex:'20',width:'min(272px, 94vw)',maxHeight:'calc(100dvh - 16px)',overflow:'auto',background:'#fffdf8',borderRadius:'16px',padding:'8px',boxShadow:'0 8px 32px #132b2140'})
 }
 let timer,press=null,returnFocus
 function close(){
  if(menu.hidden)return
  menu.hidden=true
  if(menu.contains(document.activeElement))returnFocus?.focus?.({preventScroll:true})
 }
 function add(title,icon,fn,style=''){
  const button=btn(title,()=>{close();fn()},style)
  button.setAttribute('role','menuitem')
  if(menu.style.zIndex)Object.assign(button.style,{display:'flex',alignItems:'center',gap:'10px',width:'100%'})
  const glyph=document.createElement('span')
  glyph.setAttribute('aria-hidden','true')
  const paths={
   '↳':'M5 11V6Q5 3 8 3H16Q19 3 19 6V11 M6 20V18M18 18V20 M6 14H18V11A2 2 0 0 1 22 11V16Q22 18 20 18H4Q2 18 2 16V11A2 2 0 0 1 6 11Z',
   '☾':'M20 15A9 9 0 0 1 9 4A9 9 0 1 0 20 15Z',
   '◉':'M12 3V11 M7 5A9 9 0 1 0 17 5',
   '↗':'M9 5H4V20H19V15 M12 12L21 3M14 3H21V10',
   '✎':'M4 16L17 3L21 7L8 20L3 21Z M14 6L18 10',
   '◐':'M3 4H19V10H3Z M19 7H22V13H12V16 M10 16H14V22H10Z',
   '●':'M12 2C10 6 5 11 5 15A7 7 0 1 0 19 15C19 11 14 6 12 2Z M9 15Q9 18 12 18',
   '✥':'M12 2V22M2 12H22M9 5L12 2L15 5M9 19L12 22L15 19M5 9L2 12L5 15M19 9L22 12L19 15',
   '↻':'M21 5V11H15 M21 11A9 9 0 1 0 19 18',
   '⧉':'M8 8H21V21H8Z M4 15H3V3H15V4',
   '◌':'M3 3L21 21M9 5Q17 2 22 12L19 16M5 7L2 12Q8 22 16 18',
   '×':'M4 4L20 20M4 20L20 4',
   '↶':'M3 4V10H9M3 10A9 9 0 1 1 6 19',
   '＋':'M5 5H19V21H5Z M9 3H15V7H9Z M9 14H15M12 11V17'
  }
  glyph.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[icon]+'"/></svg>'

  button.prepend(glyph);menu.append(button)
 }
 function show(g,hit,x,y){
  if(!g&&!hit)return false
  const data=hit?.object.userData
  const id=g?.name,info=g?.userData,code=info?.code
  if(g&&info.l!==Se)return false
  const visible=!g||home.visibleInScene(g)
  if(!visible&&!Y.objects[id]?.hidden)return false
  close()
  ctx.cancelDrag()
  Object.keys(ctx.keys).forEach(k=>ctx.keys[k]=false)
  returnFocus=document.activeElement
  const part=data?.parts?.find(p=>hit.faceIndex*3>=p.first&&hit.faceIndex*3<p.first+p.count)
  const fixedTitle=data?.fixedRoom!=null?(data.fixedRoom===6?'Hobbykamerraam':'Vast glas'):data?.divider?'Scheidingswand':data?.paint?'Muur':part?.name||data?.finish||data?.control||'Onderdeel'
  const title=g?as[code]||code:String(fixedTitle).replace(/[.]\d{3}$/,'').replace(/[-_]/g,' '),head=document.createElement('div')
  head.textContent=title
  const size=document.createElement('small')
  size.textContent=!g?'Vast onderdeel':!visible?'Verborgen':[info.dim.x*g.scale.x,info.dim.z*g.scale.z,info.dim.y*g.scale.y].map(v=>Math.round(v*100)).join(' × ')+' cm'
  head.append(size)
  menu.setAttribute('aria-label',title);menu.replaceChildren(head)
  function use(lying){
   leave()
   if(!ctx.walk)W_(2)
   if(Ts())Yn(true)
   sit(id,lying,hit?.point)
  }
  if(visible&&g&&isSeat(code))add('Zitten','↳',()=>use(false),'use')
  if(visible&&g&&/bed|regalo/.test(code))add('Liggen','☾',()=>use(true),'use')
  const controls=new Set((g?g.children:[hit.object]).map(m=>m.userData.control).filter(Boolean))
  for(const key of controls){
   if(!visible)continue
   const label={'living-tv':'Televisie','living-soundbar':'Soundbar','oven-door':'Oven','closet-links':'Linkerdeur','closet-rechts':'Rechterdeur','cabinet-0':'Linker schuifdeur','cabinet-1':'Rechter schuifdeur'}[key]
   if(isGlass(key))add('Raambekleding','✎',()=>windowInfo(key))
   if(!label)add('Bedienen','◉',()=>toggle(key))
   if(label)add(label+(/living-/.test(key)?' aan / uit':' openen / sluiten'),'◉',()=>toggle(key))
  }
  const shop=hit?.object.userData.shop||g?.children.find(m=>m.userData.shop)?.userData.shop
  if(shop)add('Product bekijken','↗',()=>showFurnitureShop(shop))
  if(!g){
   if(data.fixedRoom!=null)add('Raambekleding','✎',()=>windowInfo(data.fixedRoom))
   else if(data.divider)add('Wand aanpassen','✎',()=>editWall(data.divider))
   else if(data.paint)add('Verf plannen','◐',()=>showWallPaint(hit.object),'use')
   else add('Onderdeel kleuren','◐',()=>inspect(hit))
  }else if(!visible){
   add('Tonen','◉',()=>vt(()=>Y.objects[id].hidden=false))
  }else if(info.current){
   add('Bewerken in Plan','✎',()=>{vt(()=>Y.current={...Y.current,[nh(code,Se,id)]:false});qc(id)})
  }else{
   const change=fn=>{leave();Lt=id;bt=2;vt(fn)}
   add('Verplaatsen en maten','✥',()=>qc(id))
   add('Onderdeel kleuren','◐',()=>hit?inspect(hit):document.querySelector('.detailPick').click())
   add('Hele meubel kleuren','●',()=>{qc(id);const el=document.querySelector('aside [aria-label="Eigen kleur"]');el?.scrollIntoView({block:'center'});el?.click()})
   add('90° draaien','↻',()=>change(()=>{const obj=Y.objects[id]??={};obj.r=((obj.r||0)+270)%360-180}))
   add('Dupliceren','⧉',()=>{
    const source=Y.objects[id]||{},next='extra-'+crypto.randomUUID()
    const delta=info.dim.x*g.scale.x+.1
    const [dx,dz]=[[delta,0],[-delta,0],[0,info.dim.z*g.scale.z+.1],[0,-info.dim.z*g.scale.z-.1],[.28,.28],[-.28,-.28]].find(([u,v])=>ctx.inside(g.position.x+u,g.position.z+v))||[0,0]
    change(()=>{
     Lt=next
     Y.objects[next]={...source,from:source.from||id,level:Se,x:g.position.x+dx,z:g.position.z+dz}
     for(const m of g.children)for(const part of m.userData.parts||[]){
      const paint=Y.coatings?.[(info.added?id+'/':'')+part.key]
      if(paint)Y.coatings[next+'/'+part.key]={...paint}
     }
    })
    qc(next);Wn('Kopie toegevoegd · controleer de positie')
   })
   add('Verbergen','◌',()=>change(()=>{(Y.objects[id]??={}).hidden=true;Lt=''}))
   add(info.added?'Kopie verwijderen':'Meubel herstellen',info.added?'×':'↶',()=>change(()=>{
    delete Y.objects[id]
    for(const m of g.children)for(const part of m.userData.parts||[])delete Y.coatings?.[(info.added?id+'/':'')+part.key]
    Lt=''
   }),info.added?'remove':'')
  }
  if(g)add('Taak plannen','＋',()=>openPlanner({id,title,level:Se}))
  menu.hidden=false;menu.scrollTop=0
  menu.style.left=Math.max(8,Math.min(x+5,innerWidth-menu.offsetWidth-8))+'px'
  menu.style.top=Math.max(8,Math.min(y+4,innerHeight-menu.offsetHeight-8))+'px'
  menu.querySelector('button')?.focus({preventScroll:true})
  return true
 }
 function at(x,y){
  const rect=canvas.getBoundingClientRect(),ray=new xl()
  ray.setFromCamera(new pe(2*(x-rect.left)/rect.width-1,1-2*(y-rect.top)/rect.height),ctx.camera)
  const hit=pick(ray)
  let g=hit?.object
  while(g&&!home.items[g.name])g=g.parent
  return show(g,hit,x,y)
 }
 function cancel(){clearTimeout(timer);press=null}
 canvas.addEventListener('contextmenu',e=>{
  e.preventDefault();cancel()
  if(menu.hidden||e.pointerType!=='touch')at(e.clientX,e.clientY)
 },true)
 canvas.addEventListener('pointerdown',e=>{
  cancel()
  if(e.pointerType!=='touch'||!e.isPrimary)return
  press={x:e.clientX,y:e.clientY,id:e.pointerId}
  timer=setTimeout(()=>{if(press)at(press.x,press.y);cancel()},520)
 },true)
 canvas.addEventListener('pointermove',e=>{
  if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>4)cancel()
 },true)
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,cancel,true)
 document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target))close()},true)
 window.addEventListener('keydown',e=>{
  if(menu.hidden)return
  e.stopImmediatePropagation()
  if(e.key==='Escape'||e.key==='Tab'){close();return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault()
  const items=[...menu.querySelectorAll('button')]
  items[(items.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus()
 },true)
 for(const event of ['resize','blur'])window.addEventListener(event,()=>{cancel();close()})
 return {show,close}
}
function isSeat(code){
 return /^(regalo|leesfauteuil|fauteuil|bed|logeerbed|werkstoel|domaso|haakstoel|haakkruk|loungebank|tuinstoel|schoenenbank|krukje)/.test(code)
}
