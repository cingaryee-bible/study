import { DurableObject } from 'cloudflare:workers'
const site='https://study.cingaryee.com'
const client='458060436378-33045e48rq1u25hcqit8hgle4sekodb8.apps.googleusercontent.com'
const scope='https://www.googleapis.com/auth/drive.appdata'
const utf=new TextEncoder()
const hex=a=>Array.from(new Uint8Array(a),b=>b.toString(16).padStart(2,'0')).join('')
const hash=async s=>hex(await crypto.subtle.digest('SHA-256',utf.encode(s)))
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)))
const valid=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s)
const ttl=180*86400000
async function google(env,params){
 const res=await fetch('https://oauth2.googleapis.com/token',{method:'POST',redirect:'manual',
  body:new URLSearchParams({client_id:client,client_secret:env.GOOGLE_SECRET,...params}),signal:AbortSignal.timeout(12000)})
 const t=await res.json().catch(()=>({error:'non_json'}))
 if(!res.ok)return {status:({invalid_grant:401,invalid_request:400,invalid_client:503,redirect_uri_mismatch:422,non_json:504})[t.error]||502}
 if(!t.access_token||!t.expires_in||t.scope&&t.scope!==scope)return {status:403}
 return t
}
const access=t=>({access:t.access_token,seconds:t.expires_in})
// A different random ticket per device. Only its digest and the sealed
// refresh token are stored here. The key is derived from the presented ticket.
async function sealKey(ticket){
 const bytes=await crypto.subtle.digest('SHA-256',utf.encode('journal-key:'+ticket))
 return crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['encrypt','decrypt'])
}
export class JournalAccount extends DurableObject{
 async add(token){
  const ticket=random(),id=await hash(ticket),iv=crypto.getRandomValues(new Uint8Array(12))
  const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},await sealKey(ticket),utf.encode(token))
  await this.ctx.storage.put('device:'+id,{iv,data,expires:Date.now()+900000})
  const alarm=await this.ctx.storage.getAlarm()
  if(!alarm||alarm>Date.now()+900000)await this.ctx.storage.setAlarm(Date.now()+900000)
  return ticket
 }
 async alarm(){
  const store=this.ctx.storage
  let next=Infinity
  for(const [k,v] of await store.list({prefix:'device:'})){
   if(v.expires<=Date.now())await store.delete(k)
   else next=Math.min(next,v.expires)
  }
  if(isFinite(next))await store.setAlarm(next)
 }
 async action(op,ticket,lock){
  const store=this.ctx.storage,id=await hash(ticket),key='device:'+id
  const s=await store.get(key)
  if(!s||s.expires<=Date.now())return {status:401}
  if(op==='logout'){await store.delete(key);return {ok:true}}
  if(op==='confirm'){
   await store.put(key,{...s,active:true,expires:Date.now()+ttl})
   return {ok:true}
  }
  if(!s.active)return {status:403}
  if(op==='refresh'){
   const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:s.iv},await sealKey(ticket),s.data)
   const t=await google(this.env,{grant_type:'refresh_token',refresh_token:new TextDecoder().decode(raw)})
   if(t.status===401)await store.delete(key)
   if(t.status)return t
   if(!await store.get(key))return {status:401}
   if(t.refresh_token){
    s.iv=crypto.getRandomValues(new Uint8Array(12))
    s.data=await crypto.subtle.encrypt({name:'AES-GCM',iv:s.iv},await sealKey(ticket),utf.encode(t.refresh_token))
   }
   if(!await store.get(key))return {status:401}
   await store.put(key,{...s,expires:Date.now()+ttl})
   return access(t)
  }
  // Only serialise writes. Read-only checks go directly to Google Drive.
  const lease=await store.get('lease')
  if(op==='release'){
   if(lease?.id===id&&lease.lock===lock)await store.delete('lease')
   return {ok:true}
  }
  if(lease&&lease.until>Date.now())return {status:409}
  const nonce=random()
  await store.put('lease',{id,lock:nonce,until:Date.now()+45000})
  return {lock:nonce}
 }
}
async function handle(op,b,env){
 if(op==='connect'){
  if(typeof b.code!=='string'||!b.code||typeof b.verifier!=='string'||!/^[\w.~-]{43,128}$/.test(b.verifier))return {status:400}
  const t=await google(env,{grant_type:'authorization_code',redirect_uri:site+'/',code:b.code,code_verifier:b.verifier})
  if(t.status)return t
  if(t.scope!==scope||!t.refresh_token)return {status:403}
  const about=await fetch('https://www.googleapis.com/drive/v3/about?fields=user(permissionId)',{
   headers:{Authorization:'Bearer '+t.access_token},signal:AbortSignal.timeout(10000)})
  if(!about.ok)return {status:502}
  const uid=(await about.json()).user?.permissionId
  if(!uid)return {status:502}
  const account=await hash('journal:'+uid)
  const ticket=await env.ACCOUNTS.getByName(account).add(t.refresh_token)
  return {...access(t),account,ticket}
 }
 if(!valid(b.account)||!valid(b.ticket))return {status:400}
 return env.ACCOUNTS.getByName(b.account).action(op,b.ticket,b.lock)
}
export default {
 async fetch(req,env){
  const op=new URL(req.url).pathname.slice(1)
  const headers={'Access-Control-Allow-Origin':site,'Access-Control-Allow-Methods':'POST',
   'Access-Control-Allow-Headers':'Content-Type, X-Journal','Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff'}
  const fail=status=>Response.json({error:true},{status,headers})
  if(req.headers.get('Origin')!==site)return fail(403)
  if(!['connect','refresh','confirm','logout','lock','release'].includes(op))return fail(404)
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
  if(req.method!=='POST'||req.headers.get('X-Journal')!=='1'||req.headers.get('Content-Type')!=='application/json')return fail(400)
  if(!env.GOOGLE_SECRET)return fail(503)
  if(!(Number(req.headers.get('Content-Length'))>0&&Number(req.headers.get('Content-Length'))<=8192))return fail(413)
  try{
   const result=await handle(op,await req.json(),env)
   return result.status?fail(result.status):Response.json(result,{headers})
  }catch{return fail(500)}
 }
}
