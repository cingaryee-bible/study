// Keep saved readings and future plan entries usable while a pack is growing.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000},setAttribute(){},showModal(){this.open=true},close(){this.open=false}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{replaceState:set,pushState:set},scrollY:0,scrollTo(){},innerHeight:800,requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const name of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+name+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext('bookFiles',ctx)
ctx.packs=paths.map(([file])=>JSON.parse(fs.readFileSync('docs/'+file,'utf8')))
for(const file of paths[37])assert(fs.statSync('docs/'+file).size>0,file)
vm.runInContext(`
data=packs.flat();loaded=true
const c=zionPsalms,rows=packs[37],ids=[10854,10855,10856,10857,10858,10859,10860,30861,10863,10967,10968,30969,10971,10972,10973,10974,10975,31027,11029,31030,11032,31033,31035,11062,11063,11064,11065,11066,11067,11068,11069,11070,11071]
assert.equal(c.pack,37)
assert.deepEqual([...new Set(c.items.map(l=>l.segment))],[57,64,69,72])
assert.equal(c.name,'詩篇')
assert.equal(bookFiles[c.pack][0],'study/psalms6.json')
assert.deepEqual(c.schedule.map(l=>l.id),ids)
assert.deepEqual(c.items,c.schedule.slice(0,rows.length))
assert.deepEqual(bookLists[c.pack],c.items)
assert(rows.length&&validBook(rows,c.pack))
assert(!validBook([...rows,rows[0]],c.pack))
for(let n=1;n<=rows.length;n++){
 const prefix=rows.slice(0,n)
 assert.equal(validBook(prefix,c.pack),n===rows.length)
 assert.deepEqual(stagedPack(prefix,c.pack),prefix)
 for(const err of [{id:1},{book:'創世記'},{kind:'專題'}]){
  const bad=prefix.map((l,i)=>i===n-1?{...l,...err}:l)
  assert(!validBook(bad,c.pack)&&!stagedPack(bad,c.pack))
 }
}
const shelf=psalmLibrary()
location.hash='#intro-73';routing(true);assert.equal(selected,20073)
act('psalms');assert.equal(lib,5)
offline()
assert(dialog.innerHTML.includes('data-a="pin:37"')&&dialog.innerHTML.includes('下載詩篇選讀（八至十一）'))
for(const [i,d] of c.schedule.entries()){
 assert(shelf.includes('read:'+d.id+'"'))
 if(d.parts)for(const id of d.parts){
  location.hash='#read-'+id;routing(true);assert.equal(selected,d.id)
  const v=initial()
  v.done[id]='2026-12-01';assert(!validate(v).done[d.id])
  for(const part of d.parts)v.done[part]='2026-12-03'
  assert.equal(validate(v).done[d.id],'2026-12-03')
 }
 assert.equal(deep(d),i<rows.length)
 location.hash='#read-'+d.id;routing(true)
 const html=article()
 assert.equal(selected,d.id)
 assert(html.includes('read:'+all[d.day-2].id+'"')&&html.includes('read:'+all[d.day].id+'"'))
 if(d.id!==20073)assert(html.includes('read:20073"'))
 if(!deep(d)){assert(!d.studyFile);continue}
 const l=lesson(d.id)
 assert.equal(l.studyFile,c.slug)
 assert(html.includes('詩篇選讀 · 分組目錄'))
 for(const k of ['name','no','day','segment','revision','title','minutes','kind','book','tags'])assert.equal(l[k],d[k],d.day+' '+k)
 assert.equal(JSON.stringify(l.refs),JSON.stringify(d.refs))
 assert.equal(d.localImage,l.image[0])
 assert(bookFiles[c.pack].includes('study/'+l.image[0]))
 assert(l.compareGroups.length&&l.compareRefs.length===l.compareGroups.length)
 assert(html.includes('bible/2625/PSA.'))
 assert(l.sources.every(([label,url],i)=>url.startsWith('https://')&&html.includes('data-a="ref:'+(i+1)+'"')))
 for(const [k,[label,path]] of d.refs.entries()){
  assert.equal(l.readings[k][1],path)
  assert(html.includes(scripture(l.readings[k]))&&l.observe)
 }
 const dev=l.devotion.slice(1).join('').replace(/\\s/g,'')
 assert(dev.includes('我們')&&dev.length>=250&&dev.length<=350)
}
assert.deepEqual(bookLists[29].map(l=>l.day),[666,667,668,669,670,671,672,673,674,675])
assert.equal(psalmItems.length,59+rows.length+packs[51].length)
for(const id of [10861,10862]){
 location.hash='#read-'+id;routing(true);assert.equal(selected,30861)
}
assert.equal(trailCompanion(by(10854)),undefined)
state.prizes.push(companionIds.deercat)
assert.equal(trailCompanion(by(10854)),companionIds.deercat)
assert.notEqual(trailCompanion(by(10853)),companionIds.deercat)
assert.notEqual(trailCompanion(by(10864)),companionIds.deercat)
const v=initial()
v.done[10861]='2026-11-20'
assert(!validate(v).done[30861])
v.stars[10862]=true
v.done[10862]='2026-12-30'
for(const k of [10861,10862])v.notes[k]={lines:['詩'+k,'','','禱告'+k],time:k}
const saved=validate(v)
assert(saved.stars[30861]&&saved.done[30861]==='2026-12-30')
for(const k of [10861,10862])assert(saved.notes[30861].lines[3].includes('禱告'+k)&&saved.notes[30861].lines[0].includes('詩'+k))
assert.deepEqual(validate(saved),saved)
console.log('PASS: psalms6',rows.length,'of',ids.length)
`,ctx)
