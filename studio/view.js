import {scenario} from './compare.js'
import {photoScene} from './materials.js'
import {software} from './software.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {makeHome} from './model.js'

const V=T.Vector3
export const roof=[[-.59,-11.28],[7.98,-11.3],[9.41,-9.84],[9.39,.01],[-.56,.12]]
function buildRoof(){
 const group=new T.Group()
 const shape=new T.Shape(roof.map(([x,z])=>new T.Vector2(x,-z)))
 const slab=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.22,bevelEnabled:false}),new T.MeshStandardMaterial({color:'#585656'}))
 slab.rotation.x=-Math.PI/2;slab.position.y=-.32;slab.receiveShadow=true;group.add(slab)
 function box(x,z,w,d,h,color){
  const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}))
  mesh.position.set(x,h/2-.1,z);mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);return mesh
 }
 for(let i=0;i<3;i++){
  const [x,z]=roof[i],[a,b]=roof[i+1]
  box((x+a)/2,(z+b)/2,Math.hypot(a-x,b-z),.12,.44,'#c9c8bf').rotation.y=-Math.atan2(b-z,a-x)
 }
 // Approximate roof penetrations from the 2025 orthophoto. No inferred stairways.
 for(const [x,z,w,d,h] of [[3.9,-9.9,.45,1,.95],[7.95,-4.55,1.25,.4,.9],[5.7,-.28,1.05,.46,.88],[1.24,-3.04,.83,.8,.28],[.22,-3.05,.78,.8,.3],[2.55,-4.86,.8,1,.41],[2.86,-6,1.04,.88,.36],[3.64,-4.72,.18,.18,.35]]){
  box(x,z,w,d,h,'#8e8d86');box(x,z,w+.06,d+.06,.075,'#e1e4df').position.y=h-.08
 }
 return group
}

function person(){
 const body=new T.Group(),limbs=[]
 function piece(parent,x,y,z,w,h,color){
  const p=new T.Mesh(new T.CapsuleGeometry(w,Math.max(.01,h-2*w),6,10),new T.MeshStandardMaterial({color}))
  p.position.set(x,y,z);p.castShadow=true;parent.add(p);return p
 }
 piece(body,0,1.12,0,.22,.71,'#b55931').scale.z=.72
 piece(body,0,1.565,0,.129,.33,'#c38d68')
 piece(body,0,1.64,.036,.137,.24,'#402c22')
 for(let i of [-1,1]){
  const arm=new T.Group(),leg=new T.Group()
  arm.position.set(i*.238,1.32,0);leg.position.set(i*.104,.89,0)
  piece(arm,0,-.25,0,.065,.63,'#b55931');piece(arm,0,-.58,0,.05,.17,'#c38d68')
  piece(leg,0,-.398,0,.095,.85,'#364351')
  piece(leg,0,-.82,-.05,.068,.15,'#ece8db').scale.z=1.84
  body.add(arm,leg);limbs.push([arm,leg,i])
 }
 body.step=t=>limbs.forEach(([a,l,i])=>{a.rotation.x=i*Math.sin(t)*.39;l.rotation.x=-a.rotation.x})
 return body
}

