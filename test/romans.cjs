// Keep saved readings and future plan entries usable while a pack is growing.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000},setAttribute(){},showModal(){this.open=true},close(){this.open=false}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{replaceState:set,pushState:set},scrollY:0,scrollTo(){},innerHeight:800,requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const name of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+name+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext('bookFiles',ctx)
ctx.packs=paths.map(([file])=>JSON.parse(fs.readFileSync('docs/'+file,'utf8')))
for(const file of paths[59])assert(fs.statSync('docs/'+file).size>0,file)
vm.runInContext(`
data=packs.flat();loaded=true
const c=vols.find(v=>v.slug==='romans'),rows=packs[59],ids=Array.from({length:23},(_,i)=>11281+i)
assert.equal(c.pack,59)
assert.equal(packs[58][16].id,11264)
assert.deepEqual([...new Set(c.schedule.map(l=>l.segment))],[87])
assert.equal(c.schedule.at(-1).day,1301)
assert.equal(c.schedule.length,23)
assert(!stagedPack(packs[58],c.pack))
location.hash='#intro-1248';routing(true);assert.equal(selected,21248)
assert.equal(volume(by(21248)).pack,58)
assert.equal(volume(by(11281)).pack,59)
assert.deepEqual(c.schedule.slice(1,-1).flatMap(d=>d.refs.map(r=>r[1])),['ROM/1','ROM/1','ROM/2','ROM/3','ROM/3','ROM/4','ROM/5','ROM/6','ROM/7','ROM/8','ROM/8','ROM/9','ROM/10','ROM/11','ROM/11','ROM/12','ROM/13','ROM/14','ROM/15','ROM/15','ROM/16'])
assert.equal(c.name,'羅馬書')
assert.equal(bookFiles[c.pack][0],'study/romans.json')
assert.deepEqual(c.schedule.map(l=>l.id),ids)
assert.deepEqual(c.items,c.schedule.slice(0,rows.length))
assert.deepEqual(bookLists[c.pack],c.items)
assert(rows.length&&validBook(rows,c.pack))
assert(!validBook([...rows,rows[0]],c.pack))
for(let n=1;n<=rows.length;n++){
 const prefix=rows.slice(0,n)
 assert.equal(validBook(prefix,c.pack),n===rows.length)
 assert.deepEqual(stagedPack(prefix,c.pack),prefix)
 for(const err of [{id:1},{book:'創世記'},{kind:'專題'}]){
  const bad=prefix.map((l,i)=>i===n-1?{...l,...err}:l)
  assert(!validBook(bad,c.pack)&&!stagedPack(bad,c.pack))
 }
}
const shelf=volumeLibrary(c)
location.hash='#intro-1281';routing(true);assert.equal(selected,11281)
act('romans');assert.equal(lib,c.lib)
offline()
assert(dialog.innerHTML.includes('data-a="pin:59"')&&dialog.innerHTML.includes('下載羅馬書'))
for(const [i,d] of c.schedule.entries()){
 assert(shelf.includes('read:'+d.id+'"'))
 assert.equal(deep(d),i<rows.length)
 location.hash='#read-'+d.id;routing(true)
 const html=article()
 assert.equal(selected,d.id)
 assert(html.includes('read:'+all[d.day-2].id+'"')&&html.includes('read:'+all[d.day].id+'"'))
 if(d.id!==11281)assert(html.includes('read:11281"'))
 if(!deep(d)){assert(!d.studyFile);continue}
 const l=lesson(d.id)
 assert.equal(l.studyFile,c.slug)
 for(const k of ['name','no','day','segment','revision','title','minutes','kind','book','tags'])assert.equal(l[k],d[k],d.day+' '+k)
 assert.equal(JSON.stringify(l.refs),JSON.stringify(d.refs))
 assert.equal(d.localImage,l.image[0])
 assert(bookFiles[c.pack].includes('study/'+l.image[0]))
 assert(l.compareGroups.length&&l.compareRefs.length===l.compareGroups.length)
 assert(html.includes('bible/2625/ROM.'))
 for(const g of l.compareGroups){
  assert.equal(g.phrases.length,3)
  for(const id of ['312','2625','40']){
   const ref=g.versionRefs?.[id]||g.ref
   const path=g.path||'ROM/'+g.ref.split(':')[0]
   const href=scripture(['譯本',path],id,ref).match(/href="([^"]+)"/)[1]
   assert(html.includes(href),l.day+' '+ref+' '+id)
  }
 }
 if(d.kind==='經文')assert(l.study?.length>=3&&l.sections.length&&l.questions.length&&l.prayer&&l.action)
 assert(l.sources.every(([label,url],i)=>url.startsWith('https://')&&html.includes('data-a="ref:'+(i+1)+'"')))
 for(const [k,[label,path]] of d.refs.entries()){
  assert.equal(l.readings[k][1],path)
  assert(html.includes(scripture(l.readings[k]))&&l.observe)
 }
 const dev=l.devotion.slice(1).join('').replace(/\\s/g,'')
 assert(dev.includes('我們')&&dev.length>=250&&dev.length<=350)
}
assert.equal(shelf.includes('全卷 · 已完成'),rows.length===ids.length)
assert.equal(shelf.includes('其他經文分段與手帳'),rows.length<ids.length)
assert(rows[0].guide&&rows[0].readings.length)
console.log('PASS: romans',rows.length,'of',ids.length)
`,ctx)
