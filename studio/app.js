import {viewer,roof} from './view.js'
import {palettes,fields,catalog} from './model.js'

const $=s=>document.querySelector(s)
const rooms=[
 [['Woonkamer',5,5.05,-4.65,7.8,-7.2],['Eethoek',9,7.8,-8.2,3.2,-9.2],['Keuken',1,2.4,-7.75,.6,-10.4],['Slaapkamer',3,4.65,-2.6,7.6,-.6],['Hal',27,2.62,-2.35,2.5,-7],['Badkamer',18,1.8,-3.85,.3,-4.4],['Inloopkast',25,4.05,-.55,.2,-1.25],['Trap',26,1.8,-3.15,.5,-1.75]],
 [['Kantoor',23,4.4,-2.5,8.3,-.8],['Overloop',22,1.8,-.4,2.3,-3],['Berging',25,2.85,-3.35,.4,-4.7],['Toilet',22,3.52,-3.42,3.4,-4.8]],
 [['Dak',30,3.4,-4.15,8.8,-.6],['Uitzicht',29,6,-6.8,9,-10],['Daklichten',28,5.3,-2.2,1,-5]]
]
const modes=['3D-model','Bovenaan','Rondlopen','Volgen'],tabs=['Ruimtes','Stijl','Meubels']
const fresh=()=>({colors:[...palettes.Statenweg],objects:{},terrace:false})
let state=fresh(),level=0,mode=0,tab=0,room=0,selected='',timer,history=[],future=[],view
const mobile=()=>innerWidth<=850
const collapse=b=>document.body.classList.toggle('collapsed',b)
collapse(mobile())
const src=i=>'./media/'+String(i).padStart(2,'0')+'.webp'
const img=i=>'<img loading="lazy" alt="" src="'+src(i)+'">'
const button=(txt,fn,cls='')=>{
 const b=document.createElement('button');b.innerHTML=txt;b.onclick=fn;b.className=cls;return b
}
function notify(msg,timeout=3200){
 clearTimeout(timer);$('#status').hidden=false;$('#status').textContent=msg
 timer=setTimeout(()=>$('#status').hidden=true,timeout)
}
function remember(){
 history.push(structuredClone(state));if(history.length>35)history.shift();future=[]
}
function change(fn){remember();fn();render()}
function restore(a,b){if(!a.length)return;b.push(state);state=a.pop();render()}
function persist(){
 try{localStorage.setItem('sw115.draft',JSON.stringify(state))}
 catch{notify('Opslag vol. Download het ontwerp via ☰.')}
}
function sync(){
 view.apply(state,level,mode,rooms[level][room]);view.select(selected)
 $('#undo').disabled=!history.length;$('#redo').disabled=!future.length;persist()
}
function chooseMode(i){
 mode=i;selected='';render()
 if(i>=2){view.visit(rooms[level][room]);notify('Sleep om te kijken · WASD of pijltjes om te lopen · tik op de kaart')}
 else notify(i?'Sleep meubels · scroll om in te zoomen':'Sleep om te draaien · sleep een meubel om het te verplaatsen')
}
function go(i){
 room=i;mode=mode<2?2:mode;selected='';render();view.visit(rooms[level][i])
 if(mobile())collapse(true)
}
function render(){
 sync()
 $('select').selectedIndex=level
 document.body.classList.toggle('walk',mode>=2)
 $('#cut').hidden=mode!==0||level===2
 $('#modes').replaceChildren(...modes.map((t,i)=>button(t,()=>chooseMode(i),i===mode?'active':'')))
 $('#tabs').replaceChildren(...tabs.map((t,i)=>button(t,()=>{tab=i;selected='';render()},tab===i?'active':'')))
 const tray=level===0?[0,1,2,3]:level===1?[0,1,2]:[0,1,2]
 $('#tray').replaceChildren(...tray.map(i=>button(img(rooms[level][i][1])+rooms[level][i][0],()=>go(i),mode>=2&&room===i?'active':'')),
 button(img(level===1?39:level===2?30:38)+(level===2?'Luchtfoto':'Plattegrond'),()=>level===2?aerial():gallery(38+level)),
 button(img(2)+'Alle foto’s',()=>gallery(0)))
 const a=$('article');a.replaceChildren()
 const html=h=>a.insertAdjacentHTML('beforeend',h)
 if(level===2){
  html('<h3>Hoofddak · schets</h3><p>De dakvorm volgt 3D BAG. De posities van koepels en afvoeren zijn geschat. De terrasgrens en toegang zijn onbekend.</p>')
  a.append(button('Bekijk luchtfoto en contouren',aerial,'field'))
  a.append(button(state.terrace?'Terrasidee verbergen':'Toon terrasidee',()=>change(()=>state.terrace=!state.terrace),'field primary'))
  if(mode===0)a.append(button(state.stack?'Alleen dak':'Toon verdiepingen onder het dak',()=>change(()=>state.stack=!state.stack),'field'))
  if(state.stack&&mode===0)html('<p>Alleen de eigen woonlagen zijn weergegeven. Het aangrenzende appartement op de vierde verdieping ontbreekt in deze doorsnede.</p>')
  if(state.terrace)html('<p>Oud ontwerp uit Blender. De vlonder en meubels kunnen dakobjecten overlappen.</p>')
 }
 if(tab===0){
  html('<h3>'+['Derde verdieping','Vierde verdieping','Dak'][level]+'</h3>')
  rooms[level].forEach(([name,i],j)=>a.append(button(img(i)+'<span>'+name+'</span>›',()=>go(j),'item '+(mode>=2&&j===room?'active':''))))
  html('<p>Tik op een ruimte voor het 3D-beeld. De foto’s zijn sfeerreferenties uit de verkoopserie.</p>')
  a.append(button('Foto’s en tekeningen · 44',()=>gallery(0),'field'))
  if(level!==2)a.append(button('Dak en luchtfoto',aerial,'field'))
 }else if(tab===1){
  html('<h3>Kleurenpaletten</h3><div class="palette"></div>')
  for(const [name,colors] of Object.entries(palettes)){
   $('.palette').append(button('<span>'+colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span>'+name,()=>change(()=>state.colors=[...colors]),colors.join()===state.colors.join()?'active':''))
  }
  html('<h3>Materialen</h3>')
  fields.forEach((name,i)=>{
   html('<label>'+name+'<input type="color" value="'+state.colors[i]+'"></label>')
   const el=a.lastChild.lastChild
   el.onfocus=()=>remember()
   el.oninput=()=>{state.colors[i]=el.value;sync()}
   el.onchange=render
  })
  html('<h3>Eigen kunst · boven de tv</h3><input id="art" type="file" accept="image/*">')
  $('#art').onchange=async e=>{
   const f=e.target.files[0];if(!f)return
   try{
    const im=await createImageBitmap(f),c=document.createElement('canvas');c.width=888;c.height=600
    const scale=Math.max(888/im.width,600/im.height)
    c.getContext('2d').drawImage(im,(888-im.width*scale)/2,(600-im.height*scale)/2,im.width*scale,im.height*scale)
    im.close();change(()=>state.art=c.toDataURL('image/jpeg',.84));notify('Kunst toegevoegd boven de tv')
   }catch{notify('Deze afbeelding kan niet worden geopend')}
  }
  if(state.art){html('<img style="width:100%" alt="Je kunstwerk" src="'+state.art+'">');a.append(button('Verwijder kunst',()=>change(()=>delete state.art)))}
 }else{
  const list=Object.entries(view.home.items).filter(([,g])=>g.userData.l===level&&g.parent.visible)
  if(level!==2||state.terrace){
   const options=Object.entries(view.home.items).filter(([,g])=>!g.userData.added)
   const unique=options.filter(([,g],i)=>options.findIndex(([,m])=>m.userData.code===g.userData.code)===i)
   html('<h3>Meubel toevoegen</h3><div class="inline"><select aria-label="Catalogus">'+unique.map(([id,g])=>'<option value="'+id+'">'+catalog[g.userData.code]+'</option>').join('')+'</select></div>')
   a.lastChild.append(button('+',()=>{
    const from=$('article select').value, id='extra-'+Array.from(crypto.getRandomValues(new Uint32Array(4)),x=>x.toString(16)).join('-')
    const [,,x,z]=rooms[level][room]
    selected=id;change(()=>state.objects[id]={from,level,x,z})
    notify('Toegevoegd · sleep het meubel naar de juiste plek')
   }))
  }
  if(selected&&view.home.items[selected]&&view.home.items[selected].parent.visible){
   const id=selected,g=view.home.items[id],cfg=state.objects[id]||{}
   const update=props=>Object.assign(state.objects[id]??={},props)
   html('<h3>'+catalog[g.userData.code]+'</h3>')
   const row=document.createElement('div');row.className='inline';a.append(row)
   row.append(button(cfg.hidden?'Tonen':'Verbergen',()=>change(()=>update({hidden:!cfg.hidden}))),button(g.userData.added?'Verwijder':'Herstel',()=>change(()=>{delete state.objects[id];selected=''})))
   html('<label>Eigen kleur<input aria-label="Eigen kleur" type="color" value="'+(cfg.tint||'#ac7952')+'"></label>')
   const tint=a.lastChild.lastChild
   tint.onfocus=remember
   tint.oninput=()=>{update({tint:tint.value});sync()}
   for(const [label,k,min,max,step,v] of [['Draai °','r',-180,180,5,cfg.r||0],['Schaal %','size',50,160,1,(cfg.size||1)*100],['X (cm)','x',0,940,1,g.position.x*100],['Y (cm)','z',-1130,0,1,g.position.z*100]]){
    html('<label>'+label+'<input aria-label="'+label+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"><output>'+Math.round(v)+'</output></label>')
    const input=a.lastChild.querySelector('input')
    input.onpointerdown=remember
    input.onkeydown=e=>{if(!e.repeat)remember()}
    input.oninput=()=>{input.nextSibling.value=input.value;update({[k]:Number(input.value)/(k==='r'?1:100)});sync()}
   }
  }
  html('<h3>Inrichting · '+list.length+'</h3><p>Sleep in het model of kies een meubel om het te draaien, te verplaatsen of te verbergen.</p>')
  const counts={}
  for(const [id,g] of list){
   const code=g.userData.code,num=counts[code]=(counts[code]||0)+1
   a.append(button('<span>'+catalog[code]+(num>1?' '+num:'')+'</span>'+(state.objects[id]?.hidden?'Verborgen':'›'),()=>pick(id),'item '+(id===selected?'active':'')))
  }
 }
}
function pick(id){selected=id;tab=2;render();$('article').scrollTop=0;if(!mobile())collapse(false)}
const dialog=$('dialog'),body=$('#body')
function modal(title){$('h2').textContent=title;body.replaceChildren();if(!dialog.open)dialog.showModal()}
let photo=0
function gallery(i){
 photo=(44+i)%44
 modal('Statenweg 115-A  ·  '+(photo+1)+' / 44')
 body.innerHTML='<img id="hero" alt="Verkoopbeeld"><div id="strip"></div><div id="options"></div>'
 $('#hero').src=src(photo)
 for(let j=0;j<44;j++)$('#strip').append(button(img(j),()=>gallery(j),j===photo?'active':''))
 $('#strip .active').scrollIntoView({block:'nearest',inline:'center'})
 $('#options').append(button('← Vorige',()=>gallery(photo-1)),button('Plattegronden',()=>gallery(38)),button('Luchtfoto',aerial),button('Volgende →',()=>gallery(photo+1)))
 body.insertAdjacentHTML('beforeend','<small>Voorberg Makelaars · beelden 7 en 11 zijn sfeerimpressies · 39–42 plattegronden · 43–44 ruimtelijke tekeningen</small>')
}
function aerial(){
 modal('Dak boven Statenweg 115-A')
 body.innerHTML='<div class="roof"><canvas width="800" height="800"></canvas><div><h3>PDOK · luchtfoto 2025</h3><p>De schuine straathoek ligt rechtsboven, zoals op de plattegrond. Het dak loopt door boven aangrenzende ruimten.</p><div id="layers"></div><p>De lijnen zijn indicatief. Het perspectief van de luchtfoto is handmatig gecorrigeerd bij de gevelhoek. De BAG-contour geeft het pand aan en bepaalt geen eigendomsgrens.</p><p>De tekening toont een berging en een overloop met stippellijnen. De twee vaste daktrappen uit Blender zijn niet bevestigd en daarom weggelaten.</p></div></div>'
 const c=$('.roof canvas'),ctx=c.getContext('2d'),im=new Image()
 const layers=[['BAG-pand','#ffe193',[roof],true],['Vierde verdieping','#57e8e1',view.home.plans[1].map(poly=>poly.map(([x,z])=>[x/100,z/100])),true],['Terrasidee uit Blender','#ff8052',[[[0,-4.92],[9.41,-4.92],[9.41,0],[0,0]]],false]]
 function draw(){
  ctx.drawImage(im,0,0)
  for(const [,color,paths,show] of layers)if(show)for(const path of paths){
   ctx.beginPath();for(const [x,z] of path)ctx.lineTo(30+x*50,675+z*50)
   ctx.closePath();ctx.fillStyle=color+'29';ctx.strokeStyle=color;ctx.lineWidth=4;ctx.fill();ctx.stroke()
  }
 }
 for(const layer of layers){
  const label=document.createElement('label')
  label.innerHTML='<span style="border-left:8px solid '+layer[1]+';padding-left:8px">'+layer[0]+'</span><input type="checkbox">'
  label.lastChild.checked=layer[3];label.lastChild.onchange=e=>{layer[3]=e.target.checked;draw()};$('#layers').append(label)
 }
 im.onload=draw;im.src='./dak.jpg'
 $('#layers').parentNode.append(button('Dakfoto’s',()=>gallery(28),'field'),button('Plan vierde verdieping',()=>gallery(39),'field'),button('Bekijk dak in 3D',()=>{dialog.close();setLevel(2);collapse(false)},'primary field'))
}
function files(save=false){
 modal('Mijn ontwerpen')
 const entries=JSON.parse(localStorage.getItem('sw115.saved')||'[]')
 body.innerHTML='<p>Ontwerpen blijven in deze browser. Download een kopie om die op een ander apparaat te openen.</p><input type="text" maxlength="60" placeholder="Naam van ontwerp">'
 body.append(button('Bewaar kopie',()=>{
  const name=body.querySelector('input').value.trim()||'Ontwerp '+(entries.length+1)
  try{localStorage.setItem('sw115.saved',JSON.stringify([{name,state},...entries]));files();notify('Bewaard')}
  catch{alert('Opslag vol. Download een kopie.')}
 },'primary'),button('Download JSON',()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='Statenweg-ontwerp.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }),button('Begin opnieuw',()=>{change(()=>state=fresh());dialog.close()}))
 body.insertAdjacentHTML('beforeend','<h3>Ontwerp importeren</h3><input type="file" accept=".json"><h3>Bewaard</h3>')
 body.querySelector('[type=file]').onchange=async e=>{
  try{
   const s=JSON.parse(await e.target.files[0].text())
   if(!Array.isArray(s.colors)||s.colors.length!==7||!s.colors.every(c=>typeof c==='string'&&/^#[a-f0-9]{6}$/i.test(c))||!s.objects||typeof s.objects!=='object'||s.art&&!(typeof s.art==='string'&&/^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(s.art)))throw Error()
   for(const [key,cfg] of Object.entries(s.objects)){
    const extra=/^extra-[a-f0-9-]+$/.test(key)
    if(!cfg||typeof cfg!=='object'||(extra?(!Object.hasOwn(view.home.items,cfg.from)||view.home.items[cfg.from].userData.added||![0,1,2].includes(cfg.level)):(!Object.hasOwn(view.home.items,key)||'from' in cfg)))throw Error()
    for(const [k,v] of Object.entries(cfg)){
     if(k==='from'||k==='level')continue
     if(k==='tint'&&typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v))continue
     if(k==='hidden'&&typeof v==='boolean')continue
     if(!['x','z','r','size'].includes(k)||!Number.isFinite(v)||Math.abs(v)>180)throw Error()
    }
   }
   change(()=>state=s);dialog.close()
  }catch{alert('Ongeldig ontwerpbestand')}
 }
 entries.forEach(({name,state:s},i)=>{
  const row=document.createElement('div');row.className='row'
  const open=button('',()=>{change(()=>state=structuredClone(s));dialog.close()},'item');open.textContent=name
  row.append(open,button('Verwijder',()=>{entries.splice(i,1);localStorage.setItem('sw115.saved',JSON.stringify(entries));files()}));body.append(row)
 })
 if(save)body.querySelector('input').focus()
}
function setLevel(l){$('#status').hidden=true;level=l;room=0;selected='';mode=0;tab=0;render();view.reset();if(l===2)notify('Dak · indicatief · open Inrichten voor het terrasidee',4500)}
$('#exit').onclick=()=>dialog.close()
dialog.onkeydown=e=>{if($('#hero')&&['ArrowLeft','ArrowRight'].includes(e.key))gallery(photo+(e.key==='ArrowLeft'?-1:1))}
$('#address').onclick=()=>gallery(0)
$('#edit').onclick=()=>collapse(false)
$('#close').onclick=()=>collapse(true)
try{
 view=await viewer($('#stage'),pick,g=>{remember();Object.assign(state.objects[g.name]??={},{x:g.position.x,z:g.position.z})})
 state=JSON.parse(localStorage.getItem('sw115.draft')||'null')||fresh()
 $('select').onchange=e=>setLevel(e.target.selectedIndex)
 $('#undo').onclick=()=>restore(history,future);$('#redo').onclick=()=>restore(future,history)
 $('#save').onclick=()=>files(true);$('#files').onclick=()=>files()
 $('#home').onclick=()=>view.reset();$('#snap').onclick=()=>view.save()
 $('#cut').onclick=()=>{view.cut();sync()}
 $('#plus').onclick=()=>view.zoom(.85);$('#minus').onclick=()=>view.zoom(1/.85)
 render();$('#status').hidden=true
}catch(e){console.error(e);$('#status').textContent='3D laden mislukt. Controleer WebGL 2 en herlaad de pagina. De foto’s openen via het adres.'}
