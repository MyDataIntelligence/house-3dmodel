import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// Replace the closed cupboard on the landing. Bake transforms for furniture editing.
export function laundry(){
 const group=new T.Group()
 group.name='1-waskast';group.userData={code:'waskast',l:1}
 const material=(color,roughness=.55)=>new T.MeshStandardMaterial({color,roughness})
 const enamel=material('#f6f5f1'),dark=material('#272931'),steel=material('#969897',.28)
 const glass=material('#233344',.13),highlight=material('#546878',.22)
 function part(geometry,mat,x,y,z=0){
  geometry.translate(x,y,z-.92)
  const m=new T.Mesh(geometry,mat)
  m.castShadow=m.receiveShadow=true;group.add(m)
 }
 const box=(x,y,z,d,h,w,mat)=>part(new T.BoxGeometry(d,h,w),mat,x,y,z)
 const disk=(x,y,z,r,d,mat)=>part(new T.CylinderGeometry(r,r,d,48).rotateZ(-Math.PI/2),mat,x,y,z)
 for(const base of [0,.89]){
  part(new RoundedBoxGeometry(.61,.85,.60,2,.012),enamel,.395,base+.425)
  box(.706,base+.704,0,.014,.004,.58,steel)
  box(.703,base+.78,.183,.013,.091,.195,steel)
  box(.712,base+.787,.183,.012,.079,.186,enamel)
  box(.714,base+.775,-.166,.021,.088,.212,dark)
  for(let i=0;i<4;i++)box(.726,base+.78,-.235+i*.017,.003,.026,.008,highlight)
  disk(.721,base+.775,.01,.044,.036,steel)
  disk(.742,base+.775,.01,.038,.009,enamel)
  box(.748,base+.801,.009,.004,.019,.004,dark)
  const y=base+.408
  disk(.712,y,0,.237,.03,steel)
  disk(.73,y,0,.223,.022,dark)
  disk(.744,y,0,.178,.017,glass)
  part(new T.TorusGeometry(.181,.008,8,56).rotateY(Math.PI/2),steel,.755,y)
  part(new T.TorusGeometry(.146,.006,8,28,1.58).rotateZ(.42).rotateY(Math.PI/2),highlight,.756,y)
  if(base)for(let i=0;i<6;i++)box(.705,base+.034+i*.009,.13,.012,.004,.24,steel)
  else disk(.704,.078,-.203,.05,.01,steel)
 }
 box(.409,.87,0,.636,.04,.606,steel)
 box(.727,.87,0,.009,.026,.60,enamel)
 return group
}
