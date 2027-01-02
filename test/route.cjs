const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const node={addEventListener(){},showModal(){},close(){},querySelector(){return this},querySelectorAll(){return []}}
const ctx=vm.createContext({reviewed:require('../CANONICAL_REVIEW_PROGRESS.json').fullTextRead.at(-1)[1],document:node,window:node,history:{},localStorage:{getItem(){return null},setItem(){}},console,setTimeout,clearTimeout,assert,src:[...require('../docs/study/genesis.json'),...require('../docs/study/mark.json'),...require('../docs/study/james.json'),...require('../docs/study/psalms.json'),...require('../docs/study/exodus.json'),...require('../docs/study/psalms2.json'),...require('../docs/study/hebrews.json'),...require('../docs/study/leviticus.json'),...require('../docs/study/numbers.json'),...require('../docs/study/deuteronomy.json'),...require('../docs/study/joshua.json'),...require('../docs/study/leviticus2.json'),...require('../docs/study/psalms3.json'),...['judges','ruth','matthew','samuel1','samuel2','psalms4','chronicles1','kings1','proverbs','song','ecclesiastes','job','kings2','amos','hosea','jonah','psalms5','isaiah','micah','nahum','chronicles2','zephaniah','habakkuk','jeremiah','psalms6','lamentations','obadiah','ezekiel','daniel','ezra','haggai','zechariah','esther','nehemiah','joel','malachi','between','luke','psalms7','acts','galatians','thessalonians1','thessalonians2','john','corinthians1','corinthians2','romans','philippians','philemon','colossians','ephesians','timothy1','titus','timothy2','peter1','peter2','jude','john1','john2','john3','revelation'].flatMap(f=>require('../docs/study/'+f+'.json'))]})
for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
vm.runInContext(`
data=src;loaded=true
// Rendering old offline data must ignore obsolete song metadata without changing the record.
{
 selected=2
 const current=article()
 const cached={...lesson(selected),song:['舊版資料','legacy-track','https://youtu.be/legacy-track','legacy-track']}
 const before=JSON.stringify(cached)
 data=src.map(row=>row.id===selected?cached:row)
 assert.equal(lesson(selected),cached)
 assert.equal(article(),current)
 assert.equal(JSON.stringify(cached),before)
 data=src
}
assert.equal(all.length,1460)
assert.equal(new Set(all.map(l=>l.id)).size,1460)
assert.equal(route.segments.length,98)
let last=0
for(const [j,s] of route.segments.entries()){
 assert.equal(s.start,last+1);last=s.end
 assert(all.slice(s.start-1,s.end).every(x=>x.segment===j))
 if(![22,47].includes(j))assert.equal(Math.floor((s.start-1)/365),Math.floor((s.end-1)/365))
}
// Test verse precision independently of the link builder, including chapter-only links.
const lastVerse=new Map(all.flatMap(d=>d.refs.map(r=>[r[1],r[4]])))
function checkPassage(html,path,ref,versions,day){
 const m=ref.match(/:([0-9–、-]+)$/)
 const one=ref.match(/^(?:腓利門書|俄巴底亞書|猶大書|約翰二書|約翰三書) ([0-9–、-]+)(?: *節)?$/)
 const range=m?.[1]||(one&&(one[1]!=='1'||ref.endsWith('節'))?one[1]:'')
 const verses=range.replaceAll('–','-').replaceAll('、',',')
 // The plan uses fourteen verse slots for 3 John, the web texts number the final greeting 15.
 const last=path==='3JN/1'&&!ref.startsWith('chapter:')?15:lastVerse.get(path)
 for(const id of versions){
  const target=id==='2625'&&path==='ROM/1'&&verses==='4'?'3-4':verses
  const suffix=target&&target!=='1-'+last?'.'+encodeURIComponent(target):''
  const end=id==='312'?'CSBT':id==='40'?'CNV':encodeURIComponent('和合本2010 - 神版')
  assert(html.includes('bible/'+id+'/'+path.replace('/','.')+suffix+'.'+end+'"'),'verse link Day '+day+' '+ref+' '+id)
 }
}
let chapters=new Map(),total=0
for(const [i,l] of all.entries()){
 selected=l.id
 assert.equal(l.day,i+1)
 assert.equal(dayOf(l.id),i+1)
 const html=article()
 const study=lesson(l.id)
 for(const [label,path] of [...study.readings,study.shortReading,study.parallel,study.further].filter(Boolean)){
  if(label==='創世記 1:31–2:3'){
   checkPassage(html,'GEN/1','1:31',['312'],l.day)
   checkPassage(html,'GEN/2','2:1–3',['312'],l.day)
  }else if(label==='以斯拉記 4:24–5:2'){
   assert.equal(path,'EZR/4')
   checkPassage(html,'EZR/4','4:24',['312'],l.day)
   checkPassage(html,'EZR/5','5:1–2',['312'],l.day)
  }else checkPassage(html,path,label,['312'],l.day)
 }
 assert(!/回應詩歌|聽歌詞，回到經文|youtube|youtu[.]be|<iframe|id="player"/i.test(html),'music on day '+l.day)
 assert(!/undefined|NaN|\\[object Object\\]/.test(html),'render '+l.day)
 assert(html.includes('禱告')&&html.includes('完成今日研讀'))
 assert(html.includes('下一日')===(l.day<1460))
 if(l.day<=744||deep(l)){
  const full=lesson(l.id)
  // Figure references must work independently of the book or article layout.
  const caption=html.split('<figcaption>')[1]?.split('</figcaption>')[0]
  for(const [,n] of full.image[5].matchAll(/\\[(\\d+)\\]/g)){
   assert(full.sources[n-1],'caption source '+n+' Day '+l.day)
   assert(caption?.includes('data-a="ref:'+n+'"'),'caption button '+n+' Day '+l.day)
  }
  if(l.day<=reviewed||l.day>=1096||l.book==='以賽亞書'||l.book==='彌迦書'||l.book==='那鴻書'||l.book==='歷代志下'||l.book==='西番雅書'||l.book==='哈巴谷書'){
   // More than one contrast may be marked in a row, e.g. the two names on Day 16.
   const groups=html.split('<div class="verse-group">').slice(1)
   assert.equal(groups.length,full.compareGroups.length,'comparison count Day '+l.day)
   for(const group of groups){
    const cells=group.split('</tbody>')[0].split('<td>').slice(1)
    assert.equal(cells.length,3,'version count Day '+l.day)
    for(const cell of cells)assert(cell.split('</td>')[0].includes('<mark>'),'highlight Day '+l.day)
   }
   for(let j=1;j<=full.sources.length;j++)assert(html.includes('data-a="ref:'+j+'"'),'source '+j+' Day '+l.day)
  }
  assert(!Object.hasOwn(full,'song'))
  assert(html.includes('延伸閱讀')&&html.includes('註釋與參考資料'))
  assert(full.compareNote||full.comparePrompt,'missing prompt '+l.day)
  const comp=html.split('三譯本對讀 · ')[1]?.split('</details>')[0]
  assert(comp,'comparison '+l.day)
  const code=({'創世記':'GEN','馬可福音':'MRK','雅各書':'JAS','詩篇':'PSA'})[l.book]||volume(l).code
  const refs=full.compareRefs||[full.words[0][3].match(/[0-9]+:[0-9]+/)[0]]
  // Expectations come from the verse label, independently of the renderer and group.path.
  const expectedChapter=ref=>ref.startsWith('創 ')?'GEN/'+ref.slice(2).split(':')[0]:ref.startsWith('結 ')?'EZK/'+ref.slice(2).split(':')[0]:ref.startsWith('王下 ')?'2KI/'+ref.slice(3).split(':')[0]:ref.startsWith('拉 ')?'EZR/'+ref.slice(2).split(':')[0]:ref.startsWith('徒 ')?'ACT/'+ref.slice(2).split(':')[0]:ref.startsWith('約 ')?'JHN/'+ref.slice(2).split(':')[0]:ref.startsWith('太 ')?'MAT/'+ref.slice(2).split(':')[0]:ref.startsWith('路 ')?'LUK/'+ref.slice(2).split(':')[0]:ref.startsWith('哀 ')?'LAM/'+ref.slice(2).split(':')[0]:ref.startsWith('賽 ')?'ISA/'+ref.slice(2).split(':')[0]:ref.startsWith('出 ')?'EXO/'+ref.slice(2).split(':')[0]:ref.startsWith('彌 ')?'MIC/'+ref.slice(2).split(':')[0]:ref.startsWith('鴻 ')?'NAM/'+ref.slice(2).split(':')[0]:ref.startsWith('代上 ')?'1CH/'+ref.slice(3).split(':')[0]:ref.startsWith('代下 ')?'2CH/'+ref.slice(3).split(':')[0]:ref.startsWith('番 ')?'ZEP/'+ref.slice(2).split(':')[0]:ref.startsWith('哈 ')?'HAB/'+ref.slice(2).split(':')[0]:code+'/'+ref.split(':')[0]
  if(l.day===1459){
   for(const [ref,path] of [['創 3:24','GEN/3'],['結 47:8','EZK/47']]){
    assert(full.compareGroups.some(g=>g.ref===ref&&g.path===path))
   }
   assert(!comp.includes('/REV.3.24.')&&!comp.includes('/REV.47.'))
  }
  if(l.day===777){
   for(const ref of ['王下 18:17','王下 18:20'])assert(full.compareGroups.some(g=>g.ref===ref&&g.path==='2KI/18'))
   assert(!comp.includes('/ISA.18.'))
  }
  if(l.day===155){
   assert(full.compareGroups.some(g=>g.ref==='出 13:19'&&g.path==='EXO/13'))
   assert(!comp.includes('/GEN.13.19.'))
  }
  for(const ref of refs){
   assert(comp.includes(ref),'comparison label '+l.day)
   for(const v of ['312','2625','40'])assert(comp.includes('bible/'+v+'/'+expectedChapter(ref).replace('/','.')+'.'),'comparison link '+l.day+' '+ref)
  }
  for(const ref of full.compareGroups?.map(g=>g.ref)||refs){
   // YouVersion CNV puts 1 Chr 22:1 at 21:31, so the son of peace is in 22:8.
   if(expectedChapter(ref)==='1CH/22'&&ref==='22:2'){
    checkPassage(comp,'1CH/22','22:2',['312','2625'],l.day)
    checkPassage(comp,'1CH/22','22:1',['40'],l.day)
    assert(comp.includes('新譯本 22:1')&&!comp.includes('/40/1CH.22.2.CNV'))
   }else if(expectedChapter(ref)==='1CH/22'&&ref==='22:9'){
    checkPassage(comp,'1CH/22','22:9',['312','2625'],l.day)
    checkPassage(comp,'1CH/22','22:8',['40'],l.day)
    assert(comp.includes('新譯本 22:8')&&!comp.includes('/40/1CH.22.9.CNV'))
   }else if(l.day===1362&&ref==='3:18'){
    // The revised Chinese Union text combines verses 18 and 19.
    checkPassage(comp,'EPH/3','3:18',['312','40'],l.day)
    checkPassage(comp,'EPH/3','3:18–19',['2625'],l.day)
    assert(!comp.includes('/2625/EPH.3.18.'))
   }else if(l.day===1403&&ref==='1:24'){
    // The Chinese New Version text combines verses 24 and 25.
    checkPassage(comp,'JUD/1','1:24',['312','2625'],l.day)
    checkPassage(comp,'JUD/1','1:24–25',['40'],l.day)
    assert(!comp.includes('/40/JUD.1.24.'))
   }else if(l.day===1328&&ref==='1:5'){
    // CNV prints Philemon vv. 4–5 as one text block.
    checkPassage(comp,'PHM/1','1:5',['312','2625'],l.day)
    checkPassage(comp,'PHM/1','1:4–5',['40'],l.day)
    assert(comp.includes('新譯本 1:4–5')&&!comp.includes('/40/PHM.1.5.CNV'))
   }else if(l.day===1284&&ref==='3:25'){
    // The RCUV reader groups ROM.3.25+ROM.3.26 in one verse block.
    checkPassage(comp,'ROM/3','3:25',['312','40'],l.day)
    checkPassage(comp,'ROM/3','3:25–26',['2625'],l.day)
    assert(comp.includes('和合本修訂版 3:25–26')&&!comp.includes('/2625/ROM.3.25.'))
   }else if(l.day===905&&ref==='5:22'){
    // YouVersion CNV presents Lam 5:21 and 5:22 together, starting at 5:21.
    checkPassage(comp,'LAM/5','5:22',['312','2625'],l.day)
    checkPassage(comp,'LAM/5','5:21–22',['40'],l.day)
    assert(comp.includes('新譯本 5:21–22')&&!comp.includes('/40/LAM.5.22.CNV'))
   }else checkPassage(comp,expectedChapter(ref),ref,['312','2625','40'],l.day)
  }
  if(i&&deep(all[i-1])&&![155,175,553].includes(l.day))assert.notEqual(full.image[0],lesson(all[i-1].id).image[0],'repeat image '+l.day)
 }
 if(l.gen){
   assert.equal(lesson(l.id).title,l.title)
   assert(html.includes('三譯本對讀'))
   assert.equal(l.gen,l.no)
   assert(html.includes('第 '+l.no+' 段 · '+l.kind))
   const jump={28:29,29:28,52:53,53:52,70:71,71:70}[l.id]
   if(jump){
    const parallel=by(jump)
    assert(html.includes('創世記第 '+parallel.no+' 段 · Day '+parallel.day+'　›'))
    assert(html.includes('data-a="read:'+jump+'"'))
   }
 }else if(!l.refs.length)assert(l.review||topics[l.title]||l.kind==="歷史文化專題"&&lesson(l.id).sections.length===2,l.name)
 for(const [,k,a,b,end] of l.refs){
  checkPassage(html,k,'chapter:'+(a===b?a:a+'-'+b),['312'],l.day)
  assert.equal((chapters.get(k)?.b||0)+1,a,k)
  assert(a<=b&&b<=end);chapters.set(k,{b,end});total+=b-a+1
 }
}
for(const [a,b] of [[28,49],[48,81],[72,102],[119,131],[174,182],[195,209],[208,242],[241,257],[287,294],[326,333]]){
 for(const [from,to] of [[a,b],[b,a]]){
  selected=all[from-1].id
  assert(article().includes('data-a="read:'+all[to-1].id+'"'),'book link '+from+' to '+to)
 }
}
const hebrewsPage=volumeLibrary(vols.find(v=>v.slug==='hebrews'))
for(const n of [209,225])assert(hebrewsPage.includes('read:'+all[n-1].id+'"'))
assert.equal(total,31102);assert.equal(chapters.size,1189)
for(const [k,v] of chapters)assert.equal(v.b,v.end,k)
for(let i=0;i<4;i++){
 yearIndex=i;let html=fullRoute()
 assert.equal((html.match(/data-a="read:/g)||[]).length,365)
}
assert.equal(all[28].name,'馬可福音導論');assert.equal(all[29].name,'馬可福音 1:1–13')
assert.deepEqual([29,52,53,70,71,95].map(dayOf),[49,72,102,119,131,155])
assert.equal(all[155].book,'出埃及記')
// Day numbers and legacy Genesis IDs diverge. Always use the canonical route order.
state.last=all[119].id
state.done[state.last]=today
for(const d of all){
 if(d.day===120)continue
 assert.equal(focus().day,d.day)
 state.done[d.id]=today
}
assert.equal(focus().day,1);assert(home().includes('重溫研讀'))
delete state.done[all[28].id]
assert.equal(focus().day,29)
const savedData=data;data=[lesson(all[119].id)]
assert(home().includes('data-a="read:10029"'))
data=savedData;state=initial()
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
