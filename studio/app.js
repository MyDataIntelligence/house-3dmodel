import {zones,allZones,scenario} from './compare.js'
import {windows} from './windows.js'
import {viewer,roof} from './view.js'
import {palettes,fields,catalog} from './model.js'

const $=s=>document.querySelector(s)
const rooms=[
 [['Woonkamer',5,4.35,-6.8,6.51,-4.28],['Eethoek',9,3.61,-7.88,5.84,-9.42],['Keuken',1,2.12,-7.53,.76,-9.68],['Slaapkamer',3,4.65,-2.6,7.6,-.6],['Hal',27,2.62,-2.35,2.5,-7],['Badkamer',18,.51,-3.57,1.54,-4.49],['Hobbykamer',25,.6,-1.25,3.15,-.59],['Trap',26,1.8,-3.15,.5,-1.75],['Schuifpui',8,5.47,-4.98,5.92,-8.35],['Keukenwand',14,6.56,-8.07,2.43,-8.97],['Relaxhoek',5,6.92,-7.59,8.41,-8.61]],
 [['Kantoor',23,4.2,-3.09,6.33,-.81],['Overloop',22,2.42,-1.98,.58,-.91],['Berging',39,2.37,-3.43,1.08,-4.60],['Toilet',22,3.52,-3.42,3.4,-4.8],['Logeerbed',23,4.22,-2.03,7.06,-2.54]],
 [['Dakterras',30,6.00,-3.54,7.93,-1.49],['Uitzicht',29,2.15,-3.9,5.95,-1.3],['Daklichten',28,5.3,-2.2,1,-5]]
]
const modes=['3D-model','Bovenaan','Rondlopen','Volgen'],tabs=['Ruimtes','Stijl','Meubels','Plan']
const fresh=()=>({layout:5,colors:[...palettes.Statenweg],objects:{},terrace:true,partition:true,openKitchen:false,slide:40,tile:'ruit'})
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
 if(tab===4)tab=0
 room=i;mode=mode<2?2:mode;selected='';render();view.visit(rooms[level][i])
 if(mobile())collapse(true)
}
function compare(){
 const el=$('#compare')
 el.hidden=level===2
 if(level===2)return
 const single=mode>=2
 const keys=single?[zones[level][room]]:allZones
 const now=state.current||{}
 const name=single?roomName(room):'Hele woning'
 el.replaceChildren()
 const label=document.createElement('span');label.textContent=name;el.append(label)
 for(const current of [true,false]){
  const active=keys.every(key=>!!now[key]===current)
  const b=button(current?'Nu':'Plan',()=>change(()=>{
   state.current={...now}
   for(const key of keys)state.current[key]=current
   selected=''
   if(current&&tab!==0)tab=0
  }),active?'active':'')
  b.setAttribute('role','radio');b.setAttribute('aria-checked',String(active));el.append(b)
 }
}
function roomName(j){
 if(zones[level]?.[j]==='bath'&&scenario(state).bathUp)return level?'Badkamer boven':'Toilet beneden'
 return rooms[level][j][0]
}
function bathView(l){
 level=l;tab=0;go(l?2:5)
}
function bathPanel(a){
 const el=document.createElement('label')
 el.textContent='Badkamer naar boven'
 const input=document.createElement('input');input.type='checkbox';input.checked=scenario(state).bathUp
 input.onchange=()=>change(()=>{state.bathUp=input.checked;state.current={...state.current,bath:false}})
 el.append(input);a.append(el)
 const row=document.createElement('div');row.className='palette'
 row.append(button('Bekijk beneden',()=>bathView(0)),button('Bekijk boven',()=>bathView(1)))
 a.append(row)
 a.insertAdjacentHTML('beforeend','<small>De berging naast de wc wordt een badkamer met inloopdouche. Beneden blijven het toilet, de wastafel en de spiegel staan. Afvoer, ventilatie en draagkracht zijn nog niet onderzocht.</small>')
}

