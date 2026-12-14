// Passage assistance uses the fixed threshold rather than the swinging leaf.
// A pending close survives a change of room. Never close across the visitor.
function passageAssistant(ctx,button,getDoors,toggle,tone){
 const isDoor=id=>/^(door-|kitchendoor$)/.test(id)
 const margin=()=>getDoors().radius
 const distance=d=>clearance(d.pose(0),ctx.eye.x,ctx.eye.z)
 const side=d=>{
  const p=d.pose(0)
  return Math.sign(p.hx>p.hz?ctx.eye.z-p.z:ctx.eye.x-p.x)
 }
 function close(r,automatic=false){
  r.goal=0;r.on=false;r.wait=false;r.autoSide=0;r.latched=!automatic
  tone(155,.13);ctx.redraw()
 }
 function manual(d){
  const r=d.r
  if(r.wait){r.wait=false;r.autoSide=0;Wn('Deur blijft open');return}
  if(distance(d)<margin()+.04){
   r.wait=true;r.autoSide=0
   Wn('De deur sluit zodra je uit de opening bent.')
  }else close(r)
 }
 function nearest(){
  const {doors,reach}=getDoors()
  let best,score=Infinity
  for(const d of doors){
   if(!isDoor(d.id))continue
   const gap=distance(d)
   if(gap>Math.min(reach,1.15))continue
   const p=d.pose(0),front=(p.x-ctx.eye.x)*Math.sin(ctx.yaw)-(p.z-ctx.eye.z)*Math.cos(ctx.yaw)
   const cost=gap-(d.r.on?.3:0)-(d.r.wait?.45:0)-Math.max(0,front)*.1
   if(cost<score){score=cost;best=d}
  }
  return best
 }
 function act(){
  const d=nearest()
  if(!d)return false
  toggle(d.id);return true
 }
 button.onclick=act
 function tick(){
  const {doors,auto}=getDoors()
  for(const d of doors){
   if(!isDoor(d.id))continue
   const r=d.r,gap=distance(d)
   if(gap>margin()+.24)r.latched=false
   if(auto&&r.on&&r.autoSide&&side(d)!==r.autoSide&&gap>.02)r.wait=true
   if(r.wait&&(!ctx.walk||gap>margin()+.08))close(r,!!r.autoSide)
   if(r.on&&r.autoSide&&gap>1.3)close(r)
  }
  const d=ctx.walk&&!ctx.stairs&&nearest()
  button.hidden=!d
  if(d){
   const label=d.r.wait?'Open houden':d.r.on?'Deur sluiten':'Deur openen'
   if(button.textContent!==label)button.textContent=label
  }
 }
 function contact(dest){
  const {doors,auto}=getDoors()
  if(!auto)return
  let best,min=Infinity
  for(const d of doors){
   if(!isDoor(d.id)||d.r.on||d.r.latched||d.r.failedUntil>performance.now())continue
   const next=clearance(d.pose(0),dest.x,dest.z)
   if(next<margin()+.22&&next<distance(d)-.001&&next<min){min=next;best=d}
  }
  if(best)toggle(best.id,true)
 }
 function barrier(d){
  if(!isDoor(d.id))return d.pose(d.r.hinge.rotation.y)
  // The door is solid until it has opened far enough. Do not trap a
  // visitor between the moving panel and a nearby piece of furniture.
  return d.r.on&&Math.abs(d.r.hinge.rotation.y)>=.77?null:d.pose(0)
 }
 return {manual,act,tick,contact,barrier,side,isDoor}
}
