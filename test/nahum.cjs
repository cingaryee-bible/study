// Fixed readings and downloads in shared segment 51, including the return to Isaiah.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},style:{setProperty(){}},classList:{toggle(){},remove(){}},documentElement:{scrollHeight:9000},setAttribute(){},showModal(){this.open=true},close(){this.open=false}}
const location={hash:''},set=(_,__,hash)=>location.hash=hash
const ctx=vm.createContext({document:node,window:node,location,history:{replaceState:set,pushState:set},scrollY:0,scrollTo(){},innerHeight:800,requestAnimationFrame:fn=>fn(),localStorage:{getItem(){return null},setItem(){}},assert,console,setTimeout,clearTimeout})
for(const name of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+name+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const paths=vm.runInContext('bookFiles',ctx)
ctx.packs=paths.map(([file])=>JSON.parse(fs.readFileSync('docs/'+file,'utf8')))
for(const files of paths.slice(30,33))for(const file of files)assert(fs.statSync('docs/'+file).size>0,file)
vm.runInContext(`
data=packs.flat();loaded=true
const [isa,mic,nam]=['ISA','MIC','NAM'].map(code=>vols.find(v=>v.code===code))
const rows=packs[32],ids=[20773,30773,10775,10776]
assert.deepEqual([isa.pack,mic.pack,nam.pack],[30,31,32])
assert.deepEqual(bookFiles.slice(30,33).map(p=>p[0]),['study/isaiah.json','study/micah.json','study/nahum.json'])
assert.equal(newPins.length+4,bookFiles.length)
assert.equal(bookFiles[32].length,new Set(bookFiles[32]).size)
assert.deepEqual(mic.schedule.map(d=>d.id),[20765,10765,30766,30768,10770,10771,10772])
assert.deepEqual(mic.items,mic.schedule)
assert.equal(packs[31].length,7)
assert.deepEqual(nam.schedule.map(d=>d.id),ids)
assert.deepEqual(nam.schedule.map(d=>d.day),[787,788,789,790])
assert.deepEqual(nam.schedule.map(d=>d.parts),[undefined,[10773,10774],undefined,undefined])
assert.deepEqual(nam.schedule.flatMap(d=>d.refs),[['1','NAM/1',1,15,15],['2','NAM/2',1,13,13],['3','NAM/3',1,19,19]])
assert.deepEqual(all.filter(d=>d.segment===51),mic.schedule.concat(nam.schedule))
assert.deepEqual(mainReadings[mic.name],[10765,30766,30768,10770,10771])
assert.deepEqual(mainReadings[nam.name],[30773,10775])
assert.equal(isa.schedule[21].id,10777)
assert.equal(isa.schedule[21].day,791)
assert.equal(isa.schedule[21].no,22)
assert(isa.items.length>=21&&isa.schedule.length===60&&isa.items[20].id===10750)
assert(validBook(packs[30],30)&&validBook(packs[31],31)&&validBook(rows,32))
assert(rows.length>0&&rows.length<=4&&rows[0].guide)
assert.equal(deep(all[789]),rows.length===4)
assert.equal(deep(all[790]),isa.items.length>=22)
if(isa.items.length>=22)assert.deepEqual(nam.items,nam.schedule)
assert(!validBook(rows.slice(1),32)&&!validBook([...rows,rows[0]],32))
assert(!stagedPack([],32)&&!stagedPack(packs[31],32)&&!stagedPack(rows,31))
for(const field of [{id:20765},{book:'彌迦書'},{kind:'整合'}]){
 const wrong=[{...rows[0],...field},...rows.slice(1)]
 assert(!validBook(wrong,32)&&!stagedPack(wrong,32))
}
for(let n=1;n<=rows.length;n++){
 const prefix=rows.slice(0,n)
 assert.equal(validBook(prefix,32),n===rows.length)
 assert.deepEqual(stagedPack(prefix,32),prefix)
}
const shelf=volumeLibrary(nam),before=volumeLibrary(mic),after=volumeLibrary(isa)
assert(shelf.includes('Day 787–790 · 那鴻書')&&!shelf.includes('Day 780–790'))
assert(before.includes('Day 780–786 · 彌迦書')&&!before.includes('其他經文分段與手帳'))
assert.equal(shelf.includes('其他經文分段與手帳'),rows.length<4)
assert.equal(shelf.includes('全卷 · 已完成'),rows.length===4)
for(const d of mic.schedule)assert(!shelf.includes('read:'+d.id+'"'))
for(const d of nam.schedule)assert(!before.includes('read:'+d.id+'"'))
assert(!shelf.includes('read:10777"')&&after.includes('read:10777"'))
if(isa.items.length>=22)assert(after.includes('穿插研讀 · Day 780–790')&&after.includes('Day 791–804'))
location.hash='#intro-773';routing(true);assert.equal(selected,20773)
act('nahum');assert.equal(lib,nam.lib);assert.equal(location.hash,'#nahum')
offline()
for(const [i,v] of [[30,isa],[31,mic],[32,nam]])assert(dialog.innerHTML.includes('data-a="pin:'+i+'"')&&dialog.innerHTML.includes('下載'+v.name))
for(const d of [all[785],...nam.schedule,all[790]]){
 location.hash='#read-'+d.id;routing(true)
 const html=article()
 assert.equal(selected,d.id)
 assert(html.includes('read:'+all[d.day-2].id+'"')&&html.includes('read:'+all[d.day].id+'"'))
 if(d.day===786)assert(html.includes('重溫彌迦書導論')&&html.includes('read:20765"'))
 if(d.day===791)assert(html.includes('重溫以賽亞書導論')&&html.includes('read:20731"'))
}
for(const [j,d] of nam.schedule.entries()){
 assert.equal(deep(d),j<rows.length)
 assert(shelf.includes('read:'+d.id+'"'))
 for(const old of d.parts||[]){
  assert.equal(lesson(old),lesson(d.id))
  location.hash='#read-'+old;routing(true)
  assert.equal(selected,d.id);assert.equal(location.hash,'#read-'+d.id)
 }
 location.hash='#read-'+d.id;routing(true)
 const a=lesson(d.id),html=article()
 assert.equal(selected,d.id)
 if(j)assert(html.includes('重溫那鴻書導論')&&html.includes('read:20773"'))
 for(const [name,path] of d.refs)assert(html.includes(scripture([d.book+' '+name,path])))
 if(j>=rows.length){assert(html.includes('分段研讀')&&!d.studyFile);continue}
 for(const key of ['id','day','book','no','kind','segment','title','revision','minutes','studyFile'])assert.equal(a[key],d[key],d.day+' '+key)
 assert.equal(a.studyFile,'nahum')
 assert.equal(a.no,j+1)
 assert(a.compareGroups.length&&a.compareGroups.length===a.compareRefs.length)
 assert(html.includes('bible/2625/NAM.')&&html.includes('data-a="nahum"'))
 assert(a.sources.every(([label,url],i)=>url.startsWith('https://')&&html.includes('data-a="ref:'+(i+1)+'"')))
 if(!a.image[0].startsWith('https:')){
  assert.equal(d.localImage,a.image[0])
  assert(bookFiles[32].includes('study/'+a.image[0]))
 }
 const text=a.devotion.slice(1).join('').replace(/\\s/g,'')
 assert(text.includes('我們')&&text.length>=250&&text.length<=350)
 if(d.refs.length){
  assert.equal(a.readings.length,d.refs.length)
  for(const [i,[name,path]] of d.refs.entries()){
   assert.equal(a.readings[i][0],d.book+' '+name)
   assert.equal(a.readings[i][1],path)
  }
  assert(a.observe&&a.sections.length>=2&&a.study.length>=3&&a.questions.length===2)
 }
}
const prior=initial()
prior.prizes=[208,210];prior.collected[208]='2026-09-02'
prior.notes[20765]={lines:['讀前','','','禱告'],time:1}
for(const {id,parts:[a,b]} of mic.schedule.concat(nam.schedule).filter(d=>d.parts)){
 prior.done[a]='2026-09-03';prior.stars[b]=true
 prior.notes[a]={lines:['舊頁甲','','',''],time:2}
 prior.notes[b]={lines:['舊頁乙','','',''],time:3}
 assert(!validate(prior).done[id])
 prior.done[b]='2026-09-04'
 const restored=validate(prior)
 assert(restored.stars[id]&&restored.done[id]==='2026-09-04')
 assert(restored.notes[id].lines[0].includes('舊頁甲')&&restored.notes[id].lines[0].includes('舊頁乙'))
 assert.equal(restored.notes[20765].lines[3],'禱告')
 assert.deepEqual(restored.prizes,[208,210]);assert.equal(restored.collected[208],'2026-09-02')
 assert.deepEqual(validate(restored),restored)
}
console.log('PASS: Nahum '+rows.length+'/4, Micah 7/7, Isaiah '+isa.items.length+'/60, independent shelves and downloads, merged readings')
`,ctx)
