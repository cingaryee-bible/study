const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},classList:{toggle(){},remove(){}},style:{setProperty(){}},setAttribute(){},documentElement:{scrollHeight:8000}}
node.lastChild=node
const location={hash:'#mark'},pushState=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{pushState,replaceState:pushState},
 localStorage:{getItem(){return '{"positions":{"1":550,"10029":2000}}'},setItem(k,v){this.raw=v}},
 innerHeight:800,scrollY:1000,scrollTo(x,y){ctx.scrollY=y},requestAnimationFrame:fn=>fn(),
 sessionStorage:{getItem(){return JSON.stringify({hash:location.hash,y:890,open:[2]})},removeItem(){}},
 console,setTimeout,clearTimeout,assert,src:[...require('../docs/study/genesis.json'),...require('../docs/study/mark.json'),...require('../docs/study/james.json'),...require('../docs/study/psalms.json'),...require('../docs/study/exodus.json'),...require('../docs/study/psalms2.json'),...require('../docs/study/hebrews.json'),...require('../docs/study/leviticus.json')]})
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
 act('book:'+books.findIndex(x=>x.name===v.name));assert.equal(lib,v.lib)
}
const segmentSizes=[19,7,14,13,16,16,15]
for(const [j,count] of segmentSizes.entries()){
 const ix=legId(j+9)
 assert.equal(ix,95+j);assert.equal(legIndex(ix),j+9)
 assert.equal(needed(rewards[ix]).length,count)
}
for(const d of all.slice(154,254)){
 scrollY=2040;act('read:'+d.id);assert.equal(scrollY,0)
 const html=article(),l=lesson(d.id)
 assert.equal(l.title,d.title)
 assert.equal(l.id,10000+d.day)
 const code=volume(d)?.code||'PSA'
 assert(!/undefined|NaN|object Object/.test(html),d.day)
 for(const p of ['三譯本對讀','lang="'+(code==='HEB'?'grc':'he')+'"','回應詩歌','今日實踐','註釋與參考資料','延伸閱讀','寫在手帳',l.image[0],l.song[2],'2625/'+code+'.','40/'+code+'.','312/'+code+'.'])assert(html.includes(p),d.day+' '+p)
 for(let n=1;n<=l.sources.length;n++)assert(html.includes('data-a="ref:'+n+'"'),d.day+' '+n)
 for(const r of l.readings)assert(html.includes('312/'+r[1].replace('/','.')+'.CSBT'),d.day)
 assert.equal(l.words.length,2)
 if(d.day===208||d.day===211)assert(articleGuides(d.id).includes(d.day===208?'約櫃':'以弗得'))
 if(d.day===254)assert(html.includes('read:10255'))
 state.done[d.id]=today;unlock()
 assert.equal(got(legId(d.segment+1)),d.day===route.segments[d.segment].end)
}
assert(got(bookId('出埃及記'))&&got(bookId('希伯來書')))
assert(!got(bookId('利未記'))&&!got(bookId('詩篇')))
assert(!deep(all[254]))
console.log('PASS: 100 new articles, 8 offline packs, 7 journeys, linked sources and versions, day 255 boundary, partial books and scroll')
`,ctx)
