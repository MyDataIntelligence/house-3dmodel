// Articulated figure in metres, with its forward axis pointing down local -Z.
function walkingFigure(){
 const figure=new Ut(),arms=[],legs=[]
 function pivot(parent,x,y,z){
  const g=new Ut();parent.add(g);g.position.set(x,y,z);return g
 }
 const wool=0x9d5035,denim=0x354456,skin=0xc58a68,hair=0x3c2c25
 function shape(parent,x,y,z,r,len,color,w=1,d=1){
  const m=new yt(new Sa(r,Math.max(.001,len-2*r),6,12),new xn({color,roughness:.88}))
  m.position.set(x,y,z);m.scale.set(w,1,d);m.castShadow=m.receiveShadow=true;parent.add(m);return m
 }
 const pelvis=pivot(figure,0,.91,0),torso=pivot(pelvis,0,0,0),head=pivot(torso,0,.48,0)
 shape(torso,0,.23,0,.175,.60,wool,1.14,.76)
 shape(pelvis,0,.005,0,.125,.23,denim,1.37,1)
 shape(torso,0,.02,0,.106,.23,wool,1.75,1.19)
 shape(head,0,0,0,.077,.19,skin)
 shape(head,0,.15,-.013,.115,.29,skin,.93,1.05)
 shape(head,0,.23,.004,.119,.23,hair,.96,1.1)
 shape(head,0,.143,.068,.088,.225,hair,1.13,.77)
 shape(head,0,.13,-.13,.023,.056,skin,.95,.8)
 for(const side of [-1,1]){
  shape(head,.047*side,.158,-.121,.009,.02,hair)
  shape(head,.108*side,.13,0,.021,.06,skin,.72,1.1)
  const shoulder=pivot(torso,.215*side,.395,0),elbow=pivot(shoulder,0,-.294,0)
  shape(shoulder,0,-.112,0,.078,.405,wool)
  shape(elbow,0,-.109,0,.064,.336,wool)
  shape(elbow,0,-.291,-.006,.046,.16,skin,.76,1)
  arms.push({shoulder,elbow,side})
  const hip=pivot(pelvis,.102*side,0,0),knee=pivot(hip,0,-.425,0),foot=pivot(knee,0,-.401,0)
  shape(hip,0,-.20,0,.10,.565,denim,.92,1)
  shape(knee,0,-.17,0,.077,.488,denim)
  shape(foot,0,-.027,-.058,.064,.126,0xeee2cf,1.02,2.1)
  legs.push({hip,knee,foot,side})
 }
 let sit=0,lie=0,reach=0,speed=0,phase=0
 figure.reach=()=>{reach=1}
 figure.animate=(dt,moving,stairs,pose,size)=>{
  const damp=(a,b)=>a+(b-a)*Math.min(1,dt*9)
  const seated=pose&&!pose.lying?1:0,flat=pose?.lying?1:0
  sit=damp(sit,seated);lie=damp(lie,flat);speed=damp(speed,moving&&!pose?1:0)
  phase+=dt*(stairs?6.6:8.6)*speed
  reach=Math.max(0,reach-dt*1.65)
  const action=Math.sin(Math.PI*reach)
  figure.scale.setScalar(size/173)
  const gait=Math.sin(phase)*speed
  pelvis.position.y=.91+.026*Math.abs(gait)-sit*.456-lie*.204
  pelvis.rotation.x=lie*Math.PI/2
  torso.rotation.set(-speed*(stairs?.15:.072)-sit*.09,.093*gait,Math.cos(phase)*.032*speed)
  head.rotation.set(.05*speed-.15*lie,-.06*gait,0)
  for(const {hip,knee,foot,side} of legs){
   const stride=side*gait,bend=Math.max(0,-side*Math.cos(phase))*speed
   hip.rotation.x=stride*.42+bend*(stairs?.62:.18)+sit*1.53+lie*.056
   knee.rotation.x=-bend*(stairs?1.06:.71)-sit*1.57-lie*.114
   foot.rotation.x=-hip.rotation.x-knee.rotation.x-bend*.38
  }
  for(const {shoulder,elbow,side} of arms){
   shoulder.rotation.x=-side*gait*.39+sit*.31+(side===1?action*1.12:0)
   shoulder.rotation.z=side*(.10+lie*.13)
   elbow.rotation.x=.16+speed*.28+sit*.91+(side===1?action*.39:0)
  }
  return speed>.005||reach>0||Math.abs(sit-seated)+Math.abs(lie-flat)>.005
 }
 return figure
}