function render(){
 compare()
 quick()
 sync()
 $('select').selectedIndex=level
 document.body.classList.toggle('walk',mode>=2)
 document.body.classList.toggle('window-mode',tab===4)
 $('#cut').hidden=mode>=2||level===2
 $('#cut').textContent='Muurhoogte'
 $('#cut').setAttribute('aria-label','Muurhoogte wisselen')
 $('#modes').replaceChildren(...modes.map((t,i)=>button(t,()=>chooseMode(i),i===mode?'active':'')))
 $('#tabs').replaceChildren(...tabs.map((t,i)=>button(t,()=>{if(i===3&&level!==0){level=0;mode=0;room=0;state.street=false}tab=i;selected='';render()},tab===i?'active':'')))
 const tray=level===0?[0,8,2,6,1,10]:level===1?[0,4,1,2]:[0,1,2]
 const roomPhoto=j=>{
  if(state.current?.[zones[level]?.[j]])return img(rooms[level][j][1])
  const key=level===0?{0:'woonkamer',1:'eettafel',10:'relax',2:state.tile||'ruit',4:'schoenenbank',6:'hobbykamer',8:'schuifpui',9:scenario(state).openKitchen?'open-keuken':'keukenwand'}[j]:level===1?{0:'kantoor',4:'logeerbed'}[j]:j===0&&state.terrace?'terras':null
  return key?'<img alt="" src="'+designUrl(key)+'">':img(rooms[level][j][1])
 }
 $('#tray').replaceChildren(...tray.map(i=>button(roomPhoto(i)+roomName(i),()=>go(i),mode>=2&&room===i?'active':'')),
 button(img(level===1?39:level===2?30:38)+(level===2?'Luchtfoto':'Plattegrond'),()=>level===2?aerial():gallery(38+level)),
 button(img(2)+'Alle foto’s',()=>gallery(0)))
 const a=$('article');a.replaceChildren()
 const html=h=>a.insertAdjacentHTML('beforeend',h)
 if(level===2){
  html('<h3>Hoofddak · schets</h3><p>De dakvorm volgt 3D BAG. De posities van koepels en afvoeren zijn geschat. De terrasgrens en toegang zijn onbekend.</p>')
  a.append(button('Bekijk luchtfoto en contouren',aerial,'field'))
  a.append(button(state.terrace?'Terrasidee verbergen':'Toon terrasidee',()=>{change(()=>state.terrace=!state.terrace);view.reset()},'field primary'))
  if(mode===0)a.append(button(state.stack?'Alleen dak':'Toon verdiepingen onder het dak',()=>change(()=>{state.street=false;state.stack=!state.stack}),'field'))
  if(state.stack&&mode===0)html('<p>Alleen de eigen woonlagen zijn weergegeven. Het aangrenzende appartement op de vierde verdieping ontbreekt in deze doorsnede.</p>')
  if(state.terrace)a.append(button('Bekijk de loungehoek',()=>go(0),'field'))
  if(state.terrace)html('<p>Loungehoek met lichtsnoer, groen, buitenkleed en eettafel voor zes onder de parasol. De vlonder kan dakobjecten overlappen.</p>')
 }
 if(tab===4){windowPanel(a)}
 else if(tab===3){panel(a)}
 else if(tab===0){
  if(level!==2){
   if(mode>=2&&zones[level][room]==='bath')bathPanel(a)
   if(mode<2)html('<small>Nu / Plan vergelijkt de hele woning. Kies een kamer om alleen daar te wisselen.</small>')
   if(mode>=2&&state.current?.[zones[level][room]])html('<p>Nu toont de bestaande indeling zonder losse ontwerpmeubels. De foto’s en plattegronden tonen de verkoopsituatie.</p>')
   a.append(button('Sfeerbeelden en voorbeelden',()=>study(level===1?6:0),'field primary'))
   a.append(button('Gordijnen en rolluiken',()=>showWindow(),'field'))
   if(level===0)a.append(button('Verbouwplan en tegels',()=>{tab=3;render()},'field'))
  }
  if(level===2){
   a.append(button(state.street?'Naar de dakweergave':'Bekijk straatgevel',()=>state.street?setLevel(2):streetView(),'field'))
   if(state.street)html('<p>De straatfoto is op de drie zichtbare geveldelen geprojecteerd. De achterzijde is niet gefotografeerd.</p>')
  }
  html('<h3>'+['Derde verdieping','Vierde verdieping','Dak'][level]+'</h3>')
  rooms[level].forEach(([name,i],j)=>a.append(button(roomPhoto(j)+'<span>'+roomName(j)+'</span>›',()=>go(j),'item '+(mode>=2&&j===room?'active':''))))
  html('<p>Tik op een ruimte voor het 3D-beeld. De miniaturen combineren verkoopfoto’s en ontwerpbeelden.</p>')
  a.append(button('Foto’s en tekeningen · 44',()=>gallery(0),'field'))
  if(level!==2){
   a.append(button('Dak en luchtfoto',aerial,'field'),button('Straatfoto',()=>gallery(2),'field'),button('Bekijk uitzichtfoto’s',()=>gallery(16),'field'))
   if(view.gpu)a.append(button(state.photos===false?'Gebruik verkoopfoto’s buiten':'Gebruik 3D-buurt buiten',()=>change(()=>state.photos=state.photos===false),'field'))
   html('<small>Fotodecor uit de verkoopserie. De kijkhoeken zijn bij benadering.</small>')
  }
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
  html('<label>Tapijt kantoor<input aria-label="Tapijt kantoor" type="color" value="'+(state.carpet||'#beae96')+'"></label>')
  const carpet=a.lastChild.lastChild
  carpet.onfocus=remember
  carpet.oninput=()=>{state.carpet=carpet.value;sync()}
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
  const list=Object.entries(view.home.items).filter(([,g])=>g.userData.l===level&&g.parent.visible&&!g.userData.current&&!g.userData.removedByPlan)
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
   const height=g.userData.dim.y*100
   const current=()=>Math.round(cfg.height||height*(cfg.size||1))
   html('<label>Hoogte in cm<input type="number" aria-label="Hoogte in cm" min="1" max="250" value="'+current()+'"></label><small>Modelmaat · hele selectie inclusief accessoires. Pas de hoogte apart aan zonder breedte of diepte te wijzigen.</small>')
   const inputH=a.querySelector('input[type=number]')
   inputH.onchange=()=>change(()=>update({height:Math.min(250,Math.max(1,Math.round(Number(inputH.value)||height)))}))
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
    input.oninput=()=>{input.nextSibling.value=input.value;update({[k]:Number(input.value)/(k==='r'?1:100)})
     if(k==='size'){delete state.objects[id].height;inputH.value=Math.round(height*input.value/100)}
     sync()}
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
const designUrl=name=>'./ontwerp/'+name+'.webp'
function study(i,reference=false){
 const open=scenario(state).openKitchen
 const studies=[
 ['woonkamer','Woonkamer','referentie-wand'],['ruit','Dambord & staand','referentie-ruit'],['spikkel','Terrazzo & vierkant','referentie-spikkel'],
 ['schuifpui','Glazen schuifpui'],open?['open-keuken','Keukenopening']:['keukenwand','Keukenwand'],['hobbykamer','Hobbykamer'],
 ['kantoor','Duobureau'],['logeerbed','Tweepersoonsbed · 140 × 200 cm'],['schoenenbank','Schoenenbank'],['eettafel','Eiken eettafel'],['relax','Relaxhoek'],['terras','Dakterras']
]
 const [key,title,ref]=studies[i]
 modal(title+' · '+(reference?'jouw voorbeeld':'ontwerpbeeld'))
 const photo=document.createElement('img');photo.src=designUrl(reference?ref:key);photo.className='large';photo.alt=title
 const strip=document.createElement('div');strip.id='strip'
 studies.forEach(([file,label],j)=>strip.append(button('<img alt="" src="'+designUrl(file)+'">'+label,()=>study(j),i===j?'active':'')))
 const bar=document.createElement('div');bar.id='options'
 if(ref)bar.append(button(reference?'Bekijk ontwerp':'Jouw voorbeeld',()=>study(i,!reference),'field'))
 bar.append(button('Open in 3D',()=>{
  dialog.close()
  level=i===11?2:[6,7].includes(i)?1:0;tab=level===0?3:0
  remember()
  state.current={...state.current}
  for(const key of [['living'],['kitchen'],['kitchen'],['living','dining'],['kitchen','dining'],['craft'],['office'],['office'],['hall'],['dining'],['dining'],[]][i])state.current[key]=false
  if(i===1||i===2)state.tile=key
  if(i===3){state.partition=true;state.slide=0}
  if(i===4)state.openKitchen=open
  if(i===11){state.terrace=true;state.street=false}
  go([0,2,2,8,9,6,0,4,4,1,10,0][i])
 },'primary'))
 body.append(photo,strip,bar)
 body.insertAdjacentHTML('beforeend','<small>Vaste sfeerbeelden van het voorstel. Je eigen wijzigingen zie je in het 3D-model.</small>')
 strip.querySelector('.active').scrollIntoView({block:'nearest',inline:'center'})
}

function windowPanel(a){
 const item=windows.find(w=>(w.level||0)===level&&w.room===room)
 if(!item){a.append(button('Kies een raam',()=>showWindow(),'field'));return}
 const {name}=item
 a.insertAdjacentHTML('beforeend','<h3>Gordijnen en rolluiken</h3><div class="palette" id="windowRooms"></div>')
 for(const w of windows)$('#windowRooms').append(button(w.name,()=>showWindow(w),w===item?'active':''))
 a.insertAdjacentHTML('beforeend','<h3>'+name+'</h3>')
 function control(title,key){
  const value=state.shades?.[name]?.[key]||0
  a.insertAdjacentHTML('beforeend','<label>'+title+'<input type="range" min="0" max="100" aria-label="'+title+' dicht" value="'+value+'"><output>'+value+'%</output></label>')
  const range=a.lastElementChild.querySelector('input')
  const row=document.createElement('div');row.className='palette'
  function set(n){
   state.shades??={};state.shades[name]??={};state.shades[name][key]=n
   range.value=n;range.nextSibling.value=n+'%'
  }
  let frame
  range.onpointerdown=()=>{cancelAnimationFrame(frame);remember()}
  range.onkeydown=e=>{cancelAnimationFrame(frame);if(!e.repeat)remember()}
  range.oninput=()=>{set(+range.value);sync()}
  for(const end of [0,100])row.append(button(end?'Sluiten':'Openen',()=>{
   cancelAnimationFrame(frame);remember()
   const start=+range.value,t0=performance.now()
   function move(now){
    if(!range.isConnected)return
    const t=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-t0)/650)
    set(Math.round(start+(end-start)*t*t*(3-2*t)));sync()
    if(t<1)frame=requestAnimationFrame(move)
   }
   frame=requestAnimationFrame(move)
  }))
  a.append(row)
 }
 if(name!=='Keuken')control('Gordijnen','curtain')
 control('Rolluiken','blind')
 a.insertAdjacentHTML('beforeend','<p>0% is helemaal open. De plaats en kleur zijn een voorstel. Je ziet de wijzigingen bij het rondlopen en met de muren op volle hoogte.</p>')
 a.append(button('Terug naar ruimtes',()=>{tab=0;render()},'field'))
}
function showWindow(w=windows.find(w=>(w.level||0)===level&&w.room===room)||windows[level===1?5:0]){
 level=w.level||0;room=w.room;if(state.current?.[zones[level][room]]){remember();state.current[zones[level][room]]=false}mode=2;selected='';tab=4;render()
 view.visit([w.name,0,...w.eye]);collapse(false);$('article').scrollTop=0
}

