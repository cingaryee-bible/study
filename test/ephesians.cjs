// Keep saved readings and future plan entries usable while a pack is growing.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000},setAttribute(){},showModal(){this.open=true},close(){this.open=false}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{replaceState:set,pushState:set},scrollY:0,scrollTo(){},innerHeight:800,requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const name of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+name+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext('bookFiles',ctx)
ctx.packs=paths.map(([file])=>JSON.parse(fs.readFileSync('docs/'+file,'utf8')))
for(const file of paths[63])assert(fs.statSync('docs/'+file).size>0,file)
vm.runInContext(`
data=packs.flat();loaded=true
const c=vols.find(v=>v.slug==='ephesians'),rows=packs[63],ids=[21359, 11359, 11360, 11361, 11362, 11363, 11364, 11365, 11366, 11367, 11368]
assert.equal(c.pack,63)
assert.equal(packs[62].at(-1).id,11358)
assert.deepEqual([...new Set(c.schedule.map(l=>l.segment))],[91])
assert.equal(c.schedule.at(-1).day,1367)
assert.equal(c.schedule.length,11)
assert(!stagedPack(packs[62],c.pack))
location.hash='#intro-1352';routing(true);assert.equal(selected,11352)
assert.equal(volume(by(11352)).pack,62)
assert.equal(volume(by(21359)).pack,63)
assert.deepEqual(c.schedule.slice(1).flatMap(d=>d.refs.map(r=>r[1])),['EPH/1', 'EPH/1', 'EPH/2', 'EPH/2', 'EPH/3', 'EPH/4', 'EPH/4', 'EPH/5', 'EPH/5', 'EPH/6'])
assert.equal(c.name,'以弗所書')
assert.equal(bookFiles[c.pack][0],'study/ephesians.json')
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
const shelf=volumeLibrary(c)
location.hash='#intro-1359';routing(true);assert.equal(selected,21359)
act('ephesians');assert.equal(lib,c.lib)
offline()
assert(dialog.innerHTML.includes('data-a="pin:63"')&&dialog.innerHTML.includes('下載以弗所書'))
for(const [i,d] of c.schedule.entries()){
 assert(shelf.includes('read:'+d.id+'"'))
 assert.equal(deep(d),i<rows.length)
 location.hash='#read-'+d.id;routing(true)
 const html=article()
 assert.equal(selected,d.id)
 assert(html.includes('read:'+all[d.day-2].id+'"')&&html.includes('read:'+all[d.day].id+'"'))
 if(d.id!==21359)assert(html.includes('read:21359"'))
 if(!deep(d)){assert(!d.studyFile);continue}
 const l=lesson(d.id)
 assert.equal(l.studyFile,c.slug)
 for(const k of ['name','no','day','segment','revision','title','minutes','kind','book','tags'])assert.equal(l[k],d[k],d.day+' '+k)
 assert.equal(JSON.stringify(l.refs),JSON.stringify(d.refs))
 assert.equal(d.localImage,l.image[0])
 assert(bookFiles[c.pack].includes('study/'+l.image[0]))
 assert(l.compareGroups.length&&l.compareRefs.length===l.compareGroups.length)
 assert(html.includes('bible/2625/EPH.'))
 for(const g of l.compareGroups){
  assert.equal(g.phrases.length,3)
  for(const id of ['312','2625','40']){
   const ref=g.versionRefs?.[id]||g.ref
   const path=g.path||'EPH/'+g.ref.split(':')[0]
   const href=scripture(['譯本',path],id,ref).match(/href="([^"]+)"/)[1]
   assert(html.includes(href),l.day+' '+ref+' '+id)
  }
 }
 if(d.kind==='經文')assert(l.study?.length>=3&&l.sections.length&&l.questions.length&&l.prayer&&l.action)
 assert(l.sources.every(([label,url],i)=>url.startsWith('https://')&&html.includes('data-a="ref:'+(i+1)+'"')))
 for(const [k,[label,path]] of d.refs.entries()){
  assert.equal(l.readings[k][1],path)
  assert(html.includes(scripture(l.readings[k]))&&l.observe)
 }
 const dev=l.devotion.slice(1).join('').replace(/\\s/g,'')
 assert(dev.includes('我們')&&dev.length>=250&&dev.length<=350)
}
assert.equal(shelf.includes('全卷 · 已完成'),rows.length===ids.length)
assert.equal(shelf.includes('其他經文分段與手帳'),rows.length<ids.length)
assert(rows[0].guide&&rows[0].readings.length)
console.log('PASS: ephesians',rows.length,'of',ids.length)
`,ctx)
