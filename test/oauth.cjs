const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs')
const crypto=require('node:crypto')
const src=fs.readFileSync('docs/cloud.js','utf8')
let redirect,cleaned,storage=new Map()
const location={origin:'https://study.cingaryee.com',assign:s=>redirect=new URL(s)}
const ctx={window:{location},location,crypto,TextEncoder,URLSearchParams,btoa,history:{replaceState(...args){cleaned=args[2]}},
sessionStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}}
async function test(){
 await vm.runInNewContext(src+';startLogin()',ctx)
 const get=k=>redirect.searchParams.get(k),saved=JSON.parse(storage.get('journal:login'))
 assert.equal(redirect.origin,'https://accounts.google.com')
 assert.equal(get('redirect_uri'),location.origin+'/')
 assert.equal(get('access_type'),'offline')
 assert.equal(get('scope'),'https://www.googleapis.com/auth/drive.appdata')
 assert.equal(get('code_challenge'),crypto.createHash('sha256').update(saved.verifier).digest('base64url'))
 assert.equal(get('state'),saved.state)
 const result=state=>{location.search='?code=sample&state='+state;return vm.runInNewContext(src+';loginResult',{...ctx})}
 const valid=result(saved.state)
 assert.equal(valid.verifier,saved.verifier);assert.equal(cleaned,'/')
 assert.equal(result(saved.state),null)
 storage.set('journal:login',JSON.stringify(saved));assert.equal(result('foreign'),null)
 storage.set('journal:login',JSON.stringify({...saved,time:Date.now()-3600000}));assert.equal(result(saved.state),null)
 console.log('PASS: PKCE, scoped offline consent, valid callback, URL cleanup, rejects replay, foreign state and expired login')
}
test().catch(e=>{console.error(e);process.exitCode=1})
