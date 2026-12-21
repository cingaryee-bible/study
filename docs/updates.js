'use strict'
function watchJournalUpdates(env){
 const {win,doc,worker,version,ready,canLeave,prepare,reload,session,probe}=env
 let registration,checking,requested=false,changing=false,retry,sequence=0
 const lock='journal:reload-target'
 function apply(){
  if(!requested||changing||doc.hidden||!ready())return
  if(!canLeave()){
   win.clearTimeout(retry)
   retry=win.setTimeout(apply,1200)
   return
  }
  try{
   const last=JSON.parse(session.getItem(lock)||'null')
   if(last?.version===requested&&Date.now()-last.time<60000)return
   if(!prepare())return
   session.setItem(lock,JSON.stringify({version:requested,time:Date.now()}))
  }catch{return}
  changing=true
  reload()
 }
 function accept(candidate){
  if(!/^[0-9a-f]{16}$/.test(candidate)||changing)return
  if(candidate===version){
   requested=false
   try{if(JSON.parse(session.getItem(lock)||'null')?.version===candidate)session.removeItem(lock)}catch{}
   return
  }
  requested=candidate
  apply()
 }
 function ask(){
  const controller=worker?.controller
  if(!controller)return
  try{controller.postMessage({type:'journal:version?'})}catch{}
 }
 async function check(){
  if(doc.hidden||changing)return
  if(checking)return checking
  const id=++sequence
  checking=(async()=>{
   try{
    if(!worker)throw Error('no-sw')
    if(!registration)registration=await worker.register('./sw.js',{updateViaCache:'none'})
    if(!registration.installing&&!registration.waiting)await registration.update()
    if(!registration.installing&&!registration.waiting)ask()
   }catch{
    if(!worker?.controller){
     try{const candidate=await probe();if(id===sequence&&!worker?.controller)accept(candidate)}catch{}
    }else ask()
   }
  })().finally(()=>{checking=null})
  return checking
 }
 worker?.addEventListener('controllerchange',ask)
 worker?.addEventListener('message',e=>{
  if(e.source===worker.controller&&e.data?.type==='journal:version')accept(e.data.version)
 })
 win.addEventListener('pageshow',()=>{apply();check()})
 win.addEventListener('online',check)
 doc.addEventListener('visibilitychange',()=>{if(!doc.hidden){apply();check()}})
 doc.addEventListener('close',()=>win.setTimeout(apply,0),true)
 doc.addEventListener('focusout',()=>win.setTimeout(apply,0),true)
 check()
 return {check,apply}
}
