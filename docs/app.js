'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], main=$('main'),head=$('header'),nav=$('nav'),dialog=$('dialog')
const {items,units,eras}=plan, books=eras.flatMap(e=>e.books),unit=u=>items.filter(l=>l.unit===+u)
// Preserve every legacy Genesis key. Other days occupy a separate key range.
const all=route.days.map(d=>{
 const original=items.find(x=>x.id===d.gen)
 const s=route.segments[d.segment]
 const l={...d,id:d.id,title:d.title||s.title,revision:d.studyFile?d.revision:1,
   readings:d.refs.map(([name,path])=>[d.book+' '+name,path]),...original}
 if(original)Object.assign(original,{day:d.day,no:d.no,gen:d.gen,segment:d.segment,refs:d.refs})
 return l
})
const markItems=all.filter(l=>l.book==='馬可福音')
const jamesItems=all.filter(l=>l.book==='雅各書')
const jamesDone=()=>jamesItems.filter(l=>done(l.id)).length
const isPsalmStudy=l=>l?.book==='詩篇'&&(l.kind==='詩歌研讀'||l.kind==='書卷導論'||l.studyFile==='psalms6'||l.studyFile==='psalms7')
const psalmItems=all.filter(isPsalmStudy)
// Keep the seven earlier groups in their original packs, including saved downloads.
const zionPsalms={slug:'psalms6',name:'詩篇',pack:37,staged:true,
 schedule:all.filter(l=>l.book==='詩篇'&&[57,64,69,72].includes(l.segment)),items:psalmItems.filter(l=>l.studyFile==='psalms6')}
const finalPsalms={slug:'psalms7',name:'詩篇',pack:51,staged:true,
 schedule:all.filter(l=>l.book==='詩篇'&&[75,77,96].includes(l.segment)),items:psalmItems.filter(l=>l.studyFile==='psalms7')}
const finalGroups=()=>[75,77,96].map(i=>[route.segments[i],finalPsalms.items.filter(l=>l.segment===i)]).filter(([,ls])=>ls.length)
const vols=[
 ['exodus','出埃及記','EXO','出',[8,10,12]],
 ['hebrews','希伯來書','HEB','來',[11,14]],
 ['leviticus','利未記','LEV','利',[13,15]],
 ['numbers','民數記','NUM','民',[16,18]],
 ['deuteronomy','申命記','DEU','申',[19,21]],
 ['joshua','約書亞記','JOS','書',[22]],
 ['judges','士師記','JDG','士',[23]],
 ['ruth','路得記','RUT','得',[24]],
 ['matthew','馬太福音','MAT','太',[25,27,31,34]],
 ['samuel1','撒母耳記上','1SA','撒上',[26,28]],
 ['samuel2','撒母耳記下','2SA','撒下',[30,32]],
 ['chronicles1','歷代志上','1CH','代上',[35]],
 ['kings1','列王紀上','1KI','王上',[36,41]],
 ['proverbs','箴言','PRO','箴',[37,39]],
 ['song','雅歌','SNG','歌',[38]],
 ['ecclesiastes','傳道書','ECC','傳',[40]],
 ['job','約伯記','JOB','伯',[42,44]],
 ['kings2','列王紀下','2KI','王下',[45,50]],
 ['amos','阿摩司書','AMO','摩',[46]],
 ['hosea','何西阿書','HOS','何',[47]],
 ['jonah','約拿書','JON','拿',[48]],
 ['isaiah','以賽亞書','ISA','賽',[49,52,63,65],true],
 ['micah','彌迦書','MIC','彌',[51],true],
 ['nahum','那鴻書','NAM','鴻',[51],true],
 ['chronicles2','歷代志下','2CH','代下',[53,55],true],
 ['zephaniah','西番雅書','ZEP','番',[54],true],
 ['habakkuk','哈巴谷書','HAB','哈',[54],true],
 ['jeremiah','耶利米書','JER','耶',[56,58],true],
 ['lamentations','耶利米哀歌','LAM','哀',[59],true],
 ['obadiah','俄巴底亞書','OBA','俄',[59],true],
 ['ezekiel','以西結書','EZK','結',[60,62],true],
 ['daniel','但以理書','DAN','但',[61],true],
 ['ezra','以斯拉記','EZR','拉',[66],true],
 ['haggai','哈該書','HAG','該',[66],true],
 ['zechariah','撒迦利亞書','ZEC','亞',[67],true],
 ['esther','以斯帖記','EST','斯',[68],true],
 ['nehemiah','尼希米記','NEH','尼',[70],true],
 ['joel','約珥書','JOL','珥',[71],true],
 ['malachi','瑪拉基書','MAL','瑪',[71],true],
 ['between','兩約之間','INT','兩約',[73],true],
 ['luke','路加福音','LUK','路',[74,76,78],true],
 ['acts','使徒行傳','ACT','徒',[79,81,88],true],
 ['galatians','加拉太書','GAL','加',[80],true],
 ['thessalonians1','帖撒羅尼迦前書','1TH','帖前',[82],true],
 ['thessalonians2','帖撒羅尼迦後書','2TH','帖後',[82],true],
 ['john','約翰福音','JHN','約',[83,86,90],true],
 ['corinthians1','哥林多前書','1CO','林前',[84],true],
 ['corinthians2','哥林多後書','2CO','林後',[85],true],
 ['romans','羅馬書','ROM','羅',[87],true],
 ['philippians','腓立比書','PHP','腓',[89],true],
 ['philemon','腓利門書','PHM','門',[89],true],
 ['colossians','歌羅西書','COL','西',[91],true],
 ['ephesians','以弗所書','EPH','弗',[91],true],
 ['timothy1','提摩太前書','1TI','提前',[92],true],
 ['titus','提多書','TIT','多',[92],true],
 ['timothy2','提摩太後書','2TI','提後',[92],true],
 ['peter1','彼得前書','1PE','彼前',[93],true],
 ['peter2','彼得後書','2PE','彼後',[93],true],
 ['jude','猶大書','JUD','猶',[93],true],
 ['john1','約翰一書','1JN','約一',[94],true],
 ['john2','約翰二書','2JN','約二',[94],true],
 ['john3','約翰三書','3JN','約三',[94],true],
 ['revelation','啟示錄','REV','啟',[95,97],true]
].map(([slug,name,code,abbr,steps,staged=false],i)=>{
 // Extra Psalm packs occupy slots 29, 37 and 51. Preserve the positions of saved downloads.
 const pack=i<6?i+5:i<11?i+7:i<21?i+8:i<28?i+9:i<41?i+10:i+11
 // Segments 51, 54, 66, 82 and 89 each contain two books with independent shelves and downloads.
 const schedule=all.filter(l=>l.book===name&&steps.includes(l.segment))
 const items=staged?schedule.filter(l=>l.studyFile===slug):schedule
 return {slug,name,code,abbr,steps,lib:i+6,pack,items,schedule,staged}
})
const volume=l=>vols.find(v=>v.name===l?.book&&v.steps.includes(l.segment)&&(!v.staged||l.studyFile===v.slug))
const volProgress=v=>v.items.filter(l=>done(l.id)).length+' / '+v.items.length
const volLinks=()=>vols.map(v=>btn(v.slug,v.name+' · '+volProgress(v)+' 篇　›','btn wide top')).join('')
const newPins=Array(vols.length+7).fill(false)
const psalmDone=()=>psalmItems.filter(l=>done(l.id)).length
const studyNumber=l=>isPsalmStudy(l)?'選讀第 '+l.no+' 日':'第 '+l.no+(l.gen?' 段':' 篇')
const deep=l=>!!(volume(l)||isPsalmStudy(l)||l?.gen||l?.book==='馬可福音'||l?.book==='雅各書')
const markDone=()=>markItems.filter(l=>done(l.id)).length
const lookup=new Map(all.map(x=>[x.id,x]))
// The schedule can move without changing a journal key. Two old reading links
// can now open one day. Keep both notes and require both old completion marks.
const paired=all.filter(d=>d.parts)
for(const d of paired)for(const n of d.parts)lookup.set(n,d)
const by=n=>lookup.get(+n)
function migrateSchedule(v){
 if(!v||!v.done||!v.notes||!v.stars||!Array.isArray(v.skip))return v
 const result={...v,done:{...v.done},notes:{...v.notes},stars:{...v.stars},skip:[...v.skip]}
 for(const {id,parts} of paired){
  if(parts.every(n=>v.done[n]))result.done[id]=parts.map(n=>v.done[n]).sort().at(-1)
  if(parts.every(n=>v.skip.includes(n)))result.skip.push(id)
  if(parts.some(n=>v.stars[n]))result.stars[id]=true
  const notes=[id,...parts].map(n=>v.notes[n]).filter(Boolean)
  if(notes.length){
   if(notes.some(x=>!Array.isArray(x.lines)||x.lines.length!==4||x.lines.some(y=>typeof y!=='string')))throw Error('Invalid note')
   result.notes[id]={...notes[0],time:Math.max(...notes.map(n=>Number(n.time)||0)),
    lines:notes[0].lines.map((_,j)=>[...new Set(notes.map(n=>n.lines[j]).filter(Boolean))].join('\n\n〔合讀筆記〕\n'))}
  }
  for(const n of parts){
   if(result.done[id])delete result.done[n]
   delete result.stars[n];delete result.notes[n]
   if(result.base===n)result.base=id
   if(result.last===n)result.last=id
  }
 }
 result.skip=result.skip.filter(n=>by(n)?.id===n)
 return result
}
const dayOf=n=>by(n)?.day
let yearIndex=-1,openSegment=-1
const yearLabels=['起初、立約與曠野','王權、智慧與先知','亡國、流亡與回歸','從耶路撒冷到萬國']
const genesisFocus=()=>items.find(l=>!done(l.id))||items[94]
function fullRoute(){
 const next=focus(),i=yearIndex<0?Math.floor((next.day-1)/365):yearIndex
 const from=i*365,year=all.slice(from,from+365),read=year.filter(l=>done(l.id)).length
 const active=openSegment<0?year.find(l=>l.day===next.day)?.segment??year[0].segment:openSegment
 return tabs('year',['一年','二年','三年','四年'].map(n=>'第'+n),i)+
 '<section class="soft atlas">'+row('<h2>'+yearLabels[i]+'</h2>','<b>'+read+' / 365</b>')+
 txt('Day '+(from+1)+'–'+(from+365)+'　·　全程 1,460 日，66 卷')+
 '<div class="bar"><div style="width:'+100*read/365+'%"></div></div>'+
 txt('每卷首次出現時，先用一日讀導論，再按日程讀專題和經文。已有 '+all.filter(deep).length+' 日提供完整研讀。其餘日子可讀簡明導論、分段經文及默想提示。','muted gap')+
 '<form id="jump" class="row"><label for="dayNumber">Day</label><input id="dayNumber" type="number" min="1" max="1460" required inputmode="numeric" placeholder="1–1460"><button type="submit" class="btn">前往</button></form></section>'+
 route.segments.map((s,j)=>{
  const start=Math.max(from+1,s.start),end=Math.min(from+365,s.end)
  if(end<start)return ''
  const label=start===s.start&&end===s.end?s.label:j===22?(i===0?'書1–19':'書20–24'):(i===1?'何1–6':'何7–14')
  const ls=all.slice(start-1,end)
  return '<details class="paper unit segment" id="seg'+j+'" '+(j===active?'open':'')+'><summary><span class="stretch"><small>Day '+pad(start)+'–'+pad(end)+'　·　'+label+'</small>'+s.title+'</span><small>'+ls.filter(l=>done(l.id)).length+' / '+ls.length+'</small></summary>'+ls.map(entry).join('')+'</details>'
 }).join('')
}
function showRoute(n){
 const d=by(n)||focus()
 yearIndex=Math.floor((d.day-1)/365);openSegment=d.segment;mode=2
 go('journey')
 if(n)document.querySelector('#seg'+openSegment+' [data-a="read:'+d.id+'"]')?.scrollIntoView({block:'center'})
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='jump')return
 e.preventDefault()
 const l=all[Number($('#dayNumber').value)-1]
 if(l){yearIndex=Math.floor((l.day-1)/365);openSegment=l.segment;go('read',l.id)}
})
// Keep tomorrow's route distinct from reading straight through one book.
function bookCrossing(l){
 const v=volume(l)
 const list=l.gen?items:l.book==='馬可福音'?markItems:v?.items
 if(!list)return ''
 const i=list.findIndex(a=>a.id===l.id),prev=list[i-1],next=list[i+1]
 const jump=(target,verb)=>btn('read:'+target.id,verb+l.book+studyNumber(target)+' · Day '+target.day+'　›','wide gap')
 if(next&&next.day>l.day+1)return jump(next,'繼續讀')
 if(prev&&prev.day<l.day-1)return jump(prev,'回顧')
 return ''
}
function foot(l){
 const prev=all[l.day-2],next=all[l.day],leg=l.segment+(l.segment>22?2:1)
 return (l.segment>=8&&l.segment<=48&&route.segments[l.segment].end===l.day?'<aside class="soft crossing"><b>下一段　'+route.segments[l.segment+1].label+'</b>'+txt(firstLegs[leg][1],'gap')+btn('gift:'+legId(leg),'回顧這段旅程','gap')+'</aside>':'')+(l.segment<8&&route.segments[l.segment].end===l.day?'<aside class="soft crossing"><b>'+(l.day===155?'從創世記到出埃及記':'下一段　'+firstLegs[l.segment+1][2])+'</b>'+txt(firstLegs[l.segment+1][1],'gap')+btn('gift:'+(l.day===155?87:legBase+l.segment),'回顧這段旅程','gap')+'</aside>':'')+'<div class="top">'+btn('complete:'+l.id,done(l.id)?'✓ 已完成 · 取消標記':'完成今日研讀','primary wide')+'</div>'+
 pair(prev?btn('read:'+prev.id,'上一日','btn'):'',btn('route:'+l.id,'四年全程','btn'),next?btn('read:'+next.id,'下一日','btn'):'')+
 (next?txt('下一日　'+next.name,'center gap muted'):'')+
 bookCrossing(l)+'</article>'
}
const topics={
 '古代條約與西奈立約':['出埃及記 24:3–8','EXO/24','找出立約的話由誰宣告、誰寫下、誰聽見。若只看條款，不看出埃及的序言，對立約雙方的理解會有甚麼不同？'],
 '列國與亞述的版圖':['以賽亞書 10:5–19','ISA/10','把亞述王列舉的城名圈起來。王說自己憑甚麼得勝？先知用斧頭和鋸說明甚麼？'],
 '從列王紀到以賽亞書':['以賽亞書 36:1–10','ISA/36','對讀王下 18:13–25，留意希西家交出金銀的一幕在哪一卷出現。這個差異如何影響你聽見城牆外的喊話？'],
 '被擄之路':['列王紀下 25:8–22','2KI/25','按經文把被帶走、留在田間和受委任管理的人分列出來。亡國之後，誰仍住在這片土地上？'],
 '波斯帝國下的猶太群體':['以斯拉記 1:1–11','EZR/1','把波斯王的詔令和家族首領的回應分開讀。有人起行，有人拿出財物，他們怎樣共同參與重建？'],
 '希臘化與語言的轉變':['使徒行傳 6:1–7','ACT/6','希臘語在東地中海廣泛流通。從較晚的耶路撒冷教會回望，說不同語言的猶太人同處一個群體，誰在日常供給中被忽略？'],
 '馬加比起義與聖殿重獻':['約翰福音 10:22–30','JHN/10','修殿節紀念馬加比時代耶路撒冷聖殿重新奉獻。留意這個節日裏，人們在聖殿追問耶穌甚麼。耶穌用哪一個形象回應？'],
 '羅馬管治與希律王朝':['路加福音 3:1–6','LUK/3','列出皇帝、總督、分封王和大祭司各自的名字。這份權力名單之後，神的話臨到哪一個人？'],
 '聖殿、會堂與群體生活':['路加福音 4:16–22','LUK/4','重溫尼希米記 8 章，再看拿撒勒的會堂。兩次公開誦讀分別在哪裏進行？誰讀、誰講解、誰回應？'],
 '以馬忤斯路上的經文回顧':['路加福音 24:13–35','LUK/24','重讀兩個門徒說的故事。耶穌加入之前，他們知道了哪些事，卻仍然不明白？'],
 '耶路撒冷的捐項':['哥林多後書 8:10–15','2CO/8','對讀林前 16:1–4。從預備款項到送達耶路撒冷，哪些做法能讓捐獻出於甘心，也讓經手的人向群體交代？'],
 '從伊甸園到生命樹':['創世記 3:22–24','GEN/3','對讀啟 22:1–5，找出河、樹和人的位置。從園子的入口到城內的街道，誰能接近生命樹？']
}
function readingCard(l){
 const seg=route.segments[l.segment],intro=l.kind==='書卷導論',topic=topics[l.title],special=l.book==='馬可福音'
 const title=l.refs.length&&!special?l.name:l.title
 const prompt=l.prompt||topic?.[2]||(intro?(special?'先翻到開頭，辨認敘述者、先知、約翰和從天上來的聲音。讀下去時，把每個人對耶穌的稱呼記在一起。':'看看書名、開頭和結尾。哪些人正在說話？寫下一個你想帶進這卷書的問題。'):!l.refs.length?'挑選一段令你改變看法的經文，再找一段仍令你困惑的經文。兩段放在一起，怎樣回應這一段旅程的主題？':special?'先把這段經文分成幾幕。哪一個動作或哪一句話，令你再想一想篇首的問題？':'讀完後，找一句最能回應「'+seg.title.replace(/[？。]$/,'')+'」這個主題的經文。它前後還說了甚麼？')
 let content='<article><div class="intro row">'+icon('reading-cat')+'<div class="stretch"><b>'+l.book+' · 研讀 '+pad(l.no)+'</b><small>'+l.kind+'　／　分段研讀</small></div></div><h1>'+title+'</h1>'+txt('旅程 '+pad(l.segment+1)+'　'+(title===seg.title?seg.label:seg.title),'muted')
 if(intro){
  const passages=all.filter(d=>d.book===l.book&&d.refs.length)
  content+=section('簡明導論 · '+l.book,txt('全卷 '+books.find(x=>x.name===l.book).chapters+' 章，分 '+passages.length+' 段研讀。明天開始讀'+passages[0].name+'。')+
   '<details><summary>全卷閱讀次序</summary>'+passages.map(entry).join('')+'</details>','soft','books')
 }else if(l.refs.length)content+=section('先讀經文',l.readings.map((r,i)=>row(scripture(r),btn('versions:'+i,'譯本對照','sm'))).join('')+txt('YouVersion · 中文標準譯本（繁體）')+(l.id===10099?txt('本段是馬可福音的長結尾，部分早期抄本在 16:8 結束。請一併閱讀譯本註腳。','gap')+link('https://bible.usccb.org/bible/mark/16','抄本說明（英文） ↗'):'')+(l.id===10098?txt('下一日會另讀長結尾 16:9–20。','gap'):''),'soft','books')
 else if(topic)content+=section('延伸對讀',(l.cardParallel?'<div class="stack">'+scripture(topic)+scripture(l.cardParallel)+'</div>':scripture(topic))+txt('本日為專題，對讀經文不重複計入進度。'),'soft','books')
 else if(l.review){
  const [a,b]=l.review
  content+=section(intro?'準備閱讀':'回顧經文',txt('Day '+pad(a)+'–'+pad(b)+'　·　'+l.book,'accent')+'<details><summary>展開本段經文</summary>'+all.slice(a-1,b).filter(x=>x.book===l.book&&x.refs.length).map(entry).join('')+'</details>','soft','books')
 }
 content+=section(intro?'帶着問題出發':'閱讀提示',paras([prompt]))+section('默想與禱告',paras([intro?'主啊，求祢幫助我細心讀，明白接下來的經文。阿們。':l.cardReflection||'哪一句話讓你停下來？把它放回原來的處境，再想想今天的生活。你想怎樣向上帝回應？'])+btn('edit:'+l.id,icon('pencil')+'寫在手帳','btn gap'),'soft','quiet')
 return content+(intro?'':introLink(l,'重溫'+l.book+'導論'))+foot(l)
}
$('#symbols').innerHTML=art.defs
const icon=n=>`<svg class="ico" aria-hidden="true"><use href="#${n}"/></svg>`
const studyInfo=l=>`<div class="intro study-meta"><div class="row">${icon('reading-cat')}<div class="stretch"><b>${l.name}</b><small>${studyNumber(by(selected))+' · '+l.kind}</small></div>
 <div class="study-time"><small>${icon('clock')} 約 ${l.minutes} 分鐘</small>
 <button type="button" data-a="study-credit" aria-expanded="false" aria-controls="study-credit">AI 輔助撰寫 <span aria-hidden="true">i</span></button></div></div>
 <div id="study-credit" hidden>本文由人工智能（AI）輔助文獻檢索、<span>經文分析及資料整合，並附相關參考來源。</span></div></div>`
const pad=n=>String(n).padStart(2,'0')
const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const btn=(a,t,c='')=>`<button data-a="${a}" class="${c}">${t}</button>`
const link=(url,t,c='')=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}" class="${c}">${t}</a>`
const pair=(...x)=>'<div class="pair top">'+x.join('')+'</div>',row=(...x)=>'<div class="spread">'+x.join('')+'</div>'
const txt=(s,c='muted')=>`<p class="${c}">${s}</p>`
const tabs=(cmd,labels,idx)=>'<div class="subnav">'+labels.map((t,i)=>btn(cmd+':'+i,t,'pill '+(idx===i?'active':''))).join('')+'</div>'
const key='my-study-journal.beta.1',dayMs=86400000,week='日一二三四五六'
function iso(d=new Date()){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
const shift=(v,n)=>new Date(Date.parse(v+'T00:00:00Z')+n*dayMs).toISOString().slice(0,10)
const diff=(a,b)=>(Date.parse(a)-Date.parse(b))/dayMs
let today=iso(),page='',selected=0,mode=0,station=0,lib=0,notetab=0,cat=0,marked=0,back='today',data=[],toastTimer,markPinned=false,jamesPinned=false,psalmPinned=false,loaded=false
const initial=()=>({v:1,start:'',base:1,done:{},notes:{},stars:{},prizes:[],medals:[],collected:{},font:0,last:0,reading:false,history:[],skip:[],pinned:false,updated:0})
function warning(s){$('#notice').hidden=!s;$('#notice').textContent=s}
let state=initial(),lastSaved=null,localReadFailed=false
try{lastSaved=localStorage.getItem(key);Object.assign(state,migrateSchedule(JSON.parse(lastSaved)))}catch{localReadFailed=true;warning('未能讀取本機資料，請先備份筆記。')}
delete state.positions
// Keep the v1 array for older backup readers without recording a list of opened articles.
state.history=[]
const done=n=>!!state.done[n], count=()=>items.filter(l=>done(l.id)).length, totalDone=()=>all.filter(l=>done(l.id)).length, pending=()=>all.find(l=>!done(l.id))
// Opening a lesson changes the reader, never the four-year plan's next day.
const focus=()=>pending()||all[0]
const queue=()=>{const skip=new Set(state.skip);return all.slice((dayOf(state.base)||1)-1).filter(l=>!skip.has(l.id))}
const at=d=>state.start?queue()[diff(d,state.start)]:null
const dates=()=>state.start?queue().map((l,i)=>({...l,date:shift(state.start,i)})):[]
const missed=()=>dates().filter(l=>l.date<today&&!done(l.id))
function toast(s){clearTimeout(toastTimer);$('#toast').textContent=s;toastTimer=setTimeout(()=>$('#toast').textContent='',2600)}
function save(sync=true){
 try{
  if(localReadFailed)return false
  absorbTab()
  if(sync)state.updated=Date.now()
  const json=JSON.stringify(state)
  localStorage.setItem(key,json);lastSaved=json
  if(sync)cloudQueue()
  return true
 }
 catch{warning('本機儲存失敗，請勿關閉此頁，請立即匯出備份。');return false}
}
function modal(title,s){dialog.innerHTML=`<div class="spread dhead"><h2 id="heading">${title}</h2>${btn('close','收起')}</div>${s}`;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
function close(){if(dialog.open)dialog.close()}
const names=['今日','旅程','聖經','手帳','背包'],pages=['today','journey','bible','notes','bag'],icons=['home','compass','books','journal','bag']
function draw(){
 const read=page==='read'
 $('#shell').classList.toggle('reader',read)
 head.className=''
 head.innerHTML=read?`${btn('return','〈 '+(names[pages.indexOf(back)]))}<strong>${'Day '+pad(dayOf(selected))}</strong><div>${btn('size','Aa')}${btn('edit:'+selected,icon('pencil'))}${btn('star:'+selected,bookmark(selected))}</div><span id="track"></span>`:`${btn('today',icon('face')+'我的讀經手帳','brand')}${btn('settings','','account')}`
 if(!read)paintAccount()
 else{$('[data-a="size"]').setAttribute('aria-label','字體大小');head.querySelector('[data-a^="edit"]').setAttribute('aria-label','寫筆記');head.querySelector('[data-a^="star"]').setAttribute('aria-label','收藏本篇')}
 nav.innerHTML=pages.map((p,i)=>`<button data-a="${p}" ${page===p?'aria-current="page"':''}>${icon(icons[i])}${names[i]}</button>`).join('')
 main.innerHTML=({today:home,read:article,bible:library,journey,bag,notes:journal})[page]()
 main.style.setProperty('--size',(18+state.font*2)+'px')
 document.title=(read?by(selected).title+' · ':'')+'我的讀經手帳'
}
function go(p,n=0,replace=false){
 if(p==='read'&&(!lesson(n)||!loaded))return modal('離線閱讀',txt('這篇尚未下載。'))
 close()
 if(p==='read'&&page!=='read')back=page||'today'
 page=p;selected=n;state.reading=p==='read'
 if(state.reading)state.last=n
 if(p==='read')recent(n)
 save(false);let hash='#'+(state.reading?'read-'+n:p==='journey'&&mode===2?'plan':p==='bag'&&cat===4?'learn':p==='bible'&&lib===3?'mark':p==='bible'&&lib===4?'james':p==='bible'&&lib===5?'psalms':p==='bible'&&lib>=6?vols[lib-6].slug:p)
 if(location.hash!==hash)history[replace?'replaceState':'pushState'](null,'',hash)
 draw()
 if(p==='read')startArticle()
 else scrollTo(0,0)
}
function routing(first=false){
 let dest=location.hash.slice(1)
 if(/^intro-\d+$/.test(dest)){
  // Legacy intro hashes used the original day number. New links use #read-ID.
  const key=Number(dest.slice(6)),d=all[(route.legacyIntro[key]||key)-1]
  if(d?.kind==='書卷導論'&&lesson(d.id))return go('read',d.id,true)
  if(d&&firstBooks.get(d.book)===d){go('bible',0,true);return modal('書卷導論',txt('請連線更新這卷書的研讀資料。'))}
 }
 if(dest==='introductions'){go('bible',0,true);return introductionList()}
 if(dest==='learn'){cat=4;return go('bag',0,true)}
 if(dest==='bag'&&cat===4)cat=0
 if(dest==='mark'){lib=3;return go('bible',0,true)}
 const v=vols.find(o=>o.slug===dest);if(v){lib=v.lib;return go('bible',0,true)}
 if(dest==='psalms'){lib=5;return go('bible',0,true)}
 if(dest==='james'){lib=4;return go('bible',0,true)}
 if(dest==='bible'&&lib>=3)lib=0
 if(dest==='plan'){mode=2;return go('journey',0,true)}
 if(!dest&&first&&state.reading&&by(state.last))dest='read-'+state.last
 if(/^read-\d+$/.test(dest)&&by(dest.slice(5)))go('read',by(dest.slice(5)).id,true)
 else {if(dest==='journey'&&mode===2)mode=0;go(pages.includes(dest)?dest:'today',0,true)}
}
window.addEventListener('popstate',()=>routing())
function bookmark(n){return `<svg viewBox="0 0 18 23" class="bookmark" aria-hidden="true"><path stroke="#322e28" stroke-width="2" fill="${state.stars[n]?'#cd4b37':'none'}" d="M1 1H17V21L9 15L1 21Z"/></svg>`}
const cover=l=>`<div class="hero"><div class="cover"><span class="ribbon">${l.gen?'太初與族長 / 創世記':'第'+'一二三四'[Math.floor((l.day-1)/365)]+'年 / '+l.book}</span><h1>全本聖經<br><b>深度研讀</b></h1><img class="ico cover-kitten" src="pals/reader.webp" alt="戴着青綠領巾、趴着讀聖經的三色貓" fetchpriority="high"></div><div class="resume"><div class="row"><div class="day"><span>DAY</span>${pad(l.day)}</div><div class="stretch"><strong class="sm accent">${l.name} · ${deep(l)?studyNumber(l):'研讀 '+pad(l.no)}</strong><h2>${l.title}</h2></div></div>${pair(btn('read:'+l.id,(done(l.id)?'重溫研讀':(l.day>1||state.last)?'繼續研讀':'開始研讀')+'　→','primary'),btn('route:0',icon('books')+'四年全程','btn'))}</div></div>`
function cell(d,short){
 let l=at(d),now=d===today,actual=all.filter(x=>state.done[x.id]===d),checked=l&&done(l.id)
 return `<button class="slot ${now?'now':''}" data-a="date:${d}" aria-label="${d} ${l?.title||'沒有排程'}">${short?'<small>'+week[new Date(d).getUTCDay()]+'</small>':''}${+d.slice(-2)}<i class="${l&&!checked&&l.id===focus().id?'play':''}">${checked?icon('paw-stamp'):l&&l.id===focus().id?'▶':actual.length?'✓':l&&d<today?'補讀':now?'今日':l?'○':'·'}</i></button>`
}
function home(){
 const weekday=new Date(today).getUTCDay()
 const l=focus(),due=at(today),late=missed(),start=state.start
 const label=!start?'設定開始日期':start>today?'尚未開始':due?'日曆 Day '+pad(due.day):'日程已結束'
 return `<div class="date spread"><div>${+today.slice(5,7)} 月 ${+today.slice(8)} 日 <small>星期${week[weekday]}</small></div>${btn('schedule',label,'tag')}</div>${cover(l)}
 <div class="spread catch">${late.length?btn('late','尚有 '+late.length+' 篇待補讀　›'):start?btn('date:'+today,due?'今日安排 · '+due.name:'查看今日'):'<span class="muted">自由進度</span>'}${btn('schedule',start?'重設日期　›':'自訂讀經日程　›')}</div>
 <section class="paper cal">${row('<h2>'+icon('cal')+(+today.slice(5,7))+' 月讀經日曆</h2>',btn('calendar:'+today.slice(0,7),'查看月曆　›','sm'))}<div class="week">${Array.from({length:7},(_,i)=>cell(shift(today,i-weekday),true)).join('')}</div></section>
 <section class="progress">${row('<h2>'+icon('paw')+'我的進度</h2>',btn('progress',(volume(l)?l.book+'　'+volProgress(volume(l)):isPsalmStudy(l)?'詩篇選讀　'+psalmDone()+' / '+psalmItems.length:l.book==='雅各書'?'雅各書　'+jamesDone()+' / 11':l.book==='馬可福音'?'馬可福音　'+markDone()+' / 41':l.gen?'創世記　'+count()+' / '+items.length:l.book+'　'+all.filter(x=>x.book===l.book&&done(x.id)).length+' / '+all.filter(x=>x.book===l.book).length),'muted'))}<div class="bar"><div style="width:${100*totalDone()/all.length}%"></div></div><div class="center">${btn('progress','全程 '+totalDone()+' / 1,460 日　 ·　 已讀完 '+finishedBooks()+' 卷','muted')}</div></section>
 <div class="shelf-links">${btn('bible',icon('books')+'創世記 · 95 段','btn')}${btn('mark',icon('books')+'馬可福音 · 41 篇','btn')}${btn('psalms',icon('books')+'詩篇選讀 · '+psalmItems.length+' 篇','btn')}${btn('james',icon('books')+'雅各書 · 11 篇','btn')}${vols.map(v=>btn(v.slug,icon('books')+v.name+' · '+v.items.length+' 篇','btn')).join('')}${btn('route:0',icon('books')+'四年全程','btn')}</div><p class="small top">可選用 Google Drive 同步進度及筆記 · <a href="privacy.html">私隱說明</a></p>`
}
function schedule(){
 let next=pending()
 modal(state.start?'重設日期':'自訂開始日期',next?`<p>由下一篇未完成的研讀開始，每日安排一篇，跳過已完成的篇章。</p><div class="soft gap">Day ${pad(next.day)}　${next.title}</div><label>從哪一天讀這篇？<input id="start" type="date" value="${today}" min="1900-01-01" max="2199-01-01"></label><p class="muted">之前的完成日期、收藏及手帳都會保留。四年共 1,460 日，按實際日期順延。</p>${btn('apply','確認安排','primary wide top')}${state.start?btn('free','改用自由進度','btn wide top'):''}`:'全程已完成。')
}
function calendar(m){
 const first=m+'-01',prev=shift(first,-1).slice(0,7),next=shift(first,32).slice(0,7),span=diff(next+'-01',first)
 modal('讀經日曆',`${row(btn('calendar:'+prev,'〈 上月'),'<b>'+m.replace('-',' 年 ')+' 月</b>',btn('calendar:'+next,'下月 〉'))}<div class="week top">${[...week].map(x=>'<small>'+x+'</small>').join('')}${'<i></i>'.repeat(new Date(first).getUTCDay())}${Array.from({length:span},(_,i)=>cell(shift(first,i),false)).join('')}</div><p class="muted gap">${icon('paw-stamp')} 已完成該日安排　✓ 當日有完成研讀<br>按日期查看安排及實際完成的篇章。</p>${pair(btn('schedule',state.start?'重設日期':'設定開始日期','btn'),btn('late','待補讀 '+missed().length+' 篇','primary'))}`)
}
const firstBooks=new Map(all.filter(d=>d.kind==='書卷導論').map(d=>[d.book,d]))
function introLink(d,label){
 const start=firstBooks.get(d.book)
 if(!start)return ''
 return btn('read:'+start.id,icon('books')+'<span>'+esc(label||d.book+'導論')+'<small>Day '+start.day+' · '+(deep(start)?'完整導論':'簡明導論')+'</small></span>›','intro-link')
}
function introductionList(){
 modal('書卷導論',txt('66 卷各有一日導論，按四年讀經次序排列。')+Array.from(firstBooks.values(),d=>introLink(d)).join(''))
}
function entry(x){
 const l=by(x.id)
 const heading=deep(l)||l.kind!=='經文'?l.title:l.name
 const desc=deep(l)?l.name+' · '+studyNumber(l)+' · 約 '+(lesson(l.id)?.minutes||l.minutes)+' 分鐘':(heading===l.name?l.book+' · 研讀 '+pad(l.no):l.name)
 return `<button class="line ${l.id===focus().id?'focus':''}" data-a="read:${l.id}"><b><small>Day</small>${pad(l.day)}</b><span class="stretch">${heading}<small>${desc}</small></span>${done(l.id)?icon('paw-stamp'):state.stars[l.id]?bookmark(l.id):'›'}</button>`
}
function groups(){return units.map(([t,range],i)=>{let ls=unit(i);return `<details class="paper unit" ${(focus().unit??genesisFocus().unit)===i?'open':''}><summary>${pad(i+1)}　${t}<small>${ls.filter(l=>done(l.id)).length} / ${ls.length} 段</small></summary>${ls.map(entry).join('')}</details>`}).join('')}
const title=(i,t)=>'<div class="title">'+icon(i)+'<h1>'+t+'</h1></div>'
const markGroups=[
 [1,7,'曠野、湖邊與屋內','1:1–3:35'],
 [8,12,'聽比喻，過到對岸','4:1–5:43'],
 [13,20,'兩次分餅與彼得的回答','6:1–8:38'],
 [21,26,'往耶路撒冷的路上','9:1–10:52'],
 [27,32,'聖殿內外','11:1–13:37'],
 [33,38,'香膏、筵席與十字架','14:1–15:47'],
 [39,41,'空墳墓與全卷回顧','16:1–20']
]
const jamesGroups=[
 [1,3,'從聽見到實行','1:1–27'],
 [4,5,'座位、飯食與信心','2:1–26'],
 [6,7,'舌頭與智慧','3:1–18'],
 [8,9,'爭執、鄰舍與明天','4:1–17'],
 [10,11,'田裏的呼聲與病榻旁的禱告','5:1–20']
]
function markLibrary(){return studyLibrary(markItems,markGroups,'可',16,markPinned)}
function jamesLibrary(){return studyLibrary(jamesItems,jamesGroups,'雅',5,jamesPinned)}
function studyLibrary(list,groups,abbr,chapters,pinned){
 const book=list[0].book,current=focus().book===book?focus():list.find(l=>!done(l.id))||list[0]
 const count=list.filter(l=>done(l.id)).length
 return `<div class="soft stack"><div class="spread"><div><h2>${book}</h2><p class="muted">${chapters} 章 · 已完成 ${count} / ${list.length} 篇</p></div>${btn('offline',pinned?'離線管理':'下載書卷','btn')}</div>
 <div class="bar"><div style="width:${100*count/list.length}%"></div></div>
 ${btn('read:'+current.id,'第 '+current.no+' 篇　'+current.title+'　›','mark-start')}</div>`+
 groups.map(([lo,hi,t,range],i)=>{
  const ls=list.slice(lo-1,hi),open=current.no>=lo&&current.no<=hi
  const part=book==='雅各書'?(i===0?'Day 120–130　信心、偏待與舌頭':''):i===0?'上篇　Day 29–48':i===3?'下篇　Day 81–101':''
  return (part?'<h3 class="mark-part">'+part+'</h3>':'')+'<details class="paper unit segment" '+(open?'open':'')+'><summary><span class="stretch"><small>'+abbr+' '+range+'</small>'+t+'</span><small>'+ls.filter(l=>done(l.id)).length+' / '+ls.length+'</small></summary>'+ls.map(entry).join('')+'</details>'
 }).join('')
}
function psalmLibrary(){
 const current=isPsalmStudy(focus())?focus():psalmItems.find(l=>!done(l.id))||psalmItems[0]
 const later=route.segments.map((s,i)=>[s,all.filter(l=>l.book==='詩篇'&&l.segment===i&&!isPsalmStudy(l))]).filter(([,ls])=>ls.length)
 return `<div class="soft stack"><div class="spread"><div><h2>詩篇選讀</h2><p class="muted">Day 73–80、175–181、288–293、327–332、466–476、523–533、666–675、868–${Math.min(876,zionPsalms.items.at(-1).day)}${zionPsalms.items.length>9?'、979–'+Math.min(986,zionPsalms.items.at(-1).day):''}${zionPsalms.items.length>17?'、1033–'+Math.min(1038,zionPsalms.items.at(-1).day):''}${zionPsalms.items.length>23?'、1062–'+zionPsalms.items.at(-1).day:''}${finalGroups().map(([,ls])=>'、'+ls[0].day+(ls.length>1?'–'+ls.at(-1).day:'')).join('')} · 已完成 ${psalmDone()} / ${psalmItems.length} 篇</p></div>${btn('offline',psalmPinned||newPins[0]||newPins[8]||newPins[14]||newPins[25]||newPins[33]||newPins[47]?'離線管理':'下載選讀','btn')}</div>
 <div class="bar"><div style="width:${100*psalmDone()/psalmItems.length}%"></div></div>
 ${btn('read:'+current.id,current.name+'　'+current.title+'　›','mark-start')}</div>
 <h3 class="mark-part">從有福的人到受造世界的讚美</h3>
 <div class="paper unit psalm-list">${psalmItems.slice(0,8).map(entry).join('')}</div><h3 class="mark-part">後代怎樣記述出埃及？</h3><div class="paper unit psalm-list">${psalmItems.slice(8,15).map(entry).join('')}</div>
 <h3 class="mark-part">曠野的禱告 · 詩篇 90–96</h3><div class="paper unit psalm-list">${psalmItems.slice(15,21).map(entry).join('')}</div>
 <h3 class="mark-part">把律法讀成禱告 · 詩篇 119</h3><div class="paper unit psalm-list">${psalmItems.slice(21,27).map(entry).join('')}</div>
 <h3 class="mark-part">在敵人面前向誰呼求？ · 詩篇 3–7、11–18</h3><div class="paper unit psalm-list">${psalmItems.slice(27,38).map(entry).join('')}</div>
 <h3 class="mark-part">受膏、悔罪與尋求庇護 · 詩篇 20–28、30–32、51</h3><div class="paper unit psalm-list">${psalmItems.slice(38,49).map(entry).join('')}</div>
 <h3 class="mark-part">義人受苦的禱告 · 詩篇 34–43、49、73</h3><div class="paper unit psalm-list">${psalmItems.slice(49,59).map(entry).join('')}</div>
 <h3 class="mark-part">聖城危急時的群體祈禱 · 詩篇 44–48、50、74–76、79–80</h3><div class="paper unit psalm-list">${zionPsalms.items.slice(0,9).map(entry).join('')}</div>
 ${zionPsalms.items.length>9?`<h3 class="mark-part">從節期的呼聲到普世的歡呼 · 詩篇 81–89、97–100</h3><div class="paper unit psalm-list">${zionPsalms.items.slice(9,17).map(entry).join('')}</div>`:''}
 ${zionPsalms.items.length>17?`<h3 class="mark-part">從遠方到殿中 · 詩篇 120–134</h3><div class="paper unit psalm-list">${zionPsalms.items.slice(17,23).map(entry).join('')}</div>`:''}
 ${zionPsalms.items.length>23?`<h3 class="mark-part">從曠野到城門 · 詩篇 107–113、115–118</h3><div class="paper unit psalm-list">${zionPsalms.items.slice(23,33).map(entry).join('')}</div>`:''}
 ${finalGroups().map(([s,ls])=>`<h3 class="mark-part">${s.title} · ${s.label}</h3><div class="paper unit psalm-list">${ls.map(entry).join('')}</div>`).join('')}
 <h3 class="mark-part">四年計劃中的其他詩篇</h3>
 <p class="muted">以下日子提供經文分段、閱讀提示和手帳。</p>`+
 later.map(([s,ls])=>'<details class="paper unit segment"><summary><span class="stretch"><small>Day '+s.start+'–'+s.end+' · '+s.label+'</small>'+s.title+'</span><small>'+ls.filter(l=>done(l.id)).length+' / '+ls.length+'</small></summary>'+ls.map(entry).join('')+'</details>').join('')
}
function volumeLibrary(v){
 const current=v.items.includes(focus())?focus():v.items.find(l=>!done(l.id))||v.items[0]
 const later=all.filter(l=>l.book===v.name&&!deep(l))
 return `<div class="soft stack"><div class="spread"><div><h2>${v.name}</h2><p class="muted">${later.length?'已備深度研讀':v.slug==='between'?'五篇專題':'全卷'} · 已完成 ${volProgress(v)} 篇</p></div>${btn('offline',newPins[v.pack-4]||v.code==='LEV'&&newPins[7]?'離線管理':'下載研讀','btn')}</div>
 <div class="bar"><div style="width:${100*v.items.filter(l=>done(l.id)).length/v.items.length}%"></div></div>
 ${btn('read:'+current.id,'Day '+current.day+' · '+current.title+'　›','mark-start')}</div>`+
 v.steps.filter(k=>v.items.some(l=>l.segment===k)).map((k,i)=>{
  const s=route.segments[k],part=v.schedule.filter(l=>l.segment===k)
  const label=part.length===s.end-s.start+1?s.label:v.name
  const bridge=i?route.segments.slice(v.steps[i-1]+1,k).map(g=>btn('read:'+all[g.start-1].id,'穿插研讀 · Day '+g.start+'–'+g.end+'　'+g.label+'　›','wide top muted')).join(''):''
  return bridge+'<h3 class="mark-part">'+s.title+'</h3><small>Day '+part[0].day+'–'+part.at(-1).day+' · '+label+'</small><div class="paper unit psalm-list gap">'+v.items.filter(l=>l.segment===k).map(entry).join('')+'</div>'
 }).join('')+(later.length?'<details class="paper unit segment top"><summary>其他經文分段與手帳</summary>'+later.map(entry).join('')+'</details>':'')
}
function library(){
 const menu='<div class="subnav shelves">'+[[0,'創世記'],[3,'馬可福音'],[5,'詩篇'],[4,'雅各書'],...vols.map(v=>[v.lib,v.name]),[1,'66 卷'],[2,'搜尋']].map(([id,t])=>btn('lib:'+id,t,'pill '+(lib===id?'active':''))).join('')+'</div>'
 return title('books','逐卷研讀')+btn('introductions',icon('books')+'書卷導論　›','btn wide gap')+menu+(lib>=6?volumeLibrary(vols[lib-6]):lib===5?psalmLibrary():lib===4?jamesLibrary():lib===3?markLibrary():lib===0?`<div class="soft spread"><div><h2>創世記</h2><p class="muted">50 章 · 95 段校訂版</p></div>${btn('offline',state.pinned?'離線管理':'下載書卷','btn')}</div>${groups()}`:lib===1?booklist():`<input id="search" type="search" placeholder="搜尋書卷、人物、原文、章節或 Day" aria-label="搜尋研讀"><div id="list">${all.filter(deep).map(entry).join('')}</div>`)
}
function booklist(){return eras.map((e,i)=>`<details class="unit paper" ${!i?'open':''}><summary>${pad(i+1)}　${e.title}</summary><p class="muted">${e.focus}</p><div class="row wrap gap">${e.books.map(b=>btn('book:'+books.indexOf(b),b.name,'pill')).join('')}</div></details>`).join('')}

// The initial hash check also receives the old IDs of combined readings.
const lesson=n=>{
 const d=by(n)
 return deep(d)?data.find(l=>l.id===d.id):d
}
// Reading labels carry the exact verses. Keep full chapters in YouVersion's chapter reader.
const chapterEnds=new Map(route.days.flatMap(d=>d.refs.map(([,path,,,last])=>[path,last])))
// The saved plan counts the greeting together with 14. The three linked texts
// number it as 15. Keep the daily reading ID and route record unchanged.
chapterEnds.set('3JN/1',15)
// REV 12 ends with the seashore in these three translations, before 13:1.
chapterEnds.set('REV/12',18)
function scripture([name,path],id='312',ref=name){
 const [book,chapter]=path.split('/')
 const range=ref.replace(/[–—]/g,'-').replace(/、/g,',')
 const cross=range.match(/^(.*?)(\d+):(\d+)-(\d+):(\d+)$/)
 if(cross&&cross[2]===chapter&&+cross[4]>+chapter&&chapterEnds.has(book+'/'+cross[4])){
  const parts=[]
  for(let ch=+chapter;ch<=+cross[4];ch++){
   const key=book+'/'+ch,first=ch===+chapter?+cross[3]:1,last=ch===+cross[4]?+cross[5]:chapterEnds.get(key)
   const part=ch+':'+first+(first===last?'':'–'+last)
   parts.push(scripture([name===ref?cross[1]+part:name+' '+part,key],id,part))
  }
  return '<div class="row wrap gap">'+parts.join('')+'</div>'
 }
 const match=range.match(/(?:^|\D)(\d+):(\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*)$/)
 let verses=match?.[1]===chapter?match[2]:''
 if(!match&&['OBA','PHM','2JN','3JN','JUD'].includes(book)){
  const single=range.match(/(?:^|\s)(\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*)(?:\s*節)?$/)
  // Keep a bare chapter 1 in the chapter reader. Explicit verse labels take priority.
  if(single&&(single[1]!=='1'||range.endsWith('節')))verses=single[1]
 }
 // The RCUV web reader combines Romans 1:3–4 and leaves the 1:4 anchor empty.
 if(id==='2625'&&path==='ROM/1'&&verses==='4')verses='3-4'
 const end=chapterEnds.get(path)
 const valid=verses&&verses.split(',').every(part=>{
  const [lo,hi=lo]=part.split('-').map(Number)
  return lo>=1&&hi>=lo&&hi<=end
 })
 const selection=valid&&verses!=='1-'+end?'.'+encodeURIComponent(verses):''
 const version=id==='312'?'CSBT':id==='40'?'CNV':encodeURIComponent('和合本2010 - 神版')
 return link('https://www.bible.com/zh-TW/bible/'+id+'/'+book+'.'+chapter+selection+'.'+version,esc(name)+'　↗','primary')
}
const paras=a=>a.map(p=>'<p>'+esc(p).replace(/\[(\d+)\]/g,(_,n)=>'<sup>'+btn('ref:'+n,'['+n+']')+'</sup>')+'</p>').join('')
function section(t,s,kind='',i='',expanded=true){return `<details class="${kind}"${expanded?' open':''}><summary>${i?icon(i):''}${esc(t)}</summary>${s}</details>`}
const prose=([h,...p])=>section(h,paras(p))
function showFigure(button){
 const viewer=document.createElement('dialog')
 viewer.className='image-viewer'
 viewer.setAttribute('aria-label','圖片預覽')
 viewer.innerHTML='<div class="viewer-bar"><button type="button" aria-pressed="false">放大</button><form method="dialog"><button autofocus>關閉 ✕</button></form></div><div class="viewer-pane"></div>'
 const pane=viewer.querySelector('.viewer-pane'),zoom=viewer.querySelector('[aria-pressed]')
 const image=button.querySelector('img').cloneNode()
 image.removeAttribute('width')
 image.removeAttribute('height')
 pane.append(image)
 zoom.onclick=()=>{
  const large=pane.classList.toggle('zoomed')
  zoom.setAttribute('aria-pressed',String(large))
  zoom.textContent=large?'縮小':'放大'
  pane.scrollLeft=(pane.scrollWidth-pane.clientWidth)/2
  pane.scrollTop=(pane.scrollHeight-pane.clientHeight)/2
 }
 viewer.onclick=e=>{if(e.target===pane||e.target===viewer)viewer.close()}
 viewer.onclose=()=>viewer.remove()
 document.body.append(viewer)
 viewer.showModal()
}
function figure([file,alt,type,credit,url,prompt,cc],cite=false){
 const src=file.startsWith('https:')?file:'study/'+file
 return `<figure><button type="button" class="figure-open" data-a="view-image" aria-haspopup="dialog" aria-label="查看大圖：${esc(alt)}"><img decoding="async" referrerpolicy="no-referrer" src="${src}" width="540" height="320" alt="${esc(alt)}"></button><figcaption><b>${esc(type)}</b>${cite?paras([prompt]):txt(esc(prompt),'')}${link(url,esc(credit))}${cc?link(cc,'授權條款'):''}</figcaption></figure>`
}
function source([s,url,category,pg]){
 // Resolve retired or unreliable links here so previously pinned articles benefit too.
 if(url=='https://www.britishmuseum.org/sites/default/files/2019-09/Arab_World_Resource_Web.pdf#page=27'){
  url='https://artsandculture.google.com/asset/stone-panels-from-the-south-west-palace-of-sennacherib-room-36-nos-8-10/rAGIgnhEtgM5NA'
  s='大英博物館｜西拿基立西南宮第 36 室第 8–10 幅浮雕，拉吉之役、戰利品與離城的居民（Google Arts & Culture）'
 }
 if(url.split('#')[0]=='https://research-repository.st-andrews.ac.uk/bitstream/handle/10023/3532/SeanCookPhDThesis.pdf'){
  url='https://research-repository.st-andrews.ac.uk/handle/10023/3532'
  s+='（從大學典藏頁開啟 SeanCookPhDThesis.pdf）'
 }
 if(url=='https://oracc.museum.upenn.edu/rinap/downloads/Grayson_Novotny_RINAP_3_2.pdf#page=38')url='https://epub.ub.uni-muenchen.de/31824/1/Grayson_Novotny_RINAP_3_2.pdf#page=38'

 let type=category||(/biblehub/.test(url)?'原文工具':/metmuseum|britishmuseum|art\.|museum/.test(url)?'館藏資料':/usccb|hkbs|bible.org|biblegateway/.test(url)?'經文及註釋':/map/.test(url)?'地圖':/thetorah/.test(url)?'研究文章':'參考資料')
 return '<small>'+esc(type)+(pg?' · '+esc(pg):'')+'</small>'+link(url,esc(s)+' ↗')
}
const markedPhrase=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<mark>$1</mark>')
function wordLines({lang,version,lines},notes){
 const dir=lang==='he'||lang==='arc'?'rtl':'ltr'
 const count='零一二三四五六七八九十'[lines.length]||lines.length
 const hasExcerpt=version&&lines.some(line=>line[2])
 const title=count+'句原文'+(hasExcerpt?'、直譯與'+version:'與直譯')+'對照'
 const book='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 4.5q5.1-1.9 9 1.5 4-3.4 9-1.5v14q-5.1-1.9-9 1.5-4-3.4-9-1.5Z"/><path d="M12 6v14"/></svg>'
 return '<details class="more-lines"><summary>'+book+esc(title)+'</summary>'+
 '<ol class="word-lines">'+lines.map(([original,literal,excerpt])=>
  '<li><div class="word-original"><bdi lang="'+esc(lang)+'" dir="'+dir+'">'+markedPhrase(original)+'</bdi></div>'+
  '<div><span>直譯</span>'+markedPhrase(literal)+'</div>'+
  (excerpt?'<div class="word-version"><span>'+esc(version)+'</span>'+markedPhrase(excerpt)+'</div>':'')+'</li>'
 ).join('')+'</ol>'+paras(notes)+'</details>'
}
function wordNote([term,pronunciation,gloss,reference,...notes],example){
 const hebrew=/[\u0590-\u05ff]/.test(term)
 // Keep the meaning and translation explanation visible. Only fold the examples and their further notes.
 const compare=example?.lines?.length
 return '<section class="word">'+
 '<div class="lexeme"><div class="script"><bdi lang="'+(hebrew?'he':'grc')+'" dir="'+(hebrew?'rtl':'ltr')+'">'+esc(term)+'</bdi></div>'+
 '<h3><strong>'+esc(gloss)+'</strong></h3></div>'+
 '<div class="sense"><i class="sound" dir="ltr">'+esc(pronunciation)+'</i><small>'+esc(reference)+'</small></div>'+
 (compare?paras(notes.slice(0,2))+wordLines(example,notes.slice(2)):paras(notes))+'</section>'
}
function familyTree([heading,...notes]){
 const branch=(name,relation)=>'<li><b>'+name+'</b><small>'+relation+'</small></li>'
 return section(heading,'<div class="family"><b>他拉</b><ul>'+branch('亞伯蘭','妻子撒萊')+branch('拿鶴','亞伯蘭的兄弟')+branch('哈蘭','兒子羅得')+'</ul></div>'+paras(notes))
}
// CNV groups the following verses inside a note on the first verse in some readers.
const cnvPassageNote=path=>({
 'ROM/16':'讀《新譯本》時，若看不見第 22 節，請按該節的註號，讀代筆者的問安。',
 'JHN/13':'讀《新譯本》第 32 節時，請按節首的註號看第一句，並留意後面的抄本說明。',
 'EPH/3':'讀《新譯本》時，若看不見第 15 節，請按該節的註號，讀天上地上的家族怎樣得名。',
 '1TI/3':'讀《新譯本》時，若看不見第 5 節，請按該節的註號，讀照料教會的問題。',
 '2PE/2':'讀《新譯本》時，若看不見第 8 節，請按該節的註號，讀這位義人為何傷痛。',
 'REV/16':'讀《新譯本》時，若看不見第 15 節，請按該節的註號，讀警醒的人有福的話。',
 'EPH/4':'讀《新譯本》時，若第 9–10 節沒有展開，請按第 9 節的註號，讀完關於降下和升上的兩句話。',
 'TIT/1':'讀《新譯本》時，若第 1 節直接跳到第 4 節，請按第 1 節的註號，讀完第 1 節後半至第 3 節。'
})[path]||''
function translationComparison(l,vbook){
 const [code,abbr]=vbook?[vbook.code,vbook.abbr]:({'詩篇':['PSA','詩'],'雅各書':['JAS','雅'],'馬可福音':['MRK','可']})[l.book]||['GEN','創']
 const prompt=l.compareNote||l.comparePrompt
 const textNote=[1300,1331,1362,1363,1371,1377,1399,1449].includes(l.day)?cnvPassageNote(l.readings[0][1]):''
 const versions=[['中文標準譯本','312'],['和合本修訂版','2625'],['新譯本','40']]
 if(l.compareGroups?.length){
  const groups=l.compareGroups.map(({ref,question,phrases,explanation,path:crossPath,versionRefs})=>{
   // For a comparison in another book keep its full reference and explicit chapter.
   const path=crossPath||code+'/'+ref.split(':')[0]
   const rows=versions.map(([label,id],i)=>{
    const phrase=markedPhrase(phrases[i])
    const verse=versionRefs?.[id]||ref
    const name=verse===ref?label:label+' '+verse
    return '<tr><th scope="row">'+scripture([name,path],id,verse)+'</th><td>'+phrase+'</td></tr>'
   }).join('')
   return '<div class="verse-group"><h3><span>'+esc(crossPath?ref:abbr+' '+ref)+'</span>'+esc(question)+'</h3>'+
    '<table><thead><tr><th scope="col">譯本</th><th scope="col">關鍵用詞（節錄）</th></tr></thead><tbody>'+rows+'</tbody></table>'+
    '<h4>細讀譯文</h4>'+paras([explanation])+'</div>'
  })
  return '<details class="compare grouped" open><summary>三譯本對讀 · '+esc(l.compareHeading||l.book)+'</summary>'+
   txt(l.day>=731?'按譯本名稱可閱讀所列經節。預計時間包括讀經、研讀和簡短回應。逐項對讀和延伸研究可以另留時間。':'按譯本名稱可閱讀所列經節。')+(textNote?txt(textNote):'')+groups.join('')+(l.compareCitations?paras([l.compareCitations]):'')+'</details>'
 }
 const refs=l.compareRefs||[l.words[0][3].match(/\d+:\d+/)[0]]
 const links=refs.map(ref=>{
  const path=code+'/'+ref.split(':')[0]
  return (refs.length>1?'<h3 class="gap">'+abbr+' '+ref+'</h3>':'')+
   '<div class="row wrap gap">'+versions.map(([label,id])=>scripture([label,path],id,ref)).join('')+'</div>'
 }).join('')
 return '<details class="compare" open><summary>三譯本對讀 · '+abbr+' '+refs.join('、')+'</summary>'+
  paras([prompt+(l.compareCitations||'')])+txt('按譯本名稱可閱讀所列經節。預計時間包括讀經、研讀和回應。逐節比較三個譯本和延伸閱讀可另選時間細讀。','muted')+links+'</details>'
}
const religionNotice='<aside class="muted gap religion-note"><small><b>研究說明</b>　本文介紹古代宗教信仰與神話，旨在理解聖經所處的歷史文化背景。相關神祇的稱謂沿用歷史及學術用語，並不代表對其神性或信仰的認同。</small></aside>'
function observation(l){
 const hint=l.rereadHint?section('再讀提示（選看）',paras([l.rereadHint]),'reread','',false):''
 // The old outlines belong to the unreviewed studies and older offline copies.
 const legacy=l.trail?.length&&!hint?'<ol>'+l.trail.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>':''
 return (l.observe?'<h3 class="observe">觀察問題</h3>'+paras([l.observe]):'')+hint+legacy
}
function studySection(l,a,i){
 const art=i?'':figure(l.image,true)
 const note=l.religionNote&&i===(l.religionSection??0)?religionNotice:''
 return prose(a)+art+note
}
function article(){
 if(!deep(by(selected)))return readingCard(by(selected))
 const l=lesson(selected),isMark=l.book==='馬可福音',isJames=l.book==='雅各書',isPs=isPsalmStudy(l),vbook=volume(l),g=l.guide,intro=g||l.kind==='書卷導論'
 let out=`<article>${studyInfo(l)}<h1>${l.title}</h1>${paras([l.lead])}${l.family?familyTree(l.family):''}`
 const guided=!!(g?.sample&&g?.research&&l.readings?.length)
 const passage=(r,i)=>row(scripture(r),btn('versions:'+i,'譯本對照','sm'))
 if(g){
  const outline=section('全卷閱讀地圖',paras([g.outlineNote])+l.outline.map(([r,b,p])=>'<details open><summary>'+r+'　'+b+'</summary>'+paras([p])+'</details>').join(''))
  if(guided){
   out+=prose(g.opening)+section('試讀一小段 · 自選',paras([g.sample])+passage(l.readings[0],0),'soft','books')+prose(g.names)+outline
  }else{
   if(l.readings?.length)out+=section(l.day>365?'讀前經文':'從卷首讀到卷末',l.readings.map(passage).join(''),'soft','books')
   out+=txt('今天先認識這卷書，文中的經節可留待日後逐段研讀。','soft top')+prose(g.opening)+prose(g.names)
  }
  out+=[g.authorship,g.audience,g.setting].map(prose).join('')+(l.atlas?link(l.atlas[1],'對照地圖 · '+l.atlas[0])+paras([l.atlas[2]]):'')+figure(l.image,true)+(l.religionNote?religionNotice:'')
  if(!guided)out+=outline
 }
 else out+=section(intro?'讀前經文':'先讀經文',l.readings.map(passage).join('')+
  (l.shortReading?row(scripture(l.shortReading)):'')+txt('YouVersion · 中文標準譯本（繁體）')+observation(l),'soft','books')+
  l.sections.map((a,i)=>studySection(l,a,i)).join('')
 if(l.mapNotes)out+=prose(l.mapNotes)
 out+=articleGuides(l.id)
 out+=section(g?'從原文認出全書的線索':'原文細讀',l.words.map(w=>wordNote(w,l.wordExamples?.[w[0]])).join('')+(l.comparisons||[]).map(a=>'<div class="soft">'+a.map(([t,s])=>'<p><b>'+esc(t)+'</b>　'+esc(s)+'</p>').join('')+'</div>').join(''),'words','pencil')
 if(!guided)out+=translationComparison(l,vbook)
 if(g)out+=(g.pair?prose(g.pair):'')+prose(g.themes)+prose(g.cautions)+section('帶着問題出發',paras(g.explore))
 else out+=prose(l.study)+(l.parallel?section('經文對讀',scripture(l.parallel)+paras([l.parallel[2]])):'')
 if(g&&l.parallel)out+=section('經文對讀',scripture(l.parallel)+paras([l.parallel[2]]))
 if(l.studyNotes)out+=section('延伸研究 · '+l.studyNotes[0],paras(l.studyNotes.slice(1)),'research','books',false)
 if(l.recap)out+=prose(l.recap)
 out+=section((intro?'讀前預備':'整合靈修')+' · '+l.devotion[0],paras(l.devotion.slice(1)),'soft','paw')+section('留一點時間默想',paras(l.questions)+btn('edit:'+l.id,icon('journal')+('寫在手帳'),'btn'))+section(intro?'讀經前的禱告':'回應禱告',paras([l.prayer]),'soft','quiet')+section('今日實踐',paras([l.action]))
 if(guided){
  const [heading,...notes]=g.research
  out+=section('延伸研究 · 成書與三譯本對讀','<h3>'+esc(heading)+'</h3>'+paras(notes)+translationComparison(l,vbook),'research','books',false)
  if(l.readings.length>1)out+=section('日後重溫的經文',l.readings.map((r,i)=>i?passage(r,i):'').join(''),'','',false)
 }
 out+=section('延伸閱讀',scripture(l.further)+paras([l.further[2]]),'','',!guided)+section('註釋與參考資料','<ol class="ref">'+l.sources.map(s=>'<li>'+source(s)+'</li>').join('')+'</ol>','','',!guided&&!(l.day>=731))
 if(!intro)out+=introLink(l,'重溫'+l.book+'導論')
 if(isPs){
  if(l.day===80&&l.recap)out+=section('回到詩篇第一篇，接着讀馬可福音',entry(psalmItems[1])+entry(all[l.day]))
  out+=btn('psalms','詩篇選讀 · 分組目錄　›','wide gap')
 }
 if(vbook){
  if(g&&vbook.code==='EXO')out+=section('從創世記到出埃及記',entry(by(95))+entry(all[156]))
  if(l.day===1095)out+=section('回望第三年',txt('選一段重讀，留意誰在看，誰在聽，誰還在等候。')+entry(all[730])+entry(all[742])+entry(all[899])+entry(all[963])+entry(all[999])+entry(all[1076])+btn('edit:'+l.id,'寫下第三年回顧','btn wide top'),'','',false)
  if(l.day===730)out+=section('回望第二年',entry(all[365])+entry(all[551])+entry(all[646])+btn('gift:'+legId(51),'查看第二年紀念章　›','wide gap'))
  if(l.day===365)out+=section('回望第一年',txt('翻開手帳，挑一條線索，記下一個今年才留意到的細節。下面的篇章可以留待日後重溫。')+
   section('一頓飯，誰預備給誰？',txt('創世記說上帝把食物賜給誰？馬可怎樣寫耶穌和門徒分餅？雅各又向誰追問一句平安的用處？')+entry(all[6])+entry(all[41])+entry(all[123]),'','',false)+
   section('離開埃及，後人記得甚麼？',txt('從約瑟留下的吩咐讀到過海。詩人重述這段歷史時，對自己人有甚麼提醒？希伯來書又為甚麼提起約瑟的骸骨？')+entry(all[154])+entry(all[170])+entry(all[176])+entry(all[250]),'','',false)+
   section('住在這片地上的人',txt('利未記怎樣稱呼寄居的人？摩西看見那片地以前，五姊妹已提出甚麼請求？她們要到哪一天才領到自己的份？')+entry(all[258])+entry(all[299])+entry(all[308])+entry(all[348])+entry(all[362]),'','',false)+
   section('重溫起點與整合研讀',entry(all[0])+entry(all[255]),'','',false)+
   txt('把一個還想追問的問題留給第二年。明天仍在約書亞記，跟着一位逃命的人來到城門。')+entry(all[365])+btn('gift:'+legId(24),'查看第一年紀念章　›','wide gap'))
  out+=btn(vbook.slug,vbook.name+' · 全卷目錄'+'　›','wide gap')
 }
 if(isJames){
  if(g)out+=section('這十一日的前後',txt('第 119 日回顧雅各的經歷，第 131 日回到約瑟與哥哥們的故事。')+entry(by(70))+entry(by(71)))
  out+=btn('james','雅各書 · 全卷目錄　›','wide gap')
 }
 if(isMark)out+=btn('mark','馬可福音 · 全卷目錄　›','wide gap')
 return out+foot(by(l.id))
}
let lastY=0
// No saved scroll offsets or fold state. Keep the current article ID only.
function startArticle(){
 lastY=0;head.classList.remove('hide')
 scrollTo(0,0);track()
 const id=selected
 requestAnimationFrame(()=>{if(page==='read'&&selected===id){scrollTo(0,0);lastY=0;head.classList.remove('hide');track()}})
}
window.addEventListener('pageshow',e=>{if(e.persisted&&page==='read')startArticle()})
function track(){if($('#track'))$('#track').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'}
window.addEventListener('scroll',()=>{
 if(page!=='read'||dialog.open)return
 track();if(Math.abs(lastY-scrollY)>7||scrollY<55){head.classList.toggle('hide',scrollY>65&&scrollY>lastY);lastY=scrollY}
},{passive:true})
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&today!==iso()){today=iso();if(page==='today'&&!dialog.open)draw()}})
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'){e.target.hidden=true;e.target.parentElement.insertAdjacentHTML('beforeend','<span class="small">圖片未載入 · 可查看下方館藏連結</span>')}},true)
const finishedBooks=()=>canon.filter(b=>mainReadings[b].length&&mainReadings[b].every(done)).length
function progress(){
 let part=0,gen=0,mrk=0,jas=0,ps=0
 for(let l of all.filter(x=>done(x.id)))for(let [,,a,b,c] of l.refs){part+=(b-a+1)/c;if(l.gen)gen+=(b-a+1)/c;if(l.book==='馬可福音')mrk+=(b-a+1)/c;if(l.book==='雅各書')jas+=(b-a+1)/c;if(l.book==='詩篇')ps+=(b-a+1)/c}
 modal('我的進度',`${btn('bag','我的郵票與護照　'+albumCount()+' / 66 卷','btn wide gap')}<div class="soft stack top"><h2>創世記　${count()} / 95 段</h2><p>創世記經文　${(gen/50*100).toFixed(2)}%</p><h2>馬可福音　${markDone()} / 41 篇</h2><p>馬可福音經文　${(mrk/16*100).toFixed(2)}%</p><h2>詩篇選讀　${psalmDone()} / ${psalmItems.length} 篇</h2><p>全卷詩篇經文　${(ps/150*100).toFixed(2)}%</p><h2>雅各書　${jamesDone()} / 11 篇</h2><p>雅各書經文　${(jas/5*100).toFixed(2)}%</p>${vols.map(v=>'<h2>'+v.name+'　'+volProgress(v)+' 篇</h2>').join('')}<p>全程　${totalDone()} / 1,460 日</p><p>全本經文進度　${(part/1189*100).toFixed(3)}%</p></div>${txt('每章按已讀經節比例計算。導論、專題、整合及總結只計入篇數。','muted gap')}${btn('route:0','查看四年全程','primary wide')}`)
}
const hasNote=n=>state.notes[n]?.lines.some(s=>s.trim())
function journal(){
 return title('journal','我的手帳')+tabs('notesTab',['讀經筆記','收藏'],notetab)+btn('edit:'+focus().id,icon('pencil')+'Day '+pad(focus().day)+' · 寫筆記','primary wide')+'<input id="qnotes" type="search" class="top" aria-label="搜尋手帳" placeholder="搜尋篇名、經文或筆記"><div id="entries">'+entries('')+'</div>'+pair(btn('export','匯出筆記','btn'),btn('print','列印筆記','btn'))
}
// Older backups use three guided fields followed by free text. Read all four without rewriting them on open.
const noteText=n=>(state.notes[n]?.lines||[]).filter(s=>s.length).join('\n\n')
function entries(q){
 const query=q.toLowerCase()
 const ls=all.filter(l=>(notetab===1?state.stars[l.id]:hasNote(l.id))&&[l.name,l.title,noteText(l.id)].join('').toLowerCase().includes(query))
  .sort((a,b)=>(state.notes[b.id]?.time||0)-(state.notes[a.id]?.time||0))
 return ls.map(l=>`<section class="paper note">${row('<small>Day '+pad(l.day)+'　'+l.name+'</small>',btn('star:'+l.id,bookmark(l.id)))}<h3>${l.title}</h3>${notetab===0?txt(esc(noteText(l.id)),'notes'):txt(done(l.id)?'完成於 '+state.done[l.id]:'未完成')}${pair(btn('read:'+l.id,'研讀文章','btn'),btn('edit:'+l.id,hasNote(l.id)?'編輯筆記':'寫筆記','btn'))}</section>`).join('')||'<div class="soft gap center">'+icon('quiet')+txt(q?'沒有相符記錄。':['從研讀頁右上角的鉛筆，寫下第一則筆記。','按研讀頁右上角的書籤收藏篇章。'][notetab])+'</div>'
}
let noteId=0
function edit(n){
 noteId=n
 modal('Day '+pad(dayOf(n))+' · '+by(n).name,txt(by(n).title,'gap')+`<textarea rows="9" data-note="3" aria-label="自由筆記" placeholder="寫下來…"></textarea><p class="muted" id="saved">自動儲存在這部裝置</p>${pair(btn('save','儲存筆記','primary'),btn('notes','查看手帳','btn'))}`)
 $('dialog textarea[data-note]').value=noteText(n)
}
function persistNote(){
 const text=$('dialog textarea[data-note]').value
 // Keep the v1 free-text slot for backups and sync with older devices.
 if(text!==noteText(noteId))state.notes[noteId]={lines:['','','',text],time:Date.now(),mode:1}
 let ok=save();$('#saved').textContent=ok?'✓ 已儲存於本機':'儲存失敗，請複製筆記後再離開。';return ok
}
dialog.addEventListener('close',()=>{if(page==='notes'&&$('#entries'))$('#entries').innerHTML=entries($('#qnotes').value)})
function download(filename,s,type='text/plain'){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:type+';charset=utf-8'}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function notebook(){return '我的讀經手帳\n\n'+all.filter(l=>hasNote(l.id)).map(l=>'Day '+l.day+'　'+l.name+'　'+l.title+'\n\n'+noteText(l.id)).join('\n\n──────────\n\n')}

// Unlock rules are independent of reading order and earlier chapters.
// Companions mark a reading unit. Store stable lesson IDs, never day numbers.
// The much shorter field-note lists are still used for links and museum notes.
const companionUnits={
 trackpaws:{name:"從蒙召到亞伯拉罕的足跡，誰因信成為一家？",ids:[11281,11282,11283,11284,11285,11286,11287]},
 westwardpaws:{name:"在神的憐憫裏，怎樣用身體彼此服事？",ids:[11297,11298,11299,11300,11301,11302,11303]},
 pleapaws:{name:"從腰帶到鎖鏈，被拘押的人怎樣為主作證？",ids:[11304,11305,11306,11307,11308,11309,11310,11311,11312]},
 stridepaws:{name:"從第一天起，誰和保羅一起為福音出力？",ids:[11318,11319,11320,11321,31322,11324,11325,11326,11327,11328,11329]},
 vinelovepaws:{name:"從洗腳到為後來相信的人禱告，主怎樣愛到底？",ids:[11332,11333,11334,11335,11336,11337,11338,11339,11340,11341]},
 writerpaws:{name:"從被捕到海邊，誰看見、作證，又把事情寫下來？",ids:[11342,11343,11344,11345,11346,11347,11348,11349,11350,11351]},
 braidpaws:{name:"從聽見福音到傳閱書信，誰使眾人連在一起？",ids:[11352,11353,11354,11355,11356,11357,11358]},
 peacepaws:{name:"基督使雙方和好，這群人怎樣一起站穩？",ids:[21359,11359,11360,11361,11362,11363,11364,11365,11366,11367,11368]},
 loafpaws:{name:"從留下的託付到末後的叮囑，誰來照料神的家？",ids:[11369,11370,11371,11372,11373,11374,11375,31376]},
 winterpaws:{name:"從克里特的託付到最後的叮囑，誰能接替，誰能同行？",ids:[21378,11378,11379,11380,21381,11381,11382,11383,11384,11385,11386,11387]},
 guestpaws:{name:"從分散各地到末了的問安，寄居的人怎樣一同站穩？",ids:[11388,11389,11390,11391,11392,11393,11394,31395,11397]},
 guardpaws:{name:"兩封信都提醒人，知道以後怎樣防備，又靠誰站立？",ids:[21398,31398,11400,11401,21402,11402,11403,11404]},
 givepaws:{name:"從生命的見證讀到眼前的弟兄，怎樣知道自己在愛裏？",ids:[11405,11406,11407,11408,11409,11410,31411,11413,11414,11415]},
 namepaws:{name:"兩封短信從哪裏來？真理與愛把哪些人連在一起？",ids:[21416,11416,21417,11417,11418]},
 bowlofpraise:{name:"從眾教會的耳朵到萬物的頌讚",ids:[11419,11420,11421,11422,11423,11424,11425,11426]},
 standwhite:{name:"從揭印時的呼求，到第七枝號的敬拜",ids:[11427,11428,11429,11430,11431,11432,11433,11434]},
 singcymbal:{name:"從求祢救我到凡有氣息的",ids:[11435,11436,11437,11438,11439,11440,11441,11442,11443]},
 portgazer:{name:"誰能勝過獸？從天上的爭戰到港口的哀聲",ids:[11444,31445,11447,11448,11449,11450,11451]},
 sharewater:{name:"從赴席的邀請到生命水的呼喚",ids:[11452,11453,11454,11455,11456,11457,11458,11459,11460]},
 frondpaws:{name:"從拉撒路的墳墓到棕枝下的歡呼，誰信所聽見的？",ids:[11275,11276,11277,11278,11279,11280]},
 lambpaws:{name:"從有人被趕出去，到羊聽見牧人的聲音跟他走",ids:[11271,11272,11273,11274]},
 lenspaws:{name:"從節期裏的議論到聖殿裏的爭辯，誰肯先聽？",ids:[11265,11266,11267,11268,11269,11270]},
 mendpaws:{name:"從把答允的捐項辦成，到為教會得以完全而祈求",ids:[11255,11256,11257,11258,11259,31260,11262,11263,11264]},
 visitpaws:{name:"從保羅沒有再去哥林多，到提多來到馬其頓",ids:[21248,11248,11249,11250,11251,11252,11253,11254]},
 loadpaws:{name:"從一個身體的眾肢體，到信末有名字的同工",ids:[11241,11242,11243,11244,11245,11246,11247]},
 placepaws:{name:"從一家人怎樣相待，到聚會吃飯時怎樣顧及別人",ids:[11234,11235,11236,11237,11238,11239,11240]},
 roundcanpaws:{name:"從聽聞紛爭，到看清栽種和澆灌的人各領了甚麼",ids:[11227,11228,11229,11230,11231]},
 staycatpaws:{name:"從井旁求水，到聽見生命的話還願意同行",ids:[11219,11220,11221,11222,11223,11224,11225,11226]},
 garlandpaws:{name:"從約翰為光作證，到他因新郎的聲音歡喜",ids:[11211,11212,11213,11214,11215,11216,11217,11218]},
 doughpaws:{name:"從為受苦者禱告到勉勵行善不喪志",ids:[21206,11206,31207,11209,11210]},
 meetpaws:{name:"從分離時的掛念到一起聽完這封信",ids:[11197,11198,11199,11200,11201,31202,11204,11205]},
 voiceletter:{name:"從安提阿出發，到安提阿聽見覆信",ids:[11182,11183,11184,11185,11186]},
 twinbasket:{name:"從安提阿分開的飯桌到彼此分擔",ids:[11171,11172,31173,11175,11176,11177,11178,11179,11180,11181]},
 sproutpaws:{name:"從耶路撒冷的供給到神的道傳開",ids:[11161,11162,11163,11164,11165,11166,11167,11168,11169,11170]},
 prayerpaws:{name:"在耶路撒冷，從等候到禁令之後仍開口",ids:[11154,11155,11156,11157,11158,11159,11160]},
 fishdish:{name:"從逾越節的餅到復活那天的魚",ids:[11142,11143,11144,11145,11146,11147,11148,11149,11150,11151]},
 earlystep:{name:"天一亮，再到殿裏聽祂",ids:[11125,11138,11139,11140,11141]},
 dawnshawl:{name:"從地極到海極",ids:[11126,11127,11128,11129,11130,11131,11132,11133,11134,11135,11136,11137]},
 findpaw:{name:"誰肯進這一家？",ids:[11116,11117,11118,11119,11120,11121,11122,11123,11124]},
 lampwatch:{name:"從進屋祝平安到門前的叩門聲",ids:[11108,11109,11110,11111,11112,11113,11114,11115]},
 listenpaw:{name:"從困苦人的心願到眾使者的歌聲",ids:[11096,11097,11098,11099,11100,11101,11102,11103,11104,11105,11106,11107]},
 opencat:{name:"誰接待誰，從百夫長到路上的村莊",ids:[11090,11091,11092,11093,11094,11095]},
 waxcat:{name:"路加的序言與兩個孩子",ids:[11077,11078,11079,11080,11081,11082]},
 unrollcat:{name:"五篇兩約之間歷史專題",ids:[11072,11073,11074,11075,11076]},
 cupcat:{name:"從呼求到大會中感謝",ids:[11062,11063,11064,11065,11066,11067,11068,11069,11070,11071]},
 heedcat:{name:"從你們卻說到彼此談論",ids:[21057,31057,31059,11061]},
 tellcat:{name:"從述說災情到世代安居",ids:[11051,11052,11053,11054,11055,11056]},
 masoncat:{name:"從查看廢墟到城門交託",ids:[11037,31038,11040,11041,11042,11043,11044]},
 stepscat:{name:"上行之詩十五首",ids:[31027,11029,31030,11032,31033,31035]},
 feastcat:{name:"從王的宴席到各家分送食物",ids:[11016,11017,11018,11019,11020,11021,31022,11024,11025,11026]},
 cordcat:{name:"從夜間異象到廣場上的孩子",ids:[21002,11002,11003,31004,31006,11008,11009]},
 basincat:{name:"從詔令到獻殿",ids:[10988,10989,10990,10991,10992,10993,10994]},
 clapcat:{name:"從節期的呼聲到普世的歡呼",ids:[10967,10968,30969,10971,10972,10973,10974,10975]},
 cradlecat:{name:"從安慰百姓到走出巴比倫",ids:[10950,10951,10952,10953,10954,10955,30956,10958]},
 watchcat:{name:"聽見警告以後",ids:[10897,10904,10905,10909,10913,10915,10936]},
 windowcat:{name:"在王宮裏事奉誰",ids:[10916,10917,10918,10919,10920,10921,10922]},
 singer:{name:'從有福的人到受造世界的讚美',ids:[20073,10073,10074,10075,10076,10077,10078,10079]},
 letter:{name:'從聽道、行道到舌頭與智慧',ids:[10119,10120,10121,10122,10123,10124,10125]},
 trailcat:{name:'摩西蒙召與以色列人出發',ids:[10157,10158,10159,10166,10167,10168,10169]},
 priestcat:{name:'從祭司就職到贖罪日',ids:[10231,10232,10233,10234,10235,10236,10237,10238,10239]},
 scoutcat:{name:'從西奈出發到百姓拒絕進入迦南',ids:[10273,10274,10275,10276,10277,10278,10279]},
 scrollcat:{name:'重刻石版與交託律法書',ids:[10314,10315,10316,10317,10339,10340,10341,10342,10343]},
 horncat:{name:'過約旦河、耶利哥與艾城',ids:[10346,10347,10348,10349,10350,10351,10352]},
 valorcat:{name:'從士師興起到基甸的家',ids:[10367,10368,10369,10370,10371,10372,10373]},
 gleanercat:{name:'田角的吩咐與路得的故事',ids:[10257,10386,10387,10388,10389,10390,10391]},
 boycat:{name:'牧童受膏與逃亡的開始',ids:[10443,10444,10445,10446,10447,10448,10449]},
 courtcat:{name:'從為掃羅彈琴到迎接約櫃',ids:[10443,10471,10472,10473,10474,10475,10476]},
 taxcat:{name:'耶穌醫治、呼召與差遣',ids:[10426,10427,10428,10429,10430,10431,10432]},
 disciplecat:{name:'從湖邊蒙召到復活後受差',ids:[10399,10536,10537,10538,10539,10540,10541,10542,10543,10544]},
 gatecat:{name:'從守門的家族到聖殿分工',ids:[10552,10553,10554,10555,10556,10557,10558,10559,10560]},
 craftcat:{name:'所羅門求智慧、建殿與獻殿',ids:[10566,10567,10568,10569,10570,10571,10572]},
 vinecat:{name:'雅歌全卷',ids:[20587,10587,10588,10589,10590,10591,10592,10593,10594]},
 marketcat:{name:'箴言裏的買賣與待人之道',ids:[10596,10597,10598,10599,10600,10601,10602]},
 seedcat:{name:'從凡事有時到趁早撒種',ids:[10612,10613,10614,10615,10616,10617,10618,10619,10620]},
 prophetcat:{name:'亞哈作王時的先知',ids:[10626,10627,10628,10629,10630,10631,10632,10633,10634]},
 deercat:{name:'義人受苦的禱告',ids:[10654,10655,10656,10657,10658,10659,10660,10661,10662,10663]},
 starcat:{name:'約伯仰望星宿，直到神從旋風回答',ids:[10643,10672,10673,10674,10675,10676,10677,10678]},
 oilcat:{name:'以利沙接過外衣以後',ids:[10684,10685,10686,10687,10688,10689,10690]},
 figcat:{name:'從列國受審到大衛倒塌的帳幕重建',ids:[10701,10702,10703,10704,10705,10706,10707,10708,10709]},
 lilycat:{name:'從消散的朝露到重新開花',ids:[10716,10717,10718,10719,10720,10721,10722,10723,10724]},
 sailcat:{name:'約拿書全卷',ids:[10725,10726,10727,10728,10729,10730]},
 troughcat:{name:'以賽亞的呼召與百姓的耳朵',ids:[20731,10731,10732,10733,10734,10735,10736,10737]},
 surveyorcat:{name:'彌迦書全卷',ids:[20765,10765,30766,30768,10770,10771,10772]},
 palmscat:{name:'所羅門建殿與獻殿的禱告',ids:[20793,10793,10794,10795,10796,10797,10798]},
 pausecat:{name:'西番雅書與哈巴谷書',ids:[10809,10810,10811,10812,10813,10814,10815,10816,10817,10818]},
 seasoncat:{name:'耶利米蒙召與百姓不肯聽的話',ids:[10833,10834,10835,10836,10837,10838,10839,10840]},
 crossroadcat:{name:'耶利米哀歌與俄巴底亞書',ids:[10886,10887,10888,10889,10890,10891,10892,10893,20894,10894,10895]},
}
const rewards=[
 ['古巴比倫印紋',5,'star','讀到第四日，記下光體與時節的關係。'],
 ['庭園模型',8,'tree','細看樹蔭和水池的佈局。模型來自埃及，只供對照。'],
 ['園丁旅伴','u1','garden','樹苗與綠色領巾呼應耕耘、看管園子的工作。',8],
 ['洪水泥版',19,'tablet','跨文化閱讀時，先分辨兩個故事各自關注甚麼。'],
 ['巴比倫磚牆',26,'village','後世城牆的記錄可供比較建城技術，不能用來認定塔的位置。'],
 ['遠行旅伴','u3','travel','帳棚和行囊標示旅途中的停留與遷移。',30],
 ['宴飲印章',33,'seal','觀察印章上的人物與器物，回看故事中人物如何交往。'],
 ['蛙形砝碼',47,'frog','觀察砝碼的造型，想想買地時如何量出銀子的重量。'],
 ['牧羊旅伴','u5','shepherd','牧杖和羊群呼應雅各看守牲畜的歲月。',60],
 ['糧倉模型',76,'village','留意量穀、搬運與記錄，觀察不同的分工。'],
 ['書記旅伴','u7','scribe','書寫板代表記錄糧食的工作。',76],
 ['木棺',94,'coffin','對照不同地域的喪葬習慣，不把展品認作約瑟的木棺。'],
 ['創世記','book','book','你已讀完創世記全卷經文。'],
 ['星空下的旅人','secret','sky','重讀與出發、應許和盼望有關的三篇研讀。']
]
// Stable legacy IDs 0–13. New collection IDs are appended, never reordered.
const canon='創世記 出埃及記 利未記 民數記 申命記 約書亞記 士師記 路得記 撒母耳記上 撒母耳記下 列王紀上 列王紀下 歷代志上 歷代志下 以斯拉記 尼希米記 以斯帖記 約伯記 詩篇 箴言 傳道書 雅歌 以賽亞書 耶利米書 耶利米哀歌 以西結書 但以理書 何西阿書 約珥書 阿摩司書 俄巴底亞書 約拿書 彌迦書 那鴻書 哈巴谷書 西番雅書 哈該書 撒迦利亞書 瑪拉基書 馬太福音 馬可福音 路加福音 約翰福音 使徒行傳 羅馬書 哥林多前書 哥林多後書 加拉太書 以弗所書 腓立比書 歌羅西書 帖撒羅尼迦前書 帖撒羅尼迦後書 提摩太前書 提摩太後書 提多書 腓利門書 希伯來書 雅各書 彼得前書 彼得後書 約翰一書 約翰二書 約翰三書 猶大書 啟示錄'.split(' ')
const featured=['創世記','馬可福音','詩篇','雅各書'],others=canon.filter(b=>!featured.includes(b))
const bookPrizes=canon.map((b,j)=>j?13+j:12)
const scenes=[
 '三色貓抬頭看星。亞伯蘭還沒有孩子，上帝就帶他走到帳棚外，叫他數算眾星。創 15:1–6',
 '橘貓坐在湖上的船裏。門徒熟悉這片水域，風浪平息後，他們卻發現自己還不認識同船的那一位。可 4:35–41',
 '黑白貓在溪旁彈琴。從第一篇溪邊的樹，到最後一篇加入讚美的各種樂器，詩人邀請誰一起唱？詩 1、150',
 '銀虎斑抱着餅趕路。當弟兄姊妹缺少每天的食物，一句祝福可以怎樣成為手上送出的幫助？雅 2:14–17'
]
const firstLegs=[
 ['萬族與方舟','洪水過後，弓掛在雲中。巴別的人卻想把自己的名留在地上。家譜一路收窄到他拉一家，先記下這個名字。','創世記 1:1–11:26'],
 ['加利利湖','在巴別，人忙着為自己立名。來到約旦河邊，耶穌還未呼召門徒，天上的聲音已經怎樣稱呼他？彼得的答案要到路上才聽見。','馬可福音 1–8'],
 ['帳棚與星空','彼得為何不能接受耶穌將要受苦？把這個問題留到第 81 日。重讀創 11:26–27，接回他拉一家。上帝呼召一個人離開家鄉，為何又提到地上萬族？','創世記 11:27–25:18'],
 ['溪邊的歌','從曠野裏呼喊的孩子，讀到溪水旁的樹。把亞伯拉罕看過的星空帶進詩篇第八篇，這一次，仰望的人問了甚麼？','詩篇 1、2、8、19、29、33、104'],
 ['山上的聲音','重看第 48 日彼得的回答，再想起詩篇第二篇的兒子和第二十九篇的聲音。山上的門徒受吩咐要聽誰？走到十字架下，又是誰認出他？','馬可福音 9–16'],
 ['渡口重逢','耶穌曾問門徒在路上爭論甚麼。帶着他們爭論誰為大的問題，回到以撒家爭長幼的兄弟。創 25:9 的兩兄弟一起埋葬父親。到創 35:29，同一件事落在誰身上？','創世記 25:19–36:43'],
 ['聽見與行動','以撒和利百加各自偏愛一個兒子。約瑟還沒開口講夢，先讀雅各書，看看兩個穿着不同的人走進聚會時，誰獲邀坐好位，誰被叫到一旁站着或坐在引座者的腳凳旁。','雅各書 1–5'],
 ['糧倉與家人','帶着雅各書對舌頭的提醒，先看創 37:4，再聽約瑟講夢。到創 50:21，誰開口安慰人，又答應供養誰？','創世記 37:1–50:26'],
 ['天地、萬族與一家人','創世記以天地開始，以留在埃及的棺木作結。回望這八段，哪一次重讀，令你對一個人改了看法？把約瑟的囑咐帶到出埃及記，再聽一次雅各眾子的名字。','Day 1–155']
]
const legBase=79,legLists=route.segments.slice(0,8).map(s=>all.slice(s.start-1,s.end)).concat([all.slice(0,155)])
rewards.push(...canon.slice(1).map(b=>[b,'book','book','']),
 ...firstLegs.map(([name,note],i)=>[name,legLists[i].map(l=>l.id),'leg',note]),
 ['湖畔旅伴',markItems.slice(0,7).map(l=>l.id),'lake','藍色領巾配上漁網。再看西門和安得烈放下的是甚麼，雅各和約翰離開時還有誰留在船上。',10031],
 ['詩歌旅伴',companionUnits.singer.ids,'singer','嫩綠領巾讓人想起溪邊的樹。試把詩篇第一篇開頭和第二篇結尾的「有福」連起來讀。',10073],
 ['送信旅伴',companionUnits.letter.ids,'letter','靛藍領巾和一封信。讀雅各書的上款時，想想這封信要去到哪些散居各地的人手裏。',10119],
 ['麻繩漁網',10031,'net','看看捲起來的漁網。捕魚以外，誰要花時間整理這張網？'],
 ['香膏瓶',10092,'jar','這件小玻璃瓶讓人想像香料怎樣盛載。馬可記下的女人拿着玉瓶，她做了甚麼令旁觀者不滿？'],
 ['弓形豎琴',10078,'harp','沿着弧形木架找琴弦的位置。埃及館藏供比較形制，詩篇第三十三篇提到哪些樂器？'],
 ['銀鏡',10121,'mirror','看過鏡子，轉身便忘記。雅各如何用一個日常動作，說明聽道與行道的距離？'])
// Keep the first 95 rewards at their original indexes, including the Day 154 milestone.
const legId=k=>k<9?k+legBase:k<16?k+86:k<37?k+94:k<44?k+123:k+140
const legIndex=i=>i<95?i-legBase:i<110?i-86:i<160?i-94:i<184?i-123:i-140
const journeyNotes=[
 ['海邊的歌','百姓從磚窯走到海邊，才唱完又要找水。接下來七天，聽失眠的人、父母和會眾怎樣重述這條路。'],
 ['海中腳蹤','同一段歷史，詩人有時追問、有時認罪、有時一再唱出慈愛。帶着這些聲音回到曠野，看看今天的食物從哪裏來。'],
 ['西奈山下','百姓在山下答應聽從，摩西走進雲裏。先翻到希伯來書，聽見聲音的人怎樣回應？'],
 ['幔內的錨','講員說到先行者進入幔內。回到出埃及記，沿着會幕的路走一次，看看這道幔子隔開甚麼。'],
 ['雲彩停留','雲彩遮蓋會幕，耶和華的榮光充滿帳幕，摩西不能進去。翻開利未記，從會幕中傳來的話要交給誰？'],
 ['營內營外','跟着祭司走進去，再跟着人和祭牲走到營外。回到希伯來書，這兩個方向都會再出現。'],
 ['走出營外','希伯來書從幔內走到營外。回到利未記十七章，看看營內和營外的人宰殺牲畜時，怎樣看待流出來的血。']
]
journeyNotes.forEach(([name,note],j)=>{
 const s=route.segments[j+8],ls=all.slice(s.start-1,s.end)
 firstLegs.push([name,note,s.label]);legLists.push(ls)
 rewards.push([name,ls.map(l=>l.id),'leg',note])
})
const bookId=b=>bookPrizes[canon.indexOf(b)]
const mainReadings=Object.fromEntries(canon.map(b=>[b,all.filter(l=>l.book===b&&l.refs.length).map(l=>l.id)]))
function needed(r){
 const x=r[1]
 return Array.isArray(x)?x:typeof x==='number'?[x]:x==='secret'?[1,34,95]:x==='book'?mainReadings[r[0]]:unit(x.slice(1)).map(l=>l.id)
}
const missing=r=>needed(r).filter(n=>!done(n)),got=i=>state.prizes.includes(i)
const dateOf=i=>state.collected[i]||''
// Keep retired slots in saved journals so later collection IDs never shift.
const collectible=i=>i!==0&&i!==13
function unlock(){
 const newItems=[]
 rewards.forEach((r,i)=>{
  if(!collectible(i))return
  const ids=needed(r)
  if(!ids.length||!ids.every(done))return
  if(!got(i)){state.prizes.push(i);newItems.push(i)}
  if(!dateOf(i))state.collected[i]=ids.map(n=>state.done[n]).sort().at(-1)
 })
 return newItems
}
function postage(b){
 const collected=got(bookId(b))
 const j=featured.indexOf(b),k=j<0?others.indexOf(b):j,size=j<0?4:2
 const sheet=j<0?'cats'+Math.floor(k/16):'companions'
 const pos=p=>100*p/(size-1)+'%'
 const artStyle=collected?' style="background-image:url('+sheet+'.webp);background-size:'+size*100+'%;background-position:'+pos(k%size)+' '+pos(Math.floor(k/size)%size)+'"':''
 return '<span class="ticket '+(collected?'inked':'waiting')+'"><span class="portrait"'+artStyle+'></span><span class="caption">'+b+'</span></span>'
}
const colors=['#96512d','#286879','#487342','#9d3f43','#624886']
function seal(name,top,bottom,color){
 const w=name.length
 return '<svg class="postmark" viewBox="0 0 148 134" aria-hidden="true" style="color:'+color+'"><g transform="rotate(-9 74 67)" text-anchor="middle" font-weight="750" fill="currentColor"><g stroke="currentColor" fill="none"><circle cx="74" cy="67" r="62" stroke-width="3"/><circle cx="74" cy="67" r="57" stroke-dasharray="5 2" stroke-width="1.5"/><path d="M19 54H129M19 80H129" stroke-width="2"/></g><g transform="translate(74 27)"><ellipse cy="5" rx="7" ry="4"/><circle cx="-8" r="2.6"/><circle cx="8" r="2.6"/><circle cx="-3" cy="-4" r="2.6"/><circle cx="3" cy="-4" r="2.6"/></g><text x="74" y="48" font-size="12">'+top+'</text><text x="74" y="74" font-size="'+Math.min(19,107/w)+'">'+name+'</text><text x="74" y="99" font-size="13">'+bottom+'</text><path d="M51 107H97" stroke="currentColor" stroke-width="2"/></g></svg>'
}
const hiddenSeal='<span class="hidden-seal"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg><span class="sr-text">尚未解鎖</span></span>'
function bookSeal(b){
 const i=bookId(b),j=canon.indexOf(b)
 if(!got(i))return hiddenSeal
 return seal(b,'全卷 · '+pad(j+1),esc(dateOf(i)||'已收藏'),colors[(featured.includes(b)?featured.indexOf(b):j)%5])
}
function legSeal(k){
 const i=legId(k)
 if(!got(i))return hiddenSeal
 return seal(firstLegs[k][0],k===51?'第二年紀念':k===24?'365 日紀念':k===8?'155 日紀念':'旅程 · '+pad(k>24?k-1:k>8?k:k+1),esc(dateOf(i)||'已收藏'),colors[k%5])
}
function stampPair(b){return '<div class="stampPair">'+postage(b)+bookSeal(b)+'</div>'}
function stampPage(b){
 const i=bookId(b),r=rewards[i],ids=needed(r),left=missing(r),j=featured.indexOf(b)
 modal(b+' · 旅行護照',stampPair(b)+txt(got(i)?'已收藏　'+esc(dateOf(i)):'主讀經文　'+(ids.length-left.length)+' / '+ids.length+' 段','center accent gap')+
 (j<0?'':txt(scenes[j],'gap'))+(b==='詩篇'?txt('第 73–80 日可得「溪邊的歌」紀念章，第 175–181 日可得「海中腳蹤」紀念章，另有第 288–293 日「晨光之歌」及第 327–332 日「腳前的燈」。詩篇全卷共 150 篇，分為 121 段主讀經文。讀齊後可獲全卷郵票和護照章。','soft top')+btn('gift:82','查看八日紀念章','btn wide gap'):'')+
 (left.length?txt((got(i)?'你的收藏已保留。':'讀齊主讀經文，郵票就會添上色彩，同時蓋上日期章。')+'導論、專題、整合及總結不計。','muted gap')+btn('read:'+left[0],'接着讀　Day '+dayOf(left[0])+' · '+by(left[0]).name,'primary wide top')+'<details class="top"><summary>待讀經文 · '+left.length+' 段</summary>'+left.map(n=>entry(by(n))).join('')+'</details>':btn('book:'+books.findIndex(x=>x.name===b),'重溫'+b,'btn wide top')))
}
function stampGrid(names){
 return '<div class="stamps">'+names.map(b=>{
  const i=bookId(b),a=mainReadings[b],label=got(i)?esc(dateOf(i)||'已收藏'):a.filter(done).length+' / '+a.length+' 段'
  return btn('gift:'+i,postage(b)+'<small>'+(got(i)?'✓ ':'')+label+'</small>','postal')
 }).join('')+'</div>'
}
function legPage(k){
 const i=legId(k),ls=legLists[k],s=firstLegs[k],left=ls.filter(l=>!done(l.id)),next=left[0]
 modal(s[0],legSeal(k)+txt(s[2]+' · '+(ls.length-left.length)+' / '+ls.length+' 日','center accent')+txt(s[1],'gap')+
 (got(i)?txt('已收藏　'+esc(dateOf(i)),'center gap'):txt('完成這段的所有研讀日便可蓋章，包括導論、專題和回顧。可隨時補讀。','muted gap'))+
 (next?btn('read:'+next.id,'接着讀　Day '+next.day,'primary wide top'):'')+
 (k===51?btn('edit:'+all[729].id,'寫下第二年回顧','btn wide top')+left.map(entry).join(''):k===24?btn('edit:'+all[364].id,'寫下第一年回顧','btn wide top')+left.map(entry).join(''):k===8?btn('edit:95','寫下旅程回顧','btn wide top')+firstLegs.slice(0,8).map(([name],j)=>btn('gift:'+(legBase+j),name,'line wide')).join(''):ls.map(entry).join('')))
}
const use=(n,x,y,s=1)=>`<use href="#${n}" transform="translate(${x} ${y}) scale(${s})"/>`
const picture=(s,locked=false)=>`<svg viewBox="0 0 140 108" class="art${locked?' silhouette':''}" aria-hidden="true">${s}</svg>`
const palDescriptions={
 "guide": "攤開地圖的三色貓",
 "garden": "戴草帽、捧着小樹苗的橘貓",
 "travel": "背着行囊和睡墊的暹羅貓",
 "shepherd": "拿着牧杖、摟着小羊的灰虎斑貓",
 "scribe": "在木板上記錄糧食的黑白貓",
 "lake": "在小船上守着漁網的橘白貓",
 "singer": "閉上眼睛彈琴唱歌的長毛貓",
 "letter": "繫靛藍領巾的銀虎斑貓，抱着一封用紅蠟封口的信奔跑",
 "trailcat": "戴着頭巾、坐在草鞋旁的三色貓"
}
const palArt=(kind,locked=false)=>'<img class="art pal pal-'+kind+(locked?' silhouette':'')+'" src="pals/'+kind+'.webp" width="400" height="400" alt="'+(locked?'未收藏剪影':palDescriptions[kind])+'">'
function drawGift(i){
 const [t,rule,kind]=rewards[i],styles='stroke="#433329" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"'
 if(rewards[i][4])return palArt(kind,!got(i))
 if(!collectible(i))return icon('books')
 if(kind==='book')return stampPair(t)
 if(kind==='leg')return legSeal(legIndex(i))
 const motifs={
  openvoice:'<ellipse cx="69" cy="92" rx="61" ry="7" fill="#ecd7b5" stroke="none"/><path fill="#cd9868" d="M12 82L9 46L20 22L49 11L93 12L117 26L129 57L126 83Z"/><path fill="#edc697" d="M13 81L14 49L31 31L79 26L106 36L119 60L115 83Z"/><path d="M40 84V45L89 43L95 82Z" fill="#54403d"/><path fill="#88644f" d="M40 45L51 53V83H40Z"/><path fill="#ffe2b0" d="M24 45L30 33L96 29L106 41Z"/><path fill="none" d="M46 34L42 39M104 58L110 62M20 53L28 54L24 63M83 17L78 22" stroke="#af774f"/><path d="M38 80H96L104 88H31ZM30 88H104L114 96H20Z" fill="#f7d8ab"/><path fill="#91b47a" d="M111 86Q92 69 110 76Q115 49 121 77Q141 68 124 88ZM14 87Q1 71 16 77Q18 58 25 76Q38 70 26 86Z"/>',
  graftshoot:'<ellipse cx="71" cy="98" rx="52" ry="7" fill="#ecd9b6" stroke="none"/><path fill="#ac7046" d="M37 96Q59 90 58 67L45 41Q41 36 48 33L53 31L69 53L84 38L92 45L76 67Q71 87 98 97L79 94L71 100L61 95L51 100Z"/><path d="M57 89Q67 80 64 70M72 85L76 90M57 57L51 44" stroke="#79442f" fill="none"/><path d="M48 36Q41 24 27 24L24 19Q38 16 51 33Z" fill="#b18556"/><path d="M37 22Q40 13 20 7Q22 20 37 22Z" fill="#769759"/><path d="M40 26Q21 21 11 35Q28 41 40 26Z" fill="#99b469"/><path d="M42 28Q29 31 28 51Q41 47 42 28Z" fill="#4c8663"/><path d="M78 51Q98 29 94 17L100 16L99 32L114 27L116 32Q98 35 86 56L78 59Z" fill="#84a455"/><path d="M96 25Q80 22 80 6Q95 7 96 25Z" fill="#9fbc64"/><path d="M99 28Q102 7 122 7Q117 21 99 28Z" fill="#668e56"/><path d="M103 32Q121 19 135 31Q121 42 103 32Z" fill="#a0b667"/><path d="M100 35Q120 35 125 55Q107 52 100 35Z" fill="#749b5c"/><path d="M89 38Q68 33 66 14Q83 15 89 38Z" fill="#739c61"/><path d="M80 51L92 38M97 26L86 14M106 32L122 31M39 26L24 31" stroke-width="1.6" fill="none"/><path fill="#f6c170" d="M72 48L78 43L93 55L86 63L69 54Z"/><path d="M74 49L88 60M78 46L91 57" stroke="#985630" stroke-width="1.4"/><path d="M87 58Q109 60 105 69Q100 74 87 58ZM87 58L96 77" fill="#f4c46f"/>',
  boundbelt:'<path fill="#ae724b" d="M14 48C16 14 113 11 120 42L119 65Q98 48 68 48Q32 49 15 70Z"/><path fill="#754c40" d="M20 50C40 29 91 21 115 50Q74 79 20 50Z"/><path fill="#edbd79" d="M14 46C23 64 86 66 112 47Q125 36 113 31Q127 34 124 57Q123 73 83 78L77 92L49 85L54 78Q13 77 14 60Z"/><path fill="#ffe2a7" d="M38 91Q58 60 88 55L116 58Q85 67 60 99Z"/><path fill="none" stroke="#975044" stroke-width="4" d="M26 57L26 69M34 59L34 71M43 63L43 73M66 68L85 79M58 74L78 85M51 81L69 91M105 28L99 38M94 25L88 35"/><path fill="none" d="M44 94L40 98M51 96L47 101M57 99L54 103M21 44Q41 27 70 30"/><path fill="none" stroke="#ffdb9b" d="M22 40Q42 23 70 26"/>',
  driftingboat:'<path fill="none" stroke="#62a8b0" d="M12 71q8-6 16 0t16 0t16 0t16 0t16 0t16 0t16 0M31 94q8-5 16 0t16 0t16 0M112 86q7-5 14 0"/><path fill="#c37a45" d="M14 40Q61 17 125 30Q121 61 99 75Q67 88 36 78Q22 68 14 40Z"/><path fill="#805044" d="M14 40Q61 17 125 30Q74 65 14 40Z"/><path fill="#e6b478" d="M36 31L58 49L70 49L49 28ZM71 25L94 44L106 40L84 25Z"/><path fill="#f6cb8c" d="M13 38Q76 62 126 27L124 36Q75 70 14 45Z"/><path fill="none" d="M20 57Q65 79 118 50M27 69Q63 85 109 63M15 41Q6 32 14 24T31 27Q33 33 39 28T49 24M46 20L49 24L48 29M42 22L42 27"/><path fill="#a7dcdb" d="M9 81Q19 84 32 73Q47 88 68 75Q87 85 104 73Q112 77 119 76Q109 87 91 86Q71 94 54 86Q29 94 9 81Z"/>',
  accountstylus:'<g transform="rotate(-9 70 55)"><rect x="18" y="20" width="86" height="72" rx="6" fill="#bc7548"/><rect x="18" y="15" width="86" height="72" rx="6" fill="#f1bf7a"/><rect x="25" y="23" width="72" height="57" rx="3" fill="#755048"/><path fill="none" stroke="#edba85" stroke-width="2.8" d="M34 34h13m8 0h8m10 0h3m4 0h8M35 44h9m4 0h14m13 0h11M34 55h17m5 0h7m12 0h9M34 64h53M66 72h12"/><path d="M20 30h-5q-7 6 0 11h5m0 18h-5q-7 6 0 11h5" fill="none"/></g><g transform="rotate(28 98 58)"><path d="M92 16Q98 13 104 16L102 77L98 97L94 77Z" fill="#62968c"/><path d="M92 17L89 8Q97 5 107 8L104 17ZM94 77H102L98 96Z" fill="#dbad69"/><path d="M94 25h9M94 68h8" stroke="#ffe1ac"/></g>',
  girdedtowel:'<ellipse cx="70" cy="93" rx="60" ry="8" stroke="none" fill="#ecd8bd"/><path d="M16 47Q18 94 65 94Q111 94 114 47Z" fill="#75ada9"/><ellipse cx="65" cy="47" rx="50" ry="18" fill="#568382"/><ellipse cx="65" cy="51" rx="43" ry="11" fill="#abe6e3" stroke="none"/><path d="M33 50q6-4 19-4M47 54q12 2 21 0" fill="none" stroke="#fff"/><path d="M15 47Q65 75 114 47" stroke-width="5" fill="none" stroke="#ead097"/><path d="M76 55Q79 13 96 15Q111 14 119 32L132 68Q117 82 91 84L83 38L84 57Q79 58 76 55Z" fill="#fff2cf"/><path d="M89 69Q107 68 127 56L129 62Q110 73 90 75Z" fill="#e69165" stroke="none"/><path d="M87 28L93 53M108 26L115 47" fill="none" stroke="#dcbd8f"/><path d="M94 84l1 5m5-6 2 5m5-7 2 5m5-7 2 5m4-8 3 5m3-9 4 5" fill="none"/><path d="M39 14q-13 19 0 19t0-19ZM57 25q-8 12 1 12q7-1-1-12Z" fill="#9fdedb"/>',
  shoreembers:'<ellipse cx="69" cy="90" rx="62" ry="10" fill="#efd7b7" stroke="none"/><path d="M41 72Q47 81 37 88C35 97 103 97 102 88Q94 81 99 72Z" fill="#e2a266"/><path d="M9 53Q11 81 70 83Q128 81 130 53Z" fill="#c46942"/><path d="M23 69Q71 88 117 69" fill="none" stroke="#f8c478"/><ellipse cx="69" cy="53" rx="60" ry="20" fill="#fcbb78"/><ellipse cx="69" cy="51" rx="53" ry="14" fill="#7b3e32"/><path d="M22 52l7-13 14 2 7 11-8 8-15-2ZM86 47l10-12 12 3 7 13-14 6ZM59 54l-4-15 13-9 17 5 6 15-16 7Z" fill="#624541"/><path d="M38 52l7-12 16 3 5 14-8 7-15-2ZM67 61l5-13 18-4 9 10-8 9-17 2Z" fill="#ae4336"/><path d="M47 53l6-7m4 12-7 1M77 57l6-9 5 4M97 44l7 3M34 45l-5 7" fill="none" stroke="#ffb443" stroke-width="4"/><path d="M58 39C40 22 66 22 63 6C75 11 71 23 76 25L83 16Q97 36 78 42Z" fill="#f89842"/><path d="M64 40q-4-4 1-13l4 5 5-3q6 12-2 13Z" fill="#ffdf7a" stroke="none"/>',
  newtunic:'<path d="M47 12L60 8Q70 15 80 8L93 12L128 31L115 53L98 46L103 96Q69 103 36 96L41 46L24 53L11 31Z" fill="#f4cd88"/><path d="M59 9Q69 16 81 9Q80 24 70 25Q59 23 59 9Z" fill="#ae5f4f"/><path d="M46 13L46 91M93 13L93 91" stroke="#96514f" stroke-width="6"/><path d="M18 29L28 47M120 30L110 47M38 85Q69 91 101 85" stroke="#a45650" stroke-width="6" fill="none"/><path d="M44 19v10M94 20v9M49 88l11 1m18 0 12-1" stroke="#ffd884" fill="none"/><circle cx="46" cy="49" r="8" fill="#874f54"/><circle cx="93" cy="49" r="8" fill="#874f54"/><path d="M46 44L50 49L46 54L42 49ZM93 44L97 49L93 54L89 49Z" fill="#fbc367" stroke="none"/><path d="M54 68Q71 73 86 68M56 75Q70 79 81 76" fill="none" stroke="#cd9857"/>',
  sealedbox:'<g transform="rotate(-15 66 53)"><path d="M9 58Q9 35 24 25L55 25Q72 35 72 58L69 84Q40 102 11 84Z" fill="#966144"/><path d="M9 53Q9 30 24 21L55 21Q72 30 72 53L69 78Q40 96 11 78Z" fill="#d9a554"/><path d="M5 56H78M39 12V94" fill="none" stroke="#e1bc88" stroke-width="6"/><circle cx="40" cy="55" r="22" fill="#a74f3f"/><circle cx="40" cy="55" r="15" fill="none" stroke="#e18a5f"/><path d="M37 44L41 49L49 50L44 57L45 64L37 60L31 63L32 55L28 49L35 50Z" fill="#ffd586" stroke="none"/><g transform="translate(52 -7) rotate(26 39 52)"><path d="M32 9L46 9L47 19Q84 41 45 87L43 95H34L31 85Q-5 42 31 19Z" fill="#8fb1a3"/><ellipse cx="39" cy="46" rx="20" ry="23" fill="#c89654"/><path d="M39 25V67M21 46H58M26 32L53 60M53 32L26 60" stroke="#715041" fill="none"/><circle cx="39" cy="46" r="6" fill="#ffcf6a"/><path d="M31 19H47M34 83H45M32 13H46" fill="none"/></g></g>',
  truthcolumn:'<path d="M20 83L26 78H74L80 83L86 87V94H14V87Z" fill="#cba782"/><path d="M27 32H73V79H27Z" fill="#fae6c6"/><path d="M35 44V72M45 44V72M55 44V72M65 44V72" fill="none" stroke="#c89369" stroke-width="4"/><path d="M18 12L28 33Q50 44 72 33L82 12Z" fill="#ffecc4"/><path d="M11 8H89L87 16H13Z" fill="#eec78b"/><path d="M26 31C8 31 15 14 25 17S33 30 25 25M74 31C92 31 85 14 75 17S67 30 75 25" stroke="#88624b" stroke-width="3" fill="#f2b771"/><path d="M50 38Q36 34 36 22Q44 22 50 29Q56 22 64 22Q64 34 50 38Z" fill="#95b59b"/><path d="M50 34Q37 21 50 15Q63 21 50 34Z" fill="#bbcb8c"/><path d="M23 36H77V41H23ZM24 76H76V81H24ZM13 87H87" fill="#efc384"/>',
  pearlpendant:'<g transform="rotate(12 50 52)"><path d="M23 34A27 26 0 1 1 77 34A27 26 0 1 1 23 34Z M30 34A20 19 0 1 0 70 34A20 19 0 1 0 30 34Z" fill="#efb64e" fill-rule="evenodd"/><path d="M27 34Q29 17 43 13" fill="none" stroke="#fff0ab" stroke-width="3"/><path d="M48 5L54 5L56 18L46 18Z" fill="#f6c778"/><rect x="45" y="54" width="10" height="20" rx="4" fill="#ffd478"/><path d="M32 81Q32 68 50 65Q69 68 68 81Q67 96 50 98Q33 96 32 81Z" fill="#ffeae2"/><path d="M37 87Q51 96 64 79Q62 94 48 95Q41 95 37 87Z" fill="#dfbbc1" stroke="none"/><circle cx="44" cy="75" r="5" fill="#fff" stroke="none"/></g>',
  troascloak:'<path d="M42 10Q50 4 59 10L76 19L94 81Q73 96 50 95Q27 95 6 81L24 19Z" fill="#995838"/><path d="M22 22Q30 14 41 13Q41 24 50 27L39 86Q23 88 4 76Z" fill="#ce8955"/><path d="M79 22Q71 14 60 13Q59 24 50 27L59 86Q75 88 96 76Z" fill="#dca463"/><path d="M10 70Q27 80 39 79M61 79Q73 80 90 70" fill="none" stroke="#ffe7a4" stroke-width="5"/><path d="M34 15Q50 23 66 15L69 23Q50 39 31 23Z" fill="#944832"/><path d="M20 64L29 37M81 64L71 37" stroke="#a76543" fill="none"/><circle cx="50" cy="28" r="6" fill="#f7cd59"/>',
  copyline:'<g transform="rotate(-9 50 48)"><rect x="17" y="7" width="66" height="92" rx="6" fill="#a56936"/><rect x="15" y="4" width="66" height="89" rx="6" fill="#e6bb76"/><rect x="21" y="11" width="54" height="75" rx="3" fill="#ffefd1"/><path d="M27 30L32 18L38 30M30 25H35M45 18V30H55M45 19H55M45 24H53M62 30V18H70" stroke="#845236" fill="none" stroke-width="3"/><path d="M26 37H69M26 59H69M26 79H69" fill="none" stroke="#d9b489" stroke-width="2"/><path d="M27 52L33 42L38 52M30 48H35M45 41L46 52H55M45 42L54 41M46 47L54 46M26 73L31 63L38 73M30 69L35 68" fill="none" stroke="#b46f53" stroke-width="3"/></g><path d="M50 78L54 66L89 24L96 30L61 72Z" fill="#b46a35"/><path d="M50 78L54 66L61 72Z" fill="#684034"/>',
  drymouth:'<path d="M5 78Q4 72 12 70L86 70Q97 71 96 78L89 90Q51 103 12 90Z" fill="#b36c42"/><ellipse cx="50" cy="73" rx="44" ry="11" fill="#f2be88"/><ellipse cx="50" cy="73" rx="35" ry="6" fill="#a45b37"/><path d="M21 63V32H45V62Q34 69 21 63" fill="#76aa9e"/><path d="M14 31Q6 9 23 17Q35 5 47 17Q63 9 56 31Q62 55 36 56Q11 57 14 31" fill="#477c76"/><ellipse cx="35" cy="33" rx="18" ry="17" fill="#a8c9a9"/><path d="M24 29L29 31M45 29L40 31" fill="none" stroke="#374f4c" stroke-width="4" stroke-linecap="round"/><ellipse cx="34" cy="40" rx="8" ry="7" fill="#466661"/><path d="M34 37L60 42V55L34 48Z" fill="#7fa999"/><ellipse cx="60" cy="48" rx="6" ry="7" fill="#2e5354"/><path d="M68 30Q51 26 64 15Q65 4 77 9Q89 4 90 17Q103 23 93 31Z" fill="#cadce5"/><path d="M71 38L83 38M77 44H95" stroke-width="3" stroke-linecap="round" fill="none" stroke="#7a98b9"/>',
  scentvial:'<path d="M37 11H63L64 37C66 49 85 55 85 76Q84 94 51 95Q15 94 15 76C15 55 34 49 36 37Z" fill="#478d89"/><path d="M41 14H59L60 38Q62 47 74 58Q52 52 25 63Q40 44 40 37Z" fill="#b9e2d2"/><path d="M24 65Q37 54 55 59Q66 63 76 59Q82 67 80 76Q79 91 50 90Q17 90 20 74Z" fill="#d88c29"/><path d="M25 66Q42 58 52 62Q67 67 76 63Q81 78 60 81Q22 85 25 66" fill="#f4be4e"/><rect x="31" y="8" rx="5" width="38" height="10" fill="#61998d"/><ellipse cx="50" cy="8" rx="18" ry="4" fill="#8fc9ba"/><ellipse cx="50" cy="8" rx="12" ry="2" fill="#496d65"/><path d="M45 23V36M37 57Q26 69 31 76" fill="none" stroke="#fff8d8" stroke-width="5" stroke-linecap="round"/>',
  inkpause:'<g transform="rotate(-13 48 50)"><rect x="14" y="10" width="62" height="77" rx="8" fill="#aa7548"/><path d="M20 8H69V74H24Q17 74 14 78V14Q14 8 20 8" fill="#ffdfa4"/><path d="M23 16V70M32 11V68M42 11V67M54 12V72M64 10V72" stroke="#efca8c" fill="none" stroke-width="2"/><path d="M24 24H60M24 32H54M24 40H59M24 49H44" stroke="#8e5839" stroke-width="3" stroke-linecap="round"/><path d="M24 74H75Q67 80 75 88H21Q13 88 13 81Q13 74 24 74" fill="#d3a466"/></g><path d="M61 58H83L82 63Q95 67 95 80L92 90Q74 98 51 90L50 77Q50 69 62 63Z" fill="#4b5166"/><ellipse cx="72" cy="58" rx="16" ry="6" fill="#818798"/><ellipse cx="72" cy="58" rx="11" ry="3" fill="#262133"/><path d="M59 71Q55 73 56 82" fill="none" stroke="#bec9d9" stroke-width="4" stroke-linecap="round"/>',
  hiddenstone:'<path d="M11 40Q17 25 33 18C54 8 74 17 84 33Q95 51 89 70C86 81 67 91 45 89Q23 88 11 74C4 65 5 50 11 40Z" fill="#c3cbd3"/><path d="M12 39C23 13 57 8 74 22Q91 36 86 52C83 68 70 76 46 76Q18 76 10 61Q5 54 12 39Z" stroke="none" fill="#fffef5"/><path d="M24 36Q35 24 48 25M21 43L19 49" stroke="#dfd9c4" stroke-width="5" stroke-linecap="round" fill="none"/><g fill="#ffd775" stroke-width="3"><path d="M77 4Q78 20 93 22Q78 24 76 41Q74 24 60 22Q75 19 77 4Z"/><path d="M17 58Q19 68 28 70Q19 72 17 82Q15 72 5 70Q15 68 17 58Z"/></g>',
  tasteroll:'<g transform="rotate(12 50 50)"><path d="M12 13H70Q84 14 81 29L75 71Q73 82 85 85H29Q14 82 18 65L23 28H9Q2 18 12 13Z" fill="#ffe2a6"/><path d="M12 13Q23 11 23 28H9Q0 15 12 13Z" fill="#c18a5f"/><path d="M74 69H21Q11 79 23 86H82Q93 84 89 76Q86 69 74 69Z" fill="#ffca74"/><path d="M81 73Q76 79 82 83M34 27H66M32 36H62M31 45H59M30 55H50" fill="none" stroke-width="4" stroke-linecap="round" stroke="#92643a"/><path d="M70 42C65 54 57 58 57 64A12 12 0 0 0 81 64Q81 58 70 42Z" fill="#ef9827"/><path d="M65 61L64 65" stroke="#fff6b7" stroke-width="4" stroke-linecap="round"/></g>',
  lipsdoor:'<path d="M11 87V40Q11 10 49 9Q89 10 89 40V87Z" fill="#734930"/><path d="M17 85V38Q17 17 45 15V85Z" fill="#e69b50"/><path d="M52 21Q72 25 74 39V83L52 89Z" fill="#f9c679"/><path d="M81 42Q82 31 85 44V83H81Z" fill="#ffde76" stroke="none"/><path d="M31 23V81M64 31V81" stroke="#c87b36" fill="none" stroke-width="3"/><g fill="#84664b"><path d="M17 32H33L38 37L33 42H17Z M17 69H33L38 74L33 79H17Z"/><path d="M21 50H63V61H21Z" fill="#d79950"/><path d="M18 49H32V62H18ZM46 47H54V64H46Z" fill="#ffc862"/></g><circle cx="65" cy="53" r="5" fill="#ffcc55"/>',
  cupofcity:'<g transform="rotate(-13 50 49)"><path d="M45 55H55L59 76L78 83V89H22V83L41 76Z" fill="#d88a37"/><path d="M14 24Q13 58 47 64H53Q86 57 86 24Z" fill="#ffcb55"/><path d="M24 36Q28 50 42 53" stroke="#ffeaa0" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="50" cy="22" rx="38" ry="12" fill="#ffe9a2"/><ellipse cx="50" cy="23" rx="30" ry="6" fill="#793e58" stroke="#b16b2b" stroke-width="2"/><path d="M19 43Q49 58 81 43M34 82H65" stroke="#c68334" stroke-width="3" fill="none"/><path d="M50 39L59 47L50 56L41 47Z" fill="#c95955"/></g>',
  cityreed:'<g transform="rotate(41 50 50)"><rect x="41" y="3" width="18" height="94" rx="6" fill="#efb342"/><rect x="43" y="6" width="6" height="88" rx="3" fill="#ffdf83" stroke="none"/><path d="M58 14H51M58 25H46M58 36H51M58 47H46M58 58H51M58 69H46M58 80H51" fill="none" stroke="#9b5f2a" stroke-width="3" stroke-linecap="round"/><path d="M41 88H59M41 9H59" stroke-width="3" fill="none"/></g><g stroke-width="3" fill="#ffdc5c"><path d="M29 11Q30 23 41 23Q30 25 29 37Q27 25 17 23Q27 22 29 11Z"/><path d="M76 53Q78 66 89 67Q78 69 76 82Q74 69 63 67Q74 66 76 53Z"/></g>',
  unboundcloth:'<ellipse cx="71" cy="87" rx="62" ry="8" fill="#efdbbf" stroke="none"/><path d="M67 59L75 27L116 14L133 53L94 71Z" fill="#adc9c4"/><path d="M75 27Q99 30 104 55L121 44L116 14Z" fill="#daf2e7"/><path d="M83 34L97 60L126 49M108 28L111 38" stroke="#589995" stroke-width="2" fill="none"/><path d="M40 75C8 63 5 34 24 25C43 16 62 27 75 46L65 60Q46 33 33 41Q21 47 46 59Z" fill="#e0bb8e"/><path d="M21 27C2 41 12 60 17 65Q28 79 46 79Q72 77 76 49L62 37Q61 60 45 61C27 62 12 39 21 27Z" fill="#fff0cf"/><path d="M44 66C77 67 75 27 102 39Q126 48 113 77L96 72Q107 51 92 53C75 59 80 92 43 84L19 79L28 73L24 64Z" fill="#ffedbd"/><path d="M102 39Q117 49 99 62Q81 77 102 85L128 89L125 82L134 73L113 68Q109 67 115 59Q123 43 102 39Z" fill="#fff6d9"/><path d="M32 70Q62 79 70 60M104 77L124 80M36 55Q25 48 25 39" fill="none" stroke="#c28d59" stroke-width="2" stroke-dasharray="3 4"/><path d="M48 19L45 8M59 21L67 9M33 17L24 11" fill="none" stroke="#de9244" stroke-width="4"/>',
  wallbasket:'<path d="M7 84V6H73V85Z" fill="#dfba88" stroke="#9d7558"/><path d="M7 20H74M7 39H74M7 58H74M7 77H74M52 6V20M22 20V39M57 39V58M31 58V77" fill="none" stroke="#b68d6d" stroke-width="2"/><path d="M19 43V25Q19 9 34 9Q49 9 49 25V43Z" fill="#624d47"/><rect x="14" y="41" width="40" height="6" rx="2" fill="#fff0c2"/><path d="M35 20Q45 32 67 32Q84 31 86 45M86 45L52 63M86 45L118 62" stroke="#50322a" fill="none" stroke-width="5"/><path d="M35 20Q45 32 67 32Q84 31 86 45M86 45L52 63M86 45L118 62" stroke="#ebbe6f" fill="none" stroke-width="1.8"/><path d="M50 59L59 86Q86 97 111 86L121 59Z" fill="#d78d46"/><ellipse cx="85" cy="59" rx="36" ry="8" fill="#ffd675"/><ellipse cx="85" cy="59" rx="30" ry="4" fill="#895437"/><path d="M56 69Q85 79 116 69M58 77Q85 87 112 77" fill="none" stroke="#ffe49e" stroke-width="4"/><path d="M62 65L68 88M77 68L79 91M94 68L92 91M110 65L103 88" stroke="#945429" fill="none" stroke-width="2"/><path d="M103 18L117 34L127 25L129 46L108 44L115 37Z" fill="#8ccdc0" stroke="#407b73" stroke-width="1.6"/>',
  earthenpair:'<ellipse cx="66" cy="89" rx="61" ry="7" fill="#e9d5bd" stroke="none"/><g transform="translate(44 13) scale(1.07)"><path d="M-11 3C-36 -7 -32 24 -22 29L-19 25Q-29 2 -12 10ZM11 3C36 -7 32 24 22 29L19 25Q29 2 12 10Z" fill="#d9965a"/><path d="M-12 1L-11 14Q-39 55 -16 68Q0 72 16 68Q39 55 11 14L12 1Z" fill="#b96039"/><path d="M-11 14Q-37 56 -12 64Q7 67 16 51Q22 39 7 14Z" fill="#e9985d" stroke="none"/><path d="M-17 25Q0 29 17 25M-19 29Q0 33 19 29" fill="none" stroke-width="1.5" stroke="#91472d"/><path d="M-13 39Q-17 44 -15 51" stroke="#ffdcaa" stroke-width="4" fill="none"/><ellipse rx="15" ry="5" fill="#ecaf73"/><ellipse rx="10" ry="2.5" stroke="none" fill="#733825"/></g><g transform="translate(96 36) scale(0.8)"><path d="M-11 3C-36 -7 -32 24 -22 29L-19 25Q-29 2 -12 10ZM11 3C36 -7 32 24 22 29L19 25Q29 2 12 10Z" fill="#d9965a"/><path d="M-12 1L-11 14Q-39 55 -16 68Q0 72 16 68Q39 55 11 14L12 1Z" fill="#b96039"/><path d="M-11 14Q-37 56 -12 64Q7 67 16 51Q22 39 7 14Z" fill="#e9985d" stroke="none"/><path d="M-17 25Q0 29 17 25M-19 29Q0 33 19 29" fill="none" stroke-width="1.5" stroke="#91472d"/><path d="M-13 39Q-17 44 -15 51" stroke="#ffdcaa" stroke-width="4" fill="none"/><ellipse rx="15" ry="5" fill="#ecaf73"/><ellipse rx="10" ry="2.5" stroke="none" fill="#733825"/></g><path d="M89 26Q89 14 77 14Q89 14 89 3Q89 14 101 14Q89 14 89 26Z" fill="#ffcf53" stroke="#c58024"/><path d="M107 23L114 17M114 30L125 28" fill="none" stroke="#df9732" stroke-width="4"/>',
  boxingwraps:'<ellipse cx="70" cy="86" rx="61" ry="9" fill="#eedebf" stroke="none"/><path d="M46 42Q86 66 110 29L128 38Q93 83 48 58Z" fill="#bb7246"/><path d="M88 52Q99 49 112 36" fill="none" stroke="#f3c186" stroke-dasharray="3 5"/><g transform="translate(47 37) rotate(-18)"><path d="M-14 -24H0A22 24 0 0 1 0 24H-14A22 24 0 0 1 -14 -24Z" fill="#aa603c"/><path d="M-28 -6Q-26 -15 -15 -17L-10 -17" fill="none" stroke="#e1a465" stroke-width="5"/><ellipse rx="22" ry="24" fill="#efb46e"/><path d="M6 20C-17 28 -27 -10 -7 -17C15 -26 27 10 6 15C-11 20 -16 -6 -3 -11C12 -15 16 6 4 9C-5 11 -8 -2 -1 -4" fill="none" stroke="#925437"/><ellipse rx="5" ry="6" fill="#704122"/><path d="M-9 -17Q-4 -20 1 -20" fill="none" stroke="#ffdf9f"/></g><g transform="translate(94 59) rotate(13)"><path d="M-14 -24H0A22 24 0 0 1 0 24H-14A22 24 0 0 1 -14 -24Z" fill="#aa603c"/><path d="M-28 -6Q-26 -15 -15 -17L-10 -17" fill="none" stroke="#e1a465" stroke-width="5"/><ellipse rx="22" ry="24" fill="#efb46e"/><path d="M6 20C-17 28 -27 -10 -7 -17C15 -26 27 10 6 15C-11 20 -16 -6 -3 -11C12 -15 16 6 4 9C-5 11 -8 -2 -1 -4" fill="none" stroke="#925437"/><ellipse rx="5" ry="6" fill="#704122"/><path d="M-9 -17Q-4 -20 1 -20" fill="none" stroke="#ffdf9f"/></g><path d="M95 83C70 96 37 60 18 82L8 71C36 48 67 82 75 76Q83 82 95 83Z" fill="#e49653"/><path d="M17 72Q29 62 54 74" fill="none" stroke="#ffe0ae" stroke-dasharray="3 4"/>',
  sixstonejars:'<ellipse cx="69" cy="90" rx="61" ry="7" fill="#ebd7b6" stroke="none"/><g transform="translate(35 4)"><path d="M-13 3L-13 10Q-22 17 -18 34Q-17 46 -12 48Q0 51 12 48Q17 46 18 34Q22 17 13 10L13 3Z" fill="#a3aeb4"/><path d="M-11 8L-11 13Q-21 28 -11 44Q-1 49 8 42Q17 26 10 15L10 8Z" fill="#e5dec9" stroke="none"/><path d="M-18 24Q0 30 18 24M-18 29Q0 35 18 29" stroke="#897a66" fill="none" stroke-width="1.5"/><ellipse cy="5" rx="16" ry="5.5" fill="#ffeeca"/><ellipse cy="5" rx="12" ry="3.5" fill="#56bbc5" stroke="#62655e" stroke-width="1.3"/><path d="M-7 4L-2 4M-11 19L-9 16" stroke="#fffbea" fill="none"/></g><g transform="translate(75 3)"><path d="M-13 3L-13 10Q-22 17 -18 34Q-17 46 -12 48Q0 51 12 48Q17 46 18 34Q22 17 13 10L13 3Z" fill="#a3aeb4"/><path d="M-11 8L-11 13Q-21 28 -11 44Q-1 49 8 42Q17 26 10 15L10 8Z" fill="#e5dec9" stroke="none"/><path d="M-18 24Q0 30 18 24M-18 29Q0 35 18 29" stroke="#897a66" fill="none" stroke-width="1.5"/><ellipse cy="5" rx="16" ry="5.5" fill="#ffeeca"/><ellipse cy="5" rx="12" ry="3.5" fill="#56bbc5" stroke="#62655e" stroke-width="1.3"/><path d="M-7 4L-2 4M-11 19L-9 16" stroke="#fffbea" fill="none"/></g><g transform="translate(115 5)"><path d="M-13 3L-13 10Q-22 17 -18 34Q-17 46 -12 48Q0 51 12 48Q17 46 18 34Q22 17 13 10L13 3Z" fill="#a3aeb4"/><path d="M-11 8L-11 13Q-21 28 -11 44Q-1 49 8 42Q17 26 10 15L10 8Z" fill="#e5dec9" stroke="none"/><path d="M-18 24Q0 30 18 24M-18 29Q0 35 18 29" stroke="#897a66" fill="none" stroke-width="1.5"/><ellipse cy="5" rx="16" ry="5.5" fill="#ffeeca"/><ellipse cy="5" rx="12" ry="3.5" fill="#56bbc5" stroke="#62655e" stroke-width="1.3"/><path d="M-7 4L-2 4M-11 19L-9 16" stroke="#fffbea" fill="none"/></g><g transform="translate(24 39)"><path d="M-13 3L-13 10Q-22 17 -18 34Q-17 46 -12 48Q0 51 12 48Q17 46 18 34Q22 17 13 10L13 3Z" fill="#a3aeb4"/><path d="M-11 8L-11 13Q-21 28 -11 44Q-1 49 8 42Q17 26 10 15L10 8Z" fill="#e5dec9" stroke="none"/><path d="M-18 24Q0 30 18 24M-18 29Q0 35 18 29" stroke="#897a66" fill="none" stroke-width="1.5"/><ellipse cy="5" rx="16" ry="5.5" fill="#ffeeca"/><ellipse cy="5" rx="12" ry="3.5" fill="#56bbc5" stroke="#62655e" stroke-width="1.3"/><path d="M-7 4L-2 4M-11 19L-9 16" stroke="#fffbea" fill="none"/></g><g transform="translate(65 43)"><path d="M-13 3L-13 10Q-22 17 -18 34Q-17 46 -12 48Q0 51 12 48Q17 46 18 34Q22 17 13 10L13 3Z" fill="#a3aeb4"/><path d="M-11 8L-11 13Q-21 28 -11 44Q-1 49 8 42Q17 26 10 15L10 8Z" fill="#e5dec9" stroke="none"/><path d="M-18 24Q0 30 18 24M-18 29Q0 35 18 29" stroke="#897a66" fill="none" stroke-width="1.5"/><ellipse cy="5" rx="16" ry="5.5" fill="#ffeeca"/><ellipse cy="5" rx="12" ry="3.5" fill="#56bbc5" stroke="#62655e" stroke-width="1.3"/><path d="M-7 4L-2 4M-11 19L-9 16" stroke="#fffbea" fill="none"/></g><g transform="translate(106 40)"><path d="M-13 3L-13 10Q-22 17 -18 34Q-17 46 -12 48Q0 51 12 48Q17 46 18 34Q22 17 13 10L13 3Z" fill="#a3aeb4"/><path d="M-11 8L-11 13Q-21 28 -11 44Q-1 49 8 42Q17 26 10 15L10 8Z" fill="#e5dec9" stroke="none"/><path d="M-18 24Q0 30 18 24M-18 29Q0 35 18 29" stroke="#897a66" fill="none" stroke-width="1.5"/><ellipse cy="5" rx="16" ry="5.5" fill="#ffeeca"/><ellipse cy="5" rx="12" ry="3.5" fill="#56bbc5" stroke="#62655e" stroke-width="1.3"/><path d="M-7 4L-2 4M-11 19L-9 16" stroke="#fffbea" fill="none"/></g>',
  greetreed:'<ellipse cx="67" cy="89" rx="58" ry="7" stroke="none" fill="#efdfc1"/><path fill="#ffe6b2" d="M22 29L93 27Q101 27 101 35L94 84Q92 89 82 88L14 84Q20 61 22 29Z"/><path fill="#f7cc83" d="M13 84Q8 84 10 77L17 24Q20 19 25 24L19 76Q18 84 13 84Z"/><path d="M11 80Q15 78 17 81M32 38L62 38M32 46H74M30 53H52M30 61H48" fill="none" stroke="#af7850"/><path d="M29 74Q38 62 36 74T46 72Q50 68 51 76L60 74" fill="none" stroke="#34637a" stroke-width="3"/><path d="M62 70L69 54L115 10Q124 7 125 19L81 64Z" fill="#e8ac56"/><path d="M82 42L93 52M100 25L110 35" fill="none" stroke="#965b39"/><path fill="#435874" d="M62 70L68 56L77 65Z"/><path d="M74 54L115 16" fill="none" stroke="#ffe2a0" stroke-width="3"/><path d="M103 61H116V67Q135 77 125 88L96 88Q87 77 103 67Z" fill="#67b6b4"/><ellipse cx="109" cy="62" rx="10" ry="4" fill="#38506a"/><path d="M99 77L101 74" stroke="#edffff" stroke-width="4"/>',
  summoncall:'<ellipse cx="70" cy="91" rx="52" ry="5" fill="#ebd7b6" stroke="none"/><path d="M48 19C17 28 19 75 51 80C78 84 94 64 87 41C81 17 54 14 41 33C32 48 44 67 61 64C78 61 81 41 68 36C59 32 51 38 51 46" stroke-width="13" fill="none"/><path d="M48 19C17 28 19 75 51 80C78 84 94 64 87 41C81 17 54 14 41 33C32 48 44 67 61 64C78 61 81 41 68 36C59 32 51 38 51 46" stroke="#f5bc54" stroke-width="8" fill="none"/><path d="M44 11L57 17L34 64Q27 79 51 77C76 76 94 46 99 23L124 65Q101 60 78 76C35 105 12 82 26 57Z" fill="#ffc858"/><path d="M44 8L60 15L57 22L41 15Z" fill="#c3deea"/><path d="M34 70Q33 85 58 78Q93 64 100 39" fill="none" stroke="#fff2ac" stroke-width="4"/><ellipse cx="112" cy="43" rx="10" ry="27" transform="rotate(-31 112 43)" fill="#d17e31"/><path d="M110 17L114 7M120 22L129 15M126 30L136 28" stroke="#d67939" stroke-width="4"/><path d="M79 58L88 73L77 90L71 75L54 80L64 60Z" fill="#76babc"/><circle cx="73" cy="64" r="6" fill="#fff2b1"/>',
  silvershrine:'<ellipse cx="70" cy="93" rx="57" ry="6" stroke="none" fill="#efdbb9"/><path d="M19 83H121V91H19ZM25 74H115V83H25ZM30 32H110V74H30Z" fill="#a3b4c6"/><path d="M35 35H105V73H35Z" fill="#75768c"/><path d="M27 28H113V39H27ZM32 40H45V74H32ZM95 40H108V74H95Z" fill="#ebf4fa"/><path d="M15 30L70 5L125 30Z" fill="#9facbc"/><path d="M40 25L70 12L100 25Z" stroke="none" fill="#f8ffff"/><path d="M33 78H105M41 43V66M104 43V66" stroke="#c6daed" stroke-width="3" fill="none"/><path d="M64 68L60 48Q61 43 70 43Q80 43 80 48L76 68Z" fill="#bbc9d1"/><path d="M53 72H87" fill="none" stroke-width="5"/><path d="M13 48V62M6 55H20M125 39V51M119 45H131" stroke="#dc9a2b" stroke-width="4" fill="none"/>',
  runnerjar:'<ellipse cx="70" cy="93" rx="40" ry="6" fill="#eddbbf" stroke="none"/><path fill="#674033" d="M39 51C-3 3 35 4 56 17L54 26C25 10 14 17 46 45ZM101 51C143 3 105 4 84 17L86 26C115 10 126 17 94 45Z"/><path d="M53 13H87L85 25C89 33 110 24 109 43Q107 67 79 80L92 90H48L61 80Q33 67 31 43C30 24 51 33 55 25Z" fill="#d88546"/><path d="M33 39Q70 44 107 39L102 54Q70 62 38 54Z" stroke="none" fill="#fbc26f"/><path d="M47 15H93L96 10H44ZM58 78H82M47 29Q70 34 93 29M43 61Q70 67 97 61" fill="#78422e"/><path d="M59 24L64 18L70 24L76 18L81 24" fill="none" stroke="#ffdf94" stroke-width="3"/><g fill="none" stroke="#5b3426" stroke-width="3.5"><path d="M45 53L52 47L59 53M47 45L55 42L60 39M52 47L55 42M70 55L77 49L84 55M72 47L80 44L85 41M77 49L80 44"/></g><g fill="#5b3426" stroke="none"><circle cx="56" cy="38" r="3"/><circle cx="81" cy="40" r="3"/></g><path d="M12 57H20M120 58L129 57M23 69L28 65M111 65L116 70" stroke="#259883" stroke-width="4"/>',
  columnroll:'<ellipse cx="69" cy="91" rx="60" ry="6" fill="#f3dbb4" stroke="none"/><path fill="#ffe7a7" d="M20 17 Q69 27 118 15 L118 80 Q70 86 20 77Z"/><path d="M13 13Q25 5 32 14V83Q23 74 13 83ZM108 14Q119 5 127 12V82Q119 75 108 83Z" fill="#e6a452"/><ellipse cx="22.5" cy="14" rx="9.5" ry="5" fill="#ffe5ac"/><ellipse cx="117.5" cy="13" rx="9.5" ry="5" fill="#ffe5ac"/><path d="M19 26V67M115 26V67" fill="none" stroke-width="4" stroke="#ffda85"/><path d="M45 33H62M45 41H62M51 49H62M45 57H62M45 65H62M78 32L96 31M78 40L96 39M78 48L96 47M83 56L96 55M78 64L96 63" fill="none" stroke="#954f2e" stroke-width="3"/><path d="M75 44L71 44V67L75 67" fill="none" stroke-width="4" stroke="#079088"/><path d="M88 87L97 68L100 76L111 77L91 92Z" fill="#71cbb2"/>',
  tongueflame:'<path d="M16 82Q26 88 35 84M57 77Q70 82 83 77M105 84Q114 88 124 82" fill="none" stroke-width="5" stroke="#d88f39"/><path d="M70 7C76 30 95 31 89 52C84 72 53 73 50 52C47 32 67 25 70 7Z" fill="#ef7543"/><path d="M70 32C72 45 86 48 78 59C72 66 59 63 59 54C59 45 67 41 70 32Z" fill="#ffdd72" stroke="none"/><path d="M12 27C20 38 43 41 41 60C39 79 11 77 10 61C9 50 16 48 12 27ZM128 27C120 38 97 41 99 60C101 79 129 77 130 61C131 50 124 48 128 27Z" fill="#ffa83d"/><path d="M20 49Q19 57 18 61C18 72 34 73 34 63Q33 56 20 49ZM120 49Q121 57 122 61C122 72 106 73 106 63Q107 56 120 49Z" stroke="none" fill="#fff2a4"/><path d="M34 23L40 30M48 12L51 19M106 23L100 30M92 12L89 19M70 88V94" stroke-width="5" stroke="#52a69c" fill="none"/>',
  courtfire:'<ellipse fill="#f1d5ae" stroke="none" cx="69" cy="91" rx="59" ry="8"/><path d="M52 72H87L96 89Q74 96 43 89Z" fill="#ba7448"/><path d="M14 54Q21 87 70 84Q118 85 126 54Z" fill="#d48552"/><ellipse cx="70" cy="55" rx="56" ry="13" fill="#eeb27a"/><ellipse cx="70" cy="55" rx="47" ry="8" fill="#794131"/><path d="M37 55Q23 35 47 23Q44 39 55 36Q74 28 60 5Q91 11 84 39Q105 37 97 23Q117 31 103 56Q68 68 37 55Z" fill="#f07839"/><path d="M55 58Q47 50 54 44Q63 55 72 28Q89 40 79 51L92 43L87 59Q69 64 55 58Z" stroke="none" fill="#ffe695"/><path d="M36 69Q72 80 105 68" stroke="#fbe099" stroke-dasharray="3 6" stroke-width="4" fill="none"/><path d="M31 15L36 22M15 32L23 34M103 12L99 17M122 26L115 30" fill="none" stroke="#e5a42c" stroke-width="5"/>',
  breathscale:'<path fill="#ebd5b1" stroke="none" d="M17 89Q55 78 121 86Q143 93 96 96Q25 99 17 89Z"/><path fill="#a76a3f" d="M66 22H76L78 84H64Z"/><path fill="#d9a861" d="M50 79H91L99 90H43Z"/><path d="M25 16L117 36L116 43L23 23Z" fill="#efb754"/><circle fill="#ffe4a0" cx="71" cy="30" r="8"/><path d="M71 27V9M5 56L24 21L44 56M96 76L116 41L135 76" fill="none" stroke-width="2.6"/><path d="M3 55H46Q40 71 24 71Q10 71 3 55ZM94 75H137Q131 91 116 91Q100 91 94 75Z" fill="#78bbae"/><path d="M12 60L20 64M104 80L112 84" stroke="#fff6cb" fill="none"/><path fill="#ffc55c" d="M13 54L14 48L19 46L21 42H25L26 47L29 49L31 54ZM29 54L30 49H36L39 54Z"/><path d="M14 37Q21 39 24 33T31 31M13 42Q22 43 28 39" stroke-width="3" stroke="#6799c2" fill="none"/>',
  roomcouch:'<ellipse cx="70" cy="94" rx="64" ry="8" fill="#edd7b4" stroke="none"/><path d="M15 55H29L27 88H17ZM110 55H124L121 88H112Z" fill="#c29258"/><path d="M12 48H128V63H12Z" fill="#994531"/><path d="M15 55H125M20 68H27M112 68H122" stroke="#f6cc7c"/><path d="M8 22Q24 17 36 38H103Q115 16 132 22L123 47H19Z" fill="#ffedcc"/><path d="M23 38Q34 51 49 43H99Q110 43 116 36" fill="none" stroke="#daab7f"/><path d="M8 23Q14 51 22 50H120Q127 45 132 23" fill="none" stroke="#714337" stroke-width="5"/><path d="M77 38H101V69L77 73Z" fill="#65ac9a"/><path d="M78 62L100 58M78 67L100 63" stroke="#ffe2aa"/><path d="M46 77H91V92H46Z" fill="#a9573d"/><rect x="43" y="73" width="51" height="10" rx="4" fill="#f4d4a4"/><path d="M52 90H84" stroke="#fac46f"/>',
  tearpouch:'<ellipse cx="68" cy="92" rx="54" ry="6" fill="#eddbba" stroke="none"/><path d="M53 23C-8 10 18 88 42 82L48 76C21 84 5 17 53 30Z" fill="#c7854f"/><path d="M49 8L70 10L67 30C78 46 101 41 108 60Q119 85 95 90Q54 98 35 80C21 64 37 45 49 31Z" fill="#ca7740"/><path d="M44 46Q69 37 91 57Q107 74 93 84Q50 92 37 70Q32 60 44 46Z" fill="#efac65" stroke="none"/><path d="M43 42Q26 69 49 82Q72 95 101 82" stroke="#ffdfa0" stroke-dasharray="3 5" fill="none"/><path d="M47 24L69 26L68 32L47 30ZM66 28Q88 14 84 29Q81 35 66 28L83 42" fill="#72b8a5"/><ellipse cx="60" cy="10" rx="12" ry="4" fill="#754530"/><path d="M109 9C108 20 96 24 99 33A10 10 0 0 0 119 30Q118 24 109 9Z" fill="#89d0dc"/><path d="M104 30L106 26M51 54Q57 50 65 51" fill="none" stroke="#fff4d7" stroke-width="4"/>',
  shard:'<path fill="#ae6142" d="M21 23Q68 46 115 12L110 46L92 51L95 65L54 96L43 72L28 69L30 46Z"/><path fill="#df8c5b" d="M21 23Q70 40 115 12L108 42L84 49L88 61L54 96L46 66L28 69L36 44Z"/><path fill="#ffd29b" d="M20 18Q70 37 116 8L119 19Q73 49 17 30Z"/><path fill="none" d="M36 48Q58 54 82 46M48 57Q64 58 75 55" stroke="#ffcc82" stroke-width="4"/><path fill="#c7b5a1" d="M90 92L102 76L118 89Z"/>',
  ironpen:'<path fill="#a19e93" d="M19 42L37 21L91 30L115 80L94 95L21 89Z"/><path fill="#d5d2bd" d="M19 42L37 21L91 30L99 71L84 83L21 77Z"/><path d="M35 43L63 47M32 54L56 57M32 65L48 67" stroke="#897866"/><path fill="#788d96" d="M60 66L70 45L108 7L122 19L82 58Z"/><path fill="#c6dce1" d="M60 66L70 45L82 58Z"/><path d="M84 42L108 18" stroke="#d0edf3"/>',
  shields:'<path fill="#367e83" d="M20 28Q51 -12 85 28V57Q84 86 53 99Q21 85 20 57Z"/><path fill="#95d0c0" d="M28 31Q52 2 77 31V56Q75 79 53 90Q30 80 28 56Z"/><path fill="#f5bd55" d="M52 16L59 50L53 89L46 50Z"/><circle cx="90" cy="65" r="34" fill="#d9914e"/><circle cx="90" cy="65" r="27" fill="#ffda80"/><circle cx="90" cy="65" r="13" fill="#df9255"/><path stroke="#fff6df" fill="none" d="M71 62Q74 49 87 46"/>',
  psroll:'<g transform="rotate(-10 70 54)"><path d="M24 22H107V86H24Z" fill="#ffecbc"/><rect x="16" y="13" width="17" height="81" rx="7" fill="#e4a966"/><rect x="99" y="13" width="19" height="81" rx="7" fill="#e4a966"/><path stroke="#a47845" stroke-width="4" d="M46 38H84M46 50H78M46 62H86M46 73H66"/><path d="M77 67H90V98L83 91L77 98Z" fill="#ce6353"/></g>',
  orestone:'<path d="M10 73L31 31L61 19L79 33L100 28L128 66L110 90L46 97Z" fill="#8c8993"/><path fill="#b9bfce" d="M10 73L31 31L61 19L79 33L100 28L79 63L46 76Z"/><path fill="#ffce55" d="M30 32L57 45L69 35L84 37L70 43L59 56L53 52L42 75L45 51Z"/><path fill="#ffd853" d="M77 88L90 65L108 61L104 75L96 72Z"/><path d="M108 4L111 13L120 16L111 19L108 28L105 19L96 16L105 13Z" fill="#ffe188"/>',
  repairbox:'<path d="M14 44L94 37L125 50V86L43 98L14 82Z" fill="#ae6840"/><path fill="#de995e" d="M43 58L125 48V86L43 98Z"/><path fill="#f1bd79" d="M13 40L94 30L127 44V53L43 64L13 50Z"/><path d="M13 40L43 54L127 44M43 54V97M54 66V94M112 57V87M53 43L83 39" fill="none"/><path stroke-width="5" d="M56 43L81 40"/><path d="M51 18L62 6L85 8L90 19L73 27L56 25Z" fill="#c5d4dc"/><path d="M60 17L68 12L80 13" stroke="white" fill="none"/>',
  eastarrow:'<path fill="#a4dce4" d="M30 92V34C30 3 91 3 91 34V92Z"/><path fill="#fbd272" d="M38 84V36Q62 -2 82 36V84Z"/><path d="M38 59H82M60 19V84" stroke="#995a36" stroke-width="5"/><path d="M21 89H97V98H21Z" fill="#ce8745"/><path d="M17 82L115 27" stroke-width="9"/><path d="M17 82L115 27" stroke="#edac57" stroke-width="4"/><path d="M128 20L109 48L105 33L94 25Z" fill="#98b5b8"/><path fill="#d8654a" d="M14 84L11 73L31 62L34 73L43 79L23 90Z"/>',
  pledgecoat:'<path d="M20 27L75 10L121 30L101 62L95 91L37 82Z" fill="#965976"/><path fill="#c78492" d="M20 27L73 13L102 34L89 86L37 82Z"/><path fill="#ffe2aa" d="M20 27L72 14L68 24L23 37ZM33 68L94 73L92 82L36 77Z"/><path fill="none" d="M38 39L45 61M68 24L78 45L71 66M39 83L37 91M50 84L49 94M62 84L61 95M74 86L73 96M86 87L85 98" stroke-width="4"/>',
  ivorybed:'<path fill="#a06142" d="M11 30H22V80H11ZM111 60H123V96H111ZM27 63H39V96H27ZM102 20H113V72H102Z"/><path d="M11 48L106 40L127 58V76H27L11 66Z" fill="#ffebbf"/><path fill="#6bb6ab" d="M11 42Q22 35 102 35L127 51Q134 60 121 61H32Q15 58 11 42Z"/><path d="M27 68H126" stroke="#ad7856" stroke-width="4" stroke-dasharray="5 6"/><path d="M26 41Q35 12 51 24L71 41Q71 48 52 49Z" fill="#ffcf6a"/>',
  flatcake:'<ellipse cx="70" cy="70" rx="59" ry="26" fill="#b76846"/><ellipse cx="70" cy="64" rx="59" ry="26" fill="#ffe1a0"/><path d="M13 67Q21 10 63 13Q110 13 127 59Q75 27 13 67Z" fill="#a36340"/><path d="M15 61Q68 13 126 55" fill="none" stroke="#dc9754" stroke-width="5"/><g fill="#6d412a" stroke="none"><ellipse cx="45" cy="35" rx="8" ry="4"/><ellipse cx="70" cy="24" rx="7" ry="5"/><circle cx="91" cy="31" r="4"/></g><path d="M39 71Q45 67 49 70M65 57L74 56M86 76L94 73M103 62L111 64M54 78L61 77" stroke="#cb904d" stroke-width="5"/>',
  fieldplough:'<path d="M15 88Q55 76 123 87L126 98H10Z" fill="#c48a54"/><path fill="#e1a558" d="M12 19L18 9L98 75L88 84Z"/><path d="M114 8L123 13L101 73L82 80Z" fill="#c98b45"/><path d="M57 12L67 8L94 70L82 75Z" fill="#e7b86a"/><path fill="#847469" d="M46 94L81 65L105 68L115 82Z"/><path stroke="#93562d" stroke-width="4" d="M76 52L65 65M71 47L60 60M100 49L112 54"/>',
  sharepot:'<ellipse fill="#e4c6a0" stroke="none" cx="70" cy="94" rx="39" ry="5"/><path fill="none" stroke="#ca8257" d="M49 19Q41 15 49 7M69 18Q77 13 70 5M88 19Q82 15 89 9"/><path fill="#57908a" d="M24 35Q18 55 32 78Q42 94 70 94T108 78Q122 55 116 35Z"/><path fill="#79afa1" d="M32 46Q33 78 62 84L57 51Z" stroke="none"/><ellipse fill="#dba75c" cx="70" cy="35" rx="51" ry="14"/><ellipse fill="#875e45" cx="70" cy="35" rx="43" ry="9"/><path fill="#efc783" d="M32 39Q70 29 108 39Q73 49 32 39Z"/><path fill="none" d="M25 44C-2 32 3 78 28 64L31 60M115 44C142 32 137 78 112 64L109 60" stroke-width="6"/><path fill="none" stroke="#efbd7e" stroke-width="2.1" d="M25 44C-2 32 3 78 28 64L31 60M115 44C142 32 137 78 112 64L109 60"/><circle cx="30" cy="45" r="5" fill="#eaba77"/><circle cx="110" cy="45" r="5" fill="#eaba77"/><path stroke="#e8c984" fill="none" d="M41 57Q70 65 99 57M46 71Q51 76 56 76"/>',
  splitcistern:'<ellipse fill="#e2d9be" stroke="none" cx="70" cy="94" rx="57" ry="7"/><path fill="#ba8c61" d="M11 30L45 18L124 23L130 37L122 90L96 98L15 87L8 56Z"/><path fill="#efd299" d="M11 30L99 36L130 25L125 76L96 93L17 86Z"/><path fill="#966747" d="M52 23V43Q27 52 28 70Q30 85 67 85Q107 84 110 69Q111 49 86 43V23Z"/><path fill="#cda670" stroke="none" d="M56 30V47Q36 54 35 66Q80 56 105 67Q105 54 81 47V30Z"/><ellipse fill="#f4d4a0" cx="69" cy="22" rx="23" ry="9"/><ellipse fill="#6e5139" cx="69" cy="21" rx="16" ry="5"/><path fill="#75c4c7" d="M29 65Q38 61 48 65T69 65T90 65T110 65Q112 85 68 85Q26 84 29 65Z"/><path stroke="#fffcde" fill="none" d="M46 71Q55 74 62 72M73 77H84"/><path d="M116 43L101 54L113 62L98 74L110 81L102 94M18 48L26 51M19 69L22 68" fill="none"/><path fill="#76becd" d="M113 94Q107 103 115 103Q122 103 113 94Z"/>',
  shardflask:'<ellipse fill="#dfc5a3" stroke="none" cx="69" cy="94" rx="57" ry="6"/><g transform="rotate(-14 48 54)"><path fill="none" stroke-width="10" d="M37 40C9 30 16 69 33 67"/><path fill="none" stroke="#f5b481" stroke-width="5" d="M37 40C9 30 16 69 33 67"/><path fill="#dc8961" d="M51 15H80L77 28Q78 34 91 38L77 46L73 38L58 53L63 62L50 76L52 90Q28 85 31 49Q31 40 49 34Q55 31 51 15Z"/><ellipse fill="#f3b589" cx="65" cy="14" rx="16" ry="6"/><ellipse fill="#854333" cx="65" cy="14" rx="10" ry="2"/><path stroke="#f7c992" fill="none" d="M39 48L49 43M38 55L51 49M40 67L42 73"/></g><g transform="rotate(18 91 71)"><path fill="none" stroke-width="9" d="M98 43C126 32 121 70 107 69"/><path fill="none" stroke="#eeac77" stroke-width="4" d="M98 43C126 32 121 70 107 69"/><path fill="#ca774e" d="M64 88L65 75L80 63L75 52L89 38L91 46L100 42Q110 53 105 79L95 87Z"/><path fill="#995334" d="M64 88L65 75L80 63L75 52L89 38L82 52L86 64L70 78Z"/><path fill="none" stroke="#fbcb87" d="M89 53L103 50M92 59L100 57"/></g><path fill="#da885f" d="M12 89L15 76L28 88ZM112 94L120 82L130 90L127 95Z"/><path fill="none" stroke="#d2a133" d="M94 22L101 12M101 27L114 23"/>',
  citytower:'<ellipse cx="70" cy="98" rx="56" ry="5" stroke="none" fill="#d7c2a9"/><path fill="#cea077" d="M10 52h14V42h11v10h66V42h10v10h16v39H10Z"/><path fill="#ffe2a2" d="M38 21H51V9h13v12h13V9h13v12h12v15l-6 5 5 55H39l5-55-6-5Z"/><path fill="#d59465" d="M39 96l5-55-6-5V21h13V9h13v12h13V9h13v12h12v15l-6 5H44l-5 55Z"/><path fill="#855746" d="M61 96V78a9 9 0 0 1 18 0v18M57 51v9M81 51v9"/><path fill="none" stroke-width="2.4" d="M40 34h60M43 65h13m-8 13h-6m41-12h14m-9 14h11M11 65h24m-24 13h23m-15-13v12m11 1v11m78-25h18m-18 12h18m-9-12v12M14 87h5m98-2h6"/><path fill="#859774" d="M12 94C-1 73 21 65 21 88C27 70 49 83 32 96ZM105 96C89 82 109 73 112 89C118 67 140 81 123 96Z"/>',
  baruchdeed:'<ellipse cx="72" cy="94" rx="56" ry="6" fill="#dfc9ac" stroke="none"/><path fill="#ffe9b2" d="M17 19L84 6L104 75L36 92Z"/><path fill="none" d="M32 34L76 25M36 45L71 38M40 56l40-9M44 67l21-5"/><g transform="rotate(17,99,56)"><path fill="#ffc779" d="M83 16V87Q98 99 116 87V16Z"/><ellipse cx="99.5" cy="16" rx="16.5" ry="8" fill="#fff2c9"/><path fill="none" d="M106 16q-8-5-13 0q1 5 16 4M83 45l33 7M83 51l33-5M90 50l-9 26 8-3 6 5 4-26M104 52l5 24 5-6 6 1-11-21"/><path fill="#bb6343" d="M97 39Q116 37 110 54Q105 65 91 58Q82 46 97 39Z"/><path fill="none" stroke="#ffcd83" stroke-width="2" d="M94 54l10-9m-10 1 9 7"/></g>',
  grainstone:'<ellipse fill="#d6c4a6" stroke="none" cx="72" cy="89" rx="60" ry="9"/><path fill="#9c8475" d="M12 55L125 37L128 62Q127 74 109 78L39 93Q18 93 13 81Z"/><path fill="#d2b798" d="M12 56Q15 45 33 42L103 30Q126 28 125 41Q126 51 111 55L39 70Q12 72 12 56Z"/><path fill="#ad906f" stroke="none" d="M29 55Q28 50 44 48L104 37Q122 39 99 47L47 59Q31 61 29 55"/><path fill="#92827a" d="M63 34Q60 23 72 22Q79 19 85 26L103 49Q108 59 98 63Q87 66 82 59Z"/><path fill="none" stroke-width="2.5" d="M83 58Q83 45 102 48M23 76h4m18 4h3m61-15h3m-36 8h4m-16-9h2m1-37h5m3 9h2m13 2h2"/><g fill="#f3c665" stroke-width="1.7"><ellipse cx="48" cy="47" rx="4" ry="2"/><ellipse cx="59" cy="53" rx="4" ry="2"/><ellipse cx="66" cy="44" rx="4" ry="2"/><ellipse cx="92" cy="87" rx="4" ry="2"/><ellipse cx="107" cy="85" rx="4" ry="2"/></g>',
  brickcity:'<ellipse fill="#e2ccaf" stroke="none" cx="70" cy="91" rx="58" ry="7"/><path fill="#b27a51" d="M12 22L126 16L132 76L122 86L24 92L10 80Z"/><path fill="#f1c38a" d="M11 23L19 14L115 8L126 16L121 73L24 79L11 73Z"/><path fill="none" stroke="#9a5f42" d="M27 63V36L34 35V42L41 41V33L48 33V45L85 43V31L91 30V37L99 36V28L106 27V58L77 60V54C77 43 58 44 58 55V61ZM53 34L66 23L79 33M26 85L74 81M108 79L120 78"/><path fill="#ffefb2" d="M83 74L125 40L132 49L92 80L76 84Z"/><path fill="#805535" d="M83 74L92 80L76 84Z"/>',
  wallwords:'<ellipse cx="70" cy="93" rx="55" ry="5" fill="#decbb2" stroke="none"/><path fill="#e1c598" d="M10 81V24L25 10H99L111 23V78L100 89H34Z"/><path fill="#fff1ca" d="M10 72V24L25 10H90L100 23V69L93 77H23Z"/><path stroke="#cda773" fill="none" d="M23 13L30 23L24 28M11 63L23 58L29 63M80 16L89 26L86 32"/><text x="57" y="45" font-family="serif" font-size="22" font-weight="bold" text-anchor="middle" fill="#694639" stroke="none">מנא מנא</text><text x="57" y="66" font-family="serif" font-size="19" text-anchor="middle" fill="#694639" stroke="none">תקל ופרסין</text><path fill="#698376" d="M67 83Q99 69 128 76Q136 80 129 88Q95 97 68 92Q62 90 67 83Z"/><path stroke="#f3d9a0" fill="none" d="M90 82L91 87L106 85L105 80Z"/>',
  reedline:'<ellipse cx="69" cy="87" rx="62" ry="8" fill="#e4d4b9" stroke="none"/><path fill="#f3cf76" d="M8 77L114 10L124 15L126 23L19 90L11 86Z"/><path fill="none" d="M11 86L124 15M26 66L30 74M44 55L48 62M62 43L66 50M80 32L84 39M98 21L102 28"/><path fill="#ffecc5" d="M55 70C58 39 121 37 121 70C120 103 55 99 55 70ZM76 68C76 79 102 78 100 68C99 59 75 60 76 68Z" fill-rule="evenodd"/><path fill="none" d="M71 52L82 62M60 65L76 68M70 87L80 74M107 87L97 74M120 65L100 69M107 51L96 62M108 87Q128 91 131 75"/><path fill="#89cacc" d="M20 24Q15 40 25 40Q38 39 20 24ZM41 10Q31 25 40 26Q51 26 41 10Z"/>',
  hiddenarrow:'<ellipse fill="#e7d2aa" stroke="none" cx="69" cy="91" rx="46" ry="6"/><path fill="#f5cd73" d="M50 66L87 13L92 17L55 70ZM69 71L110 25L114 29L74 74ZM36 62L66 12L71 16L40 67Z"/><path fill="#69c9b2" d="M58 27L57 15L66 3L68 14L79 13L70 26ZM79 25L79 13L91 3L91 15L103 16L90 27ZM100 35L100 25L114 16L112 27L125 29L111 39Z"/><path fill="#c87544" d="M44 29L95 59L69 87Q62 97 48 90L27 77Q19 71 26 60Z"/><path fill="#ffcf71" d="M44 26L99 57L93 66L38 35ZM25 61L68 85L62 91L22 69Z"/><path fill="#8cd5c1" d="M45 57L57 52L60 64L48 68Z"/>',
  swallownest:'<ellipse fill="#ead3ad" stroke="none" cx="69" cy="88" rx="58" ry="7"/><path fill="#cf9153" d="M9 54Q68 27 129 53Q115 93 72 89Q25 92 9 54Z"/><path fill="#925639" d="M9 54Q65 25 129 53Q76 77 9 54Z"/><path fill="#a0dbd0" d="M36 56C24 47 44 15 57 22Q72 44 58 58Z M62 57Q67 17 85 26Q100 44 85 59Z"/><path fill="#ffbc54" d="M57 34L67 38L58 42Z M70 36L62 40L70 44Z"/><ellipse fill="#462f25" cx="50" cy="34" rx="2" ry="2"/><ellipse fill="#462f25" cx="78" cy="35" rx="2" ry="2"/><path fill="#f2c475" d="M10 49Q62 70 128 47L121 65Q73 85 18 67Z"/><path fill="none" stroke="#925639" d="M14 54Q55 70 105 84M33 80L115 56M16 61L37 49M51 87L94 66L130 42M70 69L36 50M32 77L9 69M82 88L112 69"/>',
  earthstool:'<ellipse fill="#dccbac" stroke="none" cx="70" cy="88" rx="61" ry="8"/><path fill="#966243" d="M27 36H41L39 76H29Z M104 36H117L120 74H106Z M14 49H30L26 89H13Z M84 51H99L103 89H88Z"/><path fill="#c37c4f" d="M12 34L53 16L127 24V38L95 60L12 52Z"/><path fill="#f4cf85" d="M11 33L51 13L127 23L94 43Z"/><path fill="none" stroke="#885638" d="M94 43V59M32 32L55 21L104 26L88 36ZM35 51L37 42M52 54L54 44M69 55L71 46"/><path fill="#93cbbb" d="M22 37L87 44V55L22 48Z"/>',
  piercedpurse:'<ellipse fill="#e8d7b7" stroke="none" cx="69" cy="90" rx="48" ry="6"/><path fill="#b87546" d="M42 10Q49 6 56 11L67 6L76 11L88 7L81 26Q96 36 98 55Q100 70 86 75Q79 78 73 75Q28 82 29 54Q30 40 48 26Z"/><path fill="#e9a661" stroke="none" d="M48 32Q45 41 43 52T62 71Q33 72 35 53Q36 42 48 32"/><path fill="none" d="M54 14L57 23M73 14L70 23M61 32L58 41M72 31L79 43M41 60Q46 67 53 67"/><path fill="#ffd376" d="M47 22Q64 25 82 20L84 26Q62 31 45 28Z"/><path fill="none" stroke="#315e58" d="M81 23Q108 17 100 35Q94 44 81 23Q109 36 108 53"/><path fill="#492e2c" d="M76 64L83 61L90 66L86 75L76 74Z"/><path fill="#c9ddd9" d="M78 69L85 68L89 74L82 78L77 75ZM93 87L101 80L109 83L105 90H94ZM59 86L69 83L75 90L64 93Z"/>',
  bronzepair:'<ellipse fill="#e2d2b5" stroke="none" cx="70" cy="87" rx="63" ry="8"/><path fill="#9d6841" d="M8 32Q13 66 50 69Q84 65 89 32Z"/><ellipse fill="#f9cf74" cx="48.5" cy="32" rx="40.5" ry="15"/><ellipse fill="#ae7642" cx="48" cy="31" rx="33" ry="9"/><path stroke="#efb866" fill="none" d="M21 47Q31 61 43 62M41 50L45 58"/><path fill="#cb894c" d="M50 54Q57 89 91 89Q123 89 132 54Z"/><ellipse fill="#ffdc80" cx="91" cy="54" rx="41" ry="14"/><ellipse fill="#925e39" cx="91" cy="54" rx="32" ry="9"/><path fill="#e5ab5f" stroke="none" d="M64 58Q87 44 119 57Q95 67 64 58"/><path fill="none" stroke="#744535" d="M62 69Q71 81 80 82M78 72Q81 80 88 84M99 72L95 84M117 69Q110 80 104 82"/><path fill="#fff1a3" d="M106 7L109 18L120 22L109 25L106 35L102 25L92 22L102 18Z"/>',
  staffpair:'<ellipse stroke="none" fill="#e9dabc" cx="69" cy="92" rx="60" ry="7"/><path fill="#b47946" d="M20 86L51 52L53 59L61 58L57 65L29 95ZM60 45L94 6Q104 1 105 12L68 53L69 45L61 49Z"/><path fill="#f6ca78" d="M32 73L41 82L35 88L26 80ZM81 20L90 28L85 34L75 27Z"/><path fill="#d49762" d="M67 85L92 59L94 65L102 62L99 71L77 94ZM101 51L122 24Q134 17 133 31L110 59L111 51L102 56Z"/><path fill="#8bcaba" d="M78 74L87 82L81 89L72 81ZM115 33L125 41L119 48L109 40Z"/><path fill="none" stroke="#b85525" d="M38 44L48 46M47 29L54 38M80 53L87 54M83 43L91 48"/>',
  sceptretip:'<ellipse fill="#e6d2ae" stroke="none" cx="66" cy="91" rx="51" ry="6"/><path fill="#d78c36" d="M22 79L106 16L113 24L31 91Q21 92 22 79Z"/><path d="M28 80L101 24" stroke="#fff1a8" fill="none"/><path fill="#ffd572" d="M82 26Q96 26 96 10Q108 17 118 7Q114 21 124 26Q108 31 109 45Z"/><path fill="#659e92" d="M91 34L101 46L94 51L83 39Z"/><circle cx="27" cy="86" r="10" fill="#fcc453"/><circle cx="105" cy="26" r="6" fill="#fff4cb"/><path fill="none" stroke="#c9892b" d="M73 23L65 20M84 13L80 6M116 52L122 58"/>',
  roofsprout:'<ellipse cx="70" cy="91" rx="61" ry="7" stroke="none" fill="#e8dabb"/><path fill="#e79c64" d="M14 61L86 53L127 65L126 81L51 93L14 77Z"/><path fill="#ffdb96" d="M14 62L84 50L127 65L52 76Z"/><path fill="none" d="M52 76V92M91 72V86M32 69V83"/><path fill="#d89f45" d="M67 61Q45 24 26 46Q41 40 57 63ZM69 61Q64 9 96 19Q75 22 76 59ZM77 60Q91 27 113 51Q98 43 86 60Z"/><path d="M51 42Q52 32 42 28M82 29L91 25M107 29L113 25" fill="none" stroke="#b56c31"/>',
  readstage:'<ellipse fill="#efd7ae" stroke="none" cx="71" cy="92" rx="63" ry="7"/><path fill="#b27949" d="M18 42H29V81H18ZM68 57H79V94H68ZM114 43H124V79H114ZM62 27H71V67H62Z"/><path fill="#bf8752" d="M16 39L69 56L128 35V48L69 69L16 52Z"/><path fill="#f0bf78" d="M10 31L67 12L133 31L69 56Z"/><path fill="none" d="M32 39L88 19M52 47L111 25M69 56V67"/><path fill="#dda159" d="M44 69L76 79V89L44 79ZM33 78L64 88V97L33 87Z"/>',
  zionhorn:'<ellipse fill="#edd6ac" stroke="none" cx="65" cy="91" rx="58" ry="6"/><path fill="#e8b576" d="M12 31Q35 70 71 59Q97 53 92 16L124 19Q126 77 76 86Q27 94 7 34Z"/><path fill="#ffe198" d="M90 17C92 7 126 10 127 18S90 26 90 17Z"/><path fill="#975637" d="M99 17Q109 13 119 18Q108 20 99 17Z"/><path fill="none" d="M96 37Q111 43 122 38M88 53Q99 64 115 58M75 61Q77 77 89 82M55 64L56 84M36 60L30 68" stroke="#b9733a"/><path fill="none" stroke="#dd8d29" d="M77 16L64 11M77 24L66 28M79 32L73 39"/>',
  refinepot:'<ellipse fill="#e9dabb" stroke="none" cx="71" cy="90" rx="56" ry="7"/><path fill="#e88030" d="M36 75Q20 56 39 36Q37 53 50 50Q48 38 77 13Q67 37 90 40L100 28Q127 65 98 79Z"/><path fill="#f9ce4e" d="M54 74Q43 59 58 47L65 59L79 41L91 63L98 56Q107 77 88 82Z"/><path fill="#b77750" d="M31 26L101 34L76 84Q57 97 46 80Z"/><path fill="#eec187" d="M26 24Q42 9 103 25L113 28L104 38Q70 49 29 35Z"/><path fill="#c6c9be" d="M36 29Q55 19 97 33Q67 39 36 29Z"/><path fill="none" stroke="#edb576" d="M43 46L54 75"/>',
  turnstone:'<ellipse fill="#ebdbbf" stroke="none" cx="70" cy="89" rx="64" ry="8"/><path fill="#d6b487" d="M7 40L61 25L129 40V72L64 91L7 71Z"/><path fill="#fcdfad" d="M7 40L64 19L129 40L64 57Z"/><path fill="none" d="M64 57V90M36 51V80M96 50V80M7 55L64 74L129 56"/><path fill="#dfa253" d="M33 36V18L63 28L102 16V36L63 48Z"/><path fill="#ffe59b" d="M33 18L68 6L102 16L63 28Z"/><path fill="none" d="M63 28V48M16 17L23 22M112 22L123 16" stroke="#a2652d"/>',
  walkporch:'<ellipse fill="#efdfbd" stroke="none" cx="70" cy="91" rx="55" ry="6"/><path fill="#d2b890" d="M27 15H49V78H27ZM89 15H111V78H89Z"/><path fill="#f7dfaa" d="M14 10H124V23H14ZM20 23H56V31H20ZM82 23H118V31H82ZM21 74H55V82H21ZM83 74H117V82H83ZM15 82H124V91H15Z"/><path fill="none" stroke="#fff1c6" d="M34 36V68M43 36V68M96 36V68M105 36V68"/><path fill="none" stroke="#b58754" d="M57 69L68 62M68 69L79 62"/>',
  pickedfig:'<ellipse cx="70" cy="90" rx="60" ry="8" stroke="none" fill="#edd9b8"/><path fill="#80ae6f" d="M74 52Q33 62 24 31L46 32L36 8Q57 8 64 28L80 9Q95 30 74 52Z"/><path fill="none" stroke="#557246" d="M45 19L73 49"/><path fill="#94719b" d="M51 25C52 58 12 50 17 78Q23 97 51 91Q80 88 79 69C75 52 60 51 58 24Z"/><path fill="#cca2b7" stroke="none" d="M31 65Q26 71 29 77Q36 77 40 66Z"/><path fill="#d1d68e" d="M94 30Q91 43 75 54C49 81 86 101 110 89Q135 75 111 51L100 31Z"/><path fill="#e58071" d="M95 49Q90 57 82 62C66 81 103 92 111 74Q115 65 95 49Z"/><path fill="none" stroke="#f7dd99" d="M88 68L90 69M97 60L99 62M100 73L103 71M94 76L93 76"/>',
  spicebed:'<path fill="#a68877" d="M8 51L89 18L132 44V64L49 98L8 74Z"/><path fill="#d8c1a7" d="M8 51L49 74V98L8 74Z"/><path fill="#c1a693" d="M49 74L132 44V64L49 98Z"/><path fill="#fff3da" d="M8 51L89 18L132 44L49 77Z"/><path fill="#edbd74" d="M19 51L88 25L121 44L50 69Z"/><path d="M14 63L28 71M88 72L95 69M110 63L123 58" stroke="#88766b" stroke-width="2"/><g transform="translate(38 51) rotate(14)" stroke-width="1.8"><ellipse rx="8" ry="4.2" fill="#b4633c"/><path d="M-5 1Q-10 -11 2 -7Q4 -2 -5 1" fill="#87964f"/><circle r="3.4" fill="#f5d880" cx="4" cy="-3"/></g><g transform="translate(58 43) rotate(5)" stroke-width="1.8"><ellipse rx="8" ry="4.2" fill="#b4633c"/><path d="M-5 1Q-10 -11 2 -7Q4 -2 -5 1" fill="#87964f"/><circle r="3.4" fill="#f5d880" cx="4" cy="-3"/></g><g transform="translate(78 36) rotate(-19)" stroke-width="1.8"><ellipse rx="8" ry="4.2" fill="#b4633c"/><path d="M-5 1Q-10 -11 2 -7Q4 -2 -5 1" fill="#87964f"/><circle r="3.4" fill="#f5d880" cx="4" cy="-3"/></g><g transform="translate(59 58) rotate(25)" stroke-width="1.8"><ellipse rx="8" ry="4.2" fill="#b4633c"/><path d="M-5 1Q-10 -11 2 -7Q4 -2 -5 1" fill="#87964f"/><circle r="3.4" fill="#f5d880" cx="4" cy="-3"/></g><g transform="translate(81 49) rotate(-14)" stroke-width="1.8"><ellipse rx="8" ry="4.2" fill="#b4633c"/><path d="M-5 1Q-10 -11 2 -7Q4 -2 -5 1" fill="#87964f"/><circle r="3.4" fill="#f5d880" cx="4" cy="-3"/></g><g transform="translate(101 41) rotate(19)" stroke-width="1.8"><ellipse rx="8" ry="4.2" fill="#b4633c"/><path d="M-5 1Q-10 -11 2 -7Q4 -2 -5 1" fill="#87964f"/><circle r="3.4" fill="#f5d880" cx="4" cy="-3"/></g><path d="M44 31Q50 27 46 22T51 11M62 25Q68 19 64 15T68 5" fill="none" stroke="#bb8e62" stroke-width="3"/>',
  wallbeam:'<path fill="#ad8860" d="M14 54L49 31L124 42V80L85 98L14 82Z"/><path fill="#b79d82" d="M85 57L124 42V80L85 98Z"/><path fill="#f4d99e" d="M14 54L49 31L124 42L85 61Z"/><path fill="#e6bc85" d="M14 54L82 61L85 98L14 82Z"/><path stroke="#91653a" fill="none" d="M14 68L85 80L124 62M45 56V72M32 72V86M67 77V93M105 52V71M96 76V93M40 35L79 41L50 57M69 48L100 53"/><path fill="#8f5530" d="M46 26L59 14L112 31L113 50L95 63L46 45Z"/><path fill="#cb834a" d="M46 26L59 14L112 31L95 42Z"/><path fill="#ffcb7c" d="M95 42L112 31L113 50L95 63Z"/><ellipse cx="104" cy="47" rx="4" ry="7" fill="none" stroke="#a66030"/><path d="M53 34L76 42Q80 40 84 45L91 47M54 21L80 29M52 41L72 48" stroke="#6a432a" fill="none"/><path d="M35 74Q21 72 21 63Q34 61 35 74Q34 63 42 61Q45 68 35 74Z" fill="#a9ce7f"/><path d="M19 42L12 39M28 36L22 26M36 32V20M114 23L120 14M122 30L132 25" stroke="#bd632e" stroke-width="4"/>',
  stonesill:'<path fill="#a36c49" d="M9 57L46 12L131 34V48L95 96L9 72Z"/><path fill="#d6a770" d="M9 57L94 80L95 96L9 72Z"/><path fill="#ffdfa2" d="M9 57L46 12L131 34L106 66L101 65L102 71L94 81Z"/><g transform="matrix(1 .27 -.62 .76 48 17)" stroke-width="1.9" stroke="#85502e"><path fill="#f8c779" d="M0 0H76V51H0Z"/><path fill="#b77d57" d="M6 9H70V42H6Z"/><path fill="#f9db99" d="M8 11H37V40H8ZM39 11H68V40H39Z"/><g transform="translate(22.5 25.5)"><path fill="#db8454" d="M0 0Q-11 0 -12 -12Q0 -11 0 0Q0 -11 12 -12Q11 0 0 0Q11 0 12 12Q0 11 0 0Q0 11 -12 12Q-11 0 0 0Z"/><ellipse rx="5.6" ry="5.6" fill="#fff2b9"/><circle r="2.1" fill="#983e29" stroke="none"/></g><g transform="translate(53.5 25.5)"><path fill="#db8454" d="M0 0Q-11 0 -12 -12Q0 -11 0 0Q0 -11 12 -12Q11 0 0 0Q11 0 12 12Q0 11 0 0Q0 11 -12 12Q-11 0 0 0Z"/><ellipse rx="5.6" ry="5.6" fill="#fff2b9"/><circle r="2.1" fill="#983e29" stroke="none"/></g><circle cx="6" cy="4.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="6" cy="46.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="15" cy="4.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="15" cy="46.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="24" cy="4.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="24" cy="46.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="33" cy="4.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="33" cy="46.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="42" cy="4.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="42" cy="46.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="51" cy="4.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="51" cy="46.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="60" cy="4.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="60" cy="46.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="69" cy="4.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/><circle cx="69" cy="46.5" r="2.2" fill="#ffedbb" stroke-width="1.4"/></g><path d="M102 71L103 77L99 83M28 65L32 70L30 74M52 75L65 79" stroke="#96603a" fill="none"/>',
  framedrum:'<g transform="rotate(-23 70 54)"><path d="M18 44V64A52 35 0 0 0 122 64V44Z" fill="#a75536"/><path d="M19 47V56A51 35 0 0 0 121 56V47Z" fill="#df8650" stroke="none"/><path d="M18 48V56A52 35 0 0 0 122 56V48A52 35 0 0 1 18 48Z" fill="#52aaa2" stroke-width="2"/><path d="M23 67L30 82L39 79L48 94L58 85L70 98L82 85L92 94L101 79L110 82L117 67" fill="none" stroke="#ffcf7d" stroke-width="3"/><ellipse cx="70" cy="44" rx="52" ry="35" fill="#f5bd67"/><ellipse cx="70" cy="44" rx="47" ry="30.5" fill="#f5d6a4" stroke="#7e4828" stroke-width="2"/><path d="M27 46A44 29 0 0 1 113 39Q108 65 68 66Q39 66 27 46Z" fill="#fff0c9" stroke="none"/><path d="M31 44Q31 33 49 25M55 23L62 22" fill="none" stroke="#fffdf2" stroke-width="4"/><path d="M45 60Q61 67 81 61M86 59L92 57" fill="none" stroke="#eaba7e" stroke-width="2"/><path d="M38 49Q35 45 38 40M100 43Q101 46 99 49M96 53L94 55" fill="none" stroke="#d59563" stroke-width="2"/><path d="M13 36Q8 43 12 52M4 39L4 47M127 36Q132 43 128 52M136 39L136 47" stroke="#a75536" stroke-width="3" fill="none"/></g>',
  brickmould:'<g transform="rotate(-5 70 54)"><path d="M17 17H119V37H17Z" fill="#865136"/><path d="M17 17L23 11H115L119 17Z" fill="#f7ca80"/><path d="M23 22H110M53 32Q74 28 90 31" stroke="#683c2c" stroke-width="1.9" fill="none"/><path d="M35 17V37L23 81L19 56Z" fill="#aa6a42"/><path d="M102 17V37L117 80L121 56Z" fill="#b67248"/><path d="M27 16H36L22 60H10Z" fill="#ffdc95"/><path d="M101 16H110L128 60H116Z" fill="#ffdc95"/><path d="M27 24L17 50M107 22L118 48" stroke="#d38c51" stroke-width="2" fill="none"/><path d="M5 57H134V84Q134 86 131 86H8Q5 86 5 83Z" fill="#d58746"/><path d="M5 57L10 51H128L134 57Z" fill="#ffd795"/><path d="M8 61H131V68Q113 64 98 66Q74 70 54 68Q34 65 8 68Z" fill="#eda863" stroke="none"/><path d="M29 77Q57 73 70 76T110 77M76 65Q95 63 104 65" stroke="#ad5b35" stroke-width="2" fill="none"/><path d="M8 82H131" fill="none" stroke="#bf6c35"/><g fill="#874d31"><circle cx="17" cy="71" r="4.5"/><circle cx="121" cy="71" r="4.5"/></g><path fill="#bf6345" d="M28 56Q27 46 38 44Q43 35 53 41Q59 41 62 48Q72 49 71 57Q70 64 64 65Q60 76 54 75Q48 75 47 67Q42 65 38 67Q29 66 28 56Z"/><path d="M33 53Q37 47 42 48Q47 41 53 46M59 53Q64 52 65 56" fill="none" stroke="#f9ae77" stroke-width="3"/><path d="M27 95Q22 88 33 85Q37 80 42 85Q53 83 55 91Q55 96 44 96Z" fill="#bf6345"/><path d="M33 90Q36 87 40 88" stroke="#f9ae77" fill="none"/><ellipse cx="64" cy="93" rx="4" ry="3" fill="#bf6345"/><path fill="#76c6c6" d="M80 43C69 42 70 32 76 24L83 14C84 23 99 41 80 43Z"/><path fill="none" stroke="#d9f6ea" stroke-width="3" d="M77 32Q74 37 79 38"/></g>',
  scantephah:'<path fill="#b66b3d" d="M15 30H125L118 82C115 109 25 109 22 82Z"/><path fill="#e49a54" stroke="none" d="M17 31H111L104 84Q99 98 57 98Q26 95 23 81Z"/><path fill="#f5bd70" stroke="none" d="M34 36L51 41L53 97Q43 96 38 93ZM78 41L97 36L92 94L75 98Z"/><path fill="none" stroke="#99572e" stroke-width="1.9" d="M33 41L39 93M54 46L56 98M77 46L76 99M101 42L95 96M113 39L107 92"/><path fill="#71bdb1" d="M17 55C28 76 112 76 123 55L121 69C110 91 30 91 19 69Z"/><path fill="none" stroke="#c2ead3" stroke-width="2.8" d="M28 66Q46 76 82 73"/><g fill="#ffe493" stroke-width="1.7"><circle cx="34" cy="72" r="3"/><circle cx="67" cy="77" r="3"/><circle cx="102" cy="73" r="3"/></g><ellipse fill="#ffcf82" cx="70" cy="30" rx="56" ry="22"/><ellipse fill="#b87031" cx="70" cy="30" rx="47" ry="15.5"/><path fill="#f3b642" stroke="none" d="M25 31Q27 22 39 22Q46 16 56 18Q62 13 72 16Q82 14 93 18Q107 18 116 30C111 48 31 50 25 31Z"/><g fill="#ffe794" stroke="#9f5527" stroke-width="1.6"><ellipse cx="35" cy="29" rx="5.6" ry="2.7" transform="rotate(-24 35 29)"/><ellipse cx="48" cy="23" rx="5" ry="2.7" transform="rotate(-16 48 23)"/><ellipse cx="45" cy="35" rx="6" ry="3" transform="rotate(23 45 35)"/><ellipse cx="59" cy="31" rx="6" ry="3" transform="rotate(-33 59 31)"/><ellipse cx="63" cy="21" rx="5" ry="2.6" transform="rotate(20 63 21)"/><ellipse cx="66" cy="39" rx="5" ry="2.5" transform="rotate(10 66 39)"/><ellipse cx="76" cy="27" rx="6.7" ry="3" transform="rotate(15 76 27)"/><ellipse cx="82" cy="37" rx="6" ry="3" transform="rotate(-28 82 37)"/><ellipse cx="87" cy="21" rx="5" ry="2.8" transform="rotate(15 87 21)"/><ellipse cx="95" cy="31" rx="5.6" ry="3" transform="rotate(32 95 31)"/><ellipse cx="106" cy="27" rx="4" ry="2.2" transform="rotate(22 106 27)"/></g><path stroke="#c18a36" stroke-width="1.2" fill="none" d="M32 30L35 29M45 24L48 23M42 34L46 35M55 33L59 31M60 20L63 21M63 38L66 39M72 26L77 27M79 38L82 37M84 20L87 21M92 29L95 31M104 26L106 27"/><path stroke="#ffe696" stroke-width="2" d="M47 29L50 29M68 32L70 32M93 39L95 38M101 22L103 23M31 34L33 35M73 19L76 19M52 39L54 40"/><path d="M22 26Q26 18 45 15M42 55L48 56" stroke="#fff4cd" stroke-width="3.5" fill="none"/>',
  cargoamphora:'<g transform="rotate(30 70 53)"><path fill="#f2bd73" fill-rule="evenodd" d="M53 24C26 12 22 44 48 45L47 38C36 39 34 26 49 31ZM87 24C114 12 118 44 92 45L93 38C104 39 106 26 91 31Z"/><path fill="#e29959" d="M60 9V16Q46 20 46 32C46 60 50 76 64 93Q70 101 76 93C90 76 94 60 94 32Q94 21 80 16V9Z"/><path d="M61 15Q47 23 48 35Q48 79 70 95Q82 81 85 37Q85 19 75 15Z" stroke="none" fill="#f5c87d"/><path fill="#79c3ba" d="M46 35Q70 42 94 35L93 45Q70 52 47 45Z"/><path fill="#f9daa0" d="M57 8Q70 5 83 8V14Q70 17 57 14Z"/><path d="M60 23Q55 25 55 30M54 54L56 63" stroke="#fff1c9" stroke-width="4"/><path d="M65 75L71 77L77 74" fill="none" stroke="#bb683d"/></g><path d="M29 83Q20 83 16 70Q27 70 29 83ZM32 66Q19 56 31 50Q36 55 32 66ZM96 80Q99 64 115 64Q114 75 96 80Z" fill="#7acac7"/><path d="M23 93Q33 88 44 93T66 93T88 93T110 93" fill="none" stroke="#438d91" stroke-width="4"/>',
  reedboat:'<path d="M9 83Q24 74 38 82T65 82T93 82T126 81L121 89Q112 96 99 91T69 92Q54 99 38 91Q24 87 19 90Z" fill="#98d4cc" stroke="none"/><path d="M31 55L35 34Q37 20 51 20H71Q81 22 85 30L87 54Z" fill="#f7ca74"/><path d="M35 45L39 31Q43 22 51 22M43 46L46 30Q48 24 53 22M51 47L54 31Q56 25 60 22" fill="none" stroke="#c0863e" stroke-width="2"/><path d="M58 54L60 34Q62 21 73 21Q84 22 86 37L87 53Z" fill="#a96c39"/><path d="M61 32H84M34 36L59 38M33 43L59 45" fill="none" stroke-width="2"/><path d="M7 42L10 31L19 30Q22 46 40 49Q76 55 102 49Q117 45 122 22L132 25Q134 61 102 76Q63 90 30 71Q14 62 7 42Z" fill="#be853d"/><path fill="#ffd276" d="M7 35L9 27L19 29Q24 47 43 48Q115 57 120 22L131 23Q129 72 77 71Q23 73 7 35Z"/><path d="M14 36Q25 64 66 63Q114 69 126 32M24 44Q49 59 77 57" stroke="#be853d" stroke-width="2" fill="none"/><path d="M11 44L22 38L25 43L14 50ZM35 47L42 48L38 75L31 72ZM96 49L103 48L110 71L103 75ZM117 33L131 36L130 42L115 39Z" fill="#73b9a5"/><path d="M74 40Q76 37 79 40L51 83L45 81Z" fill="#ddb272"/><path d="M53 72L60 76L52 94Q45 99 36 89Z" fill="#dd784c"/><path d="M47 86L53 78" fill="none" stroke="#ffa972" stroke-width="2"/><path d="M11 85Q19 79 25 83M64 87Q74 81 82 85M103 85L110 83" stroke="#437f87" stroke-width="3.5" fill="none"/>',
  brokenyoke:'<g fill="none"><path stroke-width="10" d="M17 44Q13 94 32 92T49 40M93 47Q90 98 110 92T124 40"/><path stroke-width="5" stroke="#93c6b1" d="M17 44Q13 94 32 92T49 40M93 47Q90 98 110 92T124 40"/></g><path fill="#bd7640" d="M6 49L8 35Q36 21 63 30L56 38L65 41L55 49L60 60Q37 43 15 62Q6 65 6 49ZM80 36L87 45L78 51L85 55L78 64Q95 47 124 59Q137 65 134 39L129 33Q107 26 80 36Z"/><path fill="#ffcc78" d="M7 36Q34 19 63 30L55 37L64 40L54 47L56 50Q35 37 7 54ZM80 36L87 45L78 51L84 54Q104 41 134 52L134 35Q108 23 80 36Z"/><path stroke="#ffe8ad" stroke-width="3" fill="none" d="M16 37L26 33M99 36Q107 34 117 36"/><path fill="#ef9161" d="M23 28L31 26L36 48L28 51ZM107 29L115 30L112 52L104 51Z"/><g fill="none" stroke-width="3"><path stroke="#ce643a" d="M66 21L61 12M74 20L79 8M82 25L91 19"/><path stroke="#85502f" d="M43 34L48 35M121 42L126 43"/></g><path fill="#ffc565" d="M66 63L69 54L73 63ZM60 74L65 69L65 78Z"/>',
  vinehook:'<path d="M64 79Q94 69 116 45M91 67Q97 79 113 82" stroke-width="5" stroke="#835335" fill="none"/><ellipse cx="116" cy="45" rx="5" ry="3.5" fill="#ffd191" transform="rotate(34 116 45)"/><path d="M92 68Q90 56 98 52L99 57Q110 51 107 45Q92 36 87 51L81 43Q72 63 92 68Z" fill="#b9d271"/><path d="M96 73Q110 62 119 69L114 73Q123 72 128 80L122 82L126 91L110 89L109 95Q94 89 96 73Z" fill="#8bba77"/><path d="M97 74L114 82" stroke="#527046"/><path fill="#c0dada" d="M41 61C54 28 73 6 98 9Q116 11 121 31Q104 18 85 34Q68 46 55 71Z"/><path d="M50 59Q76 15 103 21" stroke-width="5" stroke="#f2fffa" fill="none"/><path d="M40 55L60 69L36 100Q28 105 19 98Q11 92 17 82Z" fill="#d78c49"/><path d="M22 86L39 65" stroke-width="4" stroke="#ffce80"/><circle cx="27" cy="92" r="3" fill="#ffdf80"/><path d="M38 58L45 49L65 63L59 73Z" fill="#f4c968"/>',
  eastbooth:'<path fill="#b77943" d="M26 40H35V98H26ZM103 36H112V98H103ZM70 37H78V79H70Z"/><path d="M12 51L35 18L104 24L126 54Z" fill="#e0aa59"/><path fill="none" stroke="#995827" d="M43 24L30 44M55 25L46 45M69 25V47M80 26L87 47M94 31L104 47"/><path d="M109 92Q132 60 112 32Q97 9 62 18" stroke="#5e854d" fill="none" stroke-width="5"/><path fill="#8eb95b" d="M83 16Q58 -4 45 15Q56 35 83 16ZM102 23Q96 2 123 7Q128 22 102 23ZM119 38Q120 20 136 22Q140 39 119 38ZM110 31Q90 19 86 34Q95 45 110 31Z"/>',
  cymbals:'<g transform="rotate(-24 45 57)"><ellipse cx="45" cy="57" rx="27" ry="40" fill="#e2a14d"/><ellipse cx="48" cy="56" rx="23" ry="37" fill="#ffda7b"/><ellipse cx="48" cy="56" rx="12" ry="19" fill="#e6a749"/><path d="M44 48Q56 43 52 58" fill="none" stroke="#fff3c4" stroke-width="4"/></g><g transform="rotate(24 96 58)"><ellipse cx="96" cy="58" rx="23" ry="40" fill="#f9cf76"/><path d="M97 38C124 29 124 85 97 78Q106 57 97 38Z" fill="#e89d4a"/><path d="M115 50Q135 57 115 67" fill="none"/></g><path d="M67 18V7M58 21L51 13M76 21L84 12" stroke="#d5892e" stroke-width="4"/>',
  cubitrod:'<g transform="rotate(-25 70 54)"><path d="M12 41H128V67L121 73H5V47Z" fill="#c77a46"/><path d="M5 47H121V73H5Z" fill="#ffcc81"/><path d="M5 47L12 41H128L121 47Z" fill="#ffedbd"/><path d="M17 48V65M25 48V55M33 48V55M41 48V65M49 48V55M57 48V55M65 48V65M73 48V55M81 48V55M89 48V65M97 48V55M105 48V55M113 48V65" fill="none"/></g>',
  pomcap:'<path fill="#e2a362" d="M39 55H101V99H39ZM22 21H118Q119 67 89 73H51Q21 65 22 21Z"/><path fill="none" d="M26 41L45 22L69 47L95 22L114 41M27 23L46 45L69 22L94 46L115 23M54 75V98M86 75V98"/><rect x="15" y="11" width="110" height="13" rx="6" fill="#ffd37b"/><rect x="31" y="68" width="78" height="12" rx="6" fill="#ffd37b"/><g fill="#dc804b"><path d="M31 42L27 33L36 36L41 31L43 43C64 48 43 78 26 59Q17 47 31 42Z"/><path d="M64 43L61 34L70 38L79 34L76 43C99 52 72 79 57 61Q50 47 64 43Z"/><path d="M97 43L99 31L104 36L113 33L109 42C128 50 110 75 95 60Q85 49 97 43Z"/></g><path stroke="#ffe3a1" stroke-width="4" d="M29 51L32 48M62 52L65 49M97 51L100 48"/>',
  feastbread:'<ellipse cx="70" cy="70" rx="60" ry="26" fill="#76a99b"/><ellipse cx="70" cy="66" rx="54" ry="21" fill="#ffefd1"/><path fill="#da8f45" d="M20 58C19 8 115 1 120 56C125 94 17 94 20 58Z"/><ellipse cx="70" cy="44" rx="47" ry="26" fill="#f6be65" stroke="none"/><path d="M41 44Q44 33 55 31M59 50Q64 34 77 29M83 50Q88 40 97 38" fill="none" stroke="#fff0bc" stroke-width="6"/><path d="M34 56L38 58M96 60L100 58M66 64H70" fill="none" stroke="#a56636"/>',
  loveseal:'<g transform="rotate(24 70 55)"><circle cx="70" cy="61" r="37" fill="#ebaa43"/><circle cx="70" cy="61" r="25" fill="#fff7da"/><path fill="#df8a40" d="M38 23V36C39 53 101 53 102 36V23Z"/><ellipse cx="70" cy="23" rx="32" ry="15" fill="#ffd56c"/><path fill="#7cafa3" d="M70 33Q39 18 58 15Q66 14 70 20Q78 11 87 17Q94 24 70 33Z"/><path d="M42 66Q43 80 58 87" stroke="#fff2a3" stroke-width="4" fill="none"/></g>',
  twopans:'<path d="M65 26H75V88H65Z" fill="#cc8e55"/><path d="M51 87H89L102 98H38Z" fill="#f6c16b"/><circle cx="70" cy="18" r="10" fill="#ffdb75"/><path d="M10 63L29 27L48 63ZM92 63L111 27L130 63Z" fill="none"/><rect x="20" y="22" width="100" height="8" rx="4" fill="#f4bd65"/><circle cx="70" cy="26" r="6" fill="#77ada0"/><path fill="#ffdc7c" d="M7 62H51C44 88 14 88 7 62ZM89 62H133C126 88 96 88 89 62Z"/>',
  spindle:'<g transform="rotate(24 72 54)"><rect x="67" y="5" width="9" height="97" rx="4" fill="#c88b53"/><path d="M64 25Q71 16 79 30L90 73H53Z" fill="#86bead"/><path d="M64 31L80 39M61 40L82 50M60 51L86 61M56 60L83 72" fill="none"/><ellipse cx="71" cy="76" rx="27" ry="9" fill="#f7bd76"/></g><path d="M86 32C137 25 127 100 99 91C70 82 120 62 119 98" fill="none" stroke="#487e73" stroke-width="4"/>',
  ironedge:'<g transform="rotate(34 70 55)"><rect x="61" y="5" width="14" height="100" rx="5" fill="#dc9a59"/><path d="M43 14H77Q93 16 106 5Q115 31 106 54Q90 39 76 39H43Z" fill="#8da7ad"/><path d="M97 12L106 5Q115 31 106 54L97 47Q104 29 97 12Z" fill="#d8e4e4"/></g><path d="M74 85Q102 68 122 87V97H74Z" fill="#c4baa3"/>',
  springjar:'<path fill="#94cfc4" d="M15 91Q43 80 66 85Q103 79 125 93Q87 104 35 98Z"/><path d="M88 27C136 16 128 68 94 68L96 57Q125 43 90 39Z" fill="#c5794b"/><path fill="#e5a167" d="M48 16H90V30C119 47 100 84 82 92H53Q13 60 48 30Z"/><rect x="42" y="9" width="54" height="12" rx="6" fill="#f4c18b"/><path d="M39 40Q64 49 98 40L101 51Q68 60 35 52Z" fill="#f7d797"/><path d="M54 22L70 38L59 52L75 64L64 74L70 92" stroke-width="4" fill="none"/><path d="M23 64Q10 80 23 80Q34 80 23 64Z" fill="#72b8c8"/>',
  flourpot:'<path d="M27 34C-2 24 8 65 28 61M79 35C103 23 105 57 84 60" fill="none" stroke-width="6"/><path d="M25 24H83L81 38C102 58 85 89 70 95H37C21 88 7 55 27 38Z" fill="#da8655"/><ellipse cx="54" cy="24" rx="34" ry="13" fill="#f6bd81"/><path d="M26 24Q44 7 63 20Q75 18 82 24Q57 39 26 24Z" fill="#fff0c9"/><path d="M20 53Q52 65 89 53L89 66Q53 80 20 66Z" fill="#ffcf87"/><path d="M100 49H117L116 65Q137 80 119 97H97Q78 80 101 65Z" fill="#97b89d"/><rect x="96" y="44" width="24" height="9" rx="4" fill="#fbd479"/>',
  warcart:'<path fill="#cd8051" d="M17 26Q72 4 87 32L91 70H17Z"/><path fill="#ffda87" d="M16 25Q72 4 88 31L89 42Q69 15 16 36Z"/><path d="M23 43V61M36 40V60M50 36V61M65 38V61M78 43V61" fill="none"/><path d="M12 62H95Q116 61 124 42L131 47Q119 71 95 72H12Z" fill="#d99a56"/><circle cx="49" cy="70" r="30" fill="#f6c875"/><circle cx="49" cy="70" r="24" fill="#fff0cf"/><path d="M49 46V94M25 70H73M32 53L66 87M32 87L66 53"/><circle cx="49" cy="70" r="8" fill="#7aafa6"/>',
  altar:'<path fill="#e4a449" d="M38 30H101V91H38Z"/><path fill="#f9d774" d="M38 30H83V91H38ZM31 22H108V34H31ZM33 83H106V94H33Z"/><path fill="#ffd66d" d="M36 23L32 11L47 23H92L107 11L103 23Z"/><path fill="none" d="M45 42H76V75H45ZM89 42V75M59 18Q52 13 59 7M74 18Q81 13 74 7"/>',
  firepan:'<path fill="#dda059" d="M78 58L117 37Q132 34 126 46L82 72Z"/><path fill="#f2c273" d="M10 56Q53 36 94 56Q86 91 52 91T10 56Z"/><path fill="#a44f31" d="M11 56L24 40L40 42L52 30L68 44L77 40L94 56Q53 76 11 56Z"/><path fill="none" stroke="#ffb247" stroke-width="5" d="M32 52L44 54L54 44M63 52L72 53"/><path d="M37 28Q30 20 37 11M66 30Q74 19 66 10" fill="none"/>',
  trumpets:[0,1].map(j=>'<g transform="translate(0 '+(j*37)+') rotate(-14 70 35)"><path fill="#b3c8d3" d="M14 32H78Q101 32 115 15V57Q101 40 78 40H14Z"/><ellipse cx="116" cy="36" rx="8" ry="21" fill="#74959f"/><path d="M16 29V43M39 30V42M87 30V42"/><path d="M91 33L104 28" stroke="white"/></g>').join(''),
  grapes:'<path d="M31 18L111 24M69 21L66 38" stroke-width="6"/><path fill="#8fb069" d="M70 24Q88 0 116 11L108 17L125 31L108 32L105 43Q82 44 70 24Z"/>'+[[69,87],[56,70],[81,69],[42,52],[68,52],[94,51],[54,35],[80,35]].map(([x,y],j)=>'<g transform="translate('+x+' '+y+')"><circle r="13" fill="'+(j%2?'#aa84bd':'#82659f')+'"/><path stroke="#f4daff" d="M-6 -4L-3 -7"/></g>').join(''),
  tefillin:'<path fill="none" stroke="#67483b" stroke-width="7" d="M60 70C-7 31 13 101 55 88S142 85 120 49Q107 33 101 78"/><path fill="#634c42" d="M34 62V23L73 12L104 23V62L113 69V78L67 89L24 76V66Z"/><path fill="#907468" d="M34 23L67 34L104 23L73 12Z"/><path fill="none" d="M67 34V72M24 66L67 79L113 69M34 62L67 72L104 62"/>',
  tablets:[-1,1].map(j=>'<g transform="translate('+(70+27*j)+' 54) rotate('+(5*j)+')"><rect x="-25" y="-38" width="50" height="76" rx="6" fill="#c3cdc9"/><path fill="none" d="M-14 -22H13M-13 -10H9M-14 2H14M-10 14H13M-14 26H7"/></g>').join(''),
  riverstones:[0,1,2,3].map(row=>[0,1,2].map(col=>'<path transform="translate('+(35+col*34+(row%2)*7)+' '+(21+22*row)+') rotate('+(col-row)*5+')" fill="'+['#a3b2a3','#d6c0a2','#9daeb8','#e6d7ba'][(row+col)%4]+'" d="M-15 3Q-14 -8 -4 -9Q9 -12 14 0Q17 10 2 9Q-16 11 -15 3Z"/>').join('')).join(''),
  shofar:'<path fill="#eabd7e" d="M14 27Q47 121 89 46L104 13L132 44Q65 149 8 31Z"/><ellipse cx="117" cy="29" rx="10" ry="22" transform="rotate(-43 117 29)" fill="#9c6240"/><path fill="none" d="M24 48L17 54M44 69L35 80M64 70L68 88M85 52L106 72M92 38L117 60"/>',
  torch:'<path fill="#bd7844" d="M55 51H85L76 99H64Z"/><path fill="#ec7948" d="M52 54Q36 40 53 23Q53 34 60 31Q77 14 69 4Q90 13 86 33L93 25Q105 48 86 54Z"/><path fill="#ffda69" d="M62 55Q55 45 74 29Q73 39 81 46L79 55Z"/><path fill="#dcab61" d="M50 53H90L85 69H55Z"/><path d="M54 62L87 58M62 68L86 64"/>',
  clayjug:'<path fill="#d38257" fill-rule="evenodd" d="M87 33C131 10 139 79 93 79L93 68C121 68 120 28 90 45Z"/><path fill="#df9366" d="M48 19H85V35C123 54 100 84 85 95H48C25 73 17 54 48 35Z"/><ellipse fill="#974f3d" cx="66" cy="18" rx="25" ry="8"/><path fill="none" stroke="#ffdc9e" stroke-width="5" d="M36 58Q65 66 99 58"/><path fill="none" d="M63 27L56 45L67 49L55 69L64 76L60 94"/>',
  grain:[-30,0,30].map(a=>'<g transform="rotate('+a+' 70 87)"><path d="M70 99V9M61 21V11M79 21V11" stroke="#996a2a"/>'+[20,31,42,53].map(y=>'<path fill="#f3c650" transform="translate(70 '+y+')" d="M0 10Q-12 9 -10 -4Q-1 -2 0 10Q12 9 10 -4Q1 -2 0 10Z"/>').join('')+'</g>').join('')+'<path d="M56 81L84 88M55 89L84 80" stroke="#448e83" stroke-width="5"/>',
  sandal:'<g transform="rotate(35 70 54)"><path fill="#ebbf74" d="M44 27Q45 6 70 7T96 30L90 74Q91 100 70 100Q49 100 50 74Z"/><path stroke="#ae753d" d="M51 19H88M49 29H91M50 39H91M52 49H90M52 59H88M54 69H86M55 79H85M60 89H80"/><path fill="none" d="M48 63Q69 54 70 28Q71 54 92 63M70 28V19" stroke-width="7" stroke="#865033"/></g>',
  oilhorn:'<path fill="#e7b367" d="M18 80Q77 84 85 22L124 36Q102 105 18 88Z"/><ellipse cx="105" cy="28" rx="23" ry="9" transform="rotate(18 105 28)" fill="#ffdb65"/><path d="M79 41L111 54M76 49L106 62M57 70L68 87" fill="none"/><path fill="#f4c745" d="M60 13C56 26 38 40 57 45Q75 44 60 13Z"/>',
  sling:'<path fill="none" stroke="#a27248" stroke-width="5" d="M42 57C-15 65 16 7 67 19S127 52 124 24Q120 7 111 18T124 28M98 57C150 73 99 106 58 89L18 79"/><path fill="#bf8050" d="M34 57Q70 22 106 57Q70 94 34 57Z"/><ellipse fill="#b3bcb4" cx="70" cy="53" rx="17" ry="12"/><path d="M12 76L21 82M16 73L19 83"/>',
  lyre:'<path fill="#d79751" d="M27 16Q40 44 34 60C18 108 122 108 106 60Q99 38 113 16L100 12Q87 32 92 58Q71 72 48 58Q53 30 40 12Z"/><path stroke="#784d2f" stroke-width="6" d="M22 24H118M50 78H90"/>'+[0,1,2,3,4].map(j=>'<path stroke="#ac7936" d="M'+(54+8*j)+' 21V76"/>').join(''),
  crown:'<path fill="#efb540" d="M18 28L48 49L70 14L92 49L122 28L108 90H32Z"/><path fill="#ffe493" d="M26 70Q70 61 114 70L110 90Q70 80 30 90Z"/><path fill="#4b9b99" d="M70 39L80 53L70 65L60 53Z"/><g fill="#da7154"><circle cx="18" cy="28" r="6"/><circle cx="70" cy="14" r="6"/><circle cx="122" cy="28" r="6"/></g>',
  mustard:'<path fill="none" stroke="#68864a" stroke-width="5" d="M72 77Q65 45 86 32"/><path fill="#95bb69" d="M71 60Q29 65 25 29Q61 23 71 60ZM77 43Q80 4 115 12Q115 43 77 43Z"/><path d="M49 43L69 58M78 42L98 26" fill="none"/><circle cx="71" cy="86" r="11" fill="#d19b43"/><path d="M66 84L69 81" stroke="#fff6c4"/>',
  denarius:'<circle cx="70" cy="54" r="45" fill="#bfccd2"/><circle cx="70" cy="54" r="37" stroke-dasharray="2 6" fill="#dce1e3"/><path fill="#9eaeb3" d="M48 79L58 65C32 28 77 12 86 40L93 51L87 53Q90 66 75 65L82 79Z"/><path d="M50 48L71 28M56 43L55 34M64 36L72 38M77 44H79" fill="none"/>',
  oilLamp:'<path fill="#d48156" d="M43 45Q82 27 99 53L129 54Q122 79 100 82Q62 103 32 76Q15 55 43 45Z"/><path fill="none" d="M32 55C7 18 1 75 31 68" stroke-width="7"/><ellipse fill="#854935" cx="65" cy="55" rx="18" ry="8"/><path d="M116 57L117 43" stroke-width="5"/><path fill="#f6b846" d="M116 46Q97 43 115 11Q118 24 126 31Q133 44 116 46Z"/><path d="M39 74Q59 87 87 75" stroke="#ffcd8b" fill="none"/>',
  basket2:'<path fill="#e4b465" d="M17 44Q70 -9 123 44L111 83Q70 102 29 83Z"/><path d="M18 44Q70 62 122 44M25 64Q70 80 115 64M42 51L49 89M70 53V91M98 51L91 88" fill="none"/><ellipse cx="70" cy="23" rx="10" ry="6" fill="#fbe08b"/>',
  mould:'<path d="M9 56L80 16 132 44 58 86Z" fill="#de9354"/><path d="M28 56L80 27 112 44 58 75Z" fill="#fff6df"/><path d="M9 56L58 86 132 44V58L58 100 9 70Z" fill="#bc6e39"/>',
  timbrel:'<g transform="rotate(-16 70 52)"><rect x="23" y="20" width="94" height="72" rx="10" fill="#c97b54"/><rect x="23" y="12" width="94" height="68" rx="10" fill="#f5d9a5"/><rect x="32" y="20" width="76" height="51" rx="6" fill="#fff1cf"/></g>',
  ark:'<g fill="#f4c04b"><rect x="24" y="43" width="92" height="48" rx="5"/><path d="M19 39H121V48H19ZM32 39Q44 26 27 10Q57 13 64 36L48 28V39ZM108 39Q96 26 113 10Q83 13 76 36L92 28V39Z" fill="#ffe28a"/><path d="M4 69H136" stroke-width="7"/><circle cx="35" cy="69" r="6"/><circle cx="105" cy="69" r="6"/></g>',
  ephod:'<path fill="#458c9c" d="M42 9H56Q70 32 84 9H98L114 92Q70 104 26 92Z"/><path d="M37 74H103" stroke="#fdd367" stroke-width="9"/><g fill="#e8bd61"><circle cx="47" cy="14" r="7"/><circle cx="93" cy="14" r="7"/><rect x="47" y="27" width="46" height="41" rx="5"/></g>'+Array.from({length:12},(_,j)=>'<circle r="3.6" cx="'+(57+13*(j%3))+'" cy="'+(34+9*Math.floor(j/3))+'" fill="'+['#ca6958','#8bc69c','#729dd8','#bb83b7'][j%4]+'"/>').join(''),
  veil:'<path d="M20 16H120V91H20Z" fill="#816daa"/><path d="M35 16V91M59 16V91M81 16V91M105 16V91" stroke="#bd798a" stroke-width="9"/><path d="M13 13H127M14 94H126" stroke="#ddaa3d" stroke-width="7"/>',
  meal:'<path d="M19 54Q49 48 62 25T121 54" fill="#fff7dc"/><path d="M12 53H128Q115 93 70 93T12 53Z" fill="#da8450"/><path d="M26 69H114" stroke="#f9d889" stroke-width="5"/>',
  net:'<path fill="#cfe5df" d="M15 30Q67 9 124 28L103 86Q72 99 36 86Z"/><path fill="none" d="M30 26L88 90M54 21L108 79M80 22L115 57M22 51L58 91M111 26L52 90M86 22L33 78M60 22L26 58M116 47L78 92"/><g fill="#df9355"><circle cx="16" cy="30" r="7"/><circle cx="51" cy="22" r="7"/><circle cx="88" cy="22" r="7"/><circle cx="124" cy="28" r="7"/></g>',
  jar:'<path fill="#9ad1c9" d="M60 16H80V41C122 78 94 97 70 97S18 78 60 41Z"/><rect x="54" y="10" width="32" height="11" rx="5" fill="#b6ded3"/><path fill="#ffd276" d="M43 66Q54 61 70 66T97 66Q103 92 70 92T43 66"/><path stroke="white" fill="none" d="M61 50L54 58M66 27V38"/>',
  harp:'<path d="M103 20V80M88 20V68M73 21V57M58 22V45M43 22V35" stroke="#995927"/><path d="M115 96C87 77 28 43 22 27Q15 11 37 13L110 14Q121 16 116 26L38 24Q67 55 120 78Z" fill="#e8a64e"/><circle cx="29" cy="21" r="8" fill="#fdde88"/>',
  mirror:'<path fill="#d4a264" d="M65 61L61 94Q70 103 79 94L75 61Z"/><circle cx="70" cy="40" r="34" fill="#f5cf89"/><circle cx="70" cy="40" r="28" fill="#b5d2d7"/><path d="M52 42L72 22M57 53L82 28" stroke="white" stroke-width="5"/>',
  coffin:'<g transform="rotate(14 70 54)"><path fill="#be8452" d="M45 23L57 11H100V84L87 97H45Z"/><path fill="#f3bf7d" d="M45 23H87V97H45Z"/><path d="M87 23L100 11M45 39H87L100 28M45 78H87L100 65M56 51V66M65 51V66M74 51V66" fill="none"/></g>'
 }
 if(motifs[kind])return picture('<g '+styles+'>'+motifs[kind]+'</g>',!got(i))
 let shapes={star:`<path ${styles} fill="#f7c64b" d="M70 10L84 39L116 44L92 66L98 97L70 82L42 97L48 66L24 44L56 39Z"/>`,tablet:`<g transform="rotate(-8 70 55)" ${styles}><rect x="40" y="13" width="60" height="84" rx="11" fill="#dca271"/><path d="M50 32h35M50 44h42M50 56h37M50 68h42M50 80h28"/></g>`,frog:`<g fill="#89a46e" ${styles}><ellipse cx="70" cy="64" rx="40" ry="25"/><circle cx="50" cy="39" r="14"/><circle cx="90" cy="39" r="14"/><path d="M50 39h1M90 39h1M56 60Q70 74 84 60" fill="none"/></g>`,seal:`<g ${styles} fill="#afbbad"><rect x="45" y="23" width="50" height="68" rx="10"/><ellipse cx="70" cy="24" rx="25" ry="8"/><path d="M45 43L70 66L95 43M45 60L70 83L95 60" fill="none"/></g>`}
 return picture(shapes[kind]||use(kind,70,94,1.65),kind!=='star'&&!got(i))
}
function nextGift(){
 const l=focus(),visible=rewards.map((r,i)=>i).filter(i=>collectible(i)&&!got(i))
 const candidates=visible.map(i=>{
  const remaining=missing(rewards[i]).map(dayOf)
  return {i,d:Math.max(...remaining),n:remaining.length,here:remaining.includes(l.day)}
 }).sort((a,b)=>a.d-b.d||a.n-b.n)
 const next=candidates.find(x=>x.here&&x.n===1)||candidates.find(x=>x.d>=l.day&&x.d<=route.segments[l.segment].end)||candidates[0]
 if(!next)return ''
 const r=rewards[next.i],type=r[2]==='book'?r[0]+'郵票':r[2]==='leg'?'旅程章':r[4]?'旅伴':'紀念品'
 return btn('gift:'+next.i,'下一件收藏 · '+type+'　尚欠 '+next.n+(r[2]==='book'?' 段':' 篇'),'btn wide top')
}
// Field notes are independent of the reader's progress. Lesson IDs here are stable keys, not day numbers.
// Each note links to the matching lesson(s), a museum object, a passage and a close-reading prompt.
const fieldNotes={
 garden:[
 ['樹苗',[10],10,'創世記 2:8–15','GEN/2','誰先動手栽種？','第 8 節已說上帝安置那人，接着才寫樹木生長和河水灌溉。第 15 節再說安置，這次還交代那人要耕耘看管。他接手照料的地方，誰先栽種了？','這是第 8 日看過的埃及庭園模型。第 10 日文章展示的是另一件庭園圖。找找兩件作品各用甚麼方法表現水。再讀第 10 節，園中的河水向哪裏流去？'],
 ['皮衣',[12,14],-2,'創世記 3:20–24','GEN/3','葉裙和皮衣，誰替誰穿上？','創 3:7 說兩個人把無花果樹葉編在一起，為自己遮身。到 3:21，做衣服和替他們穿上的都是上帝。這一節交代了皮料，沒有描述剪裁或染色。','對照下圖的亞麻衣，一幅布對摺後縫合兩側，留出臂孔。創世記提到的皮衣用料不同。回到故事裏，穿衣和離開園子，哪一件先發生？']
 ],
 travel:[
 ['帳棚',[30],30,'創世記 12:4–9','GEN/12','帳棚拆走後，甚麼留了下來？','帳棚可拆卸，讓家戶換地方停留。圖中的古亞述家書是商人寫給三位兄弟的，讓我們想到分隔兩地的家人。它沒有描畫亞伯蘭的帳棚。第 8 節把支搭帳棚和築壇寫在一起。亞伯蘭再度起行時，讀者仍能按伯特利與艾之間的位置找到這一站。','創 13:3–4 寫他沿原路回來。敘述者用哪兩樣東西讓你認出舊地？'],
 ['行囊',[30,31],30,'創世記 12:4–5','GEN/12','一個家怎樣上路？','古亞述的商人曾以驢隊長途運送錫和紡織品，也用泥版跟遠方家人通信。創世記寫亞伯蘭帶着家人、財物和在哈蘭獲得的人口同行，沒有列出貨物或牲畜的清單。','把鏡頭從一個背包拉遠。這一行人裏，誰有名字？誰只被一筆帶過？']
 ],
 shepherd:[
 ['牧杖',[60,64],-1,'創世記 32:9–12','GEN/32','一根杖怎樣量出二十年的變化？','杖可以支撐步行。雅各禱告時記起當初只帶一根杖渡河，如今同行的人和牲畜已可分成兩隊。這根杖讓他想起自己領受了多少，也叫人明白他此刻怕失去甚麼。','館藏木杖長約 138.5 厘米，出自埃及瓦赫墓。創世記沒有交代雅各的杖有多長，或杖頭是否彎曲。'],
 ['羊群與工價',[60,61,62],60,'創世記 30:31–36','GEN/30','羊身上的斑點，誰可以查驗？','雅各提出用牲畜毛色分辨工價。日後查點時，羊群本身就可以作證。談妥後，拉班馬上把一批牲畜交給兒子，還隔開三天的路程。','這件較晚期的僱用契約寫在泥版上。若你記錄兩人的約定，除了毛色，還要列明誰能接觸哪一群羊嗎？'],
 ['哥哥的衣服',[55],-2,'創世記 27:15–16、26–27','GEN/27','以撒怎樣聞出兒子的身分？','利百加取出以掃的好衣服給雅各穿，再把山羊羔皮包在他的手和頸上。羊皮改變觸感，衣服卻在父親親近兒子時帶來另一個線索。','祝福開頭把氣味比作甚麼？下圖的亞麻衣只供觀察衣服的結構，經文沒有指出以掃那一件用甚麼布料。']
 ],
 scribe:[
 ['書寫板',[76,77],76,'創世記 41:46–49','GEN/41','糧食多到甚麼時候才停止記數？','埃及糧倉模型裏有四名書記。兩人用紙草卷，另兩人用木板。把運糧、量度和記錄分開來看，才發現一袋穀物進倉，要經過好幾雙手。','創 41:49 用海邊的沙來形容積糧。看到模型中忙於登記的人，再讀「不再計算」，你會怎樣想像那個豐年？'],
 ['細麻衣',[71,72,76,77],-2,'創世記 41:14、41–43','GEN/41','從牢房到王宮，約瑟為何兩次換衣？','出監見法老前，約瑟先剃頭換衣。獲委任管理埃及時，法老又給他穿上細麻衣，戴上金鏈。第一次為了進見，後一次讓眾人看見他新得的身分。下圖的埃及亞麻衣由一幅布對摺縫成，還留有兩處織補的痕跡。它讓我們看見布料的做工，約瑟那件衣服的式樣則沒有記下來。','對讀創 37:23，哥哥們曾剝去他的衣服。兩幕裏，誰有權改變約瑟的衣着？'],
 ['印戒',[77],33,'創世記 41:41–44','GEN/41','為甚麼特別說戒指從誰的手上取下？','法老把自己的印戒戴在約瑟手上，隨後宣告由他管理埃及。古代印記可以辨認持有者，或用來封存物品。這個交接動作把授權變得看得見。','比較下圖美索不達米亞的圓筒印章。兩者都能留下印記，外形和佩戴方式卻有分別。']
 ],
 lake:[
 ['漁網',[10031],10031,'馬可福音 1:16–20','MRK/1','同一聲呼召，打斷了哪兩種工作？','西門和安得烈正把網撒在海裏，雅各和約翰則在船上整理漁網。網線若斷了，收網時就會漏魚。維修也是捕魚的一部分。','兩對兄弟各自留下甚麼？雅各和約翰離開的船上還有父親和雇工，這一筆讓你看見怎樣的家業？'],
 ['駱駝毛衣與皮帶',[10030],-2,'馬可福音 1:6–7','MRK/1','讀者憑衣着認得誰？','馬可寫約翰穿駱駝毛衣，腰束皮帶。王下 1:7–8 裏，王聽完使者形容那人的外貌與皮帶，就認出以利亞。兩段放在一起，約翰的裝束也成了敘事線索。','下圖這件上衣用亞麻織成，與約翰的衣料不同。馬可沒有形容衣服的顏色，卻特意提到毛料和皮帶。你讀王下 1:8 時認出哪個細節？'],
 ['鞋和內衣',[10041],-3,'馬可福音 6:7–11','MRK/6','可以穿鞋，為何不多帶一件衣服？','十二人兩個兩個出發，可以拿杖、穿鞋，卻不可帶餅、行囊、腰帶裏的錢或兩件內衣。手上的杖與腳上的鞋幫助他們走路，食宿卻牽涉沿途肯接待他們的人。','下圖的皮涼鞋出土於埃及一座兒童墓，早於耶穌時代一千多年，皮革染紅，鞋底上面還刻着幾何紋。這可供比較鞋的構造，門徒穿的款式則無從確定。讀第 10–11 節，兩種不同的接待會怎樣改變行程？']
 ],
 singer:[
 ['琴弦',[10073,10078],10078,'詩篇 33:1–4','PSA/33','一首新歌，誰來伴奏？','詩人先呼喚正直人讚美，才逐一加上琴、十弦樂器、歌聲和歡呼。古埃及有樂手獨奏，也有人跟歌者和其他樂手合奏。','試把第 1–3 節分給領唱、樂手和眾人。哪一句適合大家一起回應？'],
 ['綠領巾',[10073,10074],10,'詩篇 1:1–3','PSA/1','溪邊的樹為甚麼會結果子？','嫩綠領巾取色自詩篇第一篇的葉子。詩人用一棵栽在水旁的樹形容日夜思想上主教導的人，還特別說明結果子有時候。','比較下圖庭園裏水池與果樹的位置。詩人怎樣把我們每天思想的話，和一棵樹長久得到的供應連在一起？']
 ],
 letter:[
 ['書信',[10119,10120],10119,'雅各書 1:1','JAS/1','沒有信封，怎樣知道信寫給誰？','把開頭讀成三小句，先聽寄信人怎樣自稱，再聽收信人在哪裏，最後才是問安。雅各寫給散居的十二支派，一個地方的會眾讀這封信時，也會聽見遠方的人同被稱呼。','比較下方紙草家書的收信人。把一封寫給兄弟的信和一封寫給眾人的信讀出來，聽眾會有甚麼分別？'],
 ['金戒指',[10122],10122,'雅各書 2:1–4','JAS/2','一枚戒指怎樣替人選了座位？','兩位客人還沒有開口，招待者已經看見其中一人的金戒指和華美衣服。這件羅馬金戒指還鑲有玻璃製的皇帝肖像。雅各只寫金戒指，沒有提及圖案。','重讀招待者對兩人說的話。哪一個人獲邀坐好位？另一個人可以選甚麼？'],
 ['衣服與食物',[10122,10123],-2,'雅各書 2:14–17','JAS/2','這一次，誰真的需要衣服？','第 2 節有人按衣着安排座位，第 15 節有人連蔽體的衣服也欠缺。兩次都有人看見外表，雅各卻要聽接下來那一句話，還要看說話的人有沒有給對方所需。','館藏亞麻衣有兩處修補痕跡。一件衣服要穿得久，有哪些手工藏在布面之間？']
 ],
 star:[['古巴比倫印紋',[5],5,'創世記 1:14–19','GEN/1','這把鋸子跟日出有甚麼關係？','印紋裏，一個人帶着有角的動物來獻禮。大都會藝術博物館根據接受獻禮者右手的鋸子，辨認出他是古巴比倫人所敬拜的「太陽神」沙瑪什。按照古代兩河流域的神話，沙瑪什每天清晨用鋸子鋸開東方的山嶺。印紋上只見鋸子，沒有鋸山的場面。創世記一章 16–18 節說，日月是上帝所造的光體。詩篇一四八篇 3–5 節更邀請它們一同讚美創造主。','印紋中的人向誰獻禮？讀創 1:14–19，看看誰造了光體，又交給它們哪些工作。']],
 tree:[['庭園模型',[8,10],8,'創世記 2:8–10','GEN/2','小小的模型也能盛水嗎？','第 8 日讀創 2:1–3，蒙福的是一天。第 10 日才會讀到園子，現在可以先看看水和樹的位置。這座埃及庭園模型的池底襯了銅，館方推測可以注水。樹幹和樹枝上還做了細小的紅果子。站到門廊的位置想像一下，眼前會先看見甚麼？','創世記說有河流出來滋潤園子。模型來自埃及墓葬，可幫助想像樹和水的距離，不能用來定位伊甸園。']],
 tablet:[['洪水泥版',[19],19,'創世記 6:5–12','GEN/6','把泥版翻過來，洪水的故事走到哪裏？','這塊泥版殘片記下巴比倫的洪水神話。按館方釋讀，正面說故事裏的眾神不堪地上的喧鬧，背面已說到眾神承諾不再降洪水。照片只見其中一面。','創 6:5、11–12 描述上帝看到人心和地上有甚麼？這與巴比倫神話說的喧鬧有何不同？']],
 seal:[['宴飲印章',[33],33,'創世記 14:17–20','GEN/14','為何一枚小印章能印出長長一幅畫？','圓筒表面刻上圖案，沿濕泥滾一圈，整幅畫便展開了。古人可用它在封口的泥塊上留下記號，也可在交易泥版上表明身分。','上層的兩人用長管從同一器皿飲用。回到創 14:18，誰帶來餅和酒？這枚印章呈現另一場宴飲。']],
 frog:[['蛙形砝碼',[47],47,'創世記 23:14–18','GEN/23','一隻青蛙有幾重？','這隻古巴比倫石蛙實重 4,676 克。館方讀出喉下四行銘文，標示十米那及物主，又借古巴比倫人敬奉的「太陽神」沙瑪什的名義說明砝碼合乎標準。按當地一米那等於六十舍客勒換算，銘文的十米那相當於六百舍客勒。','創 23:16 說亞伯拉罕秤了四百舍客勒銀子，經文怎樣形容大家通用的標準？兩地同樣以舍客勒計算，單位的實際重量卻未必相同。']],
 coffin:[['木棺',[94,95],94,'創世記 50:24–26','GEN/50','眼睛畫在木棺哪一邊？','瓦赫的木棺塗上黃色，棺蓋和箱身上緣寫有供奉文字，靠頭部的左側畫了一雙眼睛。這是埃及中王國的葬具，主人姓名可考。','約瑟的棺木外貌沒有在經文中留下記錄。創世記最後特別寫明的地點，跟他臨終前的囑咐有何關係？']],
 net:[['麻繩漁網',[10031],10031,'馬可福音 1:16–20','MRK/1','網捲起來以後，還看得出平日怎樣用嗎？','這件埃及出土的漁網用亞麻繩製成。照片中，繩線層層纏在一起，外面另有幾道斜繞的繩。若要知道有沒有破損，還得把它攤開查看。','回到加利利海邊，哪一對兄弟在補網？埃及實物只供比較漁具，不能確定他們當天用的網目大小。']],
 jar:[['香膏瓶',[10092],10092,'馬可福音 14:3–9','MRK/14','怎樣拿起一個只有八厘米高的瓶子？','這件羅馬玻璃小瓶高約 8.1 厘米，瓶身帶紅紫色，兩隻把手從肩部接到細長的瓶頸。馬可寫那女人打破的是盛着哪噠香膏的玉瓶，兩者材質不同。','試用手指比出瓶子的高度。席間的人估算了甚麼的價值？耶穌怎樣解釋她此時做的事？']],
 harp:[['弓形豎琴',[10078],10078,'詩篇 33:2–3','PSA/33','只剩木架，怎樣想像琴聲？','這件埃及弓形豎琴的共鳴箱原來覆着獸皮。撥弦時，共鳴箱隨着振動，讓琴聲傳開。今天看到的木製部分，只是當日樂器的一部分。','詩人提到十弦樂器。試找出木架的弧線，再想想單憑弦數能否確定一件樂器的外形。']],
 mirror:[['銀鏡',[10121],10121,'雅各書 1:22–25','JAS/1','鏡子正面照見人，背面也認得主人？','這面羅馬銀鏡正面微凸，經過仔細拋光就能映出面容。翻到背面，還刻有重量和主人的名字 Iris。雅各的比喻沒有指明鏡子的材質。','在鏡前的人確實看見了自己。把「看見、走開、忘記」和第 25 節的動作逐一比較，分別在哪一步出現？']],
 wall:[['巴比倫磚牆',[26],26,'創世記 11:1–9','GEN/11','磚牆的用料，為何記在圓柱上？','尼布甲尼撒二世紀念巴比倫外城牆工程的銘文，提到瀝青和燒磚，還以高山形容牆頂。下圖是記敘工程的泥圓柱。這是約公元前 604–562 年的巴比倫文物，與第 26 日內文較早的尼普爾銘文磚不同。兩件都不能用來指認巴別塔的位置。','創 11:3–4 先寫工人怎樣做磚，再寫他們想留下甚麼。從建材到建城的理由，話題怎樣轉變？']],
 granary:[['糧倉模型',[76,77],76,'創世記 41:33–36','GEN/41','運糧的人多，還是量度和記帳的人多？','模型把儲糧和核算分在兩個區域。六個人搬運糧袋，負責量度和核算的卻有九人。把糧收進來以後，仍要知道每一批有多少，才可以安排日後分配。','找出哪裏堆糧、哪裏登記。若把第 35–36 節的建議化成一天的工作，需要安排誰站在哪裏？']]
}

const exhibits={
 "5": [
  "327455/687569",
  "古巴比倫圓筒印章與現代滾印 · 館方辨認出古巴比倫人所敬拜的「太陽神」沙瑪什"
 ],
 "8": [
  "544256/1467005",
  "埃及中王國的庭園模型"
 ],
 "10": [
  "544256/1467005",
  "埃及中王國的庭園模型"
 ],
 "19": [
  "321999/1848609",
  "巴比倫《阿特拉哈西斯》洪水故事泥版"
 ],
 "26": [
  "321676/1575267",
  "尼布甲尼撒二世記錄巴比倫外城牆工程的圓柱"
 ],
 "30": [
  "325842/1744567",
  "古亞述商旅的私人書信"
 ],
 "33": [
  "324572/2244442",
  "蘇美爾宴飲場景圓筒印章"
 ],
 "47": [
  "327369/715221",
  "古巴比倫蛙形砝碼"
 ],
 "60": [
  "325269/691835",
  "新巴比倫時期的僱用契約泥版"
 ],
 "76": [
  "545281/1467010",
  "埃及中王國糧倉與書記模型"
 ],
 "94": [
  "545123/1081934",
  "埃及中王國瓦赫的木棺"
 ],
 "10031": [
  "552467/1110583",
  "埃及底比斯出土的亞麻繩漁網｜羅馬時期，或為公元一世紀"
 ],
 "10078": [
  "555866/1714372",
  "弓形豎琴｜埃及底比斯，約公元前 1580–1295 年"
 ],
 "10092": [
  "245743/537133",
  "小型玻璃香水瓶｜羅馬，公元一世紀"
 ],
 "10119": [
  "251788/534366",
  "希臘文紙草家書｜羅馬時期的埃及，公元三世紀初"
 ],
 "10121": [
  "248003/1764507",
  "銀鏡｜羅馬，公元一世紀"
 ],
 "10122": [
  "256217/538393",
  "鑲有奧古斯都玻璃肖像的金戒指｜羅馬，公元一世紀上半葉"
 ],
 "-1": [
  "575162/1758963",
  "瓦赫墓出土的木杖｜埃及中王國，約公元前 1981–1975 年"
 ],
 "-2": [
  "548736/1213698",
  "有兩處織補的亞麻上衣｜埃及新王國，約公元前 1473–1458 年"
 ],
 "-3": [
  "545129/1682003",
  "兒童墓葬中的紅色皮涼鞋｜埃及新王國，約公元前 1473–1458 年"
 ]
}
const costumes={
 garden:'草帽、綠色領巾和樹苗取材自園中的工作。聖經沒有記下園丁的制服。',
 travel:'橙色領巾和背包方便辨認旅人。經文提到帳棚，沒有描述亞伯蘭的行囊款式。',
 shepherd:'紅褐領巾和彎頭牧杖是畫家的選擇。雅各親口提到渡河時的杖。',
 scribe:'青色領巾讓你認出書記旅伴。木板參考糧倉模型，羽毛筆是插畫中的想像。細麻衣和印戒是經文中約瑟的裝束。',
 lake:'藍領巾和漁網代表湖邊生活。駱駝毛衣屬於施洗約翰，輕裝上路的吩咐則給十二門徒。',
 singer:'綠領巾取色自溪邊的葉子。旅伴手上的琴把詩篇第一篇和第三十三篇連在一起。',
 letter:'靛藍領巾和封蠟信封是送信的插畫符號。雅各書沒有描寫送信人的衣着，信中的戒指和華服屬於聚會的來客。'
}
function notesFor(i){
 // The two older models share a drawing, but point to different museum records.
 return fieldNotes[i===4?'wall':i===9?'granary':rewards[i]?.[2]]
}
rewards.push(...[["曠野旅伴",companionUnits.trailcat.ids,"trailcat","比較出 12:11，那一夜眾人吃飯反而要穿上鞋。兩次指示要人準備迎接甚麼？",10158],["蒲草箱",[10157],"basket2","把創 6:14 和出 2:3 並讀，兩個容器都經過甚麼處理？"],["木磚模",[10156,10160],"mould","法老抽走了哪一道工序的供應？每天交磚的數目有沒有變？"],["米利暗的手鼓",[10171],"timbrel","一人發起，眾人應答。試把詩 136 的重複句交給另一組人朗讀。"],["約櫃",[10208,10220],"ark","讀出 37:1–9 的製作記錄，再讀出 40:20–21。誰把甚麼放進去？幔子最後遮住甚麼？"],["以弗得",[10211,10222],"ephod","再看出 39:3，工匠怎樣令金可以和線一同編織？"],["會幕的幔子",[10209,10223],"veil","讀利 16:2，誰不可隨時進去？再看來 10:19–22，誰可以靠着耶穌的血進到神面前？"],["素祭的細麵",[10225],"meal","若連兩隻鳥也負擔不起，利 5:11–13 容許人帶細麵。這次獻的是甚麼祭？為甚麼不加油和乳香？"]])
// Append after the original 110 prizes. Saved prize ids are shared across devices.
const yearLegs=[
 ['田邊留穗','祭壇旁的聖潔走到田邊，成了留給別人的一角。下一卷仍從會幕傳出聲音，這次要數點誰？'],
 ['雲下安營','從名冊到曠野的兩場喪事，百姓起行又停下。接着聽摩西的禱告，想想人怎樣數算自己的日子。'],
 ['晨光之歌','詩人由人的年歲唱到全地歡樂。回到往摩押的路上，百姓會怎樣面對挫折和祝福？'],
 ['兩代名冊','第二份名冊裏，有人為家族的產業發問。過河之前，摩西要向這一代重述他們從哪裏來。'],
 ['門框上的話','律法進入家門、田間和城門。先停六日，聽詩人怎樣用二十二組詩句向上帝回話。'],
 ['腳前的燈','一百七十六節結束時，詩人仍求上帝尋回自己。明天讀到以色列的王也要天天讀律法。'],
 ['山上遠望','摩西留在山上，約書亞接過帶領百姓的責任。留意第一章裏誰對誰說要剛強壯膽。'],
 ['示劍立石','從吉甲十二塊石頭到示劍的一塊大石，應許成了可講述的故事。士師記會問，領袖死後，下一代還記得多少？']
]
yearLegs.forEach(([name,note],j)=>{
 const s=route.segments[j+15],ls=all.slice(s.start-1,s.end)
 firstLegs.push([name,note,s.label]);legLists.push(ls)
 rewards.push([name,ls.map(l=>l.id),'leg',note])
})
firstLegs.push(['第一年同行','由創造的第一天到示羅分地。重讀一篇最想留下的手帳，為下一年寫一個問題。','第一年'])
legLists.push(all.slice(0,365))
rewards.push([firstLegs[24][0],legLists[24].map(l=>l.id),'leg',firstLegs[24][1]])
const secondLegs=[
 ['士師的循環','士師記結尾，婦女被人擄走。走進同一時代的伯利恆，聽兩個寡婦自己說要往哪裏去。'],
 ['田邊的家譜','路得記以大衛的名字結束。馬太下一頁的家譜，還記下了哪些母親？'],
 ['山上的聲音','耶穌說聽見又遵行的人像把屋建在磐石上。轉到示羅，誰在夜裏學習聆聽？'],
 ['聽命與王位','掃羅留下牲畜，說要獻祭。回到馬太，聽耶穌如何向同桌的人解釋憐憫和祭祀。'],
 ['湖上的手','門徒在船上認出上帝的兒子。來到耶西家，撒母耳憑甚麼認出上帝選立的人？'],
 ['曠野的腳印','逃亡的人在何處安睡？翻開詩篇第三篇，聽受圍困的人怎樣迎接早晨。'],
 ['磐石與盾牌','剛唱完蒙救的歌，現在要聽大衛為曾追殺他的掃羅作哀歌。兩首歌各記得甚麼？'],
 ['先知的故事','拿單的故事照出王的心。耶穌談潔淨時，也問人從心裏帶出甚麼。'],
 ['王的筵席','耶穌教人愛鄰如己。回到王家，聽他瑪向兄長說的話，留意誰肯聽她。'],
 ['王城的呼聲','從耶路撒冷的祭壇轉入百姓為王的祈求。他們盼望誰在患難中回答？'],
 ['清潔的心','詩人求主更新內心。耶穌接着揭開外面潔淨、裏面卻滿了貪婪的杯子。'],
 ['同行到萬民','馬太由家譜寫到萬民。翻開歷代志，從亞當起頭的家譜又把誰放進共同的記憶？']
]
secondLegs.forEach(([name,note],j)=>{
 const s=route.segments[j+23],ls=all.slice(s.start-1,s.end)
 firstLegs.push([name,note,s.label]);legLists.push(ls)
 rewards.push([name,ls.map(l=>l.id),'leg',note])
})
Object.assign(fieldNotes,{"trailcat":[["草編鞋",[10158,10169],"study158","出埃及記 3:1–6","EXO/3","為甚麼要在荒野脫鞋？","古埃及的草鞋可以用紙莎草編製，鞋底和鞋帶的粗幼各有不同。摩西在何烈山被吩咐脫鞋，理由是他所站的地方是聖地。經文沒有交代他那雙鞋的用料。","比較出 12:11，那一夜眾人吃飯反而要穿上鞋。兩次指示要人準備迎接甚麼？"],["馱架",[10169],"study169","出埃及記 13:13–19","EXO/13","泥驢背上的短枝有甚麼作用？","模型用幾根小枝支撐驢背兩旁的馱物，讓人看見負重時要顧及平衡。以色列人要為頭生的驢預備代贖的羊。把驢放回運送物資的生活裏，才看得出這條吩咐有多少分量。","經文還提到摩西帶走的一份行李。作者有沒有說明用甚麼運送？"]],"basket2":[["蒲草箱",[10157],"study157","出埃及記 2:1–10","EXO/2","編好的箱子為甚麼還要抹上塗料？","編織物有縫隙。摩西的母親取來蒲草箱，又抹上防水的材料，放在河邊蘆葦間。館藏是一個放小物件的小籃，只供觀察植物纖維的編法。","把創 6:14 和出 2:3 並讀，兩個容器都經過甚麼處理？"]],"mould":[["木磚模",[10156,10160],"study160","出埃及記 5:6–14","EXO/5","同一個木框可以做多少塊磚？","木框讓工人把濕泥壓出相若的尺寸，移開框便能再用。這件來自埃及神廟地基的埋藏物，讓我們想像模具的形制。製磚還涉及備料、搬運和晾乾。","法老抽走了哪一道工序的供應？每天交磚的數目有沒有變？"]],"timbrel":[["手鼓",[10171,10180],"study171","出埃及記 15:19–21","EXO/15","手鼓一定是圓的嗎？","這幅埃及圖像有人拿着長方形的鼓。框鼓有不同形狀，經文沒有給米利暗的鼓標上尺寸和輪廓，卻記下她怎樣拿起鼓、領人起舞。","一人發起，眾人應答。試把詩 136 的重複句交給另一組人朗讀。"]],"ark":[["約櫃",[10208,10209,10220,10223,10239,10244],"study208","出埃及記 25:10–22","EXO/25","約櫃的環有甚麼用途？","四個金環用來穿槓，方便抬櫃。耶和華吩咐摩西把槓留在環內，把法版放在櫃裏。金合歡木造的櫃子內外包金，純金的櫃蓋兩端有基路伯展翅遮掩。出 25:17《和合本修訂版》正文用「櫃蓋」，旁註另提「施恩座」。耶和華要從櫃蓋上兩個基路伯中間向摩西說話。","讀出 37:1–9 的製作記錄，再讀出 40:20–21。誰把甚麼放進去？幔子最後遮住甚麼？"]],"ephod":[["以弗得",[10211,10222,10231],"study211","出埃及記 28:6–14","EXO/28","肩帶上兩塊石頭刻了誰的名字？","以弗得是祭司穿戴的衣物。這裏的一件用金線、藍紫朱紅線和細麻織成，有兩條肩帶和織帶。兩塊寶石各刻六個名字。亞倫進到上主面前，肩上就帶着以色列眾子的名字。","再看出 39:3，工匠怎樣令金可以和線一同編織？"],["決斷的胸袋",[10211,10222,10231],"study211","出埃及記 28:15–30","EXO/28","兩肩已經有名字，心口還有甚麼？","胸袋和以弗得是兩件相連的物件。胸袋是正方形的，疊成兩層，四行寶石各三塊，分刻以色列十二個兒子的名字，代表十二支派。金環和藍色的帶子使胸袋貼着以弗得。烏陵和土明另放在胸袋內，經文沒有留下完整的操作說明。","從第 12、29、30 節找出「肩上」與「心上」，每次亞倫帶到上主面前的是甚麼？"]],"veil":[["會幕的幔子",[10209,10223,10239,10244,10247,10254],"study209","出埃及記 26:31–37","EXO/26","帳幕的門簾和裏面的幔子有何不同？","兩者都用彩線和細麻。裏面的幔子繡有基路伯，掛在四根柱子上，隔開聖所和至聖所。帳幕入口的簾子則用五根柱子支撐。讀到祭司進出，要先認清他走過哪一重。","讀利 16:2，誰不可隨時進去？再看來 10:19–22，誰可以靠着耶穌的血進到神面前？"]],"meal":[["細麵與油",[10225,10229],"study168","利未記 2:1–10","LEV/2","不上祭壇的那一份去了哪裏？","利 2:1–3 的細麵要澆上油，放上乳香。祭司取一把細麵、一些油和全部乳香燒在壇上。第 4–10 節另有用爐、鐵盤或鍋做的餅。兩段都把剩下的留給亞倫和他的子孫。利 6:14–18 還說，亞倫子孫中的男丁要在會幕院子裏吃。祭司自己獻的素祭卻要全燒。","若連兩隻鳥也負擔不起，利 5:11–13 容許人帶細麵。這次獻的是甚麼祭？為甚麼不加油和乳香？"]]})
Object.assign(exhibits,{"study158":["https://collectionapi.metmuseum.org/api/collection/v1/iiif/555893/1746778/main-image","紙莎草涼鞋｜埃及，約公元前 1580–1479 年","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/555893"],"study169":["https://collectionapi.metmuseum.org/api/collection/v1/iiif/544787/2188149/main-image","馱物的驢｜埃及，約公元前 1640–1450 年","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/544787"],"study157":["https://collectionapi.metmuseum.org/api/collection/v1/iiif/552485/1229286/main-image","有蓋小籃｜埃及底比斯，約公元前 721–525 年","The Met · 22.3.65a, b · Rogers Fund and Edward S. Harkness Gift, 1922 · CC0","https://www.metmuseum.org/art/collection/search/552485"],"study160":["https://collectionapi.metmuseum.org/api/collection/v1/iiif/547576/1224776/main-image","木製磚模｜埃及新王國，約公元前 1473–1458 年","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/547576"],"study171":["https://collectionapi.metmuseum.org/api/collection/v1/iiif/549205/2474642/main-image","樂器與舞者浮雕｜埃及新王國，約公元前 1347–1330 年","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/549205"],"study208":["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Ark_des_Verbonds_L%27Arche_de_l%27Alliance_dans_le_S._des_Saints_%28titel_op_object%29%2C_RP-P-1896-A-19368-2379.jpg/960px-Ark_des_Verbonds_L%27Arche_de_l%27Alliance_dans_le_S._des_Saints_%28titel_op_object%29%2C_RP-P-1896-A-19368-2379.jpg","至聖所內的約櫃｜Jan Luyken，1705 年，版畫","Rijksmuseum · RP-P-1896-A-19368-2379 · CC0 · Wikimedia Commons","https://commons.wikimedia.org/wiki/File%3AArk_des_Verbonds_L%27Arche_de_l%27Alliance_dans_le_S._des_Saints_%28titel_op_object%29%2C_RP-P-1896-A-19368-2379.jpg"],"study211":["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/A%C3%A4ron_draagt_het_priestergewaad_%28efod%29%2C_RP-P-OB-44.899.jpg/960px-A%C3%A4ron_draagt_het_priestergewaad_%28efod%29%2C_RP-P-OB-44.899.jpg","祭司的衣飾｜Jan Luyken，1700 年，蝕刻版畫","Rijksmuseum · 公有領域 · 館藏原頁","https://www.rijksmuseum.nl/en/collection/object/Aaron-draagt-het-priestergewaad-efod--a9cc8cff224f8604011995c12986aacf"],"study209":["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Bouw_van_de_tabernakel_Le_dehors_du_Tabernacle_%28titel_op_object%29%2C_RP-P-1896-A-19368-2389.jpg/1280px-Bouw_van_de_tabernakel_Le_dehors_du_Tabernacle_%28titel_op_object%29%2C_RP-P-1896-A-19368-2389.jpg","搭建會幕｜Jan Luyken，1705 年，版畫","Rijksmuseum · 公有領域 · Wikimedia Commons","https://commons.wikimedia.org/wiki/File%3ABouw_van_de_tabernakel_Le_dehors_du_Tabernacle_%28titel_op_object%29%2C_RP-P-1896-A-19368-2389.jpg"],"study168":["https://collectionapi.metmuseum.org/api/collection/v1/iiif/555953/1178671/main-image","釀酒、製餅和屠宰木模型｜埃及梅爾（Meir）出土，約公元前 2030–1640 年，11.150.12","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/555953"]})
Object.assign(costumes,{meal:'小圖只畫了一碗細麵。館藏木模型左邊的人在製餅和釀酒，右邊的人在屠宰。這件埃及隨葬品能幫助我們觀察食物的製作，不能用來重建以色列的獻祭儀式。',trailcat:'頭巾和領巾是想像中的旅裝。放在地上的草鞋，提醒人記住摩西在何烈山脫鞋的時刻。',ark:'小圖簡化了雙翼和抬槓。版畫中基路伯的身體和櫃身的花紋是畫家的想像。出 25:20 交代了翅膀和臉的方向，沒有畫出整個造型。',ephod:'手帳小圖把以弗得和胸袋畫在一起，寶石顏色只作示意。版畫上框可見一件長衣和一條褲子。試跟出 28:39–43 比較，別把上框當作全套聖衣。',veil:'手帳小圖省略了基路伯。版畫畫的是會幕外觀，畫家把一層層的布和皮揭開。有圖案的那一幅可對讀出 26:1，不能據此認定它就是裏面那幅幔子。'})
// Day 1–544 additions. Preserve all previous prize ids (0–130), including the route stamps.
// Lesson ids double as unlock conditions and links back from each article.
Object.assign(palDescriptions,{
 "priestcat": "戴白頭巾、拿着香具的白貓",
 "scoutcat": "抱着紫葡萄的橘虎斑貓",
 "scrollcat": "展開書卷的三色貓",
 "horncat": "吹着羊角號的灰虎斑貓",
 "valorcat": "繫紅頭帶的黑白貓左爪舉着火把，右爪拿着號角，腳邊有兩塊碎陶片",
 "gleanercat": "戴青色頭巾的橘白貓俯下身，伸爪拾起地上的一根麥穗",
 "boycat": "拿着牧杖、依偎小羊的三色貓",
 "courtcat": "披紫色披風、彈着里拉琴的橘貓",
 "taxcat": "在錢袋旁數銀幣的黑白貓",
 "disciplecat": "繫上湖水綠領巾、拿着漁網的暹羅貓"
})
Object.assign(exhibits,{
 journey322265:["322265/1825370","感恩石壇｜敘利亞，可能出自帕爾米拉，約公元 232 年"],
 journey545318:["545318/1224513","王后 Neferu 的褶襉麻布｜埃及中王國，約公元前 2051–2030 年"],
 journey546100:["546100/2321607","臂形香爐｜埃及後期，公元前 525–343 年"],
 journey545020:["545020/1702943","手持號筒的人｜埃及新王國阿瑪納時期，約公元前 1347–1330 年，石灰岩（1991.240.14）"],
 journey544064:["544064/1162339","葡萄藤｜埃及新王國，約公元前 1347–1330 年，彩繪石灰岩"],
 journey468662:["468662/1591290","約書亞與迦勒｜德國紐倫堡，約 1500 年，黃銅"],
 journey446124:["446124/2530462","門柱｜埃及，公元六至七世紀，石灰岩"],
 journey650125:["650125/1900641","西奈山上領受法版｜Pietro Santi Bartoli 據拉斐爾作品製版，1650–1670 年"],
 journey239519:["239519/1812590","妥拉卷軸頂飾｜格魯吉亞第比利斯，1895 年，局部鎏金銀器"],
 journey549247:["549247/2196265","宰相 Neferrenpet 的石碑｜埃及新王國，約公元前 1290–1224 年，石灰岩"],
 journey503949:["503949/2060437","羊角號｜猶太傳統，可能製於十八世紀"],
 journey500995:["500995/2060443","角號｜歐洲，十九世紀"],
 journey241671:["241671/2087204","陶製油燈｜羅馬，公元一世紀上半葉"],
 journey323156:["323156/690756","陶壺｜拉吉，約公元前八世紀末至七世紀"],
 journey11952:["11952/38303","拾穗的路得｜Randolph Rogers，1850 年設計，1855 或 1856 年雕成，大理石，The Met 99.7.1"],
 journey544065:["544065/1151788","成熟的大麥｜埃及新王國，約公元前 1347–1330 年"],
 journey555893:["555893/1746778","紙莎草涼鞋｜埃及，約公元前 1580–1479 年"],
 journey464379:["464379/947856","撒母耳膏大衛｜拜占庭銀盤"],
 journey464378:["464378/946296","大衛被帶到掃羅面前｜拜占庭銀盤，629–630 年"],
 journey32836:["32836/1352168","大衛與歌利亞｜法國，約 1400 年，羊皮紙彩飾"],
 journey364790:["364790/769428","大衛在掃羅面前彈琴｜Lucas van Leyden"],
 journey338104:["338104/756641","彈琴的少年大衛｜Michelangelo Anselmi，十六世紀"],
 journey467647:["467647/1478757","大衛王頭像｜法國，約 1145 年，石灰岩"],
 journey436643:["436643/798557","呼召馬太｜據 Jan Sanders van Hemessen 作品摹製"],
 journey432120:["432120/1537349","撒種的比喻｜Georg Pencz，1534–1535 年"],
 journey248037:["248037/1642430","屋大維的第納流銀幣｜羅馬，約公元前 29–27 年"],
 journey552467:["552467/1110583","埃及底比斯出土的亞麻繩漁網｜羅馬時期，或為公元一世紀"]
})
const companionIds={}
const studyExtras=[
 ["altar","香壇",[10227],"journey322265","利未記 4:3–7","LEV/4","香壇的四個翹角",
  "祭司帶着血走到哪一座壇？",
  "試跟着祭司的腳步走。進入會幕後，他把血抹在香壇的四個翹角上。剩下的血卻要帶到會幕門口，倒在燔祭壇的底座上。同一頭公牛的血，把讀者帶到兩個地方。",
  "讀第 7 節，再讀第 25 節。官長犯罪時，祭司把血抹在哪一座壇上？",
  "金色與壇角取自出埃及記 30:1–5。第 232 日的敘利亞石壇約造於公元 232 年。館方認為它獻給古代帕爾米拉人敬奉的一位神祇。壇頂未見燃燒痕跡，只可比較外形。",
  [["延伸閱讀 · 亞拉得等地的考古爭議 · TheTorah.com","https://thetorah.com/article/hezekiahs-reform-the-archeological-evidence"]]],
 ["priestcat","祭司旅伴",[10231,10239],"journey545318","利未記 16:3–4","LEV/16","細麻衣與腰帶",
  "亞倫進入幔內以前，穿上了甚麼？",
  "在會幕門口，摩西替亞倫穿上外袍、加上以弗得、戴上胸袋。贖罪日的吩咐另列四件細麻布聖服。亞倫要先用水洗身，再穿聖內袍和褲子，束上帶子，戴上禮冠。",
  "對讀利未記 8:6–9 和 16:23–24。誰替亞倫穿衣？他又在何時換下細麻衣？",
  "貓的白頭巾是畫家對細麻布禮冠的想像，手上香具取意自利 16:12。第 238 日也會看到這幅褶襉麻布，出自埃及王后墓，只供觀察織物。",
  [["NABRE · 利未記 16 經文及註釋","https://www.biblegateway.com/passage/?search=Leviticus+16&version=NABRE"]]],
 ["firepan","香爐",[10239],"journey546100","利未記 16:12–13","LEV/16","盛炭的火盤",
  "香雲升起以前，亞倫要帶哪兩樣東西進去？",
  "《和合本修訂版》在利 10:1 和 16:12 都用「香爐」。在這裏，香爐是用來盛炭的火盤。亞倫從壇上盛滿火炭，另取一捧搗細的香料，進到幔內才把香放在火上。這個先後次序解釋了香雲在哪裏升起，又遮住甚麼。",
  "對讀利未記 10:1 和 16:12。兩處都有火和香，經文怎樣交代火的來處和上主的吩咐？",
  "用有柄淺盤表達盛炭的動作。第 214 日的埃及臂形香爐，前端手掌已佚。館方把跪像辨認為古埃及宗教禮儀中的王。它不能用來復原亞倫的香爐。",
  [["NABRE · 利未記 16 經文及註釋","https://www.biblegateway.com/passage/?search=Leviticus+16&version=NABRE"]]],
 ["trumpets","銀號筒",[10276],"journey545020","民數記 10:1–10","NUM/10","兩枝銀號筒",
  "聽見號聲，該起行還是集合？",
  "摩西要用銀子錘出兩枝號筒，由亞倫子孫中作祭司的吹。兩枝同吹，全會眾到會幕門口聚集。只吹一枝，前來的是眾領袖。輪到各營起行，還要聽另一種吹法。經文沒有列出每一下要吹多久。",
  "讀第 9、10 節。從戰場轉到節期，兩次吹號都提到在誰面前蒙記念？",
  "浮雕上有一個人橫拿一枝號筒，顏料大多是近代加上的。道具的直管和闊口參考這件埃及浮雕，銀色與數量依照民 10:2。單憑浮雕不能確定以色列號筒的大小或聲音。",
  [["《和合本修訂版》民 10:1–10","https://www.bible.com/bible/2625/NUM.10.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["NET Bible · 民 10:5–7 譯註","https://www.biblegateway.com/passage/?search=Numbers+10&version=NET"]]],
 ["grapes","葡萄串",[10278],"journey544064","民數記 13:20–27","NUM/13","兩人抬着的果子",
  "兩個人抬着的葡萄，跟谷名有甚麼關係？",
  "作者先交代那是葡萄初熟的日子。到了以實各谷，兩個人用槓抬着一根結了一掛葡萄的枝子。以實各這個地名也有「一串」的意思。地名、收成和眾人眼前的果子連在一起。",
  "第 23 節還列出哪兩種果子？到了第 28 節，報告轉向甚麼？",
  "圖中保留枝葉和一串果實。埃及浮雕可供觀察藤葉，無從推算探子所抬果串的大小。",
  [["USCCB · 民數記 13 經文及註釋","https://bible.usccb.org/bible/numbers/13"]]],
 ["scoutcat","探子旅伴",[10278,10279],"journey468662","民數記 14:6–10","NUM/14","帶回營地的見聞",
  "誰抬葡萄，誰又撕裂衣服？",
  "紐倫堡一面黃銅盤的館藏題名是 Plate, Joshua and Kaleb（約書亞與迦勒）。回到經文，民數記 13:23 只說兩人抬着葡萄，沒有記名。到全會眾埋怨時，作者才明確點出約書亞和迦勒一同撕裂衣服，開口勸告眾人。",
  "把 13:27–29 和 14:7–9 放在一起。兩份報告都承認甚麼？哪一份明說耶和華與他們同在？",
  "讓探子帶着果子回營。銅盤的題名反映後人的理解，不能用來認定抬槓的兩人是誰。",
  [["USCCB · 民數記 14 經文及註釋","https://bible.usccb.org/bible/numbers/14"]]],
 ["tefillin","經文匣",[10312],"journey446124","申命記 6:4–9","DEU/6","手上與額上的記號",
  "經文怎樣從心裏走到手上？",
  "摩西先說把話放在心上，接着說在家、在路上、躺下、起來都要談論，又提到手、額和門框。和修把額上的記號譯作「經匣」。昆蘭第四洞出土過長 2.1 厘米的皮匣，年代約為公元前二至一世紀。死海地區還出土過細字抄寫的經文卷片。這些實物讓我們認識後來的猶太傳統。",
  "讀第 8–9 節。哪些記號跟着人走？哪些留在家門口？",
  "小匣和皮帶取材自後世猶太傳統。圖中埃及薩卡拉的石門柱約屬公元六至七世紀，只用來看門柱的位置，表面的花紋不是經文。",
  [["昆蘭第四洞皮匣 · 以色列博物館 IAA פ-581854","https://www.imj.org.il/en/node/6594080"],["經文匣與卷片 · 以色列文物局 4Q Phylactery H","https://www.deadseascrolls.org.il/featured-scrolls"]]],
 ["tablets","石版",[10315,10316],"journey650125","申命記 9:9–17","DEU/9","摩西手上的兩塊石版",
  "領受石版的雙手，怎樣在眾人眼前摔碎了版？",
  "申 9 先講石版上的話。這些話，百姓已在山下聽過。摩西下山看見他們鑄了牛犢，在他們眼前把兩塊版摔碎。下一章再看，誰要鑿出像先前一樣的石版，誰要把原來的話寫上去？",
  "把申 9:10、17 和 10:1–5 放在一起，分辨上帝親手寫的話和摩西動手做的事。",
  "插畫以短線示意文字，經文沒有交代石版頂端的形狀。館藏是十七世紀蝕刻畫，畫下分別標出出埃及記 31 和 34 章，摔版的場面要讀出 32:19。",
  [["USCCB · 申命記 9，領版與摔版","https://bible.usccb.org/bible/deuteronomy/9"],["USCCB · 申命記 10，重新鑿版","https://bible.usccb.org/bible/deuteronomy/10"]]],
 ["scrollcat","書卷旅伴",[10316,10343],"journey239519","申命記 10:1–5、8","DEU/10","卷軸與約櫃",
  "石版和律法書放在同一個位置嗎？",
  "摩西把石版放在櫃裏。抬約櫃的利未人後來還要接過律法書，放在櫃旁作見證。到了豁免年的住棚節，眾人聚集聽人宣讀，連還未聽過這些話的孩子和城裏的寄居者也有份。",
  "對照申 31:9–13、24–26。石版和書卷各放在哪裏？家裏沒有書卷的人可以怎樣學習？",
  "貓咪捧着簡化的書卷。館藏相片拍的是 1895 年妥拉卷軸用的一對銀製頂飾，晚於摩西的時代，並非卷軸本身。",
  [["《和合本修訂版》申命記 31 章 · 書卷與宣讀","https://www.bible.com/bible/2625/DEU.31.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"]]],
 ["riverstones","紀念石",[10348],"journey549247","約書亞記 4:1–8、19–24","JOS/4","十二塊河石",
  "孩子看見這些石頭時，誰要回答？",
  "十二支派各派一人，從祭司站立的地方扛起一塊石頭，帶到住宿地。約書亞把這十二塊石頭立在吉甲。將來孩子問起，父母要講述全民怎樣走過乾地。",
  "讀第 6–7 節，再讀第 21–24 節。第二次回答為甚麼還要提到紅海？",
  "十二塊河石的排列是示意。對照圖上有刻字和人物。館方辨認這是古埃及的供奉碑殘片，描繪宰相向當地人敬拜的神祇獻禮。書 4 沒有吩咐在石上刻字或刻像，過河的事由人親口傳下去。",
  [["USCCB · 約書亞記 4 經文及註釋","https://bible.usccb.org/bible/joshua/4"]]],
 ["shofar","羊角號",[10350],"journey503949","約書亞記 6:4–5","JOS/6","彎曲的號角",
  "祭司一邊走一邊吹，百姓何時才出聲？",
  "敘事分開了祭司持續吹號和眾人一齊呼喊的時刻。館藏這件羊角號用公羊角製成，經加熱加工，形狀扁平。對照民數記 10:2 用銀錘成的兩枝號筒，兩段經文連材料和數目都不同。",
  "讀第 8–10、16 節。誰先吹號？誰要等候約書亞的命令？",
  "彎曲輪廓參照後世羊角號。館方暫定這件藏品可能屬十八世紀，年代未能確定。",
  [["NABRE（Bible Gateway）· 約書亞記 6 經文及註釋","https://www.biblegateway.com/passage/?search=Joshua+6&version=NABRE"]]],
 ["horncat","號角旅伴",[10348,10350],"journey500995","約書亞記 6:6–13","JOS/6","號手在隊伍哪裏",
  "閉上眼只聽號聲，能找出約櫃的位置嗎？",
  "先是帶兵器的人，跟着是七位吹號的祭司，然後是約櫃，後面還有後隊。這個次序讓人聽着號聲，也知道敘事把注意力放在哪裏。",
  "比較約書亞記 4:10 和 6:13。哪一次祭司站着等候，哪一次隊伍一直前行？",
  "貓咪以一支角號代表七位號手。館藏是十九世紀歐洲的角號，用來比較角身的彎度。",
  [["NABRE（Bible Gateway）· 約書亞記 6 經文及註釋","https://www.biblegateway.com/passage/?search=Joshua+6&version=NABRE"]]],
 ["valorcat","勇士旅伴",[10371,10372],"journey503949","士師記 7:15–22","JDG/7","號角、火把與雙手",
  "喊着「刀」的勇士，雙手拿着甚麼？",
  "基甸把三百人分成三隊。打破瓶子以後，左手拿火把，右手拿號角。喊聲裏有刀，鏡頭卻在下一刻轉到米甸營裏，寫出誰的刀向着誰。",
  "回看第 2 節。把雙手的特寫和全軍的混亂連起來，誰還能誇口是自己的手救了自己？",
  "小貓左爪舉火把，右爪拿號角，畫的是士師記七章 20 節打破瓶子後的一刻。紅頭帶是旅伴的造型，館藏的號角可供比較。",
  [["USCCB · 士師記 7 經文及註釋","https://bible.usccb.org/bible/judges/7"]]],
 ["torch","火把",[10372],"journey241671","士師記 7:16–20","JDG/7","瓶裏的火光",
  "為甚麼派發火把時，還要每人一個空瓶？",
  "第 16 節先說瓶是空的，接着才揭曉火把放在哪裏。換更之際，瓶子破了，讀者才看見人手一把火。把火把、吹號和喊聲分開讀，就能留意這幾個動作怎樣配合。",
  "重讀第 19–21 節。發出聲響的人留在哪裏？奔跑的又是哪一方？",
  "經文沒有交代火把如何紮成。下圖是羅馬家用陶燈，供對比另一種照明器具，與士師記的火把有別。",
  [["火把與瓶子 · 士師記 7:16 原文","https://biblehub.com/lexicon/judges/7-16.htm"]]],
 ["clayjug","瓦瓶",[10372],"journey323156","士師記 7:19–22","JDG/7","破瓶的聲響",
  "瓶子一破，敘事的聲音怎樣變了？",
  "這裏盛載火把的器皿，原文也用來指創世記 24:15 中利百加肩上的水瓶。讀者熟悉的日用品，在夜裏成了發出聲響的工具。作者寫下破瓶的時機，沒有留下器形圖。",
  "把第 19–22 節讀出聲來。哪一聲由基甸帶頭？哪一聲從營內傳出？",
  "用陶色和裂紋表示破瓶一刻。拉吉出土的陶壺可比較壺口與把手，不能據此判定基甸所用的瓶有多大。",
  [["水瓶與瓦瓶 · 希伯來文用例","https://biblehub.com/hebrew/3537.htm"]]],
 ["gleanercat","拾穗旅伴",[10257,10388],"journey11952","路得記 2:2–9","RUT/2","跟在收割者身後",
  "律法已吩咐田主要留下麥穗，路得為何還要尋找願意恩待她的人？",
  "利未記 19:9–10 吩咐收割的人把田角和遺落的穗留給窮人與寄居者。路得到了田裏，讀者才聽到另一個問題。誰吩咐僕人不可侵犯她，又讓她渴時有水喝？波阿斯更吩咐僕人從禾捆中抽一些出來。",
  "對讀第 8–9、15–16 節。波阿斯向路得說了甚麼，又向僕人交代了甚麼？",
  "旅伴的頭巾是插畫設計。十九世紀的雕塑讓路得獨自跪在麥穗旁，無法據此復原古代的衣着。經文還寫到身旁的女僕和收割者。",
  [["USCCB · 利未記 19 經文及註釋","https://bible.usccb.org/bible/leviticus/19"],["《和合本修訂版》路得記 2:8–9、15–16","https://www.bible.com/bible/2625/RUT.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"]]],
 ["grain","麥穗",[10388],"journey544065","路得記 2:14–18、23","RUT/2","從麥穗到大麥",
  "路得帶回城裏的食物，有哪兩個來源？",
  "拾來的麥穗還要打出籽粒。到了晚上，路得把打出來的大麥帶回去，還拿出午飯吃飽後留下的食物給拿娥米。一天的勞動和席上的分享，最後都來到同一個家。",
  "讀第 23 節。這一天之後，路得又緊跟着女僕工作了多久？留意兩種作物的名稱。",
  "圖中的長芒取材自大麥。埃及浮雕留下麥穗成熟時的形態，只供比較作物。",
  [["USCCB · 路得記 2 經文及註釋","https://bible.usccb.org/bible/ruth/2"]]],
 ["sandal","草鞋",[10390],"journey555893","路得記 4:7–10","RUT/4","城門口的一隻鞋",
  "一宗贖業的安排，為甚麼要脫鞋？",
  "作者停下來解釋從前的習俗。當事人脫下鞋交給對方，使贖回或交換的事得以確定。接着波阿斯轉向長老和眾人，請他們作見證。一隻鞋把私下可以說的話變成眾目所見的行動。",
  "對讀申命記 25:9 和路得記 4:8。誰脫誰的鞋？兩個場景能否當作同一套程序？",
  "「草鞋」是圖鑑的取名。相片為埃及紙莎草涼鞋，路得記沒有說明鞋的材料。",
  [["USCCB · 路得記 4 經文及註釋","https://bible.usccb.org/bible/ruth/4"]]],
 ["oilhorn","膏油角",[10443],"journey464379","撒母耳記上 16:1、7、11–13","1SA/16","盛油的角",
  "撒母耳出發時已經帶着油，為甚麼還要等？",
  "角在這裏用來盛油。上主先吩咐撒母耳把角盛滿，到了耶西家，先知看見以利押就以為找到人選。哥哥們一一走過，角裏的油一直留到最小的兒子從羊群那裏回來。",
  "對讀第 1、7、12–13 節。哪一句話之後，撒母耳才真的拿起油角？",
  "油滴標出容器的用途。拜占庭銀盤把膏立的一刻留在畫面上，器物細節屬後人的想像。",
  [["USCCB · 撒母耳記上 16 經文及註釋","https://bible.usccb.org/bible/1samuel/16"]]],
 ["boycat","牧童旅伴",[10443,10444],"journey464378","撒母耳記上 17:12–28","1SA/17","出門前的羊群",
  "大衛離開伯利恆時，羊交給了誰？",
  "大衛往返掃羅與父家的羊群之間。父親差他去送糧，他一早起來，先把羊交給看守的人。到了軍營，他又把帶來的物件交給看守物件的人。兩次交託，把牧場和前線接在一起。",
  "讀第 20、22 節，再看第 28 節。長兄質問羊群的下落時，讀者已經知道甚麼？",
  "羊羔和牧杖提示大衛的職分。地上幾粒石子預告下段情節，銀盤則描繪他來到掃羅面前。",
  [["USCCB · 撒母耳記上 17 經文及註釋","https://bible.usccb.org/bible/1samuel/17"]]],
 ["sling","甩石機弦",[10445],"journey32836","撒母耳記上 17:38–40、49–50","1SA/17","兩條繩與一個兜",
  "牧人的囊和甩石的機弦有甚麼分別？",
  "大衛挑了五塊光滑的石子，放進隨身的囊。機弦則是另一件東西，兩條繩連着一個承托石子的小兜。第 49 節先寫他伸手入囊，再寫他用機弦甩石。分清這兩件物品，動作就清楚了。",
  "第 39 節大衛脫下甚麼？第 40 節他又帶着甚麼走近對手？",
  "小圖畫出軟繩和承石的兜。下圖為中世紀法國的手抄本彩飾，並非當時戰場的寫生。",
  [["機弦的結構 · Seevers 等人對羅馬時期投石手的研究（PDF）","https://www.ariel.ac.il/wp/judea-and-samaria-research-studies/wp-content/uploads/sites/144/2024/07/Yosh-33-1-English55-Seevers-Downer-Barber.pdf#page=4"]]],
 ["courtcat","樂師旅伴",[10443,10476],"journey364790","撒母耳記上 16:14–23","1SA/16","王身旁的樂聲",
  "在王面前彈琴和在約櫃前作樂，誰在聽？",
  "掃羅身旁的臣僕提議找一位善於彈琴的人。大衛來到王身邊，琴聲使掃羅舒暢。到了撒母耳記下 6:5，作樂的人已包括大衛和以色列全家，場景也從王身旁轉到上主面前。",
  "把撒上 16:23 和撒下 6:5、8–9 並讀。第一段的樂聲帶來甚麼？第二段的行程為甚麼中斷？",
  "紫披風和葉冠是旅伴的舞台服飾。版畫家按自己熟悉的樂器描繪大衛。",
  [["USCCB · 撒母耳記上 16 經文及註釋","https://bible.usccb.org/bible/1samuel/16"],["《和合本修訂版・神版》撒母耳記下 6","https://www.bible.com/zh-TW/bible/2625/2SA.6.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"]]],
 ["lyre","豎琴",[10476],"journey338104","撒母耳記下 6:3–5","2SA/6","琴弦上方的橫木",
  "今天說的「豎琴」，和大衛手上的琴一樣嗎？",
  "第 5 節列出好幾種樂器。其中的 kinnor 通常理解為里拉琴，弦從琴身伸向兩臂之間的橫木。中文一個「琴」字，容易讓人先想到自己熟悉的樂器。再聽聽同一節裏的鼓和鈸，想像整隊人同行的聲音。",
  "再讀第 15 節。約櫃重新上路，這一回特別提到哪兩種聲音？",
  "沿用「豎琴」作收藏名稱，圖案按里拉琴畫出橫木。十六世紀畫作提供另一種詮釋，弦數沒有定論。",
  [["希伯來文詞典 BDB · kinnor","https://biblehub.com/bdb/3658.htm"]]],
 ["crown","王冠",[10484],"journey467647","撒母耳記下 12:26–31","2SA/12","拉巴的冠冕",
  "這頂冠冕原先屬於誰？",
  "攻取拉巴後，大衛取下金冠。第 30 節有一處譯本差異，涉及希伯來文的讀法和古希臘譯本的傳統。NET 譯作「他們的王」，《和合本修訂版》和 NABRE 則讀作亞捫人所敬拜的米勒公（Milcom）。兩種讀法影響讀者想像冠冕從誰的頭上取下來。",
  "第 28 節約押擔心這座城歸在誰的名下？接着看第 30 節，誰戴上了冠冕？",
  "寶石和金色來自經文，冠形是設計。法國中世紀的大衛頭像呈現後世對君王的想像。",
  [["NET 譯註 · 他們的王","https://www.biblegateway.com/passage/?search=2+Samuel+12&version=NET"],["NABRE · 米勒公","https://bible.usccb.org/bible/2samuel/12"]]],
 ["taxcat","稅吏旅伴",[10428,10431],"journey436643","馬太福音 9:9–13","MAT/9","從稅關到飯桌",
  "馬太起來後，「稅吏」這個稱呼還在嗎？",
  "耶穌看見一個坐在稅關的人，叫他跟從。下一幕，許多稅吏和罪人跟耶穌和門徒一起吃飯。再翻到十二使徒的名單，馬太的名字旁邊仍然保留着稅吏這個身分。",
  "對讀 9:11–13 和 10:2–4。飯桌上引起爭論的人，到了名單裏又領受了甚麼差遣？",
  "錢袋和銀幣用來辨認職業，經文沒有交代馬太當時收了多少錢。館藏油畫屬後世想像。",
  [["NET · 太 9:9–13 稅關與同席","https://www.biblegateway.com/passage/?search=Matthew+9&version=NET"],["和合本修訂版 · 太 10:1–8 差遣","https://www.bible.com/zh-TW/bible/2625/MAT.10.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"]]],
 ["mustard","芥菜種",[10439],"journey432120","馬太福音 13:31–32","MAT/13","一粒種子與飛鳥",
  "小到要湊近才看得清的種子，故事最後卻要抬頭看甚麼？",
  "人把一粒芥菜種撒在自己的田裏。耶穌先把種子的細小放在聽眾眼前，隨後說到長成的枝子，連天上的鳥也來棲息。這是用田間熟悉的大小對比來說天國，讀者無須把它當成全球種子的尺寸排名。",
  "接着讀第 33 節。另一個故事也從小小的起點說起，最後有多少麵受了影響？",
  "小圖把種子放大，旁邊畫出嫩葉。版畫描繪同章另一個撒種的比喻，只用來觀察撒種動作。",
  [["USCCB · 馬太福音 13 經文及註釋","https://bible.usccb.org/bible/matthew/13"]]],
 ["denarius","銀幣",[10501],"journey248037","馬太福音 22:15–22","MAT/22","銀幣的像和名號",
  "誰拿得出那枚納稅的錢？",
  "提問的人想請耶穌表態。耶穌卻先讓他們把納稅用的錢拿來，於是他們遞上一枚第納流銀幣。耶穌要他們自己辨認像和名號。這件日常用來付款的東西，也把統治者的身分帶到眾人眼前。",
  "第 21 節的回答除了提到凱撒，還提到誰？提問的人原本問了哪一部分？",
  "館藏是較早的屋大維銀幣，供觀察肖像與銘文。經文沒有指明是哪一年鑄造的哪一款錢幣。",
  [["USCCB · 馬太福音 22 經文及註釋","https://bible.usccb.org/bible/matthew/22"]]],
 ["oilLamp","油燈",[10400,10531],"journey241671","馬太福音 5:14–16","MAT/5","屋裏的燈與迎親的光",
  "照亮全屋的燈，跟迎接新郎的燈是同一種嗎？",
  "第五章的燈放在燈臺上，照亮屋裏的人。第二十五章換了場景，十人拿着照明用具出去迎接新郎。兩處希臘文用詞也不同。學者 Craig Keener 指出，迎親行列可能用的是火把。十人全都睡着，差別在有沒有另外帶油。",
  "對讀 5:15 和 25:3–5。前者留意燈放在哪裏，後者留意出門時帶了甚麼。",
  "陶燈小圖對應屋內照明。這盞羅馬陶燈讓人看見燈嘴和注油孔，不能直接當作迎親用具的樣本。",
  [["Craig Keener · 婚禮中的火把（PDF）","https://jgrchj.net/volume16/JGRChJ16_10_Keener.pdf"]]],
 ["disciplecat","門徒旅伴",[10399,10543,10544],"journey552467","馬太福音 28:16–20","MAT/28","從湖邊到山上",
  "起初放下漁網的人，最後在哪裏聽見差遣？",
  "在加利利海邊，兩兄弟撒網，另一對兄弟正和父親補網。讀到福音書結尾，十一個門徒回到加利利，來到耶穌指定的山上。起初聽見呼召的人，如今要去使萬民作門徒。",
  "把 4:18–22 和 28:16–20 連起來讀。誰先走近？誰要出發？最後一句應許誰會同行？",
  "漁網記下最初的呼召，魚是插畫點綴。館藏 25.3.225 是在埃及底比斯出土的亞麻繩漁網。照片裏的網捲成一束，看不清網眼大小。",
  [["USCCB · 馬太福音 28 經文及註釋","https://bible.usccb.org/bible/matthew/28"]]]
]
function registerStudyExtras(extras){
 for(const [kind,name,ids,key,passage,code,label,question,body,ask,design,references] of extras){
  const prize=[name,ids,kind,ask]
  if(palDescriptions[kind]){
   prize[1]=companionUnits[kind].ids
   companionIds[kind]=rewards.length
   prize.push(ids[0])
  }
  rewards.push(prize)
  costumes[kind]=design
  fieldNotes[kind]=[[label,ids,key,passage,code,question,body,ask,references]]
 }
}
registerStudyExtras(studyExtras)
// Keep the original collection (ids 131–159) between the two sets of stamps.
const wisdomLegs=[
 ['家譜與殿','歷代志讓眾人看見大衛交棒。翻到列王紀上，留意在王的寢室裏，還有誰要為同一件事開口。'],
 ['聆聽的王','所羅門曾求一顆會聽的心。把晚年那顆偏離的心也記住，再聽箴言開卷的父母向兒子說話。'],
 ['兩席之間','智慧與愚昧都在邀請人赴席。雅歌開首，讓一位女子親自唱出她的渴望。留意筵席上換了誰的聲音。'],
 ['葡萄園的歌','雅歌唱過家財換不到的愛，最後一聲仍在呼喚良人。箴言十章把我們帶回家，先聽父母的喜憂，再看財富能保住甚麼。'],
 ['城門的智慧','城門口的詩歌稱讚一雙手的勞動。傳道者望向日光之下，追問人一切勞碌還剩下甚麼。'],
 ['日光之下','帶着傳道者對勞碌的追問，回到示劍。所羅門留下的工程，百姓用一個甚麼比喻說出來？'],
 ['眾王與先知','君王怎樣聽先知，百姓便怎樣承受後果。下一卷先讓你認識一個正直的受苦人。你願意怎樣聽約伯？']
]
wisdomLegs.forEach(([name,note],j)=>{
 const s=route.segments[j+35],ls=all.slice(s.start-1,s.end)
 firstLegs.push([name,note,s.label]);legLists.push(ls)
 rewards.push([name,ls.map(l=>l.id),'leg',note])
})
// Day 545–635. Append after the seven route stamps so existing saved ids remain stable.
Object.assign(palDescriptions,{
 "gatecat": "披青綠斗篷、抱着鑰匙的三色貓",
 "craftcat": "穿棕色圍裙的灰虎斑貓低頭用尺量木板，旁邊放着木槌",
 "marketcat": "繫藍頭巾、提起雙盤天平的橘虎斑貓",
 "vinecat": "戴葡萄葉冠、捧着石榴籃的橘白貓",
 "seedcat": "戴草帽、從袋裏撒出種子的三色貓",
 "prophetcat": "披棕色外衣、接過烏鴉送來的餅的小貓"
})
Object.assign(exhibits,{
 journey244238:["244238/499059","青銅鑰匙｜羅馬，公元一世紀"],
 journey248755:["248755/508946","一對銅鈸｜古希臘，伯羅奔尼撒，公元前五至四世紀"],
 journey554519:["554519/1224630","石製肘尺殘件｜埃及，約公元前 1550–1300 年，板岩"],
 journey557017:["557017/1753638","木製肘尺｜埃及，約公元前 1981–1640 年"],
 journey546259:["546259/1084235","石榴形瓶｜埃及新王國，約公元前 1300–1080 年，玻璃"],
 journey571401:["571401/1302997","圓餅｜埃及新王國，約公元前 1491–1473 年"],
 journey544064:["544064/1162339","葡萄藤｜埃及新王國，約公元前 1347–1330 年，彩繪石灰岩"],
 journey549200:["549200/1948177","金印戒｜古埃及第十八王朝，圖坦卡門在位時期"],
 journey543881:["543881/1221142","五德本砝碼｜古埃及古王國"],
 journey473394:["473394/950203","木盒與銅合金天平｜科普特文化，主後 500–600 年"],
 journey551917:["551917/1179290","木紡錘｜埃及新王國，約公元前 1300–1080 年"],
 journey544255:["544255/1227574","耕田的人｜古埃及中王國，彩繪木模型"],
 journey325093:["325093/688675","青銅斧刃｜黎凡特，約公元前二千紀初"],
 journey547755:["547755/1221055","尼羅河泥陶罐｜埃及早王朝，約公元前 3100–2649 年"],
 journey552233:["552233/1219238","磨穀的僕人｜埃及古王國，約公元前 2420–2323 年"],
 journey544258:["544258/1178720","埃及中王國麵包房與釀造工場模型"],
 journey548483:["548483/1190299","雙馬拉車圖板｜埃及新王國，約公元前 1396–1386 年"]
})
registerStudyExtras([
 ["gatecat","守門旅伴",[10552,10560],"journey244238","歷代志上 9:26–27","1CH/9","清晨開門的人",
  "為甚麼守門的人連夜裏也留在殿的四周？",
  "家譜讀到這裏，忽然有了時辰。守門的人在殿旁留宿，天一亮便要開門。第 27 節把「早晨」連說兩次，寫出日復一日的職責。翻到二十六章，還能找到東南西北各門的分工。",
  "二十六章 13 節說，抽籤時誰跟誰站在一起？再想想，每朝第一個進門的人，已經領受了誰的服事？",
  "大鑰匙讓人記得開門這份差事。館藏是公元一世紀的羅馬銅匙，殿門的鎖和鑰匙長甚麼樣，這段沒有交代。",
  [["希伯來文逐字對照 · 歷代志上 9:27","https://biblehub.com/text/1_chronicles/9-27.htm"]]],
 ["cymbals","銅鈸",[10555],"journey248755","歷代志上 15:16–21","1CH/15","迎接約櫃的鈸聲",
  "歌唱的人，手裏還拿着甚麼？",
  "大衛吩咐利未人的領袖安排歌唱的人。往下讀，希幔、亞薩、以探三人的名字又出現了。這回作者讓人聽見他們敲響銅鈸，緊接着列出彈瑟和彈琴的人。一長串名字，原來可以按聲音來讀。",
  "把第 16 節和第 28 節放在一起。隊伍出發前所盼望的聲音，到迎接約櫃時，有誰一起發出？",
  "圖中一對鈸正要相碰。館藏銅鈸出自古希臘，可看凸起的中央和外緣。兩地的敬拜傳統各有背景。",
  [["希伯來文逐字對照 · 歷代志上 15:19","https://biblehub.com/text/1_chronicles/15-19.htm"]]],
 ["craftcat","工匠旅伴",[10568,10569],"journey554519","列王紀上 6:7","1KI/6","聽不見的鎚聲",
  "建殿這麼大的工程，怎會聽不見鎚子聲？",
  "第五章末尾把我們帶到預備木石的人當中，有所羅門和希蘭的工匠，也有迦巴勒人。第六章才說，石頭運到工地時已經鑿好。殿裏的寧靜，讓人回想山中早已開始的工作。",
  "回到五章 13–18 節，哪些人輪流上山，哪些人負重？這座殿耗用了誰的時間和氣力？",
  "小貓放下木槌，用尺量木板。圍裙和工具由畫者設計。館藏是埃及石製肘尺殘件，可幫助我們想像工匠怎樣按尺寸預備材料。",
  [["希伯來文逐字對照 · 列王紀上 6:7","https://biblehub.com/text/1_kings/6-7.htm"]]],
 ["cubitrod","木肘尺",[10569],"journey557017","列王紀上 6:2–3","1KI/6","用肘量一座殿",
  "不換算成米，能想像殿有多長嗎？",
  "「肘」是從前臂取來的長度單位。經文先報殿長六十肘，寬二十肘，高三十肘。拿一條紙帶作殿寬，三條接起來就是殿長。再讀門廊的尺寸，就知道它怎樣橫過殿的正面。",
  "讀到第 20 節，試畫出內殿的長、寬、高。哪一個數字在這裏接連出現三次？",
  "刻度只作示意。館藏木尺來自埃及，各地各時期的尺度有別，不能直接拿這把尺換算所羅門聖殿的尺寸。",
  [["希伯來文逐字對照 · 列王紀上 6:2","https://biblehub.com/text/1_kings/6-2.htm"]]],
 ["pomcap","柱頂石榴飾",[10570],"journey546259","列王紀上 7:41–42","1KI/7","高處的石榴",
  "四百個石榴怎樣掛到兩根柱子上？",
  "讀到銅匠戶蘭所做的器物清單，先找兩個碗狀的柱頂，再找覆在上面的網子。每個網子有兩行石榴，四百是兩個網子合計的數目。熟悉的果子到了殿前，成了抬頭才看得見的銅飾。",
  "回看第 18–22 節，除了石榴，還有哪一種花的形狀出現在柱頂？",
  "小圖放大一段網飾，只畫幾顆果子。埃及玻璃瓶也借了石榴的外形，可以比較果頂的花萼。",
  [["希伯來文逐字對照 · 列王紀上 7:42","https://biblehub.com/text/1_kings/7-42.htm"]]],
 ["feastbread","智慧席上的餅",[10585],"journey571401","箴言 9:1–6","PRO/9","兩扇門後的餅",
  "同樣請人吃餅，兩位婦人的邀請有甚麼分別？",
  "智慧蓋房、預備酒肉、擺好筵席，才差人出去邀請客人。愚昧婦人也坐在城中高處，招呼同一種過路人。和修寫她稱讚暗藏的餅，另兩譯讓人想到暗中吃餅的滋味。詩人讓兩把聲音聽來十分相似，要人一直聽到結尾。",
  "把第 4 節和第 16 節讀出聲，再把第 6 節和第 18 節接上去。進了兩扇門，分別走向哪裏？",
  "圖中的餅參考埃及出土的圓餅。詩中沒有指定餅的形狀和材料。",
  [["希伯來文逐字對照 · 箴言 9:5","https://biblehub.com/text/proverbs/9-5.htm"]]],
 ["vinecat","葡園旅伴",[10588,10593],"journey544064","雅歌 7:11–12","SNG/7","相約到葡萄園去",
  "為甚麼要清早起來看花？",
  "第二章的葡萄園正開花，歌聲裏卻有人要捉破壞園子的小狐狸。到了第七章，女子主動邀請所愛的人一起出門，看看葡萄和石榴有沒有開花。唱到「在那裏」，她才把這一趟出門的心意說出來。",
  "二章 10–13 節和七章 11–12 節各是誰先開口邀請？同一幅春日景象，兩人怎樣唱給對方聽？",
  "葉冠和果籃把兩種植物畫在一起，熟果方便辨認。詩中兩人想去看的，仍是花開了沒有。館藏浮雕可比較葡萄葉和果串。",
  [["希伯來文逐字對照 · 雅歌 7:12","https://biblehub.com/text/songs/7-12.htm"]]],
 ["loveseal","心上的印記",[10594],"journey549200","雅歌 8:6–7","SNG/8","心上和臂上的印",
  "「印記」和「戳記」是兩件東西嗎？",
  "《和合本修訂版》用兩個中文詞，希伯來詩句卻兩次用同一個字 חוֹתָם（印）。先說心，接着說手臂。古代印章可以刻上持有人的名字。這裏女子所求的，竟是把「我」如印一般帶在身上。",
  "把第 6 節的「我」和第 7 節的「家中所有的財寶」放在一起。這份愛可以怎樣表達，又有甚麼買不到？",
  "印戒是便於隨身攜帶的一種印。館藏金戒刻有埃及法老的王名。圖上的花紋是創作，詩句沒有指定戒指或婚禮習俗。",
  [["希伯來文逐字對照 · 雅歌 8:6","https://biblehub.com/text/songs/8-6.htm"]]],
 ["marketcat","市集旅伴",[10596,10602],"journey543881","箴言 11:1","PRO/11","袋裏有兩套法碼",
  "天平明明放得很平，怎麼還會騙人？",
  "假如有人收貨時拿出偏重的法碼，賣貨時卻換一套偏輕的，兩次秤量都可以左右平衡。箴言十一章把詭詐的天平與公平的法碼並列，二十章又兩次提到兩樣的法碼。上帝連商人從袋裏取出哪一塊也看重。",
  "讀二十章 10、23 節。假如今天由買家和賣家交換位置，雙方還願意沿用同一套計算方法嗎？",
  "藍頭巾是旅伴的裝束。館藏砝碼重五德本，德本是古埃及的重量單位。它讓人看到重量可以有固定標準。",
  [["希伯來文逐字對照 · 箴言 11:1","https://biblehub.com/text/proverbs/11-1.htm"]]],
 ["twopans","雙盤天平",[10599],"journey473394","箴言 16:11","PRO/16","誰定下重量的標準？",
  "談論君王的一組箴言裏，為甚麼忽然出現一袋法碼？",
  "第 10 節說到王口中的判斷。到了第 11 節，讀者的目光落在秤、天平和袋裏一件件法碼上。第 12 節又說王位靠公義堅立。君王開口斷案，商人伸手秤貨，兩個地方都要問甚麼才算公道。",
  "第 11 節把天平和法碼都連到誰身上？這樣讀，第 12 節所說的公義會在哪些小事上被人看見？",
  "兩個秤盤用繩子懸起，方便看出高低。館藏的銅合金天平連木盒出自較後期的科普特文化，只供比較結構。",
  [["希伯來文逐字對照 · 箴言 16:11","https://biblehub.com/text/proverbs/16-11.htm"]]],
 ["spindle","木紡錘",[10609],"journey551917","箴言 31:19–20","PRO/31","掌中的一根紡錘",
  "一雙忙着紡線的手，下一句伸向誰？",
  "把纖維抽出，靠紡錘旋轉將纖維捻成線。《和合本修訂版》在第 19 節用「紡車」，《新譯本》譯作「紡錘」。對照掌心能握住的木製工具，再讀第 20 節，詩人又提起手和手掌。這一次，她向窮人張開雙手。",
  "從第 13 節讀到第 31 節，找出每次寫到「手」的地方。最後，她手所做的事怎樣在城門口為她作見證？",
  "館藏是古埃及的木紡錘。圖中加上了正在捻的線，讓人看見這根小工具如何工作。",
  [["希伯來文逐字對照 · 箴言 31:19","https://biblehub.com/text/proverbs/31-19.htm"]]],
 ["seedcat","撒種旅伴",[10612,10620],"journey544255","傳道書 11:4–6","ECC/11","望着風的農夫",
  "既然栽種有時，等到十拿九穩才撒種好嗎？",
  "第三章把栽種和拔出並排。到了十一章，一個人一直望風看雲，結果連撒種和收割也錯過了。第 6 節給了另一幅圖畫，早上出去撒種，晚上手也不閒着。催促人動手的理由，竟是人不知道哪一次會發旺。",
  "把第 4–6 節裏人能觀察的事和不能預知的事分開。傳道者留給農夫哪些可能的收成？",
  "草帽和種子袋是想像中的田間裝束。古埃及木模型呈現犁田的工序，旅伴畫的是撒種。",
  [["希伯來文逐字對照 · 傳道書 11:6","https://biblehub.com/text/ecclesiastes/11-6.htm"]]],
 ["ironedge","待磨的鐵斧",[10619],"journey325093","傳道書 10:9–10","ECC/10","多使一點力氣？",
  "劈木頭的人甚麼時候應該停下來？",
  "第 9 節剛說到劈木頭的危險，下一句便說鐵器鈍了。《新譯本》順着上文譯作「斧頭」，《和合本修訂版》保留「鐵器」。刀口沒磨利，使用的人就得補上更多氣力。傳道者從這裏談智慧能帶來的益處。",
  "接着讀第 11 節。如果蛇已經咬人，懂得弄蛇還來得及嗎？這兩個例子裏，哪一步需要及早做？",
  "小圖按劈木的場景畫成鐵斧。館藏是較早的迦南青銅斧刃，兩者材質不同，可留意刃口的弧度。",
  [["希伯來文逐字對照 · 傳道書 10:10","https://biblehub.com/text/ecclesiastes/10-10.htm"]]],
 ["springjar","泉旁的水瓶",[10621],"journey547755","傳道書 12:6–7","ECC/12","到了泉旁，瓶子卻碎了",
  "水源還在，為甚麼已經打不到水？",
  "銀鏈、金器、水瓶和水輪一一出現，句子把目光從貴重的金銀移到取水的日用品。瓶子就在泉旁，水輪就在井口，卻都失去作用。讀到第 7 節的塵土和氣息，才聽見這連串斷裂聲指向人的終點。",
  "從第 1 節開始讀，留意「趁着」和「不要等到」的語氣。作者盼望人在甚麼時候記念造物主？",
  "裂紋和水滴是插畫的表達。館藏是尼羅河泥製成的古埃及陶罐，可比較容器的形狀，詩中沒有說明瓶子的材質。",
  [["希伯來文逐字對照 · 傳道書 12:6","https://biblehub.com/text/ecclesiastes/12-6.htm"]]],
 ["flourpot","寡婦的麵罈",[10627],"journey552233","列王紀上 17:12–16","1KI/17","只剩一把麵粉",
  "寡婦在罈裏看見的，夠她預備幾頓飯？",
  "她正在撿柴，打算用最後一把麵粉和一點油，為自己和兒子做一頓飯。故事沒有描寫麵罈突然堆滿。作者用一家人還能一天一天吃下去，交代上主怎樣信守藉以利亞說的話。",
  "第 14 節說這個應許持續到哪一天？回看第 1 節，甚麼事情同時影響王宮和撒勒法這個家？",
  "麵罈和小油瓶按經文分開畫。館藏雕像呈現人俯身磨穀的動作，讓人想到做餅前花過的力氣。",
  [["希伯來文逐字對照 · 列王紀上 17:14","https://biblehub.com/text/1_kings/17-14.htm"]]],
 ["prophetcat","先知旅伴",[10627,10630],"journey544258","列王紀上 17:4–6","1KI/17","烏鴉送來的餅",
  "以利亞一路走來，誰給他飯吃？",
  "在基立溪旁，烏鴉早晚帶來餅和肉。溪水乾了，以利亞往撒勒法去，遇上正在為最後一餐撿柴的寡婦。到了十九章，他在羅騰樹下求死，醒來時，頭旁放着烤餅和水。這位向君王宣告旱災的先知，自己也要在旱災裏等候下一餐。",
  "比較十七章 6 節和十九章 5–8 節。哪一次有人叫以利亞起來再吃？接下來他要走多遠？",
  "烏鴉與餅取自十七章，外衣呼應十九章 13 節。館藏模型呈現埃及麵包房的工作，不能用來判定以利亞吃的餅是哪一款。",
  [["希伯來文逐字對照 · 列王紀上 17:6","https://biblehub.com/text/1_kings/17-6.htm"]]],
 ["warcart","王的戰車",[10634],"journey548483","列王紀上 22:31–38","1KI/22","戰車上的王",
  "王已經改裝，為何還要寫車底？",
  "亞蘭王吩咐車長只追以色列王。認錯了人的車長轉身離開約沙法，另一個人卻無意間射中改裝的王。王吩咐車夫掉頭，往後作者偏偏把讀者留在車旁，從王勉強站立，寫到血流入車底，再寫到洗車。",
  "把第 38 節洗車的場景和二十一章 1、19 節放在一起。哪些字眼喚回拿伯的事？兩處提到的地點又有甚麼分別？",
  "小圖抽出車輪和車廂，省略馬匹。館藏是埃及的雙馬拉車圖板，可觀察車輪和馬匹的相對位置。",
  [["希伯來文逐字對照 · 列王紀上 22:35","https://biblehub.com/text/1_kings/22-35.htm"]]]
])
// Preserve all previously earned reward ids through 183.
const prophetsLegs=[
 ['灰中辯論','約伯問朋友，惡人為何能安享晚年？翻到詩篇，留意詩人怎樣把這個問題帶到上主面前。'],
 ['夜裏的歌','詩人承認自己的腳幾乎滑跌。回到約伯身旁，聽以利法如何解釋另一個人的跌倒。'],
 ['旋風之後','約伯為朋友代求。回到列王紀，北國的王也要問病情，卻把使者差到哪裏去？'],
 ['撒瑪利亞','列王紀已帶我們走到北國覆亡。把時間撥回幾十年前，在國勢仍盛的日子聽阿摩司的警告。'],
 ['城門公義','阿摩司看見城門口被拒的人。何西阿把破裂的關係帶進家中，連孩子的名字也成了先知的信息。'],
 ['回轉之路','何西阿邀請以色列帶着言語回轉。下一卷要問，若回轉的是敵人，先知願意看見他們蒙憐憫嗎？'],
 ['城外的樹','約拿坐在城外，故事以一個問題作結。第 745 日先認識《以賽亞書》，第 746 日才讀第一章，留意上主怎樣對耶路撒冷說話。']
]
prophetsLegs.forEach(([name,note],j)=>{
 const s=route.segments[j+42],ls=all.slice(s.start-1,s.end)
 firstLegs.push([name,note,s.label]);legLists.push(ls)
 rewards.push([name,ls.map(l=>l.id),'leg',note])
})
firstLegs.push(['第二年','從逃城到何西阿的呼喚，哪一個人的聲音改變了你看公義和憐憫的方式？','Day 366–730'])
legLists.push(all.slice(365,730))
rewards.push([firstLegs[51][0],legLists[51].map(l=>l.id),'leg',firstLegs[51][1]])
// Day 636–730. Keep the second-year stamp at 191 for existing journals.
Object.assign(palDescriptions,{
 "starcat": "披星紋斗篷、舉爪仰望星群的灰虎斑貓",
 "deercat": "小鹿伸長脖子，繫綠領巾的三色貓伏在牠身旁，一起向前張望",
 "oilcat": "戴珊瑚色頭巾、往陶罐倒油的小貓",
 "figcat": "橘虎斑貓低頭凝望地上的一籃夏果，眉頭微皺",
 "lilycat": "披淡紫色披肩、捧着白百合的小白貓",
 "troughcat": "繫綠色領巾的淺橘虎斑貓，拿着乾草在飼料槽旁側頭豎耳",
 "sailcat": "繫藍頭巾的三色貓在小船上俯身握緊木槳，迎着浪划船"
})
Object.assign(exhibits,{
 guide674:["https://collectionapi.metmuseum.org/api/collection/v1/iiif/323166/690765/main-image","陶碗｜拉吉，約公元前八世紀末至七世紀","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/323166"],
 guide650:["https://collectionapi.metmuseum.org/api/collection/v1/iiif/321933/716307/main-image","銘文泥柱殘件｜新巴比倫時期，約公元前七至六世紀","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/321933"],
 guide257706:["https://images.metmuseum.org/CRDImages/gr/web-large/DP257855-2188110.jpg","袖珍青銅盾牌｜伊特魯里亞，公元前五世紀","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/257706"],
 guide659:["https://collectionapi.metmuseum.org/api/collection/v1/iiif/251788/534366/main-image","希臘文紙草家書｜羅馬時期的埃及，公元三世紀初","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/251788"],
 guide195178:["https://images.metmuseum.org/CRDImages/es/web-large/DP-22270-001.jpg","銅鹿｜意大利北部，十五世紀晚期","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/195178"],
 guide668:["https://images.metmuseum.org/CRDImages/dp/web-large/DP824521.jpg","薩拉銀礦版畫｜William Hogarth，1723–24 年","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/396280"],
 guide678:["https://images.metmuseum.org/CRDImages/dp/web-large/DP816552.jpg","上主從旋風中回答約伯｜William Blake，1826 年","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/383464"],
 guide686:["https://collectionapi.metmuseum.org/api/collection/v1/iiif/249533/531233/main-image","雙耳玻璃油瓶｜羅馬，公元一至二世紀","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/249533"],
 guide694:["https://collectionapi.metmuseum.org/api/collection/v1/iiif/327369/715221/main-image","古巴比倫蛙形砝碼","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/327369"],
 guide325370:["https://images.metmuseum.org/CRDImages/an/web-large/DP-37496-001.jpg","青銅箭頭｜伊朗，公元前第三千紀","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/325370"],
 guide664:["https://collectionapi.metmuseum.org/api/collection/v1/iiif/444332/853687/main-image","長衣殘片｜可能來自埃及，公元五至六世紀","The Met · 90.5.854 · Gift of George F. Baker, 1890 · CC0","https://www.metmuseum.org/art/collection/search/444332"],
 guide706:["https://images.metmuseum.org/CRDImages/an/web-large/DP110618.jpg","象牙透雕家具飾板｜新亞述時期，約公元前九至八世紀，可能出自敘利亞","The Met · 57.80.20 · Fletcher Fund, 1957 · CC0","https://www.metmuseum.org/art/collection/search/324701"],
 guide708:["https://collectionapi.metmuseum.org/api/collection/v1/iiif/552485/1229286/main-image","有蓋小籃｜埃及底比斯，約公元前 721–525 年","The Met · 22.3.65a, b · Rogers Fund and Edward S. Harkness Gift, 1922 · CC0","https://www.metmuseum.org/art/collection/search/552485"],
 guide717:["hosea-731-555953.jpg","釀酒、製餅和屠宰木模型｜埃及梅爾（Meir）出土，約公元前 2030–1640 年，11.150.12","The Met · 11.150.12 · Rogers Fund, 1911 · 公有領域","https://www.metmuseum.org/art/collection/search/555953"],
 guide720:["jeremiah-oxen-pair.jpg","耕田的人｜埃及中王國，約公元前 1981–1885 年，彩繪木模型","The Met · 36.5 · Gift of Valdemar Hammer Jr., in memory of his father, 1936 · 公有領域","https://www.metmuseum.org/art/collection/search/544255"],
 guide334941:["hosea-lilies-334941.jpg","兩朵白百合習作｜法國畫家 Antoine Berjon，水粉與粉筆，年代未詳","The Met · 28.40.11 · Harris Brisbane Dick Fund, 1928 · 公有領域","https://www.metmuseum.org/art/collection/search/334941"],
 guide726:["jonah-740-410876.jpg","〈水〉，風暴中的船｜Stefano della Bella，約 1645–1650 年，蝕刻版畫","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/410876"],
 guide730:["jonah-744-201981.jpg","約拿故事煙草盒｜荷蘭，十八世紀","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/201981"]
})
registerStudyExtras([
 ["shard","灰中的瓦片",[10637],"guide674","約伯記 2:7–13","JOB/2","灰中的一雙手",
  "朋友遠遠看見約伯以前，他的手在做甚麼？",
  "約伯渾身長瘡，坐在灰中，拿瓦片刮身體。三位朋友來到，竟認不出他。他們撕裂外袍，把塵土撒向天空，最後也坐到地上。讀到他們沉默了七天七夜，別漏掉敘述者給的理由。他們看見約伯的痛苦極大。",
  "從第 8 節讀到第 13 節，哪個動作起初只有約伯一人做，後來朋友也一起做了？到三章 1 節，誰先開口？",
  "館藏是一隻拉吉出土的陶碗。試沿着碗口想像陶器破裂後留下的弧度。經文沒有交代瓦片來自哪種器皿。",
  [["希伯來文逐字對照 · 約伯記 2:8","https://biblehub.com/text/job/2-8.htm"]]],
 ["ironpen","刻石的鐵筆",[10650],"guide650","約伯記 19:21–27","JOB/19","刻在石上的話",
  "朋友就在面前，約伯為何還想把話刻在石上？",
  "約伯剛求朋友憐憫，轉眼卻盼望有人替他把話寫下來。先是記在書裏，接着要用鐵筆和鉛，在磐石上刻到永遠。眼前的聽眾不肯接納他的申辯，他便把目光投向將來。這時才響起那句「我知道我的救贖主活着」。",
  "第 23–24 節想保存的是甚麼？到了第 26–27 節，約伯一再強調要由誰親眼看見？",
  "圖中是鐵筆和石面。館藏的文字留在泥柱上，材質和刻法有別，可比較文字如何隨載體留存。",
  [["希伯來文逐字對照 · 約伯記 19:24","https://biblehub.com/text/job/19-24.htm"]]],
 ["shields","大小盾牌",[10655],"guide257706","詩篇 35:1–3","PSA/35","盾牌背後的聲音",
  "求上主拿起盾牌以後，詩人還想聽見甚麼？",
  "開頭兩行像把詩人帶到兩個地方。有人與他爭訟，有人與他爭戰。他求上主替他出面，拿盾、舉槍，阻擋追兵。到了第三節下半，方向一轉。詩人求上主向自己的心說話，在追兵仍在身後的時候，讓他知道誰來救他。",
  "第 3 節，詩人希望誰向他說話？到了第 9–10 節，又輪到誰發聲？留意詩人說連身體哪一部分也要開口。",
  "兩面盾牌的形狀是插畫設計。館藏是青銅製的袖珍模型，不能按它的尺寸推算實戰用盾的大小。",
  [["希伯來文逐字對照 · 詩篇 35:2","https://biblehub.com/text/psalms/35-2.htm"]]],
 ["psroll","展開的經卷",[10659],"guide659","詩篇 40:6–10","PSA/40","從耳朵到嘴唇",
  "律法明明在詩人心裏，為甚麼他又說沒有把公義藏在心裏？",
  "先是耳朵被開通，接着詩人提到經卷上寫着自己的事，樂意照上帝的旨意行。第 8 節的「心裏」是人領受律法的地方。第 10 節再說到「心裏」，詩人卻怕把好消息留給自己。於是我們聽見他在大會中述說上帝怎樣信實地救了他。",
  "找出第 9–10 節兩次出現的「大會」。除了公義，詩人還要讓大家聽見哪些事？",
  "小圖把經卷攤開。館藏是紙草家書，可以觀察書寫的行距與留白。詩中沒有說明經卷的材質。",
  [["希伯來文逐字對照 · 詩篇 40:7","https://biblehub.com/text/psalms/40-7.htm"]]],
 ["deercat","溪畔旅伴",[10660],"guide195178","詩篇 42:1–5","PSA/42","鹿渴想的水",
  "開頭的鹿渴了。詩人接着說，他日夜吃的是甚麼？",
  "第一節有溪水，第三節卻只有眼淚作食物。詩人渴想朝見上帝，身旁的人偏偏整天追問他的上帝在哪裏。到第 7 節，水多得成了淹過他的波浪。同一首詩裏，水既是他所渴求的，也寫出他快要承受不住的感覺。",
  "讀四十二篇 5、11 節和四十三篇 5 節。詩人三次勸自己的心仰望上帝。第二次勸說之前，他向上帝問了甚麼？",
  "小鹿伸頸張望，小貓陪牠一起找水。畫裏還看不見水，讓人想起詩人說的「渴想」。綠領巾是旅伴的造型。可對照館藏銅鹿的姿態。",
  [["希伯來文逐字對照 · 詩篇 42:1","https://biblehub.com/text/psalms/42-1.htm"]]],
 ["orestone","山裏的礦石",[10668],"guide668","約伯記 28:1–12","JOB/28","人能找到的礦脈",
  "連鷹眼也看不見的路，人怎樣找得到？",
  "人在地面收糧，腳下的深處卻另有天地。礦工懸在半空，鑿開堅石，連山根也翻過來。第 11 節才說人能使隱藏的東西顯露，第 12 節隨即追問智慧藏在哪裏。詩人先讓我們佩服尋礦的本領，才問這門本領能把人帶多遠。",
  "比較第 12、20、23、28 節。誰知道智慧的路？最後一節給人的答案，要人怎樣生活？",
  "石上的金色紋理方便辨認礦脈。館藏是十八世紀的銀礦版畫，適合觀察地下工作的空間，圖中設備屬畫家的年代。",
  [["希伯來文逐字對照 · 約伯記 28:2","https://biblehub.com/text/job/28-2.htm"]]],
 ["starcat","觀星旅伴",[10643,10678],"guide678","約伯記 38:31–33","JOB/38","同一片星空",
  "約伯早已說過上帝創造星宿。到了旋風中，上帝為何又問起星宿？",
  "第九章，約伯一口氣數出北斗、參星、昴星。他知道上帝有大能，苦惱的正是凡人怎能與這樣的一位對答。到了三十八章，星宿再度出現。這次上帝親自向他說話，問他能否繫結、鬆開、按時領出和引導。當初覺得無從對話的人，如今成了被問話的人。",
  "並讀九章 9–16 節。約伯當時對上帝會否聽他有甚麼疑問？再讀三十八章 1–3 節，甚麼已經改變，甚麼仍未得到解釋？",
  "斗篷上的星星是裝飾，沒有按星圖排列。布萊克的版畫描繪上主從旋風中回答的場面。",
  [["希伯來文逐字對照 · 約伯記 38:31","https://biblehub.com/text/job/38-31.htm"]]],
 ["oilcat","盛油旅伴",[10686,10690],"guide686","列王紀下 4:1–7","2KI/4","關門以後的分工",
  "為甚麼寡婦要先走遍鄰舍，然後才關上門？",
  "母親來求助，因為債主要帶走她的兩個兒子。以利沙問她家裏還有甚麼，聽見只剩一瓶油，便叫她向鄰舍借空器皿。門關上後，兒子把器皿遞給她，她逐一倒滿。開頭可能被人帶走的兩個孩子，這時正親手幫母親渡過難關。",
  "第 7 節說賣油所得有哪兩個用途？再讀八章 1–6 節，另一位母親回來求告時，要討回哪些維持生計的東西？",
  "旅伴用陶瓶倒油。館藏是晚得多的羅馬玻璃油瓶，請留意瓶口和把手。八章的婦人是四章後半接待以利沙的書念婦人。",
  [["希伯來文逐字對照 · 列王紀下 4:4","https://biblehub.com/text/2_kings/4-4.htm"]]],
 ["repairbox","修殿銀櫃",[10694],"guide694","列王紀下 12:9–15","2KI/12","櫃蓋上的洞",
  "既然經手銀子的人忠信，為甚麼還要兩個人來數銀子？",
  "到約阿施在位第二十三年，殿裏損壞的地方仍未修好。祭司耶何耶大在櫃蓋上鑽孔，守門的祭司把銀子投入櫃中。銀子多了，王的書記和大祭司一起處理，再交給督工支付工匠和材料費。讀到第 15 節說經手人忠信，要留意銀子已經走過哪些人的手。",
  "從第 10 節讀到第 15 節，哪一步有人數點，哪一步沒有要求交帳？第 13–14 節又怎樣限制這筆銀子的用途？",
  "小圖畫出櫃蓋的孔和銀塊。館藏的蛙形砝碼讓人看到古代量重的工具，經文沒有說修殿時用過這款砝碼。",
  [["希伯來文及詞形 · 王下 12:9（希伯來本 12:10）","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/2Kgs.xml"]]],
 ["eastarrow","東窗的箭",[10695],"guide325370","列王紀下 13:14–19","2KI/13","朝東打開的窗",
  "射出窗外的箭和用來打地的箭，哪一次先有解說？",
  "王來到垂死的以利沙面前哭泣。先知按着王的手，叫他從朝東的窗戶射箭，隨即說明這箭關乎上主使以色列戰勝亞蘭。接着王奉命打地，打了三次就停。直到這時，先知才說出次數與戰果的關係。敘述沒有告訴我們王停手時在想甚麼。",
  "留意第 18、19、25 節重複的數目。故事如何從病榻旁的動作，寫到城鎮易手？",
  "窗框和箭羽是插畫設計。館藏只保存青銅箭頭，來自更早期的伊朗，箭桿的長度不能從這件藏品確定。",
  [["希伯來文逐字對照 · 列王紀下 13:18","https://biblehub.com/text/2_kings/13-18.htm"]]],
 ["pledgecoat","抵押的外衣",[10702],"guide664","阿摩司書 2:6–8","AMO/2","祭壇旁的外衣",
  "夜裏該讓人蓋在身上的衣服，怎麼會鋪在祭壇旁？",
  "出埃及記說，取了鄰舍的外衣作抵押，要在日落以前歸還，因為那也許是他睡覺唯一可蓋的東西。阿摩司把我們帶到祭壇旁。有人正舒舒服服地躺在別人抵押的衣服上。看見躺臥的人，也就要問，那個今晚需要這件衣服的人在哪裏？",
  "把出埃及記二十二章 26–27 節末尾的呼求，與阿摩司書二章 8 節的飲宴放在一起。上主說自己會聽見誰的聲音？",
  "條紋與流蘇是插畫演繹。館藏長衣殘片讓人看見織物的細節，無法據此判定以色列人抵押的外衣款式。",
  [["希伯來文逐字對照 · 阿摩司書 2:8","https://biblehub.com/text/amos/2-8.htm"]]],
 ["ivorybed","象牙床榻",[10706],"guide706","阿摩司書 6:1–7","AMO/6","席間少了一件事",
  "先知逐一數出筵席上的享受，最後說席上少了甚麼？",
  "躺臥、舒身、吃肉、彈琴、喝酒、抹油，動作一個接一個。第 6 節最後才說出他們沒有做的事。他們沒有為「約瑟」所代表的北國百姓受苦而憂傷。第 1 節的「首」與第 6 節上等油的「上等」，原文用同一個詞。受人仰望的人到了第 7 節仍然走在最前面，這回卻是被擄的隊伍。",
  "第 1 節，百姓有事會去找誰？到了第 7 節，走在被擄隊伍最前面的又是誰？",
  "圖中把象牙畫成鑲在木框上的飾板。館藏的亞述透雕飾板示範象牙可以怎樣用在家具上，整張床的結構屬想像。",
  [["希伯來文逐字對照 · 阿摩司書 6:4","https://biblehub.com/text/amos/6-4.htm"]]],
 ["figcat","採果旅伴",[10707,10708],"guide708","阿摩司書 8:1–6","AMO/8","一筐夏果的讀音",
  "阿摩司只說看見一筐果子，為甚麼下一句就說到結局？",
  "八章 1–2 節的「夏果」קָיִץ（qāyiṣ）和「結局」קֵץ（qēṣ）讀音相近。阿摩司說出眼前的東西，上主用相似的聲音宣告以色列的結局。再往下聽，商人也急着等一件事結束。他們盼着安息日快過，好動手腳賣糧給窮人。",
  "七章 14–15 節說阿摩司從前做甚麼工作？到了八章 4–6 節，商人怎樣從量器、砝碼和穀物牟利？",
  "籃裏畫了無花果和金黃的果子，八章只說是夏果，沒有列明種類。看看館藏小籃的蓋和籃身，編織紋在哪裏轉了方向？先知沒有說他的果筐有沒有蓋。",
  [["希伯來文逐字對照 · 阿摩司書 8:2","https://biblehub.com/text/amos/8-2.htm"]]],
 ["flatcake","沒翻面的餅",[10717],"guide717","何西阿書 7:8–11","HOS/7","烤餅的另一面",
  "有一面一直貼着熱爐，另一面會怎樣？",
  "想像一塊放在火上卻一直沒翻面的餅。只看朝上的一面，未必看得出底下已經焦了。何西阿緊接着兩次說以法蓮不知情。外人耗盡他的力量，白髮已經出現，他還忙着向埃及和亞述求援。",
  "由餅到白髮，再到鴿子，留意第 8 至 11 節裏反覆出現的「不」。哪一句直接點出以色列沒有轉向誰？",
  "小圖把餅的一邊掀起，讓人看到底部。焦痕是對比喻的想像。埃及木模型展示製餅等工序，並非以法蓮的爐具。",
  [["聯合聖經公會翻譯手冊 · 何西阿書 7:8","https://tips.translation.bible/story/translation-commentary-on-hosea-78/"]]],
 ["fieldplough","開荒的犁",[10720],"guide720","何西阿書 10:11–13","HOS/10","同一塊田的兩種收成",
  "剛說要收割慈愛，下一句怎麼就收割了罪孽？",
  "讀第 12 節，田裏的工作還在等人動手。先知催促百姓撒種、開荒，趁現在尋求上主。到了第 13 節，他回頭清點百姓已經種過、收過、吃過的東西。從這一造收成，可以看出他們一直倚靠自己的行為和眾多的勇士。",
  "把第 12 和 13 節的動詞排成兩行。哪一句寫人等候上主降雨，哪一句寫人手裏已經握着的保障？",
  "小圖畫出木犁的長柄和犁頭。試找出模型裏農夫站的位置。館方指出這種埃及鉤犁只能劃開泥土，方便下種。經文沒有指明犁的形制。",
  [["聯合聖經公會翻譯手冊 · 何西阿書 10:12","https://tips.translation.bible/story/translation-commentary-on-hosea-1012/"]]],
 ["lilycat","百合旅伴",[10716,10724],"guide334941","何西阿書 14:4–8","HOS/14","誰像清晨的露水？",
  "比較第六章和第十四章，誰像露水？哪一次提到花開？",
  "第六章，上主用清晨的露水形容以法蓮和猶大的慈愛。露水很快消散，正像他們短暫的忠心。到了十四章，說話的仍是上主，這次他說自己要作以色列的甘露。花朵開放，樹木扎根，枝條伸展。同一個比喻換了主角，讀者看見的也從短暫變成生長。",
  "比較六章 4–6 節和十四章 4–5 節。上主渴望百姓有怎樣的愛？百姓回轉時，上主應許怎樣愛他們？",
  "插畫沿用中文譯本的「百合花」。一朵花向着我們，另一朵讓人看見側面。何西阿沒有交代花色，單憑經文也很難確定品種。",
  [["希伯來文逐字對照 · 何西阿書 6:4","https://biblehub.com/text/hosea/6-4.htm"],["希伯來文逐字對照 · 何西阿書 14:5","https://biblehub.com/text/hosea/14-5.htm"]]],
 ["sailcat","水手旅伴",[10726,10727],"guide726","約拿書 1:11–16","JON/1","投海以前的船槳",
  "約拿提出把自己拋進海裏，水手首先做了甚麼？",
  "看着版畫中傾側的帆船，試找出第 13 節水手想去的地方。希伯來文在「划槳」之後緊接着說明目的，要回到陸地。到了第 15 節，他們動手抬起約拿。兩次都要出力，兩次之間，他們還為甚麼事禱告？",
  "第一章 16 節把獻祭和許願並列。再讀第二章 9–10 節，約拿說要還願。水手一直想回去的地方，這時誰到了？",
  "小貓雙爪握緊木槳，畫出約拿書一章 13 節水手奮力划船、想回到陸地的一幕。藍頭巾和小船是插畫設計。館藏版畫也畫出海上的風浪，船型取自畫家的想像。",
  [["希伯來文逐字對照 · 約拿書 1:13","https://biblehub.com/text/jonah/1-13.htm"]]],
 ["eastbooth","城東的棚",[10729,10730],"guide730","約拿書 4:5–11","JON/4","棚下的兩重蔭影",
  "約拿明明已在棚下乘涼，為何還為一棵植物大大歡喜？",
  "第 5 節，約拿自己搭棚，坐在下面。第 6 節，上主使蓖麻長得比他高，這次還特別提到他的頭。兩處都說到蔭，只有第二處寫他歡喜。試在紙上畫出經文明說的位置。棚頂有多密？蓖麻從哪一邊伸過來？這些地方，畫的人都要自己作決定。",
  "三章 10 節，上帝看見城裏的人做了甚麼？四章 5 節，約拿還要看甚麼？讀到最後一句，試從棚下望回城裏，數數上主提及的生命。",
  "插畫的枝架和棚頂是想像的搭法。館方介紹說，盒底刻着約拿向城民宣講的一幕。換成第四章第 5 節，要把他移到哪裏？",
  [["希伯來文逐字對照 · 約拿書 4:5","https://biblehub.com/text/jonah/4-5.htm"]]]
])
// Append after the original 210 reward slots. A new reader can see the
// silhouette and reading condition without the answer to the day's question.
Object.assign(exhibits,{
 isaTrough:['isaiah-donkey.jpg','陶驢側身站立，背上有小環。埃及底比斯，約主前 1550–1300 年，長九厘米。','The Met · 12.181.273 · Rogers Fund, 1912 · 公有領域','https://www.metmuseum.org/art/collection/search/554340'],
 isaCargo:['isaiah-cargo.jpg','雙耳陶罐，塞浦路斯，約主前六至五世紀，高 57.8 厘米。留意兩耳之間的腓尼基文字。','The Met · 74.51.2300 · The Cesnola Collection, Purchased by subscription, 1874–76 · 公有領域','https://www.metmuseum.org/art/collection/search/241854'],
 isaBoat:['isaiah-boat.jpg','船尾伸出一支長槳，船中有小篷。埃及底比斯的漁獵船模型，約主前 1981–1975 年。這是彩繪木模型，並非使者的船。','The Met · 20.3.6 · Rogers Fund and Edward S. Harkness Gift, 1920 · 公有領域','https://www.metmuseum.org/art/collection/search/544126'],
 isaYoke:['isaiah-yoke.jpg','兩頭牛並排拉着犁，留意牛頭上方連着兩邊的橫木。埃及中王國，彩繪木模型，約主前 1981–1885 年。','The Met · 36.5 · Gift of Valdemar Hammer Jr., in memory of his father, 1936 · 公有領域','https://www.metmuseum.org/art/collection/search/544255'],
 isaFlint:['isaiah-flint.jpg','收割鐮刀的一片燧石刃，下緣有小齒。埃及孟斐斯地區，約主前 1200–1080 年。','The Met · 09.180.1378 · Rogers Fund, 1909 · 公有領域','https://www.metmuseum.org/art/collection/search/568292']
})
registerStudyExtras([
 ["troughcat","豎耳旅伴",[10731],"isaTrough","以賽亞書 1:2–3","ISA/1","兩個「主人」",
  "牛和驢各有一個「主人」，希伯來文也重複用了同一個詞嗎？",
  "把和修第 3 節兩個「主人」圈起來。牛認得的是 קֹנֵהוּ（qōnēhû），用一個分詞指擁有牠的那一位。到了驢，跟在「槽」後面的是 בְּעָלָיו（bəʿālāyw），這次用名詞說牠的主人。兩個詞在這裏都可以譯作主人。詩人換了說法，卻把「認識」這個動詞留給兩隻動物合用。讀到以色列，這個動詞再出現，前面多了哪個字？",
  "再由第 2 節讀到第 4 節。上主說起人和自己的關係，先說「兒女」，又說「我的民」。第 4 節末了，這群人把背向着誰？",
  "館藏小陶驢讓人看見古埃及人如何塑造驢身，沒有畫出先知說的食槽。貓的耳朵回應第 2 節的呼喚。領巾、乾草和木槽的形狀由畫者設計，並非猶大飼養牲畜的考古復原。",
  [["原文底本 · OSHB 賽 1:2–4","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Isa.xml"],["BDB · 分詞與擁有者","https://biblehub.com/hebrew/7069.htm"],["BDB · 驢的主人","https://biblehub.com/hebrew/1167.htm"],["NET · 賽 1:3 省略的動詞","https://www.biblegateway.com/passage/?search=Isaiah+1&version=NET"]]],
 ["vinehook","修枝的鐮刀",[10732],"isaFlint","以賽亞書 2:3–4","ISA/2","一個「打」字，兩件工具",
  "讀到第二件兵器時，詩人有沒有再寫一次「打」字？",
  "中文說把刀打成犁頭，把槍打成鐮刀。希伯來文在兩組兵器之前只寫一次 וְכִתְּתוּ（wəḵittəṯû，他們要打製）。讀到第二組，口裏雖然沒有再讀這個動詞，心裏已把那一下接上了。往後讀到第 20 節，又有兩件東西共用一個動詞，這回是金偶像和銀偶像。",
  "把第 4 節的兵器和第 20 節的偶像分成兩行。哪一行要動手改造，哪一行要拋掉？第 8 節特別提到誰的手指？",
  "第 4 節寫出兩件農具，沒有畫出刀形。彎鉤和內刃參照 NET 第 4 節的修枝刀說明。木柄、鉚釘和剪下的綠枝是想像。館藏的燧石片原屬埃及收割穀物的鐮刀，數片嵌入木柄。它讓我們比較另一種鐮刀，不能用來復原經文的修枝刀。",
  [["原文底本 · OSHB 賽 2:4、8、20","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Isa.xml"],["BDB · 打製","https://biblehub.com/hebrew/3807.htm"],["BDB · 修枝刀","https://biblehub.com/hebrew/4211.htm"],["NET · 賽 2:4 農具形制","https://www.biblegateway.com/passage/?search=Isaiah+2&version=NET"]]]
])
registerStudyExtras([
 ["brokenyoke","折斷的軛",[10738,10739],"isaYoke","以賽亞書 9:4","ISA/9","誰的肩頭？",
  "兩次提到米甸，兩次提到軛。怎樣看得出，說話的人已經轉過身來，向着受壓的人說話？",
  "軛是套在牲畜身上、讓牠們拉動重物的器具。以賽亞借它說人怎樣受欺壓。九章 4 節的 שִׁכְמוֹ（šiḵmô）末尾是「他的」。整群百姓當作一個人來說，和修就譯作「他們」所負的重軛。十章 27 節變成 שִׁכְמֶךָ（šiḵmeḵā），「你的肩頭」。緊接着連頸項也帶同一個「你的」。原來剛才聽人講述的那一群，現在可以親耳聽見上主對自己說話。",
  "重讀九章 4 節的「你都已經折斷」，再讀十章 24–27 節的「你的肩頭」。兩次說「你」，各在向誰說話？",
  "經文說到軛折斷。橫木跨過兩頭牛的樣子參考埃及耕田模型。模型的軛是完整的。斷口、飛起的木屑和垂下的青綠繩圈是插畫想像，不能據此復原猶大的農具。",
  [["原文底本 · OSHB 賽 9:3（和修 9:4）、10:24–27","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Isa.xml"],["BDB · 肩頭與負重","https://biblehub.com/hebrew/7926.htm"],["BDB · 軛與服役","https://biblehub.com/hebrew/5923.htm"],["NET · 賽 9:3–4，受話者與集合單數","https://www.biblegateway.com/passage/?search=Isaiah+9&version=NET"],["NET · 賽 10:27，肩頭上的重擔","https://www.biblegateway.com/passage/?search=Isaiah+10&version=NET"]]]
])
registerStudyExtras([
 ["reedboat","使者的蒲草船",[10744,10157],"isaBoat","以賽亞書 18:1–3","ISA/18","河邊和水面上的差派",
  "蒲草箱和蒲草船，除了同一種材料，還有哪一個動作把兩段經文連起來？",
  "摩西的母親取了蒲草箱，把嬰孩放在裏面。以賽亞提到的船也用蒲草，兩處都是 גֹּמֶא（gōmeʾ，紙莎草）。再看看誰打發誰去。出埃及記說法老的女兒「派」使女去拿箱子，以賽亞書說那地「差遣」使者走水路。兩個動詞都出自 שׁלח（šālaḥ，差派）。一邊只要走到河邊的蘆葦中，一邊卻要乘船遠行。",
  "重讀出埃及記二章 3–5 節，留意是誰先看見箱子。再讀以賽亞書十八章 2–3 節，使者出發以後，輪到誰要看、要聽？",
  "經文寫使者乘蒲草船。船身兩端翹起、小篷和長槳取意於下方較早的埃及漁獵船模型。用蜜黃色畫一束束草莖，青綠色繩索、空船和水紋都是插畫想像。古實使者的船有沒有篷，經文沒有說。",
  [["出 2:3、5 · 蒲草與差派，OSHB","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Exod.xml"],["賽 18:2 · 差遣和蒲草，OSHB","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Isa.xml"],["BDB · 蒲草的兩種用途","https://biblehub.com/hebrew/1573.htm"],["BDB · 派人前往","https://biblehub.com/hebrew/7971.htm"],["NABRE · 賽 18:1–2，捆紮草莖","https://bible.usccb.org/bible/isaiah/18"]]]
])
registerStudyExtras([
 ["cargoamphora","拋下的貨物",[10748,10726],"isaCargo","以賽亞書 23:8–9","ISA/23","誰讓船輕了？",
  "他施這個地名，怎會把船上的貨物和岸上的商人連在一起？",
  "約拿上了一艘往他施的船。風浪一來，水手把貨物拋進海裏，為要「減輕」載重。以賽亞叫他施的船隻哀號，說起推羅那些受人尊重的商人，誰能使他們被人看輕？兩處都用了 לְהָקֵל（ləhāqēl）。同一個動詞，都帶着「為要」的意思。水手想減去貨物的重量。先知說，萬軍之耶和華要使世人眼中舉足輕重的人失去尊榮。",
  "回到約拿書一章 3–5 節，再讀以賽亞書二十三章 8–9 節。水手想保住甚麼？商人又有甚麼連自己也保不住？",
  "約拿書只說船上有貨物。雙耳和尖底取材自館藏陶罐。地中海東部的沉船遺址曾發現同類器物。綠帶、水花和傾側的角度是插畫演繹，無法知道水手拋下的是哪種貨物。",
  [["拿 1:5 · 水手拋貨的目的，OSHB","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Jonah.xml"],["賽 23:9 · 降卑尊貴者，OSHB","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Isa.xml"],["Brown–Driver–Briggs · קלל，使役式兩義，拿 1:5 和賽 23:9","https://biblehub.com/hebrew/7043.htm"],["NABRE · 拿 1:3–5，往他施的船","https://bible.usccb.org/bible/jonah/1"],["The Met · New Perspectives on Phoenician Sailing，沉船和貨物","https://www.metmuseum.org/exhibitions/listings/2014/assyria-to-iberia/blog/posts/phoenician-sailing"]]]
])
// Append Micah after the five Isaiah additions. Saved reward numbers never move.
palDescriptions.surveyorcat='繫青綠領巾的橘白貓伏低身子，一爪按着繩圈，另一爪拉住繫在木樁上的繩'
exhibits.micRope=['micah-rope.jpg','看右邊的繩結，再沿着一股股纖維繞回中間。這段繩直徑一厘米，出土於埃及底比斯，約主前 1550–1300 年。館方推測可能用棕櫚纖維製成。','The Met · 12.181.219 · Rogers Fund, 1912 · 公有領域 · CC0','https://www.metmuseum.org/art/collection/search/554338']
registerStudyExtras([
 ["surveyorcat","量地旅伴",[30766],"micRope","彌迦書 2:4–5","MIC/2","繩子為誰拉開？",
  "哀歌還在唱「我們的田地」，歌聲一停，彌迦怎樣稱呼聽歌的人？",
  "先在第四節開頭找「你們」。עֲלֵיכֶם（ʿălêḵem）末尾的「你們」是複數。聽完哀歌，再看第五節的 לְךָ（ləḵā，為你），這次是單數。在和修「你必無人」後面停一停。沒有人為你做甚麼？和修寫「抽籤拉繩」，旁註解作「劃地為界」。那根量繩本來可以在眾人面前劃出你的一份。如今，竟沒有人為你拉開它了。",
  "回到第二節，看看誰有本事把別人的田佔去。再讀第五節，試把「為你」放在「抽籤拉繩」前面。這一次，誰連自己的一份也分不到？",
  "旅伴按着繩圈，伸爪拉直一段繩，讓我們看見第五節說沒有人來做的事。繩股扭合和盤繞的模樣可跟下圖比較。館方只稱這件埃及藏品為繩，沒有說它曾用來量地。經文沒有提到木樁。把繩的一端繫在樁上，配上橘白貓和青綠領巾，都是畫者的想像。",
  [["和修神版 · 彌 2:2、4–5 及「抽籤拉繩」旁註","https://www.bible.com/zh-TW/bible/2625/MIC.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["OSHB · 彌 2:4–5，兩個人稱詞尾","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Mic.xml"],["逐詞對照 · 彌 2:4 的複數","https://biblehub.com/text/micah/2-4.htm"],["逐詞對照 · 彌 2:5 的單數","https://biblehub.com/text/micah/2-5.htm"],["Brown–Driver–Briggs · חֶבֶל 第二義，量繩","https://biblehub.com/hebrew/2256.htm"],["NET · 彌 2:5，分地與失去份額","https://www.biblegateway.com/passage/?search=Micah+2&version=NET"],["The Met · Rope，原圖","https://images.metmuseum.org/CRDImages/eg/web-large/12.181.219.jpg"],["The Met · 圖像開放使用","https://www.metmuseum.org/hubs/open-access"],["CC0 1.0 · 使用條款","https://creativecommons.org/publicdomain/zero/1.0/"]]]
])
exhibits.micGranary=['micah-granary.jpg','沿右邊的梯級向上看，左上方坐着的人膝上攤着甚麼？這座木製糧倉模型有書記和監工，長 38 厘米，出土於埃及艾斯尤特，約主前 2030–1850 年。','The Met · 11.150.3 · Rogers Fund, 1911 · 公有領域 · CC0','https://www.metmuseum.org/art/collection/search/555954']
registerStudyExtras([
 ["scantephah","小量斗",[10770],"micGranary","彌迦書 6:10","MIC/6","滿到斗口，仍然少了",
  "如果穀物已經裝到斗口，買的人還會少收嗎？",
  "把小斗裏的穀倒進一個足量的斗，斗口下方便會空出一截。和修說「變小了的伊法」。伊法是量穀物等乾貨用的容量單位，也可以指量器。第十一節才輪到天平和法碼，用來稱重量。兩句話中間還藏着一條線索。第十節「不義之財」的「不義」，和第十一節「不公道的天平」的「不公道」，原文都用 רֶשַׁע（rešaʿ）。同一個詞，把家中積下的財物和做買賣的手法連在一起。",
  "重讀第十、十一節。先看惡人家中多了甚麼，再看手中的量斗和袋裏的法碼。誰拿回家的東西可能少了？",
  "彌迦提到變小了的伊法。小圖把穀粒畫到斗口，方便想像一斗也可以短少。圓形斗口、木板和青綠色的箍都由畫者設計。下圖可見糧倉裏有人搬運，有人記錄。從這件埃及模型看不出猶大的量斗有多大。",
  [["和修神版 · 彌 6:10–11，伊法和法碼","https://www.bible.com/zh-TW/bible/2625/MIC.6.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["OSHB · 彌 6:10–11 的兩次 רֶשַׁע","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Mic.xml"],["Brown–Driver–Briggs · אֵיפָה，容量與量器","https://biblehub.com/hebrew/374.htm"],["Brown–Driver–Briggs · רָזוֹן 第三義，短少","https://biblehub.com/hebrew/7332.htm"],["Brown–Driver–Briggs · רֶשַׁע，彌 6:10–11 兩處用例","https://biblehub.com/hebrew/7562.htm"],["NET · 彌 6:10–11，量斗與稱重的兩種欺詐手法","https://www.biblegateway.com/passage/?search=Micah+6&version=NET"],["The Met · 糧倉模型第四視角原圖","https://images.metmuseum.org/CRDImages/eg/web-large/11.150.3_view_4.jpg"],["The Met · 圖像開放使用","https://www.metmuseum.org/hubs/open-access"],["CC0 1.0 · 使用條款","https://creativecommons.org/publicdomain/zero/1.0/"]]]
])
// Read Nahum 3 before opening the mould. Keep the earlier Exodus mould separate.
exhibits.namMould=['nahum-brickmould.jpg','木製磚模模型，長 9.9 厘米，闊 6 厘米。看看中空的木框，前面那塊木板在兩端各伸出一小截。出土於埃及底比斯帝王谷 KV 20 墓前的奠基埋藏，約主前 1473–1458 年。','The Met · 30.8.7 · Theodore M. Davis Collection, Bequest of Theodore M. Davis, 1915 · 公有領域 · CC0','https://www.metmuseum.org/art/collection/search/573656']
registerStudyExtras([
 ["brickmould","圍城的磚模",[10775],"namMould","那鴻書 3:13–14","NAM/3","要用力的兩個地方",
  "那鴻書三章十四節，尼尼微要加固堡壘。讀到這節末了，手裏可以握緊的又是甚麼？",
  "這一連串命令中，有兩道用了同一個希伯來文字根 חזק。先是 חַזְּקִי（ḥazzəqî），叫尼尼微加固堡壘。說到取土踹泥，末了一句又聽到 הַחֲזִיקִי（haḥăzîqî），這一回可以解作抓緊。連着後面的名詞 מַלְבֵּן（malbēn）來看，《中文標準譯本》譯作「修繕磚窯」，《和合本修訂版》作「做成磚模」，《新譯本》作「緊握磚模」。踹過的泥正好壓進木框，移開框，磚就成了形。按磚模的讀法，先知從整座城的防務，一直說到手裏這件工具。第十五節開頭的 שָׁם（šām，「在那裏」）讓人想到剛才忙着造磚的地方。詩裏沒有說明確切地點。",
  "從第十三節一口氣讀到第十五節。第十三節，火燒了甚麼？第十五節，火又要吞滅誰？把第十四節夾在兩處火光中間再讀一次。叫人預備守城的命令，語氣有甚麼不同？",
  "小圖按經文裏的水和泥，添了一滴水和幾團濕泥。木框兩端伸出的形狀參考下圖，木紋、顏色和泥黏在框上的位置由畫者設計。館藏是埃及人做的模型，年代早得多，無法據此推算尼尼微的磚有多大。",
  [["和修神版 · 鴻 3:13–15，門閂、磚模與「在那裏」","https://www.bible.com/zh-TW/bible/2625/NAM.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["中文標準譯本 · 鴻 3:14，修繕磚窯","https://www.bible.com/zh-TW/bible/312/NAM.3.CSBT"],["新譯本 · 鴻 3:14，緊握磚模","https://www.bible.com/zh-TW/bible/40/NAM.3.CNV"],["OSHB · Nah.3.13–15，兩道命令和火的動作","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Nah.xml"],["Brown–Driver–Briggs · חָזַק，Piel 加固、Hiphil 抓緊","https://biblehub.com/hebrew/2388.htm"],["Brown–Driver–Briggs · מַלְבֵּן 第一義，磚模","https://biblehub.com/hebrew/4404.htm"],["Brown–Driver–Briggs · שָׁם，放在句首的「在那裏」","https://biblehub.com/hebrew/8033.htm"],["NET · 鴻 3:14–15，抓緊磚模及火吞滅的比喻","https://www.biblegateway.com/passage/?search=Nahum+3&version=NET"],["David J. Clark 及 Howard A. Hatton · A Handbook on the Book of Nahum，3:14，守城命令及製磚工序","https://tips.translation.bible/tip_verse/nah-314/"],["Clark 及 Hatton · 同書 3:15，「在那裏」的指向","https://tips.translation.bible/tip_verse/nah-315/"],["The Met · 木製磚模模型原圖，30.8.7","https://images.metmuseum.org/CRDImages/eg/web-large/30.8.7.jpg"],["The Met · 圖像開放使用","https://www.metmuseum.org/hubs/open-access"],["CC0 1.0 · 使用條款","https://creativecommons.org/publicdomain/zero/1.0/"]]]
])
// The two readings belong together. Preserve Miriam's earlier rectangular drum.
exhibits.isaFrame=['isaiah-framedrum.jpg','持鼓女子陶像，塞浦路斯文化，約主前 600–480 年，高 11.1 厘米。先找她兩邊的手肘，再順着手臂看。兩手之間只露出窄窄的鼓邊。','The Met · 74.51.1678 · The Cesnola Collection, Purchased by subscription, 1874–76 · 公有領域 · CC0','https://www.metmuseum.org/art/collection/search/241233']
registerStudyExtras([
 ["framedrum","詩裏的手鼓",[10777,10783],"isaFrame","以賽亞書 24:8","ISA/24","「每打一下」的拍子",
  "以賽亞書三十章三十二節，《和合本修訂版》寫「節奏」，《新譯本》寫「聲音」。猜猜看，希伯來文用了哪一個詞？",
  "這兩個詞都沒有寫出來。二十四章八節，鼓和琴各佔一行，中間隔着狂歡者的喧嘩。到了三十章三十二節，鼓和琴緊挨在一起。仔細看 בְּתֻפִּים וּבְכִנֹּרוֹת（伴着鼓，也伴着琴），兩個樂器的名字前都加了同一個小小的介詞 ב。聽見前面說「每打一下」，你很容易聽出鼓點，彷彿每一杖都有人跟着敲一下。再往前讀，第二十九節已經有人歡歡喜喜地唱歌，鼓和琴也可以是伴着他們歡慶的樂聲。",
  "再讀三十章二十九至三十二節。「你們」唱起歌來像在過節。亞述卻聽見誰的聲音就驚惶？留心詩中誰在唱歌，誰手裏有杖。詩人沒有把杖交給唱歌的人。",
  "《中文標準譯本》寫「搖鈴鼓」，但從這件陶像看不出鼓邊有沒有金屬鈴片。小圖參考她手中薄薄的鼓框，把鼓轉過來，讓你看見鼓面。圓形是框鼓的一種做法，藍綠色的邊、花紋和兩旁的震動線由畫者設計。看這件塞浦路斯陶像，只能幫助我們想像持鼓的姿勢。",
  [["和修神版 · 賽 24:7–9，擊鼓之樂和彈琴之樂","https://www.bible.com/zh-TW/bible/2625/ISA.24.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["和修神版 · 賽 30:29–32，歌聲和「節奏」","https://www.bible.com/zh-TW/bible/2625/ISA.30.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 賽 30:29–32，「聲音」","https://www.bible.com/zh-TW/bible/40/ISA.30.CNV"],["中文標準譯本 · 賽 30:29–32，搖鈴鼓、彈豎琴","https://www.bible.com/zh-TW/bible/312/ISA.30.CSBT"],["OSHB · Isa.24.8 及 Isa.30.32，兩種樂器、單複數和字首的介詞","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Isa.xml"],["Brown–Driver–Briggs · תֹּף，鼓，H8596","https://biblehub.com/hebrew/8596.htm"],["Brown–Driver–Briggs · כִּנּוֹר，琴，H3658","https://biblehub.com/hebrew/3658.htm"],["Ogden 及 Sterk · A Handbook on Isaiah，24:8，三行詩的排法","https://tips.translation.bible/tip_verse/isa-248/"],["Ogden 及 Sterk · 同書 30:31，亞述聽見的聲音","https://tips.translation.bible/tip_verse/isa-3031/"],["Ogden 及 Sterk · 同書 30:32，節拍或歡慶的讀法。另見頁內 Human-made Things in the Bible 的框鼓條目","https://tips.translation.bible/tip_verse/isa-3032/"],["NET · 賽 30:32，樂器前的「伴着」","https://www.biblegateway.com/passage/?search=Isaiah+30&version=NET"],["The Met · 持鼓女子陶像原圖，74.51.1678","https://images.metmuseum.org/CRDImages/gr/web-large/DP101732.jpg"],["The Met · 公有領域圖像的開放使用","https://www.metmuseum.org/policies/image-resources"],["CC0 1.0 · 使用條款","https://creativecommons.org/publicdomain/zero/1.0/"]]]
])
// Append after the Isaiah drum so existing journal IDs stay unchanged.
palDescriptions.palmscat="藍灰色的俄羅斯藍貓穿淡黃綠邊闊袖袍，跪在方臺上，仰起臉，兩隻前掌向上攤開"
exhibits.chrPalms=["chronicles2-palms.jpg","Jan Luyken《所羅門獻殿》，1700 年，蝕刻試印。往畫面右邊找跪在高臺上的王，再看左下角俯伏的人。畫家讓我們一眼看見兩種姿勢。經文先後在甚麼時候寫到它們？","Rijksmuseum · RP-P-OB-44.906 · Jan Luyken · 公有領域","https://www.rijksmuseum.nl/en/collection/object/Inwijding-van-de-tempel-van-Salomo--6f61611a125ea1efadb36f938b30f8c4"]
registerStudyExtras([
 ["palmscat","舉手旅伴",[10797,10798],"chrPalms","歷代志下 6:12–13","2CH/6","手向天，臉向地",
  "王的手朝哪裏伸？眾人俯伏的時候，臉又向着哪裏？",
  "獻殿時，所羅門在全會眾面前跪下，雙手向天。原文 הַשָּׁמַיְמָה（haššāmaymâ）末了的 ה，說明手向哪裏伸。等到王禱告完畢，眾人看見火降下來，便在石板地俯伏。和修一個「俯伏」，原文還說到臉朝哪裏。אַרְצָה（ʾarṣâ），向着地，也有同一個指方向的字尾。王的手向上，眾人的臉向下，他們敬拜的是同一位主。",
  "再讀七章 3、6 節。剛才俯伏的人，聽見祭司吹號時是甚麼姿勢？在兩節裏找找，哪一句關於主慈愛的話又出現了？",
  "六章 13 節的銅臺有多長就有多寬。旅伴也跪在方臺上，露出兩個小肉墊，提醒我們「舉手」也可以譯作「張開雙手」。下圖是後來畫家想像的場面。藍灰毛色、綠腰帶、袖口和矮矮的臺座都是插畫設計，沒有依照古人衣飾或銅臺比例復原。",
  [["和修神版 · 代下 6:12–13","https://www.bible.com/zh-TW/bible/2625/2CH.6.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 代下 6:13，張開雙手","https://www.bible.com/zh-TW/bible/40/2CH.6.CNV"],["和修神版 · 代下 7:1–6","https://www.bible.com/zh-TW/bible/2625/2CH.7.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["中文標準譯本 · 代下 7:3，臉伏於地","https://www.bible.com/zh-TW/bible/312/2CH.7.CSBT"],["OSHB · 2Chr.6.13、7.3，兩處 Sd","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/2Chr.xml"],["Open Scriptures · Suffix types，方向字尾","https://hb.openscriptures.org/parsing/HebrewMorphologyCodes.html"],["Omanson、Ellington · 代下 6:13，臺上的王","https://tips.translation.bible/tip_verse/2chr-613/"],["Omanson、Ellington · 代下 7:3，臉、地與鋪石","https://tips.translation.bible/tip_verse/2chr-73/"],["Rijksmuseum · Inwijding van de tempel van Salomo，作品與權利","https://www.rijksmuseum.nl/en/collection/object/Inwijding-van-de-tempel-van-Salomo--6f61611a125ea1efadb36f938b30f8c4"],["Rijksmuseum · RP-P-OB-44.906，館藏原圖","https://iiif.micr.io/pDrRR/full/960,/0/default.jpg"]]]
])
exhibits.zepSill=["zephaniah-sill.jpg","像地毯的石門檻｜新亞述時期，約主前七世紀，可能來自尼尼微。寬約 74 厘米，厚 6.5 厘米。試找兩朵大花之間，還排着多少朵小花？","The Met · X.153 · Museum Accession · 公有領域（CC0）","https://www.metmuseum.org/art/collection/search/328745"]
registerStudyExtras([
 ["stonesill","刻花的石門檻",[10810,10811],"zepSill","西番雅書 1:9","ZEP/1","誰走過這裏？",
  "門檻上，誰留下了腳印？",
  "在《西番雅書》找一找「門檻」。第一章 9 節，有人跳過去。目光跟着他們往屋裏走，就看見屋子裏塞滿了殘暴和詭詐。第二章 14 節，眼睛卻從尼尼微的柱頂移到窗戶，再落到門檻上。讀到這裏，你看見誰進出嗎？窗前傳出聲音，門檻上只剩荒涼。和修本兩處都說「門檻」，希伯來文第一處用 מִפְתָּן（mip̄tān），第二處用 סַף（sap̄）。第一處還有個不易察覺的重複。短短半節，兩次用上介詞 עַל（ʿal）。第一次引出上主要追究的人，第二次引出他們跳過的門檻。和修本把兩處的意思分別放進「懲罰」和「跳過」裏。詩中沒有說地上留了誰的腳印，也沒有把這兩處寫成同一座房子的前後。",
  "再讀第二章 13 至 15 節。門檻上看不見住戶，末了一節卻有人經過。他們有甚麼動作？回看第一章 9 節，有人把房屋塞滿。甚麼東西即使把屋子填滿了，也不能叫人安居？",
  "這件展品用雪花石膏雕出地毯的花樣。亞述宮殿的門口人來人往，石頭比織物耐磨，開採、搬運和雕刻卻很費工。小圖借了相鄰的兩朵大花和小花邊，把紋樣簡化，顏色、斜看的角度和缺角由畫者設計。經文沒有指明門檻的材質，也無從認定照片中的就是詩人所說的那一塊。",
  [["和修神版 · 番 1:8–9，誰使房屋充滿","https://www.bible.com/zh-TW/bible/2625/ZEP.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["和修神版 · 番 2:13–15，聲音與門檻，另見 14 節註","https://www.bible.com/zh-TW/bible/2625/ZEP.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["中文標準譯本 · 番 1:9，躍過門檻","https://www.bible.com/zh-TW/bible/312/ZEP.1.CSBT"],["新譯本 · 番 2:14，門檻上必有荒涼","https://www.bible.com/zh-TW/bible/40/ZEP.2.CNV"],["Open Scriptures Hebrew Bible · Zeph.1.9、2.14，介詞與名詞","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Zeph.xml"],["Bible Hub · 番 1:9，兩個 עַל，及 הַמִּפְתָּן","https://biblehub.com/text/zephaniah/1-9.htm"],["Bible Hub · 番 2:14，窗戶與 בַּסַּף","https://biblehub.com/text/zephaniah/2-14.htm"],["Brown–Driver–Briggs · מִפְתָּן，H4670","https://biblehub.com/hebrew/4670.htm"],["Brown–Driver–Briggs · סַף，H5592","https://biblehub.com/hebrew/5592.htm"],["Clark、Hatton · UBS Handbook，番 1:9，跳過門檻的幾種解釋","https://tips.translation.bible/tip_verse/zeph-19/"],["Clark、Hatton · UBS Handbook，番 2:14，荒涼、鳥鳴與門口","https://tips.translation.bible/tip_verse/zeph-214/"],["Swete · 希臘文舊約，番 2:14，κόρακες 及門道","https://biblehub.com/sepd/zephaniah/2.htm"],["The Met · X.153，仿地毯的石門檻、材質及殘存紋樣","https://www.metmuseum.org/art/collection/search/328745"],["The Met · Open Access，公有領域圖像 CC0","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.pausecat="戴着珊瑚色菱紋紫斗篷的玳瑁色德文卷毛貓，金棕斑紋，停步回頭，側着大耳朵"
exhibits.habEar=["habakkuk-ear.jpg","埃及的石耳｜Ramessumerysutekh 的耳朵模型，新王國時期，約主前 1300 至 1200 年，高 29.4 厘米。看看耳廓裏的刻字和下方較淺的痕跡。館方參照埃及人獻在神廟的耳形石碑，推想這些耳朵使人想到祈求被聽見。","The Met · 59.99.1 · Rogers Fund, 1959 · Anna-Marie Kellen 攝影 · 公有領域 CC0","https://www.metmuseum.org/art/collection/search/549526"]
registerStudyExtras([
 ["pausecat","歇步旅伴",[10812,10815],"habEar","西番雅書 3:17","ZEP/3","他靜默，你為何沉默？",
  "哪一個字母，讓詩句變成了當面的提問？",
  "先看和修本的「他在愛中靜默」，再看「為何你保持沉默呢」。在希伯來文裏，這兩個動詞同出於 חרשׁ。把字排在一起，由右往左看。西番雅寫 יַחֲרִישׁ（yaḥărîš），開頭是 י，面向錫安說「他」。哈巴谷寫 תַּחֲרִישׁ（taḥărîš），開頭換了 ת，轉向上主說「你」。兩處都是使役式的未完成式，這裏可以讀作保持安靜。換字母所改變的是人稱。使第二句成為質問的「為何」，在原文前半句已經出現了。這個對照按希伯來文本來讀，古希臘譯本在西番雅那一行卻讀作祂要在愛中更新你。",
  "把「靜默」前後兩行也讀出來。誰因誰歡喜？再回到哈巴谷那裏，先知眼見誰在吞滅誰？若把上一卷寫給錫安的安慰，直接拿來回答這一次的呼救，我們會漏聽甚麼？",
  "貓咪走着走着，抬起一隻前掌，回頭側耳聽。石耳啟發了這個動作，讓我們留意說話的方向。這是另一個時代的埃及宗教文物，兩位先知都沒有提到它。德文卷毛貓的大耳朵、玳瑁斑紋和紫斗篷是插畫設計。",
  [["和合本修訂版．神版 · 番 3:14–18","https://www.bible.com/zh-TW/bible/2625/ZEP.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["中文標準譯本 · 番 3:17，沉默","https://www.bible.com/zh-TW/bible/312/ZEP.3.CSBT"],["新譯本 · 番 3:17，默然愛你","https://www.bible.com/zh-TW/bible/40/ZEP.3.CNV"],["和合本修訂版．神版 · 哈 1:2–4、12–13","https://www.bible.com/zh-TW/bible/2625/HAB.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["中文標準譯本 · 哈 1:13，緘默","https://www.bible.com/zh-TW/bible/312/HAB.1.CSBT"],["新譯本 · 哈 1:13，緘默","https://www.bible.com/zh-TW/bible/40/HAB.1.CNV"],["OSHB · 番 3:17，兩處歡喜之間的動詞","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Zeph.xml"],["OSHB · 哈 1:13，疑問詞和兩個第二人稱動詞","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Hab.xml"],["OSHB · Hebrew Morphology Codes，動詞人稱","https://hb.openscriptures.org/parsing/HebrewMorphologyCodes.html"],["Bible Hub · 番 3:17，Hiphil 第三人稱","https://biblehub.com/text/zephaniah/3-17.htm"],["Bible Hub · 哈 1:13，Hiphil 第二人稱","https://biblehub.com/text/habakkuk/1-13.htm"],["Brown–Driver–Briggs · חרשׁ，H2790，沉默","https://biblehub.com/hebrew/2790.htm"],["Clark、Hatton · UBS Handbook，番 3:17，靜默與更新兩種讀法","https://tips.translation.bible/story/translation-commentary-on-zephaniah-317/"],["Swete · 希臘文舊約，番 3:17，καινιεῖ σε","https://biblehub.com/sepd/zephaniah/3.htm"],["Clark、Hatton · UBS Handbook，哈 1:13，吞滅比自己公義的人","https://tips.translation.bible/story/translation-commentary-on-habakkuk-113/"],["The Met · Open Access，公有領域圖像 CC0","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.habWall=["habakkuk-courtyard.jpg","拿撒勒村生活博物館｜重建民居的內院。沿着右邊牆上的長影往上看，找到木頭伸進石牆的地方了嗎？這是現代搭建的展示，供我們觀察兩種材料如何相接，不能拿來復原哈巴谷時代的房子。","Ian Scott · Interior courtyard in a multi-generational house · 2011 年 5 月 31 日 · Flickr 5806638478，經 Wikimedia Commons · 等比例縮小 · CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Interior_courtyard_in_a_multi-generational_house_(5806638478).jpg"]
registerStudyExtras([
 ["wallbeam","會應聲的棟梁",[10816],"habWall","哈巴谷書 2:11","HAB/2","牆裏有一對證人",
  "哪兩件東西倒轉了次序，也不再說話？",
  "先讀第 11 節。石頭先喊，接着棟梁應聲。回應誰呢？希伯來文 יַעֲנֶנָּה（yaʿănennāh）在「他要回答」後面還帶着一個陰性單數的「她」。往前找，剛才開口的石頭 אֶבֶן（ʾeḇen）正是陰性單數。原來一句「應聲」，已把屋裏這一對證人連了起來。再讀第 19 節，同樣的 עֵץ（ʿēṣ，木）和石頭，卻是木在先，石在後。這回輪到人向它們喊，叫它們醒來。用來建屋的材料在詩裏會揭發主人的惡行，做成偶像，包上金銀，倒連一口氣也沒有。",
  "重讀第 9 至 11 節。主人想保住誰的家？他為此剪除了誰？把棟梁的回聲接在第 10 節後面，想想這家裏有甚麼事藏不住。再讀第 19、20 節。最後，全地要在誰面前肅靜？",
  "經文給了石和木，也給了它們聲音。譯作「棟梁」的 כָּפִיס 在希伯來聖經只見於這一節，究竟是哪一類承托木料，很難說得準。插畫參考內院木端搭在牆上的樣子，畫出一角石牆。木紋、石縫的小草和兩邊的聲線由畫者加上。",
  [["和修本．神版 · 哈 2:9–12、18–20","https://www.bible.com/zh-TW/bible/2625/HAB.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["中文標準譯本 · 哈 2:11、19，椽木和啞巴石頭","https://www.bible.com/zh-TW/bible/312/HAB.2.CSBT"],["新譯本 · 哈 2:11、19，樹和啞石","https://www.bible.com/zh-TW/bible/40/HAB.2.CNV"],["Open Scriptures Hebrew Bible · 哈 2:11、19，石與木","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Hab.xml"],["OSHB · Hebrew Morphology Codes，受詞後綴","https://hb.openscriptures.org/parsing/HebrewMorphologyCodes.html"],["Bible Hub · 哈 2:11，呼叫與回應的詞形","https://biblehub.com/text/habakkuk/2-11.htm"],["Bible Hub · 哈 2:19，兩個命令的對象","https://biblehub.com/text/habakkuk/2-19.htm"],["BDB · כָּפִיס，H3714，可能指屋椽或大梁","https://biblehub.com/hebrew/3714.htm"],["BDB · אֶבֶן，H68，石頭","https://biblehub.com/hebrew/68.htm"],["BDB · עֵץ，H6086，樹與木料","https://biblehub.com/hebrew/6086.htm"],["BDB · ענה，H6030，回應","https://biblehub.com/hebrew/6030.htm"],["Clark、Hatton · UBS Handbook，哈 2:11，建材作證","https://tips.translation.bible/story/translation-commentary-on-habakkuk-211/"],["Clark、Hatton · UBS Handbook，哈 2:19，命令物件醒起","https://tips.translation.bible/story/translation-commentary-on-habakkuk-219/"],["Creative Commons · 照片授權 CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0/"]]]
])
exhibits.chrBed=["chronicles2-bed.jpg","埃及新王國時期的摺床模型｜約主前 1550 至 1300 年，長 30.8 厘米。請看兩段木框相接的地方。木框是古物，穿過框邊的繩子是現代補配的。","The Met · Model of a Folding Bed · 20.2.13a–c · Rogers Fund, 1920 · 公有領域 CC0","https://www.metmuseum.org/art/collection/search/545758"]
registerStudyExtras([
 ["spicebed","鋪香料的床",[10805,10819],"chrBed","歷代志下 16:13–14","2CH/16","一連三次躺下",
  "同一個「躺下」，怎樣從一句死訊走到一張床？",
  "亞撒「與他祖先同睡」，和修本接着說「人把他放在床上」。希伯來文在「同睡」、「放」和「床」裏，接連用上 שׁכב 這三個字母。先是 וַיִּשְׁכַּב（wayyiškaḇ），他躺下。接着是使役式 וַיַּשְׁכִּיבֻהוּ（wayyaškîḇuhû），他們使他躺下。再來是名詞 מִשְׁכָּב（miškāḇ），躺下的地方。第一句是常見的死訊，後兩處卻讓我們看見活着的人，怎樣為離世的人預備安身之處。",
  "還有一件事要勞動活着的人。第十六章 14 節，他們為誰生火誌哀？第二十一章 19、20 節，同樣葬在大衛城，百姓卻沒有為誰生火？把「為他」讀清楚。點火表達哀悼，經文沒有說把遺體放進火裏。",
  "中文標準譯本用「棺架」，和修本和新譯本用「床」。譯經手冊推測，這裏很可能是墓室的石臺。埃及的摺床模型只供比較日常用床的構造。小圖借用床面的長方形，畫成低矮的石臺，鋪上經文提及的調和香料。香料的形狀、顏色和排列是想像。",
  [["中文標準譯本 · 代下 16:13–14","https://www.bible.com/zh-TW/bible/312/2CH.16.CSBT"],["和合本修訂版．神版 · 代下 16:13–14","https://www.bible.com/zh-TW/bible/2625/2CH.16.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 代下 16:13–14","https://www.bible.com/zh-TW/bible/40/2CH.16.CNV"],["中文標準譯本 · 代下 21:19–20","https://www.bible.com/zh-TW/bible/312/2CH.21.CSBT"],["和合本修訂版．神版 · 代下 21:19–20","https://www.bible.com/zh-TW/bible/2625/2CH.21.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 代下 21:19–20","https://www.bible.com/zh-TW/bible/40/2CH.21.CNV"],["Open Scriptures Hebrew Bible · 代下 16:13–14、21:19–20","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/2Chr.xml"],["OSHB · Hebrew Morphology Codes，動詞詞幹和人稱","https://hb.openscriptures.org/parsing/HebrewMorphologyCodes.html"],["BDB · שׁכב，H7901，躺下和使人躺下","https://biblehub.com/hebrew/7901.htm"],["BDB · מִשְׁכָּב，H4904，床或躺臥之處","https://biblehub.com/hebrew/4904.htm"],["BDB · שְׂרֵפָה，H8316，誌哀所燃的火","https://biblehub.com/hebrew/8316.htm"],["Omanson、Ellington · UBS Handbook，代下 16:14，安放遺體的地方和誌哀的火","https://tips.translation.bible/tip_verse/2chr-1614/"],["SIL Translator’s Notes · 代下 21:19，百姓沒有生火","https://tips.translation.bible/tip_verse/2chr-2119/"],["The Met · Open Access，公有領域圖像 CC0","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.chrPot=["chronicles2-rim.jpg","塞浦路斯青銅大鍋的口沿和提耳｜青銅時代晚期，約主前 1300–1050 年。順着外圈看，兩邊的弧形提耳還在，鍋身呢？","The Met · 74.51.5685 · The Cesnola Collection, Purchased by subscription, 1874–76 · CC0","https://www.metmuseum.org/art/collection/search/244563"]
registerStudyExtras([
 ["sharepot","分食的鍋",[10831],"chrPot","歷代志下 35:13–15","2CH/35","不用離開崗位的人",
  "隔着兩節，一頭是「速速地送」，另一頭卻有人可以留在原地。誰在趕？誰不用走？",
  "約西亞守逾越節，利未人要做兩種烹調。第 13 節兩次用 בשׁל（bšl，烹煮），怎樣知道哪一次是烤？第一次跟着「用火」，說的是逾越節的羔羊。第二次列出一連三種器皿，鍋裏煮的是其他聖物。緊接着，和修本說「速速地送給眾百姓」。這個「送」很有動感。וַיָּרִיצוּ（wayyārîṣû）來自 רוץ（rûṣ，跑），用的是使役式，像是讓東西跑起來。原文沒說送去時連鍋也端走。到了第 15 節，守門的人不用離開崗位，原因也寫出來了。他們的弟兄已為他們預備。",
  "從第 14 節的「然後」讀到「直到晚上」。在利未人終於為自己預備的那一刻，還有哪一群人要由他們照顧？再看看「為」字後面的人，試將這頓飯的先後次序讀出來。",
  "經文列出三種器具，末一種在中文標準譯本、和修本和新譯本分別譯作罐子、釜和煎盤。小圖只畫其中的一口鍋。提耳和口沿借自年代早得多的塞浦路斯殘件，鍋身的弧度、顏色和熱氣由畫者補上。單憑殘件不能知道耶路撒冷的利未人用哪一款鍋。",
  [["中文標準譯本 · 代下 35","https://www.bible.com/zh-TW/bible/312/2CH.35.CSBT"],["和合本修訂版．神版 · 代下 35","https://www.bible.com/zh-TW/bible/2625/2CH.35.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 代下 35","https://www.bible.com/zh-TW/bible/40/2CH.35.CNV"],["Bible Hub · 35:13 原文與詞形","https://biblehub.com/text/2_chronicles/35-13.htm"],["Bible Hub · 35:15 原文與詞形","https://biblehub.com/text/2_chronicles/35-15.htm"],["BDB · בשׁל，烹煮","https://biblehub.com/hebrew/1310.htm"],["BDB · רוץ，跑、急送","https://biblehub.com/hebrew/7323.htm"],["Bible Hub · 35:13 註釋對讀","https://biblehub.com/commentaries/2_chronicles/35-13.htm"],["The Met · 74.51.5685","https://www.metmuseum.org/art/collection/search/244563"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.seasoncat="一隻銀底深灰斑點的埃及貓，穿金邊深綠背心，雙爪抱住開花的杏枝，仰頭微笑，尾巴有深色環紋。"
exhibits.jerAlmond=["jeremiah-almond.jpg","扁桃（杏仁樹）植物圖版｜左邊的枝條有花和花蕾，右邊的一枝卻有綠葉和果實。遮住其中一邊，你會靠甚麼認出它？","Franz Eugen Köhler · Köhler’s Medizinal-Pflanzen · 1897 · Wikimedia Commons · 公有領域，縮圖轉存","https://commons.wikimedia.org/wiki/File:Prunus_dulcis_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-250.jpg"]
registerStudyExtras([
 ["seasoncat","候時旅伴",[10833,10840],"jerAlmond","耶利米書 1:5–12","JER/1","四次說到「知道」",
  "耶利米說自己不知道，百姓也不知道。誰肯把這句話說出口？",
  "試把第 1 章的兩句話跟第 8 章的一行詩排在一起。先是上主說「我尚未將你造在母腹中，就已認識你」，耶利米答「我不知道怎麼說」。再聽詩句的頭尾。鸛鳥「知道自己的季節」，百姓卻「不知道耶和華的法則」。四處都用了 ידע（yādaʿ，認識、知道）。留意最後一次，說「不知道」的是誰？那是上主對百姓的評語。到了下一節，我們才聽見這班人怎樣形容自己。他們說自己有智慧，還有耶和華的律法。倒是那個坦白說自己不知道的年輕人，聽見上主問他看見甚麼，就答得出是一根杏樹枝。",
  "再試着從「我的話」找到「耶和華的話」。第 1 章 9 節放進先知口中的「我的話」是複數 דְבָרַי（ḏəḇāray）。第 12 節上主看守的「我的話」是單數 דְּבָרִי（dəḇārî）。到第 8 章 9 節，背棄的「話」也是單數。對照讀，誰把話放進人的口中，誰卻把話推開？",
  "和修本的「杏樹」指結杏仁的扁桃。經文只說一根枝，沒有說耶利米看見花。插畫參考植物圖版加上花朵，讓銀底斑點埃及貓仰頭等候飛鳥。品種和金邊背心是創作，花也不能用來推算先知所處的季節。鳥兒「守候」用 שׁמר（šāmar），跟杏樹諧音的「看守」才是 שׁקד（šāqaḏ）。",
  [["中文標準譯本 · 耶 1","https://www.bible.com/zh-TW/bible/312/JER.1.CSBT"],["和合本修訂版．神版 · 耶 1","https://www.bible.com/zh-TW/bible/2625/JER.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 耶 1","https://www.bible.com/zh-TW/bible/40/JER.1.CNV"],["中文標準譯本 · 耶 8","https://www.bible.com/zh-TW/bible/312/JER.8.CSBT"],["和合本修訂版．神版 · 耶 8","https://www.bible.com/zh-TW/bible/2625/JER.8.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 耶 8","https://www.bible.com/zh-TW/bible/40/JER.8.CNV"],["Bible Hub · 1:5 原文與詞形","https://biblehub.com/text/jeremiah/1-5.htm"],["Bible Hub · 1:6 原文與詞形","https://biblehub.com/text/jeremiah/1-6.htm"],["Bible Hub · 1:9 原文與詞形","https://biblehub.com/text/jeremiah/1-9.htm"],["Bible Hub · 1:11 原文與詞形","https://biblehub.com/text/jeremiah/1-11.htm"],["Bible Hub · 1:12 原文與詞形","https://biblehub.com/text/jeremiah/1-12.htm"],["Bible Hub · 8:7 原文與詞形","https://biblehub.com/text/jeremiah/8-7.htm"],["Bible Hub · 8:9 原文與詞形","https://biblehub.com/text/jeremiah/8-9.htm"],["BDB · דבר，話","https://biblehub.com/hebrew/1697.htm"],["BDB · מאס，棄絕","https://biblehub.com/hebrew/3988.htm"],["BDB · ידע，認識、知道","https://biblehub.com/hebrew/3045.htm"],["BDB · שׁקד，杏樹","https://biblehub.com/hebrew/8247.htm"],["BDB · שׁקד，看守","https://biblehub.com/hebrew/8245.htm"],["BDB · שׁמר，留心時令","https://biblehub.com/hebrew/8104.htm"],["Bible Hub · 8:7 註釋對讀","https://biblehub.com/commentaries/jeremiah/8-7.htm"],["Köhler · Prunus dulcis，圖版和解說","https://commons.wikimedia.org/wiki/File:Prunus_dulcis_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-250.jpg"]]]
])
exhibits.jerCistern=["jeremiah-cistern.jpg","馬薩達蓄水池內部｜抬頭看光線照進來的地方，再沿着池壁向下看。池裏的水要從外面引進來。","Rachel Lyra Hospodar · Masada cistern · 2007 · Wikimedia Commons · CC BY 2.0 · 等比縮小、重新壓縮","https://commons.wikimedia.org/wiki/File:Masada_cistern_%28425812100%29.jpg"]
registerStudyExtras([
 ["splitcistern","裂開的水池",[10834,10846],"jerCistern","耶利米書 2:13","JER/2","泉源前後的名字",
  "把兩處「活水的泉源」抄下來。若按希伯來文的次序，哪一次要到最後一個字，才讀出泉源的名字？",
  "兩節都保留一串相同的字，עָזְבוּ מְקוֹר מַיִם חַיִּים（ʿāzəḇû məqôr mayim ḥayyîm），「他們離棄了活水的泉源」。第 2 章把受詞「我」放到這串字前面。上主親自說，百姓離棄的就是我。第 17 章已經沒有提起破裂的水池，卻讓我們再聽見這串字，讀到「活水」之後才添上「耶和華」。三個中譯本都把這個名字移到泉源前面。原來這一句最後念到的，跟全節開頭向以色列的盼望呼喊的，正是同一位。",
  "回到第 2 章。中文標準譯本的「水窖」，和修本的「水池」，都要有人鑿出來。試把「為自己」三個字也念出聲。花力氣為自己鑿了池，最後卻連哪一件事也辦不到？再把第 17 章 13 節末接着第 14 節讀，聽聽那個名字。",
  "照片用馬薩達的蓄水設施作比較。當地有引水道在雨季把水送入蓄水池，並非耶利米指名的地方。小圖想像把地層切開，借岩壁畫出池身，添上裂縫和漏出的水滴。照片沒有用來證明池子漏水。",
  [["中文標準譯本 · 耶 2","https://www.bible.com/zh-TW/bible/312/JER.2.CSBT"],["和合本修訂版．神版 · 耶 2","https://www.bible.com/zh-TW/bible/2625/JER.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 耶 2","https://www.bible.com/zh-TW/bible/40/JER.2.CNV"],["中文標準譯本 · 耶 17","https://www.bible.com/zh-TW/bible/312/JER.17.CSBT"],["和合本修訂版．神版 · 耶 17","https://www.bible.com/zh-TW/bible/2625/JER.17.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 耶 17","https://www.bible.com/zh-TW/bible/40/JER.17.CNV"],["Bible Hub · 2:13 原文與詞形","https://biblehub.com/text/jeremiah/2-13.htm"],["Bible Hub · 17:13 原文與詞形","https://biblehub.com/text/jeremiah/17-13.htm"],["BDB · מָקוֹר，泉源","https://biblehub.com/hebrew/4726.htm"],["BDB · בֹּאר，水池","https://biblehub.com/hebrew/877.htm"],["BDB · עזב，離棄","https://biblehub.com/hebrew/5800.htm"],["Bible Hub · 2:13 註釋對讀","https://biblehub.com/commentaries/jeremiah/2-13.htm"],["Bible Hub · 17:13 註釋對讀","https://biblehub.com/commentaries/jeremiah/17-13.htm"],["以色列自然與公園管理局 · 馬薩達引水和蓄水系統","https://en.parks.org.il/trip/journey-through-history-at-masada/"],["Rachel Lyra Hospodar · 原圖及授權","https://commons.wikimedia.org/wiki/File:Masada_cistern_%28425812100%29.jpg"],["CC BY 2.0 · 授權連結","https://creativecommons.org/licenses/by/2.0/"]]]
])
exhibits.jerBottle=["jeremiah-lachish-bottle.jpg","拉吉出土的雙耳陶瓶｜鐵器時代第二期，約主前八世紀末至七世紀，高 14 厘米。看瓶口、頸部和兩邊的耳，再看小圖分開的幾片。","The Met · 34.126.34 · Gift of Harris D. and H. Dunscombe Colt, 1934 · CC0","https://www.metmuseum.org/art/collection/search/323144"]
registerStudyExtras([
 ["shardflask","打碎的瓶",[10847,10848],"jerBottle","耶利米書 19:10–15","JER/19","三次打碎，接着誰挨打？",
  "瓶要在誰的眼前打碎？下一章一開始，巴施戶珥是親眼看見碎瓶的人嗎？",
  "在第 19 章 10、11 節，把「打碎」讀三次。先是「你要」打碎瓶，接着是「我要」打碎這民和這城，最後是「人」打碎陶匠的器皿。三次都是 שׁבר（šāḇar），主語從第二人稱到第一人稱，再換成泛指的第三人稱。頭一次還指明了觀眾，就是跟先知同去的人。後來，耶利米已從陀斐特回來，在殿院向眾百姓說話。巴施戶珥聽見預言，經文卻沒有說他也在谷中看見打碎瓶子的一幕。",
  "沿着「聽」讀過分章的地方。百姓硬着頸項「不聽」，總管卻「聽見」了。同一個 שׁמע（šāmaʿ），他聽後做甚麼？和修說「打」，中文標準譯本說「讓人打」。這裏換了動詞，וַיַּכֶּה（wayyakkeh，擊打）。無論有沒有假手於人，這位總管要為誰身上的傷負責？",
  "第 19 章 1 節的器物，和修譯「瓷瓶」，中文標準譯本作「瓦罐」，新譯本作「瓦瓶」。原文說陶匠的陶器，不能由中文的「瓷」字判定燒製技術。插畫借了拉吉陶瓶的雙耳和短頸，顏色、斷口和碎片數目都是想像。館藏那件仍能看見完整輪廓。",
  [["中文標準譯本 · 耶 18","https://www.bible.com/zh-TW/bible/312/JER.18.CSBT"],["和合本修訂版．神版 · 耶 18","https://www.bible.com/zh-TW/bible/2625/JER.18.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 耶 18","https://www.bible.com/zh-TW/bible/40/JER.18.CNV"],["中文標準譯本 · 耶 19","https://www.bible.com/zh-TW/bible/312/JER.19.CSBT"],["和合本修訂版．神版 · 耶 19","https://www.bible.com/zh-TW/bible/2625/JER.19.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 耶 19","https://www.bible.com/zh-TW/bible/40/JER.19.CNV"],["中文標準譯本 · 耶 20","https://www.bible.com/zh-TW/bible/312/JER.20.CSBT"],["和合本修訂版．神版 · 耶 20","https://www.bible.com/zh-TW/bible/2625/JER.20.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 耶 20","https://www.bible.com/zh-TW/bible/40/JER.20.CNV"],["Bible Hub · 18:4 原文與詞形","https://biblehub.com/text/jeremiah/18-4.htm"],["Bible Hub · 19:1 原文與詞形","https://biblehub.com/text/jeremiah/19-1.htm"],["Bible Hub · 19:10 原文與詞形","https://biblehub.com/text/jeremiah/19-10.htm"],["Bible Hub · 19:11 原文與詞形","https://biblehub.com/text/jeremiah/19-11.htm"],["Bible Hub · 19:14 原文與詞形","https://biblehub.com/text/jeremiah/19-14.htm"],["Bible Hub · 19:15 原文與詞形","https://biblehub.com/text/jeremiah/19-15.htm"],["Bible Hub · 20:1 原文與詞形","https://biblehub.com/text/jeremiah/20-1.htm"],["Bible Hub · 20:2 原文與詞形","https://biblehub.com/text/jeremiah/20-2.htm"],["BDB · בַּקְבֻּק，瓶","https://biblehub.com/hebrew/1228.htm"],["BDB · חֶרֶשׂ，陶器","https://biblehub.com/hebrew/2789.htm"],["BDB · שׁבר，打碎","https://biblehub.com/hebrew/7665.htm"],["BDB · שׁמע，聽見與聽從","https://biblehub.com/hebrew/8085.htm"],["BDB · נכה，擊打","https://biblehub.com/hebrew/5221.htm"],["Bible Hub · 19:1 註釋對讀","https://biblehub.com/commentaries/jeremiah/19-1.htm"],["Bible Hub · 20:2 註釋對讀","https://biblehub.com/commentaries/jeremiah/20-2.htm"],["The Met · 34.126.34","https://www.metmuseum.org/art/collection/search/323144"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.psTower=["psalms6-city-tower.jpg","耶路撒冷，大衛塔｜Auguste Salzmann，1854 年，紙底片鹽紙相片。站在相機的位置，只看得見城牆的一邊。要繞過哪個轉角，才數得清？","The Met · 2005.100.373.69 · Gilman Collection, Gift of The Howard Gilman Foundation, 2005 · CC0","https://www.metmuseum.org/art/collection/search/286968"]
registerStudyExtras([
 ["citytower","繞城數城樓",[10857,10859],"psTower","詩篇 48:9–13","PSA/48","誰要動身看這座城？",
  "兩首詩都說到神的右手，也都請人走一趟。哪一趟路是請神走的？",
  "詩篇 48 篇，會眾在殿中想念神的慈愛，說祂的右手滿了公義。接着「你們」要出發，繞着錫安走，數點城樓，回來才有話傳給後代。第 74 篇第 3 節換了一個方向。舉步的邀請是向「你」一位發出的。詩人求神親自走到聖所被毀的地方。到了第 11 節，同樣稱為「你的右手」（יְמִינֶךָ，yəmîneḵā），這次竟像收回去了。",
  "重讀詩 48:10–13 和 74:3、9–11。第一群人要把看過的事說給誰聽？第二群人看不見自己的標幟，連哪個關乎將來的問題也無人能答？詩 48 的詩題在希伯來文另佔一節，這裏的第 10 節是原文第 11 節。",
  "方樓和牆身的高低參考相中輪廓。頂部缺口、拱門位置和樹叢是畫者安排。詩句叫人數城樓，沒有交代數目。十九世紀的照片也無法還原詩人所見的錫安。",
  [["中文標準譯本 · 詩 48","https://www.bible.com/zh-TW/bible/312/PSA.48.CSBT"],["和合本修訂版．神版 · 詩 48","https://www.bible.com/zh-TW/bible/2625/PSA.48.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 詩 48","https://www.bible.com/zh-TW/bible/40/PSA.48.CNV"],["中文標準譯本 · 詩 74","https://www.bible.com/zh-TW/bible/312/PSA.74.CSBT"],["和合本修訂版．神版 · 詩 74","https://www.bible.com/zh-TW/bible/2625/PSA.74.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 詩 74","https://www.bible.com/zh-TW/bible/40/PSA.74.CNV"],["OSHB · 詩 48:11、13–14，74:3、11，按希伯來文節號","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ps.xml"],["BDB · יָמִין，右手","https://biblehub.com/hebrew/3225.htm"],["BDB · פַּעַם，腳步","https://biblehub.com/hebrew/6471.htm"],["BDB · שׁוב，使退回","https://biblehub.com/hebrew/7725.htm"],["A. F. Kirkpatrick · Psalm 48:9–14，從殿中到城外","https://biblehub.com/commentaries/cambridge/psalms/48.htm"],["A. F. Kirkpatrick · Psalm 74:3、11，求主舉步、伸手","https://biblehub.com/commentaries/cambridge/psalms/74.htm"],["The Met · 2005.100.373.69","https://www.metmuseum.org/art/collection/search/286968"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.jerDeed=["jeremiah-sealed-case.jpg","蓋有三個滾印的泥套｜約主前二十至十九世紀，古亞述商人聚居時期。看看覆在外層的印紋，裏面原有一塊記錄裁決的泥版。","The Met · 66.245.19b · Gift of Mr. and Mrs. J. J. Klejman, 1966 · CC0","https://www.metmuseum.org/art/collection/search/328899"]
registerStudyExtras([
 ["baruchdeed","封緘和敞開的買契",[10869,10872],"jerDeed","耶利米書 32:10–15","JER/32","兩次交給巴錄",
  "把兩次「交給巴錄」的句子讀到句號。哪一次交出去的時候，還有許多話未寫上去？",
  "耶利米書 32:12 和 36:32 都用 נָתַן（nāṯan，交給）這個動詞。第一處，契上已經有人簽了字，還有一群人親眼看着交收。第二處，耶利米交出另一卷，巴錄接過才把先前燒去的話逐一寫下，末了還加上許多相仿的話。兩次都是交給巴錄，交託他的工作卻很不同。",
  "重讀 36:14。官長說「拿在手裏」，接着是巴錄「手拿書卷」（和修）。再讀第 21 節，這次是誰去取卷？最後回到第 32 節。若按王的在位次序，約雅敬年間重寫的卷和西底家年間的買契，哪件事較早發生？",
  "看封緘的作用，可參考這件年代早得多的泥套。館藏是裁決文書的外套，跟亞拿突買契的內容、地點都有別。兩張一開一捲方便辨認，紙色、繫帶和封印的樣子都是想像。",
  [["中文標準譯本 · 耶 32","https://www.bible.com/zh-TW/bible/312/JER.32.CSBT"],["和合本修訂版．神版 · 耶 32","https://www.bible.com/zh-TW/bible/2625/JER.32.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 耶 32","https://www.bible.com/zh-TW/bible/40/JER.32.CNV"],["中文標準譯本 · 耶 36","https://www.bible.com/zh-TW/bible/312/JER.36.CSBT"],["和合本修訂版．神版 · 耶 36","https://www.bible.com/zh-TW/bible/2625/JER.36.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 耶 36","https://www.bible.com/zh-TW/bible/40/JER.36.CNV"],["OSHB · 耶 32:10–14，36:14、21、32，交付和接收","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Jer.xml"],["BDB · נתן，交給","https://biblehub.com/hebrew/5414.htm"],["BDB · יָד，手","https://biblehub.com/hebrew/3027.htm"],["A. W. Streane · Jeremiah 32:10–14，買契與封緘","https://biblehub.com/commentaries/cambridge/jeremiah/32.htm"],["A. W. Streane · Jeremiah 36:14、20–23、32，書卷的去向","https://biblehub.com/commentaries/cambridge/jeremiah/36.htm"],["The Met · 66.245.19b","https://www.metmuseum.org/art/collection/search/328899"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.lamMill=["lamentations-grinding.jpg","磨穀的僕人｜埃及古王國第五王朝後半，約主前 2420–2323 年，彩繪石灰石。留意頭、肩和身體的角度。單看這件殘像，能看出手裏拿着甚麼嗎？","The Met · 1979.403 · Purchase, Lila Acheson Wallace Gift, 1979 · CC0","https://www.metmuseum.org/art/collection/search/552233"]
registerStudyExtras([
 ["grainstone","磨石和穀粒",[10891,10892],"lamMill","耶利米哀歌 4:4","LAM/4","少了哪一種聲音？",
  "哀歌第五首有兩行接連寫「年輕人」。第一行寫他們現在做甚麼，第二行呢？",
  "哀 5:13、14 用的都是 בַּחוּרִים（baḥûrîm）。和修說年輕人扛磨石，中文標準譯本和新譯本都說到推磨。原句把「磨」和「負擔」放在一起，兩種讀法都聽得見那份辛苦。下一行又出現年輕人，這回提到他們不再奏樂。再讀一遍，說到城門口的老人時，這兩次「年輕人」剛好把他們夾在中間。",
  "從 4:4 走到 5:4、9、13–14，餅、柴和糧食，各人要付甚麼代價？第 4 節讀到柴要付錢，到第 13 節，還要記起誰為了木柴而跌倒。",
  "館方從造像辨認出磨穀的工作，照片裏看不見完整的磨。小圖取和修的「磨石」，畫成石板、手石和幾顆穀粒，形狀是想像。埃及雕像不作猶大器物的樣本。",
  [["中文標準譯本 · 哀 4","https://www.bible.com/zh-TW/bible/312/LAM.4.CSBT"],["和合本修訂版．神版 · 哀 4","https://www.bible.com/zh-TW/bible/2625/LAM.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 哀 4","https://www.bible.com/zh-TW/bible/40/LAM.4.CNV"],["中文標準譯本 · 哀 5","https://www.bible.com/zh-TW/bible/312/LAM.5.CSBT"],["和合本修訂版．神版 · 哀 5","https://www.bible.com/zh-TW/bible/2625/LAM.5.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 哀 5","https://www.bible.com/zh-TW/bible/40/LAM.5.CNV"],["OSHB · 哀 4:4，5:4、9、13–14","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Lam.xml"],["BDB · טְחוֹן，限看 Brown-Driver-Briggs 條文","https://biblehub.com/hebrew/2911.htm"],["BDB · בָּחוּר，年輕人","https://biblehub.com/hebrew/970.htm"],["BDB · עֵץ，木、柴","https://biblehub.com/hebrew/6086.htm"],["Ellicott’s Commentary 等 · 哀 5:13，負磨或做磨穀的苦工","https://biblehub.com/commentaries/lamentations/5-13.htm"],["The Met · 1979.403","https://www.metmuseum.org/art/collection/search/552233"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.crossroadcat="白底黑橙三色的短尾貓，穿金邊藍綠短衣，揹着米白包袱，仰頭邁步，一爪向後伸。"
exhibits.obaFlight=["obadiah-eagle.jpg","展翅的鷹｜法國 Antoine-Louis Barye，約 1833–34 年塑模，約 1875 年前鑄造。先看爪下的石頭，再看停在半空的雙翼。","The Met · 43.140 · Gift of Otto P. Schwarzschild, 1943 · CC0","https://www.metmuseum.org/art/collection/search/199389"]
registerStudyExtras([
 ["crossroadcat","岔路旅伴",[10891,10894],"obaFlight","耶利米哀歌 4:18–21","LAM/4","同一隻鷹，兩個方向",
  "站在山路上往上望，兩卷書都提到鷹。哪一句拿鷹來比追兵的速度？哪一句借鷹說到以東住得多高？",
  "先聽哀歌裏逃跑的人說「我們」。追趕他們的比空中的鷹還快，山上和曠野都不安全。換到俄巴底亞書，神向自以為住得高的以東說「你」。即使高到能在星宿中搭窩，仍會被拉下來。兩處都用 נֶשֶׁר（nešer）這個詞，一處比較速度，另一處比較高度。哀歌第 19 節沒有指名追兵就是以東人。",
  "從哀 4:19 讀到 21 節。以東的名字在哪裏才出現？再讀俄 1:3–4、14。先知從高處望到岔路口，以東若站在那裏，擋住的是誰的去路？",
  "三色短尾貓的短衣、包袱和伸爪是想像，讓人從趕路者的位置看山路。銅鷹是後世雕塑，可幫助觀察展翅的姿勢，不能據此判定詩中的鳥種。",
  [["中文標準譯本 · 哀 4","https://www.bible.com/zh-TW/bible/312/LAM.4.CSBT"],["和合本修訂版．神版 · 哀 4","https://www.bible.com/zh-TW/bible/2625/LAM.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 哀 4","https://www.bible.com/zh-TW/bible/40/LAM.4.CNV"],["中文標準譯本 · 俄 1","https://www.bible.com/zh-TW/bible/312/OBA.1.CSBT"],["和合本修訂版．神版 · 俄 1","https://www.bible.com/zh-TW/bible/2625/OBA.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 俄 1","https://www.bible.com/zh-TW/bible/40/OBA.1.CNV"],["OSHB · 哀 4:18–21，追趕者和鷹","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Lam.xml"],["OSHB · 俄 1:3–4、14，鷹與岔路","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Obad.xml"],["BDB · נֶשֶׁר，鷹類","https://biblehub.com/hebrew/5404.htm"],["BDB · פֶּרֶק，岔路口","https://biblehub.com/hebrew/6563.htm"],["T. T. Perowne · Obadiah 4、14，鷹巢與逃脫的人","https://biblehub.com/commentaries/cambridge/obadiah/1.htm"],["The Met · 43.140","https://www.metmuseum.org/art/collection/search/199389"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.ezBrick=["ezekiel-brick.jpg","有銘文的磚｜約主前二十世紀，陶質，帶釉。留意大片平面中間一小塊有字的地方。這件磚比以西結的時代早得多，留下的是字，經文吩咐先知在磚上留下的是一座城。","The Met · 41.160.188 · Bequest of W. Gedney Beatty, 1941 · CC0","https://www.metmuseum.org/art/collection/search/323756"]
registerStudyExtras([
 ["brickcity","磚上的城",[10898,10904],"ezBrick","以西結書 4:1–3","EZK/4","手先在牆的哪一邊？",
  "在磚上畫一座城，接着要站在圍城的人那一邊，還是出城的人那一邊？到第十二章再看一次。",
  "第 4 章的 חָקַק（ḥāqaq）有刻劃的意思，和修說「畫」，中文標準譯本和新譯本都說「刻」。耶路撒冷小得可以擺在面前，以西結卻要在它四圍放置攻城的器具。第 12 章換成 חָתַר（ḥāṯar），挖通。先知的手真的要在牆上開一個洞，好把東西帶出去。這一次，人看見的是一個被迫離開家園的人。",
  "第 4 章把磚擺在誰面前？第 12 章挖牆又是在誰眼前？讀到 12:12，找出哪一個人到了天黑還要蒙住臉。",
  "平面和土色參考展品。城樓、門洞、刻畫的工具和線條由畫者想像。第 12 章沒有說挖開的牆是用這種磚砌成的。",
  [["中文標準譯本 · 結 4","https://www.bible.com/zh-TW/bible/312/EZK.4.CSBT"],["和合本修訂版．神版 · 結 4","https://www.bible.com/zh-TW/bible/2625/EZK.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 結 4","https://www.bible.com/zh-TW/bible/40/EZK.4.CNV"],["中文標準譯本 · 結 12","https://www.bible.com/zh-TW/bible/312/EZK.12.CSBT"],["和合本修訂版．神版 · 結 12","https://www.bible.com/zh-TW/bible/2625/EZK.12.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 結 12","https://www.bible.com/zh-TW/bible/40/EZK.12.CNV"],["OSHB · 結 4:1、12:5–7","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ezek.xml"],["BDB · חקק，刻畫","https://biblehub.com/hebrew/2710.htm"],["BDB · חתר，挖掘","https://biblehub.com/hebrew/2864.htm"],["Davidson · 結 4:1–3","https://biblehub.com/commentaries/cambridge/ezekiel/4.htm"],["Davidson · 結 12:3–12","https://biblehub.com/commentaries/cambridge/ezekiel/12.htm"],["The Met · 41.160.188","https://www.metmuseum.org/art/collection/search/323756"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.danWriting=["daniel-written-weight.jpg","帶銘文的長石法碼｜巴比倫，約主前九至八世紀，重 165 克。細看石上刻字的位置。這件較早的實物讓我們把「讀字」和「稱重」放在一起想，不能用它替牆上的任何一個詞折算重量。","The Met · 74.51.4426 · The Cesnola Collection, Purchased by subscription, 1874–76 · CC0","https://www.metmuseum.org/art/collection/search/321504"]
registerStudyExtras([
 ["wallwords","牆上的字跡",[10921],"danWriting","但以理書 5:22–28","DAN/5","秤上放了誰？",
  "先把第 26、27、28 節各讀一遍。每句提到王的時候，後面是否都跟着「國」字？",
  "按 Driver 介紹的一種讀法，牆上的字聽來像在報重量，開頭的 מְנֵא（mənēʾ）可以指一種法碼的分量。但以理講解時，第一句說神數算「你國的年日」，最後一句說「你的國」要分裂。夾在中間的那一句，放到天平上秤的卻是「你」。伯沙撒聽見的，還有對他本人的評語。",
  "遮住第 25 節，從第 22 節找起。還沒有讀出牆上的字以前，但以理已經說出王怎樣看自己了嗎？把「不謙卑自己」和「自高」連起來讀。",
  "粉刷過的牆見 5:5。插畫用兩行現代方體字寫出 5:25 的輔音，排法和牆色都是想像。前面的法碼參考照片，是幫助讀者想起第 27 節的提示，經文沒有說宴會中有這件東西。",
  [["中文標準譯本 · 但 5","https://www.bible.com/zh-TW/bible/312/DAN.5.CSBT"],["和合本修訂版．神版 · 但 5","https://www.bible.com/zh-TW/bible/2625/DAN.5.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 但 5","https://www.bible.com/zh-TW/bible/40/DAN.5.CNV"],["OSHB · 但 5:5、22–28，亞蘭文","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Dan.xml"],["BDB · מְנֵא，重量單位","https://biblehub.com/hebrew/4484.htm"],["S. R. Driver · 但 5:25–28，法碼名稱及諧音","https://biblehub.com/commentaries/cambridge/daniel/5.htm"],["The Met · 74.51.4426","https://www.metmuseum.org/art/collection/search/321504"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.windowcat="灰耳尖白色長毛貓，穿金邊酒紅短袍，靠着木窗跪下，合起前爪，閉眼禱告。"
exhibits.danWindow=["daniel-ivory-window.jpg","窗與隼頭翼獸象牙飾板｜亞述，約主前八至七世紀。上格可以看到層層窗框和欄杆。這是家具裝飾，沒有描繪但以理。下格的隼頭翼獸屬古代圖像，與禱告對象無關。","The Met · 61.197.7 · Rogers Fund, 1961 · CC0","https://www.metmuseum.org/art/collection/search/325350"]
registerStudyExtras([
 ["windowcat","臨窗旅伴",[10917,10922],"danWindow","但以理書 1:8–14","DAN/1","王能規定人向誰求嗎？",
  "一個少年向太監長提出請求，後來同一個人竟因向神祈求被告。兩回的決定，各在甚麼地方作出？",
  "第一章的希伯來文把「立志」寫成放在心上。決定了，還要向眼前的人開口，先找太監長，後來再向管理他們的人提出試驗。第六章有一道禁令，規定人三十天內只能向王求。但以理照常回家，窗戶向着耶路撒冷開着。在王的禁令生效期間，他仍然在神面前跪下。",
  "把 1:8 的「懇求」讀到句尾，再讀 6:7、10。若只留意他求了甚麼，會漏聽第 10 節裏哪一個跟「禱告」並排的動詞？",
  "窗的方向和跪下的動作見 6:10。借長毛貓閉眼合爪，陪我們停在一天三次的禱告前。酒紅袍、金邊和木窗造型均屬插畫想像，沒有照搬象牙板的圖案。",
  [["中文標準譯本 · 但 1","https://www.bible.com/zh-TW/bible/312/DAN.1.CSBT"],["和合本修訂版．神版 · 但 1","https://www.bible.com/zh-TW/bible/2625/DAN.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 但 1","https://www.bible.com/zh-TW/bible/40/DAN.1.CNV"],["中文標準譯本 · 但 6","https://www.bible.com/zh-TW/bible/312/DAN.6.CSBT"],["和合本修訂版．神版 · 但 6","https://www.bible.com/zh-TW/bible/2625/DAN.6.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 但 6","https://www.bible.com/zh-TW/bible/40/DAN.6.CNV"],["OSHB · 但 1:8 和 6:11，後者即和修 6:10","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Dan.xml"],["BDB · שׂים，放置","https://biblehub.com/hebrew/7760.htm"],["BDB · 亞蘭文 יְדָא，稱謝","https://biblehub.com/hebrew/3029.htm"],["S. R. Driver · 但 1:8，膳食與請求","https://biblehub.com/commentaries/cambridge/daniel/1.htm"],["S. R. Driver · 但 6:10，開着的窗與平日的禱告","https://biblehub.com/commentaries/cambridge/daniel/6.htm"],["The Met · 61.197.7","https://www.metmuseum.org/art/collection/search/325350"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.watchcat="肉桂色大耳虎斑貓，白嘴邊，穿湖水藍短衣、繫金黃圍巾，一爪搭在城牆上，一爪舉起，豎耳向遠處張望。"
exhibits.ezLookout=["ezekiel-watch-wall.jpg","耶路撒冷，聖殿區東面遠景｜Auguste Salzmann，1854 年，紙底片鹽紙相片。站在牆外看過去，試想從牆的另一邊可以看見甚麼。照片比先知晚了二千多年，牆上也沒有拍到經文裏的守望者。","The Met · 2005.100.373.12 · Gilman Collection, Gift of The Howard Gilman Foundation, 2005 · CC0","https://www.metmuseum.org/art/collection/search/286912"]
registerStudyExtras([
 ["watchcat","守望旅伴",[10897,10936],"ezLookout","以西結書 3:16–21","EZK/3","是誰挑選守望者？",
  "先找第 33 章裏兩次立守望者的話。同一個職分，誰有權選人？",
  "比喻裏，那地的百姓從自己中間選一個人。他見刀劍臨到，就要吹角。到了 33:7，百姓成了要受警戒的人。這一回，是神立以西結。把 3:17 跟 33:7 並排，兩次都用 צֹפֶה（ṣōp̄eh，守望者），兩次接着都吩咐這個看守的人，先聽神口中的話。",
  "讀 33:3–6，把「看見」和「聽見」分給不同的人。到第 7 節，先知要用耳朵做的，跟百姓聽角聲有甚麼分別？",
  "貓咪豎起耳朵，伸爪提醒身邊的人。城牆取意於遠望的需要，石塊形狀、服色和站位都是想像。經文沒有指定先知站在哪道牆上。",
  [["中文標準譯本 · 結 3","https://www.bible.com/zh-TW/bible/312/EZK.3.CSBT"],["和合本修訂版．神版 · 結 3","https://www.bible.com/zh-TW/bible/2625/EZK.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 結 3","https://www.bible.com/zh-TW/bible/40/EZK.3.CNV"],["中文標準譯本 · 結 33","https://www.bible.com/zh-TW/bible/312/EZK.33.CSBT"],["和合本修訂版．神版 · 結 33","https://www.bible.com/zh-TW/bible/2625/EZK.33.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 結 33","https://www.bible.com/zh-TW/bible/40/EZK.33.CNV"],["OSHB · 結 3:17、33:2–7，聽與警戒","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ezek.xml"],["BDB · צפה，察看、守望","https://biblehub.com/hebrew/6822.htm"],["BDB · זהר，警戒，結 3:17 和 33:7","https://biblehub.com/hebrew/2094.htm"],["Davidson · 結 3:16–21，守望者的責任","https://biblehub.com/commentaries/cambridge/ezekiel/3.htm"],["Davidson · 結 33:1–9，比喻與應用","https://biblehub.com/commentaries/cambridge/ezekiel/33.htm"],["The Met · 2005.100.373.12","https://www.metmuseum.org/art/collection/search/286912"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.ezMeasure=["ezekiel-measure.jpg","量尺殘片｜埃及，約主前 1300–1080 年，燧石。仔細看邊緣短線怎樣分隔。這段石尺只餘 4.6 厘米，不能拿來校準異象裏的肘長。","The Met · 41.160.102 · Bequest of W. Gedney Beatty, 1941 · CC0","https://www.metmuseum.org/art/collection/search/551184"]
registerStudyExtras([
 ["reedline","量竿與繩",[10941,10947],"ezMeasure","以西結書 40:3–5","EZK/40","兩次拿在手裏的繩",
  "把第 40 章的兩件工具分開，哪一件先用？量到河水時，又看見哪一件？",
  "40:3 的 פְּתִיל（pəṯîl）是繩，旁邊還寫出材料是麻。先派上用場的卻是六肘長的蘆葦竿，量出一道牆的厚度和高度各是一竿。到 47:3，那人拿着 קַו（qaw），這次直接叫它量繩，沒有再說用甚麼做成。兩次手裏都有繩，我們不能斷定這是同一條。",
  "試用手指比出一肘再加一掌。用這樣的長度量牆，跟站到河裏量深淺，哪一次數字一直相同，人的感受卻一直在變？",
  "竿身分六段，提醒讀者每肘還加一掌。麻繩盤法、顏色和水滴屬插畫想像，照片只幫我們認出刻度，插畫不按實物比例。",
  [["中文標準譯本 · 結 40","https://www.bible.com/zh-TW/bible/312/EZK.40.CSBT"],["和合本修訂版．神版 · 結 40","https://www.bible.com/zh-TW/bible/2625/EZK.40.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 結 40","https://www.bible.com/zh-TW/bible/40/EZK.40.CNV"],["中文標準譯本 · 結 47","https://www.bible.com/zh-TW/bible/312/EZK.47.CSBT"],["和合本修訂版．神版 · 結 47","https://www.bible.com/zh-TW/bible/2625/EZK.47.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 結 47","https://www.bible.com/zh-TW/bible/40/EZK.47.CNV"],["OSHB · 結 40:3–5、47:3–5","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ezek.xml"],["BDB · פְּתִיל，線、繩","https://biblehub.com/hebrew/6616.htm"],["BDB · קַו，量繩","https://biblehub.com/hebrew/6957.htm"],["Davidson · 結 40:3–5，繩與竿","https://biblehub.com/commentaries/cambridge/ezekiel/40.htm"],["Davidson · 結 47:3–5，四次丈量","https://biblehub.com/commentaries/cambridge/ezekiel/47.htm"],["The Met · 41.160.102","https://www.metmuseum.org/art/collection/search/551184"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.cradlecat="暖棕色緬甸貓穿橙紅長衣，雙爪攏起薄荷綠條紋背巾，懷裏睡着一隻白色小貓。"
exhibits.isaCarry=["isaiah-embrace.jpg","抱着幼兒的坐姿女像｜塞浦路斯，約主前 600–480 年，陶製。留意成人的手臂如何承托孩子。這是另一地方的塑像，只借抱姿來讀比喻，不能據此辨認兩人的身分。","The Met · 74.51.1716 · The Cesnola Collection, Purchased by subscription, 1874–76 · CC0","https://www.metmuseum.org/art/collection/search/241271"]
registerStudyExtras([
 ["cradlecat","懷抱旅伴",[10950,30956],"isaCarry","以賽亞書 40:10–11","ISA/40","抱在懷裏的是誰？",
  "第 40 章裏，同一個牧人怎樣照顧兩種步速的羊？到第 46 章，被抱起的又有多大年紀？",
  "牧人把羔羊抱起來，卻慢慢領着哺乳的母羊走。說他「要抱」的 יִשָּׂא（yiśśāʾ），到了 46:4 變成 אֶשָּׂא（ʾeśśāʾ），是上主親口說「我要背」。這回聽話的是雅各家。從母腹到白髮，一個民族走過的漫長歲月，濃縮在一個人逐漸老去的身體裏。",
  "再讀 40:10。那裏的膀臂有甚麼權力？到了下一節，哪一隻羊會感受到那膀臂的力量？",
  "小貓蜷在胸前，取意於羔羊被抱起的姿勢。背巾、衣服及小貓睡着的神情都是想像。",
  [["中文標準譯本 · 賽 40","https://www.bible.com/zh-TW/bible/312/ISA.40.CSBT"],["和合本修訂版．神版 · 賽 40","https://www.bible.com/zh-TW/bible/2625/ISA.40.RCUV"],["新譯本 · 賽 40","https://www.bible.com/zh-TW/bible/40/ISA.40.CNV"],["中文標準譯本 · 賽 46","https://www.bible.com/zh-TW/bible/312/ISA.46.CSBT"],["和合本修訂版．神版 · 賽 46","https://www.bible.com/zh-TW/bible/2625/ISA.46.RCUV"],["新譯本 · 賽 46","https://www.bible.com/zh-TW/bible/40/ISA.46.CNV"],["OSHB · 賽 40:11、46:3–4","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Isa.xml"],["BDB · נשא，提起、背負","https://biblehub.com/hebrew/5375.htm"],["J. Skinner · 賽 40:10–11，牧人","https://biblehub.com/commentaries/cambridge/isaiah/40.htm"],["J. Skinner · 賽 46:3–4，從出生到老年","https://biblehub.com/commentaries/cambridge/isaiah/46.htm"],["The Met · 74.51.1716","https://www.metmuseum.org/art/collection/search/241271"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.isaArrow=["ezekiel-ironarrow.jpg","鐵箭鏃｜尼姆魯德，約主前 612 年。鏃是箭的尖端。詩句把箭藏在袋中，照片則只保留箭頭，無法告訴我們箭袋的形狀。","The Met · 58.31.39 · Rogers Fund, 1958 · CC0","https://www.metmuseum.org/art/collection/search/324776"]
registerStudyExtras([
 ["hiddenarrow","箭袋",[10959],"isaArrow","以賽亞書 49:1–4","ISA/49","這支箭射出去了嗎？",
  "把第 2 節的兩個「藏」圈起來。先說藏在哪裏，再看藏起來的是誰。",
  "第一句有 הֶחְבִּיאָנִי（heḥbîʾānî），第二句用 הִסְתִּירָנִי（histîrānî）。兩個動詞都可譯為「他把我藏起來」。前句用手的蔭庇，後句用箭袋。快刀比喻僕人的口，磨利的箭卻指僕人自己。詩句停在箭還藏着的一刻，聽眾已在第 1 節聽見僕人開口呼喚海島。",
  "再讀第 4 節。僕人怎樣估量已經付出的力氣？他把工作的評價交給誰？",
  "露出的箭羽讓人看得見袋裏有箭。箭數、羽色、袋身紋樣和材料都屬插畫想像。",
  [["中文標準譯本 · 賽 49","https://www.bible.com/zh-TW/bible/312/ISA.49.CSBT"],["和合本修訂版．神版 · 賽 49","https://www.bible.com/zh-TW/bible/2625/ISA.49.RCUV"],["新譯本 · 賽 49","https://www.bible.com/zh-TW/bible/40/ISA.49.CNV"],["OSHB · 賽 49:1–3","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Isa.xml"],["BDB · חבא，使隱藏","https://biblehub.com/hebrew/2244.htm"],["BDB · סתר，隱藏","https://biblehub.com/hebrew/5641.htm"],["J. Skinner · 賽 49:2，兩幅比喻","https://biblehub.com/commentaries/cambridge/isaiah/49.htm"],["The Met · 58.31.39","https://www.metmuseum.org/art/collection/search/324776"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.psSwallow=["psalms-swallow.jpg","燕子浮雕｜埃及，主前 400–30 年，石灰岩。沿着長翼看到分叉的尾端。這件作品沒有畫出鳥巢，也不能證明耶路撒冷聖所內有甚麼品種的鳥。","The Met · 07.228.9 · Rogers Fund, 1907 · CC0","https://www.metmuseum.org/art/collection/search/544124"]
registerStudyExtras([
 ["swallownest","燕巢",[30969],"psSwallow","詩篇 84:1–4","PSA/84","一個窩，幾代鳥？",
  "一句話提到兩隻鳥，怎樣知道還有更多小鳥在場？",
  "第一行的 צִפּוֹר（ṣippôr）可泛指雀鳥，和修譯作麻雀。牠找到的是 בַיִת（bayiṯ），一個家。接着是燕子，為自己找着 קֵן（qēn），一個窩。詩人再多說了幾個字，提到牠安放的幼鳥。下一行看見「祢的殿」，原文用的又是第一隻鳥找到的那個「家」字。",
  "把第 3 節的「家」接到第 4 節的「殿」。若能在那裏長久住下來，人會不住地做甚麼？",
  "巢裏露出兩隻雛鳥，讓人看見一個家要安頓的下一代。幼鳥的數目、顏色和築巢材料是插畫想像。",
  [["中文標準譯本 · 詩 84","https://www.bible.com/zh-TW/bible/312/PSA.84.CSBT"],["和合本修訂版．神版 · 詩 84","https://www.bible.com/zh-TW/bible/2625/PSA.84.RCUV"],["新譯本 · 詩 84","https://www.bible.com/zh-TW/bible/40/PSA.84.CNV"],["OSHB · 詩 84:3，希伯來文第 4 節","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ps.xml"],["BDB · צפור，雀鳥","https://biblehub.com/hebrew/6833.htm"],["BDB · דרור，燕子","https://biblehub.com/hebrew/1866.htm"],["BDB · קן，巢","https://biblehub.com/hebrew/7064.htm"],["A. F. Kirkpatrick · 詩 84:3–4，幼鳥與祭壇","https://biblehub.com/commentaries/cambridge/psalms/84.htm"],["The Met · 07.228.9","https://www.metmuseum.org/art/collection/search/544124"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.clapcat="奶油色虎斑重點色貓穿紫色短袍、斜繫藍綠披帶，仰頭歡唱，雙爪拍掌，腳旁有兩朵水花。"
exhibits.psClaps=["psalms-hands.jpg","成對拍板｜埃及，約主前 1900–1640 年，河馬牙雕。留心掌形和伸出的手指，兩件相對可敲擊打拍。這是埃及的樂器，詩 98:8 寫的是水，沒有說人用這種拍板。","The Met · 22.1.143a, b · Rogers Fund and Edward S. Harkness Gift, 1922 · CC0","https://www.metmuseum.org/art/collection/search/546840"]
registerStudyExtras([
 ["clapcat","拍掌旅伴",[10967,10974,10975],"psClaps","詩篇 98:4–9","PSA/98","同一句號召，唱了兩次",
  "先讀詩 98:4 的前半句，再讀詩 100:1。和修的「全地」和「普天下」，是兩個不同的地方嗎？",
  "這兩處連用詞和先後次序都相同。הָרִיעוּ לַיהוָה כָּל־הָאָרֶץ（hārîʿû laYHWH kol-hāʾāreṣ），「全地啊，要向耶和華歡呼！」在詩 81:1，這個「要歡呼」向着雅各的神發出。到詩 98，海和地也有聲音，連奔流的水也拍起掌來。再唱一次同一句話，詩 100 接着就請全地進門。",
  "讀詩 100:2–4，找出兩次邀請人進來的話。第一次走到誰的面前，第二次又走進哪些地方？",
  "貓咪照着水的動作拍掌。水花和披帶是想像，身旁沒有添加樂器，讓人留意詩裏是誰在拍掌。",
  [["中文標準譯本 · 詩 81","https://www.bible.com/zh-TW/bible/312/PSA.81.CSBT"],["和合本修訂版．神版 · 詩 81","https://www.bible.com/zh-TW/bible/2625/PSA.81.RCUV"],["新譯本 · 詩 81","https://www.bible.com/zh-TW/bible/40/PSA.81.CNV"],["中文標準譯本 · 詩 98","https://www.bible.com/zh-TW/bible/312/PSA.98.CSBT"],["和合本修訂版．神版 · 詩 98","https://www.bible.com/zh-TW/bible/2625/PSA.98.RCUV"],["新譯本 · 詩 98","https://www.bible.com/zh-TW/bible/40/PSA.98.CNV"],["中文標準譯本 · 詩 100","https://www.bible.com/zh-TW/bible/312/PSA.100.CSBT"],["和合本修訂版．神版 · 詩 100","https://www.bible.com/zh-TW/bible/2625/PSA.100.RCUV"],["新譯本 · 詩 100","https://www.bible.com/zh-TW/bible/40/PSA.100.CNV"],["OSHB · 詩 81:1、98:4、8、100:1","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ps.xml"],["BDB · רוע，發出歡呼","https://biblehub.com/hebrew/7321.htm"],["Kirkpatrick · 詩 98:4–9，全地與拍掌","https://biblehub.com/commentaries/cambridge/psalms/98.htm"],["Kirkpatrick · 詩 100:1，重現詩 98:4","https://biblehub.com/commentaries/cambridge/psalms/100.htm"],["The Met · 22.1.143a, b","https://www.metmuseum.org/art/collection/search/546840"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.isaFoot=["isaiah-lowstool.jpg","矮凳｜埃及，約主前 1981–1802 年，木及植物材料。四角的短腳撐着低低的框架。館方稱它為矮凳，只借外形對照高度，不能斷言它曾用來承托雙腳。","The Met · 12.182.57 · Rogers Fund, 1912 · CC0","https://www.metmuseum.org/art/collection/search/544253"]
registerStudyExtras([
 ["earthstool","腳凳",[10986],"isaFoot","以賽亞書 66:1–2","ISA/66","腳下的地方有多大？",
  "先用手比出一張座椅和腳凳的距離，然後把「天」和「地」放回去。這雙腳可以放在哪裏？",
  "הֲדֹם רַגְלָי（hăḏōm raḡlāy）是「我雙腳的凳子」。這一行把整個大地放在王的腳下。下一行連問兩次 אֵי־זֶה（ʾê-zeh），「哪一個？」先問人能造哪一所房子，接着問哪一處才是祂安歇的地方。第 2 節忽然有了「這一個」。這次，祂指着的是人。",
  "回到第 20 節，找出這一章稍後仍要進入耶和華殿的人。開頭的問句會讓你怎樣想像這次回來？",
  "插畫把凳面畫低，配上一圈青色木條。高度和花紋屬於想像。詩句沒有為我們留下家具圖樣。",
  [["中文標準譯本 · 賽 66","https://www.bible.com/zh-TW/bible/312/ISA.66.CSBT"],["和合本修訂版．神版 · 賽 66","https://www.bible.com/zh-TW/bible/2625/ISA.66.RCUV"],["新譯本 · 賽 66","https://www.bible.com/zh-TW/bible/40/ISA.66.CNV"],["OSHB · 賽 66:1–2、20","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Isa.xml"],["BDB · הֲדֹם，腳凳","https://biblehub.com/hebrew/1916.htm"],["J. Skinner · 賽 66:1–2，天地與殿宇","https://biblehub.com/commentaries/cambridge/isaiah/66.htm"],["The Met · 12.182.57","https://www.metmuseum.org/art/collection/search/544253"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.basincat="黑白燕尾服貓穿金邊藍綠外衣，兩隻白爪一起向前捧出一隻銀碗。"
exhibits.ezraTransfer=["ezra-silver-bowl.jpg","放射紋銀碗｜阿契美尼德時期，約主前五至四世紀。從中央沿着一條紋路看到碗沿，想想點收時可以怎樣辨別不同的器物。這件銀器沒有證據屬於耶路撒冷的殿。","The Met · 55.122.1 · Gift of The Kevorkian Foundation, 1955 · CC0","https://www.metmuseum.org/art/collection/search/324437"]
registerStudyExtras([
 ["basincat","交收旅伴",[10989,10994],"ezraTransfer","以斯拉記 1:7–11","EZR/1","數完了，還要放在哪裏？",
  "第 1 章點名誰收下器皿？到第 6 章的檔案裏，你還找得到這個人名嗎？",
  "第 1 章寫下米提利達和設巴薩的名字。וַיִּסְפְּרֵם（wayyispərēm）是「他數了它們」，一個詞就把經手的人和一批器皿連起來。第 6 章的亞蘭文檔案把焦點落在地方。第 3 節的 אֲתַר（ʾăṯar）是獻祭的地方，到第 5 節同一個字再出現，說明器皿也有自己的位置。",
  "重讀 6:3–5。把殿的尺寸、經費和器皿各圈一次。若只留下建築的尺寸，還能知道歸還器皿的用意嗎？",
  "雙爪捧起銀器，提醒人交收的動作。衣襟金邊、碗沿和貓咪的毛色都是插畫設計，沒有據此還原司庫的服飾。",
  [["中文標準譯本 · 拉 1","https://www.bible.com/zh-TW/bible/312/EZR.1.CSBT"],["和合本修訂版．神版 · 拉 1","https://www.bible.com/zh-TW/bible/2625/EZR.1.RCUV"],["新譯本 · 拉 1","https://www.bible.com/zh-TW/bible/40/EZR.1.CNV"],["中文標準譯本 · 拉 6","https://www.bible.com/zh-TW/bible/312/EZR.6.CSBT"],["和合本修訂版．神版 · 拉 6","https://www.bible.com/zh-TW/bible/2625/EZR.6.RCUV"],["新譯本 · 拉 6","https://www.bible.com/zh-TW/bible/40/EZR.6.CNV"],["OSHB · 拉 1:7–11 希伯來文、6:3–5 亞蘭文","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ezra.xml"],["BDB · ספר，數點","https://biblehub.com/hebrew/5608.htm"],["BDB · אֲתַר，地方，亞蘭文","https://biblehub.com/hebrew/870.htm"],["H. E. Ryle · 拉 1:8，司庫與設巴薩","https://biblehub.com/commentaries/cambridge/ezra/1.htm"],["H. E. Ryle · 拉 6:5，器皿的去處","https://biblehub.com/commentaries/cambridge/ezra/6.htm"],["The Met · 55.122.1","https://www.metmuseum.org/art/collection/search/324437"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.hagPouch=["haggai-leather-pouch.jpg","皮袋｜埃及，約主前 1550–1300 年。留意皮革的摺痕。這個袋子用來裝梳妝用具，比哈該的年代早得多，只供觀察材料，沒有證據說它曾用來裝工錢。","The Met · 12.182.7a · Rogers Fund, 1912 · CC0","https://www.metmuseum.org/art/collection/search/554327"]
registerStudyExtras([
 ["piercedpurse","破洞的錢袋",[10995],"hagPouch","哈該書 1:5–9","HAG/1","工錢已經領到手了，然後呢？",
  "讀第 6 節，順着撒種、吃、喝、穿衣的次序，試着猜一猜，輪到領工錢的人，會少了甚麼？",
  "這一句把「領工錢」連說兩次。讀到這裏，還不知道領得多還是少。跟着一個 אֶל（ʾel），「往……裏去」，帶我們看錢去了哪裏。צְרוֹר נָקוּב（ṣərôr nāqûḇ）是一個穿了洞的袋子。手裏明明有收穫，袋底卻留不住。",
  "再讀第 9 節，看百姓把收成帶到哪裏，又發生了甚麼事。先知在這裏點名責備的是甚麼？讀到別人的生活拮据時，我們有甚麼是無從知道的？",
  "插畫借用皮革的棕色。經文只說袋子有洞。繩結、洞的位置和掉出來的碎銀都由畫者想像，當日怎樣出糧並沒有寫明。",
  [["中文標準譯本 · 該 1","https://www.bible.com/zh-TW/bible/312/HAG.1.CSBT"],["和合本修訂版．神版 · 該 1","https://www.bible.com/zh-TW/bible/2625/HAG.1.RCUV"],["新譯本 · 該 1","https://www.bible.com/zh-TW/bible/40/HAG.1.CNV"],["OSHB · 該 1:5–9","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Hag.xml"],["BDB · צְרוֹר，袋子","https://biblehub.com/hebrew/6872.htm"],["BDB · נקב，穿孔","https://biblehub.com/hebrew/5344.htm"],["T. T. Perowne · 該 1:6，工錢和破袋","https://biblehub.com/commentaries/cambridge/haggai/1.htm"],["The Met · 12.182.7a","https://www.metmuseum.org/art/collection/search/554327"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.ezraBronze=["ezra-bronze-bowl.jpg","青銅碗｜西亞，阿契美尼德時期，約主前五世紀。試沿着碗身看凸起的弧線怎樣接住光。這是同一時期金屬工藝的例子，無從把它認作清單上的任何一件。","The Met · 37.140 · Gift of Walter Hauser, 1937 · CC0","https://www.metmuseum.org/art/collection/search/323580"]
registerStudyExtras([
 ["bronzepair","兩件銅器",[10998],"ezraBronze","以斯拉記 8:26–27","EZR/8","清單唸到最後，金變成了甚麼？",
  "第 27 節先說二十個，再說兩個。哪一組有價碼？試找出這一節開頭和結尾的兩個「金」字。",
  "第一個「金」說明碗用甚麼製成。第二個藏在 חֲמוּדֹת כַּזָּהָב（ḥămûḏōṯ kazzāhāḇ）裏，意思是「像金子一樣珍貴」。那兩件器皿很光亮，材料卻是銅。「像」字讓我們知道人多麼看重它們，仍沒有告訴我們兩件合共值多少。",
  "到了 33–34 節，接收的人要逐件核對甚麼？假如你是交收的人，要怎樣把兩件銅器和二十個金碗分開記下？",
  "經文說明數目、材質和光澤，沒有交代兩件的形狀。插畫借館藏淺碗的輪廓，讓亮光落在碗沿。實際器形可能各不相同。",
  [["中文標準譯本 · 拉 8","https://www.bible.com/zh-TW/bible/312/EZR.8.CSBT"],["和合本修訂版．神版 · 拉 8","https://www.bible.com/zh-TW/bible/2625/EZR.8.RCUV"],["新譯本 · 拉 8","https://www.bible.com/zh-TW/bible/40/EZR.8.CNV"],["OSHB · 拉 8:26–27、33–34","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ezra.xml"],["BDB · צהב，發亮","https://biblehub.com/hebrew/6668.htm"],["BDB · חֲמוּדֹת，珍貴的東西","https://biblehub.com/hebrew/2532.htm"],["H. E. Ryle · 拉 8:27，銅器與金的比較","https://biblehub.com/commentaries/cambridge/ezra/8.htm"],["The Met · 37.140","https://www.metmuseum.org/art/collection/search/323580"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.cordcat="藍灰色短毛貓披着芥黃短斗篷，爪中一卷紅繩垂到地上。"
exhibits.zeLine=["zechariah-cord.jpg","建築用的捲軸和繩｜埃及，約主前 2124–1504 年。留意木軸中間反覆繞上的麻繩。只借這件年代較早的工具認識收繩的方法，不能據此重畫先知看見的量繩。","The Met · 22.3.72 · Rogers Fund and Edward S. Harkness Gift, 1922 · CC0","https://www.metmuseum.org/art/collection/search/544315"]
registerStudyExtras([
 ["cordcat","量繩旅伴",[11003,11009],"zeLine","撒迦利亞書 2:1–5","ZEC/2","兩隻手裏各拿着甚麼？",
  "第二章有人拿着繩。第八章也有人拿着東西。試着只看兩隻手，猜一猜他們各要在城裏做甚麼。",
  "兩處都有 בְיָדוֹ（ḇəyāḏô），「在他手裏」。第一個人帶着繩去看城有多寬、多長。後來手拿枴杖的人坐下來了。這時候，先知還讓我們看見男孩和女孩在哪裏玩。一座城能讓人安坐，也能讓孩子玩耍。這份寬敞，用繩量得出來嗎？",
  "重讀 2:4、8:5，把兩節裏住得下的人和牲畜、滿了整個廣場的孩子放在一起看。先知怎樣形容一座有人居住的城？",
  "披肩和繩子的顏色是插畫設計。繩子收成一卷，讓我們想起第二章的量繩。異象沒有交代它的長度。",
  [["中文標準譯本 · 亞 2","https://www.bible.com/zh-TW/bible/312/ZEC.2.CSBT"],["和合本修訂版．神版 · 亞 2","https://www.bible.com/zh-TW/bible/2625/ZEC.2.RCUV"],["新譯本 · 亞 2","https://www.bible.com/zh-TW/bible/40/ZEC.2.CNV"],["中文標準譯本 · 亞 8","https://www.bible.com/zh-TW/bible/312/ZEC.8.CSBT"],["和合本修訂版．神版 · 亞 8","https://www.bible.com/zh-TW/bible/2625/ZEC.8.RCUV"],["新譯本 · 亞 8","https://www.bible.com/zh-TW/bible/40/ZEC.8.CNV"],["OSHB · 亞 2:5–9、8:4–5，按希伯來文分章","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Zech.xml"],["BDB · חֶבֶל，繩","https://biblehub.com/hebrew/2256.htm"],["T. T. Perowne · 亞 2:1–5，量城","https://biblehub.com/commentaries/cambridge/zechariah/2.htm"],["T. T. Perowne · 亞 8:4–5，街上的老幼","https://biblehub.com/commentaries/cambridge/zechariah/8.htm"],["The Met · 22.3.72","https://www.metmuseum.org/art/collection/search/544315"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.zeStaves=["zechariah-staff.jpg","木杖｜埃及，約主前 2030–1640 年。先看完整的長度，再想像它從中折斷。這件木杖來自另一年代和地方，無法告訴我們兩根杖用甚麼木材造成。","The Met · 19.3.37 · Rogers Fund, 1919 · CC0","https://www.metmuseum.org/art/collection/search/545599"]
registerStudyExtras([
 ["staffpair","折斷的兩根杖",[11012],"zeStaves","撒迦利亞書 11:7–14","ZEC/11","兩聲折斷，中間聽見甚麼？",
  "先把第 10 和 14 節接起來讀。然後把中間三節放回去，留意牧人等誰來作決定。",
  "兩次都是 וָאֶגְדַּע（wāʾeḡdaʿ），「我就折斷」。恩惠折斷，牧人提到與萬民所立的約。聯合折斷，說的是猶大和以色列之間的手足之情。兩次動作之間，牧人請人衡量他的工作值多少，他們便秤出三十塊銀錢。",
  "第 11 節有人認出這是耶和華的話。到了第 12 節，牧人給對方哪兩個選擇？敘事有沒有逐一交代是誰稱出工價的？",
  "黃和綠兩種色帶讓人辨認哪兩截原屬一根。色帶和斷口的形狀都是畫者的構思。經文為兩杖起了名字，沒有說上面刻了字。",
  [["中文標準譯本 · 亞 11","https://www.bible.com/zh-TW/bible/312/ZEC.11.CSBT"],["和合本修訂版．神版 · 亞 11","https://www.bible.com/zh-TW/bible/2625/ZEC.11.RCUV"],["新譯本 · 亞 11","https://www.bible.com/zh-TW/bible/40/ZEC.11.CNV"],["OSHB · 亞 11:7–14","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Zech.xml"],["T. T. Perowne · 亞 11:7、10–14，兩杖與工價","https://biblehub.com/commentaries/cambridge/zechariah/11.htm"],["The Met · 19.3.37","https://www.metmuseum.org/art/collection/search/545599"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.estTip=["esther-audience.jpg","真蒂萊斯基《以斯帖在亞哈隨魯面前》｜約 1620 年代，油畫。王后在畫中向後倒下。手帳所讀希伯來文本在這裏記下她走近王。這幅畫讓我們比較兩種講故事的方式，不能用來考證波斯朝服或金杖的樣式。","The Met · 69.281 · Gift of Elinor Dorrance Ingersoll, 1969 · CC0","https://www.metmuseum.org/art/collection/search/436453"]
registerStudyExtras([
 ["sceptretip","金杖",[11021],"estTip","以斯帖記 5:1–2","EST/5","金杖有沒有換手？",
  "把杖橫放在王和以斯帖中間。誰先有動作？下一個人要走到哪裏才碰得到它？",
  "同一節第一次說 שַׁרְבִיט הַזָּהָב（šarḇîṭ hazzāhāḇ），「金杖」，還說明在王的手裏。第二次卻把目光收窄到 רֹאשׁ הַשַּׁרְבִיט（rōʾš haššarḇîṭ），「杖頭」。王伸出杖。以斯帖走近，摸到杖頭。敘事在這裏停了一下，沒有說王把杖交給她。",
  "再讀第 1 節，記下殿門在誰面前。到了第 2 節，第一個縮短兩人距離的動作，是哪一個？",
  "金色取自經文。插畫放大杖頭，用花瓣和藍綠色的環標出觸碰的位置，裝飾屬於想像。",
  [["中文標準譯本 · 斯 5","https://www.bible.com/zh-TW/bible/312/EST.5.CSBT"],["和合本修訂版．神版 · 斯 5","https://www.bible.com/zh-TW/bible/2625/EST.5.RCUV"],["新譯本 · 斯 5","https://www.bible.com/zh-TW/bible/40/EST.5.CNV"],["OSHB · 斯 5:1–2","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Esth.xml"],["A. W. Streane · 斯 5:2，伸杖和觸杖","https://biblehub.com/commentaries/cambridge/esther/5.htm"],["The Met · 69.281","https://www.metmuseum.org/art/collection/search/436453"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.feastcat="深棕橘斑的長毛玳瑁貓穿珊瑚紅滾邊的米白短袍，雙爪捧出一籃食物。"
exhibits.estServe=["esther-feast.jpg","送上食物和飲料的兩名侍從｜波斯波利斯，約主前 358–338 年，石灰岩浮雕。留意兩人前後排列的身影。出自較晚的波斯宮廷環境，只供想像宴席中的侍應，沒有描繪以斯帖或普珥節。","The Met · 34.158 · Harris Brisbane Dick Fund, 1934 · CC0","https://www.metmuseum.org/art/collection/search/323178"]
registerStudyExtras([
 ["feastcat","分送旅伴",[11017,11025],"estServe","以斯帖記 1:3–8","EST/1","一桌飯可以送到多遠？",
  "看浮雕裏送食物的人，一起往哪裏走？再看第九章，這次送東西的人要走向誰？",
  "開卷和第九章都用 מִשְׁתֶּה（mišteh），「筵席」。頭一章王擺宴席，把人召到自己面前。第九章過節的人把一份份食物從家中送出去。第 19 節說一個人送給同伴。第 22 節再說一次，後面還加了一群收禮的人。",
  "找出多寫的那群人。若只在能夠互相回禮的朋友之間分送，會讀漏末了哪一句？",
  "以斯帖記沒有說要用哪種容器送禮。食籃的蓋子和短袍上的小花都是想像，讓我們記得送禮的人也可以出現在王宮以外。",
  [["中文標準譯本 · 斯 1","https://www.bible.com/zh-TW/bible/312/EST.1.CSBT"],["和合本修訂版．神版 · 斯 1","https://www.bible.com/zh-TW/bible/2625/EST.1.RCUV"],["新譯本 · 斯 1","https://www.bible.com/zh-TW/bible/40/EST.1.CNV"],["中文標準譯本 · 斯 9","https://www.bible.com/zh-TW/bible/312/EST.9.CSBT"],["和合本修訂版．神版 · 斯 9","https://www.bible.com/zh-TW/bible/2625/EST.9.RCUV"],["新譯本 · 斯 9","https://www.bible.com/zh-TW/bible/40/EST.9.CNV"],["OSHB · 斯 1:3–8、9:19、22","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Esth.xml"],["A. W. Streane · 斯 1:3–8，筵席和賓客","https://biblehub.com/commentaries/cambridge/esther/1.htm"],["A. W. Streane · 斯 9:19、22，分送食物","https://biblehub.com/commentaries/cambridge/esther/9.htm"],["The Met · 34.158","https://www.metmuseum.org/art/collection/search/323178"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.psRoof=["psalm-harvest.jpg","成熟的大麥｜埃及阿瑪爾納，約主前 1347–1330 年，石灰岩浮雕。看看沉甸甸的穗子怎樣彎下來。用這一幅有收成的圖畫反觀詩人所願的落空。詩中屋頂上的草沒有指明是大麥。","The Met · 1985.328.24 · Gift of Norbert Schimmel, 1985 · CC0","https://www.metmuseum.org/art/collection/search/544065"]
registerStudyExtras([
 ["roofsprout","房頂上的草",[31033],"psRoof","詩篇 129:6–8","PSA/129","誰還未來得及開口？",
  "把三節當作三幅圖。第一幅在屋頂，第二幅只畫一雙手。到最後一幅，試着加一個人進去。",
  "詩人盼望恨惡錫安的人像草一般枯乾。說到這裏，圖畫還沒完。第 7 節有 מִלֵּא（millēʾ），「填滿」。草連一把也湊不足，哪裏還能抱滿懷？第 8 節又寫出一整句過路人給收割者的祝福，偏偏在前面加了「也不說」。連這一聲招呼都沒有機會響起。",
  "從第 3 節回頭讀。先前有人拿別人的背來犁田。現在詩人願哪一種耕作沒有收成？",
  "插畫只留幾根捲曲的草葉。屋頂的色彩和形狀是想像。詩人沒有交代是哪種草。",
  [["中文標準譯本 · 詩 129","https://www.bible.com/zh-TW/bible/312/PSA.129.CSBT"],["和合本修訂版．神版 · 詩 129","https://www.bible.com/zh-TW/bible/2625/PSA.129.RCUV"],["新譯本 · 詩 129","https://www.bible.com/zh-TW/bible/40/PSA.129.CNV"],["OSHB · 詩 129:6–8","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ps.xml"],["A. F. Kirkpatrick · 詩 129:6–8，收割和祝福","https://biblehub.com/commentaries/cambridge/psalms/129.htm"],["The Met · 1985.328.24","https://www.metmuseum.org/art/collection/search/544065"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.stepscat="橙白虎斑貓穿綠色短袍，一腳踏上石級，舉起一隻前爪。"
exhibits.psStair=["psalm-steps.jpg","耶路撒冷糞廠門附近的石級｜奧古斯特・薩爾茲曼，1854 年攝。留意鑿在岩石上的踏步。照片讓人想像行路時的高低起伏，無從據以確認詩人的路線。","The Met · 2005.100.373.57 · Gilman Collection, Gift of The Howard Gilman Foundation, 2005 · CC0","https://www.metmuseum.org/art/collection/search/286956"]
registerStudyExtras([
 ["stepscat","登階旅伴",[31027,31035],"psStair","詩篇 121:1–2","PSA/121","抬頭提問的人，後來聽見甚麼？",
  "讀到「造天地的」先停一停。用手指按着這幾個字，翻到十五首上行之詩的最後一行。",
  "兩處希伯來文都以 עֹשֵׂה שָׁמַיִם וָאָרֶץ（ʿōśēh šāmayim wāʾāreṣ），「造天地的」，收住一句話。詩 121 的人舉目望山，說我的幫助從耶和華來。到詩 134，耳邊響起一句向人說的祝福。那位從錫安賜福的，正是起初舉目時所仰望的那一位。",
  "詩 121:1–2 和 134:3 都說「從」。哪一處回答誰能幫助我？哪一處又提到地方？",
  "石級取意於「上行」。貓的衣着和動作是想像。詩題沒有指定每首詩要在哪一級唱。",
  [["中文標準譯本 · 詩 121","https://www.bible.com/zh-TW/bible/312/PSA.121.CSBT"],["和合本修訂版．神版 · 詩 121","https://www.bible.com/zh-TW/bible/2625/PSA.121.RCUV"],["新譯本 · 詩 121","https://www.bible.com/zh-TW/bible/40/PSA.121.CNV"],["中文標準譯本 · 詩 134","https://www.bible.com/zh-TW/bible/312/PSA.134.CSBT"],["和合本修訂版．神版 · 詩 134","https://www.bible.com/zh-TW/bible/2625/PSA.134.RCUV"],["新譯本 · 詩 134","https://www.bible.com/zh-TW/bible/40/PSA.134.CNV"],["OSHB · 詩 121:2、134:3","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ps.xml"],["A. F. Kirkpatrick · 詩 121:1–2，幫助從哪裏來","https://biblehub.com/commentaries/cambridge/psalms/121.htm"],["A. F. Kirkpatrick · 詩 134:3，從錫安來的祝福","https://biblehub.com/commentaries/cambridge/psalms/134.htm"],["The Met · 2005.100.373.57","https://www.metmuseum.org/art/collection/search/286956"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.masoncat="棕色豹紋貓穿着靛藍圍裙，低頭用兩隻前爪把石塊放進牆上的缺口。"
exhibits.nePost=["nehemiah-stone.jpg","耶路撒冷聖殿區東面外牆｜奧古斯特・薩爾茲曼，1854 年攝。由遠處看石牆和上方的建築，想想一個地名能指向多長的一段。照片中所見的圍牆不能用來定位尼希米時代的馬門或祭司住宅。","The Met · 2005.100.373.13 · Gilman Collection, Gift of The Howard Gilman Foundation, 2005 · CC0","https://www.metmuseum.org/art/collection/search/286913"]
registerStudyExtras([
 ["masoncat","修牆旅伴",[11040,11044],"nePost","尼希米記 3:28","NEH/3","石頭放下了，人還在哪裏？",
  "盯着馬門以上的那一段城牆。若要在圖上畫出祭司工作的地方，你還得知道他們哪一件事？",
  "兩節末尾都有 נֶגֶד בֵּיתוֹ（neḡeḏ bêṯô），「在自己房屋的對面」。和修在一處說「對面」，另一處說「前面」。第三章祭司各在自家對面修造。到了第七章，城門已安上門扇，再出現這個位置時，經文說到的是居民站崗。",
  "把兩節各讀一次，每次讀到「自己房屋」就停下來。誰在那裏？要做甚麼？哪一處沒有說到要拿起工具？",
  "圍裙和斑紋屬於旅伴造型。經文沒有給石塊定下這個大小，也沒有說全城居民都住在城牆旁邊。",
  [["中文標準譯本 · 尼 3","https://www.bible.com/zh-TW/bible/312/NEH.3.CSBT"],["和合本修訂版．神版 · 尼 3","https://www.bible.com/zh-TW/bible/2625/NEH.3.RCUV"],["新譯本 · 尼 3","https://www.bible.com/zh-TW/bible/40/NEH.3.CNV"],["中文標準譯本 · 尼 7","https://www.bible.com/zh-TW/bible/312/NEH.7.CSBT"],["和合本修訂版．神版 · 尼 7","https://www.bible.com/zh-TW/bible/2625/NEH.7.RCUV"],["新譯本 · 尼 7","https://www.bible.com/zh-TW/bible/40/NEH.7.CNV"],["OSHB · 尼 3:28、7:3","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Neh.xml"],["H. E. Ryle · 尼 3:28，祭司修造之處","https://biblehub.com/commentaries/cambridge/nehemiah/3.htm"],["H. E. Ryle · 尼 7:3，守門和站崗","https://biblehub.com/commentaries/cambridge/nehemiah/7.htm"],["The Met · 2005.100.373.13","https://www.metmuseum.org/art/collection/search/286913"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.neStand=["nehemiah-wood.jpg","矮凳｜埃及，約主前 1981–1802 年。留意橫木如何接在四角的腳柱上。這是尺寸和年代都不同的木製器具，只供觀察支架。它不足以復原水門前的木臺。","The Met · 12.182.57 · Rogers Fund, 1912 · CC0","https://www.metmuseum.org/art/collection/search/544253"]
registerStudyExtras([
 ["readstage","宣讀律法的木臺",[11045],"neStand","尼希米記 8:3–5","NEH/8","從臺下看得見甚麼？",
  "讀一次只聽耳朵，讀第二次只留意眼睛。百姓何時聽到律法？又在甚麼動作發生時站起來？",
  "מִגְדַּל עֵץ（miḡdal ʿēṣ）直譯是「木塔」。這裏特意造了一座高臺。第 4 節記下站在以斯拉身邊的人。下一節寫他的位置高過眾人，讓人看得見他展開書卷。原先是臺上的人站着，現在站起來的是臺下的百姓。",
  "把第 3 節的「從清早到中午」和第 5 節的「一展開」放在一起。哪一句在概述整個上午？哪一句把我們帶回開始時的一刻？",
  "臺面的木板、接合和兩級踏步是想像，經文沒有列出尺寸。這座臺要容得下多人，與今日只擺一本書的講臺很不相同。",
  [["中文標準譯本 · 尼 8","https://www.bible.com/zh-TW/bible/312/NEH.8.CSBT"],["和合本修訂版．神版 · 尼 8","https://www.bible.com/zh-TW/bible/2625/NEH.8.RCUV"],["新譯本 · 尼 8","https://www.bible.com/zh-TW/bible/40/NEH.8.CNV"],["OSHB · 尼 8:3–5","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Neh.xml"],["H. E. Ryle · 尼 8:4–5，高臺和站立的百姓","https://biblehub.com/commentaries/cambridge/nehemiah/8.htm"],["The Met · 12.182.57","https://www.metmuseum.org/art/collection/search/544253"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.jlHorn=["joel-horn.jpg","猶太號角｜公羊角製，館方暫定為十八世紀。由細端看到呈弧形的寬端。這件樂器只能幫助想像角的形狀，與先知的年代相距甚遠。","The Met · 89.4.2899 · The Crosby Brown Collection of Musical Instruments, 1889 · CC0","https://www.metmuseum.org/art/collection/search/503949"]
registerStudyExtras([
 ["zionhorn","錫安的號角",[11053],"jlHorn","約珥書 2:1、15–17","JOL/2","隔了十四節，城裏又響起甚麼？",
  "先把第 1、15 節的開頭一起讀出來，聲音分岔的時候才停下來。",
  "兩次開頭連字序都相同。תִּקְעוּ שׁוֹפָר בְּצִיּוֹן（tiqʿû šôp̄ār bəṣiyyôn），「要在錫安吹角」。頭一次接着發警報，地上的居民要發顫。第二次接着宣告禁食和集會。剛才聽到警報的人，現在要到一起來。",
  "到第 16 節找找，年紀最小的聽眾可能還不懂警報是甚麼。誰要帶着他們來？祭司又要替誰開口？",
  "插畫的彎度和刻紋取意於較晚的角製號角。約珥書沒有交代兩次是誰吹的，或有沒有換一支角。",
  [["中文標準譯本 · 珥 2","https://www.bible.com/zh-TW/bible/312/JOL.2.CSBT"],["和合本修訂版．神版 · 珥 2","https://www.bible.com/zh-TW/bible/2625/JOL.2.RCUV"],["新譯本 · 珥 2","https://www.bible.com/zh-TW/bible/40/JOL.2.CNV"],["OSHB · 珥 2:1、15–17","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Joel.xml"],["S. R. Driver · 珥 2:1、15，號角的兩次用途","https://biblehub.com/commentaries/cambridge/joel/2.htm"],["The Met · 89.4.2899","https://www.metmuseum.org/art/collection/search/503949"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.tellcat="奶油色重點虎斑貓披綠斗篷，低頭跟繫着珊瑚紅領巾的小虎斑貓說話。"
exhibits.jlTell=["joel-story.jpg","兩名女子和一個孩子｜埃及，約主前 1981–1500 年。試從側面辨認三個不同高度的身影。這件作品可以幫我們留意同一畫面裏的大人和孩子，無法斷定他們的親屬關係或對話。","The Met · 22.2.35 · Rogers Fund, 1922 · CC0","https://www.metmuseum.org/art/collection/search/544225"]
registerStudyExtras([
 ["tellcat","傳述旅伴",[11052,11055],"jlTell","約珥書 1:2–3","JOL/1","小孩長大了，下一句由誰說？",
  "請一個人先讀「你們」，另一個人讀「子」。接着，剛才讀「子」的人要接過哪一個角色？",
  "聽見故事的孩子，接着要把故事傳給自己的孩子。第一章第 3 節末了那個接棒的人稱為 דּוֹר אַחֵר（dôr ʾaḥēr），「另一代」。到 3:20，「代」又出現，而且一連兩次。和修譯成「萬代」。原來書末也有目光投向那一代還沒有出生的人。",
  "再讀 1:3 和 3:20。前一句向聽眾託付哪一段記憶？後一句說到哪一座城仍會有人住下來？",
  "斗篷和紅領巾把兩代聽眾分開。貓的大小、衣物和相處的姿勢都是想像。",
  [["中文標準譯本 · 珥 1","https://www.bible.com/zh-TW/bible/312/JOL.1.CSBT"],["和合本修訂版．神版 · 珥 1","https://www.bible.com/zh-TW/bible/2625/JOL.1.RCUV"],["新譯本 · 珥 1","https://www.bible.com/zh-TW/bible/40/JOL.1.CNV"],["中文標準譯本 · 珥 3","https://www.bible.com/zh-TW/bible/312/JOL.3.CSBT"],["和合本修訂版．神版 · 珥 3","https://www.bible.com/zh-TW/bible/2625/JOL.3.RCUV"],["新譯本 · 珥 3","https://www.bible.com/zh-TW/bible/40/JOL.3.CNV"],["OSHB · 珥 1:3、4:20，希伯來文分章","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Joel.xml"],["S. R. Driver · 珥 1:2–3，親歷與轉述","https://biblehub.com/commentaries/cambridge/joel/1.htm"],["The Met · 22.2.35","https://www.metmuseum.org/art/collection/search/544225"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.mlSilver=["malachi-pot.jpg","熔煉用的陶坩堝｜埃及，主前十五世紀。從敞口一直看到漸窄的底部。這件器物僅供認識熔煉容器，未據之推斷瑪拉基時代的銀匠用了同一方法。","The Met · 25.3.96a · Rogers Fund, 1925 · CC0","https://www.metmuseum.org/art/collection/search/575526"]
registerStudyExtras([
 ["refinepot","熬煉的坩堝",[31059],"mlSilver","瑪拉基書 3:2–4","MAL/3","誰先坐下，誰才得以站立？",
  "把第 2 節的兩個問題和第 3 節開頭的動作連起來。站和坐的是同一群人嗎？",
  "坩堝是耐熱的容器，方便人熔煉金屬。比喻中先知卻沒有細寫器具。他先說火，接着寫 וְיָשַׁב（wəyāšaḇ），「他要坐下」。讀者終於看見一位正在做工的人。經文明說他要潔淨的是利未人，隨後又說到他們怎樣獻上供物。",
  "翻到第 4 節，留意耶和華悅納甚麼。若把火焰單獨抽出來解釋每一個人的苦難，會漏掉這段話要處理的哪件事？",
  "坩堝是為了表現金屬加工而加的圖像。先知沒有指定爐具和工序，也沒有描寫工匠從銀面看見自己的樣子。",
  [["中文標準譯本 · 瑪 3","https://www.bible.com/zh-TW/bible/312/MAL.3.CSBT"],["和合本修訂版．神版 · 瑪 3","https://www.bible.com/zh-TW/bible/2625/MAL.3.RCUV"],["新譯本 · 瑪 3","https://www.bible.com/zh-TW/bible/40/MAL.3.CNV"],["OSHB · 瑪 3:2–4","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Mal.xml"],["T. T. Perowne · 瑪 3:2–4，煉淨和獻供物","https://biblehub.com/commentaries/cambridge/malachi/3.htm"],["The Met · 25.3.96a","https://www.metmuseum.org/art/collection/search/575526"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.heedcat="銀白長毛貓有一隻深色耳朵，穿紫袍繫金腰帶，一爪抱卷，一爪放在耳旁。"
exhibits.mlListen=["malachi-record.jpg","書吏的調色板和筆｜埃及，主前 664–332 年。看長木板上的凹處和一旁細長的筆。只是筆具的對照，書卷沒有說紀念冊是用甚麼寫成的。","The Met · 14.1.393a–d · Rogers Fund, 1914 · CC0","https://www.metmuseum.org/art/collection/search/544302"]
registerStudyExtras([
 ["heedcat","聆聽旅伴",[31057,31059],"mlListen","瑪拉基書 1:6","MAL/1","說話的方向變了嗎？",
  "讀第一章，祭司的問題朝着誰？再翻第三章，這次有人在彼此說話，誰在聽？",
  "兩段都提到 שֵׁם（šēm），「名」。開頭祭司問自己怎樣藐視了神的名。到了 3:16，先知把耳朵轉向另一群人。經文沒有抄下他們說過的話，卻說耶和華側耳而聽，寫在冊上的人是敬畏祂、思念祂名的人。",
  "第 17 節再提一個兒子。第一章父親所等候的是甚麼？第三章父親要怎樣待這個兒子？",
  "卷子代表紀念冊。紫袍和腰帶都是插畫設計，貓咪的手勢提醒我們留意究竟是誰側耳在聽。",
  [["中文標準譯本 · 瑪 1","https://www.bible.com/zh-TW/bible/312/MAL.1.CSBT"],["和合本修訂版．神版 · 瑪 1","https://www.bible.com/zh-TW/bible/2625/MAL.1.RCUV"],["新譯本 · 瑪 1","https://www.bible.com/zh-TW/bible/40/MAL.1.CNV"],["中文標準譯本 · 瑪 3","https://www.bible.com/zh-TW/bible/312/MAL.3.CSBT"],["和合本修訂版．神版 · 瑪 3","https://www.bible.com/zh-TW/bible/2625/MAL.3.RCUV"],["新譯本 · 瑪 3","https://www.bible.com/zh-TW/bible/40/MAL.3.CNV"],["OSHB · 瑪 1:6、3:16–17","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Mal.xml"],["T. T. Perowne · 瑪 1:6，父與主","https://biblehub.com/commentaries/cambridge/malachi/1.htm"],["T. T. Perowne · 瑪 3:16，彼此談論與記念","https://biblehub.com/commentaries/cambridge/malachi/3.htm"],["The Met · 14.1.393a–d","https://www.metmuseum.org/art/collection/search/544302"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.psAngle=["psalm-angle.jpg","耶路撒冷聖殿區東北角的東面｜奧古斯特・薩爾茲曼，1854 年攝。看看牆身的邊線和幾層石塊。這只是一幅轉角照片，不能從牆上指認詩裏的石頭。","The Met · 2005.100.373.18 · Gilman Collection, Gift of The Howard Gilman Foundation, 2005 · CC0","https://www.metmuseum.org/art/collection/search/286918"]
registerStudyExtras([
 ["turnstone","房角的頭塊石頭",[11070],"psAngle","詩篇 118:22–23","PSA/118","哪一個人先看見石頭？",
  "想像把同一塊石頭畫兩次。第一次要畫匠人的手，第二次要畫觀看的人。兩幅圖的題字，你會各選哪個動詞？",
  "אֶבֶן（ʾeḇen），「石頭」，只在第 22 節開頭出現一次。末尾是 לְרֹאשׁ פִּנָּה（lərōʾš pinnāh），「作房角之首」。和修再寫一次「石頭」，讓人聽見兩個位置上都是同一塊。到第 23 節，觀看的人說出這個轉變從誰而來。",
  "先讀「匠人」，然後讀第 23 節的「我們」。兩邊對這塊石頭的看法相距多遠？經文有說匠人起初因甚麼丟棄它嗎？",
  "插畫把石塊畫在可見的轉角，用金色方便辨認。詩句沒有給出砌法，石塊放在基腳還是頂部仍有不同理解。",
  [["中文標準譯本 · 詩 118","https://www.bible.com/zh-TW/bible/312/PSA.118.CSBT"],["和合本修訂版．神版 · 詩 118","https://www.bible.com/zh-TW/bible/2625/PSA.118.RCUV"],["新譯本 · 詩 118","https://www.bible.com/zh-TW/bible/40/PSA.118.CNV"],["OSHB · 詩 118:19–24","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ps.xml"],["A. F. Kirkpatrick · 詩 118:22–23，房角的石頭","https://biblehub.com/commentaries/cambridge/psalms/118.htm"],["The Met · 2005.100.373.18","https://www.metmuseum.org/art/collection/search/286918"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.cupcat="深棕白襪貓披着有流蘇的金黃色肩巾，雙手舉起一隻雙耳陶杯。"
exhibits.psToast=["psalm-vow.jpg","雙耳銀杯｜羅馬，主前一世紀中葉。看看杯沿兩側的把手。這種器形與主文所見的陶杯可以比較。年代、文化和材料各異，不能據以確定詩人用哪一種杯。","The Met · 20.49.3 · Rogers Fund, 1920 · CC0","https://www.metmuseum.org/art/collection/search/250915"]
registerStudyExtras([
 ["cupcat","還願旅伴",[11062,11069],"psToast","詩篇 107:22","PSA/107","甚麼時候輪到我說「我要」？",
  "請一邊先讀「願他們」，另一邊舉起手，好像捧着一隻杯，接讀詩 116:13–14。",
  "兩篇都有 תּוֹדָה（tôḏāh），「感謝」。詩 107:22 盼望得救的人獻上感謝祭，歡呼述說。詩 116:17 把「他們」換成「我」，又把「他」換成「祢」。這個人先舉起杯，又說要在眾百姓面前還願。一句眾人唱給別人的話，現在可以由一個人親自向神說。",
  "把 116:14 暫時遮住，繼續讀到第 18 節。哪一句又出現了？那一杯要舉在誰面前？",
  "手裏的陶杯有兩個耳，方便貓爪捧起。詩人沒有交代杯的材質、形狀或容量，當年的完整禮序也不能從這幾句重建。",
  [["中文標準譯本 · 詩 107","https://www.bible.com/zh-TW/bible/312/PSA.107.CSBT"],["和合本修訂版．神版 · 詩 107","https://www.bible.com/zh-TW/bible/2625/PSA.107.RCUV"],["新譯本 · 詩 107","https://www.bible.com/zh-TW/bible/40/PSA.107.CNV"],["中文標準譯本 · 詩 116","https://www.bible.com/zh-TW/bible/312/PSA.116.CSBT"],["和合本修訂版．神版 · 詩 116","https://www.bible.com/zh-TW/bible/2625/PSA.116.RCUV"],["新譯本 · 詩 116","https://www.bible.com/zh-TW/bible/40/PSA.116.CNV"],["OSHB · 詩 107:22、116:13–17","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ps.xml"],["A. F. Kirkpatrick · 詩 107:22，感謝祭與述說","https://biblehub.com/commentaries/cambridge/psalms/107.htm"],["A. F. Kirkpatrick · 詩 116:13–17，救恩的杯和還願","https://biblehub.com/commentaries/cambridge/psalms/116.htm"],["The Met · 20.49.3","https://www.metmuseum.org/art/collection/search/250915"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.jnPorch=["john-portico.jpg","帶柱座和柱頭的大理石柱｜羅馬，約主後 117–138 年。由下往上看柱子各部分。這是一件較晚的羅馬建築構件，不是從耶路撒冷所羅門廊拆下的柱子。","The Met · 17.230.119 · Rogers Fund, 1917 · CC0","https://www.metmuseum.org/art/collection/search/250646"]
registerStudyExtras([
 ["walkporch","廊柱",[11074],"jnPorch","約翰福音 10:22–25","JHN/10","廊下的空間怎樣變小了？",
  "沿着兩根柱子之間的空地，想像有人在走動。下一句還留給他多少空間？",
  "στοά（stoa）是有頂蓋的柱廊。第 23 節耶穌在廊下來回走動，希臘文用未完成時。第 24 節把眾人的動作用一句話說完，ἐκύκλωσαν（ekyklōsan），「他們圍住了」。原來是我們的目光跟着耶穌走，現在問話的人都在祂周圍了。",
  "若只讀第 24 節，人群希望聽到怎樣的答案？第 25 節，耶穌又請他們看甚麼？約翰有沒有說所有過節的人都曾上前圍住祂？",
  "兩柱之間的空間是簡圖，沒有按比例。原文沒說耶穌在哪一根柱子前停下腳步。",
  [["中文標準譯本 · 約 10","https://www.bible.com/zh-TW/bible/312/JHN.10.CSBT"],["和合本修訂版．神版 · 約 10","https://www.bible.com/zh-TW/bible/2625/JHN.10.RCUV"],["新譯本 · 約 10","https://www.bible.com/zh-TW/bible/40/JHN.10.CNV"],["SBLGNT · MorphGNT · 約 10:22–25","https://raw.githubusercontent.com/morphgnt/sblgnt/master/64-Jn-morphgnt.txt"],["Thayer · στοά","https://biblehub.com/greek/4745.htm"],["Thayer · κυκλόω","https://biblehub.com/greek/2944.htm"],["A. Plummer · 約 10:23–24，廊下的場面","https://biblehub.com/commentaries/cambridge/john/10.htm"],["The Met · 17.230.119","https://www.metmuseum.org/art/collection/search/250646"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.unrollcat="深色面罩的奶油色暹羅貓披深綠斗篷，兩隻前爪拉開一卷淺色書卷。"
exhibits.histOpen=["luke-roll.jpg","紙草卷模型｜埃及，約主前 1396–1386 年，以施釉材料製作。小巧的藍色模型保留了收卷後的形狀。它出自埃及墓葬，並非猶太人的抄經用品，也不能據以復原會堂的書卷。","The Met · 30.8.34 · Theodore M. Davis Collection, Bequest of Theodore M. Davis, 1915 · CC0","https://www.metmuseum.org/art/collection/search/544836"]
registerStudyExtras([
 ["unrollcat","展卷旅伴",[11072,11076],"histOpen","以斯拉記 6:1–3","EZR/6","一卷收藏的話，何時有人聽見？",
  "在第一篇找「尋得」，在最後一篇找「找到」。一處找回一卷書，一處已經拿着書，要找的是甚麼？",
  "亞馬他城的人找到一卷記着諭旨的文書，讀者這才知道當年准許的事。在拿撒勒，耶穌手上已有以賽亞的書。ἀναπτύξας（anaptyxas）是「展開了」，πτύξας（ptyxas）是「捲起了」。兩個動作之間，會眾聽到先知的話。捲起書卷後，他們才聽見耶穌說「今天」。",
  "在兩段各找一個時間的說法。哪一處的記錄把人帶回一位王在位的第一年？哪一處讓聽眾留意說話的這一刻？",
  "暹羅貓的斗篷和卷上的花紋是插畫設計。圖中只有一卷，實際讀的兩段相隔很久，文字、場合和文書用途都不同。",
  [["中文標準譯本 · 拉 6","https://www.bible.com/zh-TW/bible/312/EZR.6.CSBT"],["和合本修訂版．神版 · 拉 6","https://www.bible.com/zh-TW/bible/2625/EZR.6.RCUV"],["新譯本 · 拉 6","https://www.bible.com/zh-TW/bible/40/EZR.6.CNV"],["中文標準譯本 · 路 4","https://www.bible.com/zh-TW/bible/312/LUK.4.CSBT"],["和合本修訂版．神版 · 路 4","https://www.bible.com/zh-TW/bible/2625/LUK.4.RCUV"],["新譯本 · 路 4","https://www.bible.com/zh-TW/bible/40/LUK.4.CNV"],["OSHB · 拉 6:1–3","https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/Ezra.xml"],["SBLGNT · MorphGNT · 路 4:16–21","https://raw.githubusercontent.com/morphgnt/sblgnt/master/63-Lk-morphgnt.txt"],["Thayer · πτύσσω","https://biblehub.com/greek/4428.htm"],["H. E. Ryle · 拉 6:2，尋獲卷軸","https://biblehub.com/commentaries/cambridge/ezra/6.htm"],["F. W. Farrar · 路 4:17–21，讀、交還和坐下","https://biblehub.com/commentaries/cambridge/luke/4.htm"],["The Met · 30.8.34","https://www.metmuseum.org/art/collection/search/544836"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.waxcat="肉桂色短毛貓穿淺藍束腰外袍，一爪托着木框小寫字板，另一爪拿起筆。"
exhibits.lkWax=["luke-tablet.jpg","成對的木製寫字板｜科普特文化，約主後 500–700 年。看木框內凹下的深色部分。這件板在凹處填蠟，能用尖筆書寫。年代比路加所記的事晚數百年，不能當作撒迦利亞手上那塊。","The Met · 14.2.4a–d · Rogers Fund, 1914 · CC0","https://www.metmuseum.org/art/collection/search/473393"]
registerStudyExtras([
 ["waxcat","寫字板旅伴",[11080,11082],"lkWax","路加福音 1:59–64","LUK/1","早在第八天之前，誰聽過這兩個名字？",
  "用手遮住寫字板那一句。大家原先打算給孩子起甚麼名字？母親怎樣說？揭開手，再讀父親寫的話。",
  "撒迦利亞拿來一塊 πινακίδιον（pinakidion），「小寫字板」。親友想知道他要怎樣給孩子起名。他寫的卻是「他的名字是約翰」。翻到下一章，也是到第八天，眾人給孩子起名叫耶穌。這一次，路加特別回頭告訴大家，名字是何時起的。",
  "重讀 1:13 和 1:31。兩個關於名字的吩咐，各是誰先聽見的？故事來到第八天，以前聽見的話如何在家中實現？",
  "旅伴拿着一塊深色板面的小板。這種書寫方法有古物可參考，經文沒有注明板的材質，也沒有說撒迦利亞當時寫哪一種文字。",
  [["中文標準譯本 · 路 1","https://www.bible.com/zh-TW/bible/312/LUK.1.CSBT"],["和合本修訂版．神版 · 路 1","https://www.bible.com/zh-TW/bible/2625/LUK.1.RCUV"],["新譯本 · 路 1","https://www.bible.com/zh-TW/bible/40/LUK.1.CNV"],["中文標準譯本 · 路 2","https://www.bible.com/zh-TW/bible/312/LUK.2.CSBT"],["和合本修訂版．神版 · 路 2","https://www.bible.com/zh-TW/bible/2625/LUK.2.RCUV"],["新譯本 · 路 2","https://www.bible.com/zh-TW/bible/40/LUK.2.CNV"],["SBLGNT · MorphGNT · 路 1:59–64、2:21","https://raw.githubusercontent.com/morphgnt/sblgnt/master/63-Lk-morphgnt.txt"],["Thayer · πινακίδιον","https://biblehub.com/greek/4093.htm"],["F. W. Farrar · 路 1:63，板上的名字","https://biblehub.com/commentaries/cambridge/luke/1.htm"],["F. W. Farrar · 路 2:21，命名","https://biblehub.com/commentaries/cambridge/luke/2.htm"],["The Met · 14.2.4a–d","https://www.metmuseum.org/art/collection/search/473393"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.lkFig=["luke-fig.jpg","盛無花果的陶碗｜埃及，約主前 1473–1458 年。碗底只見少量乾縮果實。它出自埃及神殿的奠基埋藏，屬當地宗教環境。這裏只比較果實形貌，不以當地儀式解釋耶穌的比喻。","The Met · 27.3.415 · Rogers Fund, 1927 · CC0","https://www.metmuseum.org/art/collection/search/548795"]
registerStudyExtras([
 ["pickedfig","無花果",[11089],"lkFig","路加福音 6:43–45","LUK/6","耶穌說到哪兩種找錯地方的採摘？",
  "畫一隻要去採果子的手。第 44 節有哪兩個地方，不論手伸得多遠，也摘不到想要的果子？",
  "上半節先讓人看見果子，從果子認出是哪一棵樹。下半節剛好倒過來，指出眼前的荊棘和蒺藜，讓聽眾自己想，怎能到那裏收取 σῦκα（syka），「無花果」，或摘葡萄呢？第 45 節說到人心裏的收藏，最後輪到嘴巴了。",
  "把第 45 節那句關於口的話接到比喻後面。這一回，從人身上長出來、旁人聽得見的「果子」是甚麼？",
  "一整個和一切開的無花果方便辨認，顏色與切面是示意。經文沒有指定品種。",
  [["中文標準譯本 · 路 6","https://www.bible.com/zh-TW/bible/312/LUK.6.CSBT"],["和合本修訂版．神版 · 路 6","https://www.bible.com/zh-TW/bible/2625/LUK.6.RCUV"],["新譯本 · 路 6","https://www.bible.com/zh-TW/bible/40/LUK.6.CNV"],["SBLGNT · MorphGNT · 路 6:43–45","https://raw.githubusercontent.com/morphgnt/sblgnt/master/63-Lk-morphgnt.txt"],["Thayer · σῦκον，無花果","https://biblehub.com/greek/4810.htm"],["F. W. Farrar · 路 6:43–45，樹和果子","https://biblehub.com/commentaries/cambridge/luke/6.htm"],["The Met · 27.3.415","https://www.metmuseum.org/art/collection/search/548795"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
palDescriptions.opencat="銀藍白相間的短尾貓穿磚紅織邊袍，張開兩臂，腳旁放着一把陶壺。"
exhibits.lkHost=["luke-welcome.jpg","帶柄陶壺｜羅馬，主後一世紀。留意壺口和把手，想想倒水時手拿在哪裏。它只用來想像盛水的器具，不能說這件壺本為洗腳所用，更不是西門家的遺物。","The Met · 17.194.886 · Gift of J. Pierpont Morgan, 1917 · CC0","https://www.metmuseum.org/art/collection/search/250112"]
registerStudyExtras([
 ["opencat","接待旅伴",[11091,11095],"lkHost","路加福音 7:44–46","LUK/7","進了門，就一定受到接待嗎？",
  "看一看西門的家。房子是他的，客人已經進來。耶穌說起水的時候，眼睛望着誰？祂向誰說話？",
  "到了第九章，耶穌先讓一個小孩子站在身旁，說到接納這孩子。沒過幾節，一個村莊不接待祂。和修的「接納」和「接待」，用的是同一個希臘動詞 δέχομαι（dechomai）。剛才還要學習怎樣做主人的門徒，這一次卻成了不受歡迎的客人。",
  "再讀 9:54–56。門徒想怎樣處理這一次拒絕？耶穌責備了誰？留意他們後來往哪裏去。",
  "小水壺讓我們回想第七章沒有送來的水。衣袍、花紋與張開雙臂的動作是想像。經文沒有說村民拿着水壺。",
  [["中文標準譯本 · 路 7","https://www.bible.com/zh-TW/bible/312/LUK.7.CSBT"],["和合本修訂版．神版 · 路 7","https://www.bible.com/zh-TW/bible/2625/LUK.7.RCUV"],["新譯本 · 路 7","https://www.bible.com/zh-TW/bible/40/LUK.7.CNV"],["中文標準譯本 · 路 9","https://www.bible.com/zh-TW/bible/312/LUK.9.CSBT"],["和合本修訂版．神版 · 路 9","https://www.bible.com/zh-TW/bible/2625/LUK.9.RCUV"],["新譯本 · 路 9","https://www.bible.com/zh-TW/bible/40/LUK.9.CNV"],["SBLGNT · MorphGNT · 路 7:44–46、9:46–56","https://raw.githubusercontent.com/morphgnt/sblgnt/master/63-Lk-morphgnt.txt"],["Thayer · δέχομαι，接受、接待","https://biblehub.com/greek/1209.htm"],["F. W. Farrar · 路 7:44–46，水和接待","https://biblehub.com/commentaries/cambridge/luke/7.htm"],["F. W. Farrar · 路 9:48、53–56，孩子和村莊","https://biblehub.com/commentaries/cambridge/luke/9.htm"],["The Met · 17.194.886","https://www.metmuseum.org/art/collection/search/250112"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]
])
exhibits.psTally=["psalms-1066-544319.jpg","書寫板｜埃及中王國，約主前 1981–1802 年。留意深色字行中間的紅筆。在板上寫字的人可以記下一點一滴，詩人卻把甚麼交給神記下來？這是木板上塗灰泥的書寫實物，並非經文中的冊子。","The Met · 28.9.4 · Gift of Edward S. Harkness, 1928 · CC0","https://www.metmuseum.org/art/collection/search/544319"]
registerStudyExtras([["tearpouch","盛淚的皮袋",[11100],"psTally","詩篇 56:8–9","PSA/56","眼淚要放在誰的袋裏？","一節裏有皮袋，又有冊子。試讀出每件東西前面的「你」和「我」，兩件都屬於誰？","聽聽 נֹדִי（nōḏî，我的流離）和 בְנֹאדֶךָ（ḇənōʾḏeḵā，在你的皮袋裏）。兩個詞讀起來很近，意思卻不同。流離的人要走多少路，連他自己也未必數得清。他把眼淚放進禱告裏，求神替他收起來。讀到最後，袋子旁邊還多了一本冊子。這幅圖畫無須假定古人有用小瓶盛淚的風俗。","把第 8 節的疑問讀到第 9 節。詩人說自己知道一件事。那句話裏，「神」和「我」又怎樣連在一起？","皮袋取自詩 56:8。袋口、肩帶、縫線、藍色水滴是插畫想像。書寫板供比較記錄的方式，不能用來還原皮袋。",[["中文標準譯本 · 詩 56","https://www.bible.com/zh-TW/bible/312/PSA.56.CSBT"],["和合本修訂版・神版 · 詩 56","https://www.bible.com/zh-TW/bible/2625/PSA.56.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 詩 56","https://www.bible.com/zh-TW/bible/40/PSA.56.CNV"],["希伯來文與詞形 · 詩 56:8","https://biblehub.com/interlinear/psalms/56-8.htm"],["BDB · נֹאד，皮袋","https://biblehub.com/hebrew/4997.htm"],["A. F. Kirkpatrick · 詩 56:8 皮袋與冊子","https://biblehub.com/commentaries/cambridge/psalms/56.htm"],["The Met · 28.9.4","https://www.metmuseum.org/art/collection/search/544319"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.listenpaw="披鵝黃色披風的黑白貓伏低身子，向左歪着頭，一隻耳朵貼近地面。"
exhibits.psEar=["isaiah-assyrian-profile.jpg","男子側面浮雕｜新亞述，約主前 721–705 年。沿着眼角往後看，找出雕刻者留下的耳廓。看得見耳朵，就能知道他在聽誰嗎？這是觀察人物造型的例子，並非詩中的使者。","The Met · 1980.324.1 · Gift of Louise Crane, 1980 · CC0","https://www.metmuseum.org/art/collection/search/326646"]
registerStudyExtras([["listenpaw","側耳旅伴",[11096,11107],"psEar","詩篇 10:16–18","PSA/10","兩幅王權圖畫裏，誰在聽？","詩 10:16 和 103:19 都講到上主作王。各讀下去一節，試把聽的人和發出聲音的人連起來。","第一次，困苦的人連心裏的願望也有人聽。詩人向王說 שָׁמַעְתָּ（šāmaʿtā），祢已聽見。第二次，用上同一個動詞的另一個形式 לִשְׁמֹעַ（lišmōaʿ），這回聽從命令的是大有能力的使者。《中文標準譯本》在詩 103:20 的旁註保留了「話語的聲音」。一邊是王肯聽微小的人，一邊是大有能力的也要聽王的話。","再找詩 10:18 的孤兒，然後回到詩 103:6。聽見心願的王，要為甚麼人做甚麼事？","小貓把耳朵貼近地面，連很輕的聲音也想聽清楚。詩篇 10:17 說，上主已經聽見困苦人的心願。小貓的姿勢和披風都是插畫想像。",[["中文標準譯本 · 詩 10","https://www.bible.com/zh-TW/bible/312/PSA.10.CSBT"],["和合本修訂版・神版 · 詩 10","https://www.bible.com/zh-TW/bible/2625/PSA.10.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 詩 10","https://www.bible.com/zh-TW/bible/40/PSA.10.CNV"],["中文標準譯本 · 詩 103","https://www.bible.com/zh-TW/bible/312/PSA.103.CSBT"],["和合本修訂版・神版 · 詩 103","https://www.bible.com/zh-TW/bible/2625/PSA.103.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 詩 103","https://www.bible.com/zh-TW/bible/40/PSA.103.CNV"],["詩 10:17 · 希伯來文詞形","https://biblehub.com/interlinear/psalms/10-17.htm"],["詩 103:20 · 希伯來文詞形","https://biblehub.com/interlinear/psalms/103-20.htm"],["A. F. Kirkpatrick · 詩 103:19–22","https://biblehub.com/commentaries/cambridge/psalms/103.htm"],["The Met · 1980.324.1","https://www.metmuseum.org/art/collection/search/326646"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.lampwatch="藍眼睛布偶貓穿青綠短袍，束起腰帶，雙手捧着一盞亮着的陶燈。"
exhibits.lkNightLamp=["luke-1085-465832.jpg","陶油燈｜羅馬，一至三世紀。由下層的淺碟看到上面突起的部分。這盞燈若放上燈臺，誰會最先看到亮光？館藏用來比較燈的造型，沒有記錄比喻中那一夜的陳設。","The Met · 17.194.1736 · Gift of J. Pierpont Morgan, 1917 · CC0","https://www.metmuseum.org/art/collection/search/465832"]
registerStudyExtras([["lampwatch","候門旅伴",[11111,11113],"lkNightLamp","路加福音 11:33–36","LUK/11","門外的人進來時","一次要讓進來的人看見亮光，另一次要等一個人回來。假如站在屋裏，哪一次會聽到叩門聲？","路 11:33 提到一盞燈，希臘文 λύχνον（lychnon）是單數。到了 12:35，λύχνοι（lychnoi）是複數。中文讀到「燈」，未必留意到這個小變化。耶穌把我們帶到一群等候的人中間，有燈火，有束起的腰帶。他們準備好一起迎接主人，門打開以後，讀者卻要再看一次腰帶。","第 35 節，誰要束緊腰帶？第 37 節，換了誰束腰？主人讓誰坐下來吃飯？把這幾個動作連起來讀，看看這一夜誰服侍了誰。","貓捧一盞燈，提醒我們從第十一章讀到第十二章。燈嘴、花紋和腰帶顏色出自插畫想像。第十二章沒有規定每個人要拿幾盞燈。",[["中文標準譯本 · 路 11","https://www.bible.com/zh-TW/bible/312/LUK.11.CSBT"],["和合本修訂版・神版 · 路 11","https://www.bible.com/zh-TW/bible/2625/LUK.11.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 路 11","https://www.bible.com/zh-TW/bible/40/LUK.11.CNV"],["中文標準譯本 · 路 12","https://www.bible.com/zh-TW/bible/312/LUK.12.CSBT"],["和合本修訂版・神版 · 路 12","https://www.bible.com/zh-TW/bible/2625/LUK.12.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 路 12","https://www.bible.com/zh-TW/bible/40/LUK.12.CNV"],["希臘文詞形 · 路 11:33","https://biblehub.com/interlinear/luke/11-33.htm"],["希臘文詞形 · 路 12:35","https://biblehub.com/interlinear/luke/12-35.htm"],["希臘文詞形 · 路 12:37","https://biblehub.com/interlinear/luke/12-37.htm"],["F. W. Farrar · Cambridge Bible，路 12:35–38","https://biblehub.com/commentaries/cambridge/luke/12.htm"],["The Met · 17.194.1736","https://www.metmuseum.org/art/collection/search/465832"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.lkCouch=["luke-couch.jpg","臥榻與腳凳｜羅馬，主後一至二世紀。仔細看兩端翹起的部分與榻前的小凳。館方從殘件重組，方形玻璃嵌片是否原配仍有疑問。富裕羅馬人的宴席可用臥榻，無法由此確定耶穌席間所見的家具或座次。","The Met · 17.190.2076 · Gift of J. Pierpont Morgan, 1917 · CC0","https://www.metmuseum.org/art/collection/search/249232"]
registerStudyExtras([["roomcouch","筵席的空位",[11116],"lkCouch","路加福音 14:7–11","LUK/14","一張空着的臥榻","頭一個故事，客人怕失去哪個位子？第二個故事，僕人報告還有空位，主人又有甚麼打算？","先看第 9 節。主人請人讓座，短短一節，希臘文 τόπον（topon，地方、位置）出現兩次。客人讓出了位子，自己只能退到末位。翻到第 22 節，這個字換了形式，成了 τόπος（topos）。這次毋須有人退下來，主人家裏仍有地方。讀到這裏，目光可以從已經坐下的人移到還在路上的人了。","把第 12–14 節夾在兩個故事之間讀一次。當耶穌轉向請祂吃飯的人，祂提出的名單跟第 21 節有哪些人相同？","經文提到宴席和位子。插畫參考館藏兩端微翹的臥榻與腳凳，加上想像的綠色織物，特意空着一個位置。",[["中文標準譯本 · 路 14","https://www.bible.com/zh-TW/bible/312/LUK.14.CSBT"],["和合本修訂版・神版 · 路 14","https://www.bible.com/zh-TW/bible/2625/LUK.14.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 路 14","https://www.bible.com/zh-TW/bible/40/LUK.14.CNV"],["希臘文詞形 · 路 14:9","https://biblehub.com/interlinear/luke/14-9.htm"],["希臘文詞形 · 路 14:22","https://biblehub.com/interlinear/luke/14-22.htm"],["Thayer · τόπος，位置","https://biblehub.com/greek/5117.htm"],["Katharine Raff · The Roman Banquet，餐室陳設","https://www.metmuseum.org/essays/the-roman-banquet"],["The Met · 17.190.2076","https://www.metmuseum.org/art/collection/search/249232"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.findpaw="蜜糖色斑點貓繫着綠圍裙，彎身掃地，在掃帚旁發現一枚銀幣。"
exhibits.lkCoin=["luke-drachm.jpg","德拉克馬銀幣｜以弗所，主前 202–133 年。看看圖下的厘米尺，試用手指比出銀幣的大小。若燈光只照到硬幣的邊緣，容易看見嗎？這是比喻中提到的幣種，鑄造年代較早，無從得知婦人手上銀幣的產地或圖案。","The Met · 05.44.660 · Gift of J. Pierpont Morgan, 1905 · CC0","https://www.metmuseum.org/art/collection/search/247161"]
registerStudyExtras([["findpaw","尋回旅伴",[11117,11124],"lkCoin","路加福音 15:1–10","LUK/15","找着以後，誰肯一起歡喜？","婦人找着銀幣，邀請人跟她一起歡喜。撒該歡歡喜喜接待主，旁觀的人又說了甚麼？","把路 15:2 和 19:7 放在一起，會聽見兩次一模一樣的 διεγόγγυζον（diegongyzon，眾人彼此埋怨）。頭一次，路加點名法利賽人和文士。這回再找說話人的名字，卻只找到「眾人」。留意他們口中的罪人。先是一群人到耶穌跟前，祂接待他們，還一起吃飯。到了耶利哥，連誰作客、誰作主人也換過來了。","再讀路 15:9 和 19:6–7。婦人請人來做的事，撒該已經在做了。讀到眾人的話，你想起那個邀請嗎？","掃屋和銀幣見於比喻。圍裙、掃帚的式樣和幣上的閃光是插畫想像。",[["中文標準譯本 · 路 15","https://www.bible.com/zh-TW/bible/312/LUK.15.CSBT"],["和合本修訂版・神版 · 路 15","https://www.bible.com/zh-TW/bible/2625/LUK.15.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 路 15","https://www.bible.com/zh-TW/bible/40/LUK.15.CNV"],["中文標準譯本 · 路 19","https://www.bible.com/zh-TW/bible/312/LUK.19.CSBT"],["和合本修訂版・神版 · 路 19","https://www.bible.com/zh-TW/bible/2625/LUK.19.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 路 19","https://www.bible.com/zh-TW/bible/40/LUK.19.CNV"],["希臘文詞形 · 路 15:2","https://biblehub.com/interlinear/luke/15-2.htm"],["希臘文詞形 · 路 15:9","https://biblehub.com/interlinear/luke/15-9.htm"],["希臘文詞形 · 路 19:7","https://biblehub.com/interlinear/luke/19-7.htm"],["Thayer · διαγογγύζω，彼此埋怨","https://biblehub.com/greek/1234.htm"],["F. W. Farrar · Cambridge Bible，路 19:1–10","https://biblehub.com/commentaries/cambridge/luke/19.htm"],["The Met · 05.44.660","https://www.metmuseum.org/art/collection/search/247161"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.psWeight=["psalms-1064-473394.jpg","木盒與銅合金天平｜拜占庭時期的埃及，主後 500–600 年。想像輕輕按一下右盤，留意左盤會向哪邊移動。這類天平用來稱錢幣等輕小物件。藉較晚的實物觀察秤盤怎樣移動，詩中沒有交代天平的材料與形制。","The Met · 14.2.2a-e · Rogers Fund, 1914 · CC0","https://www.metmuseum.org/art/collection/search/473394"]
registerStudyExtras([["breathscale","向上升的秤盤",[11126],"psWeight","詩篇 62:8–10","PSA/62","天平哪一端放了人？","若把卑微的放在左邊，尊貴的放在右邊，再讀第 9 節最後一句，「一共」兩字放在哪裏才好？","《中文標準譯本》在「這端」旁邊加了小註，說這兩個字是譯者補入的。原文的 יַחַד（yaḥad，一起）留到句末才出場。原來可以把兩群人都放在同一端。有趣的是，天平還往上升！三個譯本都把 מֵהֶבֶל（mēheḇel）讀成比較，合起來比一口氣還輕。另有學者把它讀成說明人的本質，合起來也不過一口氣。兩種讀法都讓人看見這一端升起。","第 8 節說要把心裏的話向誰傾吐，第 10 節又提醒我們甚麼不可放在心上？讀讀這兩句，想想為甚麼中間要放一座天平。","插畫參考館藏的橫桿和雙盤。兩枚大小不同的砝碼代表放在同一端的人，藍色氣流、支架與配色也是畫者的設計。把砝碼加上去，秤盤竟然還會升起，正好帶我們讀這句詩。",[["中文標準譯本 · 詩 62","https://www.bible.com/zh-TW/bible/312/PSA.62.CSBT"],["和合本修訂版・神版 · 詩 62","https://www.bible.com/zh-TW/bible/2625/PSA.62.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 詩 62","https://www.bible.com/zh-TW/bible/40/PSA.62.CNV"],["希伯來文詞形 · 詩 62:9","https://biblehub.com/interlinear/psalms/62-9.htm"],["A. F. Kirkpatrick · 詩 62:9 對 מֵהֶבֶל 的兩種讀法","https://biblehub.com/commentaries/cambridge/psalms/62.htm"],["The Met · 14.2.2a-e","https://www.metmuseum.org/art/collection/search/473394"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.dawnshawl="淡紫灰色摺耳貓伸起前掌，披肩上的羽紋隨着兩臂張開，像晨光裏的一雙翅膀。"
exhibits.psFlight=["psalms-falcon.jpg","展翅的隼形嵌飾｜埃及，主前四世紀。留意兩邊羽端的顏色和翅膀張開的角度。館方把這隻隼辨認為古埃及人所敬拜的荷魯斯（Horus Behdety）。在古埃及藝術中，這個形象常在王的頭頂展翅，表達護佑君王的信念。詩 61:4 和 139:9 都沒有提及荷魯斯。比較翅膀的造型時，請回到詩裏看看，誰給人庇護，誰引導人？","The Met · 26.7.991 · Purchase, Edward S. Harkness Gift, 1926 · CC0","https://www.metmuseum.org/art/collection/search/548439"]
registerStudyExtras([["dawnshawl","晨光旅伴",[11126,11137],"psFlight","詩篇 61:1–4","PSA/61","一雙翅膀讓人藏身，另一雙呢？","從地極呼求的人想躲在誰的翅膀下？到了詩 139:9，這一雙翅膀屬於誰，又能把人帶到哪裏？","詩 61:2 和詩 139:10 藏着一個連寫法也相同的詞 תַנְחֵנִי（ṯanḥênî，引導我）。第一位詩人心裏發昏，求「你」把他帶到比他高的磐石。另一首詩想像自己乘着晨光遠飛。這回，給「引導我」配上主語的，是前面的「你的手」。希伯來文裏，這兩種說法剛巧會用到一樣的詞形。隔了這麼遠，禱告中的請求，在另一首歌裏讀起來已像一句滿有把握的話。","讀到詩 139:10，再往下看一個動作。手除了引路，還可以怎樣對待那個飛到海極的人？","披肩張開時像一雙翅膀。貓咪、晨光的顏色和布上的羽紋出自插畫想像，沒有把嵌飾上的神祇畫成旅伴。",[["中文標準譯本 · 詩 61","https://www.bible.com/bible/312/PSA.61.CSBT"],["和合本修訂版・神版 · 詩 61","https://www.bible.com/bible/2625/PSA.61.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 詩 61","https://www.bible.com/zh-TW/bible/40/PSA.61.CNV"],["中文標準譯本 · 詩 139","https://www.bible.com/bible/312/PSA.139.CSBT"],["和合本修訂版・神版 · 詩 139","https://www.bible.com/bible/2625/PSA.139.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 詩 139","https://www.bible.com/zh-TW/bible/40/PSA.139.CNV"],["希伯來文詞形 · 詩 61:2","https://biblehub.com/interlinear/psalms/61-2.htm"],["希伯來文詞形 · 詩 61:4","https://biblehub.com/interlinear/psalms/61-4.htm"],["希伯來文詞形 · 詩 139:9","https://biblehub.com/interlinear/psalms/139-9.htm"],["希伯來文詞形 · 詩 139:10","https://biblehub.com/interlinear/psalms/139-10.htm"],["A. F. Kirkpatrick · 詩 139:9–10","https://biblehub.com/commentaries/cambridge/psalms/139.htm"],["The Met · 26.7.991","https://www.metmuseum.org/art/collection/search/548439"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.earlystep="藍眼睛暹羅貓圍着橙黃頸巾，踏着晨光跑過石階。"
exhibits.lkStair=["lamentations-stone-stairs.jpg","耶路撒冷的石階｜奧古斯特・薩爾茲曼，1854 年。跟着石階走，目光在哪裏轉彎？試想早上出門，要經過多少級石階和多少個轉角。鏡頭下是十九世紀的街道，不能用來辨認當年百姓上聖殿的路。","The Met · 2005.100.373.148 · Gilman Collection, Gift of The Howard Gilman Foundation, 2005 · CC0","https://www.metmuseum.org/art/collection/search/287039"]
registerStudyExtras([["earlystep","早行旅伴",[11125,11141],"lkStair","路加福音 19:45–48","LUK/19","從一雙耳朵讀到一雙腳","記述進城的那一章，最後一節提到百姓。翻到第二十一章最後一節，還是百姓。他們在做甚麼？","十九章末，路加用 ἀκούων（akouōn，正在聽）描寫百姓怎樣聽得入神。到了二十一章末，換成 ἀκούειν（akouein，為了聽）。這回還沒聽見一句話，就要先早起出門。若把兩章末了的兩節並排，左邊有耶穌天天教導，右邊有祂每夜離城，百姓又一早前來。讀到這裏，我們才看見「側耳聽」原來也有一段要用腳走的路。","路 21:37–38，誰往山上走，誰往聖殿去？每天走着不同路線的人，在哪裏相遇？","百姓清早到耶穌那裏，見路 21:38。晨光、跑步的姿勢和石階都是插畫想像。經文沒有規定聆聽要在清早。",[["中文標準譯本 · 路 19","https://www.bible.com/bible/312/LUK.19.CSBT"],["和合本修訂版・神版 · 路 19","https://www.bible.com/bible/2625/LUK.19.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 路 19","https://www.bible.com/zh-TW/bible/40/LUK.19.CNV"],["中文標準譯本 · 路 21","https://www.bible.com/bible/312/LUK.21.CSBT"],["和合本修訂版・神版 · 路 21","https://www.bible.com/bible/2625/LUK.21.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 路 21","https://www.bible.com/zh-TW/bible/40/LUK.21.CNV"],["希臘文詞形 · 路 19:48","https://biblehub.com/interlinear/luke/19-48.htm"],["希臘文詞形 · 路 21:37","https://biblehub.com/interlinear/luke/21-37.htm"],["希臘文詞形 · 路 21:38","https://biblehub.com/interlinear/luke/21-38.htm"],["Thayer · ὀρθρίζω，清早前來","https://biblehub.com/greek/3719.htm"],["F. W. Farrar · Cambridge Bible，路 21:37–38","https://biblehub.com/commentaries/cambridge/luke/21.htm"],["The Met · 2005.100.373.148","https://www.metmuseum.org/art/collection/search/287039"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.lkFire=["luke-brazier.jpg","陶火盆｜伊特魯里亞，約主前 550 年。看寬闊的盆沿和下方的底座。館方辨認盆邊有獵兔圖。這是較早、來自另一地區的盛火器具。路加沒有交代院子裏的人是否用了火盆。","The Met · 19.192.53 · Rogers Fund, 1919 · CC0","https://www.metmuseum.org/art/collection/search/250786"]
registerStudyExtras([["courtfire","院子裏的火光",[11145],"lkFire","路加福音 22:54–62","LUK/22","火光照着誰？","讀第 55、56 節，院子中間只生了一堆火。為甚麼連着兩節，中文由一個字變成兩個字？","前一句是 πῦρ（pyr，火）。人們生火，一起坐下，彼得也坐到他們中間。下一句換成 φῶς（phōs，光），這個字也可以指發光的火。三個譯本都用「火光」。再看一次那個「中間」。起初路加讓人看見院子中間的火，接着是眾人中間的彼得。到了使女眼裏，這個在人群中坐着的人，已經可以被單獨認出來。","把第 56、61 節放在一起。誰先定睛看彼得，誰後來轉身看他？兩次目光之後，彼得想起或說出甚麼話？","生火、坐下和看見彼得都在經文裏。插畫借用館藏的盆沿與底座，火焰、圓點紋和顏色出自想像。",[["中文標準譯本 · 路 22","https://www.bible.com/zh-TW/bible/312/LUK.22.CSBT"],["和合本修訂版・神版 · 路 22","https://www.bible.com/bible/2625/LUK.22.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 路 22","https://www.bible.com/bible/40/LUK.22.CNV"],["希臘文 · 路 22:55","https://biblehub.com/interlinear/luke/22-55.htm"],["希臘文 · 路 22:56","https://biblehub.com/interlinear/luke/22-56.htm"],["希臘文 · 路 22:61","https://biblehub.com/interlinear/luke/22-61.htm"],["Thayer · φῶς，光與發光的東西","https://biblehub.com/greek/5457.htm"],["The Met · 19.192.53","https://www.metmuseum.org/art/collection/search/250786"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.fishdish="橘耳白貓繫着墨綠色腰帶，雙手捧着藍盤，把一小塊烤魚遞出去。"
exhibits.lkFishPlate=["luke-fish-plate.jpg","紅繪陶魚盤｜南意大利坎帕尼亞的希臘陶器，約主前 350–325 年，歸於赫爾戈蘭畫家。盤上畫了三條魚，兩條外形相近，第三條的身體扁圓，還能找到蝦嗎？路加只寫了一片烤魚，沒有說魚的品種或盤子的樣式。","The Met · 06.1021.241 · Rogers Fund, 1906 · CC0","https://www.metmuseum.org/art/collection/search/247404"]
registerStudyExtras([["fishdish","捧盤旅伴",[11142,11151],"lkFishPlate","路加福音 22:14–20","LUK/22","兩次伸手，食物往哪裏去？","在逾越節那一席找出是誰給誰。再翻到門徒拿出烤魚的時候，用手比一比，這次食物往哪一邊去？","路 22:19 和 24:43 都有 λαβών（labōn，拿了、接過）。兩次伸手的都是耶穌。第一次，祂拿了餅，祝謝，擘開，給門徒。第二次，倒過來，是門徒先給祂，祂接過來，在他們面前吃了。那雙曾把餅給他們的手，如今就在他們眼前。剛才耶穌還特別請他們看祂的手和腳。","重讀路 22:19，耶穌說要為誰捨身？再讀路 24:39–43，當門徒以為看見的是魂，這一口魚讓他們看見甚麼？","一片烤魚見於路 24:42。捧盤的貓、青藍色陶盤和魚上的烤痕是插畫想像。兩次伸手值得對讀，經文沒有把吃魚稱為聖餐。",[["中文標準譯本 · 路 22","https://www.bible.com/zh-TW/bible/312/LUK.22.CSBT"],["和合本修訂版・神版 · 路 22","https://www.bible.com/bible/2625/LUK.22.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 路 22","https://www.bible.com/bible/40/LUK.22.CNV"],["中文標準譯本 · 路 24","https://www.bible.com/bible/312/LUK.24.CSBT"],["和合本修訂版・神版 · 路 24","https://www.bible.com/bible/2625/LUK.24.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 路 24","https://www.bible.com/zh-TW/bible/40/LUK.24.CNV"],["希臘文 · 路 22:19","https://biblehub.com/interlinear/luke/22-19.htm"],["希臘文 · 路 24:42","https://biblehub.com/interlinear/luke/24-42.htm"],["希臘文 · 路 24:43","https://biblehub.com/interlinear/luke/24-43.htm"],["SBLGNT · 路 22","https://biblehub.com/sbl/luke/22.htm"],["SBLGNT · 路 24","https://biblehub.com/sbl/luke/24.htm"],["Peter G. Bolt · 路 24:33–43，復活的身體","https://www.thegospelcoalition.org/commentary/luke/"],["The Met · 06.1021.241","https://www.metmuseum.org/art/collection/search/247404"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.actsPentecost=["acts-pentecost.jpg","《五旬節》｜杜勒《小受難》系列木刻，約 1510 年。從上方的鴿子往下看，刻線把視線引到哪些人身上？鴿子是畫家借來表達聖靈的形象，徒 2:1–4 描述當日所見時另用了火的比喻。","The Met · 19.73.205 · Gift of Junius Spencer Morgan, 1919 · CC0","https://www.metmuseum.org/art/collection/search/387435"]
registerStudyExtras([["tongueflame","如火的舌頭",[11156],"actsPentecost","使徒行傳 2:3–11","ACT/2","一個字，先看見，再聽見","把第 3 節和第 4 節接起來讀。「舌頭」到下一句去了哪裏？","第 3 節有 γλῶσσαι（glōssai，舌頭），分開，像火一樣。第 4 節很快又遇上這個詞，這回是 γλώσσαις（glōssais），接在「說」之後，指他們說的語言。路加讓我們先看見落在每一個人身上的記號，然後走進人群，聽眾也一個一個地認出自己的鄉談。到了第 11 節，這個詞又回來了，這次說話的人在它前面加上了「我們的」。","試替第 11 節的「我們」找幾個家鄉。他們各自聽得懂的話，說的是誰做過的甚麼事？","舌頭分開、如同火焰見於經文。三片、間距和顏色是插畫選擇，沒有用數目代表在場人數或語言的數目。",[["中文標準譯本 · 徒 2","https://www.bible.com/bible/312/ACT.2.CSBT"],["和合本修訂版・神版 · 徒 2","https://www.bible.com/bible/2625/ACT.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 徒 2","https://www.bible.com/zh-TW/bible/40/ACT.2.CNV"],["SBLGNT · 徒 2","https://biblehub.com/sbl/acts/2.htm"],["Thayer · γλῶσσα，舌與語言","https://biblehub.com/greek/1100.htm"],["希臘文 · 徒 2:3","https://biblehub.com/interlinear/acts/2-3.htm"],["希臘文 · 徒 2:4","https://biblehub.com/interlinear/acts/2-4.htm"],["希臘文 · 徒 2:6","https://biblehub.com/interlinear/acts/2-6.htm"],["希臘文 · 徒 2:11","https://biblehub.com/interlinear/acts/2-11.htm"],["The Met · 19.73.205","https://www.metmuseum.org/art/collection/search/387435"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.prayerpaws="灰白長毛貓穿着紅袍，坐在深綠色圓墊上，閉上眼睛，舉起兩隻前掌開口禱告。"
exhibits.actsPrayer=["acts-david-praying.jpg","《大衛禱告》｜盧卡斯・范・萊登，1520 年，雕版畫。先看跪着的人伸出的手。徒 4:25 提起大衛時，大家留意的是他的哪一個部位？這是後世想像大衛禱告的姿勢。圖中只有一個人，使徒行傳記下的卻有一大群人。","The Met · 33.56.17 · Harris Brisbane Dick Fund, 1933 · CC0","https://www.metmuseum.org/art/collection/search/364713"]
registerStudyExtras([["prayerpaws","同心旅伴",[11155,11159],"actsPrayer","使徒行傳 1:12–14","ACT/1","同心禱告，聽到幾把聲音？","先讀徒 1:14，試數一數，除了那一串人名，還提到誰？這裏記了多少句禱詞？","徒 1:14 和 4:24 都有 ὁμοθυμαδόν（homothymadon，同心合意地）。第一次，知道有誰一起禱告，卻聽不到半句禱詞。第二次，大家聽完彼得和約翰的報告，一同向神揚聲。希臘文裏，「聲音」是單數，「揚起」的動詞卻是複數。路加叫我們聽見眾人共同的祈求，至於每個人有沒有同時念出同一句話，他沒有交代。","順着第 25、29、31 節讀下去。先是神藉大衛的口說話，然後眾人為誰的口祈求？末了，實際開口的是誰？","舉掌、紅袍和圓墊是插畫想像。旅伴提醒我們留意一群人的聲音，經文沒有指定禱告的服飾或手勢。",[["中文標準譯本 · 徒 1","https://www.bible.com/bible/312/ACT.1.CSBT"],["和合本修訂版・神版 · 徒 1","https://www.bible.com/bible/2625/ACT.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 徒 1","https://www.bible.com/zh-TW/bible/40/ACT.1.CNV"],["中文標準譯本 · 徒 4","https://www.bible.com/bible/312/ACT.4.CSBT"],["和合本修訂版・神版 · 徒 4","https://www.bible.com/bible/2625/ACT.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 徒 4","https://www.bible.com/zh-TW/bible/40/ACT.4.CNV"],["Thayer · ὁμοθυμαδόν，同心合意","https://biblehub.com/greek/3661.htm"],["J. Rawson Lumby · 徒 4:23–31，會眾的禱告","https://biblehub.com/commentaries/cambridge/acts/4.htm"],["希臘文 · 徒 1:14","https://biblehub.com/interlinear/acts/1-14.htm"],["希臘文 · 徒 4:24","https://biblehub.com/interlinear/acts/4-24.htm"],["希臘文 · 徒 4:25","https://biblehub.com/interlinear/acts/4-25.htm"],["希臘文 · 徒 4:29","https://biblehub.com/interlinear/acts/4-29.htm"],["希臘文 · 徒 4:31","https://biblehub.com/interlinear/acts/4-31.htm"],["The Met · 33.56.17","https://www.metmuseum.org/art/collection/search/364713"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.actsColumn=["acts-esther-roll.jpg","《以斯帖記》卷軸與護套｜十八世紀意大利，羊皮紙上用墨書寫。只看攤開的地方，數數有幾欄字。還捲着的部分也有字嗎？館方說卷中有《以斯帖記》全文。這是較晚的猶太經卷，所寫的書、裝飾和年代都不能直接套用到徒 8。","The Met · 2025.335a, b · Gift of Jane and Stuart Weitzman, in honor of Oscar L. Tang and Agnes Hsu-Tang, 2025 · CC0","https://www.metmuseum.org/art/collection/search/926689"]
registerStudyExtras([["columnroll","展開的一段經文",[11165],"actsColumn","使徒行傳 8:28–35","ACT/8","一欄字就是一段嗎？","第 28 節提到一本書。到第 32 節，路加把其中多少讀給我們聽？試用手指在畫裏框出一段話，該從哪裏開始？","以色列博物館的大以賽亞卷有五十四欄，容得下今天分作六十六章的經文。欄是抄寫的安排。徒 8:32 的 περιοχή（periochē）在這裏指所讀的一段內容。路加給我們的線索是羊和剪毛的人，沒有說從哪一欄讀起。到第 35 節，「從這段經文開始」又把我們帶回剛才聽過的話。","先不看章節號，找出第 32 至 35 節裏讀經的聲音在哪裏變成提問，提問又在哪裏變成講解。讀到哪幾個字才知道講解從何開始？","兩欄字參考展品的排法。綠色括號和箭頭方便找行，是插畫加上的。以賽亞書見於徒 8，手上那份經文的語言、材料和裝訂方式都沒有交代。",[["中文標準譯本 · 徒 8","https://www.bible.com/bible/312/ACT.8.CSBT"],["和合本修訂版・神版 · 徒 8","https://www.bible.com/bible/2625/ACT.8.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 徒 8","https://www.bible.com/zh-TW/bible/40/ACT.8.CNV"],["SBLGNT · 徒 8","https://biblehub.com/sbl/acts/8.htm"],["Thayer · περιοχή，所讀的內容","https://biblehub.com/greek/4042.htm"],["希臘文 · 徒 8:32","https://biblehub.com/interlinear/acts/8-32.htm"],["希臘文 · 徒 8:35","https://biblehub.com/interlinear/acts/8-35.htm"],["以色列博物館 · 大以賽亞卷，展覽資料第 2 頁","https://www.imj.org.il/sites/default/files/IMJ%20Great%20Isaiah%20Scroll%20Exhibition.pdf#page=2"],["The Met · 2025.335a, b","https://www.metmuseum.org/art/collection/search/926689"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.sproutpaws="藍眼睛的奶白小貓穿着黃背心裙，一隻前掌搭着花盆，另一隻伸向快長到耳尖的綠葉。"
exhibits.actsGrowth=["acts-whitebeam.jpg","花、葉、果實與樹幹的習作｜Ludwig Pfleger，1788 年，黑粉筆起稿、水彩。試在上方找出兩枝葉子不同的地方。畫家把同一樹種的幾個部分畫在一起，讓人想起一株樹的生長。使徒行傳並沒有提到畫中的樹種。","The Met · 2009.381 · Gift of Mrs. Charles Wrightsman, 2009 · CC0","https://www.metmuseum.org/art/collection/search/388417"]
registerStudyExtras([["sproutpaws","新葉旅伴",[11161,11170],"actsGrowth","使徒行傳 6:1–7","ACT/6","同樣兩個動詞，誰在增多？","徒 6:7 說有兩樣東西在增長。拿一張紙，寫下兩個主語。再翻到 12:24，找得回幾個？","兩次都用 ηὔξανεν（ēuxanen，生長）和 ἐπληθύνετο（eplēthyneto，增多）。在耶路撒冷，生長的是神的道，增多的是門徒的數目。到希律死後，第二個動詞前後找不到「數目」了。這次，兩個動詞一起說明神的道怎樣傳開。《中文標準譯本》在兩節的「擴展」旁邊，都把生長的畫面留在註裏。","第 6 章開頭，人多起來時，哪一群人反倒被忽略了？第 12 章結尾那一句，若不拿人數作答案，可以怎樣說出神的道走過了哪些地方？","植物的意象借自「生長」。貓咪、陶盆和新葉都出於想像。沿路回看司提反、腓利、掃羅、彼得和其他門徒各走過的路。",[["中文標準譯本 · 徒 6","https://www.bible.com/bible/312/ACT.6.CSBT"],["和合本修訂版・神版 · 徒 6","https://www.bible.com/bible/2625/ACT.6.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 徒 6","https://www.bible.com/zh-TW/bible/40/ACT.6.CNV"],["中文標準譯本 · 徒 12","https://www.bible.com/bible/312/ACT.12.CSBT"],["和合本修訂版・神版 · 徒 12","https://www.bible.com/bible/2625/ACT.12.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 徒 12","https://www.bible.com/zh-TW/bible/40/ACT.12.CNV"],["SBLGNT · 徒 6","https://biblehub.com/sbl/acts/6.htm"],["SBLGNT · 徒 12","https://biblehub.com/sbl/acts/12.htm"],["希臘文 · 徒 6:7","https://biblehub.com/interlinear/acts/6-7.htm"],["希臘文 · 徒 12:24","https://biblehub.com/interlinear/acts/12-24.htm"],["Thayer · αὐξάνω，生長","https://biblehub.com/greek/837.htm"],["Thayer · πληθύνω，增多","https://biblehub.com/greek/4129.htm"],["The Met · 2009.381","https://www.metmuseum.org/art/collection/search/388417"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.galRace=["gal-runners.jpg","泛雅典娜節賽會獎瓶｜希臘阿提卡，約主前 366／365 年，黑繪陶器。這一面畫了賽跑的人，看他們手腳之間的空隙。另一面畫的是古希臘宗教中的雅典娜。此處用來認識希臘賽會圖像，保羅沒有提到這個節期、神祇或獎品。","The Met · 56.171.6a, b · Fletcher Fund, 1956 · CC0","https://www.metmuseum.org/art/collection/search/254864"]
registerStudyExtras([["runnerjar","賽跑獎瓶",[11179],"galRace","加拉太書 5:7–10","GAL/5","攔住腳步的，是哪一句話？","讀完「誰攔阻了你們」，先別向跑道上找。第 7 節末尾和第 8 節開頭，有哪兩個詞在說人怎樣聽進別人的話？","第 7 節的 πείθεσθαι（peithesthai）說到順從真理。緊接着，第 8 節的 πεισμονή（peismonē）說到勸導。兩個詞同根。原本跑得好的人，聽進了另一種勸導。再往下還有一次，這回說話的人把自己也放進句子裏。第 10 節的 πέποιθα（pepoitha，我深信），竟然是第 7 節那個動詞的另一個形式。","讀第 8、10 節。保羅說這種勸導不可能來自誰？他又說自己在誰裏面，仍對加拉太眾教會有信心？","跑步和受攔阻出自經文。兩耳、瓶身與跑者參考館藏，線條、人數和配色經過簡化。保羅沒有說贏得獎品才能蒙召。",[["中文標準譯本 · 加 5","https://www.bible.com/bible/312/GAL.5.CSBT"],["和合本修訂版・神版 · 加 5","https://www.bible.com/bible/2625/GAL.5.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 加 5","https://www.bible.com/zh-TW/bible/40/GAL.5.CNV"],["SBLGNT · 加 5","https://biblehub.com/sbl/galatians/5.htm"],["Cambridge Bible for Schools and Colleges · 加 5:7–8","https://biblehub.com/commentaries/cambridge/galatians/5.htm"],["Thayer · πείθω，順從與信任","https://biblehub.com/greek/3982.htm"],["Thayer · πεισμονή，勸導","https://biblehub.com/greek/3988.htm"],["希臘文 · 加 5:7","https://biblehub.com/interlinear/galatians/5-7.htm"],["希臘文 · 加 5:8","https://biblehub.com/interlinear/galatians/5-8.htm"],["希臘文 · 加 5:10","https://biblehub.com/interlinear/galatians/5-10.htm"],["The Met · 56.171.6a, b","https://www.metmuseum.org/art/collection/search/254864"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.twinbasket="穿綠背心的橘貓和繫紅領巾的黑白貓並肩而行，一起提着一個放了紫色布包的籃子。"
exhibits.galBasket=["gal-bread-basket.jpg","《用籃子運麵包的人》｜Giuseppe Maria Mitelli，1660 年，蝕刻版畫，描寫博洛尼亞各種行業的系列之一。看他如何用頭頂和手穩住籃子。圖中他一個人走，若有兩個人分擔，要怎樣改變手的位置？這幅街頭生活畫距離保羅的時代有一千六百年左右。","The Met · 51.501.3634 · The Elisha Whittelsey Collection, The Elisha Whittelsey Fund, 1951 · CC0","https://www.metmuseum.org/art/collection/search/629810"]
registerStudyExtras([["twinbasket","合力旅伴",[11179,11181],"galBasket","加拉太書 5:13–15","GAL/5","「彼此」之後接哪個動作？","把第 13 節和第 15 節並排讀。兩邊的動作都會落到對方身上。哪一個動作會把兩邊都吃掉？","第 13 節的 ἀλλήλοις（allēlois，彼此）指出我們服事誰。第 15 節的 ἀλλήλους（allēlous，彼此）卻成了相咬相吞的對象。到了 6:2，第一個詞就是 ἀλλήλων（allēlōn，彼此的）。這次還沒讀到「重擔」，保羅已經把我們的目光帶到有需要的那個人。原來彼此靠得近，既可能受傷，也能得到扶持。","回頭把 5:15 和 6:2 連在一起讀。若把相咬的力氣用來分擔，6:1 說我們接近跌倒的人時，要用甚麼態度，也要留心誰？","重擔是保羅的用語。兩隻貓合力提籃和裏面的布包都是插畫想像。籃子只有一個，兩隻貓各自有一隻手提着它。",[["中文標準譯本 · 加 5","https://www.bible.com/bible/312/GAL.5.CSBT"],["和合本修訂版・神版 · 加 5","https://www.bible.com/bible/2625/GAL.5.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 加 5","https://www.bible.com/zh-TW/bible/40/GAL.5.CNV"],["中文標準譯本 · 加 6","https://www.bible.com/bible/312/GAL.6.CSBT"],["和合本修訂版・神版 · 加 6","https://www.bible.com/bible/2625/GAL.6.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 加 6","https://www.bible.com/zh-TW/bible/40/GAL.6.CNV"],["SBLGNT · 加 5","https://biblehub.com/sbl/galatians/5.htm"],["SBLGNT · 加 6","https://biblehub.com/sbl/galatians/6.htm"],["Thayer · ἀλλήλων，彼此","https://biblehub.com/greek/240.htm"],["希臘文 · 加 5:13","https://biblehub.com/interlinear/galatians/5-13.htm"],["希臘文 · 加 5:15","https://biblehub.com/interlinear/galatians/5-15.htm"],["希臘文 · 加 6:1","https://biblehub.com/interlinear/galatians/6-1.htm"],["希臘文 · 加 6:2","https://biblehub.com/interlinear/galatians/6-2.htm"],["希臘文 · 加 6:5","https://biblehub.com/interlinear/galatians/6-5.htm"],["The Met · 51.501.3634","https://www.metmuseum.org/art/collection/search/629810"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.voiceletter="啡色虎紋貓披着紫色斗篷，一手拿着展開的信，另一手舉在嘴邊，開口說話。"
exhibits.actsSpeakers=["between-251788.jpg","紙草家書｜羅馬時期的埃及，約三世紀初。寫信人列出要弟兄預備的東西。仔細看看字行的間隔，猜得到當時唸信的人在哪裏停一停嗎？這是私人家書，與使徒行傳的公函用途不同，只用來看看書信怎樣留住話語。","The Met · 25.8 · Gift of M. Nahman, 1925 · CC0","https://www.metmuseum.org/art/collection/search/251788"]
registerStudyExtras([["voiceletter","宣讀旅伴",[11182,11186],"actsSpeakers","使徒行傳 13:1–4","ACT/13","信都寫好了，還要誰來說？","在安提阿的名單裏先找「先知」。翻到第 15 章，安提阿收到信，又有兩位先知在場。他們從哪裏來？","第 13 章有先知和教師在安提阿，兩位同工從這裏出發。到第 15 章，猶大和西拉帶着耶路撒冷的信走進這座城。信上第 27 節說他們也要 διὰ λόγου（dia logou，親口）傳達同樣的事。第 32 節再讀到 διὰ λόγου，後面多了一個 πολλοῦ（pollou，許多）。信可以讀完，來訪的先知還有許多勸勉的話可以說。","第 24 節也提到「話」。同樣是從耶路撒冷來的人，前後兩次說話，對安提阿的弟兄帶來甚麼不同的影響？","手持的信和開口的動作取自書信與口述並行的記載。衣服、紙卷和字行出於想像。第 31 節沒有指名誰負責讀出那封信。",[["中文標準譯本 · 徒 13","https://www.bible.com/bible/312/ACT.13.CSBT"],["和合本修訂版・神版 · 徒 13","https://www.bible.com/bible/2625/ACT.13.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 徒 13","https://www.bible.com/zh-TW/bible/40/ACT.13.CNV"],["中文標準譯本 · 徒 15","https://www.bible.com/bible/312/ACT.15.CSBT"],["和合本修訂版・神版 · 徒 15","https://www.bible.com/bible/2625/ACT.15.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 徒 15","https://www.bible.com/zh-TW/bible/40/ACT.15.CNV"],["SBLGNT · 徒 13","https://biblehub.com/sbl/acts/13.htm"],["SBLGNT · 徒 15","https://biblehub.com/sbl/acts/15.htm"],["Thayer · λόγος，話語","https://biblehub.com/greek/3056.htm"],["希臘文 · 徒 13:1","https://biblehub.com/interlinear/acts/13-1.htm"],["希臘文 · 徒 13:3","https://biblehub.com/interlinear/acts/13-3.htm"],["希臘文 · 徒 15:24","https://biblehub.com/interlinear/acts/15-24.htm"],["希臘文 · 徒 15:27","https://biblehub.com/interlinear/acts/15-27.htm"],["希臘文 · 徒 15:32","https://biblehub.com/interlinear/acts/15-32.htm"],["希臘文 · 徒 15:33","https://biblehub.com/interlinear/acts/15-33.htm"],["The Met · 25.8","https://www.metmuseum.org/art/collection/search/251788"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.actsShrines=["acts-shrine-model.jpg","小型陶龕｜塞浦路斯，約主前 600–480 年。館方指出入口上方有新月和圓盤，內有代表神明的石形物，推測可能奉給女神 Astarte。這是另一地區的古代宗教器物，只用來觀察小龕的空間。它與以弗所的亞底米信仰有別，也不能證明銀匠所做的外形。","The Met · 74.51.1753 · The Cesnola Collection, Purchased by subscription, 1874–76 · CC0","https://www.metmuseum.org/art/collection/search/241308"]
registerStudyExtras([["silvershrine","銀龕",[11193],"actsShrines","使徒行傳 19:23–28","ACT/19","許多座小龕，一座大廟","把第 24 和 27 節連起來。底米丟製造的東西，跟他擔心會遭到輕看的那座建築，兩者用字一樣嗎？","第 24 節的 ναούς（naous，神龕）是複數，還有一個複數的形容詞說明用銀製成。到了第 27 節，底米丟說的是單數 ἱερόν（hieron，廟）。路加先讓人看見工匠製造的小龕。底米丟開口談大家的生計，再把整座廟和女神的威望都拉進話裏。聽到最後，工匠喊出來的是哪一部分？","第 25 節底米丟說「我們」的時候，把誰包括在內？再聽第 28 節的呼喊，當中還聽得見錢銀嗎？","徒 19 提到銀製的小龕。屋頂、柱子和龕內輪廓是示意，無從復原底米丟的產品。研究說明｜介紹古代神祇和相關物件，是為了理解經文中的行業和信仰背景，並不認同或提倡相關崇拜。",[["中文標準譯本 · 徒 19","https://www.bible.com/bible/312/ACT.19.CSBT"],["和合本修訂版・神版 · 徒 19","https://www.bible.com/bible/2625/ACT.19.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 徒 19","https://www.bible.com/zh-TW/bible/40/ACT.19.CNV"],["SBLGNT · 徒 19","https://biblehub.com/sbl/acts/19.htm"],["希臘文 · 徒 19:24","https://biblehub.com/interlinear/acts/19-24.htm"],["希臘文 · 徒 19:27","https://biblehub.com/interlinear/acts/19-27.htm"],["Thayer · ναός","https://biblehub.com/greek/3485.htm"],["Thayer · ἱερόν","https://biblehub.com/greek/2411.htm"],["Cambridge Bible for Schools and Colleges · 徒 19:24，模型的推測","https://biblehub.com/commentaries/cambridge/acts/19.htm"],["The Met · 74.51.1753","https://www.metmuseum.org/art/collection/search/241308"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.thessCall=["thessalonians1-brass.jpg","圓形小號｜法國，約 1830 年，黃銅。順着細管繞一圈，找出管子在哪裏放寬。館藏實物讓人看清號的構造，跟書信相距一千多年。經文沒有交代那號角的外形或材質。","The Met · 2020.2a–q · Purchase, Anonymous Gift, 2020 · CC0","https://www.metmuseum.org/art/collection/search/824266"]
registerStudyExtras([["summoncall","召集的號角",[31202],"thessCall","帖撒羅尼迦前書 4:15–18","1TH/4","先後次序寫在哪裏？","第 16 節提到召集令、天使長的呼聲和神的號角。哪一處才有「先」字？","在希臘文裏，三處都用 ἐν（en，在……中）帶出主親自降臨的情景。讀到 ἐν σάλπιγγι θεοῦ（en salpingi theou，在神的號聲中），還沒有排出三種聲音的先後。πρῶτον（prōton，先）出現在「復活」之後。第 17 節才以 ἔπειτα（epeita，然後）接下去。原來書信把先後說得分明的地方，關乎那些已經在基督裏死去的人。","再讀第 15 節，活着的人絕不會走在誰的前面？聽完號聲，請把第 17 節的「一同」讀給掛念逝者的自己聽。","號角取自 4:16。盤繞的管身和闊口參考館藏圓形小號，藍色飾帶和聲線是想像。和民數記的兩枝銀號、約書亞記的羊角號分開讀。",[["中文標準譯本 · 帖前 4","https://www.bible.com/bible/312/1TH.4.CSBT"],["和合本修訂版・神版 · 帖前 4","https://www.bible.com/bible/2625/1TH.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 帖前 4","https://www.bible.com/zh-TW/bible/40/1TH.4.CNV"],["SBL 希臘文新約｜帖前 4:15–18","https://www.biblegateway.com/passage/?search=1+Thessalonians+4&version=SBLGNT"],["帖前 4:16｜三次介詞及「先」","https://biblehub.com/interlinear/1_thessalonians/4-16.htm"],["帖前 4:17｜「然後」與「一同」","https://biblehub.com/interlinear/1_thessalonians/4-17.htm"],["Thayer｜σάλπιγξ，號角","https://biblehub.com/greek/4536.htm"],["Thayer｜κέλευσμα，發令的呼聲","https://biblehub.com/greek/2752.htm"],["NET Bible｜帖前 4:16 註 20","https://www.biblegateway.com/passage/?search=1+Thessalonians+4&version=NET"],["The Met · 2020.2a–q","https://www.metmuseum.org/art/collection/search/824266"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.meetpaws="銀灰白虎紋貓繫着天藍頸巾，揹着黃色小袋，張開雙臂跑上前。"
exhibits.thessFaces=["thessalonians1-portrait.jpg","女子肖像金戒指｜羅馬，約主後二至三世紀。把相片放大，在小小的戒面上找出側面的鼻尖。館方也記下上面的刻字 Sophroni。這是後世刻畫面容的例子，無從得知佩戴者與女子的關係。","The Met · 41.160.450 · Bequest of W. Gedney Beatty, 1941 · CC0","https://www.metmuseum.org/art/collection/search/253679"]
registerStudyExtras([["meetpaws","相迎旅伴",[11200,11204],"thessFaces","帖撒羅尼迦前書 3:6–10","1TH/3","這一句要倒過來再讀一次","把第 6 節「想見」的兩方對調，還讀得通嗎？到信末，禱告的人也換了位置。","原文的 ἐπιποθοῦντες（epipothountes，切切盼望）先說收信人想見寫信的人。到了「如同我們想見你們」，希臘文只用幾個字把兩方倒過來，讀者要借用上半句的動作。接着寫信的人說，他們晝夜祈求能見大家的面。翻到 5:25，這次輪到他們請收信人為自己禱告。兩地還相隔，彼此都可以為對方做一件事。","和修在 5:25 的「也」字旁有個註。試試不讀這個字。單看 3:10 和 5:25 兩處，還能找出兩個方向嗎？","張開前掌的姿勢把 3:6 的想見畫出來。頸巾、旅袋和奔跑是插畫想像，書信沒有說雙方此時已經重聚。",[["中文標準譯本 · 帖前 3","https://www.bible.com/bible/312/1TH.3.CSBT"],["和合本修訂版・神版 · 帖前 3","https://www.bible.com/bible/2625/1TH.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 帖前 3","https://www.bible.com/zh-TW/bible/40/1TH.3.CNV"],["中文標準譯本 · 帖前 5","https://www.bible.com/bible/312/1TH.5.CSBT"],["和合本修訂版・神版 · 帖前 5","https://www.bible.com/bible/2625/1TH.5.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 帖前 5","https://www.bible.com/zh-TW/bible/40/1TH.5.CNV"],["SBL 希臘文新約｜帖前 3:6–10","https://www.biblegateway.com/passage/?search=1+Thessalonians+3&version=SBLGNT"],["SBL 希臘文新約｜帖前 5:25 及異讀 j","https://www.biblegateway.com/passage/?search=1+Thessalonians+5&version=SBLGNT"],["帖前 3:6｜切切想見和代詞","https://biblehub.com/interlinear/1_thessalonians/3-6.htm"],["帖前 3:10｜祈求與見面","https://biblehub.com/interlinear/1_thessalonians/3-10.htm"],["帖前 5:25｜請為我們禱告","https://biblehub.com/interlinear/1_thessalonians/5-25.htm"],["Thayer｜ἐπιποθέω，渴想","https://biblehub.com/greek/1971.htm"],["The Met · 41.160.450","https://www.metmuseum.org/art/collection/search/253679"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.thessReed=["thessalonians2-pen.jpg","蘆葦筆｜埃及俄克喜林庫斯，羅馬時期，主前 30 年至主後 364 年。左邊的一端漸尖，顏色也較深。用這件書寫工具來想像親手寫字的動作，無從確認寫這封信的人拿的是哪一種筆。","The Met · 97.4.99 · Gift of Egypt Exploration Fund, 1897 · CC0","https://www.metmuseum.org/art/collection/search/568213"]
registerStudyExtras([["greetreed","問安的蘆葦筆",[11209],"thessReed","帖撒羅尼迦後書 3:14–18","2TH/3","誰給誰留下記號？","在第 14 節找「記下」，第 17 節找「為記」。兩次要辨認的分別是誰？","σημειοῦσθε（sēmeiousthe，留意、記下）是向大家發出的吩咐，要留意不聽從這封信的人。第 15 節隨即提醒，要當他是弟兄。幾行後，寫信的人也讓收信人辨認自己。σημεῖον（sēmeion，記號）指向那句親筆問安。兩個字彼此呼應，前一個動詞卻不一定指拿筆登記。只有後一處明說親筆。","再看第 16 和 18 節。夾在兩句祝福之間的親筆問安，前後各有哪幾個字把收信人全都包括在內？","筆的細長輪廓參考埃及實物。紙、墨水壺與筆痕屬插畫想像。沒有依照保羅真跡，也不能單憑這句問安裁定成書爭議。",[["中文標準譯本 · 帖後 3","https://www.bible.com/bible/312/2TH.3.CSBT"],["和合本修訂版・神版 · 帖後 3","https://www.bible.com/bible/2625/2TH.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 帖後 3","https://www.bible.com/zh-TW/bible/40/2TH.3.CNV"],["SBL 希臘文新約｜帖後 3:14–18","https://www.biblegateway.com/passage/?search=2+Thessalonians+3&version=SBLGNT"],["帖後 3:14｜記下","https://biblehub.com/interlinear/2_thessalonians/3-14.htm"],["帖後 3:17｜親筆和記號","https://biblehub.com/interlinear/2_thessalonians/3-17.htm"],["Thayer｜σημειόω，留意","https://biblehub.com/greek/4593.htm"],["Thayer｜σημεῖον，記號","https://biblehub.com/greek/4592.htm"],["Cambridge Bible for Schools and Colleges｜帖後 3:17 親筆問安","https://biblehub.com/commentaries/2_thessalonians/3-17.htm"],["NET Bible｜帖後 3:17 註 20","https://www.biblegateway.com/passage/?search=2+Thessalonians+3&version=NET"],["The Met · 97.4.99","https://www.metmuseum.org/art/collection/search/568213"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.doughpaws="奶白色貓咪有深啡耳朵和前掌，繫白頭巾，穿綠圍裙，在木板上揉麵。"
exhibits.thessGood=["thessalonians2-flour.jpg","製作麵粉的陶像｜塞浦路斯，約主前 600–480 年。右邊的人用石磨穀物，旁邊的人面前有篩子。一塊餅要經過多少人的手？這是較早期的生活場景，並不能確定帖撒羅尼迦信徒的職業。","The Met · 74.51.1643 · The Cesnola Collection, Purchased by subscription, 1874–76 · CC0","https://www.metmuseum.org/art/collection/search/241198"]
registerStudyExtras([["doughpaws","行善旅伴",[11206,11209],"thessGood","帖撒羅尼迦後書 1:11–12","2TH/1","行善的人也需要甚麼？","先找第一章為教會祈求的兩件事，再翻到第三章。讀完有些人要自己做工吃飯以後，下一句特別叫誰不要灰心？","1:11 的 ἀγαθωσύνης（agathōsynēs，良善）接在心願之後，寫信的人願神用大能成全這些美意和出於信心的工作。到 3:13，καλοποιοῦντες（kalopoiountes，行美善的事）換了另一個字。讀到這裏，教會已經聽了不少需要糾正的事。開頭為他們求力量的那一位，現在仍鼓勵他們繼續做好事。","從 3:12 再讀到 15 節。要勸戒的那個人，仍要怎樣稱呼他？一邊劃好界線，一邊繼續行善，可以怎樣做？","揉麵取意於 3:12 的「自己的餅」，可參中文標準譯本旁註。造型、圍裙與木板都是想像。不能把不肯做工的指責套在找不到工作或沒有氣力工作的人身上。",[["中文標準譯本 · 帖後 1","https://www.bible.com/bible/312/2TH.1.CSBT"],["和合本修訂版・神版 · 帖後 1","https://www.bible.com/bible/2625/2TH.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 帖後 1","https://www.bible.com/zh-TW/bible/40/2TH.1.CNV"],["中文標準譯本 · 帖後 3","https://www.bible.com/bible/312/2TH.3.CSBT"],["和合本修訂版・神版 · 帖後 3","https://www.bible.com/bible/2625/2TH.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 帖後 3","https://www.bible.com/zh-TW/bible/40/2TH.3.CNV"],["SBL 希臘文新約｜帖後 1:11–12","https://www.biblegateway.com/passage/?search=2+Thessalonians+1&version=SBLGNT"],["SBL 希臘文新約｜帖後 3:12–16","https://www.biblegateway.com/passage/?search=2+Thessalonians+3&version=SBLGNT"],["帖後 1:11｜良善與工作","https://biblehub.com/interlinear/2_thessalonians/1-11.htm"],["帖後 3:13｜行善","https://biblehub.com/interlinear/2_thessalonians/3-13.htm"],["Thayer｜καλοποιέω，行美善的事","https://biblehub.com/greek/2569.htm"],["帖後 3:13｜逐節註釋，行善和援助的關係","https://biblehub.com/commentaries/2_thessalonians/3-13.htm"],["The Met · 74.51.1643","https://www.metmuseum.org/art/collection/search/241198"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.johnJars=["john-jar.jpg","石製長頸瓶｜埃及孟斐斯，主前 30 至主後 364 年間，石灰華。試用手比一比瓶高，只有 12.6 厘米。單看「石製」猜不到容積。約翰另寫出每口缸的容量，這件小瓶跟加利利的大水缸用途和出處都不可混同。","The Met · 14.4.17 · Gift of The Egyptian Research Account and British School of Archaeology in Egypt, 1914 · CC0","https://www.metmuseum.org/art/collection/search/569161"]
registerStudyExtras([["sixstonejars","六口石缸",[11215],"johnJars","約翰福音 2:6–9","JHN/2","要搬多少水？","先把手指放在第 6 節的「每」字上，再找第 7 節說水加到哪裏。","ἀνά（ana）把兩三個量器的容量分給每一口缸。《中文標準譯本》旁註說，一個量器約合 39 公升。六口合起來，可以容四百多至七百多公升。說到用人怎樣裝水，約翰還寫上 ἕως ἄνω（heōs anō），一直到頂。數字讓我們看見，宴會總管嚐到酒之前，有人按耶穌的話做了多少工。至於賓客喝了多少，經文沒有說。","把第 9 節寫用人的那幾個字蓋住。現在讀者和宴會總管，各知道甚麼？再把手移開，誰也知道酒從哪裏來？","六口、石製、潔淨之用和盛滿水見於經文。兩排、色澤和缸形取自想像。拿撒勒附近確有羅馬時代的白堊石器作坊，不能由此斷定這六口缸出自哪裏。",[["中文標準譯本 · 約 2","https://www.bible.com/bible/312/JHN.2.CSBT"],["和合本修訂版・神版 · 約 2","https://www.bible.com/bible/2625/JHN.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 約 2","https://www.bible.com/bible/40/JHN.2.CNV"],["約 2:6｜每一口與量器","https://biblehub.com/interlinear/john/2-6.htm"],["約 2:7｜一直到頂","https://biblehub.com/interlinear/john/2-7.htm"],["SBL 希臘文新約｜約 2:6–9","https://biblehub.com/sbl/john/2.htm"],["NET Bible｜約 2:6–9，容量與用人","https://www.biblegateway.com/passage/?search=John+2&version=NET"],["Biblical Archaeology Society｜Einot Amitai 石器作坊","https://www.biblicalarchaeology.org/dig/einot-amitai/"],["The Met · 14.4.17","https://www.metmuseum.org/art/collection/search/569161"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.garlandpaws="三色貓穿玫瑰色繡花背心，手捧一串白花，笑着側起耳朵。"
exhibits.johnHearing=["john-ears.jpg","男孩大理石胸像｜羅馬，約主後 35–50 年。沿着一排細密的髮絲看過去，雕刻家在兩旁留了多少位置給耳朵？相片定住了人的樣子，文字卻能讓我們跟着聲音走。這位男孩的身分與福音書無關。","The Met · 32.100.471 · The Friedsam Collection, Bequest of Michael Friedsam, 1931 · CC0","https://www.metmuseum.org/art/collection/search/253379"]
registerStudyExtras([["garlandpaws","聽聲旅伴",[11214,11218],"johnHearing","約翰福音 1:35–39","JHN/1","這回輪到約翰聽","在紙上寫下「說話的」和「聽見的」。第一次把約翰寫在哪邊？第二次呢？","ἤκουσαν（ēkousan，他們聽見了）說的是兩個門徒。他們聽見自己的老師說話，腳步就跟着耶穌去了。到了門徒提起眾人去向的時候，約翰用婚宴講自己的位置。這次他把自己比作站着聽的朋友。ἀκούων（akouōn，聽着）和第一處用的是同一個動詞。原來請人聽他作證的約翰，自己也有一把聲音最想聽見。","第 3 章裏，門徒帶來的是眾人往哪裏去的消息。約翰的比喻卻把注意力帶到誰的聲音？試讀出第 29 節最後半句的心情。","笑臉來自朋友聽見新郎的喜樂。花串和禮服是插畫想像，沒有用來重構當時的婚禮。",[["中文標準譯本 · 約 1","https://www.bible.com/bible/312/JHN.1.CSBT"],["和合本修訂版・神版 · 約 1","https://www.bible.com/bible/2625/JHN.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 約 1","https://www.bible.com/zh-TW/bible/40/JHN.1.CNV"],["中文標準譯本 · 約 3","https://www.bible.com/bible/312/JHN.3.CSBT"],["和合本修訂版・神版 · 約 3","https://www.bible.com/bible/2625/JHN.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 約 3","https://www.bible.com/zh-TW/bible/40/JHN.3.CNV"],["約 1:37｜兩個門徒聽見","https://biblehub.com/interlinear/john/1-37.htm"],["約 3:29｜朋友站着聽","https://biblehub.com/interlinear/john/3-29.htm"],["Thayer｜ἀκούω 及兩處例句","https://biblehub.com/greek/191.htm"],["SBL 希臘文新約｜約 1:35–39","https://biblehub.com/sbl/john/1.htm"],["SBL 希臘文新約｜約 3:26–30","https://biblehub.com/sbl/john/3.htm"],["The Met · 32.100.471","https://www.metmuseum.org/art/collection/search/253379"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.staycatpaws="長毛深啡貓穿綠色金邊斗篷，兩隻白前掌搭在小行囊上，抬頭坐着。"
exhibits.johnStay=["john-soles.jpg","皮革涼鞋底｜拜占庭時期埃及哈里傑綠洲，主後四至七世紀。左邊保留了腳掌的輪廓，右邊已經斷開。從第 6 章找一個跟腳步有關的動詞。這是後世的穿用物，無從知道門徒穿哪種鞋。","The Met · 25.10.23.1a–c · Rogers Fund, 1925 · CC0","https://www.metmuseum.org/art/collection/search/479348"]
registerStudyExtras([["staycatpaws","留下旅伴",[11220,11226],"johnStay","約翰福音 4:39–42","JHN/4","誰請誰留下？","城裏的人請耶穌留下。換了耶穌開口問十二個人，祂有沒有用同一個字？","第 4 章一句之內兩次用 μένω（menō，住下）。先是城裏的人請耶穌住下，然後祂真的住了兩天。他們有機會親耳聽見祂。到第 6 章，聽過耶穌說話的門徒，有許多不再跟祂同行。耶穌問那十二個人想不想走。彼得回答時說 πρὸς τίνα（pros tina），直譯是「到誰那裏」。他想到的是一位有永生之道的主。","先在兩段圈出「我們」。哪一群人說自己親自聽見？哪一個人代表同伴回答？再讀到第 71 節，彼得可以替所有人決定去留嗎？","坐下的貓仍把行囊放在腳邊。披風和行李是插畫想像。願意繼續同行，可能還要走很遠。",[["中文標準譯本 · 約 4","https://www.bible.com/bible/312/JHN.4.CSBT"],["和合本修訂版・神版 · 約 4","https://www.bible.com/bible/2625/JHN.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 約 4","https://www.bible.com/zh-TW/bible/40/JHN.4.CNV"],["中文標準譯本 · 約 6","https://www.bible.com/bible/312/JHN.6.CSBT"],["和合本修訂版・神版 · 約 6","https://www.bible.com/bible/2625/JHN.6.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 約 6","https://www.bible.com/zh-TW/bible/40/JHN.6.CNV"],["約 4:40｜請求與回應","https://biblehub.com/interlinear/john/4-40.htm"],["Thayer｜μένω，住下","https://biblehub.com/greek/3306.htm"],["約 6:66｜不再同行","https://biblehub.com/interlinear/john/6-66.htm"],["約 6:67｜你們也想離開嗎","https://biblehub.com/interlinear/john/6-67.htm"],["約 6:68｜到誰那裏去","https://biblehub.com/interlinear/john/6-68.htm"],["SBL 希臘文新約｜約 4","https://biblehub.com/sbl/john/4.htm"],["SBL 希臘文新約｜約 6","https://biblehub.com/sbl/john/6.htm"],["The Met · 25.10.23.1a–c","https://www.metmuseum.org/art/collection/search/479348"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.roundcanpaws="藍灰色小虎斑繫薄荷綠頸巾，提着金黃色灑水壺，壺嘴落下三滴水。"
exhibits.corinthianWater=["corinthians1-pot.jpg","澆水壺｜英國，十六至十七世紀，施釉陶器。找找壺嘴。館方說，水是從壺底的小孔灑出來的。用拇指按住上面的小口，水就留在壺裏。這是後世的澆水工具，不能據此推想亞波羅用過哪種壺。","The Met · 52.46.1 · Rogers Fund, 1952 · CC0","https://www.metmuseum.org/art/collection/search/468390"]
registerStudyExtras([["roundcanpaws","分工旅伴",[11230,11231],"corinthianWater","哥林多前書 3:5–9","1CO/3","灑水壺還沒提起來以前","讀「我栽種了」之前，往上看半節。保羅說了哪一個比栽種、澆灌還早的動作？","第 3 章先有 ἔδωκεν（edōken，給了）。主分給各人，各人才有不同的工作。到了第 4 章，保羅又把自己和亞波羅放在一起，這次把問題送到讀信的人手上。ἔλαβες（elabes，你領受了）一句裏出現兩次，問的是單數的「你」。原來給工人分高下的人，自己手上也拿着領來的東西。","找出 3:8 的「各人」和 4:7 的「你」。認真看待每個人的勞苦，跟拿領受的東西來自誇，差在哪裏？","前掌捧着壺、三滴水正落下，畫的是澆灌這一份。壺形出於想像，田地是保羅用來形容教會的比喻。",[["中文標準譯本 · 林前 3","https://www.bible.com/bible/312/1CO.3.CSBT"],["和合本修訂版・神版 · 林前 3","https://www.bible.com/bible/2625/1CO.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林前 3","https://www.bible.com/zh-TW/bible/40/1CO.3.CNV"],["中文標準譯本 · 林前 4","https://www.bible.com/bible/312/1CO.4.CSBT"],["和合本修訂版・神版 · 林前 4","https://www.bible.com/bible/2625/1CO.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林前 4","https://www.bible.com/zh-TW/bible/40/1CO.4.CNV"],["林前 3:5｜主給各人","https://biblehub.com/interlinear/1_corinthians/3-5.htm"],["林前 3:8｜各人的勞苦","https://biblehub.com/interlinear/1_corinthians/3-8.htm"],["林前 4:7｜領受與自誇","https://biblehub.com/interlinear/1_corinthians/4-7.htm"],["SBL 希臘文新約｜林前 3","https://biblehub.com/sbl/1_corinthians/3.htm"],["SBL 希臘文新約｜林前 4","https://biblehub.com/sbl/1_corinthians/4.htm"],["The Met · 52.46.1","https://www.metmuseum.org/art/collection/search/468390"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.corinthianBoxing=["corinthians1-boxer.jpg","雙耳陶罐殘片｜希臘阿提卡，約主前 550–525 年，黑繪。試找拳手舉起來的手，館方特別指出手上纏着皮條。畫家讓人想到下一拳會落在哪裏。這幅畫比保羅早了五六百年，不能用來確定他那年代哥林多的拳賽裝備。","The Met · 57.12.9a–d · Gift of Ernest Brummer, 1957 · CC0","https://www.metmuseum.org/art/collection/search/254947"]
registerStudyExtras([["boxingwraps","拳手的纏帶",[11237],"corinthianBoxing","哥林多前書 9:24–27","1CO/9","這一拳打向誰？","第 26 節很適合分兩口氣來讀。先讀跑步，再讀鬥拳。兩句的步伐聽起來有多像？","兩次 οὕτως（houtōs，這樣）各帶着一個動作。先是我這樣跑，接着是我這樣出拳。跑的人有目標，揮拳的人也不會只打空氣。聽到這裏，我們也許在等保羅說出對手的名字。下一句他卻說到自己的身體。賽場上的比喻把傳福音的人也放在考驗之下。保羅要管束自己，沒有吩咐人傷害身體。","讀第 19、22、23 節，看看保羅願意為誰放下權利。若把這些人當成非要打敗的對手，整個比喻會變成怎樣？","鬥拳見於第 26 節。纏帶取意自古希臘陶畫。兩卷皮條的顏色、捲法和縫線出自想像。",[["中文標準譯本 · 林前 9","https://www.bible.com/bible/312/1CO.9.CSBT"],["和合本修訂版・神版 · 林前 9","https://www.bible.com/bible/2625/1CO.9.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林前 9","https://www.bible.com/zh-TW/bible/40/1CO.9.CNV"],["林前 9:26｜兩次「這樣」","https://biblehub.com/interlinear/1_corinthians/9-26.htm"],["林前 9:27｜我的身體","https://biblehub.com/interlinear/1_corinthians/9-27.htm"],["Thayer｜πυκτεύω，鬥拳","https://biblehub.com/greek/4438.htm"],["SBL 希臘文新約｜林前 9","https://biblehub.com/sbl/1_corinthians/9.htm"],["J. J. Lias｜保羅的目標","https://biblehub.com/commentaries/cambridge/1_corinthians/9.htm"],["The Met · 57.12.9a–d","https://www.metmuseum.org/art/collection/search/254947"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.placepaws="穿藍紫圍裙的三色小貓在紅白格子布上擺好一個青綠色的碗，又拿來第二個。"
exhibits.corinthianSeat=["corinthians1-bowl.jpg","紅陶碗｜羅馬，約主後 10–50 年。從側面可以看見微微翻出的碗沿和圈足，卻看不到碗底。館方說底部有個腳印形的製作者印記。知道誰造了碗，也未必知道誰用過它。這裏只借一件當時的餐具幫助觀察，不把它認作哥林多教會的器皿。","The Met · 2002.283 · Purchase, David L. Klein Jr. Memorial Foundation Inc. Gift, 2002 · CC0","https://www.metmuseum.org/art/collection/search/257612"]
registerStudyExtras([["placepaws","同席旅伴",[11236,11240],"corinthianSeat","哥林多前書 8:9–11","1CO/8","擺第二個碗的時候","試用手遮着第 8 章第 10 節的「你」。有人看見了誰在坐席？換到第 11 章第 33 節，吃飯前要等誰？","保羅設想有人看見一個基督徒在偶像的廟裏坐席。這裏的 σὲ（se，你）是單數。即使只看見一個人這樣吃，旁觀的人也可能跟着吃下去，傷了自己的良心。到了教會聚集吃主的晚餐，保羅用上 ἀλλήλους（allēlous，彼此）。這個詞要有兩個人或更多人才說得通。兩頓飯的場合不同，讀信的人卻都要從自己的那一份望出去。","讀 8:11 和 11:22。保羅怎樣介紹那位受影響的弟兄？又怎樣形容聚會中受羞辱的人？","格子布、圍裙和兩個青綠色的碗是插畫想像。手上還有一個碗，提醒我們讀「彼此」的時候想起另一個人。",[["中文標準譯本 · 林前 8","https://www.bible.com/bible/312/1CO.8.CSBT"],["和合本修訂版・神版 · 林前 8","https://www.bible.com/bible/2625/1CO.8.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林前 8","https://www.bible.com/zh-TW/bible/40/1CO.8.CNV"],["中文標準譯本 · 林前 11","https://www.bible.com/bible/312/1CO.11.CSBT"],["和合本修訂版・神版 · 林前 11","https://www.bible.com/bible/2625/1CO.11.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林前 11","https://www.bible.com/zh-TW/bible/40/1CO.11.CNV"],["林前 8:10｜單數的你","https://biblehub.com/interlinear/1_corinthians/8-10.htm"],["林前 11:33｜彼此等待","https://biblehub.com/interlinear/1_corinthians/11-33.htm"],["SBL 希臘文新約｜林前 8","https://biblehub.com/sbl/1_corinthians/8.htm"],["SBL 希臘文新約｜林前 11","https://biblehub.com/sbl/1_corinthians/11.htm"],["The Met · 2002.283","https://www.metmuseum.org/art/collection/search/257612"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.loadpaws="繫紫色頸巾的橘虎斑貓按穩藍色布卷，繫綠色頸巾的黑白貓低頭繫繩。"
exhibits.corinthianLoad=["corinthians1-bundle.jpg","搬運紙莎草的男子｜埃及阿瑪爾納時期，約主前 1347–1330 年，石灰岩浮雕，彩繪大多屬近代。沿着草束的下緣找找托住它的手。殘片所見的身體很少，卻讓我們看出搬運的動作。這是古埃及的勞動圖像，沒有描繪保羅的同工。","The Met · 1991.237.67 · Gift of Mr. and Mrs. Jonathan P. Rosen, 1991 · CC0","https://www.metmuseum.org/art/collection/search/544986"]
registerStudyExtras([["loadpaws","同勞旅伴",[11241,11247],"corinthianLoad","哥林多前書 12:22–26","1CO/12","三個人來了，兩地的人都快慰","讀到有人得光榮，數數有多少肢體跟着快樂。再翻到信末，司提法那、福徒拿都和亞該古去見保羅，誰的心得到安慰？","保羅寫 ἀνέπαυσαν（anepausan，使人舒暢），接下來先寫「我的心靈」，再添上 καὶ τὸ ὑμῶν（kai to hymōn），「還有你們的」。後半句連「心靈」這個名詞也省了，兩邊共用一個。第 12 章說一個肢體得光榮，全身一同快樂。到信末，保羅寫自己的喜悅時，還記得遠在哥林多的弟兄姊妹也有一份。","分別找出 16:16、18 的「這樣的人」。除了寫下名字的三位，還有哪些人的勞苦值得教會留意？","一隻按穩布卷，另一隻把繩子繫好，兩隻貓分工完成同一件事。布卷、繩結和頸巾都是想像。信裏沒有交代三位來客攜帶甚麼，也沒有說他們就是第 12 章所指看似軟弱的肢體。",[["中文標準譯本 · 林前 12","https://www.bible.com/bible/312/1CO.12.CSBT"],["和合本修訂版・神版 · 林前 12","https://www.bible.com/bible/2625/1CO.12.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林前 12","https://www.bible.com/zh-TW/bible/40/1CO.12.CNV"],["中文標準譯本 · 林前 16","https://www.bible.com/bible/312/1CO.16.CSBT"],["和合本修訂版・神版 · 林前 16","https://www.bible.com/bible/2625/1CO.16.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林前 16","https://www.bible.com/zh-TW/bible/40/1CO.16.CNV"],["林前 12:26｜一同快樂","https://biblehub.com/interlinear/1_corinthians/12-26.htm"],["林前 16:16｜一起工作和勞苦","https://biblehub.com/interlinear/1_corinthians/16-16.htm"],["林前 16:18｜我的和你們的","https://biblehub.com/interlinear/1_corinthians/16-18.htm"],["Thayer｜ἀναπαύω，使人得安舒","https://biblehub.com/greek/373.htm"],["SBL 希臘文新約｜林前 12","https://biblehub.com/sbl/1_corinthians/12.htm"],["SBL 希臘文新約｜林前 16","https://biblehub.com/sbl/1_corinthians/16.htm"],["J. J. Lias｜林前 16:18 兩地的喜樂","https://biblehub.com/commentaries/cambridge/1_corinthians/16.htm"],["The Met · 1991.237.67","https://www.metmuseum.org/art/collection/search/544986"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.corinthianClay=["corinthians2-clay.jpg","雙耳陶罐｜羅馬，主後一世紀後半，東方紅陶。看兩個把手之間，再沿罐肩找一圈圈的刻線。陶器也可以製作得很講究。經文只說材料，沒有說它一定粗糙、缺角或裂開了。","The Met · 17.194.856 · Gift of J. Pierpont Morgan, 1917 · CC0","https://www.metmuseum.org/art/collection/search/250082"]
registerStudyExtras([["earthenpair","瓦器裏的寶貝",[11251],"corinthianClay","哥林多後書 4:6–12","2CO/4","一件寶貝，幾個瓦器？","讀第 7 節，中文的「寶貝」和「瓦器」都不用說出數目。如果將它們畫出來，哪一樣要畫多於一個？","這寶貝 τὸν θησαυρὸν τοῦτον（ton thēsauron touton）用單數。「在瓦器裏」的 ἐν ὀστρακίνοις σκεύεσιν（en ostrakinois skeuesin）卻用複數。往下讀，保羅說「我們」，還說到我們必死的肉身。讀者看見幾個處處受壓、會倒下的人，在他們身上顯明的卻是同一位耶穌的生命。","用手指依次點着第 7、10、11 節的「在……裏」和「在……上」。第 12 節再提到「在」的時候，哪一群人也出現了？","雙耳、罐肩的線紋取意自館藏，大小不同的兩個罐表示複數。金光讓人想起第 6 節，沒有把寶貝畫成金錢或指定一件實物。",[["中文標準譯本 · 林後 4","https://www.bible.com/bible/312/2CO.4.CSBT"],["和合本修訂版・神版 · 林後 4","https://www.bible.com/bible/2625/2CO.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林後 4","https://www.bible.com/zh-TW/bible/40/2CO.4.CNV"],["SBL 希臘文新約｜林後 4","https://biblehub.com/sbl/2_corinthians/4.htm"],["林後 4:7｜單數和複數","https://biblehub.com/interlinear/2_corinthians/4-7.htm"],["林後 4:10｜在我們身上","https://biblehub.com/interlinear/2_corinthians/4-10.htm"],["林後 4:11｜必死的肉身","https://biblehub.com/interlinear/2_corinthians/4-11.htm"],["Thayer｜ὀστράκινος，陶製的","https://biblehub.com/greek/3749.htm"],["The Met · 17.194.856","https://www.metmuseum.org/art/collection/search/250082"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.visitpaws="奶白色小貓穿橙色斗篷，挎着小皮包，推開青綠色的門，朝屋裏揮手。"
exhibits.titusDoor=["corinthians2-key.jpg","銅鑰匙｜羅馬，主後一世紀。試沿着上端的圓環，找到下端突出的齒。這件小物只有 4.3 厘米。經文說主為保羅開了門，用的是比喻，沒有說他在特羅亞拿到了甚麼鑰匙。","The Met · 74.51.5359 · The Cesnola Collection, Purchased by subscription, 1874–76 · CC0","https://www.metmuseum.org/art/collection/search/244238"]
registerStudyExtras([["visitpaws","探望旅伴",[11249,11254],"titusDoor","哥林多後書 2:12–13","2CO/2","開了門，還欠一個人","把第 2 章第 13 節的地名接到第 7 章第 5 節。保羅已離開特羅亞，有一樣感受也跟他走到馬其頓。你找得到嗎？","兩處都用到 ἄνεσιν（anesin，安寧）。第一次，保羅說自己心裏沒有安寧，還特別說「我的弟兄提多」。第二次，他寫到我們的身體沒有安寧，連外面的紛爭和裏面的懼怕也一起寫進去。後來經文說神安慰了他們。兩句中間相隔好幾章，在故事裏，那個一直等不到的人終於來了。","把 7:6 和 7:7 分開讀一次。提多到達，已是一重安慰。他所帶來的另一重安慰，又是在哪裏得到的？","推門的動作讓人想到有人來探望。門的顏色、斗篷和小背包都是想像，福音的門開在特羅亞，提多與保羅相見卻是在馬其頓。",[["中文標準譯本 · 林後 2","https://www.bible.com/bible/312/2CO.2.CSBT"],["和合本修訂版・神版 · 林後 2","https://www.bible.com/bible/2625/2CO.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林後 2","https://www.bible.com/bible/40/2CO.2.CNV"],["中文標準譯本 · 林後 7","https://www.bible.com/bible/312/2CO.7.CSBT"],["和合本修訂版・神版 · 林後 7","https://www.bible.com/bible/2625/2CO.7.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林後 7","https://www.bible.com/zh-TW/bible/40/2CO.7.CNV"],["林後 2:13｜我的靈","https://biblehub.com/interlinear/2_corinthians/2-13.htm"],["林後 7:5｜我們的身體","https://biblehub.com/interlinear/2_corinthians/7-5.htm"],["林後 7:6｜提多到來","https://biblehub.com/interlinear/2_corinthians/7-6.htm"],["Thayer｜ἄνεσις，安寧","https://biblehub.com/greek/425.htm"],["SBL 希臘文新約｜林後 2","https://biblehub.com/sbl/2_corinthians/2.htm"],["SBL 希臘文新約｜林後 7","https://biblehub.com/sbl/2_corinthians/7.htm"],["The Met · 74.51.5359","https://www.metmuseum.org/art/collection/search/244238"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.corinthianWindow=["corinthians2-basket.jpg","編筐｜埃及底比斯，約主前 1300–1080 年，棕櫚和草。留意筐身一圈一圈的編紋。館方記錄修復後直徑只有 14.5 厘米。這個小筐能讓人細看編法，大小、材料和用途都不能套用在保羅乘坐的筐子上。","The Met · 28.3.24 · Rogers Fund, 1928 · CC0","https://www.metmuseum.org/art/collection/search/551915"]
registerStudyExtras([["wallbasket","城牆下的筐子",[11259],"corinthianWindow","哥林多後書 11:30–33","2CO/11","誰把筐子放下去？","看一看窗口，再留意最後一句。保羅有沒有說握着繩子的人是誰？","先讀 ἐχαλάσθην（echalasthēn，我被縋下），停一停，跟着讀 ἐξέφυγον（exephygon，我逃脫了）。兩個動詞都是第一人稱單數，前一個用被動，後一個用主動。提督守住了城，保羅卻從城牆上的窗口出去。說自己逃脫的時候，他也把自己放在一個得靠別人才能下去的筐子裏。","從第 32 節倒回第 30 節。若只留下「我逃脫了」，讀者還容易看出保羅想誇的是甚麼嗎？","窗口、城牆和筐子見於經文。繩子怎樣繫、筐口多寬、牆有多高都沒有交代。箭頭表示向下，沒有按比例畫出距離。",[["中文標準譯本 · 林後 11","https://www.bible.com/ja/bible/312/2CO.11.CSBT"],["和合本修訂版・神版 · 林後 11","https://www.bible.com/bible/2625/2CO.11.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林後 11","https://www.bible.com/zh-TW/bible/40/2CO.11.CNV"],["林後 11:32｜守城的人","https://biblehub.com/interlinear/2_corinthians/11-32.htm"],["林後 11:33｜動詞的語態","https://biblehub.com/interlinear/2_corinthians/11-33.htm"],["Thayer｜χαλάω，縋下","https://biblehub.com/greek/5465.htm"],["Thayer｜σαργάνη，編成的筐子","https://biblehub.com/greek/4553.htm"],["SBL 希臘文新約｜林後 11","https://biblehub.com/sbl/2_corinthians/11.htm"],["The Met · 28.3.24","https://www.metmuseum.org/art/collection/search/551915"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.mendpaws="灰白長毛貓繫粉紅色頸巾，低頭用紅線把心形補丁縫在黃色條紋毯子的破口上。"
exhibits.corinthianRepair=["corinthians2-darn.jpg","織補習作｜美國，Esther Smith，1814 年。沿四邊找出一格格針法。館方指出，不同格子練習模仿不同的織紋，好修補各樣布料。這件習作讓我們想像修補需要的耐心，並非保羅信中所指的器物。","The Met · 57.122.49 · Bequest of Mabel Herbert Harper, 1957 · CC0","https://www.metmuseum.org/art/collection/search/14063"]
registerStudyExtras([["mendpaws","造就旅伴",[11255,11262],"corinthianRepair","哥林多後書 8:10–12","2CO/8","事情辦成了，人又怎樣？","看看「完成」和「完全」。如果一筆捐款已經收齊，第 13 章的禱告還有需要嗎？","第 8 章的 ἐπιτελέσατε（epitelesate，辦成）催促大家把去年有心要做的事做完，還說要按自己所有的去辦。到第 13 章，保羅為他們求 κατάρτισιν（katartisin，得以完全）。兩個詞在希臘文裏並不同根。前一句指向那件未完的事，後一句關心的是整個群體。即使保羅自己看來軟弱，見到他們剛強，他就歡喜。","把 13:9 的祈求接到第 11 節的勸勉。若把「完全」放在「同心合意」和「彼此和睦」旁邊，這個群體還有甚麼需要修補？","小貓縫上補丁，讓人想起一個群體需要修補的關係。針線、紅心、毯子都是畫者的比喻，保羅在這裏沒有教人縫紉。",[["中文標準譯本 · 林後 8","https://www.bible.com/bible/312/2CO.8.CSBT"],["和合本修訂版・神版 · 林後 8","https://www.bible.com/bible/2625/2CO.8.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林後 8","https://www.bible.com/zh-TW/bible/40/2CO.8.CNV"],["中文標準譯本 · 林後 13","https://www.bible.com/bible/312/2CO.13.CSBT"],["和合本修訂版・神版 · 林後 13","https://www.bible.com/bible/2625/2CO.13.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 林後 13","https://www.bible.com/zh-TW/bible/40/2CO.13.CNV"],["林後 8:11｜辦成","https://biblehub.com/interlinear/2_corinthians/8-11.htm"],["林後 13:9｜所求的事","https://biblehub.com/interlinear/2_corinthians/13-9.htm"],["林後 13:11｜末段的勸勉","https://biblehub.com/interlinear/2_corinthians/13-11.htm"],["Thayer｜ἐπιτελέω","https://biblehub.com/greek/2005.htm"],["Thayer｜κατάρτισις","https://biblehub.com/greek/2676.htm"],["SBL 希臘文新約｜林後 8","https://www.biblegateway.com/passage/?search=2+Corinthians+8&version=SBLGNT"],["SBL 希臘文新約｜林後 13","https://biblehub.com/sbl/2_corinthians/13.htm"],["The Met · 57.122.49","https://www.metmuseum.org/art/collection/search/14063"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.lenspaws="奶白斑貓繫着綠色領結，用放大鏡細讀攤開的書，一對眼睛睜得圓圓的。"
exhibits.johnReadingLens=["john-lens.jpg","雙鏡片放大鏡｜法國，約 1780 年，金、琺瑯與玻璃。看看中間的綠色小盒，兩片鏡可以各自轉出來，放大的程度也不同。借這件後世的閱讀用具，試試兩次只看律法旁邊的幾個字。","The Met · 2019.283.104 · Bequest of Mrs. Charles Wrightsman, 2019 · CC0","https://www.metmuseum.org/art/collection/search/825829"]
registerStudyExtras([["lenspaws","查問旅伴",[11267,11269],"johnReadingLens","約翰福音 7:50–52","JHN/7","誰說「我們的律法」？","把兩處「律法」前面幾個字遮起來。兩次說話的人和聽話的人分別是誰？再把手移開。","尼哥德慕是他們當中的一人。他用 ἡμῶν（hēmōn，我們的），把自己也放進去，問大家有沒有先聽過當事人的話。耶穌對質疑他為自己作見證的人說，ὑμετέρῳ（hymeterō，你們的）。他拿對方也承認的準則來回應，還請他們數一數，有誰為他作見證。單憑「你們的」幾個字，倒看不出耶穌要把律法推開。","第 7 章的聽眾叫尼哥德慕去查考。他們有沒有回答他的問題？第 8 章的耶穌又怎樣回答見證人的數目問題？","放大鏡提醒我們留意小字。貓、領結和這本小書是插畫想像，鏡片只畫了一片。",[["中文標準譯本 · 約 7","https://www.bible.com/bible/312/JHN.7.CSBT"],["和合本修訂版・神版 · 約 7","https://www.bible.com/bible/2625/JHN.7.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 約 7","https://www.bible.com/zh-TW/bible/40/JHN.7.CNV"],["中文標準譯本 · 約 8","https://www.bible.com/bible/312/JHN.8.CSBT"],["和合本修訂版・神版 · 約 8","https://www.bible.com/bible/2625/JHN.8.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 約 8","https://www.bible.com/zh-TW/bible/40/JHN.8.CNV"],["SBL 希臘文新約｜約 7","https://biblehub.com/sbl/john/7.htm"],["SBL 希臘文新約｜約 8","https://biblehub.com/sbl/john/8.htm"],["約 7:50｜當中的一位","https://biblehub.com/interlinear/john/7-50.htm"],["約 7:51｜我們的","https://biblehub.com/interlinear/john/7-51.htm"],["約 8:17｜你們的","https://biblehub.com/interlinear/john/8-17.htm"],["約 8:18｜另一位見證人","https://biblehub.com/interlinear/john/8-18.htm"],["A. Plummer｜約 8:17 對聽眾的強調","https://biblehub.com/commentaries/cambridge/john/8.htm"],["The Met · 2019.283.104","https://www.metmuseum.org/art/collection/search/825829"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.lambpaws="橙色虎斑貓穿天藍披肩，頸前有一枚金鈴，邁步往前走。白色小羊緊跟在後面。"
exhibits.johnSheep=["john-sheep.jpg","伏地的羊｜希臘，主前六至五世紀，青銅，高 4.2 厘米。羊的身體伏着，頭卻轉向一旁。若只看這個姿勢，我們怎知道牠會跟誰走？讀比喻時，再找找牠聽見的聲音。","The Met · 1977.194.2 · Gift of Mrs. Helen H. Mertens, 1977 · CC0","https://www.metmuseum.org/art/collection/search/255602"]
registerStudyExtras([["lambpaws","跟隨旅伴",[11272,11273],"johnSheep","約翰福音 9:34–35","JHN/9","出到外面，跟誰走？","在和修本找兩個動作。一個叫人出去，一個叫羊出來。猜猜「趕出去」跟「領出來」還是「放出來」用了同一個希臘動詞？","第 9 章接連兩次說他們把那人趕出去，兩次都是 ἐξέβαλον（exebalon）。到第 10 章，牧人先按名叫羊，領牠們出來。再讀一節，「放出來」的 ἐκβάλῃ（ekbalē）才跟「趕出去」同出一個動詞。為甚麼譯起來有分別？牧人把羊放出來之後，自己也走到前面去了。","那人出到外面，誰找到了他？羊跟着牧人走，牠們憑甚麼認得他？試把兩處接着讀。","小羊的腳步跟着小貓，畫的是一先一後。披肩和鈴鐺屬插畫想像。比喻裏，羊認得的是牧人的聲音。",[["中文標準譯本 · 約 9","https://www.bible.com/bible/312/JHN.9.CSBT"],["和合本修訂版・神版 · 約 9","https://www.bible.com/bible/2625/JHN.9.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 約 9","https://www.bible.com/zh-TW/bible/40/JHN.9.CNV"],["中文標準譯本 · 約 10","https://www.bible.com/bible/312/JHN.10.CSBT"],["和合本修訂版・神版 · 約 10","https://www.bible.com/bible/2625/JHN.10.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 約 10","https://www.bible.com/zh-TW/bible/40/JHN.10.CNV"],["SBL 希臘文新約｜約 9","https://biblehub.com/sbl/john/9.htm"],["SBL 希臘文新約｜約 10","https://biblehub.com/sbl/john/10.htm"],["約 9:34｜趕出去","https://biblehub.com/interlinear/john/9-34.htm"],["約 9:35｜聽見與找到","https://biblehub.com/interlinear/john/9-35.htm"],["約 10:3｜領出來","https://biblehub.com/interlinear/john/10-3.htm"],["約 10:4｜放出來","https://biblehub.com/interlinear/john/10-4.htm"],["Thayer｜ἐκβάλλω","https://biblehub.com/greek/1544.htm"],["Thayer｜ἐξάγω","https://biblehub.com/greek/1806.htm"],["The Met · 1977.194.2","https://www.metmuseum.org/art/collection/search/255602"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.johnLooseBands=["john-bands.jpg","平紋麻布｜埃及塔爾汗，約主前 2649–2465 年。沿着下緣看，布邊有一排鬆開的線。這件織物只供觀察布面的紋理。約翰沒有說拉撒路身上的布料來自哪裏，用甚麼纖維織成。","The Met · 12.187.51 · Gift of The Egyptian Research Account and British School of Archaeology in Egypt, 1912 · CC0","https://www.metmuseum.org/art/collection/search/551052"]
registerStudyExtras([["unboundcloth","解開的布帶",[11276],"johnLooseBands","約翰福音 11:43–44","JHN/11","布還纏在身上","先找手腳上的布，再找臉上的巾。等耶穌吩咐解開的時候，拉撒路已經做了甚麼？","手腳纏着的是 κειρίαις（keiriais，布帶，複數），裹臉用的 σουδαρίῳ（soudariō，巾）卻是單數。再數數聽命的人。大聲呼叫的那一句只點了拉撒路一個人的名。等他出來了，耶穌說「解開他，讓他走」，兩個命令都是向好些人說的。故事到這裏停下來，連誰先伸手也沒有交代。","試在「出來了」停一停，再讀下去。若把布帶提早解開，會錯過耶穌邀請旁人做的哪件事？","圖中用淺色長帶和青色方巾分開兩個詞。布帶取材自經文，紋理參看織物。顏色、折法和鬆開的形狀都是想像，經文沒有記下纏法。",[["中文標準譯本 · 約 11","https://www.bible.com/bible/312/JHN.11.CSBT"],["和合本修訂版・神版 · 約 11","https://www.bible.com/bible/2625/JHN.11.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 約 11","https://www.bible.com/zh-TW/bible/40/JHN.11.CNV"],["SBL 希臘文新約｜約 11","https://biblehub.com/sbl/john/11.htm"],["約 11:43｜呼名","https://biblehub.com/interlinear/john/11-43.htm"],["約 11:44｜兩種布與兩個命令","https://biblehub.com/interlinear/john/11-44.htm"],["Thayer｜κειρία","https://biblehub.com/greek/2750.htm"],["Thayer｜σουδάριον","https://biblehub.com/greek/4676.htm"],["Thayer｜λύω","https://biblehub.com/greek/3089.htm"],["The Met · 12.187.51","https://www.metmuseum.org/art/collection/search/551052"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
palDescriptions.frondpaws="黑白貓穿着紅色金邊短袍，舉起一片綠色棕葉，揮着前掌向前跑。"
exhibits.johnDatePalm=["john-palm.jpg","棕葉扇殘片｜埃及底比斯，主前 664 年或以後。留意由彎邊向內伸展的一列細條。古人還能把棕葉做成扇子。約翰寫的是人拿着棕樹枝去迎接，沒有說他們拿着這種扇子。","The Met · 28.3.126 · Rogers Fund, 1928 · CC0","https://www.metmuseum.org/art/collection/search/552550"]
registerStudyExtras([["frondpaws","迎王旅伴",[11278,11280],"johnDatePalm","約翰福音 12:12–18","JHN/12","哪一件神蹟傳進城？","舉起棕樹枝迎接耶穌的人，怎樣知道墳墓前發生的事？找出「眾人」接連出現的兩處，看看每次他們在做甚麼。","第 17 節先把我們帶到墳墓前，跟耶穌在一起的眾人作見證。第 18 節又說到眾人，這次是聽見消息就去迎接。迎接的緣由只有一件，希臘文 σημεῖον（sēmeion，神蹟）用單數。翻到第 37 節，同一個詞變成複數 σημεῖα（sēmeia）。神蹟多了，接下來寫的卻是不信。","第 42 節開頭有甚麼轉折？如果我們把幾次出現的「他們」全當作同一群人，會漏掉甚麼反應？","貓咪舉起棕葉，讓人想起出迎的動作。牠是歡迎王的其中一員。紅袍、金邊、跑姿和葉片大小屬插畫想像。",[["中文標準譯本 · 約 12","https://www.bible.com/bible/312/JHN.12.CSBT"],["和合本修訂版・神版 · 約 12","https://www.bible.com/bible/2625/JHN.12.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["新譯本 · 約 12","https://www.bible.com/zh-TW/bible/40/JHN.12.CNV"],["SBL 希臘文新約｜約 12","https://biblehub.com/sbl/john/12.htm"],["約 12:13｜棕樹枝","https://biblehub.com/interlinear/john/12-13.htm"],["約 12:17｜作見證","https://biblehub.com/interlinear/john/12-17.htm"],["約 12:18｜聽見","https://biblehub.com/interlinear/john/12-18.htm"],["約 12:37｜神蹟的數","https://biblehub.com/interlinear/john/12-37.htm"],["約 12:42｜然而","https://biblehub.com/interlinear/john/12-42.htm"],["Thayer｜σημεῖον","https://biblehub.com/greek/4592.htm"],["Thayer｜μαρτυρέω","https://biblehub.com/greek/3140.htm"],["The Met · 28.3.126","https://www.metmuseum.org/art/collection/search/552550"],["The Met · 開放授權","https://www.metmuseum.org/hubs/open-access"]]]])
exhibits.romanOpening=["romans-court.jpg","耶路撒冷墓院｜Auguste Salzmann，1854 年，鹽紙相片。試沿岩壁的花紋向下看，在土堆上方有一片深色的陰影。照片題名提到猶大諸王，單憑題名不能確認墓主。這裏只借照片想像岩壁開口的樣子，保羅沒有指明哪座墓。","The Met · Gilman Collection, Gift of The Howard Gilman Foundation, 2005 · 2005.100.373.52 · CC0","https://www.metmuseum.org/art/collection/search/286951"]
registerStudyExtras([
 ["openvoice","敞開的墳墓",[11285],"romanOpening","羅馬書 3:13–19","ROM/3","敞開的和塞住的","哪一張口明明塞滿了東西，還需要堵住？","原文把「敞開的墳墓」放在句首。讀下去才看見，保羅要我們看的竟是人的喉嚨。舌頭玩弄詭詐，嘴唇底下還藏着毒液。到了第 14 節，嘴巴裏已經塞滿咒罵和苦毒。滿了，這些話還會不斷說出來。","試找第 14、19 節兩次出現的 στόμα（stoma，口）。先看「他們」的口裏有甚麼，再看律法說話，要塞住誰的口。讀到「各人」，我們還能站在旁邊，光數別人說錯了幾句話嗎？","經文用敞開的墳墓比喻喉嚨。小圖參考照片中岩壁下的暗處，畫出一個敞着的入口。石階、野草和顏色是想像的，沒有按某一座墓重建。",[["和合本修訂版・神版｜羅馬書 3","https://www.bible.com/bible/2625/ROM.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜羅馬書 3","https://biblehub.com/sbl/romans/3.htm"],["Bible Hub｜羅 3:13，詞序及分詞形態","https://biblehub.com/interlinear/romans/3-13.htm"],["Thayer｜τάφος 第 2 義，羅 3:13 的比喻","https://biblehub.com/greek/5028.htm"],["Bible Hub｜羅 3:14，口裏充滿","https://biblehub.com/interlinear/romans/3-14.htm"],["Bible Hub｜羅 3:19，各人的口","https://biblehub.com/interlinear/romans/3-19.htm"]]]
])
palDescriptions.trackpaws="披綠色短斗篷的暹羅貓低頭抬起前掌，沿着兩枚金色爪印往左下方走。"
exhibits.romanStep=["romans-foot.jpg","青銅左腳｜羅馬帝國時期，公元一至二世紀，長 23.7 厘米。先看腳趾後方，腳面上還看得出涼鞋帶的痕跡。這件殘件保留了鞋帶留在腳上的印子。羅 4:12 借用的，卻是走過以後留給別人跟隨的足跡。","The Met · Rogers Fund, 1918 · 18.145.24 · CC0","https://www.metmuseum.org/art/collection/search/250689"]
registerStudyExtras([
 ["trackpaws","尋蹤旅伴",[11285,11287],"romanStep","羅馬書 3:15–17","ROM/3","腳走得多快，跟誰走","有一雙走得很快的腳，為甚麼還找不到路？","羅馬書第三章提到「他們的腳」，接着是「他們的路」。這些腳急着流人的血，所走過的路留下了毀滅和苦難。偏偏還有一條路，是這些走得飛快的人不認識的。第 17 節叫它做「和平的路」。","翻到 4:12，這裏的 ἴχνεσιν（ichnesin）指腳踏過留下的足跡。試把手指停在「足跡」旁，往前找出這份信心屬於誰，又是在甚麼時候有的。假如要跟他走，我們該從他人生的哪一段開始找腳印？","小貓低頭跟着兩枚金色爪印，想像它把腳掌放在前一位走過的地方。短斗篷、毛色和爪印都是插畫的安排。館藏的銅腳讓我們看腳面，真正留在地上的足跡卻要從腳底去想。",[["和合本修訂版・神版｜羅馬書 3","https://www.bible.com/bible/2625/ROM.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜羅馬書 3","https://biblehub.com/sbl/romans/3.htm"],["和合本修訂版・神版｜羅馬書 4","https://www.bible.com/bible/2625/ROM.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜羅馬書 4","https://biblehub.com/sbl/romans/4.htm"],["Thayer｜ἴχνος，腳印和羅 4:12 的用法","https://biblehub.com/greek/2487.htm"],["Thayer｜στοιχέω，羅 4:12 的跟隨","https://biblehub.com/greek/4748.htm"],["H. C. G. Moule｜羅 4:9–12，割禮與信心的先後","https://biblehub.com/commentaries/cambridge/romans/4.htm"]]]
])
exhibits.romanGraft=["romans-olive.jpg","手握橄欖枝｜埃及阿瑪爾納時期，約主前 1347–1330 年，彩繪石灰岩。左下的手裏拿着彎曲的果枝。試沿着葉子往上看，斜線盡頭還有小手。館方按古埃及王室崇拜的圖像，解作伸向果枝的日輪光線。這裏借看枝葉的形狀。浮雕沒有示範接枝，日輪圖像也不代表保羅所說的神。","The Met · Gift of Norbert Schimmel, 1981 · 1981.449 · CC0","https://www.metmuseum.org/art/collection/search/544057"]
registerStudyExtras([
 ["graftshoot","接上的野橄欖枝",[11295],"romanGraft","羅馬書 11:17–24","ROM/11","誰的手在接枝？","八節裏說了六次「接」，哪一次看得見接枝的人？","先讀第 17、19 節。新來的枝子說起自己給接了上去，又想出一個理由，別的枝子是為了給它騰出位置才折下來的。到第 23 節，先讀到原來的枝子也可以被接上去。這一節還有第二個「接」字，說到神能重新把它們接上。讀到這裏，接枝的那雙手終於出現了。","把第 17、19、23、24 節的「接」字圈起來。希臘文六次用同一個動詞，五次是被動，只有一次是主動。再看看自己的手。如果我們是給接上去的枝子，有權指着旁邊的位置，說哪一枝不能再接回來嗎？","插畫有兩種顏色的枝條，讓我們找出接駁的地方。細長的葉子參考古埃及浮雕，綁帶和接縫是示意。保羅說到野橄欖枝和栽種的樹，沒有說用哪種嫁接方法。單看葉色也分不出哪枝是野生的。",[["和合本修訂版・神版｜羅馬書 11","https://www.bible.com/bible/2625/ROM.11.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜羅馬書 11","https://biblehub.com/sbl/romans/11.htm"],["Bible Hub｜羅 11:17 逐詞形態，含接枝動詞","https://biblehub.com/interlinear/romans/11-17.htm"],["Bible Hub｜羅 11:19 逐詞形態，含接枝動詞","https://biblehub.com/interlinear/romans/11-19.htm"],["Bible Hub｜羅 11:23 逐詞形態，含接枝動詞","https://biblehub.com/interlinear/romans/11-23.htm"],["Bible Hub｜羅 11:24 逐詞形態，含接枝動詞","https://biblehub.com/interlinear/romans/11-24.htm"],["Thayer｜ἐγκεντρίζω，嫁接及羅 11 的用法","https://biblehub.com/greek/1461.htm"],["Philip F. Esler｜Ancient Oleiculture and Ethnic Differentiation，栽培慣例與比喻方向，僅用公開摘要","https://journals.sagepub.com/doi/10.1177/0142064X0302600106"]]]
])
palDescriptions.westwardpaws="藍灰白貓繫着珊瑚紅領巾，兩隻前掌向右捧出一個打了結的金黃色包袱。"
exhibits.romanCarrier=["romans-carrier.jpg","斯特凡諾・德拉貝拉《風景組畫》第七幅｜約 1641 年，蝕刻版畫。從左邊的帆船沿岸望向右邊的大樹，兩者中間有個背着我們走的人。他拿着的袋子垂在哪一邊？這是後世畫家眼中的旅途，不能據此推算非比走過哪條路。","The Met · The Elisha Whittelsey Collection, The Elisha Whittelsey Fund, 1960 · 60.623.18(7) · CC0","https://www.metmuseum.org/art/collection/search/377358"]
registerStudyExtras([
 ["westwardpaws","送行旅伴",[11301,11302],"romanCarrier","羅馬書 15:24","ROM/15","幫助過他的人","保羅還沒到羅馬，已經請人為誰開門？","保羅盼望路過羅馬，讓當地信徒送他繼續上路。原文 προπεμφθῆναι（propemphthēnai）是被動的，說他盼望由別人送行。送行可以包括幫忙預備旅途所需，這裏沒有列出他想請人預備甚麼。","先把手指停在第十五章的「你們」。翻到 16:1–2，還是這群「你們」，現在保羅請他們接待誰？試在和修第 2 節找出四次「幫助」。讀到末尾才發現，保羅自己也曾受過非比的幫助。你能從句末倒讀回去，說出這份幫助經過了哪些人嗎？","小貓把一個紮緊的布包送到前面。版畫裏的旅人帶着一袋行李，我們把這個細節畫成一個快要交到別人手上的金黃包袱。經文沒有提到非比或保羅帶着這個包袱。",[["和合本修訂版・神版｜羅馬書 15","https://www.bible.com/bible/2625/ROM.15.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜羅馬書 15","https://biblehub.com/sbl/romans/15.htm"],["和合本修訂版・神版｜羅馬書 16","https://www.bible.com/bible/2625/ROM.16.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜羅馬書 16","https://biblehub.com/sbl/romans/16.htm"],["Thayer｜προπέμπω，送行與預備路上所需","https://biblehub.com/greek/4311.htm"],["Bible Hub｜羅 15:24，送行的不定詞","https://biblehub.com/interlinear/romans/15-24.htm"],["Bible Hub｜羅 16:2，請求與理由","https://biblehub.com/interlinear/romans/16-2.htm"],["H. C. G. Moule｜羅 16:2，幫助她與她素來幫助人","https://biblehub.com/commentaries/cambridge/romans/16.htm"]]]
])
exhibits.actsBelt=["acts-belt.jpg","織成的腰帶｜約公元四世紀，埃及哈爾加綠洲，羊毛和亞麻。沿着這段織物看，淺色的花紋間隔着一組組深色條紋。這件藏品比保羅的時代晚了幾百年，供我們看看織帶上的圖案。","The Met · Rogers Fund, 1933 · 33.10.36 · CC0","https://www.metmuseum.org/art/collection/search/475104"]
registerStudyExtras([
 ["boundbelt","亞迦布手上的腰帶",[11304],"actsBelt","使徒行傳 21:10–13","ACT/21","腰帶在誰手上？","找出三次「捆綁」，哪一次是腰帶的主人親口說的？","亞迦布拿起保羅的腰帶。隨後有三個動作，都用到 δέω（deō，捆綁）這個動詞。第一個是亞迦布當場做給人看的，他綁住自己的手腳。第二個在他轉述的預告裏，將要被綁的是腰帶的主人。兩次「捆綁」，對象已經換了人。","讀到第 13 節，試把保羅的答話接在這兩句後面。他說自己預備好「被捆綁」，這一次動詞用了被動式。腰帶從此沒有再提，主人卻親口接過了先知用動作表達的那個字。再看看他為了誰的名願意這樣做。","經文提到腰帶，沒有交代怎樣繫上。小圖借用館藏織物上成組的深色線條，顏色、捲放的形狀和末端都是想像的。",[["和合本修訂版・神版｜使徒行傳 21","https://www.bible.com/bible/2625/ACT.21.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜使徒行傳 21","https://biblehub.com/sbl/acts/21.htm"],["Bible Hub｜徒 21:11，兩個主動式","https://biblehub.com/interlinear/acts/21-11.htm"],["Bible Hub｜徒 21:13，被動不定詞","https://biblehub.com/interlinear/acts/21-13.htm"],["Thayer｜δέω，捆住手腳","https://biblehub.com/greek/1210.htm"],["Thayer｜ζώνη，腰帶","https://biblehub.com/greek/2223.htm"]]]
])
palDescriptions.pleapaws="披藍色金邊斗篷的橘白貓站在石階上，舉起一隻前掌要向眾人說話。"
exhibits.actsSpeech=["acts-orator.jpg","希臘男子銅像｜約公元前二世紀中葉至前一世紀。留意從衣褶裏伸出來的右手，手指微微彎曲。館方把這個姿勢理解為演說的動作。這件早於保羅時代的作品讓人想像，當眾說話時，身體也參與其中。","The Met · Gift of Renée E. and Robert A. Belfer, 2001 · 2001.443 · CC0","https://www.metmuseum.org/art/collection/search/257580"]
registerStudyExtras([
 ["pleapaws","申辯旅伴",[11305,11311],"actsSpeech","使徒行傳 21:40","ACT/21","說話以前，先看他的手","兩次發言，保羅都先動了手。哪一次，路加還記下了他怎樣爭取開口的機會？","在耶路撒冷，保羅剛被人抬上臺階，卻向千夫長請求，讓他向身後的百姓說話。千夫長准了，他站在臺階上向百姓做了個手勢。到凱撒利亞，亞基帕一開口就准他申訴。這回我們讀到保羅伸手，接着便聽見他稱呼眼前這位王。","兩處「准」用的是同一個動詞 ἐπιτρέπω（epitrepō，允許），寫手的動作卻換了字。把第 21 章最後兩節和第 26 章頭兩節並排看看。哪一次批准他說話的人，正是他開口要向對方說話的人？","貓咪在兩級石階上舉起前掌。石階和手勢來自第 21 章，姿勢借鏡銅像，披肩和花紋由畫者設計。經文沒有交代保羅伸出哪隻手。",[["和合本修訂版・神版｜使徒行傳 21","https://www.bible.com/bible/2625/ACT.21.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜使徒行傳 21","https://biblehub.com/sbl/acts/21.htm"],["和合本修訂版・神版｜使徒行傳 26","https://www.bible.com/bible/2625/ACT.26.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜使徒行傳 26","https://biblehub.com/sbl/acts/26.htm"],["Bible Hub｜徒 21:40，批准及做手勢","https://biblehub.com/interlinear/acts/21-40.htm"],["Bible Hub｜徒 26:1，獲准和伸手","https://biblehub.com/interlinear/acts/26-1.htm"],["Bible Hub｜徒 26:2，稱呼亞基帕","https://biblehub.com/interlinear/acts/26-2.htm"],["Thayer｜κατασείω，以手示意","https://biblehub.com/greek/2678.htm"],["Thayer｜ἐκτείνω，伸出","https://biblehub.com/greek/1614.htm"]]]
])
exhibits.actsBoat=["acts-dinghy.jpg","商船與小艇｜老威廉・范德費爾德及另一位畫者，約 1658 年。找找左前方的船和畫面中央的大船之間那團深色，看得出小艇有多低嗎？這是十七世紀荷蘭船隻的圖畫，只用來比較船的大小。","The Met · Robert Lehman Collection, 1975 · 1975.1.816 · CC0","https://www.metmuseum.org/art/collection/search/459336"]
registerStudyExtras([
 ["driftingboat","漂去的救生艇",[11313,11314],"actsBoat","使徒行傳 27:16–17","ACT/27","好不容易才保住的","第 16 節用力保住的東西，第 32 節又讓它漂去，這一回想留住的是誰？","船來到小島背風的一面，「我們」才勉強保住救生艇。接着看見兩種動作，拉上來的是小艇，用纜索捆住船底的是大船。再往下讀，風浪中還有機會把小艇放下去，這一回水手卻想丟下全船的人，自己離開。","試把第 31 節的「這些人」換成他們在船上的職務。留下誰，才關乎大家能不能獲救？士兵聽了，砍斷繫住小艇的繩子。第 17 節的大船仍在漂，第 32 節卻有另一樣東西漂出了畫面。","插畫保留船旁的小艇和已斷的繩子。木板、座位和船身顏色屬想像。大船省去了，好讓人看清楚漂走的是哪一艘。",[["和合本修訂版・神版｜使徒行傳 27","https://www.bible.com/bible/2625/ACT.27.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜使徒行傳 27","https://biblehub.com/sbl/acts/27.htm"],["Bible Hub｜徒 27:16，勉強保住","https://biblehub.com/interlinear/acts/27-16.htm"],["Bible Hub｜徒 27:17，小艇與船底","https://biblehub.com/interlinear/acts/27-17.htm"],["Bible Hub｜徒 27:30，水手的打算","https://biblehub.com/interlinear/acts/27-30.htm"],["Bible Hub｜徒 27:31，這些人若不留下","https://biblehub.com/interlinear/acts/27-31.htm"],["Bible Hub｜徒 27:32，砍斷繩子","https://biblehub.com/interlinear/acts/27-32.htm"],["Thayer｜σκάφη，船上所帶的小艇","https://biblehub.com/greek/4627.htm"]]]
])
palDescriptions.stridepaws="長毛灰白貓繫着黃色頭帶，穿上綠色短衣，抱着一圈綠葉向前奔跑。"
exhibits.philPrize=["philippians-leaves.jpg","金冠｜伊特魯里亞，主前四至三世紀。中間幾朵花最搶眼，細看兩旁，連葉脈也做了出來。這件比保羅早幾百年的飾物讓我們看看工匠怎樣用金片做出枝葉。它的用途不能從保羅的比喻推斷。","The Met · Purchase by subscription, 1895 · 95.15.251 · CC0","https://www.metmuseum.org/art/collection/search/245998"]
registerStudyExtras([
 ["stridepaws","陪跑旅伴",[11326,11327],"philPrize","腓立比書 3:14","PHP/3","跑到下一章","跑的人想得獎賞。等他再說到自己的冠冕，怎麼會說起收信的那一群人？","保羅向着標竿跑，寫的是 βραβεῖον（brabeion），賽事的獎賞。跑道上有目標，獎賞在前面。讀到這裏，我們大概會等他說起，跑到終點時會得到怎樣的獎賞。","把手指放在第四章開頭，找出夾在兩次「親愛的」中間的一個比喻。這次保羅用了 στέφανος（stephanos，冠冕）。第三章還在說自己要追求的，這裏已經能說「你們就是」。跟着讀下去，這些讓他引以為榮的人，今天要怎樣站立？","貓咪把葉冠抱在胸前，邁開腳步。姿勢取自奔跑的比喻，葉形借鏡古代金冠，綠衣和頭帶出於想像。經文沒有說獎賞就是一頂葉冠。",[["和合本修訂版・神版｜腓立比書 3","https://www.bible.com/bible/2625/PHP.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜腓立比書 3","https://biblehub.com/sbl/philippians/3.htm"],["和合本修訂版・神版｜腓立比書 4","https://www.bible.com/bible/2625/PHP.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜腓立比書 4","https://biblehub.com/sbl/philippians/4.htm"],["Bible Hub｜腓 3:14，標竿和獎賞","https://biblehub.com/interlinear/philippians/3-14.htm"],["Thayer｜βραβεῖον，競賽所得的獎賞","https://biblehub.com/greek/1017.htm"],["Bible Hub｜腓 4:1，親愛的和冠冕","https://biblehub.com/interlinear/philippians/4-1.htm"],["Thayer｜στέφανος，以人為榮，腓 4:1","https://biblehub.com/greek/4735.htm"],["H. C. G. Moule｜腓 4:1 的喜樂和冠冕","https://biblehub.com/commentaries/cambridge/philippians/4.htm"]]]
])
exhibits.philAccount=["philemon-stylus.jpg","青銅刻筆｜羅馬，公元一至二世紀，長約 7.5 厘米。把兩端對照，一頭較寬，另一頭收得很細。這是一件可握在手中書寫的小物，讓我們從抽象的收支，想像有人把一筆數目記下來。","The Met · Fletcher Fund, 1926 · 26.60.35 · CC0","https://www.metmuseum.org/art/collection/search/252502"]
registerStudyExtras([
 ["accountstylus","記賬的刻筆",[11328,11331],"philAccount","腓立比書 4:15–18","PHP/4","先看記在誰的賬上","兩封信都說要記賬。收到禮物的是保羅，他想把甚麼記在誰的名下？等到可能有人欠債，他又要記在誰的名下？","在《腓立比書》，第 15 節說到收支，到了第 17 節，「賬」字又出現。兩處都是 λόγος（logos）。保羅承認已經收足，想看見的卻是果子不斷增多，歸在「你們的賬上」。送來東西的人，反倒是他盼望有進賬的人。","再看保羅替阿尼西謀求情的一句話。這回「記賬」用的是一個動詞 ἐλλόγα（elloga），前面偏偏放着「給我」。試把「你們的」和「我的」各讀一次。第 18 節那個「若」字仍要保留，承諾代還的人已經肯署名，信裏卻沒有列出阿尼西謀究竟欠了甚麼。","圖裏的刻筆和板子，讓我們想像記賬的動作。筆身的輪廓參考館藏，木框、分欄、顏色是想像的。經文用了賬目的說法，沒有說保羅拿這種筆寫信。",[["和合本修訂版・神版｜腓立比書 4","https://www.bible.com/bible/2625/PHP.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜腓立比書 4","https://biblehub.com/sbl/philippians/4.htm"],["和合本修訂版・神版｜腓利門書 1","https://www.bible.com/bible/2625/PHM.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜腓利門書 1","https://biblehub.com/sbl/philemon/1.htm"],["Bible Hub｜腓 4:15，收支","https://biblehub.com/interlinear/philippians/4-15.htm"],["Bible Hub｜腓 4:17，歸給誰","https://biblehub.com/interlinear/philippians/4-17.htm"],["Thayer｜λόγος，賬目，腓 4:17","https://biblehub.com/greek/3056.htm"],["Bible Hub｜門 18，條件與記賬的動詞","https://biblehub.com/interlinear/philemon/1-18.htm"],["Thayer｜ἐλλογέω，算入賬內","https://biblehub.com/greek/1677.htm"],["Bible Hub｜門 19，親手寫下償還的話","https://biblehub.com/interlinear/philemon/1-19.htm"]]]
])
exhibits.johnTowel=["john-fringe.jpg","帶流蘇的亞麻布｜埃及，約主前 305 年至公元 364 年。布身長寬相近，約 87 乘 82 厘米，照片裏一端捲起，另一端垂下約 24 厘米的流蘇。細看經線怎樣垂下來。這件織物可供觀察布料，不能認定它用於洗腳。","The Met · Gift of George F. Baker, 1890 · 90.5.910 · CC0","https://www.metmuseum.org/art/collection/search/557667"]
registerStudyExtras([
 ["girdedtowel","束腰的手巾",[11332],"johnTowel","約翰福音 13:4–5","JHN/13","手巾還在身上","剛說完耶穌拿手巾束腰，下一句說他擦腳，為何還要再提一次「束腰」？","用手指跟着耶穌的動作讀。第 4 節的 διέζωσεν（diezōsen）說他把手巾束在自己身上。到了第 5 節，水已倒進盆裏，門徒的腳也開始洗了。該擦乾的時候，手巾在哪裏？","這次讀到 ἦν διεζωσμένος（ēn diezōsmenos），原文換了個說法，讓我們看到束好了的手巾仍在他身上。留心這一小段怎樣寫得很慢，再讀第 12 節。這一次，耶穌穿上衣服，回到席間，請門徒說說他們明白剛才發生了甚麼沒有。","把手巾搭在盆沿，好讓我們同時看見兩件物品。手巾的流蘇借自亞麻布，盆色和織紋是想像的。經文說洗腳時手巾束在耶穌腰間。",[["和合本修訂版・神版｜約翰福音 13","https://www.bible.com/bible/2625/JHN.13.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰福音 13","https://biblehub.com/sbl/john/13.htm"],["Bible Hub｜約 13:4 原文對照","https://biblehub.com/interlinear/john/13-4.htm"],["Bible Hub｜約 13:5 原文對照","https://biblehub.com/interlinear/john/13-5.htm"],["Bible Hub｜約 13:12 原文對照","https://biblehub.com/interlinear/john/13-12.htm"],["Thayer｜διαζώννυμι，束在身上的動作和狀態","https://biblehub.com/greek/1241.htm"],["Thayer｜λέντιον，手巾","https://biblehub.com/greek/3012.htm"]]]
])
palDescriptions.vinelovepaws="穿紫披肩的奶白花貓閉眼微笑，兩隻前爪抱着葡萄枝，藤蔓在頭頂繞成一顆心。"
exhibits.johnLoveVine=["john-vine-scroll.jpg","葡萄藤蔓石板｜埃及，六至七世紀。順着石灰岩上刻出來的曲線走一遍，看看每一串葡萄怎樣連回主枝。這是後世的裝飾圖案，可幫助觀察枝子的走向，無從得知工匠想的是否這段經文。","The Met · Rogers Fund, 1910 · 10.176.16 · CC0","https://www.metmuseum.org/art/collection/search/456094"]
registerStudyExtras([
 ["vinelovepaws","常在旅伴",[11336,11341],"johnLoveVine","約翰福音 15:9–12","JHN/15","同一份愛，兩個方向","耶穌先請門徒住在他的愛裏。等到他向父禱告，請再找一次「愛」和「裏面」。這一回，誰在誰裏面？","在葡萄樹旁，先聽耶穌向門徒說的話。第 9 節的 μείνατε（meinate，常在）是向一班人發出的吩咐。枝子連着樹，原來連着一段關係。耶穌怎樣愛他們？他請他們先看父怎樣愛他。再讀三節，他們又聽見要怎樣彼此相愛。","到禱告最後一句，耶穌向父提起那份愛。請慢慢讀，前面是「你們」在愛裏，這裏卻是父愛子的愛在「他們」裏面，耶穌也在他們裏面。回到第 20 節看看，當天沒有坐在席上的哪些人，也可以在這個「他們」裏面找到自己？","小貓捧着葡萄枝，藤蔓繞回來，彎成心形。藤葉和果串參考埃及石雕，心形和紫披肩是插畫的想像。",[["和合本修訂版・神版｜約翰福音 15","https://www.bible.com/bible/2625/JHN.15.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰福音 15","https://biblehub.com/sbl/john/15.htm"],["Bible Hub｜約 15:4 原文對照","https://biblehub.com/interlinear/john/15-4.htm"],["Bible Hub｜約 15:9 原文對照","https://biblehub.com/interlinear/john/15-9.htm"],["Bible Hub｜約 15:12 原文對照","https://biblehub.com/interlinear/john/15-12.htm"],["和合本修訂版・神版｜約翰福音 17","https://www.bible.com/bible/2625/JHN.17.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰福音 17","https://biblehub.com/sbl/john/17.htm"],["Bible Hub｜約 17:23 原文對照","https://biblehub.com/interlinear/john/17-23.htm"],["Bible Hub｜約 17:26 原文對照","https://biblehub.com/interlinear/john/17-26.htm"],["Thayer｜μένω，留下、住在其中","https://biblehub.com/greek/3306.htm"],["Thayer｜ἀγαπάω，愛","https://biblehub.com/greek/25.htm"]]]
])
exhibits.johnCoals=["john-brazier.jpg","陶火盆｜伊特魯里亞，約主前 550 年。看見低矮的圈足和寬闊的盆口嗎？口徑約 43 厘米，近乎高度的三倍。這件陶器比耶穌的時代早數百年，來自另一個地方，只供認識盛炭器具的形狀。","The Met · Rogers Fund, 1919 · 19.192.53 · CC0","https://www.metmuseum.org/art/collection/search/250786"]
registerStudyExtras([
 ["shoreembers","兩處的炭火",[11342,11349],"johnCoals","約翰福音 18:18、25","JHN/18","火旁有誰？","第一次，作者特地解釋生火的原因。第二次，作者說明火上有甚麼。試找出各是哪幾個字。","在大祭司的院子裏，天冷，僕人和警衛生了炭火。第 18 節先說他們站着取暖，再說彼得同他們站着取暖。聽過屋裏一輪盤問，敘述又把我們帶回彼得身旁。第 25 節開頭，哪兩個動作仍舊沒變？","在湖邊，ἀνθρακιά（anthrakia，炭火）又出現了。這個名詞在新約只見於這兩處。這次一起來的人上了岸，火上已有魚和餅。院子裏有人問彼得是不是門徒，岸上耶穌邀請他們做甚麼？讀者認得這堆火的名字，書中卻沒有寫彼得當時想起甚麼。","插畫把炭塊盛在陶盆裏，方便看清炭火。盆口參考伊特魯里亞陶器，火光和炭塊是想像的。兩次記述都沒有交代用甚麼盛炭。",[["和合本修訂版・神版｜約翰福音 18","https://www.bible.com/bible/2625/JHN.18.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰福音 18","https://biblehub.com/sbl/john/18.htm"],["Bible Hub｜約 18:18 原文對照","https://biblehub.com/interlinear/john/18-18.htm"],["Bible Hub｜約 18:25 原文對照","https://biblehub.com/interlinear/john/18-25.htm"],["和合本修訂版・神版｜約翰福音 21","https://www.bible.com/bible/2625/JHN.21.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰福音 21","https://biblehub.com/sbl/john/21.htm"],["Bible Hub｜約 21:9 原文對照","https://biblehub.com/interlinear/john/21-9.htm"],["Bible Hub｜約 21:12 原文對照","https://biblehub.com/interlinear/john/21-12.htm"],["Thayer｜ἀνθρακιά，兩處用例與經節索引","https://biblehub.com/greek/439.htm"]]]
])
palDescriptions.writerpaws="橘色虎斑貓坐在矮桌後，披上藍綠色短斗篷，一爪按着打開的卷子，一爪提筆。"
exhibits.johnPen=["john-writing-table.jpg","福音作者聖約翰伏案書寫｜德國，1200–1225 年。這件彩繪貼金木雕高僅 5.4 厘米。從斜起來的書桌到扶着書頁的手，細節仍看得清楚。館名反映後世如何認出這位作者，討論門徒身分仍要另看經文和早期見證。","The Met · Bequest of George Blumenthal, 1941 · 41.190.236 · CC0","https://www.metmuseum.org/art/collection/search/467969"]
registerStudyExtras([
 ["writerpaws","執筆旅伴",[11346,11350],"johnPen","約翰福音 19:35","JHN/19","說「知道」的是誰？","十字架下和福音書結尾，都有人說「他的見證是真的」。把那個說「知道」的人圈起來，你看到甚麼分別？","讀到有血和水流出來，敘事停了一停，說看見的人已經作了見證。這一句裏有個 οἶδεν（oiden，他知道）。再讀下去，還有另一班人悄悄進了畫面，就是讀到這裏、有機會相信的「你們」。","到了海邊故事的結尾，有人指出那位作見證、把這些事記下來的門徒。接着，動詞多了幾個字母，變成 οἴδαμεν（oidamen，我們知道）。這句話讓我們聽見肯定見證的聲音，卻沒有列出「我們」的姓名。下一節說容不下這麼多書，用的又是誰的口吻？","橘貓執筆，一爪按着卷子。伏案的姿勢來自中世紀木雕，藍綠披肩和筆是想像的。小貓邀請我們注意書寫這件事，不能用牠來辨認門徒。",[["和合本修訂版・神版｜約翰福音 19","https://www.bible.com/bible/2625/JHN.19.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰福音 19","https://biblehub.com/sbl/john/19.htm"],["Bible Hub｜約 19:35 原文對照","https://biblehub.com/interlinear/john/19-35.htm"],["和合本修訂版・神版｜約翰福音 20","https://www.bible.com/bible/2625/JHN.20.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰福音 20","https://biblehub.com/sbl/john/20.htm"],["Bible Hub｜約 20:30 原文對照","https://biblehub.com/interlinear/john/20-30.htm"],["Bible Hub｜約 20:31 原文對照","https://biblehub.com/interlinear/john/20-31.htm"],["和合本修訂版・神版｜約翰福音 21","https://www.bible.com/bible/2625/JHN.21.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰福音 21","https://biblehub.com/sbl/john/21.htm"],["Bible Hub｜約 21:24 原文對照","https://biblehub.com/interlinear/john/21-24.htm"],["Bible Hub｜約 21:25 原文對照","https://biblehub.com/interlinear/john/21-25.htm"],["Thayer｜μαρτυρέω，作見證","https://biblehub.com/greek/3140.htm"]]]
])
exhibits.colRobe=["colossians-wool.jpg","羊毛長衣｜一般認為來自埃及，六至七世紀。從肩頭往下看，深色的裝飾帶和圓形圖案沿着身體兩旁排列。這件長衣比歌羅西書晚了幾百年，留意一件衣服怎樣從肩頭披下來，便容易想像「穿上」這個動作。","The Met · Gift of Maurice Nahman, 1912 · 12.185.3 · CC0","https://www.metmuseum.org/art/collection/search/446259"]
registerStudyExtras([
 ["newtunic","穿上的新衣",[11356],"colRobe","歌羅西書 3:9–12","COL/3","穿好了，還要再穿？","早上穿好衣服，通常不會再有人叫我們穿一次。這裏相隔兩節，為甚麼又叫我們「穿上」？","第 9 節說不要彼此說謊，接着給出理由。舊人已經脫下，新人已經穿上。這一次的「穿上」是 ἐνδυσάμενοι（endysamenoi），一個分詞，跟前面的「脫去」挨在一起，說明他們已經有了怎樣的改變。","第 12 節給眾人的吩咐也用這個動詞 ἐνδύσασθε（endysasthe）。請先讀一遍吩咐前的三個稱呼，再讀要穿的五樣東西。假如明天需要對一個人多一點忍耐，這件衣服是讓我們換取蒙愛的資格，還是讓已經蒙愛的人穿出門？","袍子有兩條縱紋和圓形花飾。紋飾借自埃及羊毛長衣，短袖、衣領和配色是想像的。書信借用了穿衣的動作，沒有指定必須穿哪種袍子。",[["和合本修訂版・神版｜歌羅西書 3","https://www.bible.com/bible/2625/COL.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜歌羅西書 3","https://biblehub.com/sbl/colossians/3.htm"],["Bible Hub｜西 3:9 原文對照","https://biblehub.com/interlinear/colossians/3-9.htm"],["Bible Hub｜西 3:10 原文對照","https://biblehub.com/interlinear/colossians/3-10.htm"],["Bible Hub｜西 3:12 原文對照","https://biblehub.com/interlinear/colossians/3-12.htm"],["Thayer｜ἐνδύω，穿上衣服，比喻穿上新人和品格","https://biblehub.com/greek/1746.htm"]]]
])
palDescriptions.braidpaws="白底灰紋小貓穿淡黃色短衣，兩爪把紅、黃、藍綠三條帶子編在一起，帶尾向兩邊散開。"
exhibits.colBinding=["colossians-braid.jpg","棗椰葉編帶｜拜占庭時期埃及，約公元 580–640 年。長 35 厘米。沿着一條纖維看下去，看它在哪裏走到另一條的底下，又從哪裏露出來。這段編帶能讓人看清交錯的方向，不用來推斷歌羅西人的衣飾。","The Met · Rogers Fund, 1914 · 14.1.564 · CC0","https://www.metmuseum.org/art/collection/search/475029"]
registerStudyExtras([
 ["braidpaws","編帶旅伴",[11355,11356],"colBinding","歌羅西書 2:2、19","COL/2","愛怎樣把人連起來？","讀到身體，會想到筋絡。讀到愛，怎麼又遇見同一個字？","第 2 節說起人的心，第 19 節說起整個身體。兩處都用 συμβιβάζω（symbibazō）說彼此連在一起。這次請找出第 19 節跟關節並排的另一樣東西。那是「筋絡」，希臘文用複數 συνδέσμων（syndesmōn）。","到了 3:14，筋絡這個字換作單數 σύνδεσμος（syndesmos），說到把事物維繫起來的力量。和修說愛是「貫通全德的」。試把前面的溫柔和忍耐放在一起。若欠了愛，忍了很久才說的一句話，聽起來就一定溫柔嗎？","小貓把散開的三條彩帶編在一起，參考棕葉交織的方向。編帶是把「聯絡」畫出來的一個辦法。經文用的是身體和穿衣的圖像，沒有要求讀者編帶。",[["和合本修訂版・神版｜歌羅西書 2","https://www.bible.com/bible/2625/COL.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜歌羅西書 2","https://biblehub.com/sbl/colossians/2.htm"],["Bible Hub｜西 2:2 原文對照","https://biblehub.com/interlinear/colossians/2-2.htm"],["Bible Hub｜西 2:19 原文對照","https://biblehub.com/interlinear/colossians/2-19.htm"],["和合本修訂版・神版｜歌羅西書 3","https://www.bible.com/bible/2625/COL.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜歌羅西書 3","https://biblehub.com/sbl/colossians/3.htm"],["Bible Hub｜西 3:12 原文對照","https://biblehub.com/interlinear/colossians/3-12.htm"],["Bible Hub｜西 3:14 原文對照","https://biblehub.com/interlinear/colossians/3-14.htm"],["Thayer｜συμβιβάζω，連在一起","https://biblehub.com/greek/4822.htm"],["Thayer｜σύνδεσμος，筋與聯結","https://biblehub.com/greek/4886.htm"]]]
])
exhibits.ephSeal=["ephesians-seal-box.jpg","封印盒｜羅馬，二至三世紀。這個青銅嵌琺瑯小盒長約 4 厘米，只有兩個指頭並排那麼寬。看蓋上像花瓣一樣向四邊展開的裝飾。盒蓋上的紋樣和封印留下的印痕是兩回事。這件小物比書信晚，只供認識一種與用印有關的器具。","The Met · Gift of J. Pierpont Morgan, 1917 · 17.194.1917 · CC0","https://www.metmuseum.org/art/collection/search/465843"]
registerStudyExtras([
 ["sealedbox","封印盒",[11359,11365],"ephSeal","以弗所書 1:13–14","EPH/1","聽見的和說出口的","第一章，「印記」前面寫了耳朵聽見的事。到第四章，同一個動詞前面又寫了甚麼？","兩處的 ἐσφραγίσθητε（esphragisthēte）連字尾也一樣。原文是被動式，對眾人說「你們受了印」。在第一章，他們聽見真理的道，相信基督，受了所應許的聖靈為印記。再讀下一節，盼望伸展到甚麼日子？","到了 4:30，救贖的日子又出現了。這次受印的話放在兩段很日常的勸勉中間。前一節有一個人正在聽，能從你口裏得着益處。後一節有幾種要除掉的聲音。第一章聽見好消息的耳朵，到了這裏，跟一張怎樣的嘴長在同一個人身上？","盒蓋的形狀和放射狀裝飾來自羅馬封印盒。旁邊的繫繩、紅蠟和圖案是想像的，用來分辨印記和盛放印記的盒。信中沒有說這封信使用哪種封印。",[["和合本修訂版・神版｜以弗所書 1","https://www.bible.com/bible/2625/EPH.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜以弗所書 1","https://biblehub.com/sbl/ephesians/1.htm"],["Bible Hub｜弗 1:13 原文對照","https://biblehub.com/interlinear/ephesians/1-13.htm"],["Bible Hub｜弗 1:14 原文對照","https://biblehub.com/interlinear/ephesians/1-14.htm"],["和合本修訂版・神版｜以弗所書 4","https://www.bible.com/bible/2625/EPH.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜以弗所書 4","https://biblehub.com/sbl/ephesians/4.htm"],["Bible Hub｜弗 4:29 原文對照","https://biblehub.com/interlinear/ephesians/4-29.htm"],["Bible Hub｜弗 4:30 原文對照","https://biblehub.com/interlinear/ephesians/4-30.htm"],["Thayer｜σφραγίζω，施印，弗 1:13 與 4:30","https://biblehub.com/greek/4972.htm"]]]
])
palDescriptions.peacepaws="披藍斗篷的灰白虎斑貓一爪拉起涼鞋帶，一爪拿着一枝綠葉。"
exhibits.ephPeace=["ephesians-sandal.jpg","穿鞋的腳形小陶瓶｜東希臘，主前六世紀。長約 9 厘米，踝上有小小的瓶口。匠人連鞋帶怎樣繞過腳背也做出來了。它是一件做成腳形的容器，比書信早數百年，無法告訴我們羅馬軍隊穿哪種鞋。","The Met · Gift of F. W. Rhinelander, 1898 · 98.8.5 · CC0","https://www.metmuseum.org/art/collection/search/246717"]
registerStudyExtras([
 ["peacepaws","和平旅伴",[11362,11368],"ephPeace","以弗所書 2:14–18","EPH/2","腳下的和平","一到穿軍裝的段落，很多人第一眼就看見劍。這次請低頭看，腳上先穿了甚麼？","書信前面有一段說，基督自己就是我們的和平。第 17 節兩次提起 εἰρήνη（eirēnē，和平）。從前離得遠的人聽見了，近處的人也聽見了。再讀一句，兩邊的人如今可以一同進到誰面前？","到第六章，腳下又見到「和平的福音」。若想起以賽亞書報平安的人，我們大概會看着他的腳走到哪裏。但請從第 13 節讀到第 15 節，留意還有一個反覆出現的吩咐。若這雙腳也要站穩，回到第 12 節，哪一種人不能當作我們爭戰的對象？","小貓低頭繫上鞋帶，手裏一枝綠葉幫助我們想起和平。交叉的繫帶取意鞋形陶瓶。鞋款、披肩和綠葉都屬插畫想像。",[["和合本修訂版・神版｜以弗所書 2","https://www.bible.com/bible/2625/EPH.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜以弗所書 2","https://biblehub.com/sbl/ephesians/2.htm"],["Bible Hub｜弗 2:14 原文對照","https://biblehub.com/interlinear/ephesians/2-14.htm"],["Bible Hub｜弗 2:17 原文對照","https://biblehub.com/interlinear/ephesians/2-17.htm"],["和合本修訂版・神版｜以弗所書 6","https://www.bible.com/bible/2625/EPH.6.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜以弗所書 6","https://biblehub.com/sbl/ephesians/6.htm"],["Bible Hub｜弗 6:12 原文對照","https://biblehub.com/interlinear/ephesians/6-12.htm"],["Bible Hub｜弗 6:14 原文對照","https://biblehub.com/interlinear/ephesians/6-14.htm"],["Bible Hub｜弗 6:15 原文對照","https://biblehub.com/interlinear/ephesians/6-15.htm"],["Thayer｜εἰρήνη，和平","https://biblehub.com/greek/1515.htm"],["Thayer｜ἑτοιμασία，預備","https://biblehub.com/greek/2091.htm"],["和合本修訂版・神版｜以賽亞書 52:7，報佳音的腳蹤","https://www.bible.com/bible/2625/ISA.52.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["NET Bible｜弗 6:15，從福音來的預備","https://www.biblegateway.com/passage/?search=Ephesians+6&version=NET"],["H. C. G. Moule｜弗 6:15，腳下站得穩","https://biblehub.com/commentaries/cambridge/ephesians/6.htm"]]]
])
exhibits.tiColumn=["timothy1-capital.jpg","大理石壁柱柱頭｜羅馬，公元一世紀上半葉。闊約 71 厘米，兩邊各有一個向內捲的紋飾，葉子從下方伸展上來。相片所見只是壁柱頂端的一部分，不能憑它推斷信中群體聚會的房屋式樣。","The Met · Fletcher Fund, 1926 · 26.60.84 · CC0","https://www.metmuseum.org/art/collection/search/252548"]
registerStudyExtras([
 ["truthcolumn","真理的柱石",[11372],"tiColumn","提摩太前書 3:14–16","1TI/3","誰托着甚麼？","念到「真理的柱石和根基」，你會把「真理」放在柱子下面，還是放在上面？","若把第 15 節從頭讀起，先聽見神的家，然後是永生神的教會，接着才是 στῦλος（stylos，柱石）和 ἑδραίωμα（hedraiōma，支撐物）。順着這個次序讀，這裏比作柱石的是教會，它要托住的是真理。柱子可以支撐一樣東西，卻不負責造出那樣東西來。","試從柱頭往下看，再讀一次前面的第 8 節。讀到作執事的人的舌頭、酒和錢，再念第 9 節的「良心」。一個群體所承托的真理，怎樣在這些小地方顯出它的重量？","把有卷紋和葉飾的壁柱柱頭畫在一根完整的柱身上，好讓讀者看到承托的方向。柱身、顏色和比例由畫者決定，經文沒有指定柱式。",[["和合本修訂版・神版｜提摩太前書 3","https://www.bible.com/bible/2625/1TI.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜提摩太前書 3","https://biblehub.com/sbl/1_timothy/3.htm"],["Bible Hub｜提前 3:15 原文對照","https://biblehub.com/interlinear/1_timothy/3-15.htm"],["Bible Hub｜提前 3:16 原文對照","https://biblehub.com/interlinear/1_timothy/3-16.htm"],["Thayer｜στῦλος，柱石","https://biblehub.com/greek/4769.htm"],["Thayer｜ἑδραίωμα，支撐物","https://biblehub.com/greek/1477.htm"],["Cambridge Bible for Schools and Colleges｜提前 3:15，柱石和教會的關係","https://biblehub.com/commentaries/cambridge/1_timothy/3.htm"]]]
])
palDescriptions.loafpaws="三色小貓穿着綠圍裙，笑着捧來一籃鋪了紅白格子布的圓餅。"
exhibits.tiCare=["timothy1-coiled-basket.jpg","盤繞編成的小籃｜埃及，約主前 1550 至 1300 年。直徑 18.5 厘米，從中央一圈圈向外繞，直到最外一圈隆起的邊。這件編器遠早於書信，用來看編織方法，館藏照片沒有告訴我們它曾用來盛甚麼。","The Met · Rogers Fund, 1925 · 25.3.107 · CC0","https://www.metmuseum.org/art/collection/search/572181"]
registerStudyExtras([
 ["loafpaws","持家旅伴",[11372,11374],"tiCare","提摩太前書 3:4–5","1TI/3","先在自己家中","第三章有一個人，要先看他怎樣管理自己的家。第五章裏，又輪到家中哪一輩人學習了？","把兩處的「自己的家」排在一起看。第三章說的是想作監督的人，到了 5:4，原文仍是 ἴδιος（idios，自己的）和 οἶκος（oikos，家），這回要學習的卻是寡婦的兒女和孫兒女。曾經有人照料他們，如今他們能向長輩報答親恩。","若只讀到這裏，我們也許會擔心，沒有兒孫的人怎麼辦？第 16 節有一個「好使」。請從這兩個字讀到末了。家裏有人願意伸手，教會的手又可以伸向誰？","小貓穿上圍裙，捧來一籃餅。用預備食物想像照顧長輩的其中一個方法。經文沒有開列食物清單，格子布和圍裙也是畫者加上的。",[["和合本修訂版・神版｜提摩太前書 3","https://www.bible.com/bible/2625/1TI.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜提摩太前書 3","https://biblehub.com/sbl/1_timothy/3.htm"],["Bible Hub｜提前 3:4 原文對照","https://biblehub.com/interlinear/1_timothy/3-4.htm"],["Bible Hub｜提前 3:5 原文對照","https://biblehub.com/interlinear/1_timothy/3-5.htm"],["和合本修訂版・神版｜提摩太前書 5","https://www.bible.com/bible/2625/1TI.5.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜提摩太前書 5","https://biblehub.com/sbl/1_timothy/5.htm"],["Bible Hub｜提前 5:4 原文對照","https://biblehub.com/interlinear/1_timothy/5-4.htm"],["Bible Hub｜提前 5:8 原文對照","https://biblehub.com/interlinear/1_timothy/5-8.htm"],["Thayer｜οἶκος，家","https://biblehub.com/greek/3624.htm"],["Thayer｜εὐσεβέω，敬虔、行孝","https://biblehub.com/greek/2151.htm"],["Cambridge Bible for Schools and Colleges｜提前 5:4，誰要學習報答","https://biblehub.com/commentaries/cambridge/1_timothy/5.htm"]]]
])
exhibits.titPearl=["titus-pearl.jpg","垂着珍珠的金耳環｜羅馬，公元一至二世紀。小小一顆珠子繫在金環下，整件耳環長約 3 厘米。這件器物幫助我們想像怎樣用珠飾打扮，不能用它判斷某位收信人的財富。","The Met · The Cesnola Collection, Purchased by subscription, 1874–76 · 74.51.3782 · CC0","https://www.metmuseum.org/art/collection/search/243199"]
registerStudyExtras([
 ["pearlpendant","金環上的珍珠",[11371,11379],"titPearl","提多書 2:9–10","TIT/2","誰給誰添上裝飾？","提摩太聽到「打扮」時，後面有一串可以穿戴的東西。提多聽到同一個動詞時，後面接的卻是甚麼？","希臘文 κοσμέω（kosmeō）有裝飾的意思。提前 2:9 說到婦女打扮「自己」，接着提起金飾和珍珠，下一節卻把眼光轉到善行。多 2:10，和修譯成「榮耀」，這次被裝飾的竟是「我們救主神的教導」。","請讀回第 9 節，留意這些話是向當時身為奴隸的人說的。被人當作財物支配的人，也能使人看見教導的美好。這沒有替奴役找理由。連着第 11 節再讀，顯明出來的恩典要拯救哪些人？","插畫以金環和珠墜畫出提前 2 章並列的兩種材料。經文沒有說是耳環。為讓小圖看得清楚，畫中的珍珠比實物大。",[["和合本修訂版・神版｜提多書 2","https://www.bible.com/bible/2625/TIT.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜提多書 2","https://biblehub.com/sbl/titus/2.htm"],["Bible Hub｜多 2:10 原文對照","https://biblehub.com/interlinear/titus/2-10.htm"],["Thayer｜κοσμέω，裝飾、妝扮","https://biblehub.com/greek/2885.htm"],["和合本修訂版・神版｜提摩太前書 2","https://www.bible.com/bible/2625/1TI.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜提摩太前書 2","https://biblehub.com/sbl/1_timothy/2.htm"],["Bible Hub｜提前 2:9 原文對照","https://biblehub.com/interlinear/1_timothy/2-9.htm"],["Bible Hub｜提前 2:10 原文對照","https://biblehub.com/interlinear/1_timothy/2-10.htm"]]]
])
exhibits.timCloak=["timothy2-mantle.jpg","羊毛披衣｜館方推定來自埃及，公元四至六世紀。留意圖中兩個深色方形和下方並排的裝飾。這幅館藏照片只供比較羊毛織物的紋飾，年代比書信晚，不能用來重畫保羅留下的那件外衣。","The Met · Gift of Maurice Nahman, 1912 · 12.185.1 · CC0","https://www.metmuseum.org/art/collection/search/446257"]
registerStudyExtras([
 ["troascloak","留在特羅亞的外衣",[11386],"timCloak","提摩太後書 4:11–13","2TI/4","兩次帶來，兩個動詞","前面要把馬可帶來，後面要把外衣帶來。兩次「帶來」，用的是同一個字嗎？","馬可那一句先有個接上他的動作，然後才是 ἄγε（age，帶來）。緊接着還有兩個字 μετὰ σεαυτοῦ（meta seautou，跟你一起）。到外衣這一句，動詞換作 φέρε（phere，拿來）。原文只用一次，後面把書、尤其是羊皮的書也放在一起。","這兩個動詞的用法會有重疊。請把注意力放在動詞旁邊的小字。帶馬可來，聽得見路上有誰可以結伴。提到外衣時，信裏細說了要到哪一個地方，找哪一個人才能拿到。你會怎樣記下這兩件差事？","寬領、下襬的兩條淺紋和扣子是插畫想像。經文寫下一件留在特羅亞的外衣，沒有寫出它的顏色、質料或款式。",[["和合本修訂版・神版｜提摩太後書 4","https://www.bible.com/bible/2625/2TI.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜提摩太後書 4","https://biblehub.com/sbl/2_timothy/4.htm"],["Bible Hub｜提後 4:11 原文對照","https://biblehub.com/interlinear/2_timothy/4-11.htm"],["Bible Hub｜提後 4:13 原文對照","https://biblehub.com/interlinear/2_timothy/4-13.htm"],["Thayer｜ἄγω，帶領","https://biblehub.com/greek/71.htm"],["Thayer｜φέρω，攜帶","https://biblehub.com/greek/5342.htm"],["Thayer｜φελόνης，外衣及拼法","https://biblehub.com/greek/5341.htm"],["Cambridge Bible for Schools and Colleges｜提後 4:13，衣服和書套兩說","https://biblehub.com/commentaries/cambridge/2_timothy/4.htm"]]]
])
palDescriptions.winterpaws="深褐面罩和耳朵的長毛貓用前爪捧着雙頰，橘紅條紋圍巾一端隨風揚起。"
exhibits.timWinter=["timothy2-wool-linen.jpg","織物殘片｜拜占庭，公元五至六世紀，亞麻與羊毛。仔細看深色的圓形紋飾，外圍還看得見一圈圈的細小圖案。實物年代較晚，用來看兩種纖維同見於一件織物，無從得知收信人穿戴甚麼。","The Met · Gift of Nanette B. Kelekian, in honor of Nobuko Kajitani, 2002 · 2002.239.15 · CC0","https://www.metmuseum.org/art/collection/search/474233"]
registerStudyExtras([
 ["winterpaws","過冬旅伴",[11380,11386],"timWinter","提多書 3:12","TIT/3","冬天在句子的哪一邊？","提多和提摩太各收到一個「趕緊」。兩次約人見面，都提起冬天。誰決定要過冬，誰最好在冬天來到以前就動身？","多 3:12 的 παραχειμάσαι（paracheimasai）是個動詞，說到過冬。寫信的人已經決定在哪裏過冬。至於提多，等有人奉派到他那裏，就要趕緊來。到了提後 4:21，πρὸ χειμῶνος（pro cheimōnos）是介詞加名詞，意思是「在冬天以前」，要趕來的提摩太有了明確的時間限制。","再讀提後 4:9。那裏的「趕緊」到第 21 節重複一次。假如只能聽到其中一處，會漏掉甚麼？兩封信都在等人，有些地名和日期卻留白了。它們沒有說這是同一年冬天，也沒有說兩個收信人後來有沒有趕得及。","小貓把圍巾圍得厚厚的，抬頭等人。用羊毛與麻的織物聯想冬天。條紋圍巾屬今天的插畫想像，兩段經文都沒有提到圍巾。",[["和合本修訂版・神版｜提摩太後書 4","https://www.bible.com/bible/2625/2TI.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜提摩太後書 4","https://biblehub.com/sbl/2_timothy/4.htm"],["Bible Hub｜提後 4:9 原文對照","https://biblehub.com/interlinear/2_timothy/4-9.htm"],["Bible Hub｜提後 4:21 原文對照","https://biblehub.com/interlinear/2_timothy/4-21.htm"],["Thayer｜χειμών，冬天","https://biblehub.com/greek/5494.htm"],["Thayer｜παραχειμάζω，過冬","https://biblehub.com/greek/3914.htm"],["Thayer｜σπουδάζω，趕緊、竭力","https://biblehub.com/greek/4704.htm"],["Cambridge Bible for Schools and Colleges｜多 3:12，尼哥坡里和候人交接","https://biblehub.com/commentaries/cambridge/titus/3.htm"],["Cambridge Bible for Schools and Colleges｜提後 4:21，前後催促的話","https://biblehub.com/commentaries/cambridge/2_timothy/4.htm"],["和合本修訂版・神版｜提多書 3","https://www.bible.com/bible/2625/TIT.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜提多書 3","https://biblehub.com/sbl/titus/3.htm"],["Bible Hub｜多 3:12 原文對照","https://biblehub.com/interlinear/titus/3-12.htm"]]]
])
exhibits.peCopy=["peter1-copy-board.jpg","學寫字的書記用板｜埃及，約主前 2030 年。木板塗白，墨跡排得很密。實物高 22 厘米，寬 8.5 厘米。兩地的文字不同，年代也相隔很遠。這裏只借用在板上練習的動作來理解比喻。","The Met · Gift of Edward S. Harkness, 1928 · 28.9.5 · CC0","https://www.metmuseum.org/art/collection/search/545112"]
registerStudyExtras([
 ["copyline","習字的範本",[11392],"peCopy","彼得前書 2:21–24","1PE/2","眼睛看字，雙腳跟着走","一句話裏，先請人看榜樣，又請人跟腳蹤。把這兩個畫面分開看，眼前各有甚麼動作？","「榜樣」的原文 ὑπογραμμός（hypogrammos）可以指給人臨摹的字樣。在這裏，基督留下榜樣，接下來要人做的卻是跟着他的腳印走。讀到第 22 節，彼得先請我們看基督沒有做甚麼，連他口裏沒有甚麼也說了。","把第 23 節讀慢。受辱罵而不還口，受害而不威嚇，接着還有一件他主動做的事。他把自己交給誰？再讀第 24 節，哪一件事是他親自為我們做的？跟隨主的人可以求助和離開危險，也無須替別人背負罪責。","用木板上一行字和下面的仿寫表現臨摹。希臘字母、書寫方向與筆都是畫者安排。圖中的木板並非經文描述的器具。",[["和合本修訂版・神版｜彼得前書 2","https://www.bible.com/bible/2625/1PE.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜彼得前書 2","https://biblehub.com/sbl/1_peter/2.htm"],["Bible Hub｜彼前 2:21 原文對照","https://biblehub.com/interlinear/1_peter/2-21.htm"],["Thayer｜ὑπογραμμός，臨摹的字樣、榜樣","https://biblehub.com/greek/5261.htm"],["Cambridge Bible for Schools and Colleges｜彼前 2:21，供人仿效的圖樣","https://biblehub.com/commentaries/cambridge/1_peter/2.htm"]]]
])
palDescriptions.guestpaws="戴圓眼鏡的黑白貓背着行囊，扶着一張小摺凳，伸出白爪請人坐下。"
exhibits.peSeat=["peter1-folding-stool.jpg","摺凳｜埃及，約主前 2030 至 1640 年。以木、皮革及青銅或銅合金製成，高約 36 厘米。看看兩條凳腳交疊的位置。這種古老的設計便於移動，不能用來推斷彼得的讀者家裏有哪些家具。","The Met · Rogers Fund, 1912 · 12.182.58 · CC0","https://www.metmuseum.org/art/collection/search/544252"]
registerStudyExtras([
 ["guestpaws","寄居旅伴",[11392,31395],"peSeat","彼得前書 2:11–12","1PE/2","寄居的人也能作東","在第二章聽見自己是客旅的人，到第四章會聽到哪一句跟待客有關的話？","在 2:11，彼得稱讀者是客旅、是寄居的。第 12 節還有一群在旁邊看他們怎樣生活的人。換到 4:9，請看指向誰的方向。這次原文有 εἰς ἀλλήλους（eis allēlous），意思是彼此、互相。打開家門和走進來的，原來都可以是這一群人。","讀第 9 節的末尾，留意那幾個說到怨言的字。再往下一節看看，各人有甚麼可用來服事別人？若我們也是初來的人，有沒有一個空位，可以先留給另一個人？","背着行囊的貓把便攜的摺凳讓出來。交叉凳腳參考埃及木凳。圓眼鏡、背囊和讓座的情景屬今日想像。",[["和合本修訂版・神版｜彼得前書 2","https://www.bible.com/bible/2625/1PE.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜彼得前書 2","https://biblehub.com/sbl/1_peter/2.htm"],["Bible Hub｜彼前 2:11 原文對照","https://biblehub.com/interlinear/1_peter/2-11.htm"],["和合本修訂版・神版｜彼得前書 4","https://www.bible.com/bible/2625/1PE.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜彼得前書 4","https://biblehub.com/sbl/1_peter/4.htm"],["Bible Hub｜彼前 4:9 原文對照","https://biblehub.com/interlinear/1_peter/4-9.htm"],["Bible Hub｜彼前 4:10 原文對照","https://biblehub.com/interlinear/1_peter/4-10.htm"],["Thayer｜παρεπίδημος，寄居的人","https://biblehub.com/greek/3927.htm"],["Thayer｜πάροικος，客旅","https://biblehub.com/greek/3941.htm"],["Thayer｜φιλόξενος，樂意款待","https://biblehub.com/greek/5382.htm"]]]
])
exhibits.judDry=["jude-water-spout.jpg","獅面青銅出水口｜希臘或羅馬，約主前 100 至公元 100 年。管口在張開的嘴裏。這件器物是一對中的一件。照片讓我們想像等水流出來的心情，沒有證據說這個出水口失靈過。","The Met · The Cesnola Collection, Purchased by subscription, 1874–76 · 74.51.5675 · CC0","https://www.metmuseum.org/art/collection/search/244553"]
registerStudyExtras([
 ["drymouth","沒有水的出水口",[11400,11402],"judDry","彼得後書 2:17–19","2PE/2","泉源和雲都少了甚麼？","和修用「無水」說泉源，用「無雨」說浮雲。這兩幅圖在希臘文裏共用哪一個詞？","ἄνυδροι（anydroi，沒有水的）在彼後跟着泉源，在猶大書跟着雲。遠遠看見泉源的人，可能走過去俯身找水。仰望飄來的雲，田裏的人或會停下來等雨。換了一個方向張望，兩次期待都落空。","再讀彼後 2:19 和猶 12 前半節。口裏應許自由的人，自己給甚麼制伏了？跟大家同席的牧人，又先餵飽了誰？試把這兩句話放回無水的泉和無雨的雲旁邊。","用獅面出水口、空盆和雲幫助想像等水的情景。兩封信沒有描寫銅管或水盆，插圖把兩種比喻畫在一起。",[["和合本修訂版・神版｜彼得後書 2","https://www.bible.com/bible/2625/2PE.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜彼得後書 2","https://biblehub.com/sbl/2_peter/2.htm"],["Bible Hub｜彼後 2:17 原文對照","https://biblehub.com/interlinear/2_peter/2-17.htm"],["Thayer｜ἄνυδρος，無水的","https://biblehub.com/greek/504.htm"],["Thayer｜πηγή，泉源","https://biblehub.com/greek/4077.htm"],["Thayer｜νεφέλη，雲","https://biblehub.com/greek/3507.htm"],["和合本修訂版・神版｜猶大書 1","https://www.bible.com/bible/2625/JUD.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜猶大書 1","https://biblehub.com/sbl/jude/1.htm"],["Bible Hub｜猶 1:12 原文對照","https://biblehub.com/interlinear/jude/1-12.htm"]]]
])
palDescriptions.guardpaws="披着綠斗篷的灰紫色虎斑貓站直身子，雙爪捧着一盞陶燈，抬頭望向遠方。"
exhibits.judGuard=["jude-lamp.jpg","陶燈｜羅馬，公元一世紀初，長約 11.6 厘米。把視線從正中的圓孔移到前端，還有一個小孔。器物能幫助想像暗處一點亮光，信中沒有交代燈的產地、樣式和裝飾。","The Met · The Cesnola Collection, Purchased by subscription, 1874–76 · 74.51.2069 · CC0","https://www.metmuseum.org/art/collection/search/241622"]
registerStudyExtras([
 ["guardpaws","看守旅伴",[11401,11403],"judGuard","彼得後書 3:17–18","2PE/3","誰在看守誰？","彼得勸人防備，猶大稱頌那位能保守我們的神。這兩句話裏，哪個動詞換了主語？","在彼後 3:17，φυλάσσεσθε（phylassesthe）是對眾人說的「當防備」。到了猶 24，φυλάξαι（phylaxai）接在說神有能力的字後面。這兩個字形都出自 φυλάσσω（phylassō）。人要防備自己受誘惑墜落，神卻能保守人不失腳。","試把兩句各多讀一行。彼得盼望人在哪兩方面長進？猶大看到人以怎樣的心情站在神面前？猶 21 也有一句「保守自己」，那裏另用 τηρέω（tēreō）。除了相似的字，還可以聽見兩人一起勸勉，也一起把榮耀歸給主。","小貓一爪握着燈柄，一爪托着燈底，抬頭守望。燈借自彼後 1:19 的比喻。綠斗篷和小貓捧燈的姿勢是畫者的想像。",[["和合本修訂版・神版｜彼得後書 3","https://www.bible.com/bible/2625/2PE.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜彼得後書 3","https://biblehub.com/sbl/2_peter/3.htm"],["Bible Hub｜彼後 3:17 原文對照","https://biblehub.com/interlinear/2_peter/3-17.htm"],["Bible Hub｜彼後 3:18 原文對照","https://biblehub.com/interlinear/2_peter/3-18.htm"],["和合本修訂版・神版｜彼得後書 1","https://www.bible.com/bible/2625/2PE.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜彼得後書 1","https://biblehub.com/sbl/2_peter/1.htm"],["Bible Hub｜彼後 1:19 原文對照","https://biblehub.com/interlinear/2_peter/1-19.htm"],["Thayer｜φυλάσσω，防備、看守","https://biblehub.com/greek/5442.htm"],["Thayer｜ἄπταιστος，不失腳的","https://biblehub.com/greek/679.htm"],["和合本修訂版・神版｜猶大書 1","https://www.bible.com/bible/2625/JUD.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜猶大書 1","https://biblehub.com/sbl/jude/1.htm"],["Bible Hub｜猶 1:21 原文對照","https://biblehub.com/interlinear/jude/1-21.htm"],["Bible Hub｜猶 1:24 原文對照","https://biblehub.com/interlinear/jude/1-24.htm"],["Thayer｜τηρέω，保守","https://biblehub.com/greek/5083.htm"]]]
])
exhibits.jnOil=["john1-vial.jpg","玻璃香水瓶｜羅馬，公元一世紀。高約 5.6 厘米，長頸收窄，瓶口向外展開。這是盛放香液的小瓶，借來看當時容器的大小，並無證據顯示曾用作宗教禮儀。","The Met · The Cesnola Collection, Purchased by subscription, 1874–76 · 74.51.5808 · CC0","https://www.metmuseum.org/art/collection/search/244684"]
registerStudyExtras([
 ["scentvial","恩膏與小玻璃瓶",[11408],"jnOil","約翰一書 2:20–27","1JN/2","受膏以後，甚麼常存？","留意第 24 和第 27 節，哪兩樣東西都說到要在他們裏面長久留下來？","χρῖσμα（chrisma，恩膏）可以讓人想到塗抹的油。第 20 節說恩膏從誰而來。到了第 27 節，又說它會教導。這個動作使許多解經者想到聖靈。再回到第 24 節，從起初聽見的也要留在他們裏面。這兩處說常存，都用 μένω（menō）。","試按次序讀三處。第 24 節，誰要住在誰裏面？第 26 節，寫信的人擔心有誰會來？第 27 節，教導最後把人帶回誰那裏？這樣讀，「不用人教導」還會是一句叫大家連這封信也不用讀的話嗎？","小瓶裏金黃的液體借來表現膏油的畫面，瓶身的藍綠色和弧度由畫者安排。經文未曾交代收信人用過這樣的瓶子，也沒有在此吩咐施行抹油禮。",[["和合本修訂版・神版｜約翰一書 2","https://www.bible.com/bible/2625/1JN.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰一書 2","https://biblehub.com/sbl/1_john/2.htm"],["Bible Hub｜約一 2:20 原文對照","https://biblehub.com/interlinear/1_john/2-20.htm"],["Bible Hub｜約一 2:24 原文對照","https://biblehub.com/interlinear/1_john/2-24.htm"],["Bible Hub｜約一 2:27 原文對照","https://biblehub.com/interlinear/1_john/2-27.htm"],["Thayer｜χρῖσμα，恩膏","https://biblehub.com/greek/5545.htm"],["Thayer｜μένω，常存","https://biblehub.com/greek/3306.htm"],["NET Bible｜約一 2:20、27，恩膏與聖靈","https://www.biblegateway.com/passage/?search=1+John+2&version=NET"]]]
])
palDescriptions.givepaws="一邊黑耳、一邊橙耳的三花貓穿着紫背心，雙爪遞出折好的藍毯子。"
exhibits.jnCover=["john1-blanket.jpg","蓋布或毯子殘片｜公元三至五世紀，亞麻與羊毛。圓形的交織紋飾下面，兩道深色橫紋相隔不遠。館方保留兩種用途的可能。物件年代較晚，借來看一件可供日常使用的織物。","The Met · Gift of George F. Baker, 1890 · 90.5.899 · CC0","https://www.metmuseum.org/art/collection/search/444372"]
registerStudyExtras([
 ["givepaws","送暖旅伴",[11410,31411],"jnCover","約翰一書 3:16–18","1JN/3","原來兩個人都有","一個人有財物，另一個人缺乏。若看希臘文，兩邊卻各有一個「有」。第二個人有甚麼？","在第 17 節，「有」和「有需要」用的是同一個動詞 ἔχω（echō）。前面是 ἔχῃ（echē），那個人手上有日用的財物。接着是 χρείαν ἔχοντα（chreian echonta），他眼前的弟兄有一個需要。讀到這裏，兩個人的處境已經在同一句話裏相遇。","把手指移到下一個動作。這個看得見別人的人，可以把甚麼關上？再去看 4:20，若我們說自己愛看不見的神，這句話會請我們回過頭來，好好看看哪一個人？","貓把折好的毛毯遞出來。毯子的花邊和顏色都是插畫想像。書信沒有列出弟兄缺少甚麼，遇上真實的需要，還得留心眼前這一個人。",[["和合本修訂版・神版｜約翰一書 3","https://www.bible.com/bible/2625/1JN.3.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰一書 3","https://biblehub.com/sbl/1_john/3.htm"],["Bible Hub｜約一 3:17 原文對照","https://biblehub.com/interlinear/1_john/3-17.htm"],["和合本修訂版・神版｜約翰一書 4","https://www.bible.com/bible/2625/1JN.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰一書 4","https://biblehub.com/sbl/1_john/4.htm"],["Bible Hub｜約一 4:20 原文對照","https://biblehub.com/interlinear/1_john/4-20.htm"],["Thayer｜ἔχω，有","https://biblehub.com/greek/2192.htm"],["Thayer｜κλείω，關上","https://biblehub.com/greek/2808.htm"],["NET Bible｜約一 3:17，日用所需和關閉惻隱之心","https://www.biblegateway.com/passage/?search=1+John+3&version=NET"]]]
])
exhibits.jnSheet=["john2-sheet.jpg","用僧侶體書寫的紙草信件｜埃及，約主前 1473 至 1458 年。紙草與墨，長 17.5 厘米，寬 4.5 厘米。「僧侶體」是古埃及文字的一種書體。材料可以比較，年代、文字及收信人卻跟約翰二書不同。","The Met · Rogers Fund, 1927 · 27.3.560 · CC0","https://www.metmuseum.org/art/collection/search/544847"]
registerStudyExtras([
 ["inkpause","還有空白的紙",[11416],"jnSheet","約翰二書 1:12–13","2JN/1","有紙有墨，為何先停筆？","紙和墨都出現了，下一個畫面卻有兩張嘴。試在第 12 節，把這兩組配對的詞找出來。","原文 διὰ χάρτου καὶ μέλανος（dia chartou kai melanos）說到用紙和墨。下一句說 στόμα πρὸς στόμα（stoma pros stoma），直譯是口對着口，意思是當面談話。長老知道有些話可以寫，有些話想等對方也在場，再一起說。","讀完第 12 節，好像已經要把紙收起來了。可是下一節，還有一群人把問候託在這封信裏。長老希望親自去，哪些人的問候卻可以比他早一步到達？","插畫留了半張空白，讓人想起長老還有許多事想說。紙張的形狀、墨水瓶的顏色和剩下多少空間都是想像。",[["和合本修訂版・神版｜約翰二書 1","https://www.bible.com/bible/2625/2JN.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰二書 1","https://biblehub.com/sbl/2_john/1.htm"],["Bible Hub｜約二 1:12 原文對照","https://biblehub.com/interlinear/2_john/1-12.htm"],["Bible Hub｜約二 1:13 原文對照","https://biblehub.com/interlinear/2_john/1-13.htm"],["Thayer｜χάρτης，紙、紙草紙","https://biblehub.com/greek/5489.htm"],["Thayer｜μέλαν，墨","https://biblehub.com/greek/3188.htm"],["Thayer｜στόμα，口","https://biblehub.com/greek/4750.htm"],["NET Bible｜約二 12，當面說話","https://www.biblegateway.com/passage/?search=2+John+1&version=NET"]]]
])
palDescriptions.namepaws="穿紫色上衣、背黃色小袋的橘貓笑彎了眼睛，一爪放在嘴邊，另一爪高高揚起。"
exhibits.jnFriend=["john3-name.jpg","青銅印模｜羅馬，公元一世紀，長約 8.7 厘米。館方從印文辨認出 Lucius Herennius Florus 的名字，估計印模曾標記家中物資。照片所見的圓面還刻有古代雙蛇杖圖案。這裏只作歷史比較，並非該猶的印章，信裏也沒有要求以印章問安。","The Met · Fletcher Fund, 1930 · 30.11.2 · CC0","https://www.metmuseum.org/art/collection/search/253046"]
registerStudyExtras([
 ["namepaws","指名旅伴",[11416,11417],"jnFriend","約翰三書 1:13–15","3JN/1","最後一句，還有一件事要做","兩封信末都有人託長老問安。哪一封還要收信的人，把問候接着送下去？","約二 13 找得到問候你的兒女們。到約三末句，先是朋友們向你問安，再讀 ἀσπάζου（aspazou，你要問候），又有一群朋友等你去問安。這個動詞只向一個人說，接下來卻要按名字逐一去做。","試把兩封信的最後一句各念一次。若你是那位帶信的人，哪一封信讀完就可以等候主人的回應，哪一封讀完，還會看見主人忙着去找別人？經文沒有交代他用多少時間才問候完每個人。","小貓一爪揮手，一爪放在嘴旁，想像遇見朋友時叫他名字的姿勢。斜背包和衣服屬插畫想像。館藏印模只供比較記下人名的方式。",[["和合本修訂版・神版｜約翰二書 1","https://www.bible.com/bible/2625/2JN.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰二書 1","https://biblehub.com/sbl/2_john/1.htm"],["Bible Hub｜約二 1:12 原文對照","https://biblehub.com/interlinear/2_john/1-12.htm"],["Bible Hub｜約二 1:13 原文對照","https://biblehub.com/interlinear/2_john/1-13.htm"],["和合本修訂版・神版｜約翰三書 1","https://www.bible.com/bible/2625/3JN.1.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜約翰三書 1","https://biblehub.com/sbl/3_john/1.htm"],["Bible Hub｜約三 1:13 原文對照","https://biblehub.com/interlinear/3_john/1-13.htm"],["Bible Hub｜約三 1:14 原文對照","https://biblehub.com/interlinear/3_john/1-14.htm"],["Thayer｜φίλος，朋友","https://biblehub.com/greek/5384.htm"],["Thayer｜ἀσπάζομαι，問候","https://biblehub.com/greek/782.htm"],["Thayer｜ὄνομα，名字","https://biblehub.com/greek/3686.htm"],["NET Bible｜約三 15，兩地朋友的稱呼","https://www.biblegateway.com/passage/?search=3+John+1&version=NET"]]]
])
exhibits.revCounter=["revelation-counter.jpg","石製算子或遊戲棋子｜寬約 2.4 厘米。館方未標定年代，表面也看不見名字。只用來比較一顆小石握在掌中的大小，不據此認定白石的用途。","The Met · Gift of J. Pierpont Morgan, 1917 · 17.194.629 · CC0","https://www.metmuseum.org/art/collection/search/249862"]
registerStudyExtras([
 ["hiddenstone","寫了新名的白石",[11421],"revCounter","啟示錄 2:13–17","REV/2","有一個名字，旁人沒有讀到","這一封短短的信，有一個人的名字讓所有教會聽見了。另有一個名字，只有一位知道。是哪兩個？","別迦摩的人堅守主的名。說到在他們中間被殺的見證人，主還叫出安提帕的名字。到第 17 節，白石上又有一個新名。希臘文的「那個」是中性，跟前面的「名」相配。只有領受的人知道的，是那個名。至於寫的是誰的名，這一節沒有直接說明。ψῆφος（psēphos）可以指投票的小石，有人也聯想到入場的憑證。兩種比喻都不能解釋所有細節。無論怎樣想像，兩次「我要賜給他」都值得慢慢讀。","第一次，得勝的人可以吃甚麼？第二次，他拿到的東西上面寫着甚麼？","插畫把白石翻到背面，讓新名留在看不見的一邊。星光表達禮物的珍貴。經文沒有交代石頭大小、形狀或寫在哪一面。",[["和合本修訂版・神版｜啟示錄 2","https://www.bible.com/bible/2625/REV.2.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜啟示錄 2","https://biblehub.com/sbl/revelation/2.htm"],["Bible Hub｜啟 2:13 原文對照","https://biblehub.com/interlinear/revelation/2-13.htm"],["Bible Hub｜啟 2:17 原文對照","https://biblehub.com/interlinear/revelation/2-17.htm"],["Thayer｜ψῆφος，小石","https://biblehub.com/greek/5586.htm"],["NET Bible｜Revelation 2 譯者註","https://www.biblegateway.com/passage/?search=Revelation+2&version=NET"],["W. H. Simcox｜Cambridge Bible for Schools and Colleges，啟 2","https://biblehub.com/commentaries/cambridge/revelation/2.htm"]]]
])
palDescriptions.bowlofpraise="白貓一邊耳朵和眼睛有深色斑，披紫色小斗篷，雙爪捧着一個冒出縷縷香煙的金碗。"
exhibits.revBowl=["revelation-phiale.jpg","古希臘金質奠酒碗｜主前四至三世紀。寬敞的碗口、中間的凸起和四周一圈圈紋飾，可以幫助想像器形。這件器物有自己的祭祀用途，年代和信仰背景有別，並非異象中的器物。","The Met · Rogers Fund, 1962 · 62.11.1 · CC0","https://www.metmuseum.org/art/collection/search/255122"]
registerStudyExtras([
 ["bowlofpraise","捧香旅伴",[11425,11426],"revBowl","啟示錄 5:6–10","REV/5","從寶座前到羔羊面前","第四章長老俯伏，從頭上取下甚麼？到了第五章，約翰又寫長老俯伏，手裏多了甚麼？","第 4 章，長老向坐寶座的俯伏，把冠冕放在寶座前。到了第 5 章，羔羊剛接過書卷，四活物和長老就俯伏在他面前。這一回，約翰讓我們看見琴和盛滿香的金器。「金爐」的原文 φιάλας（phialas）指敞口的碗。末句的「這些」按字形可接回金碗，和修等三個中文譯本都把讀者的眼光帶到碗裏的香。還未聽見新歌，原來眾聖徒的祈禱已在羔羊面前。","兩次頌讚各有一個「因為」。把它們接起來讀，天上的敬拜讓人記起神為世界做過哪兩件事？","小貓捧着一個敞口的金碗。香煙和衣服顏色是插畫想像。經文沒有吩咐信徒照樣備辦器具，也沒有交代每個人怎樣把琴和碗一起拿着。",[["和合本修訂版・神版｜啟示錄 4","https://www.bible.com/bible/2625/REV.4.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜啟示錄 4","https://biblehub.com/sbl/revelation/4.htm"],["Bible Hub｜啟 4:10 原文對照","https://biblehub.com/interlinear/revelation/4-10.htm"],["Bible Hub｜啟 4:11 原文對照","https://biblehub.com/interlinear/revelation/4-11.htm"],["和合本修訂版・神版｜啟示錄 5","https://www.bible.com/bible/2625/REV.5.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜啟示錄 5","https://biblehub.com/sbl/revelation/5.htm"],["Bible Hub｜啟 5:6 原文對照","https://biblehub.com/interlinear/revelation/5-6.htm"],["Bible Hub｜啟 5:7 原文對照","https://biblehub.com/interlinear/revelation/5-7.htm"],["Bible Hub｜啟 5:8 原文對照","https://biblehub.com/interlinear/revelation/5-8.htm"],["Bible Hub｜啟 5:9 原文對照","https://biblehub.com/interlinear/revelation/5-9.htm"],["中文標準譯本｜啟 5","https://www.bible.com/bible/312/REV.5.CSBT"],["新譯本｜啟 5","https://www.bible.com/bible/40/REV.5.CNV"],["Thayer｜φιάλη，碗","https://biblehub.com/greek/5357.htm"],["W. H. Simcox｜Cambridge Bible for Schools and Colleges，啟 5","https://biblehub.com/commentaries/cambridge/revelation/5.htm"]]]
])
exhibits.revModel=["revelation-roll.jpg","紙草卷模型｜埃及，約主前 1396 至 1386 年，埃及釉陶，長 5.5 厘米。模型是合起來的，天使手上的卻是展開的。模型只能供看外形，不能拿來量小書卷。","The Met · Theodore M. Davis Collection, Bequest of Theodore M. Davis, 1915 · 30.8.33 · CC0","https://www.metmuseum.org/art/collection/search/544837"]
registerStudyExtras([
 ["tasteroll","展開的小書卷",[11431],"revModel","啟示錄 10:8–11","REV/10","聽見的次序和吃下去的次序","這一小卷，天使說起它時有兩種味道。到約翰自己來講，哪一種先出現？","天使先說肚子會發苦，再說口中甘甜如蜜。約翰自己吃了，順序倒過來，先嘗到甜，後來肚子才苦。兩次提到的地方也不同。甘甜在口裏，苦卻要留在裏面慢慢承受。第 10 節用 ἐπικράνθη（epikranthē），說肚子變苦了。若停在甜的一半，還沒聽完天使的話。若停在苦的一半，也漏聽了下一句。那時候，約翰還有說預言的工作要做。","把第 4 節和第 11 節並排，哪一件事不可寫出來，哪一件事卻必須再做？","插畫在展開的書卷旁畫一滴蜜，提醒我們留意口中的滋味。約翰只說甘甜如蜜。紙色、墨痕和蜜滴都是聯想。",[["和合本修訂版・神版｜啟示錄 10","https://www.bible.com/bible/2625/REV.10.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜啟示錄 10","https://biblehub.com/sbl/revelation/10.htm"],["Bible Hub｜啟 10:2 原文對照","https://biblehub.com/interlinear/revelation/10-2.htm"],["Bible Hub｜啟 10:4 原文對照","https://biblehub.com/interlinear/revelation/10-4.htm"],["Bible Hub｜啟 10:8 原文對照","https://biblehub.com/interlinear/revelation/10-8.htm"],["Bible Hub｜啟 10:9 原文對照","https://biblehub.com/interlinear/revelation/10-9.htm"],["Bible Hub｜啟 10:10 原文對照","https://biblehub.com/interlinear/revelation/10-10.htm"],["Bible Hub｜啟 10:11 原文對照","https://biblehub.com/interlinear/revelation/10-11.htm"],["Thayer｜πικραίνω，使苦","https://biblehub.com/greek/4087.htm"],["W. H. Simcox｜Cambridge Bible for Schools and Colleges，啟 10","https://biblehub.com/commentaries/cambridge/revelation/10.htm"],["NET Bible｜Revelation 10 譯者註","https://www.biblegateway.com/passage/?search=Revelation+10&version=NET"]]]
])
palDescriptions.standwhite="穿白袍的橘貓合起雙爪，臂彎裏有一小枝青綠的棕葉。"
exhibits.revPalm=["revelation-palm.jpg","扭捲的棕葉｜拜占庭時期埃及，約主後 580–640 年。這束棗椰葉纖維能看見一條條葉片怎樣摺起來。它有別於手持的樹枝，只供觀察植物材料。","The Met · Rogers Fund, 1914 · 14.1.561 · CC0","https://www.metmuseum.org/art/collection/search/475026"]
registerStudyExtras([
 ["standwhite","白衣旅伴",[11427,11428],"revPalm","啟示錄 7:9–17","REV/7","誰的手拿着棕樹枝？","第六章末了，有人巴不得山和巖石遮住自己。到了第七章，站在寶座前的人手裏正拿着甚麼？","「誰能站得住呢？」第 6 章的最後一句，問完就停下來。先聽見受印者的數目，到了第 7 章第 9 節，約翰才讓我們看見這麼多人站着。他先說站在哪裏，然後說衣裳的顏色，最後才說手中的棕樹枝。約翰還想讓我們看見另一個畫面。這些從大患難出來的人有過眼淚。畫面末了，動手擦去他們一切眼淚的是神。今天把白衣和棕枝畫下來，也給那些未乾的眼淚留個位置。","第 9 節，眾人站在誰的面前？到第 17 節，羔羊要領他們到哪裏？誰要擦去他們的眼淚？","白袍和棕枝取自第 9 節。小貓的肩帶和合掌姿勢出自想像。經文沒有交代棕樹的品種，也沒有要求人人用同一姿勢讚美。",[["和合本修訂版・神版｜啟示錄 6","https://www.bible.com/bible/2625/REV.6.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜啟示錄 6","https://biblehub.com/sbl/revelation/6.htm"],["Bible Hub｜啟 6:16 原文對照","https://biblehub.com/interlinear/revelation/6-16.htm"],["Bible Hub｜啟 6:17 原文對照","https://biblehub.com/interlinear/revelation/6-17.htm"],["和合本修訂版・神版｜啟示錄 7","https://www.bible.com/bible/2625/REV.7.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜啟示錄 7","https://biblehub.com/sbl/revelation/7.htm"],["Bible Hub｜啟 7:9 原文對照","https://biblehub.com/interlinear/revelation/7-9.htm"],["Bible Hub｜啟 7:13 原文對照","https://biblehub.com/interlinear/revelation/7-13.htm"],["Bible Hub｜啟 7:14 原文對照","https://biblehub.com/interlinear/revelation/7-14.htm"],["Bible Hub｜啟 7:15 原文對照","https://biblehub.com/interlinear/revelation/7-15.htm"],["Bible Hub｜啟 7:17 原文對照","https://biblehub.com/interlinear/revelation/7-17.htm"],["Thayer｜φοῖνιξ，棕樹、棕枝","https://biblehub.com/greek/5404.htm"],["W. H. Simcox｜Cambridge Bible for Schools and Colleges，啟 7","https://biblehub.com/commentaries/cambridge/revelation/7.htm"]]]
])
exhibits.psLastDoor=["psalms7-bolt.jpg","木門閂｜古埃及底比斯，約主前 721–664 年或更晚。長 17.4 厘米，一端有短短的突起，另一端有一道裂縫。這根木閂讓人想像關門的動作。詩人請神守門，有沒有求神把門閂死？","The Met · Rogers Fund, 1928 · 28.3.136 · CC0","https://www.metmuseum.org/art/collection/search/553795"]
registerStudyExtras([
 ["lipsdoor","嘴唇的門",[11436],"psLastDoor","詩篇 141:1–10","PSA/141","門裏門外，誰需要保護？","敵人把圈套設在外面，詩人請神看守的第一道門，卻安在哪裏？","詩人在第 3 節求耶和華為他的口設立看守，守護他嘴唇的門。讀和修會看見「把守我的嘴唇」，中文標準譯本把「門」也譯了出來。翻到同一譯本第 9 節的「保守我」。在希伯來文裏，前面說的看守是名詞，這裏的保守是動詞，兩者出自同一字根。先求神守着我的口，免得我也跟着作惡。後來求神守着我這個人，免得我掉進別人設的網羅裏。","試再讀第 1、3、9 節。若把這扇門永遠閂起來，開頭和接近結尾的兩聲呼求還怎樣說得出口？","嘴唇的門來自詩裏的比喻。木閂參考埃及實物，門板的顏色和打開的角度是插畫想像。詩人沒有說到門板的樣式或門閂。",[["和合本修訂版・神版｜詩篇 141","https://www.bible.com/zh-TW/bible/2625/PSA.141.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["詩篇 141，中文標準譯本","https://www.bible.com/zh-TW/bible/312/PSA.141.CSBT"],["Westminster Leningrad Codex，詩 141","https://biblehub.com/wlc/psalms/141.htm"],["第 3 節逐詞","https://biblehub.com/interlinear/psalms/141-3.htm"],["第 9 節逐詞","https://biblehub.com/interlinear/psalms/141-9.htm"],["שָׁמְרָה","https://biblehub.com/hebrew/8108.htm"],["שׁמר","https://biblehub.com/hebrew/8104.htm"],["דַּל","https://biblehub.com/hebrew/1817.htm"],["Cambridge Bible for Schools and Colleges，詩 141:3–5","https://biblehub.com/commentaries/cambridge/psalms/141.htm"]]]
])
palDescriptions.singcymbal="灰色虎斑貓繫着珊瑚色領巾，兩爪各拿一面小金鈸，張口歌唱。"
exhibits.psLastCymbals=["psalms7-cymbals.jpg","青銅鈸｜Sbaita，公元五至八世紀。六件帶銅綠的圓片分兩排，右上那件中央只有小孔。這組青銅鈸比詩篇晚得多，單看照片聽不出詩中兩行鈸聲的分別。","The Met · Gift of H. Dunscombe Colt, 1937 · 37.75.25 · CC0","https://www.metmuseum.org/art/collection/search/449186"]
registerStudyExtras([
 ["singcymbal","敲鈸旅伴",[11435,11443],"psLastCymbals","詩篇 150:5–6","PSA/150","從求救的聲音到最後的鈸聲","鈸聲一停，還聽見誰？","詩篇第 140 篇一開口就向耶和華喊「求你救我」。在希伯來文裏，「救」和「我」連成一個字。面對殘暴的人，這一個人急着要神聽見他的聲音。到了第 150 篇第 5 節，兩行都用同一句話起頭，意思是「你們要用鈸讚美他」。直到每行最後一個字，聲音才有分別。第一行寫鈸的響聲，第二行用的字也可以指人群的歡呼。","請把這兩行讀出聲，再輕輕讀下一句。手上若沒有樂器，還要有甚麼，才可以加入？那個只能喊一聲「求你救我」的人，也在一切有氣息的當中。","鈸取材自詩篇最後一件樂器，圓形參考館藏。金黃色、兩爪各拿一面和敲擊姿勢都是插畫想像。詩句沒有交代鈸的直徑，也不能按後世實物判斷詩人用了哪兩種鈸。",[["詩篇 140，和合本修訂版神版","https://www.bible.com/zh-TW/bible/2625/PSA.140.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["和合本修訂版・神版｜詩篇 150","https://www.bible.com/zh-TW/bible/2625/PSA.150.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["詩篇 150，中文標準譯本","https://www.bible.com/zh-TW/bible/312/PSA.150.CSBT"],["詩 140","https://biblehub.com/wlc/psalms/140.htm"],["詩 150","https://biblehub.com/wlc/psalms/150.htm"],["詩 140:1 逐詞","https://biblehub.com/interlinear/psalms/140-1.htm"],["BDB 2502","https://biblehub.com/hebrew/2502.htm"],["詩 150:5 逐詞","https://biblehub.com/interlinear/psalms/150-5.htm"],["詩 150:6 逐詞","https://biblehub.com/interlinear/psalms/150-6.htm"],["צְלָצַל","https://biblehub.com/hebrew/6767.htm"],["שָׁמַע","https://biblehub.com/hebrew/8088.htm"],["תְּרוּעָה","https://biblehub.com/hebrew/8643.htm"],["נְשָׁמָה","https://biblehub.com/hebrew/5397.htm"],["Cambridge Bible for Schools and Colleges，詩 150:5–6","https://biblehub.com/commentaries/cambridge/psalms/150.htm"]]]
])
exhibits.revCup=["revelation-citycup.jpg","高腳金杯｜阿瓦爾或拜占庭，八世紀，高約 17 厘米。杯身一層層的紋飾接近杯口時換了花樣。這件實物比啟示錄晚得多，借來看器形，與經文所說的大城沒有出土關聯。","The Met · Gift of J. Pierpont Morgan, 1917 · 17.190.1712a · CC0","https://www.metmuseum.org/art/collection/search/464121"]
registerStudyExtras([
 ["cupofcity","大城的金杯",[11450],"revCup","啟示錄 17:3–6、18","REV/17","同一種金色，裏外兩回事","如果讀到「手拿着金杯」就停下來，你會想像杯裏盛着甚麼？","第 4 節的金子先出現在裝飾上，再出現在手裏。讀到 ποτήριον χρυσοῦν（potērion chrysoun，金杯），我們已經知道器皿是甚麼質地。接下來，約翰寫這杯在她手裏，然後用 γέμον（gemon，盛滿）把目光帶進杯裏。經文說裏面滿了可憎和污穢的東西。讀到第 6 節，還會看見她喝醉了，所喝的是聖徒和見證人的血。這幾樣細節一步步拆開那座城引以為榮的外表。","看到第 18 節，天使說這女人是誰？若從這一句回看金杯，這個形象要揭出的是哪一種權勢？","金杯取自異象，高腳外形參考後世實物。傾斜角度、深色杯面和菱形圖案屬插畫想像。經文把城比作女人，不能據此用服飾或相貌評斷女性。",[["和合本修訂版・神版｜啟示錄 17","https://www.bible.com/bible/2625/REV.17.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜啟示錄 17","https://biblehub.com/sbl/revelation/17.htm"],["Bible Hub｜啟 17:4 原文對照","https://biblehub.com/interlinear/revelation/17-4.htm"],["Bible Hub｜啟 17:5 原文對照","https://biblehub.com/interlinear/revelation/17-5.htm"],["Bible Hub｜啟 17:6 原文對照","https://biblehub.com/interlinear/revelation/17-6.htm"],["Bible Hub｜啟 17:18 原文對照","https://biblehub.com/interlinear/revelation/17-18.htm"],["Thayer｜ποτήριον，杯","https://biblehub.com/greek/4221.htm"],["W. H. Simcox｜Cambridge Bible for Schools and Colleges，啟 17","https://biblehub.com/commentaries/cambridge/revelation/17.htm"]]]
])
palDescriptions.portgazer="深灰色小貓穿着棕色短褸，抱着一艘小帆船，舉起一爪遮光向遠處看。"
exhibits.revHarbour=["revelation-harbour.jpg","理查德・厄洛姆《水手裝貨的海港》｜1774 年，製版採用美柔汀法。看看右方岸邊的人和重物，再望向較遠的船。這幅後世作品幫助想像裝貨，不用來重建第一世紀的港口。","The Met · Harris Brisbane Dick Fund, 1917 · 17.3.3021 · CC0","https://www.metmuseum.org/art/collection/search/384642"]
registerStudyExtras([
 ["portgazer","望港旅伴",[11448,11451],"revHarbour","啟示錄 18:11–19","REV/18","海上的歌聲和遠處的哀聲","兩群人都站着。一群人唱歌，另一群人哀哭。他們各自說起誰？","一邊像是攙雜了火的玻璃海，勝過獸的人站着，手裏拿着神的豎琴，歌唱神的作為。另一邊也有火，船長和水手卻遠遠站着，眼前升起大城焚燒的煙。一句「誰敢不敬畏你」和一句「有哪一個城能跟這大城比呢」，聽來都是問句。前一句接着說，萬民要來敬拜神。後一句卻沒有提起神。再看看航海的人在下一節說，大家曾怎樣靠這城發財。讀到貨單末尾，還記得有誰也被當作貨物？","把兩句問話讀一遍。水手為甚麼忘不了那座城？再退回第 13 節，看看這座城讓人發財的貨單，最後竟列出誰。","小貓舉爪遠眺，臂彎裏的帆船代表靠海為業的人。衣服和船的形狀屬插畫想像。第 15 章描寫的是異象中的玻璃海，兩群人不在同一個港口。",[["和合本修訂版・神版｜啟示錄 15","https://www.bible.com/bible/2625/REV.15.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜啟示錄 15","https://biblehub.com/sbl/revelation/15.htm"],["Bible Hub｜啟 15:2 原文對照","https://biblehub.com/interlinear/revelation/15-2.htm"],["Bible Hub｜啟 15:3 原文對照","https://biblehub.com/interlinear/revelation/15-3.htm"],["Bible Hub｜啟 15:4 原文對照","https://biblehub.com/interlinear/revelation/15-4.htm"],["和合本修訂版・神版｜啟示錄 18","https://www.bible.com/bible/2625/REV.18.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜啟示錄 18","https://biblehub.com/sbl/revelation/18.htm"],["Bible Hub｜啟 18:11 原文對照","https://biblehub.com/interlinear/revelation/18-11.htm"],["Bible Hub｜啟 18:12 原文對照","https://biblehub.com/interlinear/revelation/18-12.htm"],["Bible Hub｜啟 18:13 原文對照","https://biblehub.com/interlinear/revelation/18-13.htm"],["Bible Hub｜啟 18:15 原文對照","https://biblehub.com/interlinear/revelation/18-15.htm"],["Bible Hub｜啟 18:17 原文對照","https://biblehub.com/interlinear/revelation/18-17.htm"],["Bible Hub｜啟 18:18 原文對照","https://biblehub.com/interlinear/revelation/18-18.htm"],["Bible Hub｜啟 18:19 原文對照","https://biblehub.com/interlinear/revelation/18-19.htm"],["W. H. Simcox｜Cambridge Bible for Schools and Colleges，啟 15","https://biblehub.com/commentaries/cambridge/revelation/15.htm"],["W. H. Simcox｜Cambridge Bible for Schools and Colleges，啟 18","https://biblehub.com/commentaries/cambridge/revelation/18.htm"]]]
])
exhibits.revMeasure=["revelation-cubit.jpg","木製量尺｜埃及中王國時期，約主前 1981 至 1640 年。實物長 70.5 厘米，略呈弧形。這件比啟示錄早得多的木器只供觀察，不代表約翰所說的肘長或天使手中的金蘆葦。","The Met · Rogers Fund, 1915 · 15.3.1128 · CC0","https://www.metmuseum.org/art/collection/search/557017"]
registerStudyExtras([
 ["cityreed","量城的金蘆葦",[11456],"revMeasure","啟示錄 21:12–17、21、25","REV/21","量尺還在手，城門的尺寸呢？","第 15 節提到三樣要量的東西。往下再讀兩節，找得到三組尺寸嗎？","天使手裏拿着量尺，和修譯作「金的蘆葦」。原文先說是量具，再說那是一根金蘆葦。約翰列出城、城門和城牆。接着他報出城的尺度，還特意說長、寬、高一樣。又報出城牆的量度，卻沒有在這裏給每一道門的高度或闊度。要認識這些門，可以從前後幾節找到更多資料。門上有名字，每道門是一顆珍珠，白天總不關閉。","把第 12、13 節的方位和第 25 節的時間一起讀。知道城門向哪裏開、甚麼時候不關，跟只知道它有多大，帶來的想像有甚麼不同？","金色來自經文，長形量具參照館藏。長短刻度、顏色深淺及閃光是插畫想像，不能用來換算聖城的大小。",[["和合本修訂版・神版｜啟示錄 21","https://www.bible.com/bible/2625/REV.21.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜啟示錄 21","https://biblehub.com/sbl/revelation/21.htm"],["Bible Hub｜啟 21:12 原文對照","https://biblehub.com/interlinear/revelation/21-12.htm"],["Bible Hub｜啟 21:13 原文對照","https://biblehub.com/interlinear/revelation/21-13.htm"],["Bible Hub｜啟 21:15 原文對照","https://biblehub.com/interlinear/revelation/21-15.htm"],["Bible Hub｜啟 21:16 原文對照","https://biblehub.com/interlinear/revelation/21-16.htm"],["Bible Hub｜啟 21:17 原文對照","https://biblehub.com/interlinear/revelation/21-17.htm"],["Bible Hub｜啟 21:21 原文對照","https://biblehub.com/interlinear/revelation/21-21.htm"],["Bible Hub｜啟 21:25 原文對照","https://biblehub.com/interlinear/revelation/21-25.htm"],["Thayer｜κάλαμος，蘆葦","https://biblehub.com/greek/2563.htm"],["Thayer｜μετρέω，量度","https://biblehub.com/greek/3354.htm"],["W. H. Simcox｜Cambridge Bible for Schools and Colleges，啟 21","https://biblehub.com/commentaries/cambridge/revelation/21.htm"],["中文標準譯本｜啟 21","https://www.bible.com/bible/312/REV.21.CSBT"],["新譯本｜啟 21","https://www.bible.com/bible/40/REV.21.CNV"]]]
])
palDescriptions.sharewater="繫着綠色小領巾的奶油色貓，雙爪把圓鼓鼓的青綠玻璃水壺遞出。"
exhibits.revJug=["revelation-waterjar.jpg","玻璃壺｜羅馬，第一世紀晚期至第二世紀，高 20.2 厘米。順着一道斜紋，看看圓鼓的壺身怎樣在壺口收窄。借日用器皿想像取水，沒有證據說這件壺盛過甚麼。","The Met · Gift of Henry G. Marquand, 1881 · 81.10.13 · CC0","https://www.metmuseum.org/art/collection/search/245170"]
registerStudyExtras([
 ["sharewater","送水旅伴",[11455,11458],"revJug","啟示錄 22:16–17","REV/22","口渴的人，走到句子的哪裏？","先把兩節的「口渴的人」圈起來。一處說誰要給他水，另一處請他做甚麼？","讀第 21 章第 6 節，先聽見坐在寶座上的那位說「我要」。原文緊接着就提到「給那口渴的人」（τῷ διψῶντι，tō dipsōnti）。他是領受這份禮物的人。再讀第 22 章第 17 節，還是說這個「口渴的人」（ὁ διψῶν，ho dipsōn），這次他成了句子的主語。輪到他走過來了。下一句又請願意的人取水。從神答應賜水，到口渴的人可以前來，水都是白白給的。","讀一遍第 21 章的應許，停一停，再從第 22 章的「口渴的人」讀到句末。若是一位今天才打開第一頁的朋友，他也可以來嗎？","小貓把圓壺遞出，借用館藏玻璃壺的彎柄和斜紋。這個動作是邀請的想像。經文說泉水和河，沒有說入城要拿水壺，生命的水也無須靠讀畢日數換取。",[["和合本修訂版・神版｜啟示錄 21","https://www.bible.com/bible/2625/REV.21.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜啟示錄 21","https://biblehub.com/sbl/revelation/21.htm"],["Bible Hub｜啟 21:5 原文對照","https://biblehub.com/interlinear/revelation/21-5.htm"],["Bible Hub｜啟 21:6 原文對照","https://biblehub.com/interlinear/revelation/21-6.htm"],["Bible Hub｜啟 21:7 原文對照","https://biblehub.com/interlinear/revelation/21-7.htm"],["和合本修訂版・神版｜啟示錄 22","https://www.bible.com/bible/2625/REV.22.%E5%92%8C%E5%90%88%E6%9C%AC2010%20-%20%E7%A5%9E%E7%89%88"],["SBL Greek New Testament｜啟示錄 22","https://biblehub.com/sbl/revelation/22.htm"],["Bible Hub｜啟 22:16 原文對照","https://biblehub.com/interlinear/revelation/22-16.htm"],["Bible Hub｜啟 22:17 原文對照","https://biblehub.com/interlinear/revelation/22-17.htm"],["Bible Hub｜啟 22:20 原文對照","https://biblehub.com/interlinear/revelation/22-20.htm"],["Thayer｜διψάω，口渴","https://biblehub.com/greek/1372.htm"],["Thayer｜δωρεάν，白白、無償","https://biblehub.com/greek/1432.htm"],["W. H. Simcox｜Cambridge Bible for Schools and Colleges，啟 22","https://biblehub.com/commentaries/cambridge/revelation/22.htm"],["中文標準譯本｜啟 22","https://www.bible.com/bible/312/REV.22.CSBT"],["新譯本｜啟 22","https://www.bible.com/bible/40/REV.22.CNV"]]]
])
const postReadingKinds=new Set(['sharewater','cityreed','portgazer','cupofcity','singcymbal','lipsdoor','standwhite','tasteroll','bowlofpraise','hiddenstone','namepaws','inkpause','givepaws','scentvial','guardpaws','drymouth','guestpaws','copyline','winterpaws','troascloak','pearlpendant','loafpaws','truthcolumn','peacepaws','sealedbox','braidpaws','newtunic','writerpaws','shoreembers','vinelovepaws','girdedtowel','accountstylus','stridepaws','driftingboat','pleapaws','boundbelt','westwardpaws','graftshoot','trackpaws','openvoice','frondpaws','unboundcloth','lambpaws','lenspaws','mendpaws','wallbasket','visitpaws','earthenpair','loadpaws','placepaws','boxingwraps','roundcanpaws','staycatpaws','garlandpaws','sixstonejars','doughpaws','greetreed','meetpaws','summoncall','silvershrine','voiceletter','twinbasket','runnerjar','sproutpaws','columnroll','prayerpaws','tongueflame','fishdish','courtfire','earlystep','dawnshawl','breathscale','findpaw','roomcouch','lampwatch','listenpaw','tearpouch','opencat','pickedfig','waxcat','unrollcat','walkporch','cupcat','turnstone','heedcat','refinepot','tellcat','zionhorn','readstage','masoncat','stepscat','roofsprout','feastcat','sceptretip','staffpair','cordcat','bronzepair','piercedpurse','basincat','earthstool','clapcat','swallownest','hiddenarrow','cradlecat','reedline','watchcat','windowcat','wallwords','brickcity','crossroadcat','grainstone','baruchdeed','citytower','shardflask','splitcistern','seasoncat','sharepot','troughcat','vinehook','brokenyoke','reedboat','cargoamphora','surveyorcat','scantephah','brickmould','framedrum','palmscat','stonesill','pausecat','wallbeam','spicebed'])
const afterReading=i=>postReadingKinds.has(rewards[i]?.[2])&&!got(i)
const topicsByLesson=new Map()
const guides=rewards.map((r,i)=>i).filter(i=>notesFor(i)?.length).sort((a,b)=>dayOf(notesFor(a)[0][1][0])-dayOf(notesFor(b)[0][1][0]))
for(const i of guides)notesFor(i).forEach(([label,ids],part)=>{
 for(const id of ids){
  if(!topicsByLesson.has(id))topicsByLesson.set(id,[])
  topicsByLesson.get(id).push([i,part,label])
 }
})
function asGuide(i,j=0){return 'learn:'+i+'-'+j}
function articleGuides(id){
 const list=topicsByLesson.get(id)?.filter(([i])=>!afterReading(i))
 if(!list?.length)return ''
 return '<aside class="lesson-guides"><b>'+icon('books')+'研讀小知識</b><div class="piece-list">'+list.map(([i,j,t])=>btn(asGuide(i,j),t,'pill')).join('')+'</div></aside>'
}
function companionUnitName(r){
 if(r[2]==='lake')return markGroups[0][2]
 if(typeof r[1]==='string')return units[Number(r[1].slice(1))][0]
 return companionUnits[r[2]].name
}
function unitProgress(r){
 const ids=needed(r)
 return '已讀 '+ids.filter(done).length+' / '+ids.length+' 篇'
}
function companionChecklist(i,folded=false){
 const r=rewards[i],owned=got(i),name=esc(companionUnitName(r))
 const heading=(owned?'閱讀單元 · ':'怎樣收藏？')+name
 const entries=ids=>ids.map(n=>entry(by(n))).join('')
 const ids=needed(r),left=missing(r)
 let body
 if(owned)body=entries(ids.filter(n=>page!=='read'||n!==selected))
 else{
  body=txt(unitProgress(r)+'。讀齊這個單元，旅伴就會加入。次序不限。')
  if(left.length<ids.length)body+='<h3>尚欠 '+left.length+' 篇</h3>'+entries(left)+
   '<details><summary>已讀篇目</summary>'+entries(ids.filter(done))+'</details>'
  else body+=entries(ids)
 }
 return folded?'<details class="soft gap"><summary>'+heading+'</summary>'+body+'</details>':
  '<h3>怎樣收藏？</h3>'+txt('閱讀單元 · '+name)+body
}
function knowledge(i,j=0,present=modal){
 const r=rewards[i],cards=notesFor(i)
 if(!cards?.[j])return
 const [part,ids,key,passage,code,question,body,ask,references=[]]=cards[j]
 if(afterReading(i)){
  const how=r[4]?companionChecklist(i):'<h3>怎樣收藏？</h3>'+txt('完成以下研讀，就可以打開這份小知識。')+ids.map(id=>entry(by(id))).join('')
  const head=r[4]?'<div class="guide-head">'+drawGift(i)+'<b>'+r[0]+'</b></div>':row(drawGift(i),'<b>'+r[0]+'</b>')
  return present('研讀小知識',head+how)
 }
 const [path,label]=exhibits[key],obj='https://www.metmuseum.org/art/collection/search/'+path.split('/')[0]
 const file='https://collectionapi.metmuseum.org/api/collection/v1/iiif/'+path+'/main-image'
 const design=costumes[r[2]]||'小圖為手帳插畫。館藏照片來自紐約大都會藝術博物館，供比較實物。'
 const pieces=cards.length>1?'<div role="group" aria-label="逐件查看" class="piece-list">'+cards.map(([name],k)=>'<button class="pill '+(j===k?'active':'')+'" data-a="'+asGuide(i,k)+'" aria-pressed="'+(j===k)+'">'+name+'</button>').join('')+'</div>':''
 const left=missing(r)
 const museum=exhibits[key].length>2?figure([path,label,label,exhibits[key][2],exhibits[key][3],'']):figure([file,label,label,'The Met · 公有領域 · 查看館藏及出處',obj,''])
 const parallels={
  trackpaws:["羅馬書 4:9–12","ROM/4"],
  westwardpaws:["羅馬書 16:1–2","ROM/16"],
  pleapaws:["使徒行傳 26:1–2","ACT/26"],
  driftingboat:["使徒行傳 27:30–32","ACT/27"],
  stridepaws:["腓立比書 4:1","PHP/4"],
  accountstylus:["腓利門書 18–19","PHM/1"],
  vinelovepaws:["約翰福音 17:20–26","JHN/17"],
  shoreembers:["約翰福音 21:9–12","JHN/21"],
  writerpaws:["約翰福音 21:24–25","JHN/21"],
  braidpaws:["歌羅西書 3:12–14","COL/3"],
  sealedbox:["以弗所書 4:29–32","EPH/4"],
  peacepaws:["以弗所書 6:12–15","EPH/6"],
  loafpaws:["提摩太前書 5:4–16","1TI/5"],
  pearlpendant:["提摩太前書 2:9–10","1TI/2"],
  winterpaws:["提摩太後書 4:9–21","2TI/4"],
  guestpaws:["彼得前書 4:8–10","1PE/4"],
  drymouth:["猶大書 1:12","JUD/1"],
  guardpaws:["猶大書 1:24–25","JUD/1"],
  givepaws:["約翰一書 4:19–21","1JN/4"],
  namepaws:["約翰二書 1:12–13","2JN/1"],
  bowlofpraise:["啟示錄 4:9–11","REV/4"],
  standwhite:["啟示錄 6:15–17","REV/6"],
  singcymbal:["詩篇 140:1","PSA/140"],
  portgazer:["啟示錄 15:2–4","REV/15"],
  sharewater:["啟示錄 21:5–7","REV/21"],
  frondpaws:["約翰福音 12:37–43","JHN/12"],
  lambpaws:["約翰福音 10:3–5","JHN/10"],
  lenspaws:["約翰福音 8:15–18","JHN/8"],
  mendpaws:["哥林多後書 13:9–11","2CO/13"],
  visitpaws:["哥林多後書 7:5–7","2CO/7"],
  loadpaws:["哥林多前書 16:15–18","1CO/16"],
  placepaws:["哥林多前書 11:33–34","1CO/11"],
  roundcanpaws:["哥林多前書 4:6–7","1CO/4"],
  staycatpaws:["約翰福音 6:66–69","JHN/6"],
  garlandpaws:["約翰福音 3:26–30","JHN/3"],
  doughpaws:["帖撒羅尼迦後書 3:12–16","2TH/3"],
  meetpaws:["帖撒羅尼迦前書 5:23–27","1TH/5"],
  voiceletter:["使徒行傳 15:22–33","ACT/15"],
  twinbasket:["加拉太書 6:1–5","GAL/6"],
  sproutpaws:["使徒行傳 12:20–24","ACT/12"],
  prayerpaws:["使徒行傳 4:23–31","ACT/4"],
  fishdish:["路加福音 24:36–43","LUK/24"],
  earlystep:["路加福音 21:37–38","LUK/21"],
  dawnshawl:["詩篇 139:7–10","PSA/139"],
  findpaw:["路加福音 19:1–10","LUK/19"],
  roomcouch:["路加福音 14:12–24","LUK/14"],
  lampwatch:["路加福音 12:35–38","LUK/12"],
  listenpaw:["詩篇 103:19–22","PSA/103"],
  crown:['列王紀上 11:5','1KI/11'],
  ark:['出埃及記 40:20–21','EXO/40'],shard:['約伯記 3:1–3','JOB/3'],starcat:['約伯記 9:9–16','JOB/9'],deercat:['詩篇 43:1–5','PSA/43'],
  oilcat:['列王紀下 8:1–6','2KI/8'],pledgecoat:['出埃及記 22:26–27','EXO/22'],figcat:['阿摩司書 7:14–15','AMO/7'],
  seasoncat:["耶利米書 8:7–9","JER/8"],
  splitcistern:["耶利米書 17:13–14","JER/17"],
  shardflask:["耶利米書 20:1–2","JER/20"],
  citytower:["詩篇 74:3–11","PSA/74"],
  baruchdeed:["耶利米書 36:14–32","JER/36"],
  grainstone:["耶利米哀歌 5:4–14","LAM/5"],
  crossroadcat:["俄巴底亞書 1:3–14","OBA/1"],
  brickcity:["以西結書 12:3–12","EZK/12"],
  windowcat:["但以理書 6:7–11","DAN/6"],
  watchcat:["以西結書 33:1–9","EZK/33"],
  reedline:["以西結書 47:3–5","EZK/47"],
  cradlecat:["以賽亞書 46:3–4","ISA/46"],
  clapcat:["詩篇 100:1–4","PSA/100"],
  earthstool:["以賽亞書 66:18–21","ISA/66"],
  basincat:["以斯拉記 6:3–5","EZR/6"],
  bronzepair:["以斯拉記 8:33–34","EZR/8"],
  cordcat:["撒迦利亞書 8:4–5","ZEC/8"],
  feastcat:["以斯帖記 9:19、22","EST/9"],
  stepscat:["詩篇 134:1–3","PSA/134"],
  masoncat:["尼希米記 7:1–3","NEH/7"],
  tellcat:["約珥書 3:20","JOL/3"],
  heedcat:["瑪拉基書 3:16–17","MAL/3"],
  cupcat:["詩篇 116:13–18","PSA/116"],
  unrollcat:["路加福音 4:16–21","LUK/4"],
  waxcat:["路加福音 2:21","LUK/2"],
  opencat:["路加福音 9:46–56","LUK/9"],
  spicebed:['歷代志下 21:19–20','2CH/21'],
  wallbeam:['哈巴谷書 2:19–20','HAB/2'],
  pausecat:['哈巴谷書 1:13','HAB/1'],
  stonesill:['西番雅書 2:13–15','ZEP/2'],
  palmscat:['歷代志下 7:3、6','2CH/7'],
  framedrum:['以賽亞書 30:29–32','ISA/30'],
  brickmould:['那鴻書 3:15','NAM/3'],
  surveyorcat:['彌迦書 2:2','MIC/2'],scantephah:['彌迦書 6:11','MIC/6'],
  troughcat:['以賽亞書 1:4','ISA/1'],vinehook:['以賽亞書 2:20','ISA/2'],brokenyoke:['以賽亞書 10:24–27','ISA/10'],reedboat:['出埃及記 2:3–5','EXO/2'],cargoamphora:['約拿書 1:3–5','JON/1'],
  lilycat:['何西阿書 6:4–6','HOS/6'],sailcat:['約拿書 2:1–10','JON/2'],eastbooth:['約拿書 3:10','JON/3'],
  gatecat:['歷代志上 26:12–19','1CH/26'],craftcat:['列王紀上 5:13–18','1KI/5'],vinecat:['雅歌 2:10–15','SNG/2'],
  marketcat:['箴言 20:10、23','PRO/20'],seedcat:['傳道書 3:1–2','ECC/3'],prophetcat:['列王紀上 19:4–8','1KI/19'],
  warcart:['列王紀上 21:1–2、19','1KI/21'],
  priestcat:['利未記 8:6–9','LEV/8'],firepan:['利未記 10:1','LEV/10'],altar:['出埃及記 30:1–5','EXO/30'],
  scoutcat:['民數記 13:23–29','NUM/13'],tablets:['申命記 9:15–17','DEU/9'],scrollcat:['申命記 10:5','DEU/10'],
  horncat:['約書亞記 4:10','JOS/4'],shofar:['民數記 10:2','NUM/10'],clayjug:['創世記 24:15','GEN/24'],
  gleanercat:['利未記 19:9–10','LEV/19'],sandal:['申命記 25:9','DEU/25'],courtcat:['撒母耳記下 6:5–9','2SA/6'],
  taxcat:['馬太福音 10:2–4','MAT/10'],oilLamp:['馬太福音 25:1–13','MAT/25'],disciplecat:['馬太福音 4:18–22','MAT/4']
 }
 const cross=j===1&&r[2]==='lake'?['列王紀下 1:7–8','2KI/1']:parallels[r[2]]
 const alsoByItem={altar:[['出埃及記 30:1–5','EXO/30'],['利未記 4:25','LEV/4']],priestcat:[['利未記 8:6–9','LEV/8'],['利未記 16:12–13','LEV/16'],['利未記 16:23–24','LEV/16']],meal:[['利未記 5:11–13','LEV/5'],['利未記 6:14–18','LEV/6'],['利未記 6:22–23','LEV/6']],veil:[['利未記 16:2','LEV/16'],['希伯來書 10:19–22','HEB/10']],ephod:[j===0?['出埃及記 39:3','EXO/39']:['出埃及記 28:12','EXO/28'],['出埃及記 28:39–43','EXO/28']]}
 const seeAlso=alsoByItem[r[2]]?.map(v=>scripture(v)).join('')||(cross?scripture(cross):'')
 const linked=ids.filter(id=>page!=='read'||id!==selected)
 present('研讀小知識', '<div class="field-guide"><div class="guide-head">'+drawGift(i)+'<div><h3>'+r[0]+'</h3><small>'+(!collectible(i)?'歷史文化':got(i)?'已收藏　'+esc(dateOf(i)):'可先研讀 · 尚未收藏')+'</small></div></div>'+
 (r[4]?companionChecklist(i,true):'')+
 pieces+'<h3 class="guide-q">'+question+'</h3>'+txt(body,'guide-copy')+
 '<div class="soft gap">'+txt(ask,'guide-copy')+'<div class="piece-list">'+scripture([passage,code])+seeAlso+'</div></div>'+
 '<h3 class="top">館藏'+(references.length?'':exhibits[key][2]?.includes('Rijksmuseum')?'版畫':'實物')+'對照</h3>'+museum+(['star','tablet','frog','altar','firepan','riverstones','crown','pausecat','wallbeam','graftshoot','bowlofpraise','namepaws','dawnshawl'].includes(r[2])?religionNotice:'')+
 '<p class="muted"><b>插畫演繹</b>　'+design+'</p>'+
 (references.length?'<div class="piece-list">'+references.map(([title,url])=>link(url,esc(title)+' ↗','pill')).join('')+'</div>':'')+
 (linked.length?'<details><summary>相關研讀 · '+linked.length+' 篇</summary>'+linked.map(id=>entry(by(id))).join('')+'</details>':'')+
 (!collectible(i)||got(i)||r[4]?'':'<details><summary>怎樣收藏？尚欠 '+left.length+' 篇</summary>'+txt('完成以下研讀後，圖鑑會自動上色。閱讀小知識不會變更你的進度。','muted')+left.map(n=>entry(by(n))).join('')+'</details>')+
 (page==='read'?btn('close',present===modal?'返回原文':'返回收藏','btn wide top'):'')+'</div>')
}
function guideShelf(){
 return '<div class="guide-shelf">'+txt('服飾、工具與日常生活 · 點選物件，對照經文、館藏實物和後世畫作。標有「讀後開啟」的小知識會在完成相關研讀後出現。','muted')+
 [true,false].map(companion=>{
  const list=guides.filter(i=>!!rewards[i][4]===companion)
  return '<h2 class="top">'+(companion?'旅伴的衣着與行裝':'歷史道具與印章')+'</h2>'+list.map(i=>{
   const r=rewards[i],cards=notesFor(i)
   return '<div class="paper top guide-row">'+btn(asGuide(i),drawGift(i)+'<span class="sr-text">'+r[0]+'小知識</span>','guide-icon')+
    '<div class="stretch"><b>'+r[0]+'</b>'+(collectible(i)&&got(i)?'<small>　✓ 已收藏</small>':'')+
    (afterReading(i)?btn(asGuide(i),companion?'讀後開啟 · '+unitProgress(r):'讀後開啟 · 第 '+needed(r).map(dayOf).join('、')+' 日','guide-link'):companion?'<div class="piece-list">'+cards.map(([name],j)=>btn(asGuide(i,j),name,'pill')).join('')+'</div>':btn(asGuide(i),cards[0][5],'guide-link'))+'</div></div>'
  }).join('')
 }).join('')+'</div>'
}

function gift(i){
 const r=rewards[i]
 if(!r||!collectible(i))return
 if(notesFor(i))return knowledge(i)
 if(r[2]==='book')return stampPage(r[0])
 if(r[2]==='leg')return legPage(legIndex(i))
 if(got(i))modal(r[0],drawGift(i)+txt(r[3],'gap')+needed(r).map(n=>entry(by(n))).join(''))
}
const albumCount=()=>bookPrizes.filter(got).length
function bag(){
 const menu=title('bag','我的背包')+tabs('cat',['全部','旅伴','道具','印章','小知識'],cat)
 if(cat===4)return menu+guideShelf()
 const ids=rewards.map((_,i)=>i).filter(i=>collectible(i))
 const group=i=>rewards[i][4]?1:2
 const grid=n=>{
  const list=ids.filter(i=>!['leg','book'].includes(rewards[i][2])&&group(i)===n).sort((a,b)=>Math.max(...needed(rewards[a]).map(dayOf))-Math.max(...needed(rewards[b]).map(dayOf)))
  return '<h3 class="top collection-heading">'+['','旅伴造型','歷史道具'][n]+'　'+list.filter(got).length+' / '+list.length+'</h3><div class="rewardgrid gap'+(n===1?' pal-grid':'')+'">'+list.map(i=>btn('gift:'+i,drawGift(i)+rewards[i][0]+'<small>'+(got(i)?'✓ 已收藏':rewards[i][4]?unitProgress(rewards[i]):afterReading(i)?'讀後開啟':'看小知識')+'</small>','collect paper '+(got(i)?'':'unfilled'))).join('')+'</div>'
 }
 let out=menu+row('<b>已收藏 '+state.prizes.filter(collectible).length+' 組</b>',btn('journey','前往旅程'))
 if(!cat||cat===1||cat===2)out+=btn('cat:4',icon('books')+'研讀小知識 · 查看圖鑑','btn wide top')
 if(!cat||cat===3){
  out+='<section class="passport top">'+row('<h2>貓咪郵票與護照</h2>','<b>'+albumCount()+' / 66 卷</b>')+
  txt('讀齊一卷的主讀經文，郵票便會上色。段數不包括導論、專題和回顧。輕按郵票，查看護照章或補讀。','muted gap')+
  stampGrid(featured)+'<details class="sheets"><summary>其餘 62 卷郵票</summary>'+stampGrid(others)+'</details></section>'+
  '<h3 class="top">旅程紀念章　'+legLists.filter((_,k)=>got(legId(k))).length+' / '+legLists.length+'</h3>'+txt('Day 1–744 · 按章查看每段的銜接及進度。')+
  '<div class="rewardgrid gap">'+firstLegs.map(([name],k)=>btn('gift:'+legId(k),legSeal(k)+'<span class="sr-text">'+name+'</span><span>'+(k===24?'第一年紀念':k===8?'全段紀念':'Day '+legLists[k][0].day+'–'+legLists[k].at(-1).day)+'</span>','collect paper '+(got(legId(k))?'':'unfilled'))).join('')+'</div>'
 }
 if(!cat||cat===1)out+=txt('讀齊一個閱讀單元，旅伴就會加入。點選旅伴可查看篇目及補讀。','muted gap')+grid(1)
 if(!cat||cat===2)out+=grid(2)
 return out+txt('收藏依閱讀進度解鎖，可跳讀或補讀。已取得的收藏會保留。插畫為創作演繹。','preview')
}
function trailCompanion(l){
 if(companionUnits.trackpaws.ids.includes(l.id)&&got(companionIds.trackpaws))return companionIds.trackpaws
 if(companionUnits.westwardpaws.ids.includes(l.id)&&got(companionIds.westwardpaws))return companionIds.westwardpaws
 if(companionUnits.pleapaws.ids.includes(l.id)&&got(companionIds.pleapaws))return companionIds.pleapaws
 if(companionUnits.stridepaws.ids.includes(l.id)&&got(companionIds.stridepaws))return companionIds.stridepaws
 if(companionUnits.vinelovepaws.ids.includes(l.id)&&got(companionIds.vinelovepaws))return companionIds.vinelovepaws
 if(companionUnits.writerpaws.ids.includes(l.id)&&got(companionIds.writerpaws))return companionIds.writerpaws
 if(companionUnits.braidpaws.ids.includes(l.id)&&got(companionIds.braidpaws))return companionIds.braidpaws
 if(companionUnits.peacepaws.ids.includes(l.id)&&got(companionIds.peacepaws))return companionIds.peacepaws
 if(companionUnits.loafpaws.ids.includes(l.id)&&got(companionIds.loafpaws))return companionIds.loafpaws
 if(companionUnits.winterpaws.ids.includes(l.id)&&got(companionIds.winterpaws))return companionIds.winterpaws
 if(companionUnits.guestpaws.ids.includes(l.id)&&got(companionIds.guestpaws))return companionIds.guestpaws
 if(companionUnits.guardpaws.ids.includes(l.id)&&got(companionIds.guardpaws))return companionIds.guardpaws
 if(companionUnits.givepaws.ids.includes(l.id)&&got(companionIds.givepaws))return companionIds.givepaws
 if(companionUnits.namepaws.ids.includes(l.id)&&got(companionIds.namepaws))return companionIds.namepaws
 if(companionUnits.bowlofpraise.ids.includes(l.id)&&got(companionIds.bowlofpraise))return companionIds.bowlofpraise
 if(companionUnits.standwhite.ids.includes(l.id)&&got(companionIds.standwhite))return companionIds.standwhite
 if(companionUnits.singcymbal.ids.includes(l.id)&&got(companionIds.singcymbal))return companionIds.singcymbal
 if(companionUnits.portgazer.ids.includes(l.id)&&got(companionIds.portgazer))return companionIds.portgazer
 if(companionUnits.sharewater.ids.includes(l.id)&&got(companionIds.sharewater))return companionIds.sharewater
 if(companionUnits.frondpaws.ids.includes(l.id)&&got(companionIds.frondpaws))return companionIds.frondpaws
 if(companionUnits.lambpaws.ids.includes(l.id)&&got(companionIds.lambpaws))return companionIds.lambpaws
 if(companionUnits.lenspaws.ids.includes(l.id)&&got(companionIds.lenspaws))return companionIds.lenspaws
 if(companionUnits.mendpaws.ids.includes(l.id)&&got(companionIds.mendpaws))return companionIds.mendpaws
 if(companionUnits.visitpaws.ids.includes(l.id)&&got(companionIds.visitpaws))return companionIds.visitpaws
 if(companionUnits.loadpaws.ids.includes(l.id)&&got(companionIds.loadpaws))return companionIds.loadpaws
 if(companionUnits.placepaws.ids.includes(l.id)&&got(companionIds.placepaws))return companionIds.placepaws
 if(companionUnits.roundcanpaws.ids.includes(l.id)&&got(companionIds.roundcanpaws))return companionIds.roundcanpaws
 if(companionUnits.staycatpaws.ids.includes(l.id)&&got(companionIds.staycatpaws))return companionIds.staycatpaws
 if(companionUnits.garlandpaws.ids.includes(l.id)&&got(companionIds.garlandpaws))return companionIds.garlandpaws
 if(companionUnits.doughpaws.ids.includes(l.id)&&got(companionIds.doughpaws))return companionIds.doughpaws
 if(companionUnits.meetpaws.ids.includes(l.id)&&got(companionIds.meetpaws))return companionIds.meetpaws
 if(companionUnits.voiceletter.ids.includes(l.id)&&got(companionIds.voiceletter))return companionIds.voiceletter
 if(companionUnits.twinbasket.ids.includes(l.id)&&got(companionIds.twinbasket))return companionIds.twinbasket
 if(companionUnits.sproutpaws.ids.includes(l.id)&&got(companionIds.sproutpaws))return companionIds.sproutpaws
 if(companionUnits.prayerpaws.ids.includes(l.id)&&got(companionIds.prayerpaws))return companionIds.prayerpaws
 if(companionUnits.fishdish.ids.includes(l.id)&&got(companionIds.fishdish))return companionIds.fishdish
 if(companionUnits.earlystep.ids.includes(l.id)&&got(companionIds.earlystep))return companionIds.earlystep
 if(companionUnits.dawnshawl.ids.includes(l.id)&&got(companionIds.dawnshawl))return companionIds.dawnshawl
 if(companionUnits.findpaw.ids.includes(l.id)&&got(companionIds.findpaw))return companionIds.findpaw
 if(companionUnits.lampwatch.ids.includes(l.id)&&got(companionIds.lampwatch))return companionIds.lampwatch
 if(companionUnits.listenpaw.ids.includes(l.id)&&got(companionIds.listenpaw))return companionIds.listenpaw
 if(l.book==='耶利米書'&&got(companionIds.seasoncat))return companionIds.seasoncat
 if(l.book==='但以理書'&&got(companionIds.windowcat))return companionIds.windowcat
 if(l.book==='以西結書'&&got(companionIds.watchcat))return companionIds.watchcat
 if(l.book==='以賽亞書'&&l.segment===63&&got(companionIds.cradlecat))return companionIds.cradlecat
 if(l.book==='詩篇'&&l.segment===64&&got(companionIds.clapcat))return companionIds.clapcat
 if(l.book==='以斯拉記'&&l.segment===66&&got(companionIds.basincat))return companionIds.basincat
 if(companionUnits.cordcat.ids.includes(l.id)&&got(companionIds.cordcat))return companionIds.cordcat
 if(companionUnits.feastcat.ids.includes(l.id)&&got(companionIds.feastcat))return companionIds.feastcat
 if(companionUnits.stepscat.ids.includes(l.id)&&got(companionIds.stepscat))return companionIds.stepscat
 if(companionUnits.masoncat.ids.includes(l.id)&&got(companionIds.masoncat))return companionIds.masoncat
 if(companionUnits.tellcat.ids.includes(l.id)&&got(companionIds.tellcat))return companionIds.tellcat
 if(companionUnits.heedcat.ids.includes(l.id)&&got(companionIds.heedcat))return companionIds.heedcat
 if(companionUnits.cupcat.ids.includes(l.id)&&got(companionIds.cupcat))return companionIds.cupcat
 if(companionUnits.unrollcat.ids.includes(l.id)&&got(companionIds.unrollcat))return companionIds.unrollcat
 if(companionUnits.waxcat.ids.includes(l.id)&&got(companionIds.waxcat))return companionIds.waxcat
 if(companionUnits.opencat.ids.includes(l.id)&&got(companionIds.opencat))return companionIds.opencat
 if(l.segment===59&&got(companionIds.crossroadcat))return companionIds.crossroadcat
 if(l.segment===54&&got(companionIds.pausecat))return companionIds.pausecat
 if(l.book==='歷代志下'&&got(companionIds.palmscat))return companionIds.palmscat
 if(l.book==='彌迦書'&&got(companionIds.surveyorcat))return companionIds.surveyorcat
 if(l.book==='以賽亞書'&&got(companionIds.troughcat))return companionIds.troughcat
 if(l.segment===57&&isPsalmStudy(l)&&got(companionIds.deercat))return companionIds.deercat
 if(l.day>744&&!volume(l))return
 if(l.segment>=42)return companionIds[({'約伯記':'starcat','詩篇':'deercat','列王紀下':'oilcat','阿摩司書':'figcat','何西阿書':'lilycat','約拿書':'sailcat'})[l.book]]
 const kind=({'利未記':'priestcat','民數記':'scoutcat','申命記':'scrollcat','約書亞記':'horncat',
  '歷代志上':'gatecat','列王紀上':l.segment===41?'prophetcat':'craftcat','箴言':'marketcat','雅歌':'vinecat','傳道書':'seedcat',
  '士師記':'valorcat','路得記':'gleanercat','撒母耳記上':'boycat','撒母耳記下':'courtcat',
  '馬太福音':((l.segment===27)||l.id===10501)?'taxcat':'disciplecat'})[l.book]
 if(kind)return companionIds[kind]
 if(l.book==='詩篇')return 89
 if(l.book==='希伯來書')return 90
}
function itinerary(){
 const l=focus(),avatar=l.gen?[null,2,2,5,5,8,8,10,10,10][l.unit]:trailCompanion(l)??({1:88,3:89,4:88,6:90,8:102,10:102,12:102})[l.segment]
 const seen=legLists[8].filter(x=>done(x.id)).length
 const pal=avatar?drawGift(avatar):palArt('guide')
 const name=avatar?rewards[avatar][0]:'我的旅伴'
 const action=avatar?asGuide(avatar):'cat:1'
 return '<section class="trail-cover"><div class="trail-copy"><small>Day '+l.day+' · '+l.book+'</small><h2>'+l.title+'</h2>'+btn('read:'+l.id,done(l.id)?'重溫研讀':'繼續研讀','primary')+'</div>'+
 btn(action,pal+'<span>'+name+'　›</span>','trail-pal')+'</section>'+
 nextGift()+btn('bag','我的背包　·　貓咪郵票 '+albumCount()+' / 66','wide top')+
 '<h2 class="top">天地、萬族與一家人</h2>'+txt('Day 1–155　·　已完成 '+seen+' / 155 日')+
 firstLegs.slice(0,8).map(([name,note,label],k)=>{
  const list=legLists[k],s=route.segments[k],c=list.filter(x=>done(x.id)).length
  return '<div class="route">'+btn('gift:'+legId(k),'<span class="num '+(l.segment===k?'active':'')+'">'+(got(legId(k))?'✓':pad(k+1))+'</span>')+btn('gift:'+legId(k),'<span class="stretch"><small>Day '+s.start+'–'+s.end+' · '+label+'</small>'+s.title+'</span><small>'+c+' / '+list.length+'</small>','line')+'</div>'
 }).join('')+
 btn('gift:87','155 日紀念章與回顧','btn wide gap')+
 '<h2 class="top">從埃及到營外</h2>'+txt('Day 156–256　·　已完成 '+all.slice(155,256).filter(x=>done(x.id)).length+' / 101 日')+
 journeyNotes.map(([name],j)=>{
  const k=j+9,list=legLists[k],s=route.segments[k-1],c=list.filter(x=>done(x.id)).length
  return '<div class="route">'+btn('gift:'+legId(k),'<span class="num '+(l.segment===k-1?'active':'')+'">'+(got(legId(k))?'✓':pad(k))+'</span>')+btn('gift:'+legId(k),'<span class="stretch"><small>Day '+s.start+'–'+s.end+' · '+s.label+'</small>'+s.title+'</span><small>'+c+' / '+list.length+'</small>','line')+'</div>'
 }).join('')+ '<h2 class="top">從田邊到示劍</h2>'+txt('Day 257–370　·　已完成 '+all.slice(256,370).filter(x=>done(x.id)).length+' / 114 日')+
 yearLegs.map(([name],j)=>{
  const k=j+16,list=legLists[k],s=route.segments[k-1],c=list.filter(x=>done(x.id)).length
  return '<div class="route">'+btn('gift:'+legId(k),'<span class="num '+(l.segment===k-1?'active':'')+'">'+(got(legId(k))?'✓':pad(k))+'</span>')+btn('gift:'+legId(k),'<span class="stretch"><small>Day '+s.start+'–'+s.end+' · '+s.label+'</small>'+s.title+'</span><small>'+c+' / '+list.length+'</small>','line')+'</div>'
 }).join('')+ btn('gift:'+legId(24),'第一年紀念章　'+legLists[24].filter(x=>done(x.id)).length+' / 365 日　›','wide top')+
 '<h2 class="top">誰作王？誰跟隨？</h2>'+txt('Day 371–551　·　已完成 '+all.slice(370,551).filter(x=>done(x.id)).length+' / 181 日')+
 secondLegs.map(([name],j)=>{
  const k=j+25,list=legLists[k],s=route.segments[k-2],c=list.filter(x=>done(x.id)).length
  return '<div class="route">'+btn('gift:'+legId(k),'<span class="num '+(l.segment===k-2?'active':'')+'">'+(got(legId(k))?'✓':pad(k-1))+'</span>')+btn('gift:'+legId(k),'<span class="stretch"><small>Day '+s.start+'–'+s.end+' · '+s.label+'</small>'+s.title+'</span><small>'+c+' / '+list.length+'</small>','line')+'</div>'
 }).join('')+
 '<h2 class="top">王與智慧的聲音</h2>'+txt('Day 552–646　·　已完成 '+all.slice(551,646).filter(x=>done(x.id)).length+' / 95 日')+
 wisdomLegs.map(([name],j)=>{
  const k=j+37,list=legLists[k],s=route.segments[k-2],c=list.filter(x=>done(x.id)).length
  return '<div class="route">'+btn('gift:'+legId(k),'<span class="num '+(l.segment===k-2?'active':'')+'">'+(got(legId(k))?'✓':pad(k-1))+'</span>')+btn('gift:'+legId(k),'<span class="stretch"><small>Day '+s.start+'–'+s.end+' · '+s.label+'</small>'+s.title+'</span><small>'+c+' / '+list.length+'</small>','line')+'</div>'
 }).join('')+ '<h2 class="top">苦難、公義與憐憫</h2>'+txt('Day 647–744　·　已完成 '+all.slice(646,744).filter(x=>done(x.id)).length+' / 98 日')+
 prophetsLegs.map(([name],j)=>{
  const k=j+44,list=legLists[k],s=route.segments[k-2],c=list.filter(x=>done(x.id)).length
  return '<div class="route">'+btn('gift:'+legId(k),'<span class="num '+(l.segment===k-2?'active':'')+'">'+(got(legId(k))?'✓':pad(k-1))+'</span>')+btn('gift:'+legId(k),'<span class="stretch"><small>Day '+s.start+'–'+s.end+' · '+s.label+'</small>'+s.title+'</span><small>'+c+' / '+list.length+'</small>','line')+'</div>'
 }).join('')+ btn('gift:'+legId(51),'第二年紀念章　'+legLists[51].filter(l=>done(l.id)).length+' / 365 日　›','wide top')+
 btn('route:'+l.id,'查看四年全程','primary wide top')+
 '<details class="paper top"><summary>按書卷與單元研讀</summary>'+volLinks()+btn('mark','馬可福音 · '+markDone()+' / 41 篇','btn wide top')+btn('psalms','詩篇選讀 · '+psalmDone()+' / '+psalmItems.length+' 篇','btn wide top')+btn('james','雅各書 · '+jamesDone()+' / 11 篇','btn wide top')+
 units.map(([name,range],j)=>btn('unit:'+j,'創世記 '+range+'　'+name,'line wide')).join('')+'</details>'
}
function journey(){
 if(mode===2)return title('compass','四年旅程')+tabs('mode',['研讀路線','經文地圖','全程'],mode)+fullRoute()
 let top=title('compass',mode?'亞伯蘭在迦南':'我的旅程')+tabs('mode',['研讀路線','經文地圖','全程'],mode)
 if(mode===0)return top+itinerary()
 return top+row('<strong>創世記 12:6–9</strong>','<span class="tag">Day 50 · 第 30 段</span>')+`<svg class="scene top${got(5)?'':' travel-locked'}" viewBox="0 0 366 425" aria-label="亞伯蘭的三個停留點">${art.scenes[station][0]}</svg><div class="paper top stack">${row('<b>第 '+(station+1)+' 站　'+art.spots[station]+'</b>','<small>'+art.refs[station]+'</small>')}${txt(art.questions[station],'')}${row('<div>'+[0,1,2].map(i=>btn('spot:'+i,i===station?'●':'○','pillSpot')).join('')+'</div>',btn('stop','停一停，細讀','primary'))}</div>`+txt('地點及路線示意 · 可按地圖上的站點','preview')
}
// Progress is saved before presenting rewards. Closing or skipping never changes ownership.
function revealRewards(ids){
 const box=document.createElement('dialog')
 box.setAttribute('aria-labelledby','reward-title')
 document.body.append(box)
 let pos=0,detail=false,packing=false
 dialog.classList.add('behind-reward')
 const finish=()=>{dialog.classList.remove('behind-reward');box.close();box.remove();dialog.removeEventListener('close',finish)}
 dialog.addEventListener('close',finish)
 const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches
 function card(replay=true){
  detail=false
  const i=ids[pos],r=rewards[i],kind=r[2],cards=notesFor(i)||[],many=ids.length>1
  const postal=kind==='book'||kind==='leg'
  const title=r[4]?'新旅伴加入':kind==='book'?'郵票與護照章':kind==='leg'?'旅程紀念章':'解鎖新收藏'
  const action=pos+1<ids.length?'下一件':many?'全部收入背包':'收入背包'
  box.className='reward-box'
  box.innerHTML=`<div class="reward-card${replay&&!reduced()?' playing':''}">
   <div class="reward-label">✦　${title}　✦${many?'<small>'+ (pos+1)+' / '+ids.length+'</small>':''}</div>
   <div class="reward-stage${postal?' postal-stage':''}"><div class="reward-art">${drawGift(i)}</div><i aria-hidden="true">✦</i><i aria-hidden="true">✦</i><i aria-hidden="true">✦</i><i aria-hidden="true">✦</i></div>
   <h2 id="reward-title" tabindex="-1">${esc(r[0])}</h2>
   <div class="reward-info">
   ${r[4]?txt('完成閱讀單元 · '+esc(companionUnitName(r))):''}
   ${r[4]||(!cards.length&&!postal&&r[3])?txt(esc(r[3]),'muted'):''}
   ${cards.length?'<div class="reward-questions"><b>'+icon('books')+'研讀小知識</b>'+cards.map(([name,,,,,q],j)=>btn(asGuide(i,j),'<span>'+(cards.length>1?esc(name)+' · ':'')+esc(q)+'</span><span aria-hidden="true">›</span>')).join('')+'</div>':''}
   </div><div class="reward-foot"><button class="wide primary" data-step="pack">${icon('bag')}${action}</button></div>
   <button class="skip-reveal" data-step="skip">跳過動畫</button></div>`
  if(!box.open)box.showModal()
  box.scrollTop=0
  box.querySelector('h2').focus({preventScroll:true})
 }
 function skip(){
  const panel=box.querySelector('.playing')
  if(panel){panel.classList.remove('playing');box.querySelector('h2').focus({preventScroll:true})}
 }
 function learn(j){
  detail=true
  knowledge(ids[pos],j,(title,body)=>{
   box.className='reward-detail'
   box.innerHTML='<div class="spread dhead"><h2 id="reward-title">'+title+'</h2><button data-step="back">返回收藏</button></div>'+body
   box.scrollTop=0
   box.querySelector('button').focus({preventScroll:true})
  })
 }
 function pack(){
  if(pos+1<ids.length){pos++;card();return}
  if(reduced())return finish()
  packing=true
  const art=box.querySelector('.reward-art'),to=box.querySelector('.reward-foot .ico')
  const a=art.getBoundingClientRect(),b=to.getBoundingClientRect()
  const x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height/2
  art.style.setProperty('--fly-x',x+'px');art.style.setProperty('--fly-y',y+'px')
  art.classList.add('packing')
  setTimeout(finish,520)
 }
 box.addEventListener('animationend',e=>{if(e.animationName==='rewardInfo')skip()})
 box.addEventListener('cancel',e=>{
  e.preventDefault()
  if(detail)card(false)
  else if(box.querySelector('.playing'))skip()
  else finish()
 })
 box.addEventListener('click',e=>{
  const target=e.target.closest('button')
  if(!target||packing)return
  const command=target.dataset.a||''
  if(command==='view-image')return
  e.stopPropagation()
  if(command.startsWith('learn:'))return learn(Number(command.split('-')[1]))
  if(target.dataset.step==='back'||command==='close')return card(false)
  if(command){finish();return act(command)}
  skip()
  if(target.dataset.step==='pack')pack()
 })
 card()
}

function complete(n){
 if(done(n)){modal('取消完成標記？',txt('本篇會回到待讀清單，已解鎖的收藏、筆記和書籤會保留。')+btn('undo:'+n,'取消完成標記','btn wide top'));return}
 state.done[n]=today
 for(const old of by(n).parts||[])delete state.done[old]
 const completedUnit=by(n).gen&&Number.isInteger(by(n).unit)&&unit(by(n).unit).every(x=>done(x.id))
 const added=unlock(),l=by(n),end=completedUnit,next=all.find(x=>x.day>l.day&&!done(x.id))||pending()
 save();$('[data-a^="complete:"]').textContent='✓ 已完成 · 取消標記'
 modal(end?'完成單元 · '+units[l.unit][0]:'Day '+l.day+' 研讀完成',`<div class="center stamp">${icon('paw-stamp')}</div>${end?'<div class="soft sparkle">'+txt('創世記 '+units[l.unit][1]+'　·　'+unit(l.unit).length+' 段','accent')+txt('這段旅程有哪些發現，想留在手帳裏？','')+pair(btn('look:'+l.unit,'重溫單元'),btn('edit:'+n,'寫下回顧 ›'))+'</div>':''}${added.length&&next?btn('bag',icon('bag')+'查看背包','btn wide top'):''}${pair(btn('today','今日到此','btn'),next?btn('read:'+next.id,'Day '+next.day+'　'+next.name,'primary'):btn('bag','查看背包','primary'))}${added.map(i=>btn('gift:'+i,drawGift(i)+(rewards[i][2]==='book'?'郵票與護照章 · ':rewards[i][2]==='leg'?'旅程紀念章 · ':'新收藏 · ')+rewards[i][0],'paper collect wide top sparkle')).join('')}`)
 if(added.length&&dialog.open)revealRewards(added)
}

function settings(){
 modal('設定與備份',`<div class="stack"><div class="row"><img style="width:56px;border-radius:14px" src="icon-180.png" alt=""><div><b>我的讀經手帳</b>${txt('進度及筆記預設儲存於本機')}</div></div>${btn('schedule',state.start?'重設日期 · '+state.start:'設定開始日期','btn wide')}${btn('size','Aa　閱讀字體大小','btn wide')}${btn('offline','離線閱讀','btn wide')}<h3>進度及私人手帳</h3>${txt('切換裝置或清除瀏覽器資料前，請先下載備份。備份包括私人筆記及禱告，請妥善保存。')}${pair(btn('backup','下載備份','primary'),btn('import','匯入備份','btn'))}<input type="file" accept=".json" id="file" hidden><div class="stack" id="cloud-panel">${cloudPanel()}</div><a class="small" href="privacy.html" target="_blank" rel="noopener">私隱說明及刪除資料方法</a><p class="small">全程分段已編排，已有 ${all.filter(deep).length} 日提供深度研讀，其他日子可按原定日程閱讀經文。舊網址的進度可透過「匯入備份」合併。</p></div>`)
}
function fontSize(){
 modal('閱讀字體大小',`<p style="font-size:${18+state.font*2}px" class="soft">讀經時，留意經文中重複出現的字句。</p>${pair(btn('font:-1','字 −','btn'),btn('font:1','字 ＋','btn'))}${btn('close','完成','primary wide top')}`)
 $('[data-a="font:-1"]').disabled=state.font<=-1;$('[data-a="font:1"]').disabled=state.font>=5
}
let incoming=null
function validate(v){
 v=migrateSchedule(v)
 const o=initial()
 if(v?.v!==1||!v.done||!v.notes||!v.stars||!Array.isArray(v.prizes)||!Array.isArray(v.skip))throw Error()
 const date=s=>typeof s==='string'&&/^(19|20|21)\d\d-\d\d-\d\d$/.test(s)&&shift(s,0)===s
 if(v.start!==''&&!date(v.start))throw Error()
 o.start=v.start;o.base=by(v.base)?.id||1;o.skip=v.skip.filter(n=>by(n)&&Number.isInteger(n))
 o.last=by(v.last)?.id||0;o.font=Number.isInteger(v.font)?Math.max(-1,Math.min(5,v.font)):0
 o.medals=Array.isArray(v.medals)?v.medals.filter(i=>Number.isInteger(i)&&units[i]):[];o.prizes=v.prizes.filter(n=>Number.isInteger(n)&&rewards[n])
 o.medals=[...new Set(o.medals)];o.prizes=[...new Set(o.prizes)]
 for(const i of o.prizes)if(date(v.collected?.[i]))o.collected[i]=v.collected[i]
 for(const d of paired)for(const n of d.parts)if(date(v.done[n]))o.done[n]=v.done[n]
 for(let {id} of all){
 if(date(v.done[id]))o.done[id]=v.done[id]
 if(v.stars[id])o.stars[id]=true
 let note=v.notes[id];if(note){
 if(!Array.isArray(note.lines)||note.lines.length!==4||!note.lines.every(s=>typeof s==='string'))throw Error()
 o.notes[id]={lines:[...note.lines],mode:note.mode===1?1:0,time:Number(note.time)||0}
 }

 }
 return o
}
function merge(v){
 if(!state.start&&v.start){state.start=v.start;state.base=v.base;state.skip=v.skip}
 state.medals=[...new Set([...state.medals,...v.medals])]
 state.prizes=[...new Set([...state.prizes,...v.prizes])]
 for(const [i,date] of Object.entries(v.collected||{}))if(!dateOf(i)||date<dateOf(i))state.collected[i]=date
 state.done={...v.done,...state.done};state.stars={...v.stars,...state.stars}
 if(!state.last)state.last=v.last
 for(let [id,n] of Object.entries(v.notes)){
 const local=state.notes[id]
 if(!local)state.notes[id]=n
 else local.lines=local.lines.map((s,j)=>!s?n.lines[j]:!n.lines[j]||s.includes(n.lines[j])?s:n.lines[j].includes(s)?n.lines[j]:s+'\n\n〔另一份筆記〕\n'+n.lines[j])
 }
 unlock();return save(false)
}
function backup(){download('讀經手帳-'+iso()+'.json',JSON.stringify({...state,pinned:false,reading:false}),'application/json')}
document.addEventListener('change',async e=>{
 if(e.target.id!=='file'||!e.target.files.length)return
 try{
 const file=e.target.files[0];if(file.size>9000000)throw Error()
 incoming=validate(JSON.parse(await file.text()))
 modal('合併備份？',txt('備份含 '+Object.keys(incoming.done).length+' 篇完成紀錄、'+Object.keys(incoming.notes).length+' 則筆記。保留本機日期，兩邊的不同筆記會並列。','gap')+btn('merge','確認合併','primary wide'))
 }catch{modal('無法匯入',txt('請選擇此版本匯出的 JSON 備份。本機資料未改動。'))}
})
document.addEventListener('input',e=>{
 let t=e.target
 if(t.matches('[data-note]'))persistNote()
 if(t.id==='search'){
 const q=t.value.trim().toLowerCase(), matches=q?all.filter(l=>('day '+l.day===q||[l.name,l.title,l.tags,route.segments[l.segment].title].join('').toLowerCase().includes(q)||deep(l)&&JSON.stringify(lesson(l.id)||'').toLowerCase().includes(q))):all.filter(deep)
 $('#list').innerHTML=matches.map(entry).join('')||txt('沒有相符的研讀。')
 }
 if(t.id==='qnotes')$('#entries').innerHTML=entries(t.value)
})
const cacheName='study-genesis-pinned-1',recentCache='study-recent-1'
const assets=['study/genesis.json','study/tablet.jpg','study/abraham.jpg','study/light.png']
async function recent(id){
 if(!deep(by(id))||!window.caches)return
 try{const cache=await caches.open(recentCache),file=lesson(id).image[0]
 const saved=await cache.match('recent.json'), old=saved?await saved.json():[]
 const recentData=[lesson(id),...old.filter(l=>l.id!==id).map(l=>lesson(l.id)||l)].slice(0,7)
 await cache.put('recent.json',new Response(JSON.stringify(recentData)))
 if(!file.startsWith('https:')&&(!by(id).gen||!state.pinned))await cache.add('study/'+file)
 }catch{}
}
const markAssets=['study/mark.json'],jamesAssets=['study/james.json'],psalmAssets=['study/psalms.json']
function stagedFiles(v){
 const files=['study/'+v.slug+'.json']
 for(const l of v.items){
  if(l.localImage)files.push('study/'+l.localImage)
  for(const [i,j] of topicsByLesson.get(l.id)||[]){
   const [file]=exhibits[notesFor(i)[j][2]]
   if(!file.includes('/'))files.push('study/'+file)
  }
 }
 return [...new Set(files)]
}
const bookFiles=[assets,markAssets,jamesAssets,psalmAssets,['study/psalms2.json'],...vols.slice(0,6).map(v=>['study/'+v.slug+'.json']),['study/leviticus2.json'],['study/psalms3.json'],...vols.slice(6,11).map(v=>['study/'+v.slug+'.json']),['study/psalms4.json'],...vols.slice(11,21).map(stagedFiles),['study/psalms5.json'],...vols.slice(21,28).map(stagedFiles),stagedFiles(zionPsalms),...vols.slice(28,41).map(stagedFiles),stagedFiles(finalPsalms),...vols.slice(41).map(stagedFiles)]
const bookLists=[items,markItems,jamesItems,psalmItems.slice(0,8),psalmItems.slice(8,15),...vols.slice(0,6).map(v=>v.code==='LEV'?v.items.slice(0,17):v.items),vols[2].items.slice(17),psalmItems.slice(15,27),...vols.slice(6,11).map(v=>v.items),psalmItems.slice(27,49),...vols.slice(11,21).map(v=>v.items),psalmItems.slice(49,59),...vols.slice(21,28).map(v=>v.items),zionPsalms.items,...vols.slice(28,41).map(v=>v.items),finalPsalms.items,...vols.slice(41).map(v=>v.items)]
// Pinned copies from the previous release stored a full introduction inside
// the first reading. Split it when offline, using the same keys as fresh packs.
function unpack(list){
 return list.flatMap(l=>{
  const d=by(l.id)
  if(!d)return []
  const {preface,...body}=l
  const row={...body,day:d.day,no:d.no,segment:d.segment}
  if(!preface)return [row]
  const intro=firstBooks.get(d.book)
  return [{...preface,...intro,readings:preface.readings},row]
 })
}
const validBook=(list,i)=>Array.isArray(list)&&list.length===bookLists[i].length&&list.every((l,j)=>{
 const d=bookLists[i][j]
 return l?.id===d.id&&(!d.studyFile||l.book===d.book&&l.kind===d.kind)
})
// A reader may reopen an earlier download offline, or get a newer pack
// just before a shell upgrade. Only accept an exact prefix of this book.
function stagedPack(list,i){
 const v=i===zionPsalms.pack?zionPsalms:i===finalPsalms.pack?finalPsalms:vols.find(v=>v.staged&&v.pack===i)
 if(!v||!Array.isArray(list)||!list.length||list.length>v.schedule.length)return null
 if(!list.every((l,j)=>l.id===v.schedule[j].id&&l.book===v.name&&l.kind===v.schedule[j].kind))return null
 return list.slice(0,v.items.length)
}
// Older downloads may contain the text without newly added photos.
// Offer an in-place refresh without discarding the saved book on failure.
const incompletePacks=new Set()
function offline(){
 const section=(m,pinned,title,n)=>'<h3>'+title+' · '+n+(m===0?' 段':' 篇')+'</h3>'+btn('pin:'+m,pinned?'移除'+title+'下載':'下載'+title,'primary wide')+(pinned&&incompletePacks.has(m)?btn('refreshpack:'+m,'補下載'+title+'圖片','btn wide')+txt('已下載文字，部分圖片仍需連線。'):txt(pinned?'✓ 已下載':'尚未下載'))
 modal('離線閱讀','<div class="stack"><p>本機自動保留最近 7 篇深度研讀。以下各組研讀文字及站內圖片可分別下載，方便離線使用。</p>'+txt('YouVersion、外部館藏及註釋連結需要網絡。瀏覽器可能在空間不足時清除快取。')+section(0,state.pinned,'創世記',95)+section(1,markPinned,'馬可福音',41)+section(3,psalmPinned,'詩篇選讀（一）',8)+section(4,newPins[0],'詩篇選讀（二）',7)+section(12,newPins[8],'詩篇選讀（三、四）',12)+section(18,newPins[14],'詩篇選讀（五、六）',22)+section(29,newPins[25],'詩篇選讀（七）',10)+section(37,newPins[33],'詩篇選讀（八至十一）',bookLists[37].length)+section(51,newPins[47],'詩篇選讀（十二至十四）',bookLists[51].length)+vols.map((v,j)=>section(v.pack,newPins[v.pack-4],v.name+(j===2?' 1–16 章':''),bookLists[v.pack].length)+(j===2?section(11,newPins[7],'利未記 17–27 章',12):'')).join('')+section(2,jamesPinned,'雅各書',11)+'<p id="offlineMsg" role="status" class="muted"></p></div>')
}
async function pin(iBook,refresh=false){
 const msg=$('#offlineMsg'),files=bookFiles[iBook],pins=[state.pinned,markPinned,jamesPinned,psalmPinned,...newPins],enabled=pins[iBook]&&!refresh
 const buttons=$$('dialog [data-a^="pin:"],dialog [data-a^="refreshpack:"]')
 buttons.forEach(b=>b.disabled=true)
 try{
  const cache=await caches.open(cacheName)
  if(enabled){
   // A collection image may belong to more than one pinned book.
   const keep=new Set(bookFiles.flatMap((group,j)=>j!==iBook&&pins[j]?group:[]))
   await Promise.all(files.filter(f=>!keep.has(f)).map(f=>cache.delete(f)))
  }
  else{
   msg.textContent='正在下載…'
   const responses=await Promise.all(files.map(f=>fetch(f,{cache:'no-store',redirect:'error'})))
   if(!navigator.serviceWorker?.controller||responses.some(r=>!r.ok||/html/i.test(r.headers.get('content-type')||'')))throw Error()
   const list=unpack(await responses[0].clone().json())
   if(!validBook(list,iBook))throw Error()
   await Promise.all(files.map((f,i)=>cache.put(f,responses[i])))
  }
  incompletePacks.delete(iBook)
  if(iBook>=4)newPins[iBook-4]=!enabled;else if(iBook===3)psalmPinned=!enabled;else if(iBook===2)jamesPinned=!enabled;else if(iBook===1)markPinned=!enabled;else state.pinned=!enabled
  save(false);if(dialog.open&&msg.isConnected)offline();if(page==='bible')draw()
 }catch{msg.textContent='未能完成下載。請確認網絡正常及允許離線儲存，重新開啟後再試。'}
 finally{buttons.forEach(b=>b.disabled=false)}
}
function update(){let y=scrollY;draw();scrollTo(0,y)}
function act(command){
 const [a,arg]=command.split(':'),n=Number(arg)
 if(pages.includes(a)){lib=notetab=mode=cat=0;yearIndex=openSegment=-1;return go(a)}
 switch(a){
 case 'exodus':case 'hebrews':case 'leviticus':case 'numbers':case 'deuteronomy':case 'joshua':case 'judges':case 'ruth':case 'matthew':case 'samuel1':case 'samuel2':case 'chronicles1':case 'kings1':case 'proverbs':case 'song':case 'ecclesiastes':case 'job':case 'kings2':case 'amos':case 'hosea':case 'jonah':case 'isaiah':case 'micah':case 'nahum':case 'chronicles2':case 'zephaniah':case 'habakkuk':case 'jeremiah':case 'lamentations':case 'obadiah':case 'ezekiel':case 'daniel':case 'thessalonians2':case 'revelation':case 'john3':case 'john2':case 'john1':case 'jude':case 'peter2':case 'peter1':case 'timothy2':case 'titus':case 'timothy1':case 'ephesians':case 'colossians':case 'philemon':case 'philippians':case 'romans':case 'corinthians2':case 'corinthians1':case 'john':case 'thessalonians1':case 'galatians':case 'acts':case 'luke':case 'between':case 'malachi':case 'joel':case 'nehemiah':case 'esther':case 'zechariah':case 'haggai':case 'ezra':lib=vols.find(v=>v.slug===a).lib;return go('bible')
 case 'psalms':lib=5;return go('bible')
 case 'james':lib=4;return go('bible')
 case 'mark':lib=3;return go('bible')
 case 'return':if(back==='journey'&&mode===2)return showRoute(selected);return go(back)
 case 'route':return showRoute(n)
 case 'year':yearIndex=n;openSegment=-1;draw();scrollTo(0,0);return
 case 'introductions':return introductionList()

 case 'read':return go('read',n)
 case 'close':return close()
 case 'size':return fontSize()
 case 'font':{state.font=Math.min(5,Math.max(-1,state.font+n));main.style.setProperty('--size',(18+2*state.font)+'px');save();return fontSize()}
 case 'settings':return settings()
 case 'schedule':return schedule()
 case 'free':state.start='';state.base=1;state.skip=[];save();return go('today')
 case 'apply':{
 const d=$('#start');if(!d.value||!d.reportValidity()){d.focus();return}
 state.start=d.value;state.base=pending().id;state.skip=all.filter(l=>done(l.id)).map(l=>l.id);state.last=state.base;save();go('today');return toast('日程已更新，原有紀錄保留。')}
 case 'late':return modal('待補讀',missed().map(entry).join('')||txt('暫時沒有逾期的研讀。'))
 case 'calendar':return calendar(arg)
 case 'date':{
 let l=at(arg),actual=all.filter(x=>state.done[x.id]===arg)
 return modal(arg,txt('當日安排','accent')+(l?entry(l):txt('這天未安排研讀。','gap'))+txt('當日完成','accent top')+(actual.map(entry).join('')||txt('沒有完成紀錄。','gap'))+btn('calendar:'+arg.slice(0,7),'查看月曆','btn wide top'))}
 case 'progress':return progress()
 case 'book':if(vols.some(v=>v.name===books[n].name)){lib=vols.find(v=>v.name===books[n].name).lib;return go('bible')}if(books[n].name==='詩篇'){lib=5;return go('bible')}if(books[n].name==='雅各書'){lib=4;return go('bible')}if(books[n].name==='馬可福音'){lib=3;return go('bible')}if(n===0){lib=0;return go('bible')}return modal(books[n].name,txt(books[n].chapters+' 章 · 四年讀經分段')+all.filter(l=>l.book===books[n].name).map(entry).join(''))
 case 'lib':lib=n;go('bible',0,true);if(n===2)$('#search').focus();return
 case 'mode':mode=n;return go('journey',0,true)
 case 'unit':return modal(units[n][0],unit(n).map(entry).join(''))
 case 'spot':station=n;return update()
 case 'stop':return modal(art.cardNotes[station][0],'<b>'+art.cardNotes[station][1]+'</b>'+txt(art.cardNotes[station].slice(2).join(''),'gap')+txt(art.questions[station],'soft gap')+pair(btn('close','返回地圖','btn'),btn('read:30','閱讀 Day 50','primary')))
 case 'cat':cat=n;return go('bag',0,true)
 case 'learn':return knowledge(...arg.split('-').map(Number))
 case 'gift':return gift(n)
 case 'look':return modal(units[n][0],txt('單元回顧 · 創世記 '+units[n][1],'center')+unit(n).map(entry).join(''))
 case 'notesTab':notetab=n===1?1:0;return draw()
 case 'edit':return edit(n)
 case 'save':if(persistNote()){close();toast('已儲存筆記')}return
 case 'star':if(state.stars[n])delete state.stars[n];else state.stars[n]=true
 save();if(page==='read')head.querySelector('[data-a^="star"]').innerHTML=bookmark(n);else $('#entries').innerHTML=entries($('#qnotes').value)
 return toast(state.stars[n]?'已加入收藏':'已移除收藏')
 case 'ref':return modal('註釋 ['+n+']',source((lesson(selected)).sources[n-1]))
 case 'versions':{
  const r=lesson(selected).readings[n],ids=['312','2625','40']
  const names=['中文標準譯本（繁體）','和合本修訂版（神版）','新譯本']
  const links=names.map((v,i)=>'<div class="gap">'+scripture([v,r[1]],ids[i],r[0])+'</div>').join('')
  const [book,first]=r[1].split('/'),last=Number(r[0].match(/[–—-](\d+):/)?.[1]||first)
  let chapters=''
  if(r[0].includes(':')&&last>=+first&&chapterEnds.has(book+'/'+last)){
   for(let ch=+first;ch<=last;ch++){
    const path=book+'/'+ch
    if(last===+first&&scripture([names[0],path])===scripture([names[0],path],ids[0],r[0]))continue
    chapters+=section('第 '+ch+' 章全文',names.map((v,i)=>'<div class="gap">'+scripture([v,path],ids[i])+'</div>').join(''),'','',false)
   }
  }
  const note=cnvPassageNote(r[1])
  return modal(r[0],links+txt('按譯本名稱，在 YouVersion 閱讀所列經文。')+(note?txt(note):'')+chapters)
 }
 case 'complete':return complete(n)
 case 'undo':delete state.done[n];save();close();$('[data-a^="complete:"]').textContent='完成今日研讀';return toast('已取消標記')
 case 'offline':return offline()
 case 'refreshpack':return pin(n,true)
  case 'pin':return pin(n)
 case 'export':if(!all.some(l=>hasNote(l.id)))return toast('手帳暫時沒有筆記');return download('讀經筆記-'+today+'.txt',notebook())
 case 'print':if(!all.some(l=>hasNote(l.id)))return toast('手帳暫時沒有筆記');$('#printing').textContent=notebook();return window.print()
 case 'backup':return backup()
 case 'import':return $('#file').click()
 case 'merge':if(incoming&&merge(incoming)){incoming=null;save();go('today');toast('已合併備份')}return
 case 'google':case 'review':case 'cloudMerge':case 'disconnect':case 'sync':return cloudAction(a)
 }
}
function clicked(el){
 let command=el.dataset.a||el.dataset.fn.replace('spot','spot:')
 if(command==='view-image')return showFigure(el)
 if(command==='study-credit'){
  const note=$('#study-credit')
  note.hidden=!note.hidden
  el.setAttribute('aria-expanded',String(!note.hidden))
  return
 }
 if(command.startsWith('read:')&&!lesson(command.split(':')[1])){modal('離線閱讀',txt('這一篇尚未儲存在本機，連線後請再試。'));return}
 act(command)
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a],[data-fn]');if(t)clicked(t);else if(e.target===dialog&&e.clientY<dialog.getBoundingClientRect().top)close()})
head.addEventListener('focusin',()=>head.classList.remove('hide'))
document.addEventListener('keydown',e=>{let t=e.target.closest('[data-fn]');if(t&&['Enter',' '].includes(e.key)){e.preventDefault();clicked(t)}})
function watchForRelease(){
 const fallback={getItem(){return null},setItem(){throw Error('storage unavailable')}}
 let session=fallback
 try{session=window.sessionStorage}catch{}
 return watchJournalUpdates({
  win:window,doc:document,worker:navigator.serviceWorker,session,
  version:$('meta[name="journal-build"]').content,
  ready:()=>loaded&&!!page,
  canLeave:()=>!dialog.open&&!$('.image-viewer[open]')&&!writing&&!waiting&&!cloudTimer&&
    !document.activeElement?.matches('input,textarea,select,[contenteditable]')&&
    !$('#search')?.value&&!$('#qnotes')?.value,
  prepare:()=>{
   if(page==='read'&&!save(false))return false
   session.setItem('journal:resume',JSON.stringify({hash:location.hash,mode,yearIndex,openSegment,station,lib,notetab,cat,back,y:page==='read'?0:scrollY,
    open:page==='read'?[]:$$('main details').map((el,i)=>el.open?i:-1).filter(i=>i>=0)}))
   return true
  },
  reload:()=>location.reload(),
  probe:async()=>{
   const res=await fetch('./version.json?check='+Date.now(),{cache:'no-store'})
   return res.ok?(await res.json()).build:null
  }
 })
}
function afterRelease(){
 let r
 try{r=JSON.parse(sessionStorage.getItem('journal:resume'));sessionStorage.removeItem('journal:resume')}catch{}
 if(!r||r.hash!==location.hash)return
 const choice=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max?x:0
 mode=choice(r.mode,2);yearIndex=r.yearIndex??-1;openSegment=r.openSegment??-1;station=choice(r.station,2);lib=choice(r.lib,5+vols.length);notetab=choice(r.notetab,1);cat=choice(r.cat,4)
 if(pages.includes(r.back))back=r.back
 if(page!=='read'){
  draw()
  if(Array.isArray(r.open))$$('main details').forEach((el,i)=>el.open=r.open.includes(i))
  scrollTo(0,r.y||0)
 }else{draw();startArticle()}
}
async function init(){
 const updates=watchForRelease()
 if('scrollRestoration' in history)history.scrollRestoration='manual'
 const results=await Promise.allSettled(bookFiles.map(async ([url],i)=>{
  const response=await fetch(url,{cache:'no-cache'})
  if(!response.ok)throw Error()
  const list=unpack(await response.json())
  if(!validBook(list,i)){
   const prior=stagedPack(list,i)
   if(prior)return prior
   // A pinned first edition still has only the introduction and chapters 1–17.
   if(url==='study/kings2.json'&&Array.isArray(list)&&list.length===18&&list.every((l,j)=>l.id===bookLists[i][j].id))return list
   throw Error()
  }
  return list
 }))
 data=results.flatMap(r=>r.status==='fulfilled'?r.value:[])
 // When offline, keep the original plan usable beyond the saved prefix.
 for(const v of [zionPsalms,finalPsalms,...vols.filter(v=>v.staged)]){
  if(results[v.pack]?.status==='fulfilled'&&results[v.pack].value.length<v.items.length){
   const n=results[v.pack].value.length
   for(const l of v.items.slice(n))delete l.studyFile
   if(v===zionPsalms||v===finalPsalms)psalmItems.splice(0,psalmItems.length,...all.filter(isPsalmStudy))
   v.items=v.items.slice(0,n)
   warning(v.name+'目前顯示較早下載的研讀，連線後重開即可更新。')
  }
 }
 if(results.some(r=>r.status==='rejected')){
  try{
   const prior=await (await (await caches.open(recentCache)).match('recent.json')).json()
   data.push(...unpack(prior).filter(l=>!lesson(l.id)))
  }catch{}
  warning('未能載入部分書卷。現可閱讀本機已保留的篇章。')
 }
 loaded=true
 const restored=unlock()
 if(restored.some(i=>postReadingKinds.has(rewards[i][2])))save(false)
 if(window.caches)try{
  const cache=await caches.open(cacheName)
  state.pinned=!!await cache.match(assets[0]);markPinned=!!await cache.match(markAssets[0]);jamesPinned=!!await cache.match(jamesAssets[0]);psalmPinned=!!await cache.match(psalmAssets[0]);const saved=new Set((await cache.keys()).map(r=>r.url))
  for(let j=0;j<newPins.length;j++){
   const files=bookFiles[j+4],has=f=>saved.has(new URL(f,document.baseURI).href)
   newPins[j]=has(files[0])
   if(newPins[j]&&!files.every(has))incompletePacks.add(j+4)
  }
 }catch{}
 if(state.reading&&!lesson(state.last))state.reading=false
 if(state.last&&data.length&&!lesson(state.last))state.last=data[0].id
 if(location.hash.startsWith('#read-')&&!lesson(location.hash.slice(6)))history.replaceState(null,'','#today')
 routing(true)
 afterRelease()
 beginCloud()
 updates.apply()
}
init()
