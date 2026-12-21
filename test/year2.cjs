const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const node={showModal(){this.open=true},addEventListener(){},querySelector(){return this},querySelectorAll(){return []},classList:{toggle(){},remove(){}},style:{setProperty(){}},setAttribute(){},documentElement:{scrollHeight:8000}}
node.lastChild=node
const location={hash:'#mark'},pushState=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{pushState,replaceState:pushState},
 localStorage:{getItem(){return '{"positions":{"1":550,"10029":2000}}'},setItem(k,v){this.raw=v}},
 innerHeight:800,scrollY:1000,scrollTo(x,y){ctx.scrollY=y},requestAnimationFrame:fn=>fn(),
 sessionStorage:{getItem(){return JSON.stringify({hash:location.hash,y:890,open:[2]})},removeItem(){}},
 console,setTimeout,clearTimeout,assert,src:[...require('../docs/study/genesis.json'),...require('../docs/study/mark.json'),...require('../docs/study/james.json'),...require('../docs/study/psalms.json'),...require('../docs/study/exodus.json'),...require('../docs/study/psalms2.json'),...require('../docs/study/hebrews.json'),...require('../docs/study/leviticus.json'),...require('../docs/study/numbers.json'),...require('../docs/study/deuteronomy.json'),...require('../docs/study/joshua.json'),...require('../docs/study/leviticus2.json'),...require('../docs/study/psalms3.json'),...['judges','ruth','matthew','samuel1','samuel2','psalms4'].flatMap(f=>require('../docs/study/'+f+'.json'))]})
for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
vm.runInContext(`
data=src;loaded=true
const batch=all.slice(365,544)
const songs=new Set(),images=new Set(),notes=new Set()
for(const d of batch){
 location.hash='#read-'+d.id;routing(true)
 const l=lesson(d.id),html=article(),ix=legId(d.segment+2)
 assert.equal(selected,d.id)
 assert.equal(l.title,d.title)
 assert.equal(l.words.length,2)
 assert(l.sources.length&&l.readings.length)
 assert(l.song[3].length>=39&&/^[a-zA-Z0-9_-]{11}$/.test(l.song[2]),d.day)
 for(const part of ['聽歌詞，回到經文',esc(l.song[0]),l.song[2],l.song[3],l.image[0],esc(l.image[5]),'三譯本對讀','今日實踐','回應詩歌','延伸閱讀','寫在手帳',l.book==='馬太福音'?'lang="grc"':'lang="he"'])assert(html.includes(part),d.day+' '+part)
 for(const [j,[name,url]] of l.sources.entries()){
  assert(url.startsWith('https://')&&html.includes('data-a="ref:'+(j+1)+'"'),d.day+' '+url)
 }
 assert(!html.includes('從創世記到出埃及記')&&!html.includes('回到詩篇第一篇，接着讀馬可福音'))
 songs.add(l.song[2]);notes.add(l.song[3]);images.add(l.image[0])
 assert(!got(ix))
 state.done[d.id]=today;unlock()
 assert.equal(got(ix),route.segments[d.segment].end===d.day)
 if(got(ix))assert(html.includes('gift:'+ix+'"'),d.day)
}
for(const s of [songs,images,notes])assert.equal(s.size,179)
assert(!got(118)&&got(130)&&!deep(all[544]))
assert(validate(JSON.parse(JSON.stringify(state))).prizes.includes(130))
for(const d of psalmItems)assert(psalmLibrary().includes('read:'+d.id+'"'))
for(let k=25;k<37;k++)legPage(k)
offline()
console.log('PASS: 179 new deep links, songs, notes, images, references, 12 journey stamps, 48 Psalms, day 545 boundary')
`,ctx)
