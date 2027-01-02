// Keep saved readings and future plan entries usable while a pack is growing.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000},setAttribute(){},showModal(){this.open=true},close(){this.open=false}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{replaceState:set,pushState:set},scrollY:0,scrollTo(){},innerHeight:800,requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const name of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+name+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext('bookFiles',ctx)
ctx.packs=paths.map(([file])=>JSON.parse(fs.readFileSync('docs/'+file,'utf8')))
for(const file of paths[73])assert(fs.statSync('docs/'+file).size>0,file)
vm.runInContext(`
data=packs.flat();loaded=true
const c=vols.find(v=>v.slug==='revelation'),rows=packs[73],ids=[11419, 11420, 11421, 11422, 11423, 11424, 11425, 11426, 11427, 11428, 11429, 11430, 11431, 11432, 11433, 11434, 11444, 31445, 11447, 11448, 11449, 11450, 11451, 11452, 11453, 11454, 11455, 11456, 11457, 11458, 11459, 11460]
assert.equal(c.pack,73)
assert.equal(packs[72].at(-1).id,11418)
assert.deepEqual([...new Set(c.schedule.map(l=>l.segment))],[95,97])
assert.equal(c.schedule.at(-1).day,1460)
assert.equal(c.schedule.length,32)
assert(!stagedPack(packs[72],c.pack))
location.hash='#intro-1417';routing(true);assert.equal(selected,21417)
assert.equal(volume(by(21417)).pack,72)
assert.equal(volume(by(11419)).pack,73)
assert.deepEqual(c.schedule.slice(1).flatMap(d=>d.refs.map(r=>r[1])),['REV/1', 'REV/2', 'REV/2', 'REV/3', 'REV/3', 'REV/4', 'REV/5', 'REV/6', 'REV/7', 'REV/8', 'REV/9', 'REV/10', 'REV/11', 'REV/11', 'REV/12', 'REV/13', 'REV/14', 'REV/15', 'REV/16', 'REV/17', 'REV/18', 'REV/19', 'REV/19', 'REV/20', 'REV/21', 'REV/21', 'REV/22', 'REV/22'])
assert.equal(c.name,'啟示錄')
assert.equal(bookFiles[c.pack][0],'study/revelation.json')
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
assert.deepEqual(c.schedule[16].refs[0].slice(1),['REV/12',1,17,17])
for(const id of ['312','2625','40']){
 const linkFor=r=>scripture(['啟示錄 '+r,'REV/12'],id)
 assert(linkFor('12:18').includes('/REV.12.18.'))
 assert(linkFor('12:17–18').includes('/REV.12.17-18.'))
 assert(!linkFor('12:19').includes('/REV.12.19.'))
 assert(!linkFor('12:1–18').includes('/REV.12.1-18.'))
}
const revPair=c.schedule[17]
assert.equal(revPair.id,31445)
for(const id of revPair.parts){
 location.hash='#read-'+id;routing(true);assert.equal(selected,revPair.id)
 const v=initial()
 v.done[id]='2026-12-01';assert(!validate(v).done[revPair.id])
 for(const part of revPair.parts)v.done[part]='2026-12-03'
 assert.equal(validate(v).done[revPair.id],'2026-12-03')
}
const oldNotes=initial()
const [firstPart,secondPart]=revPair.parts
oldNotes.notes[firstPart]={lines:['海邊','','記念',''],time:11}
oldNotes.notes[secondPart]={lines:['地上','有耳可聽','記念','禱告'],time:12}
oldNotes.stars[secondPart]=true
oldNotes.last=firstPart
const restored=validate(oldNotes)
assert.equal(restored.notes[31445].time,12)
assert.deepEqual(restored.notes[31445].lines,['海邊'+String.fromCharCode(10,10)+'〔合讀筆記〕'+String.fromCharCode(10)+'地上','有耳可聽','記念','禱告'])
assert.equal(restored.last,31445)
assert(restored.stars[31445])
assert.deepEqual(validate(restored).notes,restored.notes)
const shelf=volumeLibrary(c)
location.hash='#intro-1419';routing(true);assert.equal(selected,11419)
act('revelation');assert.equal(lib,c.lib)
offline()
assert(dialog.innerHTML.includes('data-a="pin:73"')&&dialog.innerHTML.includes('下載啟示錄'))
for(const [i,d] of c.schedule.entries()){
 assert(shelf.includes('read:'+d.id+'"'))
 assert.equal(deep(d),i<rows.length)
 location.hash='#read-'+d.id;routing(true)
 const html=article()
 assert.equal(selected,d.id)
 assert(html.includes('read:'+all[d.day-2].id+'"')&&(d.day===all.length||html.includes('read:'+all[d.day].id+'"')))
 if(d.id!==11419)assert(html.includes('read:11419"'))
 if(!deep(d)){assert(!d.studyFile);continue}
 const l=lesson(d.id)
 assert.equal(l.studyFile,c.slug)
 for(const k of ['name','no','day','segment','revision','title','minutes','kind','book','tags'])assert.equal(l[k],d[k],d.day+' '+k)
 assert.equal(JSON.stringify(l.refs),JSON.stringify(d.refs))
 assert.equal(d.localImage,l.image[0])
 assert(bookFiles[c.pack].includes('study/'+l.image[0]))
 assert(l.compareGroups.length&&l.compareRefs.length===l.compareGroups.length)
 assert(html.includes('bible/2625/REV.'))
 for(const g of l.compareGroups){
  assert.equal(g.phrases.length,3)
  for(const id of ['312','2625','40']){
   const ref=g.versionRefs?.[id]||g.ref
   const path=g.path||'REV/'+g.ref.split(':')[0]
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
console.log('PASS: revelation',rows.length,'of',ids.length)
`,ctx)
