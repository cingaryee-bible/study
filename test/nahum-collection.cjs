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
 assert(run('loaded&&validBook(data.filter(a=>a.book==="那鴻書"),32)&&deep(by(10775))'))
 assert(writes.length)
 return {run,writes,saved:()=>JSON.parse(storage.get(key))}
}
async function main(){
 const {run}=await launch({})
 const stamp=run('bookId("那鴻書")'),mould=run('rewards.findIndex(x=>x[2]==="mould")')
 assert(mould>0&&mould<215&&stamp>0&&stamp<215)
 run(`
 const i=217,id=10775,r=rewards[i],older=rewards.findIndex(x=>x[2]==='mould')
 assert.equal(rewards[215][2],'surveyorcat');assert.equal(rewards[216][2],'scantephah')
 assert.equal(r[2],'brickmould');assert.equal(r[0],'圍城的磚模');assert(!r[4])
 assert.equal(rewards.filter(x=>x[2]===r[2]).length,1)
 assert.deepEqual(needed(rewards[older]),[10156,10160])
 assert.equal(exhibits[notesFor(older)[0][2]][3],'https://www.metmuseum.org/art/collection/search/547576')
 assert.deepEqual(needed(r),[id]);assert.deepEqual(missing(r),[id])
 assert.equal(by(id).day,789);assert.equal(by(id).segment,51)
 assert.equal(lesson(id).studyFile,'nahum');assert.deepEqual(needed(rewards[bookId('那鴻書')]),[30773,10775])
 assert.equal(JSON.stringify(lesson(id).refs),JSON.stringify([['3','NAM/3',1,19,19]]))
 assert.equal(notesFor(i).length,1)
 const [label,ids,k,passage,path,q,body,ask,sources]=notesFor(i)[0]
 assert.deepEqual(ids,[id]);assert.equal(path,'NAM/3');assert.equal(passage,'那鴻書 3:13–14')
 const file=exhibits[k][0]
 assert.equal(file,'nahum-brickmould.jpg')
 assert.equal(bookFiles[32].filter(f=>f==='study/'+file).length,1)
 assert(!bookFiles.slice(0,32).flat().includes('study/'+file))
 assert(sources.length>=10&&sources.every(([label,url])=>label&&url.startsWith('https://')))
 state=initial();selected=id;page='read';cat=0
 const prior=JSON.stringify(state)
 assert(!articleGuides(id).includes(asGuide(i))&&!article().includes(asGuide(i)))
 assert(guideShelf().includes('讀後開啟 · 第 789 日')&&!guideShelf().includes(q))
 assert(drawGift(i).includes(' silhouette'))
 for(const open of [gift,knowledge]){
  open(i)
  const html=dialog.innerHTML
  assert(html.includes('怎樣收藏')&&html.includes('read:10775"')&&html.includes('>789</b>'))
  for(const content of [q,label,'חזק',file,'field-guide','573656'])assert(!html.includes(content),content)
 }
 assert.equal(JSON.stringify(state),prior)
 state.done[id]='2026-10-12'
 assert.deepEqual(unlock(),[i]);assert.deepEqual(unlock(),[])
 assert.equal(dateOf(i),'2026-10-12');assert(!got(older));assert(!got(bookId('那鴻書')))
 assert(drawGift(i).includes('<path')&&drawGift(i).includes('<circle')&&!drawGift(i).includes(' silhouette'))
 assert(article().includes(asGuide(i))&&guideShelf().includes(asGuide(i)))
 for(const other of [20773,30773,10776,10771,10156,10160])assert(!articleGuides(other).includes(asGuide(i)))
 for(const from of ['read','bag']){
  page=from;knowledge(i)
  const html=dialog.innerHTML
  for(const part of [q,body,ask,'חַזְּקִי','הַחֲזִיקִי','שָׁם','修繕磚窯','做成磚模','緊握磚模',
    '30.8.7','CC0','館藏對照','插畫演繹','study/'+file,'/search/573656','/312/NAM.3.13-14.CSBT',
    '/312/NAM.3.15.CSBT','https://creativecommons.org/publicdomain/zero/1.0/',
    from==='read'?'返回原文':'相關研讀'])assert(html.includes(part),part)
  assert(!html.includes('怎樣收藏')&&!html.includes('547576')&&!/undefined|NaN|object Object/.test(html))
 }
 delete state.done[id];assert.deepEqual(unlock(),[]);assert(got(i))
 state.done[id]='2026-12-22';assert.deepEqual(unlock(),[]);assert.equal(dateOf(i),'2026-10-12')
 state.done[30773]='2026-12-23';assert.deepEqual(unlock(),[bookId('那鴻書')])
 assert.deepEqual(unlock(),[]);assert.equal(dateOf(i),'2026-10-12')
 state.prizes.push(215,210)
 for(const d of all.filter(x=>x.book==='那鴻書'))assert.equal(trailCompanion(d),undefined)
 assert.equal(trailCompanion(by(10772)),215);assert.equal(trailCompanion(by(10777)),210)
 `)
 const jpg=fs.readFileSync('docs/study/nahum-brickmould.jpg')
 assert.equal(jpg.readUInt16BE(0),0xffd8);assert.equal(jpg.readUInt16BE(jpg.length-2),0xffd9)
 const old={v:1,skip:[],stars:{10774:true},prizes:[mould,208,210,214,215,216],done:{},
  notes:{10773:{lines:['甲','','舊禱告',''],time:2},10774:{lines:['乙','','',''],time:3}}}
 old.collected=Object.fromEntries(old.prizes.map((p,j)=>[p,'2026-05-0'+(j+1)]))
 const one='2026-06-08',two='2026-06-13',three='2026-06-16'
 // Even with the old two-card reading completed, an introduction or review cannot grant the mould.
 for(const done of [{10773:one},{10774:two},{10773:one,10774:two},{30773:two},{10776:three},
  {20773:one,10773:one,10774:two,10776:three}]){
  const prior=await launch({...old,done},'#read-10774')
  assert(prior.run('selected===30773&&location.hash==="#read-30773"'))
  assert(!prior.run('got(217)||got(bookId("那鴻書"))'))
  assert.equal(prior.run('!!state.done[30773]'),!!(done[30773]||done[10773]&&done[10774]))
  assert.deepEqual(prior.saved().prizes,old.prizes)
 }
 const only=await launch({...old,done:{10775:three}},'#read-10775')
 assert.deepEqual(only.saved().prizes,[...old.prizes,217])
 assert.equal(only.saved().collected[217],three)
 const restored=await launch({...old,done:{10773:one,10774:two,10775:three}},'#read-10776')
 const expected=[...old.prizes,stamp,217]
 assert.deepEqual(restored.writes[0].prizes,expected)
 let copy=restored.saved()
 for(let round=0;round<2;round++){
  const reopened=await launch(copy,'#read-10776')
  assert(reopened.run('selected===10776&&location.hash==="#read-10776"&&!unlock().length'))
  assert(reopened.run('!article().includes(asGuide(217))&&articleGuides(10775).includes(asGuide(217))'))
  assert(reopened.run('page="bag";knowledge(217);dialog.innerHTML.includes("30.8.7")'))
  copy=reopened.saved()
  assert.deepEqual(copy.prizes,expected)
  assert.deepEqual(copy.collected,{...old.collected,[stamp]:three,217:three})
  assert.equal(copy.done[30773],two);assert.equal(copy.done[10775],three)
  assert(copy.stars[30773]&&copy.notes[30773].lines[0].includes('甲')&&copy.notes[30773].lines[0].includes('乙'))
  assert.equal(copy.notes[30773].lines[2],'舊禱告')
 }
 console.log('PASS: Nahum 217, retained Exodus mould, locked preview, 788 aliases, book stamp, two reopens at 790')
}
main().catch(e=>{console.error(e);process.exitCode=1})
