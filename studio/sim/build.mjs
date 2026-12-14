import {cpSync,rmSync,readFileSync,writeFileSync} from "node:fs"
import {createHash} from "node:crypto"
process.chdir(new URL('.',import.meta.url).pathname)
rmSync('../dist',{recursive:true,force:true})
cpSync('base','../dist',{recursive:true})
cpSync('../public/media','../dist/media',{recursive:true})
let html=readFileSync('base/index.html','utf8')
for(const src of ['sim.css','engine.js']){
 const data=(src==='engine.js'?readFileSync('glazing.js','utf8')+'\n'+readFileSync('lounge.js','utf8')+'\n'+readFileSync('planning.js','utf8')+'\n'+readFileSync('menu.js','utf8')+'\n'+readFileSync('body.js','utf8')+'\n'+readFileSync('light.js','utf8')+'\n'+readFileSync('panel.js','utf8')+'\n'+readFileSync('details.js','utf8')+'\n'+readFileSync('doors.js','utf8')+'\n'+readFileSync('space.js','utf8')+'\n'+readFileSync('simulation.js','utf8')+'\n':'')+readFileSync(src,'utf8')
 const tag=createHash('sha256').update(data).digest('hex').slice(0,10)
 const path=src.replace('.', '-'+tag+'.')
 writeFileSync('../dist/'+path,data)
 html=html.replace('./'+src,'./'+path)
}
writeFileSync('../dist/index.html',html)
