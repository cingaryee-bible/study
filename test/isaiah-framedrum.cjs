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
 assert(run('loaded&&validBook(data.filter(a=>a.book==="以賽亞書"),30)&&deep(by(10777))&&deep(by(10783))'))
 assert(writes.length)
 return {run,writes,saved:()=>JSON.parse(storage.get(key))}
}
async function main(){
 const {run}=await launch({})
 const miriam=run('rewards.findIndex(r=>r[2]==="timbrel")')
 assert(miriam>0&&miriam<210)
 run(`
 const i=218,a=10777,b=10783,r=rewards[i],older=rewards.findIndex(x=>x[2]==='timbrel')
 assert.equal(rewards[210][2],'troughcat');assert.equal(rewards[217][2],'brickmould')
 assert.equal(r[2],'framedrum');assert.equal(r[0],'詩裏的手鼓');assert(!r[4])
 assert.equal(rewards.filter(x=>x[2]===r[2]).length,1)
 assert.deepEqual(needed(rewards[older]),[10171])
 assert.deepEqual(notesFor(older)[0][1],[10171,10180])
 assert.equal(notesFor(older)[0][5],'手鼓一定是圓的嗎？')
 assert.deepEqual(needed(r),[a,b]);assert.deepEqual(missing(r),[a,b])
 for(const [id,day,ch,end] of [[a,791,24,23],[b,797,30,33]]){
  assert.equal(by(id).day,day);assert.equal(by(id).segment,52)
  assert.equal(lesson(id).studyFile,'isaiah')
  assert.equal(JSON.stringify(lesson(id).refs),JSON.stringify([[String(ch),'ISA/'+ch,1,end,end]]))
 }
 assert.equal(notesFor(i).length,1)
 const [label,ids,k,passage,path,q,body,ask,sources]=notesFor(i)[0]
 assert.deepEqual(ids,[a,b]);assert.equal(path,'ISA/24');assert.equal(passage,'以賽亞書 24:8')
 const file=exhibits[k][0]
 assert.equal(file,'isaiah-framedrum.jpg')
 assert.equal(bookFiles[30].filter(f=>f==='study/'+file).length,1)
 assert(!bookFiles.some((list,j)=>j!==30&&list.includes('study/'+file)))
 assert(sources.length>=12&&sources.every(([label,url])=>label&&url.startsWith('https://')))
 assert.equal(new Set(sources.map(x=>x[1])).size,sources.length)
 function locked(){
  const prior=JSON.stringify(state)
  for(const id of ids){
   page='read';selected=id
   assert(!articleGuides(id).includes(asGuide(i))&&!article().includes(asGuide(i)))
  }
  assert(guideShelf().includes('讀後開啟 · 第 791、797 日')&&!guideShelf().includes(q))
  assert(drawGift(i).includes(' silhouette'))
  for(const open of [gift,knowledge]){
   open(i)
   const html=dialog.innerHTML
   for(const part of ['怎樣收藏','read:10777"','>791</b>','read:10783"','>797</b>'])assert(html.includes(part),part)
   for(const part of [q,label,'בְּתֻפִּים',file,'field-guide','241233'])assert(!html.includes(part),part)
  }
  assert.equal(JSON.stringify(state),prior)
 }
 for(const [first,last] of [[a,b],[b,a]]){
  state=initial();cat=0;locked()
  state.done[first]='2026-10-12'
  assert.deepEqual(unlock(),[]);assert.deepEqual(missing(r),[last]);locked()
  state.done[last]='2026-10-19'
  assert.deepEqual(unlock(),[i]);assert.deepEqual(unlock(),[])
  assert.equal(dateOf(i),'2026-10-19');assert(!got(older));assert(!got(210));assert(!got(bookId('以賽亞書')))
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
  for(const other of [10750,10776,10778,10782,10784,10171,10180])assert(!articleGuides(other).includes(asGuide(i)))
  page='bag';gift(i)
  const html=dialog.innerHTML
  for(const part of [q,body,ask,'節奏','聲音','בְּתֻפִּים וּבְכִנֹּרוֹת','74.51.1678','CC0',
    '館藏對照','插畫演繹','study/'+file,'/search/241233','/312/ISA.24.8.CSBT','/312/ISA.30.29-32.CSBT',
    'https://creativecommons.org/publicdomain/zero/1.0/','相關研讀 · 2 篇','read:10777"','read:10783"'])assert(html.includes(part),part)
  assert(!html.includes('怎樣收藏')&&!html.includes('74.51.1674')&&!/undefined|NaN|object Object/.test(html))
  delete state.done[first];assert.deepEqual(unlock(),[]);assert(got(i))
  state.done[first]='2026-12-22';assert.deepEqual(unlock(),[]);assert.equal(dateOf(i),'2026-10-19')
  state.prizes.push(210,215,217,older)
  for(const id of [10750,a,b,10784])assert.equal(trailCompanion(by(id)),210)
  assert.equal(trailCompanion(by(10772)),215);assert.equal(trailCompanion(by(10776)),undefined)
  assert(drawGift(older).includes('<rect')&&!drawGift(i).includes('<rect'))
 }
 `)
 const jpg=fs.readFileSync('docs/study/isaiah-framedrum.jpg')
 assert.equal(jpg.readUInt16BE(0),0xffd8);assert.equal(jpg.readUInt16BE(jpg.length-2),0xffd9)
 assert.equal(require('node:crypto').createHash('sha256').update(jpg).digest('hex'),'c040a0b7f691d963387808d5bc4482992eb421db5856e49c52fc3bf73426113d')
 const old={v:1,skip:[],stars:{10777:true,10783:true},prizes:[miriam,208,210,214,215,216,217],done:{},
  notes:{10777:{lines:['甲','','舊禱告',''],time:2},10783:{lines:['乙','','',''],time:3}}}
 old.collected=Object.fromEntries(old.prizes.map((p,j)=>[p,'2026-05-0'+(j+1)]))
 const one='2026-06-08',two='2026-06-13'
 for(const done of [{10777:one},{10783:two},{10776:one,10782:two},{10777:one,10778:two},{10782:one,10783:two}]){
  const prior=await launch({...old,done},'#read-10777')
  assert(prior.run('!got(218)&&!got(bookId("以賽亞書"))&&!unlock().length'))
  assert.deepEqual(prior.saved().prizes,old.prizes)
  assert.deepEqual(prior.saved().collected,old.collected)
 }
 for(const done of [{10777:one,10783:two},{10777:two,10783:one}]){
  const restored=await launch({...old,done},'#read-10784')
  const expected=[...old.prizes,218]
  assert.deepEqual(restored.writes[0].prizes,expected)
  let copy=restored.saved()
  for(const id of [10777,10783]){
   const reopened=await launch(copy,'#read-'+id)
   assert(reopened.run('selected==='+id+'&&location.hash==="#read-'+id+'"&&!unlock().length'))
   assert(reopened.run('article().includes(asGuide(218))&&articleGuides(10783).includes(asGuide(218))'))
   assert(reopened.run('page="bag";knowledge(218);dialog.innerHTML.includes("74.51.1678")'))
   copy=reopened.saved()
   assert.deepEqual(copy.prizes,expected)
   assert.deepEqual(copy.collected,{...old.collected,218:two})
   assert.deepEqual(copy.done,done);assert.deepEqual(copy.stars,old.stars)
   assert.deepEqual(copy.notes[10777].lines,old.notes[10777].lines)
   assert.deepEqual(copy.notes[10783].lines,old.notes[10783].lines)
  }
 }
 console.log('PASS: Isaiah 218, both orders, one-day locks, Miriam, two links, backfill, dates, notes and reopens')
}
main().catch(e=>{console.error(e);process.exitCode=1})
