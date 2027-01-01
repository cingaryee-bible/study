// Regressions in explicit references. Editors still check unstated dependencies,
// personal application and prompts for which the reader would need a prior day.
const fs=require('node:fs'), assert=require('node:assert/strict')
const dir=__dirname+'/../docs/study/'
const reviewed=require('../CANONICAL_REVIEW_PROGRESS.json').fullTextRead.at(-1)[1]
const year=fs.readdirSync(dir).filter(f=>f.endsWith('.json'))
  .flatMap(f=>JSON.parse(fs.readFileSync(dir+f,'utf8'))).filter(x=>x.day<=reviewed).sort((x,y)=>x.day-y.day)
const plan=JSON.parse(fs.readFileSync(__dirname+'/../docs/route.js','utf8').split('=').slice(1).join('=').trim().replace(/;$/,''))
const ends=new Map(plan.days.flatMap(d=>d.refs.map(([,path,,,end])=>[path,end])))
const code={士:'JDG',得:'RUT',代上:'1CH',箴:'PRO',歌:'SNG',傳:'ECC',伯:'JOB',摩:'AMO',何:'HOS',創:'GEN',出:'EXO',利:'LEV',民:'NUM',申:'DEU',書:'JOS',詩:'PSA',可:'MRK',雅:'JAS',來:'HEB',
  太:'MAT',路:'LUK',約:'JHN',約壹:'1JN',徒:'ACT',羅:'ROM',撒上:'1SA',撒下:'2SA',王上:'1KI',王下:'2KI',代下:'2CH',拿:'JON',賽:'ISA',彌:'MIC',鴻:'NAM',番:'ZEP',哈:'HAB',耶:'JER',哀:'LAM',俄:'OBA',結:'EZK',但:'DAN',拉:'EZR',該:'HAG',亞:'ZEC',斯:'EST',尼:'NEH',珥:'JOL',瑪:'MAL'}
