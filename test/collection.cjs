const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},showModal(){this.open=true}}
const ctx=vm.createContext({document:node,window:node,localStorage:{getItem:()=>null,setItem(){}},history:{},console,setTimeout,clearTimeout,assert,shell:fs.readFileSync('docs/sw.js','utf8'),files:fs.readdirSync('docs/pals')})
for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
vm.runInContext(`
const companions=rewards.filter(r=>r[4]).map(r=>r[0])
assert.equal(new Set(companions).size,18)
assert(companions.every(name=>name.endsWith('旅伴')))
const added=rewards.slice(131)
assert.equal(added.length,29)
assert.equal(added.filter(r=>r[4]).length,10)
assert.equal(new Set(added.map(r=>r[2])).size,29)
assert.equal(rewards[130][2],'leg')
assert(bag().includes('旅伴造型　0 / 18'))
assert(bag().includes('歷史道具　0 / 37'))
for(let i=131;i<rewards.length;i++){
 const r=rewards[i],ids=needed(r)
 state=initial()
 assert(ids.length&&ids.every(id=>dayOf(id)<=544))
 assert(!got(i))
 knowledge(i)
 assert(dialog.innerHTML.includes('怎樣收藏')&&dialog.innerHTML.includes('館藏對照'))
 assert(!/undefined|NaN|\\[object Object\\]/.test(dialog.innerHTML))
 assert(!Object.keys(state.done).length)
 assert(dialog.innerHTML.includes('https://www.metmuseum.org/art/collection/search/'))
 const code=notesFor(i)[0][4]
 assert(ids.some(n=>by(n).refs.some(x=>x[1]===code)),code)
 for(const n of ids){
  assert(articleGuides(n).includes(asGuide(i)),n)
  state.done[n]='2026-01-01'
 }
 state.done[ids[0]]='2026-03-09'
 const n=ids.at(-1),d=state.done[n]
 delete state.done[n];unlock();assert(!got(i))
 state.done[n]=d;assert(unlock().includes(i));assert.equal(dateOf(i),'2026-03-09')
 assert(!unlock().length)
 if(r[4]){
  assert(files.includes(r[2]+'.webp')&&shell.includes('pals/'+r[2]+'.webp'))
  assert(drawGift(i).includes(palDescriptions[r[2]]))
 }else assert(drawGift(i).includes('<path'))
}
for(const l of all.slice(223,544))assert(rewards[trailCompanion(l)]?.[4],l.day)
state=initial()
state.prizes=[2,102,130];state.collected[2]='2025-12-10'
state.notes[1]={lines:['原有筆記','','',''],time:1,mode:0}
for(const l of all.slice(0,544))state.done[l.id]='2026-03-09'
const saved=JSON.stringify(state.done)
const newly=unlock()
assert.equal(newly.filter(i=>i>=131).length,29)
assert.equal(JSON.stringify(state.done),saved)
assert.equal(dateOf(2),'2025-12-10')
assert(bag().includes('旅伴造型　18 / 18')&&bag().includes('歷史道具　37 / 37'))
const restored=validate(JSON.parse(JSON.stringify(state)))
assert.equal(restored.notes[1].lines[0],'原有筆記')
assert.deepEqual(restored.prizes,state.prizes)
assert.deepEqual(unlock(),[])
console.log('PASS: 29 study cards, article links, assets, dates, retroactive unlocks and existing notes')
`,ctx)
