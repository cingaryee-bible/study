// One 2 Chronicles pack, two visits and one guide for all 36 chapters.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000},setAttribute(){},showModal(){this.open=true},close(){this.open=false}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{replaceState:set,pushState:set},scrollY:0,scrollTo(){},innerHeight:800,requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const name of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+name+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext('bookFiles',ctx)
ctx.packs=paths.map(([file])=>JSON.parse(fs.readFileSync('docs/'+file,'utf8')))
for(const files of paths.slice(30,34))for(const file of files)assert(fs.statSync('docs/'+file).size>0,file)
vm.runInContext(`
data=packs.flat();loaded=true
const [isa,mic,nam,c]=['ISA','MIC','NAM','2CH'].map(code=>vols.find(v=>v.code===code))
const seq=(n,k)=>Array.from({length:k-n+1},(_,i)=>i+n)
const rows=packs[33],ids=[20793,...seq(10793,10808),...seq(10819,10832)]
const lengths=[17,18,17,22,14,42,22,18,31,19,23,16,22,15,19,14,19,34,11,37,20,12,21,27,28,23,9,27,36,27,21,33,25,33,27,23]
const chapters=[[],[1],[2],[3,4],[5],[6],[7],[8,9],[10],[11,12],[13],[14],[15],[16],[17],[18],[19,20],[21],[22,23],[24],[25],[26],[27,28],[29],[30],[31],[32],[33],[34],[35],[36]]
assert.deepEqual([isa.pack,mic.pack,nam.pack,c.pack],[30,31,32,33])
assert.deepEqual(bookFiles.slice(30,34).map(a=>a[0]),['study/isaiah.json','study/micah.json','study/nahum.json','study/chronicles2.json'])
assert.equal(newPins.length+4,bookFiles.length)
assert.equal(new Set(bookFiles[33]).size,bookFiles[33].length)
assert.deepEqual(c.steps,[53,55])
assert.deepEqual(c.schedule,all.filter(d=>[53,55].includes(d.segment)))
assert.deepEqual(c.schedule,all.filter(d=>d.book==='歷代志下'))
assert.deepEqual(c.schedule.map(d=>d.day),[...seq(805,821),...seq(832,845)])
assert.deepEqual(c.schedule.map(d=>d.no),seq(1,31))
assert.deepEqual(c.schedule.map(d=>d.id),ids)
assert(c.schedule.every(d=>!d.parts))
assert.deepEqual(c.schedule.map(d=>d.refs),chapters.map(part=>part.map(n=>[String(n),'2CH/'+n,1,lengths[n-1],lengths[n-1]])))
assert.equal(c.schedule.flatMap(d=>d.refs).reduce((sum,r)=>sum+r[3]-r[2]+1,0),822)
assert.deepEqual(c.schedule.filter(d=>d.kind==='書卷導論').map(d=>d.id),[20793])
assert.deepEqual(mainReadings[c.name],ids.slice(1))
assert.deepEqual(all.filter(d=>d.segment===54).map(d=>d.id),seq(10809,10818))
assert.equal(all[803].id,30791)
assert.deepEqual(all[803].parts,[10791,10792])
assert.equal(all[845].id,20833)
assert(isa.items.length>=35&&isa.items[34].day===804)
assert.deepEqual(mic.items,mic.schedule)
assert.deepEqual(nam.items,nam.schedule)
assert(rows.length>=1&&rows.length<=31&&rows[0].guide&&validBook(rows,33))
assert.deepEqual(c.items,c.schedule.slice(0,rows.length))
assert.deepEqual(c.items,bookLists[33])
assert(!stagedPack([],33)&&!stagedPack(packs[30],33)&&!stagedPack(rows,30))
assert(!validBook([...rows,rows[0]],33)&&!stagedPack([...rows,rows[0]],33))
for(let n=1;n<=rows.length;n++){
 const prefix=rows.slice(0,n)
 assert.equal(validBook(prefix,33),n===rows.length)
 assert.deepEqual(stagedPack(prefix,33),prefix)
}
for(const j of [0,1,16,17,30].filter(i=>i<rows.length)){
 for(const err of [{id:10809},{book:'歷代志上'},{kind:'整合'}]){
  const bad=rows.map((a,i)=>i===j?{...a,...err}:a)
  assert(!validBook(bad,33)&&!stagedPack(bad,33))
 }
}
const shelf=volumeLibrary(c)
assert(shelf.includes('Day 805–821 · 代下1–20'))
assert.equal(shelf.includes('其他經文分段與手帳'),rows.length<31)
assert.equal(shelf.includes('全卷 · 已完成'),rows.length===31)
assert.equal(shelf.includes('穿插研讀 · Day 822–831'),rows.length>=18)
assert.equal(shelf.includes('Day 832–845 · 代下21–36'),rows.length>=18)
assert.equal(shelf.includes('read:10809"'),rows.length>=18)
assert(!shelf.includes('read:10814"')&&!shelf.includes('read:30791"')&&!shelf.includes('read:20833"'))
location.hash='#intro-793';routing(true);assert.equal(selected,20793)
act('chronicles2');assert.equal(lib,c.lib);assert.equal(location.hash,'#chronicles2')
offline()
assert(dialog.innerHTML.includes('data-a="pin:33"')&&dialog.innerHTML.includes('下載歷代志下'))
for(const d of all.slice(803,846)){
 location.hash='#read-'+d.id;routing(true)
 const html=article()
 assert.equal(selected,d.id)
 assert(html.includes('read:'+all[d.day-2].id+'"')&&html.includes('read:'+all[d.day].id+'"'))
 if(d.book!==c.name)continue
 assert(shelf.includes('read:'+d.id+'"'))
 assert.equal(deep(d),d.no<=rows.length)
 if(d.no!==1)assert(html.includes('重溫歷代志下導論')&&html.includes('read:20793"'))
 for(const [label,path] of d.refs)assert(html.includes(scripture([d.book+' '+label,path])))
 if(!deep(d)){assert(html.includes('分段研讀')&&!d.studyFile);continue}
 const a=lesson(d.id)
 for(const key of ['id','day','no','name','book','kind','segment','title','revision','minutes','studyFile','tags'])assert.equal(a[key],d[key],d.day+' '+key)
 assert.equal(a.studyFile,'chronicles2')
 assert.equal(JSON.stringify(a.refs),JSON.stringify(d.refs))
 assert.equal(d.localImage,a.image[0])
 assert.equal(bookFiles[33].filter(f=>f==='study/'+a.image[0]).length,1)
 assert(a.compareGroups.length&&a.compareGroups.length===a.compareRefs.length)
 assert(html.includes('bible/2625/2CH.')&&html.includes('data-a="chronicles2"'))
 assert(a.sources.every(([label,url],i)=>url.startsWith('https://')&&html.includes('data-a="ref:'+(i+1)+'"')))
 const text=a.devotion.slice(1).join('').replace(/\\s/g,'')
 assert(text.includes('我們')&&text.length>=250&&text.length<=350)
 if(d.refs.length){
  assert.equal(a.readings.length,d.refs.length)
  for(const [i,[name,path]] of d.refs.entries()){
   assert.equal(a.readings[i][0],d.book+' '+name)
   assert.equal(a.readings[i][1],path)
  }
  assert(a.observe&&a.sections.length>=2&&a.study.length>=3&&a.questions.length===2)
 }
}
const prior=initial()
prior.prizes=[208,210];prior.collected[208]='2026-09-02'
prior.done[10791]='2026-09-01';prior.stars[10792]=true
prior.notes[10791]={lines:['使者','','','禱告'],time:1}
prior.notes[10792]={lines:['庫房','','',''],time:2}
for(const id of [20793,10793,10808,10809,10818,10819,10832]){
 prior.notes[id]={lines:['手帳'+id,'','','回應'],time:3}
 prior.stars[id]=true;prior.done[id]='2026-09-03'
}
assert(!validate(prior).done[30791])
prior.done[10792]='2026-09-02'
const restored=validate(prior)
assert(restored.stars[30791]&&restored.done[30791]==='2026-09-02')
assert(restored.notes[30791].lines[0].includes('使者')&&restored.notes[30791].lines[0].includes('庫房'))
for(const id of [20793,10793,10808,10809,10818,10819,10832]){
 assert(restored.stars[id]&&restored.done[id]==='2026-09-03')
 assert.deepEqual(restored.notes[id],{...prior.notes[id],mode:0})
}
assert.deepEqual(restored.prizes,[208,210]);assert.equal(restored.collected[208],'2026-09-02')
assert.deepEqual(validate(restored),restored)
console.log('PASS: 2 Chronicles '+rows.length+'/31, all 822 verses, both visits, old notes, shelf and download boundaries')

`,ctx)
