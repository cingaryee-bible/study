// Verify the partial book by fixed ID, including the unexpanded days and existing pack order.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000}}
const ctx=vm.createContext({document:node,window:node,localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const file of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+file+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
ctx.src=vm.runInContext('bookFiles.map(a=>a[0])',ctx).map(p=>JSON.parse(fs.readFileSync('docs/'+p,'utf8')))
for(const f of vm.runInContext('bookFiles[30]',ctx))assert(fs.existsSync('docs/'+f),f)
vm.runInContext(`
data=src.flat();loaded=true
const v=vols.find(x=>x.code==='ISA'),rows=src[v.pack],days=all.filter(l=>l.book===v.name)
assert.equal(v.pack,30)
assert.equal(bookFiles[29][0],'study/psalms5.json')
assert.equal(bookFiles[v.pack][0],'study/isaiah.json')
assert.equal(days.length,60)
assert.equal(rewards[210][2],'troughcat')
assert.equal(rewards[211][2],'vinehook')
assert.deepEqual(bookFiles[30].slice(0,6),['study/isaiah.json','study/isaiah-siege.jpg','study/isaiah-silver.jpg','study/isaiah-donkey.jpg','study/isaiah-spear.jpg','study/isaiah-flint.jpg'])
assert.deepEqual(days.map(d=>d.day),[[745,765],[791,804],[964,978],[987,996]].flatMap(([a,b])=>Array.from({length:b-a+1},(_,i)=>a+i)))
assert(rows.length>0&&rows.length<=days.length)
assert.equal(rows[0].id,20731)
assert.equal(days[1].id,10731)
assert(validBook(rows,v.pack))
assert(!validBook(rows.slice(1),v.pack)&&!validBook([...rows,rows[0]],v.pack))
assert(!stagedPack([],v.pack)&&!stagedPack([{...rows[0],id:10731}],v.pack))
assert(!stagedPack([{...rows[0],kind:'經文'}],v.pack))
assert.equal(stagedPack(rows.slice(0,1),v.pack)[0].id,20731)
const shelf=volumeLibrary(v)
for(const [j,d] of days.entries()){
 const a=lesson(d.id)
 assert(shelf.includes('read:'+d.id+'"'))
 assert.equal(deep(d),j<rows.length)
 assert.equal(a.id,d.id)
 selected=d.id
 const html=article()
 if(j)assert(html.includes('重溫以賽亞書導論'))
 if(j>=rows.length){assert(html.includes('分段研讀'));continue}
 assert.equal(a.day,d.day);assert.equal(a.title,d.title)
 assert.equal(a.no,j+1);assert.equal(a.segment,d.segment)
 assert.equal(a.revision,d.revision)
 assert.equal(a.minutes,d.minutes)
 assert(a.compareGroups.length&&a.compareGroups.length===a.compareRefs.length)
 assert(html.includes('bible/2625/ISA.')&&html.includes('data-a="isaiah"'))
 assert(a.sources.every((s,i)=>s[1].startsWith('https://')&&html.includes('data-a="ref:'+(i+1)+'"')))
 assert(a.devotion.slice(1).join('').includes('我們'))
 const n=a.devotion.slice(1).join('').replace(/\\s/g,'').length
 assert(n>=250&&n<=350)
 if(d.refs.length){
  assert.equal(a.readings.length,d.refs.length)
  for(const [k,r] of d.refs.entries()){assert.equal(a.readings[k][0],d.book+' '+r[0]);assert.equal(a.readings[k][1],r[1])}
  assert(a.observe&&a.sections.length>=2&&a.study.length>=3&&a.questions.length===2)
 }
}
console.log('PASS: Isaiah '+rows.length+'/60, stable ID order, incomplete book, article links, pin validation and fallback')
`,ctx)
