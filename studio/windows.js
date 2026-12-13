import * as T from 'three'

// Floorplanner glass centre, inside-facing normal angle, rail span and sill (m).
export const windows=[
 {name:'Woonkamer',room:0,eye:[6.5,-6.66,9.25,-5.27],runs:[[9.256,-5.39,-90,3.54,.74]]},
 {name:'Eetkamer',room:1,eye:[5.55,-8.22,8.35,-10.65],runs:[[9.256,-8.51,-90,2.38,.74],[8.53,-10.43,-45,1.76,.74],[5.35,-11.15,0,4.78,.74]]},
 {name:'Slaapkamer',room:3,eye:[5.26,-1.7,8.87,-1.8],runs:[[8.87,-1.85,-90,3.26,0]]},
 {name:'Hobbykamer',room:6,eye:[1.53,-1.18,.56,0],runs:[[.554,0,180,.94,0]]},
 {name:'Keuken',room:2,eye:[1.85,-7.75,1.6,-10.77],runs:[[1.50,-10.775,0,2.59,0]]},
 {name:'Kantoor',room:0,level:1,eye:[4.67,-1.78,8.54,-1.76],runs:[[8.54,-1.85,-90,3.26,0]]}
]

export function dressWindows(layers){
 const update=[]
 const metal=new T.MeshStandardMaterial({color:'#827f76',side:T.DoubleSide})
 const rail=new T.MeshStandardMaterial({color:'#e4ddce'})
 for(const {name,level=0,runs} of windows){
  const fabric=new T.MeshStandardMaterial({color:({Slaapkamer:'#978572',Hobbykamer:'#99a389',Kantoor:'#b7ab96'})[name]||'#e3d2bc',side:T.DoubleSide,vertexColors:true,roughness:1})
  for(const [x,z,degrees,width,sill] of runs){
   const group=new T.Group()
   layers[level].add(group);group.position.set(x,0,z);group.rotation.y=degrees*Math.PI/180
   const add=(geo,mat,y,d)=>{
    const mesh=new T.Mesh(geo,mat)
    mesh.position.set(0,y,d);mesh.castShadow=mesh.receiveShadow=true;group.add(mesh)
    return mesh
   }
   const top=2.41,span=width+.04
   const count=Math.ceil((top-sill)/.048)
   const slats=new T.PlaneGeometry(span,top-sill,1,count*2)
   const pos=slats.attributes.position
   for(let j=0;j<pos.count;j++)pos.setZ(j,Math.floor(j/2)%2?.008:0)
   const tones=[]
   for(let j=0;j<pos.count;j++){
    const gain=Math.floor(j/2)%2?1.27:.66
    tones.push(gain,gain,gain)
   }
   slats.setAttribute('color',new T.Float32BufferAttribute(tones,3))
   const blades=slats.toNonIndexed()
   blades.computeVertexNormals()
   const finish=metal.clone();finish.vertexColors=true
   const shutter=add(blades,finish,(top+sill)/2,-.19)
   add(new T.BoxGeometry(span,.146,.14),metal,top+.066,-.19)
   const panels=[]
   if(name!=='Keuken'){
    const bottom=name==='Woonkamer'?.73:.025
    add(new T.BoxGeometry(width,.028,.05),rail,2.485,.196)
    const folds=Math.ceil(width/.31)
    for(const side of [-1,1]){
     const cloth=new T.PlaneGeometry(1,2.475-bottom,folds*10,8)
     const p=cloth.attributes.position
     const tones=[]
     for(let j=0;j<p.count;j++){
      const phase=p.getX(j)*folds*Math.PI*2,t=.5-p.getY(j)/(2.475-bottom)
      const light=.78+.22*Math.cos(phase+.42*t*Math.sin(phase*.31))
      tones.push(light,light,light)
      p.setZ(j,Math.cos(phase+.42*t*Math.sin(phase*.31))*(.035+.018*t))
      p.setY(j,p.getY(j)+.007*t*Math.sin(phase*.33))
     }
     cloth.setAttribute('color',new T.Float32BufferAttribute(tones,3))
     cloth.computeVertexNormals()
     const panel=add(cloth,fabric,(2.475+bottom)/2,.196)
     panels.push([panel,side])
    }
   }
   const zone={Woonkamer:"living",Eetkamer:"dining",Keuken:"kitchen",Slaapkamer:"bedroom",Kantoor:"office",Hobbykamer:"craft"}[name]
   update.push((state,walk,cut)=>{
    group.visible=!state.now[zone]&&(walk||cut>=2.4)
    const {curtain=0,blind=0}=state.shades?.[name]||{}
    blades.setDrawRange(0,6*Math.round(count*2*blind/100))
    shutter.visible=blind>0
    for(const [panel,side] of panels){
     const w=width*(.084+.416*curtain/100)
     panel.scale.x=w;panel.position.x=side*(width-w)/2
    }
   })
  }
 }
 return (...args)=>update.forEach(fn=>fn(...args))
}
