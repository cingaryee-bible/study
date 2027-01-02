// Validate the editor's record, never infer a reading decision from a passing test.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
process.chdir(require('node:path').resolve(__dirname,'..'))
const read=file=>fs.readFileSync(file,'utf8'),json=file=>JSON.parse(read(file))
const days=JSON.parse(read('docs/route.js').replace(/^const route\s*=\s*/,'').replace(/;?\s*$/,'')).days
const audit=json('CANONICAL_REVIEW_PROGRESS.json'), prior=json('REVIEW_PROGRESS.json').articles
const {articles,canonical}=require('./theology-index.cjs')()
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
// The original annual fingerprints are historical evidence. Changes from the
// later word study have separate, immutable per-day fingerprints.
const later=new Map()
for(const delta of audit.afterYear2?.changes||[]){
 assert(!later.has(delta.id)&&delta.day<=730&&days[delta.day-1].id===delta.id)
 assert(delta.fields.includes('words')&&delta.fields.every(k=>['words','wordExamples','sources','compareGroups'].includes(k)))
 later.set(delta.id,delta.fingerprint)
}
for(const row of rows){
 identify(row)
 const a=drafts.get(row.id),idx=articles[row.id],label='Day '+row.day
 const expected=later.get(row.id)??row.fingerprint
 if(later.has(row.id))assert.notEqual(expected,row.fingerprint)
 assert.equal(expected,prior[row.id].fingerprint,label)
 assert.equal(expected,crypto.createHash('sha256').update(JSON.stringify(a)).digest('hex'),label)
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
// Report only the current year's planning flags. A flagged row is not a reading decision.
const [start,end]=audit.year2?.scope||[1,365]
const year=days.slice(start-1,end).map(d=>drafts.get(d.id))
assert.equal(year.length,365)
assert(year.every((x,i)=>x?.day===start+i))
const yearRows=rows.filter(x=>x.day>=start&&x.day<=end)
if(audit.year2){
 const active=audit.year2
 assert.deepEqual(yearRows.map(x=>x.day),active.fullTextRead.flatMap(span))
 assert.deepEqual(active.pending.flatMap(span),audit.queue.flatMap(span).filter(n=>n>=start&&n<=end))
 for(const r of yearRows){
  assert.equal(articles[r.id].devotionalLength,r.chars,'Devotion length Day '+r.day)
  assert(r.meditation&&r.reading&&r.response,'review Day '+r.day)
  assert((r.chars>=250&&r.chars<=350)||r.lengthNote,'document length exception Day '+r.day)
 }
 for(const t of canonical.themes)for(const step of t.year2||[]){
  assert(step.claim&&step.recheck&&step.evidence.length)
  for(const x of step.evidence){
   identify(x)
   assert(x.day>=step.batch[0]&&x.day<=step.batch[1]&&t.read.some(y=>y.id===x.id))
   assert(x.passage&&yearRows.some(y=>y.id===x.id&&y.passage===x.passage))
  }
 }
 assert.equal(new Set(canonical.relations.map(x=>x.id)).size,canonical.relations.length)
}
if(audit.year3){
 const y=audit.year3,[first,last]=y.scope
 assert.deepEqual([first,last],[731,1095])
 const batches=audit.batches.filter(b=>b.range[0]>=first&&b.range[1]<=last)
 const entries=batches.flatMap(b=>b.entries),reviewed=entries.map(x=>x.day)
 assert.deepEqual(reviewed,y.fullTextRead.flatMap(span))
 assert.deepEqual(y.pending,audit.queue.filter(([a,b])=>a>=first&&b<=last))
 assert.deepEqual([...reviewed,...y.pending.flatMap(span)],span(y.scope))
 assert.equal(y.batches,batches.length)
 assert.equal(y.days,reviewed.length)
 if(y.pending.length)assert(!y.acceptance.fullTextComplete&&!y.acceptance.editorialComplete)
 for(const b of batches){
  const src=b.entries.map(r=>drafts.get(r.id))
  assert.equal(b.translationGroups,src.reduce((n,x)=>n+x.compareGroups.length,0))
  assert.equal(b.phraseChecks,3*b.translationGroups)
  assert.equal(b.sourceCount,src.reduce((n,x)=>n+x.sources.length,0))
  for(const name of ['chromium320','chromium390','webkit320','webkit390']){
   const v=b.mobile[name]
   assert.deepEqual([v.days,v.overflow,v.threeVersionLinks,v.references],[src.length,0,b.phraseChecks,b.sourceCount])
  }
  for(const r of b.entries){
   assert(r.meditation&&r.reading&&r.response&&r.passage)
   assert.equal(r.chars,articles[r.id].devotionalLength)
   const ix=articles[r.id],lesson=drafts.get(r.id)
   assert.deepEqual(ix.images,[lesson.image],'圖說 '+r.day)
   assert.deepEqual(ix.words,lesson.words,'原文 '+r.day)
   assert.deepEqual(ix.compareGroups,lesson.compareGroups,'三譯 '+r.day)
   assert.deepEqual(ix.sources.map(q=>q.url),lesson.sources.map(q=>q[1]),'來源 '+r.day)
   assert.deepEqual([ix.studyFocus,ix.meditation,ix.annual3.action],[r.focus,r.meditation,r.response])
   assert.deepEqual(ix.applications,[r.example+'。'+r.response])

   assert((r.chars>=250&&r.chars<=350)||r.lengthNote)
   assert.equal(r.minutes,days[r.day-1].minutes)
   assert(r.screenChars[0]>0&&r.screenChars[0]<=r.screenChars[1])
   assert(canonical.relations.some(x=>x.id===r.id&&x.scope&&x.relation))
  }
 }
 for(const t of canonical.themes)for(const step of t.year3||[]){
  assert(step.claim&&step.recheck&&step.evidence.length)
  const b=batches.find(b=>b.range[0]===step.batch[0]&&b.range[1]===step.batch[1])
  for(const e of step.evidence){
   identify(e)
   assert(t.read.some(x=>x.id===e.id)&&b.entries.some(x=>x.id===e.id&&x.passage===e.passage))
  }
 }
 if(y.acceptance.editorialComplete){
  const overview=canonical.year3Overview,lessons=entries.map(e=>drafts.get(e.id))
  assert(y.acceptance.fullTextComplete&&!y.pending.length)
  assert.deepEqual(reviewed,span(y.scope))
  assert.equal(y.version,y.offline.build)
  assert.equal(y.sourceCommit,overview.at)
  const commits=[...batches,...y.proofs]
  let cursor=y.baseline
  for(let i=0;i<commits.length;i++){
   const next=commits.filter(b=>b.base===cursor)
   assert.equal(next.length,1,'third-year commit chain')
   assert.match(next[0].commit,/^[0-9a-f]{40}$/)
   cursor=next[0].commit
  }
  assert.equal(cursor,y.sourceCommit)
  assert.equal(new Set(commits.map(b=>b.commit)).size,commits.length)
  assert.deepEqual(overview.connections,y.transitions)
  assert.deepEqual(y.transitions.map(x=>x.to.day),reviewed.slice(1).filter(n=>days[n-2].book!==days[n-1].book))
  for(const {from,to,reason} of y.transitions){
   assert(reason&&from.day+1===to.day)
   for(const x of [from,to]){
    const r=entries[x.day-first]
    assert(r.id===x.id&&r.book===x.book&&r.passage===x.passage)
   }
  }
  assert.deepEqual(overview.topics,canonical.themes.map(t=>({
   theme:t.theme,days:new Set(t.year3.flatMap(s=>s.evidence.map(e=>e.day))).size,batches:t.year3.length
  })))
  for(const t of y.deferred){
   assert.equal(days[t.day-1].id,t.id)
   if(t.day<=last)assert(t.result&&t.resolvedIn[0]<=t.day&&t.day<=t.resolvedIn[1])
   else assert(overview.revisit.some(x=>x.id===t.id&&x.day===t.day&&x.check.includes(t.task)))
  }
  const refs=lessons.flatMap(x=>x.sources.map(s=>s[1]))
  assert.equal(y.sources.references,refs.length)
  assert.equal(y.sources.distinctTargets,new Set(refs).size)
  assert.equal(y.sources.directCopies+y.sources.retry,y.sources.distinctTargets)
  assert.equal(y.sources.retry,new Set(y.sources.externalUnavailable.map(x=>x.url)).size)
  for(const {url,dayAndNote} of y.sources.externalUnavailable){
   assert(dayAndNote.length)
   for(const [day,pos] of dayAndNote)assert.equal(lessons[day-first].sources[pos-1][1],url)
  }
  assert.equal(y.translationGroups,batches.reduce((n,b)=>n+b.translationGroups,0))
  assert.equal(y.phraseChecks,y.translationGroups*3)
  assert.equal(y.wordGroups,lessons.reduce((n,l)=>n+l.words.length,0))
  assert.equal(y.questions,lessons.reduce((n,l)=>n+l.questions.length,0))
  for(const name of ['chromium320','chromium390','webkit320','webkit390']){
   const v=y.mobile[name]
   assert.deepEqual([v.days,v.overflow,v.threeVersionLinks,v.references,v.closedBibliography],[365,0,y.phraseChecks,refs.length,365])
   assert.equal(v.screenChars.length,365)
   assert(v.screenChars.every(([a,b])=>a>0&&b>=a))
  }
  assert.equal(lessons.at(-1).recap[0],y.yearEnd.recap)
  assert.deepEqual(y.yearEnd.links,y.offline.reopenedRecapLinks)
  assert.equal(y.offline.rewardCases.length,Object.values(y.offline.groups).reduce((n,x)=>n+x,0))
  assert.equal(y.offline.guidePhotos.length,y.offline.groups.companion+y.offline.groups.item)
  for(const file of [...lessons.map(l=>'study/'+l.image[0]),...y.offline.guidePhotos.map(a=>a[2])]){
   assert(file.startsWith('study/')&&fs.statSync('docs/'+file).size>0,file)
  }
  console.log('第三年轉卷',y.transitions.length,'對讀入口',y.phraseChecks,'外站直取待驗',y.sources.retry)
 }
 console.log('第三年全文登記',reviewed.length,'尚餘',y.pending.flatMap(span).length)
}
// Year four is a separate assignment. A writing-stage pass or an earlier
// year's list of questions never counts as a completed annual reading.
if(audit.year4){
 const y=audit.year4,bs=audit.batches.filter(b=>b.range[0]>=1096)
 const es=bs.flatMap(b=>b.entries),ns=es.map(r=>r.day)
 assert.deepEqual(y.scope,[1096,1460])
 assert.deepEqual(ns,y.fullTextRead.flatMap(span))
 assert.deepEqual(y.pending,audit.queue)
 assert.deepEqual(ns.concat(y.pending.flatMap(span)),span(y.scope))
 assert.deepEqual([y.batches,y.days],[bs.length,ns.length])
 if(y.pending.length)assert(!y.acceptance.annualComplete&&!y.acceptance.editorialComplete&&!y.acceptance.fullTextComplete)
 const source=audit.year3.deferred.filter(r=>r.day>1095)
 assert.equal(source.length,164)
 assert.deepEqual(y.deferred.map(({day,id,task})=>({day,id,task})),source.map(({day,id,task})=>({day,id,task})))
 for(const r of y.deferred){
  assert.equal(days[r.day-1].id,r.id)
  assert.equal(Boolean(r.result),ns.includes(r.day))
  if(r.result)assert(bs.some(b=>b.range[0]===r.resolvedIn[0]&&b.range[1]===r.resolvedIn[1]&&b.entries.some(e=>e.id===r.id)))
 }
 for(const [i,b] of bs.entries()){
  const src=b.entries.map(e=>drafts.get(e.id))
  assert.equal(b.base,i===0?y.baseline:bs[i-1].commit)
  assert.match(b.base,/^[0-9a-f]{40}$/)
  assert.equal(b.sourceCount,src.reduce((s,x)=>s+x.sources.length,0))
  assert.equal(b.translationGroups,src.reduce((s,x)=>s+x.compareGroups.length,0))
  assert.equal(b.phraseChecks,3*b.translationGroups)
  assert.deepEqual(b.offline.days.map(x=>x[0]),b.entries.map(x=>x.day))
  assert.equal(b.offline.version,b.build)
  for(const v of ['chromium320','chromium390','webkit320','webkit390'])for(const suffix of ['','Open']){
   const d=b.mobile[v+suffix]
   assert.deepEqual([d.days,d.overflow,d.threeVersionLinks,d.references,d.imageCount,d.closedBibliography],[src.length,0,b.phraseChecks,b.sourceCount,src.length,src.length])
  }
  for(const r of b.entries){
   const a=drafts.get(r.id),ix=articles[r.id]
   assert.equal(r.minutes,a.minutes)
   assert(r.chars>=250&&r.chars<=350||r.lengthNote)
   assert(r.meditation&&r.reading&&r.response&&r.debate&&r.sourcesChecked)
   assert.equal(r.chars,ix.devotionalLength)
   assert.deepEqual(ix.images,[a.image])
   assert.deepEqual(ix.words,a.words)
   assert.deepEqual(ix.sources.map(s=>s.url),a.sources.map(s=>s[1]))
   assert.deepEqual([ix.studyFocus,ix.meditation,ix.annual4.action],[r.focus,r.meditation,r.response])
   assert(canonical.relations.some(v=>v.id===r.id&&v.scope&&v.relation))
   assert(canonical.themes.some(t=>t.year4?.some(s=>s.evidence.some(e=>e.id===r.id))))
  }
 }
 for(const t of canonical.themes)for(const step of t.year4||[]){
  const b=bs.find(x=>x.range[0]===step.batch[0]&&x.range[1]===step.batch[1])
  assert(b&&step.claim&&step.recheck&&step.evidence.length)
  for(const e of step.evidence){
   identify(e)
   assert(t.read.some(x=>x.id===e.id)&&b.entries.some(x=>x.id===e.id&&x.passage===e.passage))
  }
 }
 console.log('第四年全文登記',ns.length,'尚餘',y.pending.flatMap(span).length,'跨年已回查',y.deferred.filter(r=>r.result).length)
}
// Keep the year-two publication and its acceptance checks independent.
const group=(by)=>{const m=new Map();for(const a of year){const k=by(a);if(!k)continue;if(!m.has(k))m.set(k,[]);m.get(k).push(a.day)}return [...m.values()].filter(v=>v.length>1)}
const crossImage=group(x=>x.image[0]).filter(ns=>new Set(ns.map(n=>days[n-1].book)).size>1)
const turns=days.slice(start,end).filter(d=>days[d.day-2].book!==d.book).map(d=>d.day)
if(audit.year2?.acceptance?.editorialComplete){
 const y=audit.year2,overview=canonical.year2Overview
 const checked=audit.batches.filter(b=>b.range[0]>=start&&b.range[1]<=end)
 assert.deepEqual([y.days,y.batches,y.themes],[year.length,checked.length,canonical.themes.length])
 assert.deepEqual(yearRows.map(x=>x.day),span(y.scope))
 assert.deepEqual(y.pending,[])
 const commits=[...checked,...y.proofs]
 for(const [i,b] of commits.entries()){
  assert.match(b.commit,/^[0-9a-f]{40}$/)
  assert.equal(b.commit,commits[i+1]?.base??y.sourceCommit)
 }
 assert.equal(new Set(commits.map(x=>x.commit)).size,commits.length)
 assert.deepEqual(y.transitions.map(x=>x.to.day),turns)
 assert.deepEqual(overview.connections,y.transitions)
 for(const {from,to,reason} of y.transitions){
  assert(reason&&from.day+1===to.day)
  for(const x of [from,to]){
   const r=yearRows.find(a=>a.day===x.day)
   assert(r&&r.id===x.id&&r.book===x.book&&r.passage===x.passage)
  }
 }
 for(const x of overview.revisit){
  assert(x.day>end&&days[x.day-1].id===x.id&&x.check)
 }
 assert.deepEqual(overview.topics,canonical.themes.map(t=>({
  theme:t.theme,days:new Set(t.read.filter(x=>x.day>=start&&x.day<=end).map(x=>x.day)).size,
  batches:t.year2.length,future:t.revisit.length
 })))
 assert.equal(y.translationGroups,year.reduce((n,x)=>n+x.compareGroups.length,0))
 assert.equal(y.phraseChecks,3*y.translationGroups)
 assert.equal(y.questions,year.reduce((n,x)=>n+x.questions.length,0))
 // Ecclesiastes gained one extra OSHB citation after year two was released.
 const annualSources=year.map(x=>{
  if(x.day!==622||!later.has(x.id))return x.sources
  assert.equal(x.sources.length,12)
  assert.equal(x.sources[11][1],'https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Eccl.xml')
  return x.sources.slice(0,11)
 })
 assert.equal(y.sources.references,annualSources.flat().length)
 assert.equal(y.sources.distinctTargets,new Set(annualSources.flat().map(s=>s[1])).size)
 for(const x of y.sources.externalUnavailable){
  assert(x.dayAndNote.length)
  for(const [day,note] of x.dayAndNote)assert.equal(year[day-start].sources[note-1][1],x.url)
 }
 assert.equal(y.images.crossBookGroups,crossImage.length)
 assert.deepEqual(y.images.reused.map(x=>x.days),group(x=>x.image[0]))
 for(const r of yearRows){
  assert.equal(r.minutes,days[r.day-1].minutes)
  assert.equal(r.minutes,year[r.day-start].minutes)
  assert(r.screenChars[1]>=r.screenChars[0]&&r.screenChars[0]>0)
 }
 for(const view of ['chromium320','chromium390','webkit320','webkit390']){
  const v=y.mobile[view]
  assert.deepEqual([v.days,v.overflow,v.threeVersionLinks,v.references],[y.days,0,y.phraseChecks,y.sources.references])
 }
}
console.log({chapters:chapters.size,verses,fullDrafts:drafts.size,cumulativeRead:rows.length,year:[start,end],yearRead:yearRows.length,remaining:audit.queue.flatMap(span).filter(n=>n>=start&&n<=end).length,turns,crossImageGroups:crossImage.length,identicalPrayers:group(x=>x.prayer).length,identicalActions:group(x=>x.action).length})
if(process.argv.includes('--flags')){
 console.log('篩查線索，不能據此判斷質素',JSON.stringify({crossImage,oldOutlines:year.filter(a=>a.trail?.length).map(a=>a.day),ungrouped:year.filter(a=>!a.compareGroups?.length).map(a=>a.day),lengthReview:year.filter(a=>{const n=a.devotion.slice(1).join('').replace(/\s/g,'').length;return n<250||n>350}).map(a=>a.day)}))
}
