const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
let files=[],remote,fail=false,writes=[],expired=false
const mock={location:{origin:'https://study.cingaryee.com'},addEventListener(){},querySelector(){return {addEventListener(){}}},querySelectorAll(){return []}}
const ctx=vm.createContext({window:mock,document:mock,history:{},localStorage:{getItem(){},setItem(){}},setTimeout,clearTimeout,crypto:require('node:crypto'),fetch:async(url,opt)=>{
 assert.equal(opt.headers.Authorization,'Bearer mock')
 const result=data=>({ok:true,json:async()=>data})
 if(expired)return {ok:false,status:401}
 if(url.includes('spaces=appDataFolder'))return result({files})
 if(url.includes('alt=media'))return fail?{ok:false,status:503}:result(remote)
 writes.push(opt)
 files=[{id:'abc',modifiedTime:String(writes.length)}]
 return result(files[0])
}})
for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
const run=s=>vm.runInContext(s,ctx)
const action=a=>run("cloudAction('"+a+"')")
async function test(){
 run("modal=close=settings=update=warning=()=>{};bearer='mock';state.notes[1]={lines:['本機','','','']}")
 assert.match(run('cloudPanel()'),/連接 Google/)
 await action('connect')
 assert.equal(writes.length,0)
 assert.match(run('cloudPanel()'),/查看合併/)
 await action('review')
 await action('cloudMerge')
 assert.equal(writes[0].method,'POST')
 assert.match(writes[0].body,/appDataFolder/)
 remote=run('JSON.parse(JSON.stringify(state))')
 remote.notes[1].lines[0]='另一部裝置'
 files[0].modifiedTime='changed'
 fail=true
 await action('sync')
 assert.equal(run('cloudStamp'),'1')
 fail=false
 await action('sync')
 assert.equal(writes.length,1)
 assert.equal(run('blocked'),true)
 await action('cloudMerge')
 assert.equal(writes[1].method,'PATCH')
 assert.match(writes[1].body,/本機.*另一部裝置/)
 expired=true
 await action('sync')
 assert.equal(run('bearer'),'')
 assert.equal(run('linked'),false)
 assert.equal(writes.length,2)
 console.log('PASS: Drive consent, create, failed read, retry, conflict, merge and expiry')
}
test().catch(err=>{console.error(err);process.exitCode=1})
