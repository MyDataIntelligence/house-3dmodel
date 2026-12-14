// The same menu is used for right click, long press and the furniture list.
function furnitureActions(ctx,{pick,inspect,sit,leave,toggle,btn,editWall}){
 const {canvas,home}=ctx
 const menu=document.createElement('div')
 menu.id='objectMenu';menu.hidden=true;menu.setAttribute('role','menu')
 document.body.append(menu)
 let timer,press=null,returnFocus
 function close(){
  if(menu.hidden)return
  menu.hidden=true
  if(menu.contains(document.activeElement))returnFocus?.focus?.({preventScroll:true})
 }
 function add(title,icon,fn,style=''){
  const button=btn(title,()=>{close();fn()},style)
  button.setAttribute('role','menuitem')
  const glyph=document.createElement('span')
  glyph.setAttribute('aria-hidden','true');glyph.textContent=icon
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
  const fixedTitle=data?.divider?'Scheidingswand':data?.paint?'Muur':part?.name||data?.finish||data?.control||'Onderdeel'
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
   sit(id,lying)
  }
  if(visible&&g&&isSeat(code))add('Zitten','↳',()=>use(false),'use')
  if(visible&&g&&/bed|regalo/.test(code))add('Liggen','☾',()=>use(true),'use')
  const controls=new Set((g?g.children:[hit.object]).map(m=>m.userData.control).filter(Boolean))
  for(const key of controls){
   if(!visible)continue
   const label={'living-tv':'Televisie','living-soundbar':'Soundbar','oven-door':'Oven','closet-links':'Linkerdeur','closet-rechts':'Rechterdeur','cabinet-0':'Linker schuifdeur','cabinet-1':'Rechter schuifdeur'}[key]
   if(!label)add('Bedienen','◉',()=>toggle(key))
   if(label)add(label+(/living-/.test(key)?' aan / uit':' openen / sluiten'),'◉',()=>toggle(key))
  }
  const shop=hit?.object.userData.shop||g?.children.find(m=>m.userData.shop)?.userData.shop
  if(shop)add('Product bekijken','↗',()=>showFurnitureShop(shop))
  if(!g){
   if(data.divider)add('Wand aanpassen','✎',()=>editWall(data.divider))
   else add('Onderdeel kleuren','◐',()=>inspect(hit))
  }else if(!visible){
   add('Tonen','◉',()=>vt(()=>Y.objects[id].hidden=false))
  }else if(info.current){
   add('Bewerken in Plan','✎',()=>{vt(()=>Y.current={...Y.current,[nh(code,Se,id)]:false});qc(id)})
  }else{
   const change=fn=>{leave();Lt=id;bt=2;vt(fn)}
   add('Verplaatsen en maten','✥',()=>qc(id))
   if(hit)add('Onderdeel kleuren','◐',()=>inspect(hit))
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
