const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const node={showModal(){this.open=true},addEventListener(){},querySelector(){return this},querySelectorAll(){return []},classList:{toggle(){},remove(){}},style:{setProperty(){}},setAttribute(){},documentElement:{scrollHeight:8000}}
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
for(const [j,ls] of bookLists.entries()){
 const rows=src.filter(x=>ls.some(y=>y.id===x.id))
 assert(validBook(rows,j),j)
}
for(const v of vols){
 location.hash='#'+v.slug;routing(true);assert.equal(lib,v.lib)
 const list=library()
 for(const d of all.filter(l=>l.book===v.name))assert(list.includes('read:'+d.id+'"'),d.day)
 if(v.slug==='between'){
  assert(!books.some(x=>x.name===v.name))
  assert(volLinks().includes('between"'));lib=0;act(v.slug)
 }else act('book:'+books.findIndex(x=>x.name===v.name))
 assert.equal(lib,v.lib)
}
const segmentSizes=[19,7,14,13,16,17,15]
for(const [j,count] of segmentSizes.entries()){
 const ix=legId(j+9)
 assert.equal(ix,95+j);assert.equal(legIndex(ix),j+9)
 assert.equal(needed(rewards[ix]).length,count)
}
for(const d of all.slice(155,256)){
 scrollY=2040;act('read:'+d.id);assert.equal(scrollY,0)
 const html=article(),l=lesson(d.id)
 assert.equal(l.title,d.title)
 assert.equal(l.id,d.id)
 const code=volume(d)?.code||'PSA'
 assert(!/undefined|NaN|object Object/.test(html),d.day)
 for(const p of ['三譯本對讀','lang="'+(code==='HEB'?'grc':'he')+'"','今日實踐','註釋與參考資料','延伸閱讀','寫在手帳',l.image[0],'2625/'+code+'.','40/'+code+'.','312/'+code+'.'])assert(html.includes(p),d.day+' '+p)
 for(let n=1;n<=l.sources.length;n++)assert(html.includes('data-a="ref:'+n+'"'),d.day+' '+n)
 for(const r of l.readings)assert(html.includes(scripture(r)),d.day)
 assert.equal(l.words.length,2)
 if(d.id===10208||d.id===10211)assert(articleGuides(d.id).includes(d.id===10208?'約櫃':'以弗得'))
 if(d.id===10254)assert(html.includes('read:10255'))
 state.done[d.id]=today;unlock()
 assert.equal(got(legId(d.segment+1)),d.day===route.segments[d.segment].end)
}
assert(got(bookId('出埃及記'))&&got(bookId('希伯來書')))
assert(!got(bookId('利未記'))&&!got(bookId('詩篇')))
assert(deep(all[254]))
assert.equal(bookLists.length,74)
assert.equal(legLists.length,52)
assert.equal(rewards[102][0],'曠野旅伴')
assert.equal(legId(16),110)
assert.equal(legId(24),118)
for(const d of all.slice(0,155))state.done[d.id]=today
unlock()
const pictures=new Set()
for(const d of all.slice(256,370)){
 const k=d.segment+1,id=legId(k)
 assert.equal(legIndex(id),k)
 assert.equal(rewards[id][2],'leg')
 assert(!got(id)&&got(118)===(d.day>365))
 scrollY=2080;act('read:'+d.id);assert.equal(scrollY,0)
 const html=article(),l=lesson(d.id)
 assert.equal(l.title,d.title)
 assert.equal(l.day,d.day)
 assert(!/undefined|NaN|object Object/.test(html),d.day)
 assert(l.readings.length&&l.words.length===2,d.day)
 if(!l.guide){
  if(l.rereadHint){
   assert(!l.trail?.length&&l.observe?.trim()&&l.rereadHint.trim(),d.day)
   assert(html.includes('觀察問題')&&html.includes('再讀提示（選看）'),d.day)
   assert(/<details[^>]*class="[^"]*reread[^"]*"[^>]*>/.test(html),d.day)
   assert(!/<details(?=[^>]*reread)[^>]* open[ >]/.test(html),d.day)
  }else assert.equal(l.trail?.length,3,'legacy outline Day '+d.day)
 }
 for(const p of ['三譯本對讀','lang="he"','今日實踐','註釋與參考資料','延伸閱讀','寫在手帳',l.image[0],'read:'+all[d.day].id])assert(html.includes(p),d.day+' '+p)
 for(let n=1;n<=l.sources.length;n++)assert(html.includes('data-a="ref:'+n+'"'),d.day+' '+n)
 for(const r of l.readings)assert(html.includes(scripture(r)),d.day)
 pictures.add(l.image[0])
 state.done[d.id]=today;unlock()
 assert.equal(got(id),d.day===route.segments[d.segment].end)
}
assert.equal(pictures.size,111)
for(const b of ['利未記','民數記','申命記','約書亞記'])assert(got(bookId(b)))
assert(got(118)&&!got(bookId('詩篇')))
assert(deep(all[365])&&deep(all[544])&&deep(all[635])&&deep(all[744])&&deep(all[779])&&deep(all[785])&&deep(all[786])&&deep(all[803])&&deep(all[804])&&deep(all[820])&&deep(all[821])&&deep(all[825])&&deep(all[826])&&deep(all[831])===(all[831].studyFile==='chronicles2')&&deep(all[844])&&deep(all[845])&&deep(all[867])&&deep(all[898])&&deep(all[906])&&deep(all[909])&&deep(all[929])&&deep(all[962])&&deep(all[1012])&&(deep(all[1095])&&!deep(finalPsalms.schedule[finalPsalms.items.length])))
legPage(24);offline()
assert(validate(JSON.parse(JSON.stringify(state))).prizes.includes(118))
console.log('PASS: 215 studies from Exodus, 36 offline packs, 52 journey stamps, linked sources, day 745 introduction and scroll')
`,ctx)
