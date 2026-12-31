// Use the regular init(), local articles and isolated journal storage.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync('docs/'+f,'utf8')
const key='my-study-journal.beta.1'
async function launch(journal,hash='#bag'){
 const writes=[],storage=new Map([[key,JSON.stringify(journal)]])
 const location={hash},set=(_,__,s)=>location.hash=s
 const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},showModal(){this.open=true},close(){this.open=false},style:{setProperty(){}},classList:{toggle(){},remove(){}},setAttribute(){},documentElement:{scrollHeight:8000}}
 const ctx=vm.createContext({document:node,window:node,history:{pushState:set,replaceState:set},location,scrollTo(){},scrollY:0,innerHeight:800,requestAnimationFrame:f=>f(),
  localStorage:{getItem:k=>storage.get(k)||null,setItem(k,v){storage.set(k,v);if(k===key)writes.push(JSON.parse(v))}},
  navigator:{},watchJournalUpdates:()=>({apply(){}}),fetch:async file=>({ok:true,json:async()=>JSON.parse(read(file))}),
  assert,console,setTimeout,clearTimeout})
 for(const f of ['art','plan','route','cloud','app'])vm.runInContext(read(f+'.js').replace(/\ninit\(\)\s*$/,''),ctx)
 const run=s=>vm.runInContext(s,ctx)
 await run('init()')
 assert(run('loaded&&validBook(data.filter(a=>a.book==="西番雅書"),34)&&deep(by(10810))&&deep(by(10811))'))
 assert(writes.length)
 return {run,writes,saved:()=>JSON.parse(storage.get(key))}
}
async function main(){
 const {run}=await launch({})
 const miriam=run('rewards.findIndex(r=>r[2]==="timbrel")')
 assert(miriam>0&&miriam<210)
 run(`
 const i=220,a=10810,b=10811,r=rewards[i],older=rewards.findIndex(x=>x[2]==='timbrel')
 assert.equal(rewards[210][2],'troughcat');assert.equal(rewards[217][2],'brickmould')
 assert.equal(r[2],'stonesill');assert.equal(r[0],'刻花的石門檻');assert(!r[4])
 assert.equal(rewards.filter(x=>x[2]===r[2]).length,1)
 assert.deepEqual(needed(rewards[older]),[10171])
 assert.deepEqual(notesFor(older)[0][1],[10171,10180])
 assert.equal(notesFor(older)[0][5],'手鼓一定是圓的嗎？')
 assert.equal(rewards[218][2],'framedrum');assert.equal(rewards[219][2],'palmscat')
 assert.deepEqual(needed(rewards[218]),[10777,10783])
 assert.deepEqual(needed(rewards[219]),[20793,10793,10794,10795,10796,10797,10798])
 assert(postReadingKinds.has('stonesill'))
 assert.deepEqual(needed(r),[a,b]);assert.deepEqual(missing(r),[a,b])
 for(const [id,day,ch,end] of [[a,823,1,18],[b,824,2,15]]){
  assert.equal(by(id).day,day);assert.equal(by(id).segment,54)
  assert.equal(lesson(id).studyFile,'zephaniah')
  assert.equal(JSON.stringify(lesson(id).refs),JSON.stringify([[String(ch),'ZEP/'+ch,1,end,end]]))
 }
 assert.equal(notesFor(i).length,1)
 const [label,ids,k,passage,path,q,body,ask,sources]=notesFor(i)[0]
 assert.deepEqual(ids,[a,b]);assert.equal(path,'ZEP/1');assert.equal(passage,'西番雅書 1:9')
 assert.equal(q,'門檻上，誰留下了腳印？');assert.equal(k,'zepSill')
 const heb=body.normalize('NFD').replace(/[\\u0591-\\u05bd\\u05bf-\\u05c7]/g,'')
 assert(heb.includes('מפתן')&&heb.includes('סף'))
 const file=exhibits[k][0]
 assert.equal(file,'zephaniah-sill.jpg')
 assert.equal(bookFiles[34].filter(f=>f==='study/'+file).length,1)
 assert(!bookFiles.some((list,j)=>j!==34&&list.includes('study/'+file)))
 assert(sources.length>=12&&sources.every(([label,url])=>label&&url.startsWith('https://')))
 assert.equal(new Set(sources.map(x=>x[1])).size,sources.length)
 function locked(){
  const prior=JSON.stringify(state)
  for(const id of ids){
   page='read';selected=id
   assert(!articleGuides(id).includes(asGuide(i))&&!article().includes(asGuide(i)))
  }
  assert(guideShelf().includes('讀後開啟 · 第 823、824 日')&&!guideShelf().includes(q))
  assert(drawGift(i).includes(' silhouette'))
  for(const open of [gift,knowledge]){
   open(i)
   const html=dialog.innerHTML
   for(const part of ['怎樣收藏','read:10810"','>823</b>','read:10811"','>824</b>'])assert(html.includes(part),part)
   for(const part of [q,label,'門檻上，誰留下了腳印？',file,'field-guide','328745'])assert(!html.includes(part),part)
  }
  assert.equal(JSON.stringify(state),prior)
 }
 for(const [first,last] of [[a,b],[b,a]]){
  state=initial();cat=0;locked()
  state.done[first]='2026-10-12'
  assert.deepEqual(unlock(),[]);assert.deepEqual(missing(r),[last]);locked()
  state.done[last]='2026-10-19'
  assert.deepEqual(unlock(),[i]);assert.deepEqual(unlock(),[])
  assert.equal(dateOf(i),'2026-10-19');assert(!got(older));assert(!got(210));assert(!got(bookId('西番雅書')))
  assert(drawGift(i).includes('<path')&&drawGift(i).includes('<ellipse')&&!drawGift(i).includes(' silhouette'))
  assert(guideShelf().includes(asGuide(i))&&guideShelf().includes(q))
  for(const id of ids){
   page='read';selected=id
   assert(articleGuides(id).includes(asGuide(i))&&article().includes(asGuide(i)))
   knowledge(i)
   assert(dialog.innerHTML.includes('返回原文'))
   assert(!dialog.innerHTML.includes('read:'+id+'"'))
   assert(dialog.innerHTML.includes('read:'+(id===a?b:a)+'"'))
  }
  for(const other of [10777,10783,10797,10798,10809,10812,10813,10814])assert(!articleGuides(other).includes(asGuide(i)))
  page='bag';gift(i)
  const html=dialog.innerHTML
  for(const part of [q,body,ask,'門檻上，誰留下了腳印？','西番雅書 1:9','西番雅書 2:13–15','X.153','CC0',
    '館藏對照','插畫演繹','study/'+file,'/search/328745','/312/ZEP.1.9.CSBT','/312/ZEP.2.13-15.CSBT',
    'https://www.metmuseum.org/hubs/open-access','相關研讀 · 2 篇','read:10810"','read:10811"'])assert(html.includes(part),part)
  assert(!html.includes('怎樣收藏')&&!html.includes('74.51.1678')&&!/undefined|NaN|object Object/.test(html))
  delete state.done[first];assert.deepEqual(unlock(),[]);assert(got(i))
  state.done[first]='2026-12-22';assert.deepEqual(unlock(),[]);assert.equal(dateOf(i),'2026-10-19')
  state.prizes.push(210,215,217,218,219,older)
  for(const id of [10777,10783])assert.equal(trailCompanion(by(id)),210)
  for(const id of [10797,10798,10819])assert.equal(trailCompanion(by(id)),219)
  assert(drawGift(218).includes('<ellipse')&&drawGift(219).includes(palDescriptions.palmscat))
  assert.notEqual(trailCompanion(by(a)),i);assert.notEqual(trailCompanion(by(b)),i)
 }
 `)
 const jpg=fs.readFileSync('docs/study/zephaniah-sill.jpg')
 assert.equal(jpg.readUInt16BE(0),0xffd8);assert.equal(jpg.readUInt16BE(jpg.length-2),0xffd9)
 assert.equal(require('node:crypto').createHash('sha256').update(jpg).digest('hex'),'9e6efebf527806c3f3b5ff342106cbc760c7fa55ada8c050e949de9a7dac3a2c')
 const old={v:1,skip:[],stars:{10810:true,10811:true},prizes:[miriam,208,210,214,215,216,217,218,219],done:{},
  notes:{10810:{lines:['甲','','舊禱告',''],time:2},10811:{lines:['乙','','',''],time:3}}}
 for(const id of [10777,10783,10797,10798,10809,10812,10814]){
  old.notes[id]={lines:['舊頁'+id,'','','禱告'+id],time:id};old.stars[id]=true
 }
 old.collected=Object.fromEntries(old.prizes.map((p,j)=>[p,'2026-05-0'+(j+1)]))
 const one='2026-06-08',two='2026-06-13'
 for(const done of [{10810:one},{10811:two},{10809:one,10814:two},{10810:one,10812:two},{10814:one,10811:two}]){
  const prior=await launch({...old,done},'#read-10810')
  assert(prior.run('!got(220)&&!got(bookId("西番雅書"))&&!unlock().length'))
  assert.deepEqual(prior.saved().prizes,old.prizes)
  assert.deepEqual(prior.saved().collected,old.collected)
 }
 for(const done of [{10810:one,10811:two},{10810:two,10811:one}]){
  const restored=await launch({...old,done},'#read-10813')
  const expected=[...old.prizes,220]
  assert.deepEqual(restored.writes[0].prizes,expected)
  let copy=restored.saved()
  for(const id of [10810,10811]){
   const reopened=await launch(copy,'#read-'+id)
   assert(reopened.run('selected==='+id+'&&location.hash==="#read-'+id+'"&&!unlock().length'))
   assert(reopened.run('article().includes(asGuide(220))&&articleGuides(10811).includes(asGuide(220))'))
   assert(reopened.run('page="bag";knowledge(220);dialog.innerHTML.includes("X.153")'))
   copy=reopened.saved()
   assert.deepEqual(copy.prizes,expected)
   assert.deepEqual(copy.collected,{...old.collected,220:two})
   assert.deepEqual(copy.done,done);assert.deepEqual(copy.stars,old.stars)
   assert.deepEqual(copy.notes[10810].lines,old.notes[10810].lines)
   assert.deepEqual(copy.notes[10811].lines,old.notes[10811].lines)
   for(const id in old.notes)assert.deepEqual(copy.notes[id].lines,old.notes[id].lines)
   assert(reopened.run('got(219)&&got(218)&&trailCompanion(by(10819))===219'))
  }
 }
 console.log('PASS: Zephaniah 220, both orders, one-day locks, prior 218/219, two links, backfill, dates, notes and reopens')
}
main().catch(e=>{console.error(e);process.exitCode=1})
