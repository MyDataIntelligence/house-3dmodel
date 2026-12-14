// Planar oriented rectangles. All distances in metres.
function footprint(box,id,kind='fixed',rotation=0){
 const {min:a,max:b}=box
 return {id,kind,x:(a.x+b.x)/2,z:(a.z+b.z)/2,hx:(b.x-a.x)/2,hz:(b.z-a.z)/2,c:Math.cos(rotation),s:Math.sin(rotation)}
}
function clearance(b,x,z){
 const dx=x-b.x,dz=z-b.z
 const u=Math.abs(dx*b.c-dz*b.s)-b.hx,v=Math.abs(dx*b.s+dz*b.c)-b.hz
 return Math.hypot(Math.max(0,u),Math.max(0,v))+Math.min(0,Math.max(u,v))
}
function overlap(a,b){
 for(const axis of [a,b])for(const [x,z] of [[axis.c,-axis.s],[axis.s,axis.c]]){
  const reach=o=>o.hx*Math.abs(o.c*x-o.s*z)+o.hz*Math.abs(o.s*x+o.c*z)
  if(Math.abs(x*(a.x-b.x)+z*(a.z-b.z))>=reach(a)+reach(b)-.008)return false
 }
 return true
}
function layoutGeometry(ctx,extras){
 const {scene,home,floor}=ctx,blocks=[],doors=[]
 scene.updateMatrixWorld(true)
 const add=(m,id,kind)=>{
  if(!home.visibleInScene(m))return
  if(m.userData.originalPoints){
   const pts=m.userData.originalPoints
   let low=Infinity
   for(let j=1;j<pts.length;j+=3)low=Math.min(low,pts[j])
   if(low>1.82)return
  }
  const b=new mi().setFromObject(m)
  if(b.max.y<.09||b.min.y>1.82||b.isEmpty())return
  if(kind==='wall'&&(b.max.x-b.min.x<.0005||b.max.z-b.min.z<.0005)&&id.startsWith('muur '))return
  blocks.push(footprint(b,id,kind))
 }
 for(const [id,g] of Object.entries(home.items)){
  if(!home.visibleInScene(g)||g.userData.l!==floor||g.userData.code==='vloerkleed')continue
  const separate=g.children.filter(m=>/^(regalo onderbak|bed frame|bed nachtkastje)/.test(m.userData.part))
  if(separate.length){
   for(const m of separate){
    m.geometry.computeBoundingBox()
    const bb=m.geometry.boundingBox,pos=m.localToWorld(bb.getCenter(new N())),dim=bb.getSize(new N())
    blocks.push({id,kind:'item',x:pos.x,z:pos.z,hx:dim.x*g.scale.x/2,hz:dim.z*g.scale.z/2,c:Math.cos(g.rotation.y),s:Math.sin(g.rotation.y)})
   }
   continue
  }
  const {dim,bottom}=g.userData
  if(bottom>1.8||bottom+dim.y*g.scale.y<.09)continue
  const {x,z}=g.position
  blocks.push({x,z,id,kind:'item',hx:dim.x*g.scale.x/2,hz:dim.z*g.scale.z/2,c:Math.cos(g.rotation.y),s:Math.sin(g.rotation.y)})
 }
 home.layers[floor].traverseVisible(m=>{
  if(!m.isMesh)return
  const {part,control,divider}=m.userData
  if(divider){
   if(m.userData.above)return
   const {width,depth}=m.geometry.parameters
   blocks.push({id:divider,kind:'new',x:m.position.x,z:m.position.z,hx:width/2,hz:depth/2,c:Math.cos(m.rotation.y),s:Math.sin(m.rotation.y)})
   return
  }
  if(part?.startsWith('fixedPane-'))return
  if(control==='pui'||part&&!/^(regalo|bed |vloer)/.test(part))add(m,divider||control||part,divider?'new':control?'slide':'wall')
 })
 for(const [id,r] of home.sceneControls){
  if(r.level!==floor||!r.hinge||!home.visibleInScene(r.hinge)||!r.hinge.children.some(m=>m.visible))continue
  const box=new mi()
  for(const m of r.hinge.children){
   m.geometry.computeBoundingBox()
   box.union(m.geometry.boundingBox.clone().translate(m.position))
  }
  const rect=footprint(box,id,'door'),pivot=r.hinge.position
  const pose=angle=>{
   const c=Math.cos(angle),s=Math.sin(angle)
   return {...rect,c,s,x:pivot.x+rect.x*c+rect.z*s,z:pivot.z+rect.z*c-rect.x*s}
  }
  if(!/^(glass-|upperwindow)/.test(id))doors.push({id,r,pose})
 }
 return {blocks,doors}
}
// Flood-fill at 5 cm resolution. A door is considered passable only if it can swing.
function routes(inside,blocks,start,targets,radius){
 const W=210,H=240,N=W*H,step=.05
 const open=new Uint8Array(N),prev=new Int32Array(N).fill(-1),q=new Int32Array(N)
 const X=i=>(i%W)*step-.6,Z=i=>-Math.floor(i/W)*step+.2
 for(let i=0;i<N;i++)open[i]=+inside(X(i),Z(i))
 for(const b of blocks){
  const range=Math.hypot(b.hx,b.hz)+radius
  const left=Math.max(0,Math.floor((b.x+.6-range)/step)),right=Math.min(W-1,Math.ceil((b.x+.6+range)/step))
  for(let y=Math.max(0,Math.floor((.2-b.z-range)/step));y<=Math.min(H-1,(.2-b.z+range)/step);y++)
   for(let x=left;x<=right;x++){
    const i=y*W+x
    if(open[i]&&clearance(b,X(i),Z(i))<radius)open[i]=0
   }
 }
 function nearest([x,z],max){
  let k=-1
  for(let i=0;i<N;i++)if(open[i]){
   const d=(X(i)-x)**2+(Z(i)-z)**2
   if(d<max*max){max=Math.sqrt(d);k=i}
  }
  return k
 }
 const root=nearest(start,1)
 let tail=0
 if(root>=0){prev[root]=root;q[tail++]=root}
 for(let head=0;head<tail;head++){
  const i=q[head]
  for(const j of [i-1,i+1,i-W,i+W])if(open[j]&&prev[j]<0&&Math.abs(i%W-j%W)<=1){prev[j]=i;q[tail++]=j}
 }
 return targets.map(([name,x,z])=>{
  let at=nearest([x,z],.74),path=[]
  if(at>=0&&prev[at]>=0){
   while(at!==root){path.push([X(at),Z(at)]);at=prev[at]}
   path.push([X(root),Z(root)])
  }
  return {name,path:path.reverse(),end:[x,z]}
 })
}
function validWalls(list){
 return Array.isArray(list)&&list.length<=150&&list.every(b=>b&&[0,1].includes(b.level)&&typeof b.id==='string'&&
  /^#[0-9a-f]{6}$/i.test(b.color)&&(!b.part||/^muur [0-9.]+$/.test(b.part))&&
  [b.x,b.z,b.depth,b.angle,b.len,b.height,b.lintel,b.gap,b.offset??0].every(n=>Number.isFinite(n)&&Math.abs(n)<1200)&&b.len>0&&b.depth>0&&b.height>0)
}
