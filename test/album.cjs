const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const node={addEventListener(){},showModal(){},close(){},querySelector(){return this},querySelectorAll(){return []}}
const ctx=vm.createContext({document:node,window:node,history:{},localStorage:{getItem(){return null},setItem(){}},console,setTimeout,clearTimeout,assert,src:[...require('../docs/study/genesis.json'),...require('../docs/study/mark.json'),...require('../docs/study/james.json'),...require('../docs/study/psalms.json'),...require('../docs/study/exodus.json'),...require('../docs/study/psalms2.json'),...require('../docs/study/hebrews.json'),...require('../docs/study/leviticus.json'),...require('../docs/study/numbers.json'),...require('../docs/study/deuteronomy.json'),...require('../docs/study/joshua.json'),...require('../docs/study/leviticus2.json'),...require('../docs/study/psalms3.json'),...['judges','ruth','matthew','samuel1','samuel2','psalms4','chronicles1','kings1','proverbs','song','ecclesiastes','job','kings2','amos','hosea','jonah','psalms5','isaiah','micah','nahum','chronicles2','zephaniah','habakkuk','jeremiah','psalms6','lamentations','obadiah','ezekiel','daniel','ezra','haggai','zechariah','esther','nehemiah','joel','malachi','between','luke','psalms7','acts','galatians','thessalonians1','thessalonians2','john','corinthians1','corinthians2','romans','philippians','philemon','colossians','ephesians','timothy1','titus','timothy2','peter1','peter2','jude','john1','john2','john3','revelation'].flatMap(f=>require('../docs/study/'+f+'.json'))]})
for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
vm.runInContext(`
data=src;loaded=true
assert.equal(canon.length,66)
assert.equal(new Set(canon).size,66)
assert.equal(new Set(canon.map(postage)).size,66)
assert(canon.every(b=>postage(b).includes('waiting')&&!postage(b).includes('background-image')))
assert(!bag().includes('class="postmark"'))
for(const b of canon){
 assert.equal(bookSeal(b),hiddenSeal)
 stampPage(b)
 assert(dialog.innerHTML.includes(hiddenSeal)&&!dialog.innerHTML.includes('class="postmark"'))
}
for(let k=0;k<firstLegs.length;k++){
 assert.equal(legSeal(k),hiddenSeal)
 legPage(k)
 assert(dialog.innerHTML.includes(hiddenSeal)&&dialog.innerHTML.includes('接着讀'))
 state.prizes.push(legId(k))
 assert(legSeal(k).includes('class="postmark"')&&!legSeal(k).includes(hiddenSeal))
 state.prizes.pop()
}
state.prizes=canon.map(bookId)
assert(bookSeal('創世記').includes('全卷 · 01'))
assert(bookSeal('詩篇').includes('全卷 · 19'))
assert(bookSeal('啟示錄').includes('全卷 · 66'))

assert.equal(new Set(canon.map(x=>postage(x).match(/style="([^"]+)"/)[1])).size,66)
state=initial()
assert.equal((bag().match(/class="postal"/g)||[]).length,66)
assert(!bag().includes('星空下的旅人'))
assert(canon.every(b=>books.some(x=>x.name===b)&&mainReadings[b].length))
assert.deepEqual(featured.map(b=>mainReadings[b].length),[82,38,121,10])
assert(bag().includes('0 / 121 段'))
assert.equal(rewards[12][0],'創世記')
assert.equal(rewards[88][4],10031)
for(let i=0;i<rewards.length;i++){
 const ids=needed(rewards[i])
 assert(ids.length&&ids.every(by))
 if(i===13)continue
 gift(i);assert(!/undefined|NaN/.test(dialog.innerHTML),'locked '+i)
}
for(let k=0;k<8;k++){
 const s=route.segments[k]
 selected=all[s.end-1].id
 assert(article().includes('class="soft crossing"'))
 assert(article().includes('read:'+all[s.end].id+'"'))
 state.last=selected
 for(const d of all.slice(0,s.start-1))state.done[d.id]=today
 assert.equal(focus().day,s.start)
 assert(journey().includes('read:'+all[s.start-1].id+'"'))
}
for(const b of canon){
 state=initial()
 const ids=[...mainReadings[b]].reverse(),last=ids.pop(),i=bookId(b)
 for(const n of ids)state.done[n]='2026-12-01'
 unlock();assert(!got(i));assert.equal(finishedBooks(),0)
 state.done[last]='2026-12-15';assert(unlock().includes(i))
 assert.equal(finishedBooks(),1);assert.equal(albumCount(),1)
 assert(bookSeal(b).includes('2026-12-15'));assert(postage(b).includes('inked'))
 delete state.done[last];assert(got(i));assert.equal(finishedBooks(),0)
 state.done[last]='2026-12-21';assert(!unlock().length)
 state=validate(JSON.parse(JSON.stringify(state)));assert.equal(dateOf(i),'2026-12-15')
}
state=initial()
// Reading the previous selections still earns the early stamp only.
assert.equal(psalmItems.length,125)
for(const l of psalmItems.filter(l=>l.segment!==96))state.done[l.id]=today
unlock();assert(got(82));assert(!got(bookId('詩篇')));assert.equal(albumCount(),0)
assert(!got(336))
for(const l of psalmItems.filter(l=>l.segment===96&&l.day!==1444))state.done[l.id]=today
unlock();assert(!got(336)&&!got(bookId('詩篇')))
assert.deepEqual(missing(rewards[bookId('詩篇')]),[11443])
state.done[11443]=today
const closingPsalms=unlock()
assert(closingPsalms.includes(336)&&closingPsalms.includes(bookId('詩篇')))
assert.equal(albumCount(),1)
assert.deepEqual(unlock(),[])
state=validate(JSON.parse(JSON.stringify(state)))
assert(got(82)&&got(336)&&got(bookId('詩篇')))
assert.equal(dateOf(bookId('詩篇')),today)
state=initial()
const legacy=initial()
delete legacy.collected
legacy.medals=[1,2];legacy.prizes=[0,12,12,13];legacy.notes[1]={lines:['甲','','',''],time:1}
for(const l of all.slice(0,155))legacy.done[l.id]=l.day<153?'2026-12-18':'2026-12-20'
delete legacy.done[10031]
assert(merge(validate(legacy)))
assert.equal(dateOf(12),'2026-12-20')
assert.equal(albumCount(),2);assert(!got(87));assert(!got(80))
complete(10031)
assert(dialog.innerHTML.includes('郵票與護照章')&&dialog.innerHTML.includes('155 日紀念'))
assert(got(87));assert(got(80));assert.equal(albumCount(),3)
assert.equal(new Set(state.prizes).size,state.prizes.length)
assert(!got(bookId('詩篇')))
assert.deepEqual(state.medals,[1,2]);assert(state.notes[1].lines[0]==='甲')
assert.equal(state.prizes.length,32)
assert(state.prizes.filter(collectible).every(i=>dateOf(i)))
assert(bag().includes('已收藏 30 組'))
assert(!/特別印章|創世記單元印記|星光印章|星空下的旅人/.test(bag()+nextGift()))
assert(!/待蓋章|蓋章/.test((act('look:1'),dialog.innerHTML)))
assert(unlock().length===0)
for(const l of all)state.done[l.id]=today
unlock()
assert.equal(state.prizes.length,rewards.length);assert.equal(albumCount(),66)
assert.equal(nextGift(),'')
for(let i=0;i<rewards.length;i++){
 gift(i);assert(!/undefined|NaN|object Object/.test(dialog.innerHTML),'open '+i)
}
for(cat=0;cat<=3;cat++)assert(!/undefined|NaN/.test(bag()))
console.log('PASS: 66 paired stamps, 8 transitions, 7 Psalms, milestone, backup dates, legacy awards, out-of-order reading, all gift views')
`,ctx)
vm.runInContext(`
assert.equal(guides.length,222)
assert.equal(guides.filter(i=>rewards[i][4]).length,92)
assert.equal(guides.filter(i=>!rewards[i][4]&&i!==0).length,129)
assert.equal(guides.flatMap(notesFor).length,235)
for(const earned of [true,false]){
 if(!earned)state=initial()
 const before=JSON.stringify(state)
 cat=4
 const shelf=bag()
 assert(!shelf.includes('星空下的旅人'))
 for(const i of guides){
  const title=rewards[i][0]
  assert(shelf.includes(title))
  act(asGuide(i));assert(dialog.innerHTML.includes('研讀小知識'))
  if(rewards[i][4]){
   assert.equal(drawGift(i).includes(' silhouette'),!earned)
   assert.equal(dialog.innerHTML.includes(' silhouette'),!earned)
  }
  if(!earned&&[210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340].includes(i)){
   const [label,[id],key,passage,code,question]=notesFor(i)[0]
   assert(dialog.innerHTML.includes('怎樣收藏')&&dialog.innerHTML.includes('read:'+id+'"'))
   assert(!dialog.innerHTML.includes(question)&&!dialog.innerHTML.includes(exhibits[key][0]))
   assert(!shelf.includes(question)&&!shelf.includes(label)&&!articleGuides(id).includes(asGuide(i)))
   continue
  }
  for(const [part,[label,ids,key,passage,code,question]] of notesFor(i).entries()){
   page='bag';act(asGuide(i,part))
   let html=dialog.innerHTML
   for(const v of [title,passage,question,exhibits[key][0],exhibits[key][1],'插畫演繹',...(exhibits[key].length>2?[exhibits[key][2],exhibits[key][3]]:['The Met','https://www.metmuseum.org/'])])assert(html.includes(v),v)
   assert.equal(html.includes('怎樣收藏'),!earned&&i!==0)
   if(i===0)assert(!html.includes('已收藏')&&!html.includes('尚未收藏'))
   assert(!/undefined|NaN|object Object/.test(html))
   for(const id of ids){
    selected=id;page='read'
    const out=article()
    assert(out.includes('研讀小知識')&&out.includes(asGuide(i,part)+'"'))
    act(asGuide(i,part));assert.equal(selected,id);assert(dialog.innerHTML.includes('返回原文'))
   }
  }
 }
 assert.equal(JSON.stringify(state),before)
}
state.prizes.push(210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340)
data=[]
for(const i of guides){
 act(asGuide(i))
 assert(dialog.innerHTML.includes('研讀小知識')&&/館藏(版畫|實物)?對照/.test(dialog.innerHTML))
}
console.log('PASS: 235 field notes, linked from '+topicsByLesson.size+' studies, locked/unlocked and offline text, no personal state change')
`,ctx)

vm.runInContext(`
state=initial()
assert(home().includes('pals/reader.webp'))
assert(!home().includes(' silhouette'))
assert(itinerary().includes('pals/guide.webp')&&!itinerary().includes(' silhouette'))
cat=1
assert.equal(bag().split(' silhouette').length-1,92)
cat=4
assert.equal(bag().split(' silhouette').length-1,221)
state.last=30
assert(itinerary().includes('pals/guide.webp'))
for(const d of all.slice(0,dayOf(30)-1))state.done[d.id]=today
assert.equal(focus().id,30)
assert(itinerary().includes(' silhouette'))
mode=1
assert(journey().includes('travel-locked'))
for(const n of needed(rewards[5]))state.done[n]=today
unlock()
assert(!journey().includes('travel-locked'))
delete state.done[30]
assert(itinerary().includes('pals/travel.webp')&&!itinerary().includes(' silhouette'))
assert.equal(bag().split(' silhouette').length-1,221-guides.filter(i=>i!==0&&got(i)).length)
console.log('PASS: locked and earned illustrations, guide, knowledge, map, home and retained collections')
`,ctx)
