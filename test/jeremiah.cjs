// Jeremiah precedes and follows a group of psalms. Never mistake the plan for a complete pack.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000},setAttribute(){},showModal(){this.open=true},close(){this.open=false}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{replaceState:set,pushState:set},scrollY:0,scrollTo(){},innerHeight:800,requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const name of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+name+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext('bookFiles',ctx)
ctx.packs=paths.map(([file])=>JSON.parse(fs.readFileSync('docs/'+file,'utf8')))
for(const file of paths[36])assert(fs.statSync('docs/'+file).size>0,file)
vm.runInContext(`
data=packs.flat();loaded=true
const c=vols.find(v=>v.code==='JER'),rows=packs[36],seq=(n,k)=>Array.from({length:k-n+1},(_,i)=>i+n)
const ids=[20833,...seq(10833,10853),...seq(10864,10885)]
assert.deepEqual([c.slug,c.name,c.pack,c.steps,c.staged],['jeremiah','耶利米書',36,[56,58],true])
assert.equal(newPins.length+4,bookFiles.length)
assert.equal(new Set(bookFiles[36]).size,bookFiles[36].length)
assert.equal(bookFiles[36][0],'study/jeremiah.json')
assert.deepEqual(c.schedule,all.filter(d=>d.book===c.name))
assert.deepEqual(c.schedule.map(d=>d.day),[...seq(846,867),...seq(877,898)])
assert.deepEqual(c.schedule.map(d=>d.no),seq(1,44))
assert.deepEqual(c.schedule.map(d=>d.id),ids)
assert.deepEqual(c.schedule.filter(d=>d.kind==='書卷導論').map(d=>d.id),[20833])
assert.deepEqual(c.schedule.filter(d=>d.kind==='整合').map(d=>d.id),[10885])
assert.deepEqual(c.schedule[0].review,[847,897])
const lengths=[19,37,25,31,31,30,34,22,26,25,23,17,27,22,21,21,27,23,15,18,14,30,40,10,38,24,22,17,32,24,40,44,26,22,19,32,21,28,18,16,18,22,13,30,5,28,7,47,39,46,64,34]
const refs=c.schedule.flatMap(d=>d.refs)
assert.deepEqual(refs.flatMap(([label,path,a,b,len])=>{
 assert.equal(len,lengths[Number(path.split('/')[1])-1])
 assert.equal(label,a===1&&b===len?path.slice(4):path.slice(4)+':'+a+'–'+b)
 return seq(a,b).map(n=>path+'/'+n)
}),lengths.flatMap((n,i)=>seq(1,n).map(v=>'JER/'+(i+1)+'/'+v)))
assert.deepEqual(all.filter(d=>d.segment===57).map(d=>d.id),[...seq(10854,10860),30861,10863])
assert(rows.length>=1&&rows.length<=44&&rows[0].guide&&validBook(rows,36))
assert.deepEqual(c.items,c.schedule.slice(0,rows.length))
assert.deepEqual(c.items,bookLists[36])
assert(!stagedPack([],36)&&!stagedPack(packs[30],36)&&!stagedPack(rows,30))
assert(!validBook([...rows,rows[0]],36)&&!stagedPack([...rows,rows[0]],36))
for(let n=1;n<=rows.length;n++){
 const prefix=rows.slice(0,n)
 assert.equal(validBook(prefix,36),n===rows.length)
 assert.deepEqual(stagedPack(prefix,36),prefix)
}
for(const j of [0,1,8,16,21,22,43].filter(i=>i<rows.length)){
 for(const err of [{id:10854},{book:'耶利米哀歌'},{kind:'專題'}]){
  const bad=rows.map((a,i)=>i===j?{...a,...err}:a)
  assert(!validBook(bad,36)&&!stagedPack(bad,36))
 }
}
const shelf=volumeLibrary(c)
assert(shelf.includes('Day 846–867'))
assert.equal(shelf.includes('其他經文分段與手帳'),rows.length<44)
assert.equal(shelf.includes('全卷 · 已完成'),rows.length===44)
assert.equal(shelf.includes('穿插研讀 · Day 868–876'),rows.length>=23)
assert.equal(shelf.includes('Day 877–898'),rows.length>=23)
assert.equal(shelf.includes('read:10854"'),rows.length>=23)
assert(!shelf.includes('read:10832"'))
location.hash='#intro-833';routing(true);assert.equal(selected,20833)
act('jeremiah');assert.equal(lib,c.lib);assert.equal(location.hash,'#jeremiah')
offline()
assert(dialog.innerHTML.includes('data-a="pin:36"')&&dialog.innerHTML.includes('下載耶利米書'))
for(const d of c.schedule){
 location.hash='#read-'+d.id;routing(true)
 const html=article()
 assert.equal(selected,d.id)
 assert(html.includes('read:'+all[d.day-2].id+'"')&&html.includes('read:'+all[d.day].id+'"'))
 if(d.book!==c.name)continue
 assert(shelf.includes('read:'+d.id+'"'))
 assert.equal(deep(d),d.no<=rows.length)
 if(d.no!==1)assert(html.includes('重溫耶利米書導論')&&html.includes('read:20833"'))
 for(const [label,path] of d.refs)assert(html.includes(scripture([d.book+' '+label,path])))
 if(!deep(d)){assert(html.includes('分段研讀')&&!d.studyFile);continue}
 const a=lesson(d.id)
 for(const key of ['id','day','no','name','book','kind','segment','title','revision','minutes','studyFile','tags'])assert.equal(a[key],d[key],d.day+' '+key)
 assert.equal(a.studyFile,'jeremiah')
 assert.equal(JSON.stringify(a.refs),JSON.stringify(d.refs))
 assert.equal(d.localImage,a.image[0])
 assert.equal(bookFiles[36].filter(f=>f==='study/'+a.image[0]).length,1)
 assert(a.compareGroups.length&&a.compareGroups.length===a.compareRefs.length)
 assert(html.includes('bible/2625/JER.')&&html.includes('data-a="jeremiah"'))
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
for(const id of ids){
 prior.notes[id]={lines:['手帳'+id,'','','回應'],time:3}
 prior.stars[id]=true;prior.done[id]='2026-09-03'
}
prior.prizes=[219,224];prior.collected[224]='2026-11-30'
const restored=validate(prior)
for(const id of ids){
 assert(restored.stars[id]&&restored.done[id]==='2026-09-03')
 assert.deepEqual(restored.notes[id],{...prior.notes[id],mode:0})
}
assert.deepEqual(restored.prizes,[219,224]);assert.equal(restored.collected[224],'2026-11-30')
assert.deepEqual(validate(restored),restored)
console.log('PASS: Jeremiah '+rows.length+'/44, all 52 chapters, both visits, notes and pack boundaries')
`,ctx)
