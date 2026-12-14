// Pick a point in the local axes of the selected cushion, including rotated copies.
function seatPoint(blocks,id,code,point,lying){
 const bed=/bed/.test(code),sofa=/regalo|loungebank/.test(code)
 const candidates=blocks.filter(b=>b.id===id)
 if(!candidates.length)return
 let b=candidates[0]
 if(bed)b=candidates.reduce((a,t)=>a.hx*a.hz>t.hx*t.hz?a:t)
 if(sofa&&point)b=candidates.reduce((a,t)=>clearance(a,point.x,point.z)<clearance(t,point.x,point.z)?a:t)
 if(!point||!(sofa||bed))return b
 const {x,z,c,s,hx,hz}=b,dx=point.x-x,dz=point.z-z
 const bound=(v,h)=>Math.sign(v)*Math.min(Math.abs(v),Math.max(0,h-.23))
 let u=bound(dx*c-dz*s,hx),v=bound(dx*s+dz*c,hz),yaw
 if(bed){
  if(lying)v=0
  else{
   const side=hx-Math.abs(u)<hz-Math.abs(v)
   if(side)u=(Math.sign(u)||1)*(hx-.23)
   else v=(Math.sign(v)||-1)*(hz-.23)
   yaw=Math.atan2(side?Math.sign(u):0,side?0:-Math.sign(v))-Math.atan2(s,c)
  }
 }
 return {x:x+u*c+v*s,z:z-u*s+v*c,yaw}
}
function switchScreen(mesh,on){
 const d=mesh.userData
 if(!d.landscape){
  const cv=document.createElement('canvas');cv.width=960;cv.height=540
  const p=cv.getContext('2d'),sky=p.createLinearGradient(0,0,0,540)
  for(const [y,color] of [[0,'#2c4965'],[.38,'#f9a183'],[.55,'#ffda95'],[1,'#305667']])sky.addColorStop(y,color)
  p.fillStyle=sky;p.fillRect(0,0,960,540)
  p.fillStyle='#ffefd0';p.beginPath();p.arc(594,209,59,0,Math.PI*2);p.fill()
  for(let i=0;i<3;i++){
   p.fillStyle=['#a2696a','#55445d','#21364a'][i];p.beginPath()
   for(let x=0;x<=960;x+=4)p.lineTo(x,290+i*18-Math.abs(x-614)*.21+18*Math.sin(x/47+i*3)+8*Math.cos(x/14+i))
   p.lineTo(960,337);p.lineTo(0,337);p.fill()
  }
  for(let j=0;j<90;j++){p.fillStyle='#ffdda980';p.fillRect(580+Math.sin(j*34)*j,338+j*2,36+17*Math.sin(j),1.4)}
  const tex=new Ma(cv);tex.colorSpace=Ct;d.landscape=tex
  const geo=mesh.geometry=mesh.geometry.clone(),a=geo.attributes.position,uv=[]
  geo.computeBoundingBox()
  const {min,max}=geo.boundingBox
  for(let i=0;i<a.count;i++)uv.push((a.getX(i)-min.x)/(max.x-min.x),(a.getY(i)-min.y)/(max.y-min.y))
  geo.setAttribute('uv',new Nt(new Float32Array(uv),2))
 }
 mesh.material.emissiveMap=on?d.landscape:null
 mesh.material.emissive.set(on?'#ffffff':'#000000');mesh.material.needsUpdate=true
}