// An integration can start its readings in a different book (Day 777).
// Derive the host book from the scheduled main passages.
const book=Object.fromEntries(plan.days.filter(d=>d.refs.length).map(d=>[d.book,d.refs[0][1].split('/')[0]]))
const abbrev={...book,...code}
const ref=new RegExp('('+Object.keys(abbrev).sort((a,b)=>b.length-a.length).join('|')+')?\\s*(\\d+)[:：](\\d+(?:[–－-]\\d+)?(?:、\\d+(?![\\d:：])(?:[–－-]\\d+)?)*)','g')
function ranges(s){
 return s.split('、').map(part=>{const [a,b=a]=part.split(/[–－-]/).map(Number);return [a,b]})
}
function check(a,q){
 const why='Day '+a.day+' · '+q
 const allowed=a.readings.map(([label,path])=>{
  const part=label.split(/[:：]/)[1]
  return [path,part?ranges(part):[[1,ends.get(path)??Infinity]]]
 })
 function verify(path,part){
  for(const [a,b] of ranges(part)){
   assert.ok(allowed.some(([p,rs])=>path===p&&rs.some(([l,h])=>l<=a&&a<=b&&b<=h)),why+' ('+path+' '+part+')')
  }
 }
 // A history feature may use a single Scripture book other than its section title.
 const hosts=new Set(allowed.map(([p])=>p.split('/')[0]))
 const host=book[a.book]||(hosts.size===1?[...hosts][0]:undefined)
 // Resolve every chapter, including contracted ranges such as 第五至七章.
 function ordinal(part){
  const digits='零一二三四五六七八九'
  let total=0,unit=0
  for(const c of part){
   if(c==='百'||c==='十'){total+=(unit||1)*(c==='百'?100:10);unit=0}
   else unit=unit*10+(c==='〇'?0:c==='兩'?2:digits.includes(c)?digits.indexOf(c):Number(c))
  }
  return total+unit
 }
 for(const [,first,last=first] of q.matchAll(/第\s*([零〇一二三四五六七八九十百兩\d]+)(?:\s*[至到–－-]\s*第?\s*([零〇一二三四五六七八九十百兩\d]+))?\s*章/g)){
  const lo=ordinal(first),hi=ordinal(last)
  assert(hi>=lo&&hi-lo<allowed.length,why+' (章 '+first+'–'+last+')')
  for(let n=lo;n<=hi;n++)assert(allowed.some(([p])=>p===host+'/'+n),why+' (章 '+n+')')
 }
 // 詩篇 uses 篇 and paired psalms do not share a verse count.
 if(a.book==='詩篇'){
  for(const [,first,last=first] of q.matchAll(/第\s*([零〇一二三四五六七八九十百兩\d]+)(?:\s*[至到–－-]\s*第?\s*([零〇一二三四五六七八九十百兩\d]+))?\s*篇/g)){
   const lo=ordinal(first),hi=ordinal(last)
   assert(hi>=lo&&hi-lo<allowed.length,why)
   for(let n=lo;n<=hi;n++)assert(allowed.some(([p])=>p==='PSA/'+n),why)
  }
 }
 let target=host
 for(const match of q.matchAll(ref)){
  const [,name,ch,part]=match
  // In 找出 4:8, 圈出 4:8 or 標出 4:8 the final 出 belongs to the verb. An explicit 出 4:8
  // (including 找出出 4:8) still identifies Exodus.
  const verb=name==='出' && /[找圈標]$/.test(q.slice(0,match.index))
  if(name&&!verb)target=abbrev[name]
  verify(target+'/'+ch,part)
 }
 if(allowed.length===1){
  for(const [,part] of q.matchAll(/第\s*(\d+(?:\s*[、–－和及至到與-]\s*第?\s*\d+)*)\s*節/g))
   verify(allowed[0][0],part.replace(/[\s第]/g,'').replace(/[和及與]/g,'、').replace(/[至到]/g,'–'))
 }
}
assert(reviewed>=365)
assert.equal(year.length,reviewed)
let count=0
for(const [i,a] of year.entries()){
 assert.equal(a.day,i+1)
 assert(a.questions?.length)
 for(const q of a.questions){check(a,q);count++}
}
assert.throws(()=>check(year[8],'比較創 2:1–3 和出 39:32 至 40:33。'),/Day 9 /)
assert.throws(()=>check(year[8],'先讀創 2:4。'),/Day 9 /)
assert.throws(()=>check(year[36],'把第 4 節和第 32 節放在一起。'),/Day 37 /)
assert.throws(()=>check(year[369],'先看書 2:10，再讀書 4:21。'),/Day 370 /)
assert.throws(()=>check(year[372],'重讀書 24:31。'),/Day 373 /)
if(reviewed>=382){
 assert.throws(()=>check(year[381],'把第七章和第十二章的渡口對讀，誰的位置改變了？'),/Day 382 /)
 check(year[381],'第十二章記下甚麼？')
}
if(reviewed>=404){
 assert.throws(()=>check(year[400],'第 13 節才揭露甚麼？'),/Day 401 /)
 assert.throws(()=>check(year[403],'詩 91:15 說甚麼？'),/Day 404 /)
 check(year[403],'比較第 6 和 11 節。')
}
if(reviewed>=415){
 assert.throws(()=>check(year[410],'第 8 和第 32 節都說天父知道。'),/Day 411 /)
 assert.throws(()=>check(year[413],'從第五至七章選一句。'),/Day 414 /)
 assert.throws(()=>check(year[414],'讀 7:12。'),/Day 415 /)
 check(year[410],'第 31 和第 32 節。')
 check(year[414],'讀 7:21–29。')
}
if(reviewed>=425){
 assert.throws(()=>check(year[421],'第 5 章的讀者又憑甚麼知道？'),/Day 422 /)
 assert.throws(()=>check(year[421],'讀雅 1:5。'),/Day 422 /)
 check(year[421],'比較第 2 節和第 20 節。')
}
if(reviewed>=435){
 assert.throws(()=>check(year[432],'比較太 8:29 和 14:33。'),/Day 433 /)
 assert.throws(()=>check(year[433],'回去讀完何 6:4–6，再看飯桌。'),/Day 434 /)
 check(year[432],'再讀第 29、31、34 節。')
}
if(reviewed>=445){
 for(const a of year.slice(435))for(const q of [a.action,a.observe,a.rereadHint].filter(Boolean))check(a,q)
 assert.throws(()=>check(year[443],'把太 5:9–10 一起讀出來。'),/Day 444 /)
 assert.throws(()=>check(year[442],'先讀王上 10:1–9。'),/Day 443 /)
 check(year[442],'第 41、42、49 節。')
}
if(reviewed>=455){
 assert.throws(()=>check(year[445],'重讀太 6:19–21。'),/Day 446 /)
 assert.throws(()=>check(year[449],'第 32 節是誰開口？'),/Day 450 /)
 assert.throws(()=>check(year[450],'第 25 節提過甚麼？'),/Day 451 /)
 check(year[450],'第 35 和 37 節。')
}
if(reviewed>=475){
 check(year[465],'第 3、4 篇合讀。詩 3:8 和 4:8 有何異同？')
 check(year[467],'第六至七篇，詩 6:10 和 7:16。')
 assert.throws(()=>check(year[465],'詩 3:9 的動作是甚麼？'),/Day 466 /)
 assert.throws(()=>check(year[467],'先讀第八篇。'),/Day 468 /)
 assert.throws(()=>check(year[474],'請把第 24 至 27 節一起讀。'),/Day 475 /)
 assert.throws(()=>check(year[474],'詩 18:24 和 18:25 有何不同？'),/Day 475 /)
}
if(reviewed>=595){
 check(year[594],'重讀箴 1:10、9:10。')
 assert.throws(()=>check(year[594],'先讀 1:5、7:21、9:9。'),/Day 595 /)
}
if(reviewed>=655){
 check(year[650],'找出 4:8 和 5:27。')
 assert.throws(()=>check(year[650],'先找出 4:8，再讀出埃及記 4:8。'),/Day 651 /)
 assert.throws(()=>check(year[650],'找出出 4:8。'),/Day 651 /)
 assert.throws(()=>check(year[650],'對照出 4:8。'),/Day 651 /)
 check(year[645],'重讀王上 3:9 和 22:28。')
 assert.throws(()=>check(year[645],'再看 3:28、8:30。'),/Day 646 /)
 assert.throws(()=>check(year[644],'讀 22:17，再看 22:36。'),/Day 645 /)
 assert.throws(()=>check(year[651],'先讀伯 5:2。'),/Day 652 /)
}
if(reviewed>=777){
 check(year[776],'圈出 18:25，標出賽 36:10。')
 assert.throws(()=>check(year[776],'圈出出 18:25。'),/Day 777 /)
 check(year[776],'王下 18:25 和賽 36:10。')
 assert.throws(()=>check(year[776],'王下 18:25 和賽 36:11。'),/Day 777 /)
 assert.throws(()=>check(year[776],'賽 36:2 和王下 18:26。'),/Day 777 /)
}
if(reviewed>=790){
 check(year[789],'鴻 2:11–13 和彌 4:4。')
 assert.throws(()=>check(year[789],'鴻 2:11 和彌 4:8。'),/Day 790 /)
 assert.throws(()=>check(year[789],'鴻 1:7–15。'),/Day 790 /)
}
check({day:1076,book:'兩約之間',readings:[['路加福音 2:22–27','LUK/2'],['路加福音 4:16–22','LUK/4']]},'第二章找 2:27，再讀第四章。')
console.log('PASS: through Day '+reviewed+', '+count+' meditation prompts, explicit references and Day 9 / 37 regressions')
