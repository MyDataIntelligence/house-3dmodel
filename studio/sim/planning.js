// Project data travels with the design, including undo and JSON export.
const phases=['Idee','Te kopen','In huis','Bezig','Klaar']
function planNode(parent,tag,text='',cls=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=text;parent.append(e);return e
}
function planButton(p,title,action,cls=''){
 const b=planNode(p,'button',title,cls);b.type='button';b.onclick=action;return b
}
function planField(p,title,value='',options=null,type='text'){
 const l=planNode(p,'label',title)
 const field=planNode(l,options?'select':'input')
 if(options)for(const v of options)field.add(new Option(v,v))
 else {field.type=type;field.maxLength=160}
 field.value=value;field.setAttribute('aria-label',title)
 return field
}
function placeName(level){
 return level===Se&&ot>=2?oa(et):paintLevel[level]
}
function roomChoices(level,room){
 return [...new Set([room,..._n[level].map(r=>r[0]),paintLevel[level],level?'Badkamer boven':'Toilet beneden'])]
}
function paintLabel(d){return [d.brand,d.product,d.mix,d.finish].filter(Boolean).join(' · ')||d.hex}
function planFields(p,d,level){
 const group=planNode(p,'div','','planGrid')
 const room=d.room||placeName(level)
 const fields={room:planField(group,'Ruimte',room,roomChoices(level,room)),phase:planField(group,'Status',d.phase||phases[0],phases),due:planField(group,'Gepland op',d.due||'',null,'date'),cost:planField(group,'Budget (€)',d.cost??'',null,'number'),note:planField(p,'Werk en benodigdheden',d.note||'')}
 fields.cost.step='.01';fields.cost.min=0;fields.note.placeholder='Bijv. gaten vullen, afplakken, twee lagen'
 return ()=>Object.fromEntries(Object.entries(fields).map(([k,f])=>[k,f.value.trim()]))
}
function wallFields(key,d){
 const form=paintDialog.querySelector('#wall-form')
 form.querySelectorAll('.planExtra').forEach(e=>e.remove())
 const colors=planNode(form,'div','','planExtra')
 form.prepend(colors)
 const palette=new Map()
 for(const v of Object.values(Y.wallPaint||{}))if(wallHEX(v?.hex))palette.set(paintLabel(v)+' · '+v.hex,v)
 const reuse=planField(colors,'Kleur uit dit huis','Eigen kleur',['Eigen kleur',...palette.keys()])
 colors.hidden=!palette.size
 const grid=planNode(form,'div','','planExtra planGrid')
 paintProduct.after(grid)
 const brand=planField(grid,'Merk',d.brand||''),mix=planField(grid,'Mengcode',d.mix||''),finish=planField(grid,'Afwerking',d.finish||'')
 brand.placeholder='Bijv. Flexa';mix.placeholder='RAL, NCS of merkcode';finish.placeholder='Bijv. extra mat'
 reuse.onchange=()=>{
  const v=palette.get(reuse.value);if(!v)return
  paintCode.value=v.hex;paintProduct.value=v.product||'';brand.value=v.brand||'';mix.value=v.mix||'';finish.value=v.finish||'';syncPaintInput();previewWall()
 }
 const task=planNode(form,'div','','planExtra')
 grid.after(task)
 const named={headboard:'Slaapkamer',bed_east:'Slaapkamer',bed_west:'Slaapkamer',bed_north:'Slaapkamer',office:'Kantoor',wc:'Toilet',tv:'Woonkamer',stair:'Trap',passage:'Keuken'}
 const job=planFields(task,{room:named[key.split(':')[1]],...d},+key[0])
 return ()=>({...job(),brand:brand.value.trim(),mix:mix.value.trim(),finish:finish.value.trim()})
}
let readJob,previewTimer
function previewWall(){
 clearTimeout(previewTimer)
 previewTimer=setTimeout(()=>{
  const hex=wallHEX(paintCode.value)
  if(!selectedWall||!paintDialog.open||!hex||+selectedWall.key[0]!==Se)return
  ht.apply({...Y,wallPaint:{...Y.wallPaint,[selectedWall.key]:{hex,width:+paintWidth.value,height:+paintHeight.value}}},Se,ot,_n[Se][et])
 },90)
}
function openPlanner(object){
 const dialog=document.querySelector('#projectPlan')||planNode(document.body,'dialog')
 dialog.id='projectPlan';dialog.setAttribute('aria-label','Planning')
 let room='Alles',filter='Alles'
 function header(title){
  dialog.replaceChildren();dialog.scrollTop=0
  const head=planNode(dialog,'div','','planRow')
  planNode(head,'h2',title)
  const close=planButton(head,'×',()=>dialog.close());close.setAttribute('aria-label','Sluiten')
 }
 function edit(d={}){
  header(d.key?'Taak wijzigen':'Nieuwe taak')
  const form=planNode(dialog,'form')
  const title=planField(form,'Wat wil je doen?',d.title||'')
  title.required=true;title.placeholder='Bijv. gordijnrail ophangen'
  const floor=planField(form,'Verdieping',paintLevel[d.level??Se],paintLevel)
  floor.disabled=!!d.object
  if(d.object)planNode(form,'small',d.objectName+' · '+d.object)
  const fields=planNode(form,'div')
  let read=planFields(fields,d,floor.selectedIndex)
  floor.onchange=()=>{const v=read();fields.replaceChildren();read=planFields(fields,{...v,room:floor.value},floor.selectedIndex)}
  const foot=planNode(form,'div','','planRow')
  planButton(foot,'Terug',render)
  if(d.key)planButton(foot,'Verwijderen',()=>{vt(()=>delete Y.jobs[d.key]);render()})
  planNode(foot,'button','Bewaren','primary').type='submit'
  form.onsubmit=e=>{
   e.preventDefault();if(!title.value.trim())return
   const key=d.key||crypto.randomUUID()
   vt(()=>{Y.jobs={...Y.jobs,[key]:{...d,...read(),level:floor.selectedIndex,title:title.value.trim(),key}}})
   filter=room='Alles';render()
  }
 }
 function render(){
  header('Planning')
  const rows=[...Object.values(Y.jobs||{}),...Object.entries(Y.wallPaint||{}).filter(([,d])=>wallHEX(d?.hex)).map(([key,d])=>({...d,key,level:+key[0],wall:true,title:wallTitle(key)}))]
  const rooms=['Alles',...new Set(rows.map(r=>r.room||paintLevel[r.level]))]
  if(!rooms.includes(room))room='Alles'
  const visible=rows.filter(d=>(room==='Alles'||room===(d.room||paintLevel[d.level]))&&(filter==='Alles'||(filter==='Verf'?d.wall:d.phase!=='Klaar'))).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'))
  const summary=planNode(dialog,'div','','planSummary')
  const done=visible.filter(d=>d.phase==='Klaar').length
  planNode(summary,'strong',done+' van '+visible.length+' klaar')
  planNode(summary,'span',visible.reduce((n,d)=>n+(Number(d.cost)||0),0).toLocaleString('nl-NL',{style:'currency',currency:'EUR'})+' begroot')
  const bar=planNode(summary,'progress');bar.max=visible.length||1;bar.value=done
  const actions=planNode(dialog,'div','','planRow')
  planButton(actions,'＋ Taak',()=>edit(),'primary')
  planButton(actions,'Muur kiezen',()=>{dialog.close();ht.sim.pickWall()})
  if(visible.length)planButton(actions,'Lijst opslaan',()=>{
   const text=visible.map(d=>[paintLevel[d.level],d.room!==paintLevel[d.level]&&d.room,d.title,d.wall&&paintLabel(d),d.wall&&d.hex,d.wall&&coveragePercent(d.width)+'% × '+coveragePercent(d.height)+'%',d.phase||phases[0],d.due,d.cost&&'€ '+d.cost,d.note].filter(Boolean).join(' · ')).join('\n')
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download='Woonplan.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
  })
  const filters=planNode(dialog,'div','','planGrid')
  planField(filters,'Ruimte',room,rooms).onchange=e=>{room=e.target.value;render()}
  planField(filters,'Weergave',filter,['Alles','Openstaand','Verf']).onchange=e=>{filter=e.target.value;render()}
  if(!visible.length)planNode(dialog,'p',rows.length?'Geen taken bij deze filters.':'Kies een muur voor je eerste verfstaal of voeg een klus toe. Ook via rechtsklik op een meubel kun je een taak plannen.')
  for(const d of visible){
   const item=planNode(dialog,'section','','planCard')
   const dot=planNode(item,'i',d.wall?'':d.phase==='Klaar'?'✓':'○');if(d.wall)dot.style.backgroundColor=wallHEX(d.hex)
   const body=planNode(item,'div')
   planNode(body,'small',[paintLevel[d.level],d.room!==paintLevel[d.level]&&d.room,d.due,d.cost&&'€ '+d.cost].filter(Boolean).join(' · '))
   planNode(body,'strong',d.title)
   if(d.wall)planNode(body,'div',paintLabel(d)+' · '+coveragePercent(d.width)+'% × '+coveragePercent(d.height)+'%')
   if(d.note)planNode(body,'div',d.note)
   const row=planNode(body,'div','','planRow')
   const state=planNode(row,'select');state.setAttribute('aria-label','Status '+d.title)
   for(const v of phases)state.add(new Option(v,v))
   state.value=d.phase||phases[0]
   state.onchange=()=>{const pos=dialog.scrollTop;vt(()=>{(d.wall?Y.wallPaint:Y.jobs)[d.key].phase=state.value});render();dialog.scrollTop=pos}
   const roomIndex=_n[d.level]?.findIndex(r=>r[0]===d.room)
   if(roomIndex>=0&&!d.object)planButton(row,'Naar ruimte',()=>{
    dialog.close();Se=d.level;Y.street=false;bt=0;cn(roomIndex)
   })
   if(d.wall){
    const mesh=ht.home.paintParts.find(m=>m.userData.paint===d.key)
    if(mesh)planButton(row,'Verf wijzigen',()=>{dialog.close();showWallPaint(mesh)})
    planButton(row,'Kopieer',()=>{navigator.clipboard.writeText(paintLabel(d)+' · '+d.hex).then(()=>Wn('Kleur gekopieerd')).catch(()=>Wn('Gebruik Lijst opslaan'))})
   }else{
    planButton(row,'Wijzigen',()=>edit(d))
    if(d.object&&ht.home.items[d.object])planButton(row,'Meubel',()=>{dialog.close();if(Se!==d.level)aa(d.level);qc(d.object)})
   }
  }
  planNode(dialog,'small','Opgeslagen in dit ontwerp op dit apparaat. Gebruik de officiële mengcode bij de verfwinkel.')
 }
 if(object)edit({level:object.level,object:object.id,objectName:object.title,title:object.title+' · '})
 else render()
 if(!dialog.open)dialog.showModal()
}
