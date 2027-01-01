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
 assert(run('loaded&&validBook(data.filter(a=>a.book==="歷代志下"),33)&&deep(by(10805))&&deep(by(10819))'))
 assert(writes.length)
 return {run,writes,saved:()=>JSON.parse(storage.get(key))}
}
async function main(){
 const {run}=await launch({})
 const miriam=run('rewards.findIndex(r=>r[2]==="timbrel")')
 assert(miriam>0&&miriam<210)
 run(`
 const i=223,a=10805,b=10819,r=rewards[i],older=rewards.findIndex(x=>x[2]==='timbrel')
 assert.equal(rewards[210][2],'troughcat');assert.equal(rewards[217][2],'brickmould')
 assert.equal(r[2],'spicebed');assert.equal(r[0],'鋪香料的床');assert(!r[4])
 assert.equal(rewards.filter(x=>x[2]===r[2]).length,1)
 assert.deepEqual(needed(rewards[older]),[10171])
 assert.deepEqual(notesFor(older)[0][1],[10171,10180])
 assert.equal(notesFor(older)[0][5],'手鼓一定是圓的嗎？')
 assert.equal(rewards[218][2],'framedrum');assert.equal(rewards[219][2],'palmscat')
 assert.deepEqual(needed(rewards[218]),[10777,10783])
 assert.deepEqual(needed(rewards[219]),[20793,10793,10794,10795,10796,10797,10798])
 assert.deepEqual(needed(rewards[220]),[10810,10811])
 assert.deepEqual(needed(rewards[221]),[10809,10810,10811,10812,10813,10814,10815,10816,10817,10818])
 assert.deepEqual(needed(rewards[222]),[10816])
 assert.equal(rewards[220][2],'stonesill');assert.equal(rewards[221][2],'pausecat')
 assert.equal(rewards[222][2],'wallbeam');assert.equal(rewards[222][0],'會應聲的棟梁')
 assert(postReadingKinds.has('spicebed'))
 assert.deepEqual(needed(r),[a,b]);assert.deepEqual(missing(r),[a,b])
 for(const [id,day,ch,end] of [[a,818,16,14],[b,832,21,20]]){
  assert.equal(by(id).day,day);assert.equal(by(id).segment,id===a?53:55)
  assert.equal(lesson(id).studyFile,'chronicles2')
  assert.equal(JSON.stringify(lesson(id).refs),JSON.stringify([[String(ch),'2CH/'+ch,1,end,end]]))
 }
 assert.equal(notesFor(i).length,1)
 const [label,ids,k,passage,path,q,body,ask,sources]=notesFor(i)[0]
 assert.deepEqual(ids,[a,b]);assert.equal(path,'2CH/16');assert.equal(passage,'歷代志下 16:13–14')
 assert.equal(q,'同一個「躺下」，怎樣從一句死訊走到一張床？');assert.equal(k,'chrBed')
 const heb=body.normalize('NFD').replace(/[\\u0591-\\u05bd\\u05bf-\\u05c7]/g,'')
 assert(['שכב','וישכב','וישכיבהו','משכב'].every(w=>heb.includes(w)))
 assert(ask.includes('生火')&&ask.includes('沒有'))
 const file=exhibits[k][0]
 assert.equal(file,'chronicles2-bed.jpg')
 assert.equal(bookFiles[33].filter(f=>f==='study/'+file).length,1)
 assert(!bookFiles.some((list,j)=>j!==33&&list.includes('study/'+file)))
 assert(sources.length>=14&&sources.every(([label,url])=>label&&url.startsWith('https://')))
 assert.equal(new Set(sources.map(x=>x[1])).size,sources.length)
 function locked(){
  const prior=JSON.stringify(state)
  for(const id of ids){
   page='read';selected=id
   assert(!articleGuides(id).includes(asGuide(i))&&!article().includes(asGuide(i)))
  }
  assert(guideShelf().includes('讀後開啟 · 第 818、832 日')&&!guideShelf().includes(q))
  assert(drawGift(i).includes(' silhouette'))
  for(const open of [gift,knowledge]){
   open(i)
   const html=dialog.innerHTML
   for(const part of ['怎樣收藏','read:10805"','>818</b>','read:10819"','>832</b>'])assert(html.includes(part),part)
   for(const part of [q,label,'同一個「躺下」，怎樣從一句死訊走到一張床？',file,'field-guide','545758'])assert(!html.includes(part),part)
  }
  assert.equal(JSON.stringify(state),prior)
 }
 for(const [first,last] of [[a,b],[b,a]]){
  state=initial();cat=0;locked()
  state.done[first]='2026-10-12'
  assert.deepEqual(unlock(),[]);assert.deepEqual(missing(r),[last]);locked()
  state.done[last]='2026-10-19'
  assert.deepEqual(unlock(),[i]);assert.deepEqual(unlock(),[])
  assert.equal(dateOf(i),'2026-10-19');assert(!got(older));assert(!got(210));assert(!got(bookId('歷代志下')))
  assert(drawGift(i).includes('<path')&&drawGift(i).includes('<ellipse')&&drawGift(i).includes('<circle')&&!drawGift(i).includes(' silhouette'))
  assert(guideShelf().includes(asGuide(i))&&guideShelf().includes(q))
  for(const id of ids){
   page='read';selected=id
   assert(articleGuides(id).includes(asGuide(i))&&article().includes(asGuide(i)))
   knowledge(i)
   assert(dialog.innerHTML.includes('返回原文'))
   assert(!dialog.innerHTML.includes('read:'+id+'"'))
   assert(dialog.innerHTML.includes('read:'+(id===a?b:a)+'"'))
  }
  for(const other of [10777,10783,10797,10798,10804,10806,10809,10812,10813,10814,10816,10818,10820])assert(!articleGuides(other).includes(asGuide(i)))
  page='bag';gift(i)
  const html=dialog.innerHTML
  for(const part of [q,body,ask,'同一個「躺下」，怎樣從一句死訊走到一張床？','歷代志下 16:13–14','歷代志下 21:19–20','20.2.13a–c','CC0','埃及','現代補配','石臺','棺架',
    '館藏對照','插畫演繹','study/'+file,'/search/545758','/312/2CH.16.13-14.CSBT','/312/2CH.21.19-20.CSBT',
    'https://www.metmuseum.org/hubs/open-access','相關研讀 · 2 篇','read:10805"','read:10819"'])assert(html.includes(part),part)
  assert(!html.includes('怎樣收藏')&&!html.includes('X.153')&&!/undefined|NaN|object Object/.test(html))
  delete state.done[first];assert.deepEqual(unlock(),[]);assert(got(i))
  state.done[first]='2026-12-22';assert.deepEqual(unlock(),[]);assert.equal(dateOf(i),'2026-10-19')
  state.prizes.push(210,215,217,218,219,220,221,222,older)
  for(const id of [10777,10783])assert.equal(trailCompanion(by(id)),210)
  for(const id of [10797,10798,10805,10819])assert.equal(trailCompanion(by(id)),219)
  assert(drawGift(218).includes('<ellipse')&&drawGift(219).includes(palDescriptions.palmscat))
  assert.notEqual(trailCompanion(by(a)),i);assert.notEqual(trailCompanion(by(b)),i)
 }
 `)
 const jpg=fs.readFileSync('docs/study/chronicles2-bed.jpg')
 assert.equal(jpg.readUInt16BE(0),0xffd8);assert.equal(jpg.readUInt16BE(jpg.length-2),0xffd9)
 assert.equal(require('node:crypto').createHash('sha256').update(jpg).digest('hex'),'d6c16cafedfbb27ba0adaad089e5138d7c46920797612e68a76821f7e41b3b70')
 const old={v:1,skip:[],stars:{10805:true,10819:true},prizes:[miriam,208,210,214,215,216,217,218,219,220,221,222],done:{},
  notes:{10805:{lines:['甲','','舊禱告',''],time:2},10819:{lines:['乙','','',''],time:3}}}
 for(const id of [10777,10783,10797,10798,10809,10810,10811,10812,10814,10815,10816]){
  old.notes[id]={lines:['舊頁'+id,'','','禱告'+id],time:id};old.stars[id]=true
 }
 old.collected=Object.fromEntries(old.prizes.map((p,j)=>[p,'2026-05-'+String(j+1).padStart(2,'0')]))
 const one='2026-06-08',two='2026-06-13'
 for(const done of [{10805:one},{10819:two},{10804:one,10806:two},{10805:one,10818:two},{10806:one,10819:two},{10805:one,10816:two}]){
  const prior=await launch({...old,done},'#read-10805')
  assert(prior.run('!got(223)&&!got(bookId("歷代志下"))&&!unlock().length'))
  assert.deepEqual(prior.saved().prizes,old.prizes)
  assert.deepEqual(prior.saved().collected,old.collected)
 }
 for(const done of [{10805:one,10819:two},{10805:two,10819:one}]){
  const restored=await launch({...old,done},'#read-10816')
  const expected=[...old.prizes,223]
  assert.deepEqual(restored.writes[0].prizes,expected)
  let copy=restored.saved()
  for(const id of [10805,10819]){
   const reopened=await launch(copy,'#read-'+id)
   assert(reopened.run('selected==='+id+'&&location.hash==="#read-'+id+'"&&!unlock().length'))
   assert(reopened.run('article().includes(asGuide(223))&&articleGuides(10819).includes(asGuide(223))'))
   assert(reopened.run('page="bag";knowledge(223);dialog.innerHTML.includes("20.2.13a–c")'))
   copy=reopened.saved()
   assert.deepEqual(copy.prizes,expected)
   assert.deepEqual(copy.collected,{...old.collected,223:two})
   assert.deepEqual(copy.done,done);assert.deepEqual(copy.stars,old.stars)
   assert.deepEqual(copy.notes[10805].lines,old.notes[10805].lines)
   assert.deepEqual(copy.notes[10819].lines,old.notes[10819].lines)
   for(const id in old.notes)assert.deepEqual(copy.notes[id].lines,old.notes[id].lines)
   assert(reopened.run('got(218)&&got(219)&&got(220)&&got(221)&&got(222)&&trailCompanion(by(10805))===219&&trailCompanion(by(10819))===219&&trailCompanion(by(10816))===221'))
  }
 }
 console.log('PASS: 2 Chronicles 223, both orders, one-day locks, prior 218–222, two links, backfill, dates, notes and reopens')
}
main().catch(e=>{console.error(e);process.exitCode=1})
