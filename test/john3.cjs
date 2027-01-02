// Keep saved readings and future plan entries usable while a pack is growing.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000},setAttribute(){},showModal(){this.open=true},close(){this.open=false}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{replaceState:set,pushState:set},scrollY:0,scrollTo(){},innerHeight:800,requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const name of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+name+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext('bookFiles',ctx)
ctx.packs=paths.map(([file])=>JSON.parse(fs.readFileSync('docs/'+file,'utf8')))
for(const file of paths[72])assert(fs.statSync('docs/'+file).size>0,file)
vm.runInContext(`
data=packs.flat();loaded=true
const c=vols.find(v=>v.slug==='john3'),rows=packs[72],ids=[21417, 11417, 11418]
assert.equal(c.pack,72)
assert.equal(packs[71].at(-1).id,11416)
assert.deepEqual([...new Set(c.schedule.map(l=>l.segment))],[94])
assert.equal(c.schedule.at(-1).day,1419)
assert.equal(c.schedule.length,3)
assert(!stagedPack(packs[71],c.pack))
location.hash='#intro-1416';routing(true);assert.equal(selected,21416)
assert.equal(volume(by(21416)).pack,71)
assert.equal(volume(by(21417)).pack,72)
assert.deepEqual(c.schedule.slice(1).flatMap(d=>d.refs.map(r=>r[1])),['3JN/1'])
assert.equal(c.name,'約翰三書')
assert.equal(bookFiles[c.pack][0],'study/john3.json')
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
assert.deepEqual(c.schedule[1].refs[0].slice(1),['3JN/1',1,14,14])
for(const id of ['312','2625','40']){
 const linkFor=r=>scripture(['約翰三書 '+r,'3JN/1'],id)
 assert(linkFor('1:15').includes('/3JN.1.15.'))
 assert(linkFor('1:13–15').includes('/3JN.1.13-15.'))
 assert(linkFor('1:1–14').includes('/3JN.1.1-14.'))
 assert(!linkFor('1:16').includes('/3JN.1.16.'))
 assert(!linkFor('1:1–15').includes('/3JN.1.1-15.'))
}
for(const id of ['312','2625','40']){
 for(const [text,path,ref] of [['腓利門書 22 節','PHM/1','PHM.1.22'],['腓利門書 1–3 節','PHM/1','PHM.1.1-3'],['腓利門書 15–20 節','PHM/1','PHM.1.15-20'],['腓利門書 1–7、23–25 節','PHM/1','PHM.1.1-7%2C23-25'],['約翰二書 12','2JN/1','2JN.1.12']]){
  assert(scripture([text,path],id).includes('/'+ref+'.'))
 }
 assert(!scripture(['約翰二書 1','2JN/1'],id).includes('/2JN.1.1.'))
}
for(const day of [1300,1331,1362,1363,1371,1377,1399,1449].filter(n=>deep(all[n-1]))){
 selected=all[day-1].id
 assert(article().includes('註號'))
 act('versions:0')
 assert(dialog.innerHTML.includes('註號'))
}
selected=all[1279].id
assert(article().includes('/2625/ROM.1.3-4.'))
assert(!article().includes('/2625/ROM.1.4.'))
for(const id of ['312','40'])assert(article().includes('/'+id+'/ROM.1.4.'))
const shelf=volumeLibrary(c)
location.hash='#intro-1417';routing(true);assert.equal(selected,21417)
act('john3');assert.equal(lib,c.lib)
offline()
assert(dialog.innerHTML.includes('data-a="pin:72"')&&dialog.innerHTML.includes('下載約翰三書'))
for(const [i,d] of c.schedule.entries()){
 assert(shelf.includes('read:'+d.id+'"'))
 assert.equal(deep(d),i<rows.length)
 location.hash='#read-'+d.id;routing(true)
 const html=article()
 assert.equal(selected,d.id)
 assert(html.includes('read:'+all[d.day-2].id+'"')&&html.includes('read:'+all[d.day].id+'"'))
 if(d.id!==21417)assert(html.includes('read:21417"'))
 if(!deep(d)){assert(!d.studyFile);continue}
 const l=lesson(d.id)
 assert.equal(l.studyFile,c.slug)
 for(const k of ['name','no','day','segment','revision','title','minutes','kind','book','tags'])assert.equal(l[k],d[k],d.day+' '+k)
 assert.equal(JSON.stringify(l.refs),JSON.stringify(d.refs))
 assert.equal(d.localImage,l.image[0])
 assert(bookFiles[c.pack].includes('study/'+l.image[0]))
 assert(l.compareGroups.length&&l.compareRefs.length===l.compareGroups.length)
 assert(html.includes('bible/2625/3JN.'))
 for(const g of l.compareGroups){
  assert.equal(g.phrases.length,3)
  for(const id of ['312','2625','40']){
   const ref=g.versionRefs?.[id]||g.ref
   const path=g.path||'3JN/'+g.ref.split(':')[0]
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
console.log('PASS: john3',rows.length,'of',ids.length)
`,ctx)
