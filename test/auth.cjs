const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const {webcrypto}=require('node:crypto')
const source=fs.readFileSync('worker/index.mjs','utf8')
const records=new Map()
const storage={get:k=>records.get(k),put:(k,v)=>records.set(k,v),delete:k=>records.delete(k),getAlarm(){},setAlarm(){},list:()=>records}
let account
const env={GOOGLE_SECRET:'mock',ACCOUNTS:{getByName:()=>account}}
async function fetch(url,options){
 if(url.includes('/about?'))return Response.json({user:{permissionId:'test-id'}})
 assert.equal(url,'https://oauth2.googleapis.com/token')
 assert.equal(options.body.get('client_secret'),'mock')
 if(options.body.has('code'))assert.equal(options.body.get('redirect_uri'),'https://study.cingaryee.com/')
 else assert.equal(options.body.get('refresh_token'),'my-private-refresh-token')
 return Response.json({access_token:'token',refresh_token:'my-private-refresh-token',expires_in:3600,scope:'https://www.googleapis.com/auth/drive.appdata'})
}
const api=vm.runInNewContext(source.replace(/^import .*$/m,'').replace('export class','class').replace('export default {','const worker={')+';({worker,JournalAccount})',
 {TextEncoder,TextDecoder,URL,URLSearchParams,Response,AbortSignal,crypto:webcrypto,fetch,DurableObject:class{constructor(ctx,env){this.ctx=ctx;this.env=env}}})
account=new api.JournalAccount({storage},env)
const call=(op,data,origin='https://study.cingaryee.com')=>{
 const body=JSON.stringify(data)
 const headers={'Origin':origin,'Content-Type':'application/json','Content-Length':String(body.length),'X-Journal':'1'}
 return api.worker.fetch(new Request('https://worker.test/'+op,{method:'POST',body,headers}),env)
}
async function test(){
 assert.equal((await call('connect',{},'https://example.org')).status,403)
 const login=async()=>await (await call('connect',{code:'abc',verifier:'v'.repeat(43)})).json()
 const a=await login(),b=await login()
 assert(a.ticket&&a.ticket!==b.ticket)
 assert(!JSON.stringify(a).includes('my-private-refresh-token'))
 assert(!JSON.stringify([...records]).includes(a.ticket))
 assert.equal((await call('refresh',a)).status,403)
 for(const t of [a,b])assert.equal((await call('confirm',t)).status,200)
 const lease=await (await call('lock',a)).json()
 assert(lease.lock);assert.equal((await call('lock',b)).status,409)
 await call('release',{...b,...lease});assert.equal((await call('lock',b)).status,409)
 await call('release',{...a,...lease});assert.equal((await call('lock',b)).status,200)
 assert.equal((await (await call('refresh',a)).json()).access,'token')
 await call('logout',a);assert.equal((await call('refresh',a)).status,401)
 assert.equal((await call('refresh',b)).status,200)
 console.log('PASS: origin checks, encrypted sessions, consent, account-level write lock, refresh and per-device logout')
}
test().catch(e=>{console.error(e);process.exitCode=1})
