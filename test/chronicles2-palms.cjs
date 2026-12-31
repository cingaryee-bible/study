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
 assert(run('loaded&&validBook(data.filter(a=>a.book==="歷代志下"),33)&&deep(by(10797))&&deep(by(10798))'))
 assert(writes.length)
 return {run,writes,saved:()=>JSON.parse(storage.get(key))}
}
async function main(){
 const {run}=await launch({})
 run(`
 const i=219,a=10797,b=10798,r=rewards[i]
 assert.equal(rewards[210][2],'troughcat');assert.equal(rewards[215][2],'surveyorcat')
 assert.equal(rewards[217][2],'brickmould');assert.equal(rewards[218][2],'framedrum')
 assert.equal(r[2],'palmscat');assert.equal(r[0],'舉手旅伴');assert.equal(r[4],a)
 assert.equal(companionIds.palmscat,i)
 assert.equal(rewards.filter(x=>x[2]===r[2]).length,1)
 const expectedUnit=[20793,10793,10794,10795,10796,10797,10798]
 assert.deepEqual(needed(r),expectedUnit);assert.deepEqual(missing(r),expectedUnit)
 for(const [id,day,ch,end] of [[a,810,6,42],[b,811,7,22]]){
  assert.equal(by(id).day,day);assert.equal(by(id).segment,53)
  assert.equal(lesson(id).studyFile,'chronicles2')
  assert.equal(JSON.stringify(lesson(id).refs),JSON.stringify([[String(ch),'2CH/'+ch,1,end,end]]))
 }
 const routeDays=all.filter(d=>d.book==='歷代志下')
 assert.equal(routeDays.length,31)
 assert.deepEqual([...new Set(routeDays.map(d=>d.segment))],[53,55])
 assert.equal(notesFor(i).length,1)
 const [label,ids,k,passage,path,q,body,ask,sources]=notesFor(i)[0]
 assert.deepEqual(ids,[a,b]);assert.equal(path,'2CH/6');assert.equal(passage,'歷代志下 6:12–13')
 const file=exhibits[k][0]
 assert.equal(file,'chronicles2-palms.jpg')
 assert.equal(bookFiles[33].filter(f=>f==='study/'+file).length,1)
 assert(!bookFiles.some((list,j)=>j!==33&&list.includes('study/'+file)))
 assert(sources.length>=10&&sources.every(([label,url])=>label&&url.startsWith('https://')))
 assert.equal(new Set(sources.map(x=>x[1])).size,sources.length)
 function locked(){
  const prior=JSON.stringify(state)
  assert(routeDays.every(d=>trailCompanion(d)!==i))
  for(const id of ids){
   page='read';selected=id
   assert(!articleGuides(id).includes(asGuide(i))&&!article().includes(asGuide(i)))
  }
  assert(guideShelf().includes('讀後開啟 · '+unitProgress(r))&&!guideShelf().includes(q)&&!guideShelf().includes(label))
  assert(drawGift(i).includes(' silhouette')&&!drawGift(i).includes(palDescriptions.palmscat))
  for(const open of [gift,knowledge]){
   open(i)
   const html=dialog.innerHTML
   for(const part of ['怎樣收藏','read:10797"','>810</b>','read:10798"','>811</b>'])assert(html.includes(part),part)
   for(const part of [q,label,body,ask,file,'field-guide','RP-P-OB-44.906'])assert(!html.includes(part),part)
  }
  assert.equal(JSON.stringify(state),prior)
 }
 for(const [first,last] of [[a,b],[b,a]]){
  state=initial();cat=0;locked()
  for(const id of expectedUnit)if(!ids.includes(id))state.done[id]='2026-10-08'
  state.done[first]='2026-10-12'
  assert.deepEqual(unlock(),[]);assert.deepEqual(missing(r),[last]);locked()
  state.done[last]='2026-10-19'
  assert.deepEqual(unlock(),[i]);assert.deepEqual(unlock(),[])
  assert.equal(dateOf(i),'2026-10-19');assert(!got(218));assert(!got(210));assert(!got(bookId('歷代志下')))
  assert(drawGift(i).includes('pals/palmscat.webp')&&drawGift(i).includes(palDescriptions.palmscat)&&!drawGift(i).includes(' silhouette'))
  assert(guideShelf().includes(asGuide(i))&&guideShelf().includes(label))
  for(const id of ids){
   page='read';selected=id
   assert(articleGuides(id).includes(asGuide(i))&&article().includes(asGuide(i)))
   knowledge(i)
   assert(dialog.innerHTML.includes('返回原文'))
   assert(!dialog.innerHTML.includes('read:'+id+'"'))
   assert(dialog.innerHTML.includes('read:'+(id===a?b:a)+'"'))
  }
  for(const d of all)if(!ids.includes(d.id))assert(!articleGuides(d.id).includes(asGuide(i)))
  page='bag';gift(i)
  const html=dialog.innerHTML
  for(const part of [q,body,ask,passage,'歷代志下 7:3、6','RP-P-OB-44.906',palDescriptions.palmscat,
    '館藏對照','插畫演繹','study/'+file,'/312/2CH.6.12-13.CSBT','/312/2CH.7.3%2C6.CSBT',
    ...sources.map(s=>s[1]),'相關研讀 · 2 篇','read:10797"','read:10798"'])assert(html.includes(part),part)
  assert(!html.includes('怎樣收藏')&&!/undefined|NaN|object Object/.test(html))
  delete state.done[first];assert.deepEqual(unlock(),[]);assert(got(i))
  state.done[first]='2026-12-22';assert.deepEqual(unlock(),[]);assert.equal(dateOf(i),'2026-10-19')
  state.prizes.push(210,215,217,218)
  for(const d of routeDays)assert.equal(trailCompanion(d),i)
  for(const d of all.filter(d=>d.segment===54))assert.notEqual(trailCompanion(d),i)
  for(const id of [10750,10777,10783])assert.equal(trailCompanion(by(id)),210)
  assert.equal(trailCompanion(by(10772)),215);assert.notEqual(trailCompanion(by(10776)),i)
  for(const n of [804,811,820,831,844]){
   state.done=Object.fromEntries(all.slice(0,n).map(d=>[d.id,'2026-12-22']))
   assert.equal(focus().day,n+1)
   assert(itinerary().includes('pals/palmscat.webp')&&itinerary().includes(asGuide(i)))
  }
 }
 `)
 const jpg=fs.readFileSync('docs/study/chronicles2-palms.jpg')
 assert.equal(jpg.readUInt16BE(0),0xffd8);assert.equal(jpg.readUInt16BE(jpg.length-2),0xffd9)
 const sha=b=>require('node:crypto').createHash('sha256').update(b).digest('hex')
 assert.equal(sha(jpg),'e10c5c62314fe682e2e7c597c4817daec6346dd67eae7aba838296f9a8fea2db')
 const pal=fs.readFileSync('docs/pals/palmscat.webp')
 assert.equal(pal.toString('ascii',8,12),'WEBP')
 assert.equal(sha(pal),'c8ed9e3761319ee8ccd3c68744a4049dfa2591b196adf5c4060f15107a2f0042')
 assert.equal(read('sw.js').split("'pals/palmscat.webp'").length,2)
 const old={v:1,skip:[],stars:{10797:true,10798:true},prizes:[208,210,214,215,216,217,218],done:{},
  notes:{10797:{lines:['甲','','舊禱告',''],time:2},10798:{lines:['乙','','',''],time:3}}}
 old.collected=Object.fromEntries(old.prizes.map((p,j)=>[p,'2026-05-0'+(j+1)]))
 const one='2026-06-08',two='2026-06-13'
 for(const done of [{10797:one,10798:two},{10797:one},{10798:two},{10796:one,10799:two},{10797:one,10799:two},{10796:one,10798:two}]){
  const prior=await launch({...old,done},'#read-10797')
  assert(prior.run('!got(219)&&!got(bookId("歷代志下"))&&!unlock().length'))
  assert.deepEqual(prior.saved().prizes,old.prizes)
  assert.deepEqual(prior.saved().collected,old.collected)
 }
 for(const done of [{10797:one,10798:two},{10797:two,10798:one}]){
  for(const id of [20793,10793,10794,10795,10796])done[id]=one
  const restored=await launch({...old,done},'#read-10796')
  const expected=[...old.prizes,219]
  assert.deepEqual(restored.writes[0].prizes,expected)
  let copy=restored.saved()
  for(const id of [10797,10798]){
   const reopened=await launch(copy,'#read-'+id)
   assert(reopened.run('selected==='+id+'&&location.hash==="#read-'+id+'"&&!unlock().length'))
   assert(reopened.run('article().includes(asGuide(219))&&articleGuides(10798).includes(asGuide(219))'))
   assert(reopened.run('page="bag";knowledge(219);dialog.innerHTML.includes("RP-P-OB-44.906")'))
   copy=reopened.saved()
   assert.deepEqual(copy.prizes,expected)
   assert.deepEqual(copy.collected,{...old.collected,219:two})
   assert.deepEqual(copy.done,done);assert.deepEqual(copy.stars,old.stars)
   assert.deepEqual(copy.notes[10797].lines,old.notes[10797].lines)
   assert.deepEqual(copy.notes[10798].lines,old.notes[10798].lines)
  }
 }
 console.log('PASS: 219 palmscat, both orders, locked previews, both journey segments, both links, dates, notes and reopens')
}
main().catch(e=>{console.error(e);process.exitCode=1})
