const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const node={close(){this.open=false},showModal(){this.open=true},addEventListener(){},querySelector(){return this},querySelectorAll(){return []},classList:{toggle(){},remove(){}},style:{setProperty(){}},setAttribute(){},documentElement:{scrollHeight:8000}}
node.lastChild=node
const location={hash:'#mark'},pushState=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{pushState,replaceState:pushState},
 localStorage:{getItem(){return '{"positions":{"1":550,"10029":2000}}'},setItem(k,v){this.raw=v}},
 innerHeight:800,scrollY:1000,scrollTo(x,y){ctx.scrollY=y},requestAnimationFrame:fn=>fn(),
 sessionStorage:{getItem(){return JSON.stringify({hash:location.hash,y:890,open:[2]})},removeItem(){}},
 console,setTimeout,clearTimeout,assert,src:[...require('../docs/study/genesis.json'),...require('../docs/study/mark.json'),...require('../docs/study/james.json'),...require('../docs/study/psalms.json'),...require('../docs/study/exodus.json'),...require('../docs/study/psalms2.json'),...require('../docs/study/hebrews.json'),...require('../docs/study/leviticus.json'),...require('../docs/study/numbers.json'),...require('../docs/study/deuteronomy.json'),...require('../docs/study/joshua.json'),...require('../docs/study/leviticus2.json'),...require('../docs/study/psalms3.json'),...['judges','ruth','matthew','samuel1','samuel2','psalms4','chronicles1','kings1','proverbs','song','ecclesiastes','job','kings2','amos','hosea','jonah','psalms5','isaiah','micah','nahum','chronicles2','zephaniah','habakkuk','jeremiah','psalms6','lamentations','obadiah','ezekiel','daniel','ezra','haggai','zechariah','esther','nehemiah','joel','malachi','between','luke','psalms7','acts','galatians','thessalonians1','thessalonians2','john','corinthians1','corinthians2','romans','philippians','philemon','colossians','ephesians','timothy1','titus','timothy2','peter1','peter2','jude','john1','john2','john3','revelation'].flatMap(f=>require('../docs/study/'+f+'.json'))]})
