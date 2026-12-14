// The two street views use different crops. Windows are located in the original
// photo UV space (500 × 333), so lights follow the façades as the camera moves.
function daylight(ctx){
 const {scene,views}=ctx
 const planes=views.children.slice()
 const windows=[
  [[12,169],[34,180],[53,174],[83,168],[107,182],[116,195],[128,169],[167,183],[178,197],[192,170],[214,185],[245,170],[251,193],[270,182],[290,173],[309,182]],
  [[163,174],[179,181],[213,169],[225,186],[245,172],[267,190],[273,167],[291,185],[317,172],[353,184],[365,170],[393,198],[409,172],[425,187],[441,177]]
 ]
 const overlays=planes.map((m,i)=>{
  const c=document.createElement('canvas');c.width=1500;c.height=999
  const p=c.getContext('2d');p.scale(3,3)
  for(const [j,[x,y]] of windows[i].entries()){
   const w=(j%3===0?4:6)
   const light=p.createRadialGradient(x,y,0,x,y,10)
   light.addColorStop(0,'#ffc07577');light.addColorStop(1,'#ffb25d00')
   p.fillStyle=light;p.fillRect(x-10,y-10,20,20)
   p.fillStyle=['#ffd08fa8','#ffedc8ce','#ffb76caa'][j%3]
   p.fillRect(x-w/2,y-2,w*.43,4);p.fillRect(x+.25,y-2,w*.4,4)
  }
  const tex=new Ma(c);tex.colorSpace=Ct
  const lit=new yt(m.geometry,new Ms({transparent:true,opacity:0,depthWrite:false,side:Wt,map:tex,fog:false}))
  lit.renderOrder=-5;m.add(lit);return lit
 })
 const lamps=Array.from({length:5},()=>{
  const light=new Nc(0xffcc92,0)
  Object.assign(light,{isPointLight:true,type:'PointLight',distance:4.7,decay:1.75,visible:false})
  scene.add(light);return light
 })
 const shade=document.createElement('canvas');shade.width=768;shade.height=896
 const ink=shade.getContext('2d'),tex=new Ma(shade)
 const contacts=new yt(new qn(12,14),new Ms({transparent:true,depthWrite:false,opacity:.62,map:tex}))
 contacts.rotation.x=-Math.PI/2;contacts.position.set(4.5,.034,-5.5);contacts.raycast=()=>{};contacts.visible=false
 scene.add(contacts)
 let prev=''
 function shadows(world){
  const key=JSON.stringify(world.blocks)
  if(key===prev)return
  prev=key;ink.clearRect(0,0,768,896)
  for(const b of world.blocks){
   if(b.kind!=='item'&&b.kind!=='new')continue
   ink.save();ink.translate((b.x+1.5)*64,(b.z+12.5)*64);ink.rotate(-Math.atan2(b.s,b.c))
   const x=b.hx*60,z=b.hz*60
   ink.shadowColor='#220e03';ink.shadowBlur=12;ink.fillStyle='#27190f88'
   ink.beginPath();ink.roundRect(-x,-z,x*2,z*2,Math.min(x,z,9));ink.fill();ink.restore()
  }
  tex.needsUpdate=true
 }
 function update(pref){
  const hour=pref.hour,day=Math.max(0,Math.min(1,(hour-5)/3,(21-hour)/4)),night=1-day
  const twilight=4*night*day
  for(const [i,m] of planes.entries()){
   m.material.color.setRGB(.034+.966*day,.06+.94*day,.155+.845*day)
   m.visible=!pref.hideView
   if(pref.cloudy)m.material.color.multiplyScalar(.68)
   m.material.color.r+=twilight*.07
   overlays[i].material.opacity=night**1.65;overlays[i].visible=night>0&&ctx.gpu&&!pref.hideView
  }
  const sky=new Je(0x101c38).lerp(new Je(pref.cloudy?0x9caab1:0xc3dfec),day)
  if(ctx.walk){scene.background=sky;if(scene.fog)scene.fog.color.copy(sky)}
  contacts.visible=ctx.gpu&&pref.quality===3&&ctx.floor<2
  const positions=[
   [[5.6,2.13,-9.25],[5.3,1.8,-4.32],[7.55,1.25,-.85],[2.65,2.21,-4.13],[1.28,2.12,-8.6]],
   [[6.5,2.2,-2.1],[4.62,1.45,-1.7],[2.37,2.25,-1.34],[1.1,2.3,-4.1],[7.6,1.23,-.88]],
   [[6.8,1.9,-1.5],[4.1,1.9,-3.7],[8.2,1.9,-4.7],[4,1.8,-1],[6,1.8,-3]]
  ][ctx.floor]
  lamps.forEach((lamp,i)=>{
   lamp.visible=ctx.gpu&&pref.quality>0&&(pref.quality===3||night>0||pref.indoor!==undefined)
   lamp.position.set(...positions[i])
   lamp.intensity=(pref.indoor??80)/100*(pref.quality===3?1.1:pref.indoor!==undefined?.8:0)+(pref.indoor??80)/100*night*3.4
  })
 }
 return {shadows,update}
}
