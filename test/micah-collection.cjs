// Real application startup, with isolated journal storage and actual local book files.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync('docs/'+f,'utf8')
const checks=[
 [215,'surveyorcat',30766,782,'micah-rope.jpg','12.181.219',554338,'2.4-5','2.2','לְךָ'],
 [216,'scantephah',10770,784,'micah-granary.jpg','11.150.3',555954,'6.10','6.11','רֶשַׁע'],
]
const key='my-study-journal.beta.1'
async function launch(journal,hash='#bag'){
 const writes=[],storage=new Map([[key,JSON.stringify(journal)]])
 const location={hash},set=(_,__,s)=>location.hash=s
 const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},showModal(){this.open=true},close(){this.open=false},style:{setProperty(){}},classList:{toggle(){},remove(){}},setAttribute(){},documentElement:{scrollHeight:8000}}
 const ctx=vm.createContext({document:node,window:node,history:{pushState:set,replaceState:set},location,scrollTo(){},scrollY:0,innerHeight:800,requestAnimationFrame:f=>f(),
  localStorage:{getItem:k=>storage.get(k)||null,setItem(k,v){storage.set(k,v);if(k===key)writes.push(JSON.parse(v))}},
  navigator:{},watchJournalUpdates:()=>({apply(){}}),fetch:async file=>({ok:true,json:async()=>JSON.parse(read(file))}),
  assert,console,setTimeout,clearTimeout,checks})
 for(const f of ['art','plan','route','cloud','app'])vm.runInContext(read(f+'.js').replace(/\ninit\(\)\s*$/,''),ctx)
 const run=s=>vm.runInContext(s,ctx)
 await run('init()')
 assert(run('loaded&&validBook(data.filter(a=>a.book==="彌迦書"),31)'))
 assert(writes.length)
 return {run,writes,saved:()=>JSON.parse(storage.get(key))}
}
async function main(){
 const {run}=await launch({})
 run(`
 assert.equal(companionIds.surveyorcat,215)
 assert.equal(trailCompanion(by(30766)),undefined)
 for(const [i,kind,n,day,file,no,met,ref,parallel,word] of checks){
  state=initial()
  const r=rewards[i],notes=notesFor(i)
  assert.equal(!!r[4],i===215)
  assert.equal(r[2],kind);assert.equal(rewards.filter(x=>x[2]===kind).length,1)
  const unitIds=i===215?[20765,10765,30766,30768,10770,10771,10772]:[n]
  assert.deepEqual(needed(r),unitIds);assert.deepEqual(missing(r),unitIds)
  assert.equal(dayOf(n),day);assert.equal(by(n).segment,51)
  assert(deep(by(n))&&lesson(n).book==='彌迦書')
  assert.equal(notes.length,1)
  const [title,ids,k,passage,path,q,body,ask,sources]=notes[0]
  assert.deepEqual(ids,[n]);assert(lesson(n).refs.some(([,p])=>p===path))
  assert.equal(exhibits[k][0],file)
  assert.equal(bookFiles[31].filter(f=>f==='study/'+file).length,1)
  assert(!bookFiles[30].includes('study/'+file))
  assert(sources.length>=5&&sources.every(([label,url])=>label&&url.startsWith('https://')))
  const prior=JSON.stringify(state)
  selected=n;page='read';cat=0
  assert(!articleGuides(n).includes(asGuide(i))&&!article().includes(asGuide(i)))
  assert(guideShelf().includes(i===215?'讀後開啟 · 已讀 0 / 7 篇':'讀後開啟 · 第 '+day+' 日'))
  assert(drawGift(i).includes(' silhouette')&&!guideShelf().includes(q))
  for(const open of [gift,knowledge]){
   open(i)
   const html=dialog.innerHTML
   assert(html.includes('怎樣收藏')&&html.includes('read:'+n+'"')&&html.includes('>'+day+'</b>'))
   for(const content of [q,title,word,file,'field-guide'])assert(!html.includes(content),content)
  }
  assert.equal(JSON.stringify(state),prior)
  state.done[n]='2026-09-10'
  if(i===215){
   assert.deepEqual(unlock(),[])
   for(const id of [20765,10765,30768,10770,10771])state.done[id]='2026-09-09'
   assert.deepEqual(unlock(),[45,216]);assert(!got(i))
   state.done[10772]='2026-09-10'
  }
  assert.deepEqual(unlock(),[i]);assert.deepEqual(unlock(),[])
  assert.equal(dateOf(i),'2026-09-10');assert.deepEqual(missing(r),[])
  assert(!drawGift(i).includes(' silhouette')&&article().includes(asGuide(i)))
  assert(!articleGuides(20765).includes(asGuide(i)))
  for(const from of ['read','bag']){
   page=from;knowledge(i)
   const html=dialog.innerHTML
   for(const part of [q,body,ask,word,no,'CC0','館藏對照','插畫演繹','study/'+file,'/search/'+met,
      '/312/MIC.'+ref+'.CSBT','/312/MIC.'+parallel+'.CSBT','https://creativecommons.org/publicdomain/zero/1.0/',
      from==='read'?'返回原文':'相關研讀'])assert(html.includes(part),part)
   assert(!html.includes('怎樣收藏')&&!/undefined|NaN|object Object/.test(html))
  }
  delete state.done[n];assert.deepEqual(unlock(),[]);assert(got(i))
  state.done[n]='2026-11-01';assert.deepEqual(unlock(),[]);assert.equal(dateOf(i),'2026-09-10')
  if(i===215){
   for(const d of all.filter(d=>d.book==='彌迦書'))assert.equal(trailCompanion(d),215)
   for(const d of all.filter(d=>d.book==='那鴻書'))assert.notEqual(trailCompanion(d),215)
   for(const d of all.slice(0,782))if(!done(d.id))state.done[d.id]='2026-09-01'
   for(const id of [30768,10770,10771,10772])delete state.done[id]
   assert.equal(focus().day,783)
   assert(itinerary().includes('pals/surveyorcat.webp')&&itinerary().includes('learn:215-0'))
   state.done[10731]='2026-09-02';unlock();assert.equal(trailCompanion(by(10777)),210)
  }
 }
 `)
 for(const [i,,,,file] of checks){
  const img=fs.readFileSync('docs/study/'+file)
  assert.equal(img.readUInt16BE(0),0xffd8)
  assert.equal(img.readUInt16BE(img.length-2),0xffd9)
 }
 // A completed old reading card can predate both the article and its reward.
 const old={v:1,stars:{10767:true},prizes:[208,210,214],collected:{208:'2026-03-03',210:'2026-05-01',214:'2026-06-01'},
  notes:{10766:{lines:['甲','','禱告',''],time:2},10767:{lines:['乙','','',''],time:3}},skip:[],done:{10766:'2026-06-08'}}
 for(const id of [10766,10767]){
  const partial=await launch({...old,done:{[id]:'2026-06-08'}})
  assert(!partial.run('got(215)||done(30766)'));assert.deepEqual(partial.saved().prizes,old.prizes)
 }
 old.done[10767]='2026-06-12'
 const pair=await launch(old)
 assert(!pair.run('got(215)')&&pair.run('done(30766)'))
 for(const id of [20765,10765,30768,10771,10772])old.done[id]='2026-06-08'
 const expected=[...old.prizes,45,215]
 if(checks.length>1){
  const separate=await launch({...old,done:{10770:'2026-06-15'}})
  assert(separate.run('got(216)&&!got(215)'))
  old.done[10770]='2026-06-15';expected.push(216)
 }
 const restored=await launch(old,'#read-10767')
 assert(restored.run('selected===30766&&location.hash==="#read-30766"'))
 assert.deepEqual(restored.writes[0].prizes,expected)
 let copy=restored.saved()
 for(let round=0;round<2;round++){
  const reopened=await launch(copy)
  assert(reopened.run('!unlock().length'))
  copy=reopened.saved()
  assert.deepEqual(copy.prizes,expected)
  for(const [i,d] of Object.entries(old.collected))assert.equal(copy.collected[i],d)
  assert.equal(copy.collected[215],'2026-06-15')
  if(checks.length>1)assert.equal(copy.collected[216],'2026-06-15')
  assert(copy.stars[30766]&&copy.notes[30766].lines[0].includes('甲')&&copy.notes[30766].lines[0].includes('乙'))
  assert.equal(copy.notes[30766].lines[2],'禱告')
 }
 console.log('PASS: Micah collectibles '+checks.map(c=>c[0]).join(', ')+', locked previews, dated upgrades and two cold starts')
}
main().catch(e=>{console.error(e);process.exitCode=1})
