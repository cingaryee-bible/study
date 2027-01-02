const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},classList:{toggle(){},remove(){}},style:{setProperty(){}},setAttribute(){},documentElement:{scrollHeight:8000}}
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
assert.equal(state.positions,undefined)
// Jump to James and return without completing anything.
go('today');go('read',10119);act('return')
assert.equal(page,'today');assert.equal(state.last,10119);assert.equal(focus().day,1)
assert(home().includes('data-a="read:1"'));assert(!home().includes('data-a="read:10119"'))
assert(itinerary().includes('data-a="read:1"'));assert(journal().includes('data-a="edit:1"'))
state.start=today;state.done[10119]=today
assert.equal(focus().day,1);assert(home().includes('data-a="read:1"'))
state.done[1]=today;assert.equal(focus().day,2);assert(home().includes('data-a="read:2"'))
delete state.done[1];assert.equal(focus().day,1)
state=initial();location.hash='#mark'
assert.equal(validate({...state,positions:{1:999}}).positions,undefined)
routing(true)
assert.equal(lib,3)
assert.equal(markGroups.flatMap(([a,b])=>markItems.slice(a-1,b)).map(x=>x.id).join(),markItems.map(x=>x.id).join())
assert.equal(markItems.length,41)
const index=markLibrary(),pics=new Set()
let verses=0
for(const [j,d] of markItems.entries()){
 assert.equal(d.no,j+1);assert.equal(d.day,j<20?29+j:61+j)
 assert(index.includes('read:'+d.id+'"'))
 const l=lesson(d.id);assert.equal(l.title,d.title);assert.equal(l.name,d.name)
 selected=d.id;const html=article()
 for(const s of [l.compareGroups?.length?'三譯本對讀 · 馬可福音</summary>':'三譯本對讀 · 可 ','lang="grc"','今日實踐','註釋與參考資料','延伸閱讀','寫在手帳','馬可福音 · 全卷目錄',j?'整合靈修':'全卷閱讀地圖',l.image[0],'2625/MRK.','40/MRK.','312/MRK.'])assert(html.includes(s),l.no+' '+s)
 if(l.compareGroups?.length){
  const groups=html.split('<div class="verse-group">').slice(1)
  assert.equal(groups.length,l.compareGroups.length)
  l.compareGroups.forEach(({ref,question,phrases},i)=>{
   const group=groups[i].split('</div>')[0]
   assert(group.includes('<span>可 '+ref+'</span>'+esc(question)))
   assert.equal(group.split('<th scope="row">').length-1,3)
   phrases.forEach((phrase,j)=>assert.equal(group.split('<td>')[j+1].split('</td>')[0],esc(phrase).replace('**','<mark>').replace('**','</mark>')))
   assert(group.includes('細讀譯文'))
  })
 }
 assert(l.compareNote||l.comparePrompt)
 assert.equal(new Set([...html.matchAll(/data-a="ref:(\\d+)"/g)].map(m=>+m[1])).size,l.sources.length,'refs '+l.no)
 for(let i=1;i<=l.sources.length;i++)assert(html.includes('data-a="ref:'+i+'"'))
 for(const [,,a,b] of d.refs)verses+=b-a+1
 pics.add(l.image[0])
 if(l.day===48)assert(html.includes('read:10080')&&html.includes('read:29"'))
 if(l.day===101)assert(html.includes('read:53"'))
}
assert.equal(verses,678);assert.equal(pics.size,41)
state.stars[10029]=true;state.done[1]=today;state.notes[1]={lines:['測試','','',''],time:5}
for(const id of [10029,10029,1,10119,10099]){
 scrollY=2400;go('read',id)
 assert.equal(scrollY,0);assert.equal(state.last,id);assert.deepEqual(state.history,[])
 scrollY=500;afterRelease();assert.equal(scrollY,0)
 scrollY=1400;routing();assert.equal(scrollY,0)
 const saved=JSON.parse(localStorage.raw)
 assert(!('positions' in saved));assert.deepEqual(saved.history,[]);assert(saved.stars[10029]&&saved.done[1]&&saved.notes[1].lines[0]==='測試')
}
console.log('PASS: 41 studies, 678 verse numbers, sources, dual routes, old/new scroll state and re-entry')
location.hash='#james';routing(true)
assert.equal(lib,4)
assert.equal(jamesItems.length,11);assert.equal(jamesItems[0].day,120)
assert.equal(jamesItems[10].day,130)
assert.equal(jamesGroups.flatMap(([a,b])=>jamesItems.slice(a-1,b)).map(x=>x.id).join(),jamesItems.map(x=>x.id).join())
const shelf=jamesLibrary()
assert.equal(jamesItems.flatMap(x=>x.refs).reduce((sum,[,,a,b])=>sum+b-a+1,0),108)
assert(validBook(src.filter(l=>l.book==='雅各書'),2));assert(!validBook(src.filter(l=>l.book==='雅各書').reverse(),2))
const urls=new Set()
for(const l of src.filter(l=>l.day<=155&&l.book!=='雅各書'&&!isPsalmStudy(l))){urls.add(l.image[0])}
for(const [i,d] of jamesItems.entries()){
 selected=d.id;const html=article(),l=lesson(selected)
 assert.equal(l.id,10119+i);assert.equal(l.title,d.title);assert(shelf.includes('read:'+selected+'"'))
 for(const s of [l.compareGroups?.length?'三譯本對讀 · 雅各書</summary>':'三譯本對讀 · 雅 ','lang="grc"','今日實踐','註釋與參考資料','延伸閱讀','寫在手帳','雅各書 · 全卷目錄',i?'整合靈修':'全卷閱讀地圖',l.image[0],'2625/JAS.','40/JAS.','312/JAS.'])assert(html.includes(s),l.no+' '+s)
 if(l.compareGroups?.length){
  const groups=html.split('<div class="verse-group">').slice(1)
  assert.equal(groups.length,l.compareGroups.length)
  l.compareGroups.forEach(({ref,question,phrases},i)=>{
   const group=groups[i].split('</div>')[0]
   assert(group.includes('<span>雅 '+ref+'</span>'+esc(question)))
   assert.equal(group.split('<th scope="row">').length-1,3)
   phrases.forEach((phrase,j)=>assert.equal(group.split('<td>')[j+1].split('</td>')[0],esc(phrase).replace('**','<mark>').replace('**','</mark>')))
   assert(group.includes('細讀譯文'))
  })
 }else assert(html.includes(l.compareNote))
 assert(!html.includes('/MRK.')&&!urls.has(l.image[0]))
 urls.add(l.image[0])
 for(let j=1;j<=l.sources.length;j++)assert(html.includes('data-a="ref:'+j+'"'))
 if(!i)assert(html.includes('read:70"')&&html.includes('read:71"')&&html.includes('偏愛')&&html.includes('亞伯拉罕'))
 if(i===10)assert(html.includes('read:71"')&&html.includes('創世記 37:1–11'))
}
state.notes[10119]={lines:['雅各書舊筆記','','',''],time:12}
state.stars[10119]=true;state.done[10119]=today
state=validate(JSON.parse(JSON.stringify(state)))
assert.equal(jamesDone(),1);assert(state.stars[10119]&&noteText(10119).includes('雅各書舊筆記'))
scrollY=800;go('read',10119);assert.equal(scrollY,0)
act('return');assert.equal(location.hash,'#james')
act('read:10129');act('read:71');assert.equal(dayOf(selected),131)
console.log('PASS: 11 James studies, 108 verses, 3 translations, inline references, progress, previous notes, and return to Joseph')
location.hash='#psalms';routing(true)
assert.equal(lib,5)
const psIndex=psalmLibrary(),psAll=all.filter(l=>l.book==='詩篇')
assert.equal(psalmItems.length,59+src.filter(l=>(l.studyFile==="psalms6"||l.studyFile==="psalms7")).length);assert.equal(psAll.length,125)
assert.equal(psalmItems.slice(0,8).flatMap(l=>l.refs).reduce((n,[,,a,b])=>n+b-a+1,0),109)
assert(validBook(src.filter(isPsalmStudy).slice(0,8),3))
assert(!validBook(src.filter(isPsalmStudy).slice(0,8).reverse(),3))
assert(psAll.every(l=>psIndex.includes('read:'+l.id+'"')))
assert(deep(all[174]));assert.equal(lesson(all[174].id).day,175)
assert(all.slice(0,365).every(d=>deep(d)&&lesson(d.id).sources.length>0))
assert(all.slice(0,744).every(deep))
assert.equal(all.filter(deep).length,744+src.filter(l=>l.day>=766&&l.day<=779).length+src.filter(l=>l.book==="以賽亞書").length+src.filter(l=>l.book==="彌迦書").length+src.filter(l=>l.book==="那鴻書").length+src.filter(l=>l.book==="歷代志下").length+src.filter(l=>l.book==="西番雅書").length+src.filter(l=>l.book==="哈巴谷書").length+src.filter(l=>l.studyFile==="jeremiah").length+src.filter(l=>(l.studyFile==="psalms6"||l.studyFile==="psalms7")).length+src.filter(l=>l.studyFile==="lamentations").length+src.filter(l=>l.studyFile==="obadiah").length+src.filter(l=>l.studyFile==="ezekiel").length+src.filter(l=>l.studyFile==="daniel").length+src.filter(l=>l.studyFile==="ezra").length+src.filter(l=>l.studyFile==="haggai").length+src.filter(l=>l.studyFile==="zechariah").length+src.filter(l=>l.studyFile==="esther").length+src.filter(l=>l.studyFile==="nehemiah").length+src.filter(l=>l.studyFile==="joel").length+src.filter(l=>l.studyFile==="malachi").length+src.filter(l=>l.studyFile==="between").length+src.filter(l=>l.studyFile==="luke").length+src.filter(l=>l.studyFile==="acts").length+src.filter(l=>l.studyFile==="galatians").length+src.filter(l=>l.studyFile==="thessalonians1").length+src.filter(l=>l.studyFile==="thessalonians2").length+src.filter(l=>l.studyFile==="john").length+src.filter(l=>l.studyFile==="corinthians1").length+src.filter(l=>l.studyFile==="corinthians2").length+src.filter(l=>l.studyFile==="romans").length+src.filter(l=>l.studyFile==="philippians").length+src.filter(l=>l.studyFile==="philemon").length+src.filter(l=>l.studyFile==="colossians").length+src.filter(l=>l.studyFile==="ephesians").length+src.filter(l=>l.studyFile==="timothy1").length+src.filter(l=>l.studyFile==="titus").length+src.filter(l=>l.studyFile==="timothy2").length+src.filter(l=>l.studyFile==="peter1").length+src.filter(l=>l.studyFile==="peter2").length+src.filter(l=>l.studyFile==="jude").length+src.filter(l=>l.studyFile==="john1").length+src.filter(l=>l.studyFile==="john2").length+src.filter(l=>l.studyFile==="john3").length+src.filter(l=>l.studyFile==="revelation").length)
const finishedBefore=finishedBooks()
for(const [i,d] of psalmItems.slice(1,8).entries()){
 const n=[1,2,8,19,29,33,104][i]
 scrollY=1900;act('read:'+d.id);assert.equal(scrollY,0)
 const html=article(),l=lesson(selected)
 assert.equal(l.id,10073+i);assert.equal(l.name,'詩篇 '+n);assert.equal(l.title,d.title)
 const grouped=!!l.compareGroups?.length
 if(grouped){
  assert.equal(html.split('class="verse-group"').length-1,l.compareGroups.length)
  assert.equal(html.split('<th scope="row">').length-1,l.compareGroups.length*3)
  for(const g of l.compareGroups){
   assert(html.includes('詩 '+g.ref+'</span>'+esc(g.question)),d.day+' '+g.ref)
   for(const phrase of g.phrases){
    const parts=esc(phrase).split('**')
    assert.equal(parts.length,3)
    assert(html.includes('<td>'+parts[0]+'<mark>'+parts[1]+'</mark>'+parts[2]+'</td>'),d.day+' '+phrase)
   }
   assert(html.includes(paras([g.explanation])),d.day+' '+g.ref+' 細讀譯文')
  }
 }
 for(const k of [grouped?'三譯本對讀 · 詩篇</summary>':'三譯本對讀 · 詩 '+n+':','lang="he" dir="rtl"','今日實踐','註釋與參考資料','延伸閱讀','寫在手帳','詩篇選讀 · 分組目錄','整合靈修',l.image[0],'2625/PSA.'+n+'.','40/PSA.'+n+'.','312/PSA.'+n+'.',grouped?'關鍵用詞（節錄）':l.compareNote])assert(html.includes(k),d.day+' '+k)
 assert(!urls.has(l.image[0]))
 urls.add(l.image[0])
 for(let j=1;j<=l.sources.length;j++)assert(html.includes('data-a="ref:'+j+'"'))
 if(!i)assert(html.includes('read:20073"'))
 if(i===6)assert(html.includes('read:10080"')&&html.includes('七日回望'))
 state.done[d.id]=today
}
assert.equal(psalmDone(),7);assert.equal(finishedBooks(),finishedBefore)
state.notes[10075]={lines:['早前詩篇筆記','','',''],time:99};state.stars[10075]=true
state=validate(JSON.parse(JSON.stringify(state)))
assert.equal(psalmDone(),7);assert(state.stars[10075]&&noteText(10075).includes('早前詩篇筆記'))
act('psalms');assert.equal(location.hash,'#psalms')
act('read:10079');act('read:10080');assert.equal(lesson(selected).book,'馬可福音')
console.log('PASS: 744 consecutive full studies, first 7 Psalms and 109 verses, 125 Psalms days accessible, prior notes, partial completion, day 81')
`,ctx)
