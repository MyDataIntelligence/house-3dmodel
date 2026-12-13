import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// The storage room has a jog behind the WC. Keep the 78 cm doorway clear.
export function bathroom(layer){
 const group=new T.Group();layer.add(group)
 const mat=(color,roughness=.65)=>new T.MeshStandardMaterial({color,roughness})
 const lime=mat('#d7c8b3'),sage=mat('#6a9185',.25),oak=mat('#ae7752'),white=mat('#fcf8ef',.25)
 const brass=mat('#9e7447',.23),shadow=mat('#443d31'),stone=mat('#bba895'),mirror=mat('#b0c6c6',.18)
 const glass=new T.MeshStandardMaterial({color:'#a9dcd2',transparent:true,opacity:.2,depthWrite:false})
 function add(geo,m,x,y,z){
  const mesh=new T.Mesh(geo,m);mesh.position.set(x,y,-z)
  mesh.receiveShadow=true;mesh.castShadow=m!==glass;group.add(mesh);return mesh
 }
 function box(m,x,y,z,w,h,d,r=0){
  return add(r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)
 }
 function disc(m,x,y,z,r,h){return add(new T.CylinderGeometry(r,r,h,40),m,x,y,z)}
 // Large travertine floor tiles and a flush shower drain.
 box(stone,1,.009,4.055,1.84,.018,1.59)
 box(stone,2.426,.009,3.85,1.01,.018,1.18)
 for(let i=0;i<6;i++)box(lime,.32+.458*i,.021,3.85,.454,.012,1.17)
 for(let i=0;i<4;i++)box(lime,.32+.458*i,.021,4.64,.454,.012,.40)
 box(shadow,.243,.028,4.04,.07,.004,1.08)
 // Fluted green ceramic, walk-in panel and rain shower.
 for(let i=0;i<16;i++)box(sage,.094,1.154,3.31+i*.099,.025,2.26,.096,.006)
 for(let i=0;i<9;i++)box(sage,.156+i*.097,1.154,4.83,.094,2.26,.024,.006)
 box(glass,.98,1.046,4.385,.012,2.04,.9)
 box(brass,.98,1.046,3.934,.018,2.04,.018)
 box(brass,.98,2.06,4.385,.019,.018,.91)
 box(brass,.54,2.04,3.945,.889,.016,.018)
 disc(brass,.172,1.585,4.31,.016,1.11)
 box(brass,.35,2.135,4.31,.39,.032,.032)
 disc(brass,.54,2.11,4.31,.145,.035)
 box(brass,.166,1.04,4.31,.07,.055,.296,.02)
 for(let i=0;i<3;i++){
  disc(i===0?white:brass,.196,.84,4.58+i*.083,.034,.17)
  disc(shadow,.196,.94,4.58+i*.083,.018,.034)
 }
 box(oak,.21,.73,4.662,.214,.05,.297)
 // Wall-hung vanity, vessel basin and round brass mirror.
 box(oak,1.457,.51,4.612,.844,.472,.438,.015)
 for(const y of [.404,.632])box(oak,1.457,y,4.387,.827,.215,.024,.008)
 box(lime,1.457,.767,4.596,.873,.044,.49,.009)
 disc(white,1.459,.845,4.558,.186,.115)
 disc(stone,1.459,.903,4.558,.165,.003)
 disc(brass,1.459,.905,4.558,.024,.004)
 disc(brass,1.46,.92,4.778,.017,.26)
 box(brass,1.46,1.046,4.699,.032,.032,.18)
 disc(brass,1.46,1.533,4.81,.381,.043).rotation.x=Math.PI/2
 disc(mirror,1.46,1.533,4.781,.363,.018).rotation.x=Math.PI/2
 for(let i=0;i<7;i++)box(brass,2.899,.63+i*.132,3.87,.032,.021,.64)
 for(const z of [3.56,4.18])box(brass,2.899,1.022,z,.032,.84,.022)
 box(white,2.857,.946,3.87,.057,.695,.408,.022)
 return group
}
