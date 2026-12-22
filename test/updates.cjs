const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const watch=vm.runInNewContext(fs.readFileSync('docs/updates.js','utf8')+';watchJournalUpdates')
const version=require('../docs/version.json').build,next='1111111111111111'
assert(fs.readFileSync('docs/index.html','utf8').includes('journal-build" content="'+version+'"'))
assert(fs.readFileSync('docs/sw.js','utf8').includes("release='"+version+"'"))
function emitter(){
 let handlers={}
 return {addEventListener:(type,fn)=>handlers[type]=fn,fire:(name,data)=>handlers[name]?.(data)}
}
const settle=()=>new Promise(r=>setImmediate(r))
async function test(){
 let win=emitter(),doc=emitter(),sw=emitter(),reloads=0,saves=0,checks=0,available=true,active=version,editing=false,canSave=true
 const session=new Map()
 session.getItem=session.get;session.setItem=session.set;session.removeItem=session.delete
 let timer
 win.setTimeout=fn=>{timer=fn};win.clearTimeout=()=>{timer=null}
 const report=()=>sw.fire('message',{source:sw.controller,data:{type:'journal:version',version:active}})
 sw.controller={postMessage:report}
 sw.register=async(_,options)=>{assert.equal(options.updateViaCache,'none');return {update:async()=>{checks++;if(!available)throw Error('offline')}}}
 const env={win,doc,session,worker:sw,version,ready:()=>true,canLeave:()=>!editing,prepare:()=>{saves++;return canSave},reload:()=>{reloads++}}
 watch(env)
 await settle();assert.equal(checks,1);assert.equal(reloads,0)
 win.fire('pageshow');await settle();assert.equal(checks,2)
 doc.hidden=true;doc.fire('visibilitychange');assert.equal(checks,2)
 available=false;doc.hidden=false;doc.fire('visibilitychange');await settle();assert.equal(checks,3);assert.equal(reloads,0)
 available=true;await win.fire('online');assert.equal(checks,4)
 sw.fire('controllerchange');assert.equal(reloads,0)
 doc.hidden=true;active=next;sw.fire('controllerchange');assert.equal(reloads,0)
 doc.hidden=false;editing=true;doc.fire('visibilitychange');await settle();assert.equal(reloads,0)
 canSave=false;editing=false;doc.fire('close');timer();assert.equal(reloads,0)
 canSave=true;await win.fire('pageshow');await settle();assert.equal(reloads,1);assert.equal(saves,2)
 report();sw.fire('controllerchange');assert.equal(reloads,1)
 watch(env);await settle();assert.equal(reloads,1)
 watch({...env,version:next});await settle();assert.equal(reloads,1);assert.equal(session.size,0)
 console.log('PASS: launch, resume, offline, reconnect, delayed notes, no reload loop')
}
async function installTest(){
 const self=emitter(),scope='https://unit.invalid/',shell=new Map(),messages=[]
 self.registration={scope};self.clients={claim:async()=>{},matchAll:async()=>[{postMessage:x=>messages.push(x)}]}
 let skipped=0,login=false
 self.skipWaiting=async()=>skipped++
 const original=JSON.stringify([{id:1,title:'保留研讀',song:['x','y','z','w'],extra:{legacy:true}}],null,2)
 const stored=['study-genesis-pinned-1','study-recent-1'].map((name,i)=>{
  const key=new URL(i?'recent.json':'study/genesis.json',scope)
  const values=new Map([[key.href,original],[scope+'study/tablet.jpg','untouched']])
  return {name,key,values,keys:async()=>Array.from(values.keys(),url=>({url})),match:async r=>new Response(values.get(r.url)),put:async(r,v)=>values.set(r.url,await v.text())}
 })
 const caches={open:async name=>stored.find(c=>c.name===name)||({put:async(k,v)=>shell.set(k.href,v)}),keys:async()=>['journal-shell-old','study-genesis-pinned-1','study-recent-1'],delete:async k=>assert.equal(k,'journal-shell-old')}
 const fetch=async url=>{
  assert.notEqual(url.pathname,'/index.html','hosting redirects /index.html')
  let f=url.pathname.slice(1)||'index.html'
  return new Response(login?'<html>Login</html>':fs.readFileSync('docs/'+f),{headers:{'Content-Type':login||f==='index.html'?'text/html':'text/plain'}})
 }
 vm.runInNewContext(fs.readFileSync('docs/sw.js','utf8'),{self,caches,fetch,URL,Response})
 function lifecycle(name){return new Promise((r,j)=>self.fire(name,{waitUntil:p=>p.then(r,j)}))}
 login=true;await assert.rejects(lifecycle('install'));assert.equal(skipped,0)
 login=false;await lifecycle('install');assert.equal(skipped,1);assert(shell.has(scope+'updates.js'))
 await lifecycle('activate');assert.equal(messages[0].version,version)
 for(const {key,values} of stored){
  assert.equal(values.get(key.href),original,'activation must preserve offline reading bytes')
  assert.equal(values.get(scope+'study/tablet.jpg'),'untouched')
 }
 console.log('PASS: invalid response rejected, complete shell installed, recent and pinned preserved')
}
test().then(installTest).catch(e=>{console.error(e);process.exitCode=1})

// Exercise the real reader hooks, including a foreground return with a modal open.
{
 const sw=emitter(),session=new Map(),doc=emitter(),dialog={open:true,addEventListener(){}}
 const all=[{open:true},{open:false},{open:true}]
 const win={...emitter(),sessionStorage:session,setTimeout(){},clearTimeout(){}}
 session.getItem=session.get;session.setItem=session.set;session.removeItem=session.delete
 const node={addEventListener(){}}
 doc.querySelector=s=>s==='dialog'?dialog:s.startsWith('meta')?{content:version}:['main','nav','header','#symbols'].includes(s)?node:null
 doc.querySelectorAll=s=>s==='main details'?all:[]
 let n=0,scroll=0
 const context=vm.createContext({window:win,document:doc,navigator:{serviceWorker:sw},sessionStorage:session,
  location:{hash:'#journey',reload(){n++}},localStorage:{getItem(){return null},setItem(){}},scrollY:278,scrollTo:(x,y)=>scroll=y,console,clearTimeout})
 sw.controller={postMessage(){}}
 sw.register=async()=>({update:async()=>{}})
 for(const f of ['art','plan','route','cloud','updates','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),context)
 vm.runInContext("loaded=true;page='journey';mode=2;const hooks=watchForRelease()",context)
 sw.fire('message',{source:sw.controller,data:{type:'journal:version',version:next}})
 assert.equal(n,0)
 dialog.open=false;vm.runInContext("hooks.apply()",context)
 assert.equal(n,1)
 all.forEach(item=>item.open=false)
 assert.equal(vm.runInContext("mode=0;draw=()=>{};afterRelease();mode",context),2)
 assert.equal(scroll,278)
 assert.deepEqual(all.map(x=>x.open),[true,false,true])
 console.log('PASS: journal hooks, modal guard, auto-reload, tab, scroll and folds restored')
}
