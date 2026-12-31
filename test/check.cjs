const fs=require('fs'), assert=require('node:assert/strict'),vm=require('node:vm')
const mock={addEventListener(){},querySelector(){return {addEventListener(){}}},querySelectorAll(){return []}}
const ctx=vm.createContext({document:mock,history:{},window:mock,localStorage:{setItem(){},getItem(){return null}},console,setTimeout,clearTimeout,assert,src:require('../docs/study/genesis.json')})
for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
vm.runInContext(`
data=src;loaded=true
const savedToday=today
const weekDates=['2026-12-27','2026-12-28','2026-12-29','2026-12-30','2026-12-31','2027-01-01','2027-01-02']
for(const date of weekDates){
 today=date
 const slots=[...home().matchAll(/class="slot ([^"]*)" data-a="date:([^"]+)"/g)]
 assert.deepEqual(slots.map(m=>m[2]),weekDates)
 assert.deepEqual(slots.filter(m=>m[1]==='now').map(m=>m[2]),[date])
}
today=savedToday
assert.equal(books.length,66);assert.equal(data.length,95)
let chapters=Array(50).fill(0)
for(const l of items){
 selected=l.id
 const html=article()
 // Captions use the same numbered source buttons as the article.
 const caption=html.split('<figcaption>')[1]?.split('</figcaption>')[0]||''
 const expected=[...(lesson(l.id).image?.[5]||'').matchAll(/\\[(\\d+)\\]/g)].map(m=>m[1])
 const rendered=[...caption.matchAll(/data-a="ref:(\\d+)"/g)].map(m=>m[1])
 assert.deepEqual(rendered,expected,'Genesis caption '+l.id)
 const words=lesson(l.id).words
 assert.equal((html.match(/class="word"/g)||[]).length,words.length);assert(html.includes('lang="he" dir="rtl"'));assert(html.includes('class="sound" dir="ltr"'))
 for(const [term,sound,gloss,ref] of words){
  assert(html.includes(esc(term)+'</bdi></div><h3><strong>'+esc(gloss)+'</strong></h3></div>'))
  assert(html.includes('<div class="sense"><i class="sound" dir="ltr">'+esc(sound)+'</i><small>'+esc(ref)+'</small></div>'))
 }
 if(l.id===12){
  const phrase=words.find(w=>w[0]==='לֹא מוֹת תְּמֻתוּן')
  assert.equal(phrase[2],'你們決不會死','創 3:4 中文詞義要譯出蛇說的話')
  assert(html.includes('<h3><strong>你們決不會死</strong></h3>'))
 }
 if(l.id===11){
  const word=words.find(w=>w[0]==='זֹאת')
  assert.equal(word[2],'這一位')
  const [lead,fold]=html.split('<details class="more-lines"><summary>')
  assert(fold,'closed word comparison')
  assert(lead.includes('後兩次用「她」')&&!lead.includes('class="word-lines"'))
  const inside=fold.split('</details>')[0]
  assert(inside.includes('三句原文、直譯與和修對照</summary>')&&inside.includes('希伯來文從右往左讀'))
  const lines=inside.split('<ol class="word-lines">')[1].split('</ol>')[0].split('<li>').slice(1)
  assert.equal(lines.length,3)
  for(const [i,line] of lines.entries()){
   assert(line.includes('<bdi lang="he" dir="rtl">')&&!line.includes('**'))
   assert.deepEqual([...line.matchAll(/<mark>([^<]+)<\\/mark>/g)].map(m=>m[1]),[i===2?'זֹּאת':'זֹאת','這一位','這她她'[i]])
  }
 }else assert(!html.includes('class="word-lines"')||lesson(l.id).wordExamples)
 assert(!/undefined|NaN|\\[object Object\\]/.test(html),'bad article '+l.id)
 assert(html.includes('禱告')&&html.includes('完成今日研讀'))
 for(const m of html.matchAll(/data-a="ref:(\\d+)"/g))assert(lesson(l.id).sources[+m[1]-1],l.id+' citation '+m[1])
 for(const [c,a,b,t] of l.coverage||[]){assert.equal(chapters[c-1]+1,a);chapters[c-1]=b}
 if(l.kind!=='書卷導論')assert(html.includes('bible/312/'))
}
assert.equal(chapters.reduce((x,y)=>x+y),1533)
state.start=shift(today,-5)
assert.equal(missed().length,5)
state.done[5]=today;assert.deepEqual(unlock(),[]);assert(!got(0));delete state.done[5]
state.done[8]=today;assert.deepEqual(unlock(),[1]);delete state.done[8];assert.deepEqual(unlock(),[]);assert(got(1))
state.done[2]=today;state.done[3]=today;state.skip=[2,3];assert.equal(at(shift(state.start,1)).id,4)
for(const l of [...items].reverse()){state.done[l.id]=today;unlock()}
assert(rewards.slice(0,14).every((_,i)=>got(i)===(i!==0&&i!==13)))
assert.equal(albumCount(),1);assert.equal(state.medals.length,0)
assert(nextGift().includes('尚欠'))
for(const l of all)state.done[l.id]=today
unlock()
assert.equal(state.prizes.length,rewards.length-2)
assert.equal(nextGift(),'')
for(let i=0;i<rewards.length;i++)assert(!/undefined/.test(drawGift(i)))
state.notes[1]={lines:['甲','','',''],time:1}
const v=validate(JSON.parse(JSON.stringify(state)));v.notes[1].lines[0]='乙'
assert(merge(v));assert(state.notes[1].lines[0].includes('甲')&&state.notes[1].lines[0].includes('乙'))
assert(home().includes('95 / 95'));assert(library().includes('創世記'));assert(journey().includes('我的旅程'));assert(!/星空下的旅人|特別印章|創世記單元印記/.test(bag()))
assert(!journal().includes('閱讀紀錄'))
assert.equal((journal().match(/data-a="notesTab:/g)||[]).length,2)
assert(entries('甲').includes('edit:1'))
notetab=1;state.stars[2]=true
assert(entries('').includes('edit:2'));assert(!entries('').includes('edit:1'))
assert.deepEqual(validate({...state,history:[1,2]}).history,[])
assert.deepEqual(validate({...state,history:undefined}).history,[])
console.log('PASS: articles, references, chapter ranges, 66 books, unlocks, reschedule, backup merge')
`,ctx)