function panel(a){
 const text=html=>a.insertAdjacentHTML('beforeend',html)
 a.append(button('Gordijnen en rolluiken',()=>showWindow(),'field'))
 text('<h3>Badkamer</h3>');bathPanel(a)
 text('<h3>Woonkamer en keuken</h3>')
 a.append(button('Bekijk de bordeauxrode vakkenwand',()=>go(0),'field'))
 text('<p>Vier deuren, verspringende planken en de bestaande nis. De tv staat op het vaste deel van de scheidingswand.</p>')
 const toggle=(label,key)=>{
  const el=document.createElement('label')
  el.textContent=label
  const input=document.createElement('input');input.type='checkbox';input.checked=!!scenario(state)[key]
  input.onchange=()=>change(()=>{state.current={...state.current,[key==='partition'?'living':'kitchen']:false};state[key]=input.checked})
  el.append(input);a.append(el)
 }
 text('<h3>Verbouwplan</h3>')
 toggle('Glazen schuifpui','partition')
 if(scenario(state).partition){
  text('<label>Open<input aria-label="Schuifpui openen" type="range" min="0" max="100" step="1" value="'+(state.slide||0)+'"><output>'+(state.slide||0)+'%</output></label>')
  const range=a.querySelector('input[type=range]')
  range.onpointerdown=remember
  range.onkeydown=e=>{if(!e.repeat)remember()}
  range.oninput=()=>{state.slide=Number(range.value);range.nextSibling.value=state.slide+'%';sync();quick()}
  a.append(button('Kijk naar de schuifpui',()=>go(8),'field'))
 }
 toggle('Brede keukenopening','openKitchen')
 a.append(button('Kijk vanuit de eetkamer',()=>go(9),'field'))
 if(!scenario(state).openKitchen)text('<p>De wand tussen eetkamer en keuken blijft dicht. De hoge keukenkasten blijven staan.</p>')
 else text('<p>Doorgang van 240 × 230 cm, met aan beide kanten 48 cm muur en een strook erboven. De hoge keukenkasten verdwijnen. Het aanrecht blijft staan. In de tekening staat hier een schacht. Verplaatsing van leidingen en constructieve haalbaarheid zijn niet onderzocht.</p>')
 text('<h3>Keukentegels</h3><div class="palette" id="tiles"></div>')
 for(const [id,title] of [['ruit','Dambord · staand'],['spikkel','Terrazzo · vierkant']]){
  $('#tiles').append(button('<img alt="" src="'+designUrl('referentie-'+id)+'">'+title,()=>{change(()=>{state.current={...state.current,kitchen:false};state.tile=id});go(2)},(state.tile||'ruit')===id?'active':''))
 }
 a.append(button('Vergelijk met je foto’s',()=>study(state.tile==='spikkel'?2:1,true),'field'))
 text('<h3>Airconditioning</h3><p>In de woonkamer, slaapkamer en het kantoor. De posities en hoogtes zijn geschat aan de hand van de foto’s.</p>')
 a.append(button('Bekijk de gevel',streetView,'field'))
}
function streetView(){
 if(!view.gpu){gallery(2);return}
 level=2;room=0;mode=0;tab=0;selected='';state.stack=false;state.street=true;render();view.reset()
 if(mobile())collapse(true)
}
function quick(){
 const quick=$('#quick');quick.replaceChildren()
 const add=(name,action)=>quick.append(button(name,action))
 if(level<2&&mode>=2&&state.current?.[zones[level][room]]){
  add('Verkoopbeeld',()=>gallery(rooms[level][room][1]))
  add('Hele woning in plan',()=>change(()=>state.current={}))
  quick.hidden=false;return
 }
 if(level<2&&mode>=2&&zones[level][room]==='bath'){
  add(level?'Bekijk beneden':'Bekijk boven',()=>bathView(1-level))
  add(scenario(state).bathUp?'Badkamer terug':'Badkamer boven',()=>change(()=>{state.bathUp=!scenario(state).bathUp}))
  quick.hidden=false;return
 }
 if(level===0&&mode>=2&&(room===8||room===9||room===1)){
  add(!state.partition?'Pui plaatsen':state.slide>49?'Pui sluiten':'Pui openen',()=>{
   remember()
   if(!state.partition){state.partition=true;state.slide=0;render();return}
   const start=state.slide||0,stop=start>49?0:100,t0=performance.now()
   const step=now=>{
    const f=Math.min(1,(now-t0)/550)
    state.slide=Math.round(start+(stop-start)*f*f*(3-2*f))
    view.apply(state,level,mode,rooms[level][room])
    if(f<1)requestAnimationFrame(step);else render()
   }
   quick.querySelector('button').disabled=true;requestAnimationFrame(step)
  })
  add(scenario(state).openKitchen?'Keuken sluiten':'Keuken openen',()=>change(()=>{state.openKitchen=!scenario(state).openKitchen;state.current={...state.current,kitchen:false}}))
 }else if(level===0&&mode>=2&&room===2){
  add('Dambord',()=>change(()=>state.tile='ruit'));add('Terrazzo',()=>change(()=>state.tile='spikkel'))
 }else if(level===0&&mode>=2&&room===0){
  add('Naar schuifpui',()=>{if(!state.partition){remember();state.partition=true}go(8)})
 }else if(level===2&&mode===0){
  add(state.street?'Naar het dak':'Straatgevel',()=>state.street?setLevel(2):streetView())
 }
 if(level===2&&state.terrace&&!state.street)add('Sfeerbeeld terras',()=>study(11))
 if(level<2){
  const i=level===1?[6,6,6,6,7][room]:[0,9,state.tile==='spikkel'?2:1,0,8,8,5,8,3,4,10][room]
  if(mode===2&&windows.some(w=>(w.level||0)===level&&w.room===room)&&room!==1&&room!==2)add('Ramen',()=>showWindow())
  add('Sfeerbeelden',()=>study(i??0))
 }
 quick.hidden=!quick.children.length
}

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
   if(s.tile!==undefined&&!['ruit','spikkel'].includes(s.tile)||s.carpet!==undefined&&!/^#[a-f0-9]{6}$/i.test(s.carpet)||s.slide!==undefined&&(!Number.isFinite(s.slide)||s.slide<0||s.slide>100))throw Error()
   for(const [key,cfg] of Object.entries(s.objects)){
    if(key==='0-boekenkast'||cfg?.from==='0-boekenkast'){delete s.objects[key];continue}
    const extra=/^extra-[a-f0-9-]+$/.test(key)
    if(!cfg||typeof cfg!=='object'||(extra?(!Object.hasOwn(view.home.items,cfg.from)||view.home.items[cfg.from].userData.added||![0,1,2].includes(cfg.level)):(!Object.hasOwn(view.home.items,key)||'from' in cfg)))throw Error()
    for(const [k,v] of Object.entries(cfg)){
     if(k==='from'||k==='level')continue
     if(k==='tint'&&typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v))continue
     if(k==='hidden'&&typeof v==='boolean')continue
     if(k==='height'&&Number.isFinite(v)&&v>0&&v<=250)continue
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
function setLevel(l){state.street=false;$('#status').hidden=true;level=l;room=0;selected='';mode=0;tab=0;render();view.reset();if(l===2)notify('Dakterras · ontwerpstudie',4500)}
$('#exit').onclick=()=>dialog.close()
dialog.onkeydown=e=>{if($('#hero')&&['ArrowLeft','ArrowRight'].includes(e.key))gallery(photo+(e.key==='ArrowLeft'?-1:1))}
$('#address').onclick=()=>gallery(0)
$('#edit').onclick=()=>collapse(false)
$('#close').onclick=()=>collapse(true)
try{
 view=await viewer($('#stage'),pick,g=>{remember();Object.assign(state.objects[g.name]??={},{x:g.position.x,z:g.position.z})})
 state=JSON.parse(localStorage.getItem('sw115.draft')||'null')||fresh()
 if(!state.layout){
  // Apply the new brief to the draft once. Named designs remain untouched.
  remember()
  state.layout=3
  for(const key of ['0-regalo','0-salontafel']){
   const cfg=state.objects[key]
   if(cfg)for(const prop of ['x','z','r'])delete cfg[prop]
  }
 }
 if(!state.tile){
  if(state.colors[1]==='#ab5839')state.colors[1]='#71272f'
  Object.assign(state,{tile:'ruit',partition:true,openKitchen:false,slide:40})
 }
 if(state.layout<4){
  remember()
  state.layout=4;state.terrace=true
  if(state.colors[2]==='#913f27')state.colors[2]=palettes.Statenweg[2]
  for(const [id,cfg] of Object.entries(state.objects)){
   if(/^(1-(logeerbed|werkstoel1|werkstoel2|bureau)|0-(leesfauteuil|eettafel|domaso-\d))$/.test(id)){
    for(const prop of ['r','x','z'])delete cfg[prop]
   }
  }
 }
 if(state.layout<5){
  remember()
  state.layout=5
  state.openKitchen=false
 }
 $('select').onchange=e=>setLevel(e.target.selectedIndex)
 $('#undo').onclick=()=>restore(history,future);$('#redo').onclick=()=>restore(future,history)
 $('#save').onclick=()=>files(true);$('#files').onclick=()=>files()
 $('#home').onclick=()=>view.reset();$('#snap').onclick=()=>view.save()
 $('#cut').onclick=()=>{view.cut();sync()}
 $('#plus').onclick=()=>view.zoom(.85);$('#minus').onclick=()=>view.zoom(1/.85)
 render();$('#status').hidden=true
}catch(e){console.error(e);$('#status').textContent='3D laden mislukt. Controleer WebGL 2 en herlaad de pagina. De foto’s openen via het adres.'}
