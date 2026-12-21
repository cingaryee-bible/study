const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const {webcrypto}=require('node:crypto')
let files=[],remote,fail=false,writes=0,expired=false,revoked=false,refreshes=0,locked=false,once=false
const ok=data=>({ok:true,json:async()=>structuredClone(data)})
const bad=status=>({ok:false,status})
async function fetch(url,opt){
 if(url.startsWith('https://study-journal-auth.')){
  const b=JSON.parse(opt.body)
  assert(!('notes' in b));assert(!('done' in b))
  switch(url.split('/').pop()){
   case 'connect':return ok({ticket:'secret-ticket',account:'user',access:'mock',seconds:3600})
   case 'refresh':assert.equal(b.ticket,'secret-ticket');refreshes++;return revoked?bad(401):ok({access:'mock',seconds:3600})
   case 'lock':if(locked)return bad(409);locked=true;return ok({lock:'n'})
   case 'release':locked=false;return ok({})
   case 'logout':case 'confirm':return ok({})
   default:throw Error('unexpected auth')
  }
 }
 assert.equal(opt.headers.Authorization,'Bearer mock')
 if(expired||once){once=false;return bad(401)}
 if(url.includes('spaces=appDataFolder'))return ok({files})
 if(url.includes('alt=media'))return fail?bad(503):ok(remote)
 assert(locked);assert(!opt.body.includes('secret-ticket'));assert(!opt.body.includes('mock'))
 if(!files.length){assert.equal(opt.method,'POST');assert.match(opt.body,/appDataFolder/);remote=JSON.parse(opt.body.split('\r\n').find(s=>s.startsWith('{"v":')))}
 else{assert.equal(opt.method,'PATCH');remote=JSON.parse(opt.body)}
 files=[{id:'abc',version:String(++writes)}]
 return ok(files[0])
}
function browser(){
 const db=new Map(),local=new Map(),session=new Map()
 const storage=m=>({getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)})
 function open(){
  const badge={setAttribute(k,v){this[k]=v},getAttribute(k){return this[k]}}
  const header={addEventListener(){},querySelector:s=>s==='.account'?badge:null}
  const mock={location:{origin:'https://study.cingaryee.com'},addEventListener(){},querySelector(s){return s==='header'?header:{addEventListener(){}}},querySelectorAll(){return []}}
  const ctx=vm.createContext({window:mock,document:mock,history:{},localStorage:storage(local),sessionStorage:storage(session),
   setTimeout(){return 1},clearTimeout(){},crypto:webcrypto,fetch,TextEncoder,TextDecoder,AbortSignal,console,
   store:async(op,id,v)=>op==='get'?structuredClone(db.get(id)):op==='delete'?db.delete(id):db.set(id,structuredClone(v))})
  for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
  const run=s=>vm.runInContext(s,ctx)
  run("modal=close=settings=update=warning=()=>{};deviceStore=store;loginResult={code:'test',verifier:'v'}")
  run('paintAccount()')
  return {run,badge,act:a=>run("cloudAction('"+a+"')")}
 }
 return {open,db,local}
}
async function test(){
 const a=browser(),b=browser()
 let first=a.open(),second=b.open()
 first.run("state.notes[1]={lines:['本機','','',''],mode:0,time:1};state.done[2]=today;save()")
 assert.match(first.run('cloudPanel()'),/連接 Google/)
 assert.match(first.badge.innerHTML,/訪客/)
 assert.equal(first.badge['aria-label'],'訪客，設定及備份')
 const login=first.act('connect')
 assert.match(first.badge.innerHTML,/連接中/)
 await login
 assert.equal(first.badge['data-status'],'pending')
 assert.match(first.badge.innerHTML,/待確認/)
 assert.doesNotMatch(first.badge.innerHTML,/已登入/)
 assert.equal(writes,0);assert.equal(a.db.size,0)
 assert.match(first.run('cloudPanel()'),/查看合併/)
 await first.act('review');await first.act('cloudMerge')
 assert.equal(first.badge['data-status'],'signed')
 assert.match(first.badge.innerHTML,/已登入/)
 assert.equal(writes,1);assert.equal(a.db.size,2)
 assert(!JSON.stringify([...a.local]).includes('secret-ticket'))
 assert(!JSON.stringify([...a.db]).includes('secret-ticket'))
 first=a.open()
 const resume=first.act('restore')
 assert.match(first.badge.innerHTML,/連接中/)
 await resume
 assert.equal(first.badge['data-status'],'signed')
 assert.equal(first.run('linked'),true)
 assert.equal(refreshes,1);assert.equal(writes,1)
 second.run('state.done[4]=today;save()')
 await second.act('connect');assert.equal(writes,1)
 await second.act('cloudMerge')
 assert(second.run('done(2)&&done(4)'));assert.equal(writes,2)
 fail=true;await first.act('sync');assert.equal(first.run('cloudStamp'),'1');assert.equal(writes,2)
 assert.equal(first.badge['aria-label'],'已登入，同步暫停，設定及備份')
 fail=false;await first.act('sync');assert(first.run('done(4)'));assert.equal(writes,2)
 assert.equal(first.badge['data-status'],'signed')
 first.run("state.notes[1].lines[0]='新版本';delete state.done[2];save()")
 await first.act('sync')
 second.run("state.notes[1].lines[0]='另一部裝置';state.notes[1].lines[2]='禱告';save()")
 await second.act('sync')
 assert(!second.run('done(2)'));assert(!remote.done[2])
 assert.match(remote.notes[1].lines[0],/另一部裝置[\s\S]*新版本/);assert.equal(remote.notes[1].lines[2],'禱告')
 const count=writes
 await first.act('sync');await second.act('sync')
 assert.equal(writes,count)
 first.run("state.notes[1].lines[0]='修訂';save()")
 locked=true;await first.act('sync');assert.equal(writes,count);locked=false
 await first.act('sync');assert.equal(writes,count+1)
 second.run('dialog.open=true');await second.act('sync');assert(second.run('delayedRead'))
 second.run('dialog.open=false');await second.act('sync');assert.equal(second.run('state.notes[1].lines[0]'),'修訂')
 once=true;await first.act('sync');assert(first.run('linked'));assert.equal(refreshes,2)
 await second.act('disconnect')
 assert.equal(second.badge['data-status'],'guest')
 assert.equal(b.db.size,0);assert(!b.local.has('journal:linked-device'))
 second=b.open();await second.act('restore');assert(!second.run('linked'))
 assert(second.run('done(4)'));assert(!second.run('done(2)'))
 expired=true;revoked=true;await first.act('sync')
 assert.equal(first.badge['data-status'],'guest')
 assert.equal(first.run('bearer'),'');assert.equal(first.run('linked'),false);assert.equal(a.db.size,0)
 console.log('PASS: first consent, encrypted device storage, reopen, refresh, two-way sync, edits, conflict, retry, expiry and sign-out')
}
test().catch(e=>{console.error(e);process.exitCode=1})
