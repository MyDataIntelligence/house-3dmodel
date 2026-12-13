// Shared partitions and plumbing must change on both sides at once.
export const zones=[['living','dining','kitchen','bedroom','hall','bath','craft','hall','living','kitchen','dining'],['office','landing','bath','wc','office']]
export const allZones=[...new Set(zones.flat())]
export function scenario(state){
 const now=state.current||{}
 return {...state,now,openKitchen:!now.kitchen&&state.openKitchen,
  partition:!now.living&&state.partition,tile:now.kitchen?'existing':state.tile,
  bathUp:!now.bath&&state.bathUp!==false,art:now.living?null:state.art}
}
export function zone(code,l,id){
 if(id==='1-plant-overloop')return 'landing'
 if(id==='0-plant-salon'||id==='0-plant-raam')return 'living'
 if(l===1)return ['waskast','fauteuil','leeslamp','boekenkast'].includes(code)?'landing':'office'
 if(/^(bed|kledingkast|kaptafel|krukje)/.test(code))return 'bedroom'
 if(/^(haak|garen)/.test(code))return 'craft'
 if(/^(eettafel|domaso|leesfauteuil|leeslamp|plant|pendant)/.test(code))return 'dining'
 if(code==='schoenenbank')return 'hall'
 if(code==='hoge')return 'kitchen'
 return 'living'
}
export function fixture(l,n){
 if(l===1){
  if(/^(stelling berging|opbergdoos)/.test(n))return 'storage'
  if(/^(tapijt|kunst logeerbed|bureau |kantoor accentwand)/.test(n))return 'design-office'
  if(/^(wc verf|print wc|wc tegels)/.test(n))return 'design-wc'
  return ''
 }
 if(/^(bad |handdoek |douche|regendouche|plantje badkamer|radiator 15)/.test(n))return 'oldBath'
 if(/^(haak|garen)/.test(n))return 'design-craft'
 if(/^(portret|vakkenwand (boek|vaasje|klok|wijzer|uur))/.test(n))return 'design-living'
 if(/^(halspiegel|kapstok|loper|lambrisering|wandlamp hal|print hal)/.test(n))return 'design-hall'
 if(/^(slaapkamer achterwand|print boven bed|kleed slaapkamer)/.test(n))return 'design-bedroom'
 if(/^keuken voeg/.test(n))return 'design-kitchen'
 return ''
}
