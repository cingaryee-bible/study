const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const node={addEventListener(){},showModal(){},close(){},querySelector(){return this},querySelectorAll(){return []}}
const ctx=vm.createContext({document:node,window:node,history:{},localStorage:{getItem(){return null},setItem(){}},console,setTimeout,clearTimeout,assert,src:[...require('../docs/study/genesis.json'),...require('../docs/study/mark.json'),...require('../docs/study/james.json'),...require('../docs/study/psalms.json'),...require('../docs/study/exodus.json'),...require('../docs/study/psalms2.json'),...require('../docs/study/hebrews.json'),...require('../docs/study/leviticus.json'),...require('../docs/study/numbers.json'),...require('../docs/study/deuteronomy.json'),...require('../docs/study/joshua.json'),...require('../docs/study/leviticus2.json'),...require('../docs/study/psalms3.json')]})
for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
vm.runInContext(`
data=src;loaded=true
assert.equal(all.length,1460)
assert.equal(new Set(all.map(l=>l.id)).size,1460)
assert.equal(route.segments.length,98)
let last=0
for(const [j,s] of route.segments.entries()){
 assert.equal(s.start,last+1);last=s.end
 assert(all.slice(s.start-1,s.end).every(x=>x.segment===j))
 assert.equal(Math.floor((s.start-1)/365),Math.floor((s.end-1)/365))
}
let chapters=new Map(),total=0
for(const [i,l] of all.entries()){
 selected=l.id
 assert.equal(l.day,i+1)
 assert.equal(dayOf(l.id),i+1)
 const html=article()
 assert(!/undefined|NaN|\\[object Object\\]/.test(html),'render '+l.day)
 assert(html.includes('禱告')&&html.includes('完成今日研讀'))
 assert(html.includes('下一日')===(l.day<1460))
 if(l.gen){
   assert.equal(lesson(l.id).title,l.title)
   assert(html.includes('三譯本對讀'))
   assert.equal(l.gen,l.no)
 }else if(!l.refs.length)assert(l.review||topics[l.title]||l.kind==="歷史文化專題"&&lesson(l.id).sections.length===2,l.name)
 for(const [,k,a,b,end] of l.refs){
  assert(html.includes('312/'+k.replace('/','.')+'.CSBT'),k)
  assert.equal((chapters.get(k)?.b||0)+1,a,k)
  assert(a<=b&&b<=end);chapters.set(k,{b,end});total+=b-a+1
 }
}
assert.equal(total,31102);assert.equal(chapters.size,1189)
for(const [k,v] of chapters)assert.equal(v.b,v.end,k)
for(let i=0;i<4;i++){
 yearIndex=i;let html=fullRoute()
 assert.equal((html.match(/data-a="read:/g)||[]).length,365)
}
assert.equal(all[28].name,'馬可福音導論');assert.equal(all[29].name,'馬可福音 1:1–13')
assert.deepEqual([29,52,53,70,71,95].map(dayOf),[49,72,101,118,130,154])
assert.equal(all[154].book,'出埃及記')
state.start='2027-01-01'
assert.equal(at('2027-01-29').book,'馬可福音')
assert.equal(at('2027-02-18').id,29)
state.notes[29]={lines:['舊筆記','','',''],time:1};state.done[29]=today;state.stars[29]=true
state=validate(JSON.parse(JSON.stringify(state)));assert.equal(noteText(29).includes('舊筆記'),true)
assert(done(29)&&state.stars[29]&&!done(all[28].id))
for(const d of all.slice(0,28))state.done[d.id]=today
state.base=pending().id;state.skip=all.filter(x=>done(x.id)).map(x=>x.id)
assert.equal(queue()[0].day,29);assert.equal(queue()[20].day,50)
state.notes[10029]={lines:['馬可','','',''],time:5};state=validate(JSON.parse(JSON.stringify(state)))
assert(notebook().includes('馬可')&&state.notes[29].lines[0]==='舊筆記')
for(const d of all)state.done[d.id]=today
assert.equal(finishedBooks(),66);assert.equal(totalDone(),1460);assert(!pending());progress()
console.log('PASS: 1460 renderings, 98 sections, 1189 chapters, 31102 verse slots, backups and dates')
`,ctx)
