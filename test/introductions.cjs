// Run in release.cjs BEFORE generating an installable shell. No hard-coded volume list.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},classList:{toggle(){},remove(){}},style:{setProperty(){}},setAttribute(){},showModal(){this.open=true},close(){this.open=false},documentElement:{scrollHeight:1000}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{pushState:set,replaceState:set},innerHeight:800,scrollY:0,scrollTo(){},requestAnimationFrame:f=>f(),localStorage:{getItem(){return null},setItem(){}},clearTimeout,setTimeout,console,assert})
for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext("bookFiles.map(pack=>pack[0])",ctx)
for(const file of fs.readdirSync('docs/study').filter(f=>f.endsWith('.json'))){
 const path='study/'+file
 if(!paths.includes(path)){
  const rows=JSON.parse(fs.readFileSync('docs/'+path,'utf8'))
  assert(!(Array.isArray(rows)&&rows.some(row=>row?.book&&row.id)),'未登記研讀書卷 '+path)
 }
}
ctx.src=paths.flatMap(path=>JSON.parse(fs.readFileSync('docs/'+path,'utf8')))
vm.runInContext(`
data=src;loaded=true
const published=all.filter(deep)
const checked=new Set(),required=new Set(published.map(d=>d.book).filter(n=>books.some(b=>b.name===n)))
const seenTitles=new Set()
for(const l of data){
 if(!books.some(b=>b.name===l.book))continue
 assert(required.has(l.book),'Book has no active reader: '+l.book)
 if(l.preface||l.kind==='書卷導論')assert.equal(l.id,firstBooks.get(l.book)?.id,'Unexpected introduction: '+l.name)
}
for(const b of required){
 const d=all.find(l=>l.book===b), first=lesson(d.id)
 assert(first&&firstBooks.get(b)?.id===d.id,b+' missing first study')
 const p=first
 assert(p?.guide&&p.kind==='書卷導論'&&p.name===b+'導論',b+' 缺少書卷導論')
 assert(!first.preface,b+' duplicate introduction')
 assert(!seenTitles.has(p.title)&&p.title&&p.lead,b+' missing or repeated title')
 seenTitles.add(p.title)
 const guide=p.guide
 for(const k of ['opening','names','authorship','audience','setting','themes','cautions']){
  assert(guide[k]?.length>=2&&guide[k].slice(1).join('').length>=100,b+' 請覆核 '+k)
 }
 assert(guide.outlineNote&&guide.explore.length>=3&&p.outline.length>=3&&p.outline.every(a=>a.length===3&&a.every(Boolean)),b+' 缺少閱讀地圖或問題')
 assert(p.words.length&&p.words.every(w=>w.length>=5&&/[א-תΑ-ωἀ-῿]/u.test(w[0])&&w[3]&&w[4]),b+' 原文與上下文')
 assert(p.image?.[4]?.startsWith('https:')&&p.image[5]&&p.devotion.length>=3&&p.questions.length&&p.prayer&&p.action&&p.further[2],b+' 圖片、默想或延伸閱讀')
 assert(p.sources.length>=6&&p.sources.every(s=>s[1].startsWith('https://')),b+' 缺少資料來源')
 assert((p.compareNote||p.comparePrompt)&&!p.song,b+' 譯本或詩歌')
 location.hash='#read-'+d.id;routing(true)
 assert.equal(selected,d.id,b)
 assert.equal(dayOf(selected),d.day,b)
 const s=article()
 for(const t of ['全卷閱讀地圖','三譯本對讀','讀經前的禱告','/312/','/2625/','/40/','註釋與參考資料',p.title])assert(s.includes(t),b+' '+t)
 assert(!/undefined|NaN|\\[object Object\\]|\\[[BIO]\\]/.test(s),b)
 if(d.id===1||guide.sample||guide.research){
  assert(guide.sample&&guide.research?.length>1&&p.readings.length,b+' 試讀與延伸研究')
  const split=s.split('<details class="research"><summary>')
  assert.equal(split.length,2,b+' 延伸研究應預設收起')
  const [core,extra]=split
  assert(core.indexOf('全卷閱讀地圖')<core.indexOf(guide.authorship[0])&&core.includes('全卷閱讀地圖'))
  assert.equal(core.split('data-a="versions:').length-1,1,b+' 主文只放一個試讀入口')
  for(const text of [guide.sample,...guide.explore,p.action,p.prayer])assert(core.includes(text),b+' 初讀缺項')
  assert(extra.includes(guide.research[0])&&extra.includes('三譯本對讀 · '))
  for(let i=0;i<p.readings.length;i++)assert((i?extra:core).includes('data-a="versions:'+i+'"'))
  if(d.id===1){
   assert(p.minutes>=15&&p.minutes<=20)
   assert.equal(p.minutes,by(1).minutes)
   assert.equal(p.readings.length,5)
   assert(p.action.includes('第 155 日')&&extra.includes('日後重溫的經文'))
  }
 }
 const body=s.split('註釋與參考資料')[0].replace(/<[^>]*>/g,'')
 assert((body.match(/[一-龥]/g)||[]).length>=1800,b+' 導論過短，請按創世記覆核')
 for(const m of s.matchAll(/data-a="ref:(\\d+)"/g))assert(p.sources[+m[1]-1],b+' missing source '+m[1])
 assert(s.includes('data-a="complete:'+d.id+'"')&&s.includes('data-a="edit:'+d.id+'"'))
 assert(!s.includes('不另計日數'))
 checked.add(b)
}
assert.equal(checked.size,25)
assert.equal(firstBooks.size,66)
assert.equal(all.filter(l=>l.kind==='書卷導論').length,66)
for(const b of books){
 const d=firstBooks.get(b.name)
 assert.equal(d,all.find(l=>l.book===b.name))
 assert.equal(d.refs.length,0)
 assert.equal(all[d.day].book,d.book)
 assert(all[d.day].refs.length||d.day===1&&all[1].kind==='歷史文化專題'&&all[2].refs.length)
 selected=d.id
 const html=article()
 assert(html.includes('完成今日研讀')&&html.includes('read:'+all[d.day].id+'"'))
 if(!deep(d))assert(d.prompt&&html.includes(d.prompt)&&html.includes('全卷閱讀次序'))
 selected=all[d.day].id
 assert(article().includes('重溫'+d.book+'導論'))
}
for(const [key,day] of Object.entries(route.legacyIntro)){
 location.hash='#intro-'+key;routing(true);assert.equal(dayOf(selected),day)
}
assert.equal(paired.length,34)
for(const d of paired){
 const [left,right]=d.parts
 assert(d.refs.reduce((n,r)=>n+r[3]-r[2]+1,0)<=32)
 const old=initial()
 old.done[left]=today;old.stars[right]=true
 old.notes[left]={lines:['甲','','','']};old.notes[right]={lines:['乙','','','']}
 const a=validate(old)
 assert(!a.done[d.id]&&a.done[left]&&a.stars[d.id])
 old.done[right]=today
 const v=validate(old)
 assert(v.done[d.id]&&v.notes[d.id].lines[0].includes('甲')&&v.notes[d.id].lines[0].includes('乙'))
 assert.deepEqual(validate(v),v)
 for(const id of d.parts){location.hash='#read-'+id;routing(true);assert.equal(selected,d.id)}
}
const old=initial()
old.done[10073]=today;old.notes[10073]={lines:['保留的詩篇筆記','','','']}
const migrated=validate(old)
assert(!migrated.done[20073]&&migrated.done[10073]&&migrated.notes[10073].lines[0]==='保留的詩篇筆記')
assert.equal(by(20073).day,73);assert.equal(by(10073).day,74)

assert.equal(all.length,1460)
assert.equal(focus().day,1);assert.equal(totalDone(),0)
console.log('PASS: '+checked.size+' full studies, 66 numbered introductions, 34 paired days, readings, notes, references, routes and unchanged progress')
`,ctx)
