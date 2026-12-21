window.GOOGLE_CLIENT_ID=window.location?.origin==="https://study.cingaryee.com"?"458060436378-33045e48rq1u25hcqit8hgle4sekodb8.apps.googleusercontent.com":""
// Set the public OAuth client ID of the deployed origin only. Tokens never go to disk.
let sessionNumber=0
let bearer='',cloudFile='',cloudStamp='',linked=false,blocked=false,writing=false,waiting=false,cloudTimer,cloudData,client,cloudLabel=''
function cloudPanel(){
 if(!window.GOOGLE_CLIENT_ID)return '<h3>Google 同步</h3>'+txt('請在 <a href="https://study.cingaryee.com/">正式網站</a> 連接 Google。')
 if(blocked)return txt('等待確認，尚未上傳。')+pair(btn('disconnect','停止同步','btn'),btn('review','查看合併','primary'))
 return '<h3>Google 雲端同步</h3>'+txt(cloudLabel||'只讀取手帳專屬的 Google Drive 備份。確認合併後，進度、筆記及禱告會自動同步。重新開啟網頁後請再次連接。')+(linked?pair(btn('sync','立即同步','primary'),btn('disconnect','停止同步','btn')):btn('google','連接 Google','primary wide'))
}
const drive='https://www.googleapis.com/drive/v3/files'
async function request(url,opt={}){
 const session=sessionNumber
 const res=await fetch(url,{...opt,headers:{...opt.headers,Authorization:'Bearer '+bearer}})
 if(!res.ok)throw Error(String(res.status))
 const data=await res.json()
 if(session!==sessionNumber)throw Error('cancelled')
 return data
}
function cloudQueue(){if(!linked||blocked)return;clearTimeout(cloudTimer);cloudTimer=setTimeout(()=>{cloudTimer=null;cloudAction('sync')},2000)}
function disconnect(reason){
 sessionNumber++;waiting=false;bearer='';cloudFile='';cloudStamp='';linked=false;blocked=false;cloudData=null;cloudLabel=reason;clearTimeout(cloudTimer);cloudTimer=null
}
async function readCloud(first){
 const list=await request(drive+'?spaces=appDataFolder&fields=nextPageToken,files(id,modifiedTime)&q='+encodeURIComponent("name='journal-v1.json' and trashed=false"))
 if(list.nextPageToken||list.files.length>1)throw Error('multiple')
 const f=list.files[0]
 if(!first&&cloudFile&&!f)throw Error('removed')
 if(first||f&&(f.id!==cloudFile||f.modifiedTime!==cloudStamp)){
 cloudData=f?validate(await request(drive+'/'+f.id+'?alt=media')):null
 cloudFile=f?.id||'';cloudStamp=f?.modifiedTime||''
 blocked=true
 modal('合併到 Google 雲端？',txt((cloudData?'雲端已有 '+Object.keys(cloudData.done).length+' 篇進度，將保留兩邊的筆記及完成紀錄。':'將建立新的雲端備份。')+'包括你的私人筆記及禱告。未確認前不會上傳。','gap')+pair(btn('disconnect','保留本機','btn'),btn('cloudMerge','確認合併','primary')))
 return false
 }
 return true
}
async function upload(){
 const payload=JSON.stringify({...state,pinned:false,reading:false})
 let f
 if(cloudFile)f=await request('https://www.googleapis.com/upload/drive/v3/files/'+cloudFile+'?uploadType=media&fields=id,modifiedTime',{method:'PATCH',headers:{'Content-Type':'application/json'},body:payload})
 else{
 const b='journal-'+crypto.randomUUID()
 const body=['--'+b,'Content-Type: application/json; charset=UTF-8','',JSON.stringify({name:'journal-v1.json',parents:['appDataFolder']}),'--'+b,'Content-Type: application/json','',payload,'--'+b+'--',''].join('\r\n')
 f=await request('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,modifiedTime',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body})
 }
 cloudFile=f.id;cloudStamp=f.modifiedTime;linked=true;cloudData=null;cloudLabel='已同步 · '+new Date().toLocaleTimeString('zh-HK');warning('')
}
async function cloudAction(a){
 if(a==='disconnect'){disconnect('已停止同步，本機紀錄保留。');settings();return}
 if(a==='google'){
 if(writing)return
 if(!window.GOOGLE_CLIENT_ID)return
 if(!window.google?.accounts){const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=()=>modal('連接 Google',btn('google','選擇帳戶','primary wide'));s.onerror=()=>modal('未能連線',txt('請檢查網絡，稍後再試。'));document.head.append(s);return}
 client=google.accounts.oauth2.initTokenClient({client_id:window.GOOGLE_CLIENT_ID,scope:'https://www.googleapis.com/auth/drive.appdata',include_granted_scopes:false,
 error_callback:()=>{disconnect('未完成登入，請允許彈出視窗後重試。');settings()},
 callback:x=>{
 if(x.access_token&&google.accounts.oauth2.hasGrantedAllScopes(x,'https://www.googleapis.com/auth/drive.appdata')){
 disconnect('');bearer=x.access_token;cloudAction('connect')
 }else{disconnect('未取得手帳同步權限，本機紀錄保留。');settings()}
 }})
 client.requestAccessToken({prompt:'select_account'});return
 }
 if(!bearer||a==='sync'&&!linked||a==='cloudMerge'&&!blocked)return
 if(writing){waiting=true;return}
 const session=sessionNumber
 writing=true
 try{
 if(a==='connect'||a==='review'){await readCloud(true);return}
 if(a==='cloudMerge'){if(cloudData&&!merge(cloudData))return;blocked=false;linked=true;close();update()}
 if(!blocked&&await readCloud(false)){await upload();if(dialog.open&&$('#file'))settings()}
 }catch(e){
 if(session!==sessionNumber)return
 const msg={'401':'授權已到期，請重新連接 Google。','403':'未能存取手帳資料夾，請重新授權。',multiple:'雲端有多份備份，已停止同步以免覆蓋。',removed:'雲端備份已移除，請重新連接。'}[e.message]
 if(msg||!linked)disconnect(msg||'讀取備份失敗，請稍後重新連接。')
 else cloudLabel='尚未同步，請檢查網絡後重試。'
 if(dialog.open&&$('#file'))settings()
 warning('雲端同步尚未完成，請保留本機資料，連線後再試。')
 }finally{writing=false;if(waiting){waiting=false;cloudQueue()}}
}
window.addEventListener('online',cloudQueue)
