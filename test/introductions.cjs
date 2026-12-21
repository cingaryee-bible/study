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
 const numbered=first.kind==='書卷導論',p=numbered?first:first.preface
 assert(p?.guide&&p.kind==='書卷導論'&&p.name===b+'導論',b+' 缺少書卷導論')
 assert.equal(Number(!!first.preface)+Number(numbered),1,b+' duplicate introduction')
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
 location.hash='#intro-'+d.day;routing(true)
 assert.equal(selected,d.id,b)
 assert.equal(inPreface,!numbered,b)
 const s=article()
 for(const t of ['全卷閱讀地圖','三譯本對讀','讀經前的禱告','/312/','/2625/','/40/','註釋與參考資料',p.title])assert(s.includes(t),b+' '+t)
 assert(!/undefined|NaN|\\[object Object\\]|\\[[BIO]\\]/.test(s),b)
 const body=s.split('註釋與參考資料')[0].replace(/<[^>]*>/g,'')
 assert((body.match(/[一-龥]/g)||[]).length>=1800,b+' 導論過短，請按創世記覆核')
 for(const m of s.matchAll(/data-a="ref:(\\d+)"/g))assert(p.sources[+m[1]-1],b+' missing source '+m[1])
 if(!numbered){
  assert(entry(d).includes('data-a="intro:'+d.id+'"'),b+' 目錄')
  assert(!s.includes('data-a="complete:')&&s.includes('data-a="read:'+d.id+'"'),b+' 導論不得另計一天')
  act('read:'+d.id);assert(!inPreface&&article().includes('data-a="intro:'+d.id+'"'),b+' 首篇入口')
 }
 checked.add(b)
}
assert.equal(checked.size,firstBooks.size)
assert.equal(all.length,1460)
assert.equal(focus().day,1);assert.equal(totalDone(),0)
console.log('PASS: '+checked.size+' books, introductions, readings, notes, references, routes and unchanged progress')
`,ctx)
