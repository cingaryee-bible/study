const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},showModal(){this.open=true}}
const ctx=vm.createContext({document:node,window:node,localStorage:{getItem:()=>null,setItem(){}},history:{},console,setTimeout,clearTimeout,assert,shell:fs.readFileSync('docs/sw.js','utf8'),files:fs.readdirSync('docs/pals')})
for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
vm.runInContext(`
const companions=rewards.filter(r=>r[4]).map(r=>r[0])
assert.equal(new Set(companions).size,34)
assert(companions.every(name=>name.endsWith('旅伴')))
const added=[...rewards.slice(131,160),...rewards.slice(167,184),...rewards.slice(192,210)]
assert.equal(added.length,64)
assert.equal(added.filter(r=>r[4]).length,22)
assert.equal(new Set(added.map(r=>r[2])).size,64)
assert.equal(rewards[130][2],'leg')
assert(bag().includes('旅伴造型　0 / 34'))
assert(bag().includes('歷史道具　0 / 70'))
const illustrated=rewards.map((r,i)=>i).filter(i=>!['book','leg','star','sky'].includes(rewards[i][2]))
assert.equal(illustrated.length,104)
assert.equal((bag().match(/ silhouette/g)||[]).length,104)
assert.equal((guideShelf().match(/ silhouette/g)||[]).length,104)
const beforePreview=JSON.stringify(state)
assert.equal(canon.length,66)
for(const b of canon){
 const i=bookId(b),locked=postage(b)
 assert(locked.includes('ticket waiting')&&locked.includes(b)&&!locked.includes('background-image'),b)
 assert(stampGrid([b]).includes(locked))
 gift(i)
 assert(dialog.innerHTML.includes(locked)&&dialog.innerHTML.includes('主讀經文'),b)
 assert.equal(JSON.stringify(state),beforePreview)
 state.prizes.push(i)
 assert(postage(b).includes('ticket inked')&&postage(b).includes('background-image:url('),b)
 assert(stampPair(b).includes(postage(b)))
 state.prizes.pop()
}
for(const i of illustrated){
 assert(drawGift(i).includes(' silhouette'),rewards[i][0])
 dialog.innerHTML=''
 gift(i)
 assert(dialog.innerHTML.includes(' silhouette')&&dialog.innerHTML.includes('怎樣收藏'),rewards[i][0])
}
assert.equal(JSON.stringify(state),beforePreview)
for(let i=131;i<210;i++){
 if((i>=160&&i<167)||(i>=184&&i<192)){assert.equal(rewards[i][2],"leg");continue}
 const r=rewards[i],ids=needed(r)
 state=initial()
 assert(ids.length&&ids.every(id=>i<160?dayOf(id)<=551:i>=192?dayOf(id)>=647&&dayOf(id)<=744:dayOf(id)>=552&&dayOf(id)<=646))
 assert(!got(i))
 knowledge(i)
 assert(dialog.innerHTML.includes('怎樣收藏')&&dialog.innerHTML.includes('館藏對照'))
 assert(!/undefined|NaN|\\[object Object\\]/.test(dialog.innerHTML))
 assert(!Object.keys(state.done).length)
 assert(dialog.innerHTML.includes('https://www.metmuseum.org/art/collection/search/'))
 if(r[2]==='pomcap')assert(dialog.innerHTML.includes('銅匠戶蘭')&&!dialog.innerHTML.includes('希蘭所做'))
 if(r[2]==='feastbread')assert(dialog.innerHTML.includes('暗藏的餅')&&dialog.innerHTML.includes('暗中吃餅'))
 if(r[2]==='marketcat')assert(dialog.innerHTML.includes('公平的法碼')&&dialog.innerHTML.includes('兩樣的法碼'))
 if(r[2]==='twopans')assert(dialog.innerHTML.includes('法碼')&&!dialog.innerHTML.includes('砝碼'))
 const code=notesFor(i)[0][4]
 assert(ids.some(n=>by(n).refs.some(x=>x[1]===code)),code)
 for(const n of ids){
  assert(articleGuides(n).includes(asGuide(i)),n)
  state.done[n]='2026-01-01'
 }
 state.done[ids[0]]='2026-03-09'
 const n=ids.at(-1),d=state.done[n]
 delete state.done[n];unlock();assert(!got(i))
 state.done[n]=d;assert(unlock().includes(i));assert.equal(dateOf(i),'2026-03-09')
 assert(!unlock().length)
 if(r[4]){
  assert(files.includes(r[2]+'.webp')&&shell.includes('pals/'+r[2]+'.webp'))
  assert(drawGift(i).includes(palDescriptions[r[2]]))
 }else assert(drawGift(i).includes('<path'))
}
for(const l of all.slice(224,646))assert(rewards[trailCompanion(l)]?.[4],l.day)
state=initial()
state.prizes=[2,102,130];state.collected[2]='2025-12-10'
state.notes[1]={lines:['原有筆記','','',''],time:1,mode:0}
for(const l of all.slice(0,551))state.done[l.id]='2026-03-09'
const saved=JSON.stringify(state.done)
const newly=unlock()
assert.equal(newly.filter(i=>i>=131).length,29)
assert.equal(JSON.stringify(state.done),saved)
assert.equal(dateOf(2),'2025-12-10')
assert(bag().includes('旅伴造型　18 / 34')&&bag().includes('歷史道具　37 / 70'))
const restored=validate(JSON.parse(JSON.stringify(state)))
assert.equal(restored.notes[1].lines[0],'原有筆記')
assert.deepEqual(restored.prizes,state.prizes)
assert.deepEqual(unlock(),[])
for(const l of all.slice(551,646)){
 assert(trailCompanion(l)>=167)
 state.done[l.id]='2026-04-01'
}
const extra=unlock().filter(i=>i>=167)
assert.equal(extra.length,17)
assert(extra.every(i=>dateOf(i)==='2026-04-01'))
assert(bag().includes('旅伴造型　24 / 34')&&bag().includes('歷史道具　48 / 70'))
assert.equal(rewards[191][0],'第二年')
const beforeYearEnd=state.prizes.slice()
for(const l of all.slice(646,744)){
 assert.equal(rewards[trailCompanion(l)][2],({'約伯記':'starcat','詩篇':'deercat','列王紀下':'oilcat','阿摩司書':'figcat','何西阿書':'lilycat','約拿書':'sailcat'})[l.book])
 state.done[l.id]='2026-06-01'
}
const finalRewards=unlock()
assert.equal(finalRewards.filter(i=>i>=192).length,18)
assert(finalRewards.every(i=>dateOf(i)==='2026-06-01'))
assert.deepEqual(state.prizes.slice(0,beforeYearEnd.length),beforeYearEnd)
assert.equal(state.notes[1].lines[0],'原有筆記')
assert(bag().includes('旅伴造型　30 / 34')&&bag().includes('歷史道具　60 / 70'))
assert.equal((bag().match(/ silhouette/g)||[]).length,14)
assert.equal((guideShelf().match(/ silhouette/g)||[]).length,14)
assert(!got(210)&&!got(211)&&trailCompanion(by(10731))===undefined)
assert.equal(rewards[208][2],'sailcat')
assert.equal(rewards[209][2],'eastbooth')
const originals=state.prizes.slice()
for(const [idx,kind,id,chapter] of [[210,'troughcat',10731,1],[211,'vinehook',10732,2]]){
 assert.equal(rewards[idx][2],kind)
 assert.equal(dayOf(id),745+chapter)
 assert.deepEqual(needed(rewards[idx]),[id])
 assert(!articleGuides(id).includes(asGuide(idx)))
 assert(!got(idx)&&!unlock().includes(idx))
 state.done[id]='2026-08-08'
 assert.deepEqual(unlock(),[idx])
 assert.equal(dateOf(idx),'2026-08-08')
 assert(!unlock().length)
 assert(articleGuides(id).includes(asGuide(idx)))
 knowledge(idx)
 assert(dialog.innerHTML.includes('館藏對照')&&dialog.innerHTML.includes('ISA.'+chapter+'.'))
 assert(dialog.innerHTML.includes('https://www.metmuseum.org/art/collection/search/'))
 assert(dialog.innerHTML.includes('插畫演繹')&&!dialog.innerHTML.includes('怎樣收藏'))
 delete state.done[id];unlock();assert(got(idx));state.done[id]='2026-09-09';assert(!unlock().length)
 assert.equal(dateOf(idx),'2026-08-08')
}
// Neither half of the yoke reading is sufficient, even in reverse order.
assert.equal(rewards[212][2],'brokenyoke')
assert.equal(rewards.filter(r=>r[2]==='brokenyoke').length,1)
assert.deepEqual(needed(rewards[212]),[10738,10739])
assert.deepEqual(needed(rewards[212]).map(id=>dayOf(id)),[753,754])
assert.equal(bookFiles[30].filter(f=>f==='study/isaiah-yoke.jpg').length,1)
for(const [a,b] of [[10738,10739],[10739,10738]]){
 state.done[a]='2026-08-09'
 assert.deepEqual(missing(rewards[212]),[b])
 assert(!unlock().length&&!got(212))
 for(const id of [a,b])assert(!articleGuides(id).includes(asGuide(212)))
 delete state.done[a]
}
state.done[10739]='2026-08-09'
state.done[10738]='2026-08-11'
assert.deepEqual(unlock(),[212])
assert.equal(dateOf(212),'2026-08-11')
for(const id of [10738,10739])assert(articleGuides(id).includes(asGuide(212)))
assert(articleGuides(10739).includes('誰的肩頭？'))
knowledge(212)
for(const detail of ['插畫演繹','isaiah-yoke.jpg','ISA.9.4','ISA.10.24-27','兩次提到米甸'])assert(dialog.innerHTML.includes(detail),detail)
delete state.done[10738];unlock();assert(got(212))
state.done[10738]='2026-09-01';assert(!unlock().length)
assert.equal(dateOf(212),'2026-08-11')
assert(drawGift(212).includes('<path')&&bag().includes('歷史道具　62 / 70'))
// Keep the Exodus basket. Each order of this cross-book pair gives one new boat.
assert.equal(rewards[213][2],'reedboat')
assert.equal(rewards.filter(r=>r[2]==='reedboat').length,1)
assert.deepEqual(needed(rewards[213]),[10744,10157])
assert.deepEqual(needed(rewards[213]).map(dayOf),[759,158])
assert.equal(bookFiles[30].filter(f=>f==='study/isaiah-boat.jpg').length,1)
const beforeBoat=JSON.stringify(state)
for(const [a,b] of [[10744,10157],[10157,10744]]){
 state=initial()
 state.done[a]='2026-08-10'
 unlock()
 assert.deepEqual(missing(rewards[213]),[b])
 assert(!got(213))
 for(const id of [a,b])assert(!articleGuides(id).includes(asGuide(213)))
 state.done[b]='2026-08-15'
 assert.equal(unlock().filter(i=>i===213).length,1)
 assert(!unlock().length)
 assert.equal(dateOf(213),'2026-08-15')
 for(const id of [a,b])assert(articleGuides(id).includes(asGuide(213)))
 assert(got(rewards.findIndex(r=>r[2]==='basket2')))
 knowledge(213)
 for(const detail of ['插畫演繹','isaiah-boat.jpg','ISA.18.1-3','EXO.2.3-5','河邊的蘆葦'])assert(dialog.innerHTML.includes(detail),detail)
 delete state.done[a];unlock();assert(got(213))
 state.done[a]='2026-10-01';assert(!unlock().length)
 assert.equal(dateOf(213),'2026-08-15')
}
state=validate(JSON.parse(beforeBoat))
assert(!got(213)&&done(10157))
state.done[10744]='2026-09-12'
assert.deepEqual(unlock(),[213])
assert(drawGift(213).includes('<path')&&bag().includes('歷史道具　63 / 70'))
// The cargo needs the sailors and the merchants, with their original IDs intact.
assert.equal(rewards[214][2],'cargoamphora')
assert.equal(rewards.filter(r=>r[2]==='cargoamphora').length,1)
assert.deepEqual(needed(rewards[214]),[10748,10726])
assert.deepEqual(needed(rewards[214]).map(dayOf),[763,740])
assert.equal(bookFiles[30].filter(f=>f==='study/isaiah-cargo.jpg').length,1)
const beforeCargo=JSON.stringify(state)
for(const [a,b] of [[10726,10748],[10748,10726]]){
 state=initial()
 state.done[a]='2026-08-10'
 unlock()
 assert.deepEqual(missing(rewards[214]),[b])
 assert(!got(214))
 for(const id of [a,b])assert(!articleGuides(id).includes(asGuide(214)))
 state.done[b]='2026-08-15'
 assert.deepEqual(unlock(),[214])
 assert(!unlock().length)
 assert.equal(dateOf(214),'2026-08-15')
 for(const id of [a,b])assert(articleGuides(id).includes(asGuide(214)))
 assert(!got(208))
 knowledge(214)
 for(const detail of ['插畫演繹','isaiah-cargo.jpg','ISA.23.8-9','JON.1.3-5','水手拋貨'])assert(dialog.innerHTML.includes(detail),detail)
 delete state.done[a];unlock();assert(got(214))
 state.done[a]='2026-10-01';assert(!unlock().length)
 assert.equal(dateOf(214),'2026-08-15')
}
state=validate(JSON.parse(beforeCargo))
assert(!got(214)&&done(10726)&&got(208)&&got(213))
state.done[10748]='2026-09-14'
assert.deepEqual(unlock(),[214])
assert(drawGift(214).includes('<path')&&bag().includes('歷史道具　64 / 70'))
assert(files.includes('troughcat.webp')&&shell.includes('pals/troughcat.webp'))
assert(drawGift(210).includes(palDescriptions.troughcat)&&drawGift(211).includes('<path'))
assert.deepEqual(state.prizes.slice(0,originals.length),originals)
assert.equal(state.notes[1].lines[0],'原有筆記')
for(const d of all.filter(l=>l.book==='以賽亞書'))assert.equal(trailCompanion(d),210)
// New Micah rewards must leave the entire older collection intact.
const beforeMicah=state.prizes.slice()
for(const [n,i] of [[30766,215],[10770,216]]){
 assert(!got(i))
 state.done[n]='2026-10-01'
 assert.deepEqual(unlock(),[i])
 assert.equal(dateOf(i),'2026-10-01')
}
assert.deepEqual(state.prizes.slice(0,beforeMicah.length),beforeMicah)
assert(files.includes('surveyorcat.webp')&&shell.includes('pals/surveyorcat.webp'))
assert(drawGift(215).includes(palDescriptions.surveyorcat))
assert(bag().includes('旅伴造型　32 / 34'))
assert(drawGift(216).includes('<path')&&drawGift(216).includes('<ellipse')&&bag().includes('歷史道具　65 / 70'))
// The new mould belongs to Nahum 3 alone. Keep the Exodus one and the Micah readings.
const beforeNahum=state.prizes.slice()
assert(got(rewards.findIndex(r=>r[2]==='mould'))&&!got(217))
assert.equal((bag().match(/ silhouette/g)||[]).length,7)
assert.equal((guideShelf().match(/ silhouette/g)||[]).length,7)
state.done[10775]='2026-10-02'
assert.deepEqual(unlock(),[217]);assert.deepEqual(unlock(),[])
assert.deepEqual(state.prizes.slice(0,beforeNahum.length),beforeNahum)
assert.equal(dateOf(217),'2026-10-02')
assert(drawGift(217).includes('<circle')&&bag().includes('歷史道具　66 / 70'))
// Keep Miriam's drum, then earn the new one through both Isaiah readings.
const beforeFrame=state.prizes.slice()
assert(got(rewards.findIndex(r=>r[2]==='timbrel'))&&!got(218))
assert.equal((bag().match(/ silhouette/g)||[]).length,6)
assert.equal((guideShelf().match(/ silhouette/g)||[]).length,6)
assert.deepEqual(needed(rewards[218]),[10777,10783])
state.done[10777]='2026-10-03'
assert.deepEqual(unlock(),[]);assert.deepEqual(missing(rewards[218]),[10783])
assert(!articleGuides(10777).includes(asGuide(218))&&!articleGuides(10783).includes(asGuide(218)))
state.done[10783]='2026-10-12'
assert.deepEqual(unlock(),[218]);assert.deepEqual(unlock(),[])
assert.deepEqual(state.prizes.slice(0,beforeFrame.length),beforeFrame)
assert.equal(dateOf(218),'2026-10-12')
assert(drawGift(218).includes('<ellipse')&&bag().includes('歷史道具　67 / 70'))
// Keep all earlier awards, then read both halves of the dedication.
const beforePalms=state.prizes.slice()
assert(!got(219)&&got(218))
assert.equal((bag().match(/ silhouette/g)||[]).length,5)
assert.equal((guideShelf().match(/ silhouette/g)||[]).length,5)
assert.deepEqual(needed(rewards[219]),[10797,10798])
assert.notEqual(trailCompanion(by(10797)),219)
state.done[10797]='2026-10-20'
assert.deepEqual(unlock(),[]);assert.deepEqual(missing(rewards[219]),[10798])
assert(!articleGuides(10797).includes(asGuide(219))&&!articleGuides(10798).includes(asGuide(219)))
state.done[10798]='2026-10-23'
assert.deepEqual(unlock(),[219]);assert.deepEqual(unlock(),[])
assert.deepEqual(state.prizes.slice(0,beforePalms.length),beforePalms)
assert.equal(dateOf(219),'2026-10-23')
assert(files.includes('palmscat.webp')&&shell.includes('pals/palmscat.webp'))
assert(drawGift(219).includes(palDescriptions.palmscat)&&bag().includes('旅伴造型　33 / 34'))
assert.equal(trailCompanion(by(10798)),219)
// The second paired artifact leaves earlier awards and their dates untouched.
const beforeSill=state.prizes.slice()
assert(got(218)&&got(219)&&!got(220))
assert.equal((bag().match(/ silhouette/g)||[]).length,4)
assert.equal((guideShelf().match(/ silhouette/g)||[]).length,4)
assert.deepEqual(needed(rewards[220]),[10810,10811])
state.done[10811]='2026-11-01'
assert.deepEqual(unlock(),[]);assert.deepEqual(missing(rewards[220]),[10810])
assert(!articleGuides(10810).includes(asGuide(220))&&!articleGuides(10811).includes(asGuide(220)))
state.done[10810]='2026-11-04'
assert.deepEqual(unlock(),[220]);assert.deepEqual(unlock(),[])
assert.deepEqual(state.prizes.slice(0,beforeSill.length),beforeSill)
assert.equal(dateOf(220),'2026-11-04')
assert.equal(dateOf(218),'2026-10-12');assert.equal(dateOf(219),'2026-10-23')
assert(drawGift(220).includes('<path')&&drawGift(220).includes('<ellipse')&&bag().includes('歷史道具　68 / 70'))
assert(articleGuides(10810).includes(asGuide(220))&&articleGuides(10811).includes(asGuide(220)))
assert.equal(trailCompanion(by(10798)),219)
// The two books share one companion. Finishing the last Zephaniah reading also earns its stamp.
const beforePause=state.prizes.slice()
assert(got(218)&&got(219)&&got(220)&&!got(221)&&!got(bookId('西番雅書')))
assert.equal((bag().match(/ silhouette/g)||[]).length,3)
assert.equal((guideShelf().match(/ silhouette/g)||[]).length,3)
assert.deepEqual(needed(rewards[221]),[10812,10815])
state.done[10815]='2026-11-09'
assert.deepEqual(unlock(),[]);assert.deepEqual(missing(rewards[221]),[10812])
assert(!articleGuides(10812).includes(asGuide(221))&&!articleGuides(10815).includes(asGuide(221)))
state.done[10812]='2026-11-11'
assert.deepEqual(unlock(),[bookId('西番雅書'),221]);assert.deepEqual(unlock(),[])
assert.deepEqual(state.prizes.slice(0,beforePause.length),beforePause)
assert.equal(dateOf(221),'2026-11-11')
assert.equal(dateOf(220),'2026-11-04');assert.equal(dateOf(219),'2026-10-23')
assert(files.includes('pausecat.webp')&&shell.includes('pals/pausecat.webp'))
assert(drawGift(221).includes(palDescriptions.pausecat)&&bag().includes('旅伴造型　34 / 34'))
assert(articleGuides(10812).includes(asGuide(221))&&articleGuides(10815).includes(asGuide(221)))
for(const n of [10809,10812,10814,10815,10818])assert.equal(trailCompanion(by(n)),221)
for(const n of [10798,10819])assert.equal(trailCompanion(by(n)),219)
// A single day unlocks the wall and beam. Preserve the preceding cross-volume prize.
const beamPrizes=state.prizes.slice()
assert.equal((bag().match(/ silhouette/g)||[]).length,2)
assert.equal((guideShelf().match(/ silhouette/g)||[]).length,2)
assert.equal(rewards[222][2],'wallbeam')
assert.deepEqual(needed(rewards[222]),[10816])
assert.deepEqual(missing(rewards[222]),[10816])
assert(!guideShelf().includes('哪兩件東西倒轉了次序，也不再說話？')&&!articleGuides(10816).includes(asGuide(222)))
state.done[10816]='2026-11-13'
assert.deepEqual(unlock(),[222]);assert.deepEqual(unlock(),[])
assert.deepEqual(state.prizes.slice(0,beamPrizes.length),beamPrizes)
assert.equal(dateOf(222),'2026-11-13');assert.equal(dateOf(221),'2026-11-11')
assert(drawGift(222).includes('<path')&&drawGift(222).includes('<ellipse')&&bag().includes('歷史道具　69 / 70'))
assert(articleGuides(10816).includes(asGuide(222))&&!articleGuides(10815).includes(asGuide(222)))
assert(guideShelf().includes('哪兩件東西倒轉了次序，也不再說話？')&&trailCompanion(by(10816))===221)
assert(bookFiles[35].includes('study/habakkuk-courtyard.jpg')&&!bookFiles[34].includes('study/habakkuk-courtyard.jpg'))
// The bed spans the two 2 Chronicles visits. Preserve both intervening prophets.
const beforeBed=state.prizes.slice()
assert(got(218)&&got(219)&&got(220)&&got(221)&&got(222)&&!got(223))
assert.equal((bag().match(/ silhouette/g)||[]).length,1)
assert.equal((guideShelf().match(/ silhouette/g)||[]).length,1)
assert.deepEqual(needed(rewards[223]),[10805,10819])
assert.equal(rewards[223][2],'spicebed')
assert.equal(rewards[223][0],'鋪香料的床')
assert.deepEqual(missing(rewards[223]),[10805,10819])
state.done[10819]='2026-11-16'
assert.deepEqual(unlock(),[]);assert.deepEqual(missing(rewards[223]),[10805])
assert(!articleGuides(10805).includes(asGuide(223))&&!articleGuides(10819).includes(asGuide(223)))
state.done[10805]='2026-11-20'
assert.deepEqual(unlock(),[223]);assert.deepEqual(unlock(),[])
assert.deepEqual(state.prizes.slice(0,beforeBed.length),beforeBed)
assert.equal(dateOf(223),'2026-11-20')
assert.equal(dateOf(222),'2026-11-13');assert.equal(dateOf(221),'2026-11-11')
assert.equal(dateOf(220),'2026-11-04');assert.equal(dateOf(219),'2026-10-23')
assert(drawGift(223).includes('<path')&&drawGift(223).includes('<ellipse')&&drawGift(223).includes('<circle'))
assert(bag().includes('歷史道具　70 / 70')&&bag().includes('旅伴造型　34 / 34'))
assert(articleGuides(10805).includes(asGuide(223))&&articleGuides(10819).includes(asGuide(223)))
assert(!articleGuides(10816).includes(asGuide(223)))
assert(guideShelf().includes('同一個「躺下」，怎樣從一句死訊走到一張床？'))
for(const id of [10805,10819])assert.equal(trailCompanion(by(id)),219)
for(const id of [10809,10816,10818])assert.equal(trailCompanion(by(id)),221)
assert(bookFiles[33].includes('study/chronicles2-bed.jpg'))
assert(!bag().includes(' silhouette')&&!guideShelf().includes(' silhouette'))
for(const i of illustrated)assert(!drawGift(i).includes(' silhouette'))
assert.deepEqual(validate(JSON.parse(JSON.stringify(state))).prizes,state.prizes)
assert.deepEqual(unlock(),[])
console.log('PASS: 66 study cards, article links, assets, dates, retroactive unlocks and existing notes')
`,ctx)
