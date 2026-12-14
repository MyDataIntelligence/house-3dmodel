// Keep the source part ranges inside each batched mesh. Only customised parts
// get an extra draw, so choosing a single cushion does not recolour its neighbours.
function makeInspector(ctx){
 const {home,redraw}=ctx
 const masks=new Map(),parts=new Map(),fallback=new WeakMap()
 let active=null,preview=null,sequence=0
 const root=document.createElement('div')
 root.id='inspectPart';root.hidden=true;document.querySelector('main').append(root)
 const chips=['#fff5e3','#e5cda9','#bb846c','#994932','#692b37','#87845a','#38594c','#294458','#41332d','#29292b']
 function button(label,fn,style=''){
  const b=document.createElement('button');b.textContent=label;b.className=style;b.onclick=fn;return b
 }
 function identify(m,face=0){
  const ranges=m.userData.parts
  const part=ranges?.find(p=>face*3>=p.first&&face*3<p.first+p.count)
  let id=part?.key||fallback.get(m)
  if(!id)return null
  if(m.parent?.userData.added)id=m.parent.name+'/'+id
  return {id,m,part}
 }
 function index(){
  parts.clear()
  home.layers.forEach((g,l)=>g.traverse(m=>{
   if(!m.isMesh||m.userData.mask||m.userData.divider||!m.material?.color)return
   if(m.userData.parts){
    for(const part of m.userData.parts){
     const id=(m.parent?.userData.added?m.parent.name+'/':'')+part.key
     parts.set(id,{id,m,part})
    }
   }else{
    if(!fallback.has(m))fallback.set(m,'fixed/'+l+'/'+sequence++)
    parts.set(fallback.get(m),{id:fallback.get(m),m})
   }
  }))
 }
 function remove(id){
  const obj=masks.get(id)
  if(obj){obj.removeFromParent();obj.geometry.dispose();obj.material.dispose();masks.delete(id)}
 }
 function apply(item,spec){
  const {m,id,part}=item
  if(!spec||!wallHEX(spec.color)){remove(id);return}
  let coat=masks.get(id)
  if(coat?.parent!==m){
   remove(id)
   const geo=new Ft()
   for(const [name,attr] of Object.entries(m.geometry.attributes))geo.setAttribute(name,attr)
   if(m.geometry.index)geo.setIndex(m.geometry.index)
   if(part)geo.setDrawRange(part.first,part.count)
   const mat=m.material.clone()
   mat.polygonOffset=true;mat.polygonOffsetFactor=-1;mat.polygonOffsetUnits=-1
   coat=new yt(geo,mat);coat.userData.mask=true;coat.raycast=()=>{};coat.receiveShadow=true
   coat.renderOrder=1;coat.frustumCulled=false
   m.add(coat);masks.set(id,coat)
  }
  const mat=coat.material
  mat.color.set(spec.color)
  if(mat.isMeshStandardMaterial){
   mat.roughness=spec.shiny?.22:.88
   if(spec.glow){mat.emissive.set(spec.color);mat.emissiveIntensity=.9}
   else{mat.emissive.copy(m.material.emissive);mat.emissiveIntensity=m.material.emissiveIntensity}
  }
 }
 function restore(){
  if(!active)return
  if(active.wall){
   if(preview)for(const [m,c] of preview)m.material.color.copy(c)
  }else apply(active,Y.coatings?.[active.id])
  preview=null;active=null;root.hidden=true;document.querySelector('main').append(root);redraw()
 }
 function sync(){
  restore();index()
  for(const [id] of masks)if(!Y.coatings?.[id]||!parts.has(id))remove(id)
  for(const [id,spec] of Object.entries(Y.coatings||{}))if(parts.has(id))apply(parts.get(id),spec)
 }
 function show(hit){
  restore()
  const m=hit.object,wall=m.userData.paint
  if(!wall&&!identify(m,hit.faceIndex))index()
  const item=identify(m,hit.faceIndex)
  if(!item&&!wall)return false
  active={...item,wall,m}
  const title=wall?wallTitle(wall):(item.part?.name||m.userData.finish||m.userData.control||'Onderdeel').replace(/[.]\d{3}$/,'').replace(/[-_]/g,' ')
  const spec={color:'#'+m.material.color.getHexString(),...(wall?{color:paintEntry(wall).hex||'#'+m.material.color.getHexString()}:Y.coatings?.[item.id])}
  if(wall)preview=home.paintParts.filter(n=>n.userData.paint===wall).map(n=>[n,n.material.color.clone()])
  root.hidden=false
  root.innerHTML='<header><b></b></header><div class="swatches"></div><div class="partLine"><input type="color" aria-label="Kleur van onderdeel"><output></output></div><div class="actions"></div>'
  const el=q=>root.querySelector(q),input=el('input')
  el('b').textContent=title
  el('header').append(button('×',restore))
  const draw=()=>{
   input.value=spec.color;el('output').value=spec.color.toUpperCase()
   if(wall)for(const [n] of preview)n.material.color.set(spec.color)
   else apply(item,spec)
   redraw()
  }
  input.oninput=()=>{spec.color=input.value;draw()}
  for(const color of chips){
   const b=button('',()=>{spec.color=color;draw()})
   b.style.background=color;b.setAttribute('aria-label',color);el('.swatches').append(b)
  }
  if(!wall){
   for(const [key,name] of [['shiny','Glans'],['glow','Gloed']]){
    const b=button(name,()=>{spec[key]=!spec[key];b.classList.toggle('active',spec[key]);draw()},spec[key]?'active':'')
    el('.partLine').append(b)
   }
  }else{
   const d=paintEntry(wall)
   const task=planNode(root,'small',[paintLabel(d),d.phase,d.note].filter(Boolean).join(' · ')||'Nog geen verf gepland')
   el('.actions').before(task)
   el('.partLine').append(button('Verf en taak',()=>{restore();showWallPaint(m);paintCode.value=spec.color;syncPaintInput();previewWall()}))
  }
  function commit(reset){
   restore()
   vt(()=>{
    if(wall){
     Y.wallPaint={...Y.wallPaint}
     if(reset)delete Y.wallPaint[wall]
     else Y.wallPaint[wall]={...paintEntry(wall),hex:spec.color,width:100,height:100}
    }else{
     Y.coatings={...Y.coatings}
     if(reset)delete Y.coatings[item.id];else Y.coatings[item.id]=spec
    }
   })
  }
  el('.actions').append(button('Herstel',()=>commit(true)),button('Annuleren',restore),button('Toepassen',()=>commit(false),'primary'))
  draw()
  return true
 }
 return {show,sync,restore,opened:()=>!!active}
}
