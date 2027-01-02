const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000},setAttribute(){},showModal(){this.open=true},close(){this.open=false}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{replaceState:set,pushState:set},scrollY:0,scrollTo(){},innerHeight:800,requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const name of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+name+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext('bookFiles',ctx)
ctx.packs=paths.map(([file])=>JSON.parse(fs.readFileSync('docs/'+file,'utf8')))
// Every route entry must still be accessible through a single local download pack.
for(const files of paths) for(const file of files) assert(fs.statSync('docs/'+file).size>0,file)
vm.runInContext(`
data=packs.flat();loaded=true
assert.equal(data.length,1460)
assert.equal(bookLists.flat().length,1460)
assert.equal(new Set(data.map(d=>d.id)).size,1460)
assert.equal(all.filter(d=>d.kind==='書卷導論').length,66)
assert.equal(new Set(all.filter(d=>d.kind==='書卷導論').map(d=>d.book)).size,66)
for(const [i,pack] of packs.entries()){
 assert(validBook(pack,i),'pack '+i)
 assert.deepEqual([...pack].map(d=>d.id),[...bookLists[i]].map(d=>d.id))
}
for(const d of all){
 const l=lesson(d.id)
 assert(l&&l.id===d.id,'day '+d.day)
 if(d.day<1279)continue
 const dev=l.devotion.slice(1).join('').replace(/\\s/g,'')
 assert(dev.length>=250&&dev.length<=350&&dev.includes('我們'),'devotion '+d.day)
 assert(l.compareGroups?.length&&l.compareGroups.every(g=>g.phrases.length===3))
 assert(l.image[0]&&l.words.length&&l.sources.length&&l.action&&l.prayer)
}
assert.equal(all.at(-1).id,11460)
assert.equal(rewards[340][0],'送水旅伴')
assert.deepEqual(needed(rewards[340]),[11452,11453,11454,11455,11456,11457,11458,11459,11460])
// Reading all chapters earns the book stamp. The closing study is still needed for the companion.
state=initial()
for(const d of all.slice(0,-1))state.done[d.id]='2027-01-01'
state.stars[11460]=true
state.notes[31445]={lines:['啟十三','守住','舊記錄','禱告'],time:21}
state.notes[11460]={lines:['最後一日','白白','','我願祢來'],time:22}
unlock()
assert(got(bookId('啟示錄'))&&!got(340))
assert.equal(albumCount(),66)
assert.equal(totalDone(),1459)
assert.equal(focus().id,11460)
assert.deepEqual(missing(rewards[340]),[11460])
selected=11460
const endArticle=article()
assert(endArticle.includes('read:11459"')&&!endArticle.includes('下一日')&&!endArticle.includes('learn:340-0'))
state.done[11460]='2027-01-02'
assert.deepEqual(unlock(),[340])
assert.equal(totalDone(),1460)
assert(!pending())
assert.equal(nextGift(),'')
state=validate(JSON.parse(JSON.stringify(state)))
assert.equal(totalDone(),1460)
assert(state.stars[11460])
assert.equal(state.notes[31445].lines[3],'禱告')
assert.equal(state.notes[11460].lines[1],'白白')
assert.equal(state.notes[11460].lines[3],'我願祢來')
// Check the actual links in each opened card, including passages from different chapters.
const finalCards=[
 [334,[11427,11428],['REV.7.9-17','REV.6.15-17']],
 [335,[11436],['PSA.141']],
 [336,[11435,11443],['PSA.150.5-6','PSA.140.1']],
 [337,[11450],['REV.17.3-6,18']],
 [338,[11448,11451],['REV.18.11-19','REV.15.2-4']],
 [339,[11456],['REV.21.12-17,21,25']],
 [340,[11455,11458],['REV.22.16-17','REV.21.5-7']]
]
for(const [reward,links,locations] of finalCards){
 const [card]=notesFor(reward)
 assert.deepEqual(card[1],links)
 assert(got(reward))
 let html=''
 knowledge(reward,0,(_,rendered)=>{html=rendered})
 assert(html.includes(card[0])||html.includes(card[5]))
 for(const chapter of locations){
  assert(html.includes('/bible/312/'+encodeURIComponent(chapter)+'.CSBT'),reward+' '+chapter)
 }
 for(const l of all.filter(d=>d.day>=1428)){
  assert.equal(articleGuides(l.id).includes(asGuide(reward)),links.includes(l.id),reward+' '+l.day)
 }
}
assert.equal(dateOf(340),'2027-01-02')
assert.equal(dateOf(bookId('啟示錄')),'2027-01-01')
assert(!unlock().length)
for(const id of [11455,11458])assert(articleGuides(id).includes(asGuide(340)))
delete state.done[11459]
assert.equal(focus().id,11459)
assert(got(340))
state.done[11459]='2027-01-03'
assert(!unlock().length)
assert.equal(dateOf(340),'2027-01-02')
console.log('PASS: all 1460 readings, 66 introductions, download packs, final day, companion and restored dates')
`,ctx)
