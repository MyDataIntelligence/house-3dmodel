// Explicit sash schedule. The FML numbers describe openings, not operating leaves.
// Positive Y rotation maps +Z to +X and +X to -Z. Angles are preview limits.
const openingSchedule={
 '0:window 28 glas.001':{id:'glass-0-window-28-glas.001',room:0,label:'Draairaam',angle:-1.12,low:true}, // 00
 '0:window 23 glas':{id:'glass-0-window-23-glas',room:1,label:'Draairaam',angle:-1.12,low:true}, // 05,07
 '1:window 6 glas':{id:'upperwindow',room:1,label:'Raam overloop',angle:1.04,low:true}, // 26
 '0:door 37 glas':{id:'door-0-37',room:2,label:'Balkondeur',angle:-1.4,low:false}, // 13,38
 '0:door 20 glas':{id:'door-0-20',room:3,label:'Balkondeur',angle:1.4,low:true}, // 03,38
 '1:door 4 glas':{id:'door-1-4',room:0,label:'Balkondeur',angle:1.4,low:true} // 23,39
}
const fixedRooms={'0:9':6,'0:20':3,'0:21':0,'0:22':1,'0:23':1,'0:27':1,'0:28':0,'0:34':2,'0:37':2,'1:4':0}
function* facadeParts(meshes){
 for(const row of meshes){
  const [level,name,mat,vertices,...tail]=row
  if(level!==0||name!=='window 23 glas'){yield row;continue}
  // The bay spans 5929..7609 mm. Approximate the narrow leaf from photo 07.
  const part=(a,b)=>vertices.map((v,i)=>i%3?v:v<6769?a:b)
  yield [level,name,mat,part(5929,6710),...tail]
  yield [level,'window 23 glas vast',mat,part(6770,7609),...tail]
  yield [level,'window 23 tussenstijl','kozijn',vertices.map((v,i)=>i%3===0?v<6769?6710:6770:i%3===2?v< -11150?-11200:-11100:v),...tail]
 }
}
