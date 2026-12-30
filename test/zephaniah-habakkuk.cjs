// One timeline, distinct introductions, packs and book stamps. Test pending cards as well as finished studies.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000},setAttribute(){},showModal(){this.open=true},close(){this.open=false}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{replaceState:set,pushState:set},scrollY:0,scrollTo(){},innerHeight:800,requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const name of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+name+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext('bookFiles',ctx)
ctx.packs=paths.map(([file])=>JSON.parse(fs.readFileSync('docs/'+file,'utf8')))
for(const files of paths.slice(33,36))for(const file of files)assert(fs.statSync('docs/'+file).size>0,file)
vm.runInContext(`
data=packs.flat();loaded=true
{
const registered=['ZEP','HAB']
const shared=[
 ['zephaniah','西番雅書','ZEP','番',822,10809,809,34,[18,15,20]],
 ['habakkuk','哈巴谷書','HAB','哈',827,10814,814,35,[17,20,19]]
]
const ids=(n,k)=>Array.from({length:k},(_,i)=>n+i)
const seg54=all.filter(d=>d.segment===54)
assert.deepEqual(seg54.map(d=>d.day),ids(822,10))
assert.deepEqual(seg54.map(d=>d.id),ids(10809,10))
assert(seg54.every(d=>!d.parts))
assert.deepEqual([all[820].id,all[831].id],[10808,10819])
assert.deepEqual([all[820].segment,all[831].segment],[53,55])
const c=vols.find(v=>v.code==='2CH')
assert.equal(c.pack,33)
assert(c.items.length>=17&&c.items[16].day===821)
assert.equal(deep(all[831]),c.items.length>=18)
assert.deepEqual(vols.filter(v=>v.steps.includes(54)).map(v=>v.code),registered)
assert.equal(newPins.length+4,bookFiles.length)
assert.equal(bookLists.length,bookFiles.length)
const lengths=[]
for(const [slug,name,code,abbr,start,id,alias,slot,lens] of shared){
 const on=registered.includes(code)
 const v=vols.find(v=>v.code===code)
 const batch=all.filter(d=>d.book===name)
 const expected=ids(id,5),other=seg54.filter(d=>d.book!==name)
 assert.deepEqual(batch.map(d=>d.id),expected)
 assert.deepEqual(batch.map(d=>d.day),ids(start,5))
 assert.deepEqual(batch.map(d=>d.no),ids(1,5))
 assert.deepEqual(batch.map(d=>d.kind),['書卷導論','經文','經文','經文','整合'])
 assert.deepEqual(batch.map(d=>d.refs),[[],...lens.map((n,j)=>[[String(j+1),code+'/'+(j+1),1,n,n]]),[]])
 assert.equal(batch.flatMap(d=>d.refs).reduce((s,r)=>s+r[3]-r[2]+1,0),code==='ZEP'?53:56)
 for(const d of [batch[0],batch[4]])assert.deepEqual(d.review,[start+1,start+3])
 assert.deepEqual(mainReadings[name],ids(id+1,3))
 assert.equal(firstBooks.get(name),batch[0])
 assert.equal(route.legacyIntro[alias],start)
 location.hash='#intro-'+alias;routing(true)
 assert.equal(selected,id);assert.equal(location.hash,'#read-'+id)
 assert.equal(!!v,on)
 assert.equal(introLink(batch[0]).includes(on?'完整導論':'簡明導論'),true)
 const rows=on?packs[slot]:[]
 lengths.push(rows.length)
 if(!on){
  assert(!bookFiles.some(files=>files.includes('study/'+slug+'.json')))
  assert(!volLinks().includes('data-a="'+slug+'"'))
 }else{
  assert(v.staged&&v.slug===slug&&v.name===name&&v.abbr===abbr&&v.pack===slot)
  assert.deepEqual(v.steps,[54]);assert.deepEqual(v.schedule,batch)
  assert(rows.length>=1&&rows.length<=5&&rows[0].guide)
  assert.deepEqual(v.items,batch.slice(0,rows.length))
  assert.deepEqual(bookLists[slot],v.items)
  assert.equal(bookFiles[slot][0],'study/'+slug+'.json')
  assert.equal(new Set(bookFiles[slot]).size,bookFiles[slot].length)
  assert.equal(bookFiles[slot].filter(f=>f.endsWith('.json')).length,1)
  assert(validBook(rows,slot)&&validBook(unpack(rows),slot))
  assert(!stagedPack([],slot)&&!stagedPack(packs[33],slot)&&!stagedPack(rows,33))
  if(registered.length===2){
   const peer=slot===34?35:34
   assert(!stagedPack(packs[peer],slot)&&!validBook(packs[peer],slot))
  }
  for(let k=1;k<=rows.length;k++){
   const part=rows.slice(0,k)
   assert.equal(validBook(part,slot),k===rows.length)
   assert.deepEqual(stagedPack(part,slot),part)
  }
  for(const bad of [rows.slice(1),[...rows,rows[0]],rows.map((l,i)=>i?l:other[0])]){
   assert(!validBook(bad,slot)&&!stagedPack(bad,slot))
  }
  for(const j of rows.keys())for(const change of [{id:other[j].id},{book:other[j].book},{kind:'錯置'}]){
   const bad=rows.map((a,i)=>i===j?{...a,...change}:a)
   assert(!validBook(bad,slot)&&!stagedPack(bad,slot))
  }
  // A later download can already have more days than this version of the route.
  assert.deepEqual(stagedPack(batch,slot),v.items)
  const shelf=volumeLibrary(v)
  assert(shelf.includes('Day '+start+'–'+(start+4)+' · '+name))
  assert(!shelf.includes('Day 822–831')&&!shelf.includes('穿插研讀'))
  for(const d of batch.concat(other))assert.equal(shelf.includes('read:'+d.id+'"'),d.book===name)
  assert.equal(shelf.includes('其他經文分段與手帳'),rows.length<5)
  assert.equal(shelf.includes('全卷 · 已完成'),rows.length===5)
  act(slug);assert.equal(lib,v.lib);assert.equal(location.hash,'#'+slug)
  offline()
  assert(dialog.innerHTML.includes('data-a="pin:'+slot+'"')&&dialog.innerHTML.includes('下載'+name))
 }
 for(const [j,d] of batch.entries()){
  location.hash='#read-'+d.id;routing(true)
  assert.equal(selected,d.id)
  const html=article()
  assert(html.includes('read:'+all[d.day-2].id+'"')&&html.includes('read:'+all[d.day].id+'"'))
  assert.equal(deep(d),j<rows.length)
  if(j)assert(html.includes('重溫'+name+'導論')&&html.includes('read:'+id+'"'))
  assert(!html.includes('重溫'+other[0].book+'導論'))
  for(const [label,path] of d.refs)assert(html.includes(scripture([name+' '+label,path])))
  if(!deep(d)){
   assert(!d.studyFile&&html.includes('分段研讀')&&lesson(d.id)===d)
   if(!j)assert(html.includes('簡明導論')&&html.includes(d.prompt))
   if(j===4)for(const n of ids(id+1,3))assert(html.includes('read:'+n+'"'))
   continue
  }
  const a=lesson(d.id)
  for(const key of ['id','day','no','book','name','kind','segment','title','revision','minutes','studyFile','tags'])assert.equal(a[key],d[key],d.day+' '+key)
  for(const key of ['review','refs'])assert.equal(JSON.stringify(a[key]),JSON.stringify(d[key]))
  assert.equal(a.studyFile,slug)
  assert.equal(d.localImage,a.image[0])
  assert(bookFiles[slot].includes('study/'+a.image[0]))
  assert(a.compareGroups.length&&a.compareGroups.length===a.compareRefs.length)
  assert(html.includes('bible/2625/'+code+'.')&&html.includes('data-a="'+slug+'"'))
  assert(a.sources.every(([label,url],i)=>url.startsWith('https://')&&html.includes('data-a="ref:'+(i+1)+'"')))
  const text=a.devotion.slice(1).join('').replace(/\\s/g,'')
  assert(text.includes('我們')&&text.length>=250&&text.length<=350)
  if(!j){assert(a.guide.sample&&a.guide.research);continue}
  assert(!a.guide&&a.readings.length&&a.sections.length>=2&&a.study.length>=3&&a.questions.length===2)
  if(j<4){
   assert(a.observe)
   assert.equal(JSON.stringify(a.readings),JSON.stringify([[name+' '+j,code+'/'+j]]))
  }
 }
}
if(registered.length===2)assert.equal(lengths[0],5)
if(c.items.length>=18)assert.deepEqual(lengths,[5,5])
for(const d of [all[820],all[831]]){
 location.hash='#read-'+d.id;routing(true)
 const html=article()
 assert(html.includes('重溫歷代志下導論')&&html.includes('read:20793"'))
 assert(html.includes('read:'+all[d.day-2].id+'"')&&html.includes('read:'+all[d.day].id+'"'))
}
const prior=initial(),keys=[10797,10798,...ids(10808,12)]
prior.prizes=[208,210,219];prior.collected[219]='2026-09-02'
for(const id of keys){
 prior.notes[id]={lines:['舊頁'+id,'','','回應'+id],time:id}
 prior.stars[id]=true;prior.done[id]='2026-09-03'
}
const restored=validate(prior)
for(const id of keys){
 assert(restored.stars[id]&&restored.done[id]==='2026-09-03')
 assert.deepEqual(restored.notes[id],{...prior.notes[id],mode:0})
}
assert.deepEqual(restored.prizes,[208,210,219])
assert.equal(restored.collected[219],'2026-09-02')
assert.deepEqual(validate(restored),restored)
// Reading the two introductions and both reviews must not award either book.
state=initial()
for(const id of [10809,10813,10814,10818])state.done[id]=today
unlock()
const [z,h]=shared.map(([,name])=>bookId(name))
assert(!got(z)&&!got(h)&&z!==h)
for(const id of [10812,10810,10816,10817])state.done[id]=today
unlock();assert(!got(z)&&!got(h))
state.done[10811]=today;unlock();assert(got(z)&&!got(h))
state.done[10815]=today;unlock();assert(got(z)&&got(h))
console.log('PASS: Zephaniah '+lengths[0]+'/5 and Habakkuk '+lengths[1]+'/5, original 10 keys, 109 verses, separate packs, shelves and book awards')
}
`,ctx)
