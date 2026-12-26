// Validate the editor's record, never infer a reading decision from a passing test.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
process.chdir(require('node:path').resolve(__dirname,'..'))
const read=file=>fs.readFileSync(file,'utf8'),json=file=>JSON.parse(read(file))
const days=JSON.parse(read('docs/route.js').replace(/^const route\s*=\s*/,'').replace(/;?\s*$/,'')).days
const audit=json('CANONICAL_REVIEW_PROGRESS.json'), prior=json('REVIEW_PROGRESS.json').articles
const {articles,canonical}=json('THEOLOGY_INDEX.json')
const drafts=new Map()
for(const file of fs.readdirSync('docs/study').filter(s=>s.endsWith('.json'))){
 for(const x of json('docs/study/'+file)){assert(!drafts.has(x.id));drafts.set(x.id,x)}
}
const seen=new Set(),chapters=new Map(),books=new Set(),intro=new Set()
let verses=0
for(const [i,d] of days.entries()){
 assert.equal(d.day,i+1);assert(!seen.has(d.id));seen.add(d.id)
 assert.equal(d.day,prior[d.id].day)
 if(d.kind==='書卷導論'){assert(!intro.has(d.book)&&!books.has(d.book)&&!d.refs.length);intro.add(d.book)}
 for(const [,path,lo,hi,end] of d.refs){
  assert(intro.has(d.book));books.add(d.book)
  const last=chapters.get(path)??[0,end]
  assert.equal(last[1],end);assert.equal(last[0]+1,lo,path)
  assert(lo<=hi&&hi<=end);chapters.set(path,[hi,end]);verses+=hi-lo+1
 }
}
for(const [k,[last,end]] of chapters)assert.equal(last,end,k)
assert.deepEqual([seen.size,intro.size,books.size,chapters.size,verses],[1460,66,66,1189,31102])
const span=([a,b])=>Array.from({length:b-a+1},(_,i)=>a+i)
for(let year=0;year<4;year++)assert.equal(days.slice(365*year,365*year+365).length,365)
const rows=audit.batches.flatMap(b=>b.entries)
const numbers=rows.map(x=>x.day)
assert.deepEqual(numbers,audit.fullTextRead.flatMap(span))
assert.deepEqual(numbers.concat(audit.queue.flatMap(span)),span(audit.scope))
assert.deepEqual(audit.pendingFullText.flatMap(span),audit.queue.flatMap(span))
assert.equal(canonical.readThrough,numbers.at(-1))
if(audit.queue.length){assert.equal(audit.next.day,audit.queue[0][0]);assert.equal(audit.next.id,days[audit.next.day-1].id);assert(!audit.acceptance.annualComplete)}
for(const b of audit.batches){
 assert(b.entries.length>=8&&b.entries.length<=10)
 assert.deepEqual(b.entries.map(e=>e.day),span(b.range))
}
function identify(x){
 for(const k of ['id','day','book'])assert.equal(x[k],days[x.day-1][k])
 assert.equal(x.range,prior[x.id].range)
}
assert(canonical.themes.length>=21)
for(const t of canonical.themes){
 assert(t.question&&t.theme&&(t.claim||!t.read.length))
 for(const x of t.read){identify(x);assert(numbers.includes(x.day))}
 t.revisit.forEach(identify)
}
for(const row of rows){
 identify(row)
 const a=drafts.get(row.id),idx=articles[row.id],label='Day '+row.day
 assert.equal(row.fingerprint,crypto.createHash('sha256').update(JSON.stringify(a)).digest('hex'),label)
 assert.equal(row.revision,a.revision,label);assert.equal(idx.revision,a.revision,label)
 assert.equal(row.chars,Array.from(a.devotion.slice(1).join('').replace(/\s/g,'')).length)
 assert(row.focus&&row.example&&row.response&&row.observation&&row.religion&&row.voice,label)
 assert(!a.trail?.length&&a.compareGroups?.length,label)
 assert.deepEqual(a.compareGroups,idx.compareGroups,label)
 assert.deepEqual(row.comparison,a.compareGroups.map(x=>x.ref))
 for(const g of a.compareGroups)assert(g.phrases.length===3&&g.phrases.every(Boolean)&&g.question&&g.explanation,label)
 for(const [term,pron] of a.words)assert(idx.words.some(v=>v[0]===term&&v[1]===pron),label+' 原文 '+term)
 for(const [,url] of a.sources){assert.equal(new URL(url).protocol,'https:');assert(idx.sources.some(y=>y.url===url),label+' 來源 '+url)}
}
const year=days.slice(0,365).map(d=>drafts.get(d.id))
const group=(by)=>{const m=new Map();for(const a of year){const k=by(a);if(!k)continue;if(!m.has(k))m.set(k,[]);m.get(k).push(a.day)}return [...m.values()].filter(v=>v.length>1)}
const crossImage=group(x=>x.image[0]).filter(ns=>new Set(ns.map(n=>days[n-1].book)).size>1)
const turns=days.slice(1,365).filter((d,i)=>days[i].book!==d.book).map(d=>d.day)
console.log({chapters:chapters.size,verses,fullDrafts:drafts.size,read:rows.length,remaining:audit.queue.flatMap(span).length,turns,crossImageGroups:crossImage.length,identicalPrayers:group(x=>x.prayer).length,identicalActions:group(x=>x.action).length})
if(process.argv.includes('--flags')){
 console.log('篩查線索，不能據此判斷質素',JSON.stringify({crossImage,oldOutlines:year.filter(a=>a.trail?.length).map(a=>a.day),ungrouped:year.filter(a=>!a.compareGroups?.length).map(a=>a.day),lengthReview:year.filter(a=>{const n=a.devotion.slice(1).join('').replace(/\s/g,'').length;return n<250||n>350}).map(a=>a.day)}))
}
