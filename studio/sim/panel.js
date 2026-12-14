// One set of commands for the sidebar, quick search and selection in the scene.
function studioPanel(ctx,opts){
 const {home}=ctx
 const {btn,box,inspect,selectPart,report,tape,toggle}=opts
 const $=s=>document.querySelector(s)
 const icons=[
 'M3 3h7v8H3z M14 3h7v5h-7z M3 15h7v6H3z M14 12h7v9h-7z',
 'M4 3h14v6H4z M18 6h3v7h-9v3 M10 16h4v6h-4z',
 'M5 10V6q0-2 2-2h10q2 0 2 2v4 M5 19v2 M19 19v2 M3 18V11q0-2 2-2t2 2v3h10v-3q0-2 2-2t2 2v7z',
 'M3 21V3h18v18H3z M12 3v7H3 M12 21v-6 M17 10h4',
 'M3 3h18v17H3z M12 3v17 M3 9h18 M1 21h22',
 'M2 12Q12 -3 22 12Q12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 'M3 17 17 3l4 4L7 21z M14 6l2 2 M11 9l2 2 M8 12l2 2 M5 15l2 2',
 'M10 17a7 7 0 1 0 0-14 7 7 0 1 0 0 14 M15 15l6 6'
 ]
 function icon(i){return '<svg width="19" height="19" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg>'}
 const top=$('aside section .row')
 top.querySelector('h1').textContent='Woonstudio'
 $('#save').title='Automatisch opgeslagen in deze browser · bekijk of download je ontwerpen'
 $('#files').textContent='Bestanden'
 const groups=[
  ['Ruimtes',0,[0]],['Inrichten',2,[2,1,4]],['Verbouwen',6,[3,6]],['Omgeving',5,[5]]
 ]
 function navigate(i){
  if(i===4){
   const room=Yi.find(r=>(r.level||0)===Se&&r.room===et)
   if(!room)return br()
  }
  Lt='';bt=i;Ht()
 }
 function navigation(p){
  const tabs=$('#tabs');tabs.replaceChildren()
  for(const [name,index,ids] of groups){
   const active=ids.includes(bt)
   const b=btn(name,()=>navigate(ids[0]),active?'active':'')
   b.insertAdjacentHTML('afterbegin',icon(index))
   b.setAttribute('aria-pressed',String(active));tabs.append(b)
   if(!active||ids.length===1)continue
   const nav=document.createElement('nav');nav.className='subNav';nav.setAttribute('aria-label',name)
   for(const i of ids){
    if(i===4&&Se===2)continue
    const t=btn(V_[i],()=>navigate(i),bt===i?'active':'')
    t.setAttribute('aria-pressed',String(bt===i));nav.append(t)
   }
   p.prepend(nav)
  }
 }
 const search=btn('',()=>find(),'finder')
 search.setAttribute('aria-label','Zoek in de woning');search.title='Zoeken (Ctrl + K)';search.innerHTML=icon(7);top.querySelector('h1').after(search)
 const palette=document.createElement('dialog');palette.id='commands';document.body.append(palette)
 const input=box(palette,'input');input.type='search';input.placeholder='Zoek kamer, meubel of instelling…';input.setAttribute('aria-label','Zoeken')
 const list=box(palette,'div','matches')
 function find(){
  const actions=[]
  function add(name,group,fn){actions.push({name,group,fn})}
  const into=(tab,match)=>()=>{
   Yn(false);bt=tab;Lt='';Ht()
   const node=[...document.querySelectorAll('aside article h3,aside article label')].find(n=>match?.test(n.textContent))
   if(node?.closest('details'))node.closest('details').open=true
   node?.scrollIntoView({block:'center'})
  }
  V_.forEach((name,i)=>add(name,'Inrichten',()=>{Yn(false);if(i===4)br();else into(i)()}))
  add('Planning','Taken en budget',()=>openPlanner())
  add('Verf en wandkleuren','Stijl',()=>openPlanner())
  add('Onderdeel kiezen en kleuren','Stijl',()=>{Yn(true);selectPart(true)})
  add('Afstand meten','Verbouwen',()=>{Yn(true);tape()})
  add('Test mijn inrichting','Omgeving',report)
  add('Gordijnen en rolluiken','Ramen',()=>br())
  add('Nacht, tijd en verlichting','Omgeving',into(5,/Tijd/))
  add('Deuren automatisch openen','Omgeving',into(5,/automatisch/))
  add('Verbouwplan en tegels','Plan',()=>{if(Se!==0)As(0);into(3,/Verbouwplan/)()})
  add('Badkamer verplaatsen','Plan',()=>{if(Se===2)As(1);into(3,/Badkamer/)()})
  add('Winkels en producten','Meubels',()=>$('#furniture-shop-open').click())
  add('Ontwerp bewaren en importeren','Bestanden',()=>gs(true))
  _n.forEach((rooms,l)=>rooms.forEach(([name],i)=>add(name,['Woonlaag','Boven','Dak'][l],()=>{Se=l;bt=0;Y.street=false;cn(i)})))
  for(const [id,g] of Object.entries(home.items))if(as[g.userData.code]&&!g.userData.current&&!g.userData.removedByPlan){
   add(as[g.userData.code],['Woonlaag','Boven','Dak'][g.userData.l],()=>{if(Se!==g.userData.l)As(g.userData.l);qc(id)})
  }
  function filter(){
   const q=input.value.toLocaleLowerCase().trim()
   list.replaceChildren()
   for(const a of actions.filter(a=>(a.name+' '+a.group).toLocaleLowerCase().includes(q))){
    const b=btn(a.name,()=>{palette.close();a.fn()},'match')
    box(b,'small','',a.group);list.append(b)
   }
   if(!list.children.length)box(list,'p','','Geen resultaat. Probeer een andere naam.')
   list.scrollTop=0
  }
  input.value='';input.oninput=filter;input.onkeydown=e=>{if(e.key==='Enter')list.querySelector('button')?.click()}
  filter();palette.showModal();input.focus()
 }
 palette.onclick=e=>{if(e.target===palette)palette.close()}
 document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!$('dialog[open]')){e.preventDefault();find()}})
 const openGroups=new Map()
 function fold(p){
  const sections=[...p.querySelectorAll(':scope>h3')]
  for(const [i,title] of sections.entries()){
   const name=title.textContent
   if(bt===0||bt===4||bt===6||bt===2&&Lt&&i===1||bt===5&&i<3)continue
   const key=Se+'-'+bt+'-'+name
   const details=document.createElement('details')
   details.open=openGroups.get(key)??(bt===2?!Lt&&i!==0:bt===1||bt===5?i===0:true)
   const head=box(details,'summary','',name)
   head.onclick=()=>openGroups.set(key,!details.open)
   title.before(details)
   while(title.nextElementSibling&&title.nextElementSibling.tagName!=='H3')details.append(title.nextElementSibling)
   title.remove()
  }
 }
 function render(p){
  p.dataset.tab=bt
  navigation(p)
  if(bt===0){
   const rooms=[...p.querySelectorAll('.item')]
   if(rooms.length){
    const tiles=document.createElement('div');tiles.className='roomGrid'
    const heading=rooms[0].previousElementSibling
    heading.after(tiles)
    tiles.append(...rooms)
    for(const b of rooms){b.lastChild?.nodeType===3&&b.lastChild.remove();b.setAttribute('aria-label',b.textContent)}
    const levels=document.createElement('nav');levels.className='floorButtons'
    ;['Woonlaag','Boven','Dakterras'].forEach((name,l)=>levels.append(btn(name,()=>As(l),Se===l?'active':'')))
    p.prepend(levels,heading,tiles)
   }
  }
  if(bt===0){
   const links=box(p,'div','sourceLinks')
   links.append(btn('Alle foto’s',()=>zt(0),''),btn(Se===2?'Luchtfoto':'Plattegrond',()=>Se===2?ls():zt(Se?39:38),''))
   p.querySelector('.floorButtons')?.after(links)
  }
  if(bt===4){
   const group=box(p,'div','glassChoices')
   const keys={0:[28],1:[22,23,27],2:[37],3:[20],6:[9]}
   for(const [id,r] of home.sceneControls){
    if(r.level!==Se||!r.hinge||!home.visibleInScene(r.hinge))continue
    if(Se===1?!id.startsWith('glass-'):!(id.startsWith('glass-')&&keys[et]?.some(k=>id.includes('window-'+k+'-')))&&!(et===6&&id==='door-0-9'))continue
    const b=btn('Raam '+(group.children.length+1),()=>{toggle(id);Ht()},'item remote')
    b.dataset.remote=id;box(b,'strong','',r.on?'Sluiten':'Openen');group.append(b)
   }
   if(group.children.length)group.before(Object.assign(document.createElement('h3'),{textContent:'Ramen bedienen'}))
  }
  fold(p)
  if(bt===4)for(const d of p.querySelectorAll('details'))d.open=true
 }
 return {render}
}
