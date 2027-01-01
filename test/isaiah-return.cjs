// Isaiah returns in segment 52. Protect every real prefix, future reading cards and old keys.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000},setAttribute(){},showModal(){this.open=true},close(){this.open=false}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{replaceState:set,pushState:set},scrollY:0,scrollTo(){},innerHeight:800,requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const name of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+name+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext('bookFiles',ctx)
ctx.packs=paths.map(([file])=>JSON.parse(fs.readFileSync('docs/'+file,'utf8')))
for(const files of paths.slice(30,33))for(const file of files)assert(fs.statSync('docs/'+file).size>0,file)
vm.runInContext(`
data=packs.flat();loaded=true
const [isa,mic,nam]=['ISA','MIC','NAM'].map(code=>vols.find(v=>v.code===code))
const rows=packs[30],block=isa.schedule.slice(21,35)
const ids=[10777,10778,10779,10780,10781,10782,10783,10784,10785,10786,30787,10789,10790,30791]
const lengths=[23,12,21,13,29,24,33,9,20,24,17,10,22,38,22,8]
assert.deepEqual([isa.pack,mic.pack,nam.pack],[30,31,32])
assert.deepEqual(isa.steps,[49,52,63,65])
assert.deepEqual([isa.schedule.length,isa.schedule[0].id,isa.schedule[20].id],[60,20731,10750])
assert.equal(isa.schedule[35].day,964)
assert.deepEqual(isa.schedule.slice(0,21).map(x=>x.day),Array.from({length:21},(_,k)=>745+k))
assert.deepEqual(block,all.filter(d=>d.segment===52))
assert.deepEqual(block.map(d=>d.id),ids)
assert.deepEqual(block.map(d=>d.day),ids.map((_,k)=>791+k))
assert.deepEqual(block.map(d=>d.no),ids.map((_,k)=>22+k))
assert.deepEqual(block.flatMap(d=>d.parts||[]),[10787,10788,10791,10792])
assert.deepEqual(block[10].parts,[10787,10788])
assert.deepEqual(block[13].parts,[10791,10792])
assert.deepEqual(block.flatMap(d=>d.refs),lengths.map((n,k)=>[String(24+k),'ISA/'+(24+k),1,n,n]))
assert.equal(block.reduce((n,d)=>n+d.refs.reduce((k,r)=>k+r[3]-r[2]+1,0),0),325)
assert.equal(all[804].id,20793)
assert.equal(all[804].book,'歷代志下')
assert.equal(mic.items.length,7)
assert.deepEqual(mic.items,mic.schedule)
assert.deepEqual(nam.items,nam.schedule.slice(0,packs[32].length))
if(rows.length>21)assert.deepEqual(nam.items,nam.schedule)
assert.deepEqual(isa.items,isa.schedule.slice(0,rows.length))
assert.deepEqual(bookLists[30],isa.items)
assert.equal(bookFiles[30][0],'study/isaiah.json')
assert.equal(new Set(bookFiles[30]).size,bookFiles[30].length)
assert(rows.length>=21&&rows.length<=60&&validBook(rows,30))
assert(!stagedPack(packs[31],30)&&!stagedPack(packs[32],30))
assert(!validBook([...rows,rows.at(-1)],30)&&!stagedPack([...rows,rows.at(-1)],30))
for(let n=1;n<=rows.length;n++){
 const prefix=rows.slice(0,n)
 assert.equal(validBook(prefix,30),n===rows.length)
 assert.deepEqual(stagedPack(prefix,30),prefix)
}
for(const j of [20,21,31,34].filter(j=>j<rows.length)){
 for(const err of [{id:10776},{book:'那鴻書'},{kind:'書卷導論'}]){
  const bad=rows.map((a,k)=>k===j?{...a,...err}:a)
  assert(!validBook(bad,30)&&!stagedPack(bad,30))
 }
}
const shelf=volumeLibrary(isa)
assert.equal(shelf.includes('其他經文分段與手帳'),rows.length<60)
assert.equal(shelf.includes('全卷 · 已完成'),rows.length===60)
if(rows.length>=22){
 for(const [day,a,b] of [[766,766,779],[780,780,790]]){
  assert(shelf.includes('read:'+all[day-1].id+'"'))
  assert(shelf.includes('穿插研讀 · Day '+a+'–'+b))
 }
 assert(shelf.includes('Day 791–804'))
}
assert(!volumeLibrary(mic).includes('read:10777"')&&!volumeLibrary(nam).includes('read:10777"'))
location.hash='#intro-731';routing(true);assert.equal(selected,20731)
act('isaiah');assert.equal(lib,isa.lib);assert.equal(location.hash,'#isaiah')
offline()
assert(dialog.innerHTML.includes('data-a="pin:30"')&&dialog.innerHTML.includes('下載以賽亞書'))
for(const d of [all[789],...block,all[804]]){
 for(const old of [d.id,...(d.parts||[])]){
  location.hash='#read-'+old;routing(true)
  assert.equal(selected,d.id);assert.equal(location.hash,'#read-'+d.id)
  assert.equal(lesson(old),lesson(d.id))
 }
 const html=article()
 assert(html.includes('read:'+all[d.day-2].id+'"')&&html.includes('read:'+all[d.day].id+'"'))
 if(d.segment!==52)continue
 assert(shelf.includes('read:'+d.id+'"'))
 assert(html.includes('重溫以賽亞書導論')&&html.includes('read:20731"'))
 assert.equal(deep(d),d.no<=rows.length)
 for(const [label,path] of d.refs)assert(html.includes(scripture([d.book+' '+label,path])))
 if(!deep(d)){assert(html.includes('分段研讀')&&!d.studyFile);continue}
 const a=lesson(d.id)
 for(const key of ['day','no','id','name','book','kind','segment','studyFile','title','minutes','revision','tags'])assert.equal(a[key],d[key],d.day+' '+key)
 assert.equal(a.studyFile,'isaiah')
 assert.equal(JSON.stringify(a.parts),JSON.stringify(d.parts))
 assert.equal(JSON.stringify(a.refs),JSON.stringify(d.refs))
 assert.equal(d.localImage,a.image[0])
 assert.equal(bookFiles[30].filter(f=>f==='study/'+d.localImage).length,1)
}
for(const {id,parts:[a,b]} of block.filter(d=>d.parts)){
 const old=initial()
 old.prizes=[208,210];old.collected[208]='2026-02-02'
 old.done[a]='2026-03-01';old.stars[b]=true
 old.notes[a]={lines:['第一章','','','原禱告'],time:1}
 old.notes[b]={lines:['第二章','','','另一禱告'],time:2}
 old.base=b;old.last=a
 const half=validate(old)
 assert(!half.done[id]&&half.done[a]===old.done[a]&&half.stars[id])
 old.done[b]='2026-03-02'
 const full=validate(old)
 assert.equal(full.done[id],old.done[b])
 assert(!full.done[a]&&!full.done[b])
 for(const v of [half,full]){
  assert.equal(v.base,id);assert.equal(v.last,id)
  assert(v.stars[id]&&!v.stars[a]&&!v.stars[b])
  assert(!v.notes[a]&&!v.notes[b]&&v.notes[id].time===2)
  assert(v.notes[id].lines[0].includes('第一章')&&v.notes[id].lines[0].includes('第二章'))
  assert(v.notes[id].lines[3].includes('原禱告')&&v.notes[id].lines[3].includes('另一禱告'))
  assert.deepEqual(v.prizes,[208,210]);assert.equal(v.collected[208],'2026-02-02')
  assert.deepEqual(validate(v),v)
 }
}
console.log('PASS: Isaiah '+rows.length+'/60, 24–39 chapter boundaries, paired notes and prayers, old download, handovers')
`,ctx)