export async function viewer(stage,onPick,onMove){
 const surface=document.createElement('canvas')
 const gl=surface.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:true})
 const renderer=gl?new T.WebGLRenderer({canvas:surface,context:gl,alpha:true,antialias:true,preserveDrawingBuffer:true}):software()
 if(!gl)document.querySelector('#address small').textContent='Blijdorp · lichte 3D-weergave'
 renderer.setPixelRatio(Math.min(1.7,devicePixelRatio));renderer.localClippingEnabled=true
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 const canvas=renderer.domElement
 stage.append(canvas)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.025,400)
 const controls=new OrbitControls(camera,canvas)
 controls.maxPolarAngle=Math.PI*.48;controls.minDistance=2;controls.maxDistance=115
 const sun=new T.DirectionalLight(0xffefd9,2.1)
 sun.position.set(13,17,1);sun.target.position.set(4,0,-5);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:.1,far:45})
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.018;sun.shadow.bias=-.00015;sun.shadow.radius=4
 scene.add(sun,sun.target,new T.HemisphereLight(0xfffaff,0xf5dfcc,1.9))
 const shadow=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.16}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=-.35;shadow.receiveShadow=true;scene.add(shadow)
 const photos=photoScene(scene),home=await makeHome(scene),human=person(),rooftop=buildRoof()
 scene.add(human,rooftop)
 let kitchenPassage=false,terrace=false
 let street=false,stacked=false,level=0,mode=0,cut=1.24,walk=false,dirty=true,drag=null,focus,selection,angle=0,pitch=0,step=0
 const keys={},eye=new V(),ray=new T.Raycaster(),ground=new T.Plane(new V(0,1,0),0)
 const map=document.querySelector('#map'),ctx=map.getContext('2d')
 const redraw=()=>dirty=true
 controls.addEventListener('change',redraw)
 T.DefaultLoadingManager.onLoad=redraw
 function resize(){
  const {clientWidth:w,clientHeight:h}=stage
  camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);redraw()
 }
 resize()
 new ResizeObserver(()=>{resize();if(!walk)reset()}).observe(stage)
 function reset(){
  if(walk){visit(focus);camera.fov=76;camera.updateProjectionMatrix();return}
  if(street){
   camera.fov=36;camera.updateProjectionMatrix()
   controls.target.set(4.4,-7.75,-5.7)
   camera.position.copy(controls.target).addScaledVector(new V(.53,.15,-.83).normalize(),Math.max(35,25/camera.aspect))
   controls.update();redraw();return
  }
  const target=new V(4.55,-.15,level===1?-2.05:terrace?-2.46:-5.22)
  if(stacked)target.y=-2.6
  const dist=(stacked?1.26:1)*Math.max((level===1?16.8:terrace?15:25.5),(level===1?21:terrace?18:25.5)/camera.aspect)
  const direction=mode===1?new V(0,1,.0001):new V(-.41,stacked?.46:1,.56)
  camera.fov=36;camera.updateProjectionMatrix()
  controls.target.copy(target);camera.position.copy(target).addScaledVector(direction.normalize(),dist)
  controls.update();redraw()
 }
 function visit(room){
  focus=room
  const [,img,x,z,tx,tz]=room
  eye.set(x,1.57,z);angle=Math.atan2(tx-x,z-tz);pitch=img===18?-.42:img===39?-.28:-.15
  if(mode===3&&level===0&&img===5){eye.set(5.15,1.57,-6.63);angle=.24}
  redraw()
 }
 function apply(input,l,m,room){
  const state=scenario(input)
  const stack=l===2&&m===0&&!!state.stack
  const showStreet=!!state.street&&l===2&&m===0&&!!gl
  const changed=street!==showStreet||level!==l||mode!==m||!focus||stacked!==stack
  street=showStreet;stacked=stack
  level=l;mode=m;walk=m>=2
  terrace=l===2&&!!state.terrace&&!stack
  kitchenPassage=l===0&&!!state.openKitchen
  home.apply(state,l,walk,stacked?3:cut)
  home.layers[2].visible=l===2&&!!state.terrace
  rooftop.visible=l===2
  photos.views.visible=!!gl&&walk&&l<2&&state.photos!==false
  photos.views.position.y=l===1?-2.25:0
  photos.art.visible=!!gl&&level===0&&walk&&!state.now.living
  photos.facade.visible=street
  if(photos.views.visible)home.layers[3].visible=false
  for(let i=0;i<2;i++){
   home.layers[i].position.y=stacked?(i===0?-5.83:-3.06):0
   if(stacked)home.layers[i].visible=true
  }
  shadow.position.y=street?-16.23:stacked?-6.02:-.35
  human.visible=m===3;shadow.visible=!walk
  controls.enabled=!walk;controls.enableRotate=mode===0
  scene.background=walk?new T.Color('#c3dfec'):null
  scene.fog=walk?new T.FogExp2(0xd9e4e6,.012):null
  if(changed){
   scene.updateMatrixWorld(true)
   visit(room);camera.fov=walk?76:36;camera.updateProjectionMatrix();reset()
  }
  redraw()
 }
 function drawMap(){
  ctx.clearRect(0,0,240,270);ctx.save();ctx.translate(26,248);ctx.scale(19,19)
  ctx.strokeStyle='#5e716b';ctx.fillStyle='#efece3';ctx.lineWidth=.09
  const plans=level===2?[roof]:home.plans[level]
  for(const p of plans){
   ctx.beginPath();for(const [x,z] of p)ctx.lineTo(x/(level===2?1:100),z/(level===2?1:100))
   ctx.closePath();ctx.fill();ctx.stroke()
  }
  if(kitchenPassage)ctx.fillRect(2.78,-10.22,.55,2.4)
  ctx.translate(eye.x,eye.z);ctx.rotate(angle);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-1,-1.7);ctx.lineTo(1,-1.7);ctx.fillStyle='#25876e66';ctx.fill()
  ctx.beginPath();ctx.arc(0,0,.32,0,Math.PI*2);ctx.fillStyle='#115643';ctx.fill();ctx.restore()
 }
 const inside=(x,z)=>level===2?x>-.32&&x<9.18&&z> -11&&z<-.15&&x-z<18.94:
  (kitchenPassage&&x>2.78&&x<3.33&&z< -7.82&&z> -10.22)||home.plans[level].some(poly=>{
   let ok=false
   for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const [a,b]=poly[i],[c,d]=poly[j]
    if((b>z*100)!==(d>z*100)&&x*100<(c-a)*(z*100-b)/(d-b)+a)ok=!ok
   }
   return ok
  })
 map.onclick=e=>{
  const r=map.getBoundingClientRect(),x=((e.clientX-r.left)*240/r.width-26)/19,z=((e.clientY-r.top)*270/r.height-248)/19
  if(inside(x,z)){eye.x=x;eye.z=z;redraw()}
 }
 function pointer(e){
  const r=canvas.getBoundingClientRect()
  ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera)
  return ray.ray.intersectPlane(ground,new V())
 }
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||drag)return
  const p=pointer(e)
  const hit=stacked?null:ray.intersectObjects(Object.values(home.items).filter(g=>g.visible&&!g.userData.current&&g.userData.l===level&&g.parent.visible),true)[0]?.object.parent
  if(!walk&&!hit)return
  controls.enabled=false;canvas.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,p,hit,id:e.pointerId,angle,pitch}
 },true)
 canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  const x=e.clientX-drag.x,y=e.clientY-drag.y
  if(walk){
   angle=drag.angle-x*.006;pitch=T.MathUtils.clamp(drag.pitch-y*.006,-1.32,1.32)
  }else if(drag.hit&&drag.p){
   const p=pointer(e)
   if(p&&Math.hypot(x,y)>4){
    const g=drag.hit,next=g.position.clone().add(p).sub(drag.p)
    if(inside(next.x,next.z)){g.position.copy(next);drag.p=p;drag.moved=true}
   }
  }
  redraw()
 }
 canvas.onpointercancel=canvas.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  const {hit,moved}=drag;drag=null;controls.enabled=!walk
  if(!walk&&hit){if(moved)onMove(hit);onPick(hit.name)}
 }
 window.addEventListener('keydown',e=>{
  if(!walk||document.querySelector('dialog[open]')||e.target?.matches?.('input,select,textarea,[contenteditable=true]'))return
  const k=e.key.toLowerCase();if(k.startsWith('arrow'))e.preventDefault();keys[k]=true
 })
 window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false)
 window.addEventListener('blur',()=>Object.keys(keys).forEach(k=>keys[k]=false))
 for(const b of document.querySelectorAll('[data-key]')){
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[b.dataset.key]=true}
  b.onlostpointercapture=()=>keys[b.dataset.key]=false
 }
 const wallRay=new T.Raycaster()
 function distance(dir,limit){
  wallRay.set(eye,dir);wallRay.far=limit
  const visible=home.obstacles.filter(o=>o.visible&&o.parent.visible)
  if(limit>1){
   for(const g of Object.values(home.items))if(g.visible&&g.parent.visible)visible.push(...g.children)
  }
  return wallRay.intersectObjects(visible,false)[0]?.distance??limit
 }
 // Substeps and axis sliding prevent getting stuck on corners or doorway edges.
 function canStep(from,dx,dz){
  const length=Math.hypot(dx,dz)
  if(length<1e-8)return false
  const dir=new V(dx/length,0,dz/length)
  const dest=from.clone().add(new V(dx,0,dz))
  const valid=inside(dest.x,dest.z)||level!==2&&[.08,.16,.24,.32,.40,.48].some(t=>inside(dest.x+dir.x*t,dest.z+dir.z*t))
  if(!valid)return false
  const visible=home.obstacles.filter(o=>o.visible&&o.parent.visible)
  for(const height of [.25,1.05,1.55]){
   for(const offset of [0,-.085,.085]){
    const origin=from.clone().add(new V(-dir.z*offset,height-from.y,dir.x*offset))
    wallRay.set(origin,dir);wallRay.far=length+.075
    if(wallRay.intersectObjects(visible,false).length)return false
   }
  }
  return true
 }
 function move(dt){
  const down=(a,b)=>Number(!!(keys[a]||keys[b]))
  const turn=down('arrowright')-down('arrowleft')
  if(turn){angle+=turn*dt*1.65;redraw()}
  const f=down('w','arrowup')-down('s','arrowdown'),s=down('d')-down('a')
  let moved=false
  if(f||s){
   const dir=new V(Math.sin(angle)*f+Math.cos(angle)*s,0,-Math.cos(angle)*f+Math.sin(angle)*s).normalize()
   const count=Math.max(1,Math.ceil(dt*1.75/.04)),dx=dir.x*dt*1.75/count,dz=dir.z*dt*1.75/count
   for(let i=0;i<count;i++){
    if(canStep(eye,dx,dz)){eye.x+=dx;eye.z+=dz;moved=true}
    else{
     if(canStep(eye,dx,0)){eye.x+=dx;moved=true}
     if(canStep(eye,0,dz)){eye.z+=dz;moved=true}
    }
   }
   if(moved){step+=dt*8;redraw()}
  }
  if(!moved&&step){step=0;redraw()}
 }
 let last=performance.now()
 function frame(now){
  const dt=Math.min(.06,(now-last)/1000);last=now
  if(walk)move(dt)
  if(dirty){
   if(walk){
    camera.position.copy(eye)
    if(mode===3){
     human.position.set(eye.x,0,eye.z);human.rotation.y=-angle;human.step(step)
     const back=new V(-Math.sin(angle),0,Math.cos(angle))
     const dist=Math.max(.04,distance(back,2.25)-.2)
     human.visible=dist>.6
     camera.position.addScaledVector(back,dist);camera.position.y+=dist*.23
    }
    camera.rotation.order='YXZ';camera.rotation.set(pitch-(mode===3?.24:0),-angle,0)
    drawMap()
   }
   selection?.update()
   renderer.render(scene,camera);dirty=false
  }
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
 return {gpu:!!gl,home,apply,visit,reset,inside,
 select(id){if(selection){scene.remove(selection);selection.dispose();selection=null}
  if(id&&!walk&&home.items[id]?.visible){selection=new T.BoxHelper(home.items[id],0x17886a);scene.add(selection)}redraw()},
 zoom(f){if(walk){camera.fov=T.MathUtils.clamp(camera.fov*f,38,100);camera.updateProjectionMatrix()}
 else{camera.position.sub(controls.target).multiplyScalar(f).add(controls.target);controls.update()}redraw()},
 cut(){cut=cut===1.24?3:cut===3?.52:1.24},
 save(){renderer.render(scene,camera);const a=document.createElement('a');a.download='Statenweg.png';a.href=canvas.toDataURL();a.click()}
 }
}
