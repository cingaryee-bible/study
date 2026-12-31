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
 assert(run('loaded&&validBook(data.filter(a=>a.book==="西番雅書"),34)&&validBook(data.filter(a=>a.book==="哈巴谷書"),35)&&deep(by(10812))&&deep(by(10815))'))
 assert(writes.length)
 return {run,writes,saved:()=>JSON.parse(storage.get(key))}
}
async function main(){
 const {run}=await launch({})
 run(`
 const i=221,a=10812,b=10815,r=rewards[i]
 assert.equal(rewards[210][2],'troughcat');assert.equal(rewards[215][2],'surveyorcat')
 assert.equal(rewards[217][2],'brickmould');assert.equal(rewards[218][2],'framedrum')
 assert.equal(r[2],'pausecat');assert.equal(r[0],'歇步旅伴');assert.equal(r[4],a)
 assert.equal(companionIds.pausecat,i)
 assert.equal(rewards.filter(x=>x[2]===r[2]).length,1)
 const expectedUnit=[10809,10810,10811,10812,10813,10814,10815,10816,10817,10818]
 assert.deepEqual(needed(r),expectedUnit);assert.deepEqual(missing(r),expectedUnit)
 for(const [id,day,ch,end] of [[a,825,3,20],[b,828,1,17]]){
  assert.equal(by(id).day,day);assert.equal(by(id).segment,54)
  assert.equal(lesson(id).studyFile,id===a?'zephaniah':'habakkuk')
  assert.equal(JSON.stringify(lesson(id).refs),JSON.stringify([[String(ch),(id===a?'ZEP/':'HAB/')+ch,1,end,end]]))
 }
 const routeDays=all.filter(d=>d.day>=822&&d.day<=831)
 assert.equal(routeDays.length,10)
 assert.deepEqual([...new Set(routeDays.map(d=>d.segment))],[54])
 assert.equal(notesFor(i).length,1)
 const [label,ids,k,passage,path,q,body,ask,sources]=notesFor(i)[0]
 assert.deepEqual(ids,[a,b]);assert.equal(path,'ZEP/3');assert.equal(passage,'西番雅書 3:17')
 const [file,caption,credit,url]=exhibits[k]
 assert.equal(k,'habEar')
 assert.equal(url,'https://www.metmuseum.org/art/collection/search/549526')
 assert(caption.includes('埃及')&&credit.includes('CC0')&&(caption+credit).includes('59.99.1'))
 assert((label+q).includes('哪一個字母，讓詩句變成了當面的提問？')&&body.includes('靜默'))
 for(const x of ['玳瑁','斗篷'])assert((palDescriptions.pausecat+costumes.pausecat).includes(x))
 assert.equal(rewards[219][2],'palmscat');assert.equal(rewards[220][2],'stonesill')
 assert.equal(file,'habakkuk-ear.jpg')
 for(const pack of [34,35])assert.equal(bookFiles[pack].filter(f=>f==='study/'+file).length,1)
 assert(!bookFiles.some((list,j)=>j!==34&&j!==35&&list.includes('study/'+file)))
 assert(sources.length>=12&&sources.every(([label,url])=>label&&url.startsWith('https://')))
 assert.equal(new Set(sources.map(x=>x[1])).size,sources.length)
 function locked(){
  const prior=JSON.stringify(state)
  assert(routeDays.every(d=>trailCompanion(d)!==i))
  for(const id of ids){
   page='read';selected=id
   assert(!articleGuides(id).includes(asGuide(i))&&!article().includes(asGuide(i)))
  }
  assert(guideShelf().includes('讀後開啟 · '+unitProgress(r))&&!guideShelf().includes(q)&&!guideShelf().includes(label))
  assert(drawGift(i).includes(' silhouette')&&!drawGift(i).includes(palDescriptions.pausecat))
  for(const open of [gift,knowledge]){
   open(i)
   const html=dialog.innerHTML
   for(const part of ['怎樣收藏','read:10812"','>825</b>','read:10815"','>828</b>'])assert(html.includes(part),part)
   for(const part of [q,label,body,ask,file,'field-guide','59.99.1'])assert(!html.includes(part),part)
  }
  assert.equal(JSON.stringify(state),prior)
 }
 for(const [first,last] of [[a,b],[b,a]]){
  state=initial();cat=0;locked()
  for(const id of expectedUnit)if(!ids.includes(id))state.done[id]='2026-10-08'
  assert.deepEqual(unlock(),[220,222])
  state.done[first]='2026-10-12'
  assert.deepEqual(unlock(),[bookId(by(first).book)]);assert.deepEqual(missing(r),[last]);locked()
  state.done[last]='2026-10-19'
  assert.deepEqual(unlock(),[bookId(by(last).book),i]);assert.deepEqual(unlock(),[])
  assert.equal(dateOf(i),'2026-10-19');assert(!got(218));assert(!got(210));assert(got(bookId('西番雅書'))&&got(bookId('哈巴谷書')))
  assert(drawGift(i).includes('pals/pausecat.webp')&&drawGift(i).includes(palDescriptions.pausecat)&&!drawGift(i).includes(' silhouette'))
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
  for(const part of [q,body,ask,passage,'哈巴谷書 1:13','59.99.1',palDescriptions.pausecat,
    '館藏對照','插畫演繹','study/'+file,'/312/ZEP.3.17.CSBT','/312/HAB.1.13.CSBT',
    url,...sources.map(s=>esc(s[1])),'相關研讀 · 2 篇','read:10812"','read:10815"'])assert(html.includes(part),part)
  assert(!html.includes('怎樣收藏')&&!/undefined|NaN|object Object/.test(html))
  delete state.done[first];assert.deepEqual(unlock(),[]);assert(got(i))
  state.done[first]='2026-12-22';assert.deepEqual(unlock(),[]);assert.equal(dateOf(i),'2026-10-19')
  state.prizes.push(210,215,217,218,219)
  for(const id of [10797,10798,10819])assert.equal(trailCompanion(by(id)),219)
  for(const d of routeDays)assert.equal(trailCompanion(d),i)
  for(const d of all.filter(d=>d.segment!==54))assert.notEqual(trailCompanion(d),i)
  for(const id of [10750,10777,10783])assert.equal(trailCompanion(by(id)),210)
  assert.equal(trailCompanion(by(10772)),215);assert.notEqual(trailCompanion(by(10776)),i)
  for(const n of [821,824,825,826,827,830]){
   state.done=Object.fromEntries(all.slice(0,n).map(d=>[d.id,'2026-12-22']))
   assert.equal(focus().day,n+1)
   assert(itinerary().includes('pals/pausecat.webp')&&itinerary().includes(asGuide(i)))
  }
 }
 `)
 const jpg=fs.readFileSync('docs/study/habakkuk-ear.jpg')
 assert.equal(jpg.readUInt16BE(0),0xffd8);assert.equal(jpg.readUInt16BE(jpg.length-2),0xffd9)
 const sha=b=>require('node:crypto').createHash('sha256').update(b).digest('hex')
 assert.equal(sha(jpg),'6803f1f9e4af34dcbe4d23c61e0cb2ebffbc674c300d065347fab480eac28ba1')
 const pal=fs.readFileSync('docs/pals/pausecat.webp')
 assert.equal(pal.toString('ascii',8,12),'WEBP')
 assert.equal(sha(pal),'cb1e160343c46201c19aae5fc953d83be443c17bd55d52a0178d60f193f78f2d')
 assert.equal(read('sw.js').split("'pals/pausecat.webp'").length,2)
 const old={v:1,skip:[],stars:{10812:true,10815:true},prizes:[208,210,214,215,216,217,218,219,220],done:{},
  notes:{10812:{lines:['甲','','舊禱告',''],time:2},10815:{lines:['乙','','',''],time:3}}}
 old.collected=Object.fromEntries(old.prizes.map((p,j)=>[p,'2026-05-0'+(j+1)]))
 const one='2026-06-08',two='2026-06-13'
 for(const done of [{10812:one,10815:two},{10812:one},{10815:two},{10813:one,10814:two},{10812:one,10814:two},{10813:one,10815:two}]){
  const prior=await launch({...old,done},'#read-10812')
  assert(prior.run('!got(221)&&!got(bookId("西番雅書"))&&!got(bookId("哈巴谷書"))&&!unlock().length'))
  assert.deepEqual(prior.saved().prizes,old.prizes)
  assert.deepEqual(prior.saved().collected,old.collected)
 }
 for(const done of [{10812:one,10815:two},{10812:two,10815:one}]){
  for(const id of [10809,10810,10811,10813,10814,10816,10817,10818])done[id]=one
  const restored=await launch({...old,done},'#read-10813')
  const expected=[...old.prizes,47,48,221,222]
  assert.deepEqual(restored.writes[0].prizes,expected)
  let copy=restored.saved()
  for(const id of [10812,10815]){
   const reopened=await launch(copy,'#read-'+id)
   assert(reopened.run('selected==='+id+'&&location.hash==="#read-'+id+'"&&!unlock().length'))
   assert(reopened.run('article().includes(asGuide(221))&&articleGuides(10815).includes(asGuide(221))'))
   assert(reopened.run('page="bag";knowledge(221);dialog.innerHTML.includes("59.99.1")'))
   copy=reopened.saved()
   assert.deepEqual(copy.prizes,expected)
   assert.deepEqual(copy.collected,{...old.collected,47:done[10815],48:done[10812],221:two,222:one})
   assert.deepEqual(copy.done,done);assert.deepEqual(copy.stars,old.stars)
   assert.deepEqual(copy.notes[10812].lines,old.notes[10812].lines)
   assert.deepEqual(copy.notes[10815].lines,old.notes[10815].lines)
  }
 }
 console.log('PASS: 221 pausecat, both orders, locked previews, both books on one journey segment, both links, dates, notes and reopens')
}
main().catch(e=>{console.error(e);process.exitCode=1})