for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
vm.runInContext(`
data=src;loaded=true
const batch=all.slice(541,744)
assert.equal(batch.length,203)
const tail=src.filter(l=>l.day>=766&&l.day<=779)
assert.equal(src.length,744+tail.length+src.filter(l=>l.book==="以賽亞書").length+src.filter(l=>l.book==="彌迦書").length+src.filter(l=>l.book==="那鴻書").length+src.filter(l=>l.book==="歷代志下").length+src.filter(l=>l.book==="西番雅書").length+src.filter(l=>l.book==="哈巴谷書").length+src.filter(l=>l.studyFile==="jeremiah").length+src.filter(l=>(l.studyFile==="psalms6"||l.studyFile==="psalms7")).length+src.filter(l=>l.studyFile==="lamentations").length+src.filter(l=>l.studyFile==="obadiah").length+src.filter(l=>l.studyFile==="ezekiel").length+src.filter(l=>l.studyFile==="daniel").length+src.filter(l=>l.studyFile==="ezra").length+src.filter(l=>l.studyFile==="haggai").length+src.filter(l=>l.studyFile==="zechariah").length+src.filter(l=>l.studyFile==="esther").length+src.filter(l=>l.studyFile==="nehemiah").length+src.filter(l=>l.studyFile==="joel").length+src.filter(l=>l.studyFile==="malachi").length+src.filter(l=>l.studyFile==="between").length+src.filter(l=>l.studyFile==="luke").length+src.filter(l=>l.studyFile==="acts").length+src.filter(l=>l.studyFile==="galatians").length+src.filter(l=>l.studyFile==="thessalonians1").length+src.filter(l=>l.studyFile==="thessalonians2").length+src.filter(l=>l.studyFile==="john").length+src.filter(l=>l.studyFile==="corinthians1").length+src.filter(l=>l.studyFile==="corinthians2").length+src.filter(l=>l.studyFile==="romans").length+src.filter(l=>l.studyFile==="philippians").length+src.filter(l=>l.studyFile==="philemon").length+src.filter(l=>l.studyFile==="colossians").length+src.filter(l=>l.studyFile==="ephesians").length+src.filter(l=>l.studyFile==="timothy1").length+src.filter(l=>l.studyFile==="titus").length+src.filter(l=>l.studyFile==="timothy2").length+src.filter(l=>l.studyFile==="peter1").length+src.filter(l=>l.studyFile==="peter2").length+src.filter(l=>l.studyFile==="jude").length+src.filter(l=>l.studyFile==="john1").length+src.filter(l=>l.studyFile==="john2").length+src.filter(l=>l.studyFile==="john3").length+src.filter(l=>l.studyFile==="revelation").length)
assert(deep(all[764])&&deep(all[779])&&deep(all[785])&&deep(all[786])&&deep(all[803])&&deep(all[804])&&deep(all[820])&&deep(all[821])&&deep(all[825])&&deep(all[826])&&deep(all[831])===(all[831].studyFile==='chronicles2')&&deep(all[844])&&deep(all[845])&&deep(all[867])&&deep(all[898])&&deep(all[906])&&deep(all[909])&&deep(all[929])&&deep(all[962])&&deep(all[1012])&&(deep(all[1095])&&!deep(finalPsalms.schedule[finalPsalms.items.length])))
for(const [i,l] of tail.entries()){
 assert.equal(l.day,766+i)
 assert.equal(l.id,10751+i)
 assert(deep(all[l.day-1])&&trailCompanion(l)===companionIds.oilcat)
 location.hash='#read-'+l.id;routing(true)
 const body=article()
 for(const x of ['read:'+all[l.day-2].id,'read:'+all[l.day].id,'read:20683',l.image[0],esc(l.image[5].split('[')[0]),'今日實踐','寫在手帳'])assert(body.includes(x),l.day+' '+x)
 for(const pair of [...l.readings,l.parallel,l.further])assert(body.includes(scripture(pair)),l.day+' '+pair)
 assert(l.words.length===2&&l.questions.length===2&&l.compareGroups.length>=3)
}
assert.equal(new Set(src.filter(l=>l.book==='列王紀下'&&l.day!==695).map(l=>l.image[4])).size,17+tail.length)
assert.equal(bookFiles.length,74)
assert.equal(bookLists.length,bookFiles.length)
for(const [i,[file]] of bookFiles.entries()){
 const group=bookLists[i].map(d=>lesson(d.id))
 assert(validBook(group,i),file)
}
assert.deepEqual(psalmItems.slice(49,59).map(d=>d.day),Array.from({length:10},(_,i)=>666+i))
const pictures=new Set()
for(const d of batch){
 location.hash='#read-'+d.id;routing(true)
 const l=lesson(d.id),html=article(),ix=legId(d.segment+2)
 assert.equal(selected,d.id)
 assert.equal(l.title,d.title)
 assert.equal(l.words.length,2)
 assert.equal(l.questions.length,d.id>=20000?1:2)
 assert(l.sources.length>=6&&l.readings.length,d.day)
 assert(l.guide||l.sections.length>=2,d.day)
 for(const part of [l.image[0],paras([l.image[5]]),'三譯本對讀','今日實踐','延伸閱讀','寫在手帳','lang="'+(d.day<=551?'grc':'he')+'"','read:'+all[d.day].id,'read:'+all[d.day-2].id])assert(html.includes(part),d.day+' '+part)
 if(d.day>=647){
  pictures.add(l.image[4])
  assert(l.compareNote.includes('《新譯本》')&&l.compareNote.includes('《和合本修訂版》')&&l.compareNote.includes('《中文標準譯本》'),d.day)
  for(const [j,[name,url]] of l.sources.entries()){
   assert(url.startsWith('https://')&&(html.includes('data-a="ref:'+(j+1)+'"')||d.id>=20000&&html.includes(esc(url))),d.day+' '+url)
  }
  for(const v of [...l.readings,l.parallel,l.further].filter(Boolean))assert(html.includes(scripture(v)),d.day+' '+v)
  assert.equal(legIndex(ix),d.segment+2)
  assert.equal(ix,184+d.segment-42)
  assert(rewards[trailCompanion(l)][0].endsWith('旅伴'))
  assert(!got(ix))
  state.done[d.id]=today;unlock()
  assert.equal(got(ix),route.segments[d.segment].end===d.day)
  if(got(ix))assert(html.includes('gift:'+ix+'"'),d.day)
 }
}
assert.equal(pictures.size,95)
for(let k=44;k<52;k++)legPage(k)
for(const v of vols.slice(16)){
 assert(bookFiles[v.pack][0]==='study/'+v.slug+'.json')
 assert.equal(got(bookId(v.name)),!['2KI','ISA','MIC','NAM','2CH','ZEP','HAB','JER','LAM','OBA','EZK','DAN','EZR','HAG','ZEC','EST','NEH','JOL','MAL','INT','LUK','ACT','GAL','1TH','2TH','JHN','1CO','2CO','ROM','PHP','PHM','COL','EPH','1TI','TIT','2TI','1PE','2PE','JUD','1JN','2JN','3JN','REV'].includes(v.code))
 act(v.slug);assert.equal(lib,v.lib)
}
assert(!got(191)&&!got(118))
for(const d of all.slice(365,646))state.done[d.id]=today
unlock()
assert(got(191)&&!got(118))
assert(validate(JSON.parse(JSON.stringify(state))).prizes.includes(191))
assert(deep(all[743])&&deep(all[744])&&deep(all[779])&&deep(all[785])&&deep(all[786])&&deep(all[803])&&deep(all[804])&&deep(all[820])&&deep(all[821])&&deep(all[825])&&deep(all[826])&&deep(all[831])===(all[831].studyFile==='chronicles2')&&deep(all[844])&&deep(all[845])&&deep(all[867])&&deep(all[898])&&deep(all[906])&&deep(all[909])&&deep(all[929])&&deep(all[962])&&deep(all[1012])&&(deep(all[1095])&&!deep(finalPsalms.schedule[finalPsalms.items.length])))
assert(itinerary().includes('Day 647–744'))
offline()
console.log('PASS: 203 articles, 95 distinct collections, 52 reading packs, second year completion and unaltered book stamps')
`,ctx)

// Offline coverage is a technical check, separate from the editorial reading log.
const packs=vm.runInContext('bookFiles',ctx)
const year3=new Set()
for(const group of packs){
 const [source]=group
 for(const x of JSON.parse(fs.readFileSync('docs/'+source,'utf8'))){
  if(x.day<731||x.day>1095)continue
  assert(!year3.has(x.day),'duplicate day '+x.day)
  year3.add(x.day)
  const image='study/'+x.image[0]
  assert(!image.includes('://')&&fs.statSync('docs/'+image).size>0,image)
  assert.equal(group.filter(f=>f===image).length,1,'Day '+x.day+' must download '+image)
 }
}
assert.equal(year3.size,365)
