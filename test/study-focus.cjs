// Structural safeguards only. Editorial review checks the argument of each article.
const fs=require('node:fs'),assert=require('node:assert/strict')
const dir=__dirname+'/../docs/study/'
const reviewed=require('../CANONICAL_REVIEW_PROGRESS.json').fullTextRead.at(-1)[1]
const days=fs.readdirSync(dir).filter(f=>f.endsWith('.json')).flatMap(f=>require(dir+f)).filter(d=>d.day<=reviewed).sort((a,b)=>a.day-b.day)
assert(reviewed>=365)
assert.equal(days.length,reviewed)
for(const [i,d] of days.entries()){
 assert.equal(d.day,i+1)
 const main=d.guide?.themes||d.study
 assert(main.length>=2,d.day)
 if(d.studyNotes){
  assert(!d.guide&&d.studyNotes.length>=2&&main[0]!==d.studyNotes[0],d.day)
  assert(d.studyNotes.every(p=>typeof p==='string'&&p.trim()&&!main.includes(p)),d.day)
 }
 for(const m of [...main,...d.studyNotes||[]].join(' ').matchAll(/\[(\d+)\]/g))assert(d.sources[+m[1]-1],d.day+' ref '+m[1])
}
const [g,e,f]=[9,223,224].map(i=>days[i-1])
assert.equal(g.parallel[1],'EXO/31')
assert.match(g.study[0],/第七日/)
assert.match(g.study.join(''),/歇工/)
assert.doesNotMatch(g.study.join(''),/出 39:32|40:33/)
assert.match(e.study.join(''),/第 32 節.*第 43 節.*祝福/)
assert.match(f.study.join(''),/院門.*完工.*榮光.*起程/)
console.log('PASS: '+reviewed+' studies, optional notes, references and Genesis–Exodus continuity')
