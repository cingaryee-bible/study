window.GOOGLE_CLIENT_ID=window.location?.origin==="https://study.cingaryee.com"?"458060436378-33045e48rq1u25hcqit8hgle4sekodb8.apps.googleusercontent.com":""
const drive='https://www.googleapis.com/drive/v3/files'
const journalAuth='https://study-journal-auth.cingaryee.workers.dev/'
const deviceKey='journal:linked-device', loginKey='journal:login'
let bearer='',expires=0,device=null,cloudFile='',cloudStamp='',baseline=null
let linked=false,blocked=false,writing=false,waiting=false,cloudTimer,cloudData,cloudLabel='',sessionNumber=0
let loginResult=null,delayedRead=false
if(window.GOOGLE_CLIENT_ID&&window.location.search){
 const params=new URLSearchParams(window.location.search)
 if(params.has('code')||params.has('error')){
  history.replaceState(null,'','/')
  try{
   const pending=JSON.parse(sessionStorage.getItem(loginKey))
   sessionStorage.removeItem(loginKey)
   if(pending&&pending.state===params.get('state')&&Date.now()-pending.time<900000&&params.get('code')){
    loginResult={code:params.get('code'),verifier:pending.verifier}
   }
  }catch{}
  if(!loginResult)cloudLabel='未完成連接，本機資料已保留。'
 }
}
async function startLogin(){
 const url64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
 const verifier=url64(crypto.getRandomValues(new Uint8Array(32))),nonce=crypto.randomUUID()
 const challenge=url64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)))
 sessionStorage.setItem(loginKey,JSON.stringify({verifier,state:nonce,time:Date.now()}))
 location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({
  client_id:window.GOOGLE_CLIENT_ID,redirect_uri:location.origin+'/',scope:'https://www.googleapis.com/auth/drive.appdata',
  response_type:'code',access_type:'offline',prompt:'consent select_account',state:nonce,code_challenge:challenge,code_challenge_method:'S256'
 }))
}
let checkingAccount=false,syncPaused=false
function accountStatus(){
 if(blocked)return ['pending','待確認','尚未合併']
 if(checkingAccount)return ['checking','連接中','']
 if(!linked)return ['guest','訪客','']
 if(syncPaused||window.navigator?.onLine===false)return ['paused','已登入','同步暫停']
 return ['signed','已登入','']
}
function paintAccount(){
 const button=head?.querySelector?.('.account')
 if(!button)return
 const [kind,label,detail]=accountStatus()
 if(button.getAttribute?.('data-status')===kind)return
 button.setAttribute('data-status',kind)
 button.setAttribute('aria-label',[label,detail,'設定及備份'].filter(Boolean).join('，'))
 button.innerHTML='<span class="identity '+kind+'"><span class="avatar">'+icon('user')+'</span><span>'+label+(detail?'<small>'+detail+'</small>':'')+'</span></span>'
}
function cloudPanel(){
 if(!window.GOOGLE_CLIENT_ID)return '<h3>Google 同步</h3>'+txt('請在 <a href="https://study.cingaryee.com/">正式網站</a> 連接 Google。')
 if(blocked)return txt('等待確認，尚未上傳。')+pair(btn('disconnect','取消連接','btn'),btn('review','查看合併','primary'))
 const detail=linked?'已在此瀏覽器啟用自動同步。':'首次連接並確認合併後，這個瀏覽器會記住連線。重開手帳時，讀經進度、筆記及禱告會自動同步至 Google Drive 專屬資料夾。請只在私人裝置上啟用。'
 return '<h3>Google 雲端同步</h3>'+txt(detail)+(cloudLabel?txt(cloudLabel,'accent'):'')+(linked?pair(btn('sync','立即同步','primary'),btn('disconnect','登出並停止同步','btn')):btn('google','連接 Google','primary wide'))
}
function refreshPanel(){
 paintAccount()
 const box=dialog.open&&$('#cloud-panel')
 if(box)box.innerHTML=cloudPanel()
}
async function auth(op,credentials){
 const res=await fetch(journalAuth+op,{method:'POST',headers:{'Content-Type':'application/json','X-Journal':'1'},
  referrerPolicy:'no-referrer',credentials:'omit',redirect:'error',cache:'no-store',body:JSON.stringify(credentials),signal:AbortSignal.timeout(26000)})
 if(!res.ok)throw Error(String(res.status))
 return res.json()
}
function checkSession(n){
 if(n!==sessionNumber||linked&&localStorage.getItem(deviceKey)!==device?.localId)throw Error('cancelled')
}
function setAccess(t){bearer=t.access;expires=Date.now()+(t.seconds-90)*1000}
function credentials(){return {ticket:device.ticket,account:device.account}}
async function request(url,opt={},retry=true){
 const n=sessionNumber
 if(!bearer||Date.now()>=expires){
  const t=await auth('refresh',credentials())
  checkSession(n);setAccess(t)
 }
 checkSession(n)
 const res=await fetch(url,{...opt,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000),headers:{...opt.headers,Authorization:'Bearer '+bearer}})
 checkSession(n)
 if(res.status===401&&retry&&linked){bearer='';return request(url,opt,false)}
 if(!res.ok)throw Error(String(res.status))
 const data=await res.json()
 checkSession(n);return data
}
// The device ticket never enters a journal export, localStorage or Drive.
function deviceStore(op,id,value){
 return new Promise((resolve,reject)=>{
  const open=indexedDB.open('journal-sync',1)
  open.onupgradeneeded=()=>open.result.createObjectStore('records')
  open.onerror=()=>reject(open.error)
  open.onsuccess=()=>{
   const db=open.result,tx=db.transaction('records',op==='get'?'readonly':'readwrite'),store=tx.objectStore('records')
   const r=op==='put'?store.put(value,id):store[op](id)
   tx.oncomplete=()=>{db.close();resolve(r.result)}
   tx.onabort=()=>{db.close();reject(tx.error)}
  }
 })
}
async function remember(){
 const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(device.ticket))
 await deviceStore('put',device.localId,{key,data,iv,account:device.account})
}
async function restoreDevice(localId){
 const row=await deviceStore('get',localId)
 if(!row)throw Error('missing')
 const ticket=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:row.iv},row.key,row.data))
 return {localId,ticket,account:row.account}
}
function forget(reason,remove=true){
 const prior=device
 checkingAccount=false;syncPaused=false
 sessionNumber++;clearTimeout(cloudTimer);cloudTimer=null;waiting=false;delayedRead=false
 bearer='';expires=0;device=null;cloudFile='';cloudStamp='';baseline=null;linked=false;blocked=false;cloudData=null;cloudLabel=reason
 if(prior&&remove){
  try{if(localStorage.getItem(deviceKey)===prior.localId)localStorage.removeItem(deviceKey)}catch{}
  for(const id of [prior.localId,'base:'+prior.localId])deviceStore('delete',id).catch(()=>{})
  auth('logout',{account:prior.account,ticket:prior.ticket}).catch(()=>{})
 }
 refreshPanel()
}
function cloudQueue(delay=1800){
 if(!linked||blocked)return
 clearTimeout(cloudTimer)
 cloudTimer=setTimeout(()=>{cloudTimer=null;cloudAction('sync')},delay)
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
function journalCopy(v){
 const o=validate(v)
 o.prizes.sort((a,b)=>a-b);o.medals.sort((a,b)=>a-b)
 return o
}
function combine(base,here,there){
 const out=journalCopy(here)
 const choose=(a,l,r)=>same(l,a)?r:l
 for(const prop of ['done','stars']){
  for(const id of new Set([...Object.keys(here[prop]),...Object.keys(there[prop])])){
   const value=choose(base[prop][id],here[prop][id],there[prop][id])
   if(value)out[prop][id]=value
   else delete out[prop][id]
  }
 }
 for(const id of new Set([...Object.keys(here.notes),...Object.keys(there.notes)])){
  const a=base.notes[id],l=here.notes[id],r=there.notes[id]
  if(!l||!r||same(l,a)||same(r,a)){
   const value=choose(a,l,r)
   if(value)out.notes[id]={...value,lines:[...value.lines]}
   else delete out.notes[id]
   continue
  }
  const lines=l.lines.map((s,i)=>{
   const t=r.lines[i],old=a?.lines[i]||''
   if(s===old)return t
   if(s===t||t===old||!t)return s
   if(!s)return t
   return [...new Set([s,t].flatMap(x=>x.split('\n\n〔另一份筆記〕\n')))].join('\n\n〔另一份筆記〕\n')
  })
  out.notes[id]={lines,mode:choose(a?.mode,l.mode,r.mode),time:Math.max(l.time||0,r.time||0)}
 }
 const schedule=v=>[v.start,v.base,v.skip]
 if(same(schedule(here),schedule(base)))[out.start,out.base,out.skip]=schedule(there)
 for(const name of ['prizes','medals'])out[name]=[...new Set([...here[name],...there[name]])].sort((a,b)=>a-b)
 for(const [i,d] of Object.entries(there.collected))if(!out.collected[i]||d<out.collected[i])out.collected[i]=d
 out.history=[...new Set([...choose(base.history,here.history,there.history),...there.history,...here.history])]
 out.last=choose(base.last,here.last,there.last)
 out.font=choose(base.font,here.font,there.font)
 return out
}
// Reconcile shared local storage before a stale tab saves or syncs.
function absorbTab(){
 const raw=localStorage.getItem(key)
 if(!raw||raw===lastSaved||!lastSaved)return false
 const current=JSON.parse(raw),previous=JSON.parse(lastSaved)
 if(current?.v!==1||previous?.v!==1)return false
 const other=journalCopy(current),prev=journalCopy(previous)
 const {reading,pinned,last}=state
 const next=combine(prev,journalCopy(state),other)
 Object.assign(state,next,{reading,pinned})
 if(reading)state.last=last
 lastSaved=raw
 return true
}
async function latest(){
 const list=await request(drive+'?spaces=appDataFolder&fields=nextPageToken,files(id,version,modifiedTime)&q='+encodeURIComponent("name='journal-v1.json' and trashed=false"))
 if(list.nextPageToken||list.files.length>1)throw Error('multiple')
 const f=list.files[0]
 return {file:f?.id||'',stamp:f?.version||f?.modifiedTime||''}
}
async function readRemote(first=false){
 const meta=await latest()
 if(!first&&cloudFile&&meta.file!==cloudFile)throw Error('removed')
 if(!first&&baseline&&meta.stamp===cloudStamp&&meta.file===cloudFile)return {...meta,data:baseline}
 const data=meta.file?journalCopy(await request(drive+'/'+encodeURIComponent(meta.file)+'?alt=media')):initial()
 return {...meta,data}
}
async function upload(file,snapshot){
 const payload=JSON.stringify(snapshot)
 const endpoint='https://www.googleapis.com/upload/drive/v3/files'
 const fields='&fields=id,version,modifiedTime'
 if(file)return request(endpoint+'/'+encodeURIComponent(file)+'?uploadType=media'+fields,{method:'PATCH',headers:{'Content-Type':'application/json'},body:payload})
 const b='journal-'+crypto.randomUUID()
 const body=['--'+b,'Content-Type: application/json; charset=UTF-8','',JSON.stringify({name:'journal-v1.json',parents:['appDataFolder']}),'--'+b,'Content-Type: application/json','',payload,'--'+b+'--',''].join('\r\n')
 return request(endpoint+'?uploadType=multipart'+fields,{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body})
}
function editingNote(){return dialog.open&&!!$('#saved')}
function reviewCloud(){
 modal('合併到 Google 雲端？',txt((cloudData.file?'雲端已有 '+Object.keys(cloudData.data.done).length+' 段進度。':'將建立新的雲端備份。')+'確認後會合併兩邊的進度、筆記及私人禱告，並記住這個瀏覽器。日後開啟手帳會自動同步。若兩部裝置同時編輯同一欄，會保留兩份文字。','gap')+pair(btn('disconnect','保留本機','btn'),btn('cloudMerge','確認合併','primary')))
}
async function syncDrive(n){
 const remote=await readRemote()
 checkSession(n)
 absorbTab()
 const local=journalCopy(state)
 if(!same(remote.data,baseline)){
  if(editingNote()){
   delayedRead=true;cloudLabel='完成編輯後會合併另一裝置的更新。';return
  }
  const merged=combine(baseline||initial(),local,remote.data)
  if(!same(merged,local)){
   const {reading,pinned,last}=state
   Object.assign(state,merged,{reading,pinned})
   if(reading)state.last=last
   unlock()
   if(!save(false))throw Error('storage')
   if(page&&page!=='read'&&!$('#qnotes')?.value&&!$('#search')?.value)update()
  }
 }
 const snapshot=journalCopy(state)
 if(state.reading&&remote.file)snapshot.last=remote.data.last
 let {file,stamp}=remote
 if(!file||!same(snapshot,remote.data)){
  const creds=credentials(),started=Date.now()
  const lease=await auth('lock',creds)
  try{
   checkSession(n)
   const current=await latest()
   if(current.file!==file||current.stamp!==stamp||Date.now()-started>20000)throw Error('409')
   const f=await upload(file,snapshot)
   checkSession(n)
   file=f.id;stamp=f.version||f.modifiedTime
  }finally{auth('release',{...creds,lock:lease.lock}).catch(()=>{})}
 }
 checkSession(n)
 if(file!==cloudFile||stamp!==cloudStamp||!same(baseline,snapshot)){
  await deviceStore('put','base:'+device.localId,{file,stamp,data:snapshot})
  checkSession(n)
  baseline=snapshot;cloudFile=file;cloudStamp=stamp
 }
 syncPaused=false
 cloudLabel='已同步 · '+new Date().toLocaleTimeString('zh-HK')
 if($('#notice')?.textContent?.startsWith('雲端同步'))warning('')
}
async function cloudAction(a){
 if(a==='disconnect'){
  forget('已登出，本機紀錄和 Google Drive 備份已保留。');settings();return
 }
 if(!window.GOOGLE_CLIENT_ID)return
 if(writing){if(a==='sync')waiting=true;return}
 if(a==='review'&&blocked)return reviewCloud()
 if(a==='sync'&&(!linked||blocked)||a==='cloudMerge'&&!blocked)return
 const n=sessionNumber
 writing=true
 if(a==='connect'||a==='google'){checkingAccount=true;paintAccount()}
 try{
  if(a==='google'){
   if(localStorage.getItem(deviceKey)){cloudLabel='請重新開啟手帳以恢復此裝置的連線。';return}
   if(!linked&&!blocked&&save(false))await startLogin()
   return
  }
  if(a==='connect'){
   const login=loginResult;loginResult=null
   const t=await auth('connect',login)
   checkSession(n)
   device={localId:crypto.randomUUID(),account:t.account,ticket:t.ticket}
   setAccess(t)
   cloudData=await readRemote(true)
   checkSession(n)
   blocked=true;reviewCloud();return
  }
  if(a==='restore'){
   const localId=localStorage.getItem(deviceKey)
   if(!localId)return
   checkingAccount=true;paintAccount()
   const saved=await restoreDevice(localId)
   const base=await deviceStore('get','base:'+localId)
   checkSession(n)
   if(localId!==localStorage.getItem(deviceKey))return
   if(!base)throw Error('missing')
   device=saved;baseline=base.data;cloudFile=base.file;cloudStamp=base.stamp;linked=true
   cloudLabel='正在同步…';refreshPanel()
  }
  if(a==='cloudMerge'){
   // Bind consent to this device and the reviewed file, even on a slow network.
   if(localStorage.getItem(deviceKey))throw Error('another')
   await auth('confirm',credentials());checkSession(n)
   await remember();checkSession(n)
   baseline=initial();cloudFile=cloudData.file;cloudStamp=''
   await deviceStore('put','base:'+device.localId,{file:cloudFile,stamp:'',data:baseline})
   checkSession(n)
   localStorage.setItem(deviceKey,device.localId)
   linked=true;blocked=false;cloudData=null
   close();cloudLabel='正在同步…'
  }
  if(linked){
   await syncDrive(n)
   if(a==='cloudMerge'&&linked)toast('已連接 Google，日後會自動同步')
  }
 }catch(e){
  if(n!==sessionNumber||e.message==='cancelled')return
  if(e.message==='409'){cloudLabel='另一部裝置正在同步，稍後自動重試。';cloudQueue(3000);return}
  const issue={'401':'授權已到期，請重新連接 Google。','403':'未取得手帳同步權限，請重新連接 Google。',multiple:'雲端有多份備份，已停止同步以免覆蓋。',removed:'雲端備份已移除或更換，請重新連接。',missing:'未能恢復連線，請重新連接 Google。',another:'另一個分頁已連接，請重新開啟手帳。'}[e.message]
  if(issue||!linked){
   const msg=issue||'未能連接 Google，請稍後重試。本機資料已保留。'
   if(e.message==='missing'&&a==='restore')localStorage.removeItem(deviceKey)
   forget(msg);warning('雲端同步暫停。'+msg)
   if(a==='connect'||a==='cloudMerge'||a==='google')settings()
  }else{
   syncPaused=true;cloudLabel='尚未同步，連線後會自動重試。'
   if(e.message!=='storage')warning('雲端同步未完成，本機紀錄已保留，稍後會自動重試。')
  }
 }finally{
  checkingAccount=false;writing=false;refreshPanel()
  if(waiting){waiting=false;cloudQueue()}
 }
}
function beginCloud(){
 if(!window.GOOGLE_CLIENT_ID||localReadFailed)return
 dialog.addEventListener('close',()=>{if(delayedRead){delayedRead=false;cloudQueue(0)}})
 window.addEventListener('offline',()=>{if(linked){syncPaused=true;paintAccount()}})
 window.addEventListener('online',()=>cloudQueue(0))
 window.addEventListener('pageshow',()=>cloudQueue(0))
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)cloudQueue(0)})
 window.addEventListener('storage',e=>{
  if(e.key===key&&e.newValue&&!editingNote()){
   try{if(absorbTab()&&page&&page!=='read'&&!dialog.open&&!$('#qnotes')?.value&&!$('#search')?.value)update()}catch{}
  }
  if(e.key===deviceKey&&e.newValue&&!device&&!writing){
   cloudAction('restore')
   return
  }
  if((e.key===deviceKey||e.key===null)&&device&&e.newValue!==device.localId){
   forget('連線已在其他分頁變更。請重新開啟手帳。',false)
  }
 })
 setInterval(()=>{if(linked&&!document.hidden&&!writing&&!cloudTimer)cloudAction('sync')},60000)
 if(loginResult)return cloudAction('connect')
 if(cloudLabel)settings()
 return cloudAction('restore')
}
