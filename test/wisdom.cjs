const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const node={close(){this.open=false},showModal(){this.open=true},addEventListener(){},querySelector(){return this},querySelectorAll(){return []},classList:{toggle(){},remove(){}},style:{setProperty(){}},setAttribute(){},documentElement:{scrollHeight:8000}}
node.lastChild=node
const location={hash:'#mark'},pushState=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{pushState,replaceState:pushState},
 localStorage:{getItem(){return '{"positions":{"1":550,"10029":2000}}'},setItem(k,v){this.raw=v}},
 innerHeight:800,scrollY:1000,scrollTo(x,y){ctx.scrollY=y},requestAnimationFrame:fn=>fn(),
 sessionStorage:{getItem(){return JSON.stringify({hash:location.hash,y:890,open:[2]})},removeItem(){}},
 console,setTimeout,clearTimeout,assert,src:[...require('../docs/study/genesis.json'),...require('../docs/study/mark.json'),...require('../docs/study/james.json'),...require('../docs/study/psalms.json'),...require('../docs/study/exodus.json'),...require('../docs/study/psalms2.json'),...require('../docs/study/hebrews.json'),...require('../docs/study/leviticus.json'),...require('../docs/study/numbers.json'),...require('../docs/study/deuteronomy.json'),...require('../docs/study/joshua.json'),...require('../docs/study/leviticus2.json'),...require('../docs/study/psalms3.json'),...['judges','ruth','matthew','samuel1','samuel2','psalms4','chronicles1','kings1','proverbs','song','ecclesiastes','job','kings2','amos','hosea','jonah','psalms5','isaiah','micah','nahum','chronicles2','zephaniah','habakkuk','jeremiah','psalms6','lamentations','obadiah','ezekiel','daniel'].flatMap(f=>require('../docs/study/'+f+'.json'))]})
for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
vm.runInContext(`
data=src;loaded=true
const batch=all.slice(551,646)
assert.equal(batch.length,95)
const images=new Set(),titles=new Set()
for(const d of batch){
 location.hash='#read-'+d.id;routing(true)
 const l=lesson(d.id),html=article(),ix=legId(d.segment+2)
 assert.equal(selected,d.id)
 assert.equal(l.title,d.title)
 assert.equal(l.words.length,2)
 assert.equal(l.questions.length,d.id>=20000?1:2)
 assert(l.sources.length>=6&&l.readings.length)
 for(const part of [l.image[0],esc(l.image[5]),'三譯本對讀','今日實踐','延伸閱讀','寫在手帳','lang="he"', d.id>=20000?'全卷閱讀地圖':'經文對讀','read:'+all[d.day].id,'read:'+all[d.day-2].id])assert(html.includes(part),d.day+' '+part)
 for(const [j,[name,url]] of l.sources.entries()){
  assert(url.startsWith('https://')&&(html.includes('data-a="ref:'+(j+1)+'"')||d.id>=20000&&html.includes(esc(url))),d.day+' '+url)
 }
 for(const v of [...l.readings,l.parallel,l.further].filter(Boolean))assert(html.includes(scripture(v)),d.day+' '+v)
 assert.equal(legIndex(ix),d.segment+2)
 assert.equal(ix,160+d.segment-35)
 assert(rewards[trailCompanion(l)][0].endsWith('旅伴'))
 images.add(l.image[0]);titles.add(l.title)
 assert(!got(ix))
 state.done[d.id]=today;unlock()
 assert.equal(got(ix),route.segments[d.segment].end===d.day)
 if(got(ix))assert(html.includes('gift:'+ix+'"'),d.day)
}
assert.equal(images.size,91)
assert.equal(titles.size,95)
for(let k=37;k<44;k++)legPage(k)
for(const v of vols.slice(11,16)){
 assert(bookFiles[v.pack][0]==='study/'+v.slug+'.json')
 assert(got(bookId(v.name)))
 act(v.slug);assert.equal(lib,v.lib)
}
assert(deep(all[635])&&deep(all[744])&&deep(all[779])&&deep(all[785])&&deep(all[786])&&deep(all[803])&&deep(all[804])&&deep(all[820])&&deep(all[821])&&deep(all[825])&&deep(all[826])&&deep(all[831])===(all[831].studyFile==='chronicles2')&&deep(all[844])&&deep(all[845])&&deep(all[867])&&deep(all[898])&&deep(all[906])&&deep(all[909])&&deep(all[929])&&deep(all[962])&&deep(all[1012])&&(deep(all[1095])&&!deep(finalPsalms.schedule[finalPsalms.items.length])))
assert(validate(JSON.parse(JSON.stringify(state))).prizes.includes(166))
assert(itinerary().includes('Day 552–646'))
offline()
console.log('PASS: 95 wisdom and kingdom articles, all references, images, links, five books and seven new stamps')
`,ctx)
