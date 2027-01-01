// Keep saved readings and future plan entries usable while a pack is growing.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000},setAttribute(){},showModal(){this.open=true},close(){this.open=false}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{replaceState:set,pushState:set},scrollY:0,scrollTo(){},innerHeight:800,requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const name of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+name+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext('bookFiles',ctx)
ctx.packs=paths.map(([file])=>JSON.parse(fs.readFileSync('docs/'+file,'utf8')))
for(const file of paths[50])assert(fs.statSync('docs/'+file).size>0,file)
vm.runInContext(`
data=packs.flat();loaded=true
const c=vols.find(v=>v.slug==='luke'),rows=packs[50],ids=[11077,11078,11079,11080,11081,11082,11083,11084,11085,11086,11087,11088,11089,11090,11091,11092,11093,11094,11095,11108,11109,11110,11111,11112,11113,11114,11115,11116,11117,11118,11119,11120,11121,11122,11123,11124,11125,11138,11139,11140,11141,11142,11143,11144,11145,11146,11147,11148,11149,11150,11151,11152,11153]
assert.equal(c.pack,50)
assert.equal(c.name,'路加福音')
assert.equal(bookFiles[c.pack][0],'study/luke.json')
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
location.hash='#intro-1077';routing(true);assert.equal(selected,11077)
act('luke');assert.equal(lib,c.lib)
offline()
assert(dialog.innerHTML.includes('data-a="pin:50"')&&dialog.innerHTML.includes('下載路加福音'))
for(const [i,d] of c.schedule.entries()){
 assert(shelf.includes('read:'+d.id+'"'))
 assert.equal(deep(d),i<rows.length)
 location.hash='#read-'+d.id;routing(true)
 const html=article()
 assert.equal(selected,d.id)
 assert(html.includes('read:'+all[d.day-2].id+'"')&&html.includes('read:'+all[d.day].id+'"'))
 if(d.id!==11077)assert(html.includes('read:11077"'))
 if(!deep(d)){assert(!d.studyFile);continue}
 const l=lesson(d.id)
 assert.equal(l.studyFile,c.slug)
 for(const k of ['name','no','day','segment','revision','title','minutes','kind','book','tags'])assert.equal(l[k],d[k],d.day+' '+k)
 assert.equal(JSON.stringify(l.refs),JSON.stringify(d.refs))
 assert.equal(d.localImage,l.image[0])
 assert(bookFiles[c.pack].includes('study/'+l.image[0]))
 assert(l.compareGroups.length&&l.compareRefs.length===l.compareGroups.length)
 assert(html.includes('bible/2625/LUK.'))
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
console.log('PASS: luke',rows.length,'of',ids.length)
`,ctx)
