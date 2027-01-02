// Metadata only. No inference of research quality or theological themes.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
process.chdir(require('node:path').resolve(__dirname,'..'))
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(f))
const path='REVIEW_PROGRESS.json', sync=process.argv.includes('--sync')
const old=fs.existsSync(path)?json(path).articles:{}
const topics=require('./theology-index.cjs')().articles
const days=JSON.parse(read('docs/route.js').replace(/^const route\s*=\s*/,'').replace(/;?\s*$/,'')).days
const drafts=new Map(), articles={}
for(const f of fs.readdirSync('docs/study').filter(s=>s.endsWith('.json'))){
 for(const x of json('docs/study/'+f)){
  assert(!drafts.has(x.id),'重複稿件 '+x.id)
  drafts.set(x.id,x)
 }
}
assert.equal(days.length,1460)
assert.equal(days.filter(d=>d.kind==='書卷導論').length,66)
const names=['passage','original','CSBT','RCUV','CNV','research','history','image','theology','language','continuity','website']
for(const d of days){
 const {id,book,kind,day}=d, a=drafts.get(id), prev=old[id]
 assert(Number.isInteger(id)&&!articles[id])
 assert.equal(days[day-1],d)
 if(a){assert.equal(a.day,day);assert.equal(a.book,book);assert.equal(a.kind,kind)}
 const range=kind==='書卷導論'?'全卷':d.refs.length?d.refs.map(r=>r[0]).join('、'):
  a?.readings?.map(r=>r[0]).join('、')||(d.review?'回顧第 '+d.review.join('–')+' 日':'待定')
 const fingerprint=a?crypto.createHash('sha256').update(JSON.stringify(a)).digest('hex'):null
 const initial=a?'pending':'planned'
 const row={id,day,book,kind,range,fingerprint,status:prev?.status||initial,
   checks:prev?.checks||Object.fromEntries(names.map(n=>[n,'pending'])),
   todo:prev?.todo||[a?'逐篇研讀、核實、修訂及測試':'待擴充研讀']}
 assert(!prev||prev.id===id)
 if(prev&&(prev.fingerprint!==fingerprint||prev.range!==range||prev.day!==day||prev.book!==book||prev.kind!==kind)){
  row.status=initial
  row.checks=Object.fromEntries(names.map(n=>[n,'pending']))
  if(prev.status==='planned'&&a) row.todo=['新稿待逐項覆核']
  else if(prev.status!=='pending'||topics[id])row.todo=[...new Set([...row.todo,'稿件或日程改變，重審並同步主題索引'])]
 }
 assert(a?['pending','partial','revised'].includes(row.status):row.status==='planned')
 assert(names.every(n=>['pending','partial','verified'].includes(row.checks[n])))
 if(row.status==='revised'){
  assert(names.every(n=>row.checks[n]==='verified'),'核對未齊 '+id)
  const t=topics[id]
  assert(t&&t.id===id&&t.day===day&&t.book===book&&t.range===range)
  for(const k of ['themes','words','history','arguments','connections','debates','applications','images','sources'])assert(t[k]?.length,'索引缺 '+k+' '+id)
 }else assert(row.todo.length)
 articles[id]=row
}
for(const id of [...Object.keys(old),...Object.keys(topics),...drafts.keys()])assert(articles[id],'遺失 ID '+id)
const result={schema:1,articles}
if(sync)fs.writeFileSync(path,'{\n  "schema":1,\n  "articles":{\n'+days.map(({id})=>'    "' +id+'":'+JSON.stringify(articles[id])).join(',\n')+'\n  }\n}\n')
else assert.deepEqual(json(path),result,'請以 --sync 同步後檢閱差異')
console.log('按 ID 核對',Object.keys(articles).length,'實稿',drafts.size,'本輪已修訂',Object.values(articles).filter(x=>x.status==='revised').length)
