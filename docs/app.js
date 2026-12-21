'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], main=$('main'),head=$('header'),nav=$('nav'),dialog=$('dialog')
const {items,units,eras}=plan, books=eras.flatMap(e=>e.books),unit=u=>items.filter(l=>l.unit===+u)
// Preserve every legacy Genesis key. Other days occupy a separate key range.
const all=route.days.map(d=>{
 const original=items.find(x=>x.id===d.gen)
 const s=route.segments[d.segment]
 const l={...d,id:d.gen||10000+d.day,title:d.title||s.title,revision:1,
   readings:d.refs.map(([name,path])=>[d.book+' '+name,path]),...original}
 if(original)Object.assign(original,{day:d.day,no:d.no,gen:d.gen,segment:d.segment,refs:d.refs})
 return l
})
const markItems=all.filter(l=>l.book==='馬可福音')
const jamesItems=all.filter(l=>l.book==='雅各書')
const jamesDone=()=>jamesItems.filter(l=>done(l.id)).length
const isPsalmStudy=l=>l?.book==='詩篇'&&l.kind==='詩歌研讀'
const psalmItems=all.filter(isPsalmStudy)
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
 ['samuel2','撒母耳記下','2SA','撒下',[30,32]]
].map(([slug,name,code,abbr,steps],i)=>({slug,name,code,abbr,steps,lib:i+6,pack:i<6?i+5:i+7,items:all.filter(l=>steps.includes(l.segment))}))
const volume=l=>vols.find(v=>v.name===l?.book&&v.steps.includes(l.segment))
const volProgress=v=>v.items.filter(l=>done(l.id)).length+' / '+v.items.length
const volLinks=()=>vols.map(v=>btn(v.slug,v.name+' · '+volProgress(v)+' 篇　›','btn wide top')).join('')
const newPins=Array(vols.length+4).fill(false)
const psalmDone=()=>psalmItems.filter(l=>done(l.id)).length
const studyNumber=l=>isPsalmStudy(l)?'選讀第 '+l.no+' 日':'第 '+l.no+' 篇'
const deep=l=>!!(volume(l)||isPsalmStudy(l)||l?.gen||l?.book==='馬可福音'||l?.book==='雅各書')
const markDone=()=>markItems.filter(l=>done(l.id)).length
const lookup=new Map(all.map(x=>[x.id,x]))
const by=n=>lookup.get(+n)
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
 txt('Day 1–544 已有完整研讀。第二年從士師記、路得記走到撒母耳記，穿插馬太福音及兩組詩篇。Day 545 起可按分段讀經、默想和寫手帳。','muted gap')+
 '<form id="jump" class="row"><label for="dayNumber">Day</label><input id="dayNumber" type="number" min="1" max="1460" required inputmode="numeric" placeholder="1–1460"><button type="submit" class="btn">前往</button></form></section>'+
 route.segments.map((s,j)=>{
  if(s.start<=from||s.end>from+365)return ''
  const ls=all.slice(s.start-1,s.end)
  return '<details class="paper unit segment" id="seg'+j+'" '+(j===active?'open':'')+'><summary><span class="stretch"><small>Day '+pad(s.start)+'–'+pad(s.end)+'　·　'+s.label+'</small>'+s.title+'</span><small>'+ls.filter(l=>done(l.id)).length+' / '+ls.length+'</small></summary>'+ls.map(entry).join('')+'</details>'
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
 const jump=(target,verb)=>btn('read:'+target.id,verb+l.book+'第 '+target.no+' 篇 · Day '+target.day+'　›','wide gap')
 if(next&&next.day>l.day+1)return jump(next,'繼續讀')
 if(prev&&prev.day<l.day-1)return jump(prev,'回顧')
 return ''
}
function foot(l){
 const prev=all[l.day-2],next=all[l.day],leg=l.segment+(l.segment>22?2:1)
 return (l.segment>=8&&l.segment<=34&&route.segments[l.segment].end===l.day?'<aside class="soft crossing"><b>下一段　'+route.segments[l.segment+1].label+'</b>'+txt(firstLegs[leg][1],'gap')+btn('gift:'+legId(leg),'回顧這段旅程','gap')+'</aside>':'')+(l.segment<8&&route.segments[l.segment].end===l.day?'<aside class="soft crossing"><b>'+(l.day===154?'從創世記到出埃及記':'下一段　'+firstLegs[l.segment+1][2])+'</b>'+txt(firstLegs[l.segment+1][1],'gap')+btn('gift:'+(l.day===154?87:legBase+l.segment),'回顧這段旅程','gap')+'</aside>':'')+'<div class="top">'+btn('complete:'+l.id,done(l.id)?'✓ 已完成 · 取消標記':'完成今日研讀','primary wide')+'</div>'+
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
 const seg=route.segments[l.segment],intro=l.kind==='導論',topic=topics[l.title],special=l.book==='馬可福音'
 const title=l.refs.length&&!special?l.name:l.title
 const prompt=topic?.[2]||(intro?(special?'先翻到開頭，辨認敘述者、先知、約翰和從天上來的聲音。讀下去時，把每個人對耶穌的稱呼記在一起。':'看看書名、開頭和結尾。哪些人正在說話？寫下一個你想帶進這卷書的問題。'):!l.refs.length?'挑選一段令你改變看法的經文，再找一段仍令你困惑的經文。兩段放在一起，怎樣回應這一段旅程的主題？':special?'先把這段經文分成幾幕。哪一個動作或哪一句話，令你再想一想篇首的問題？':'讀完後，找一句最能回應「'+seg.title.replace(/[？。]$/,'')+'」這個主題的經文。它前後還說了甚麼？')
 let content='<article><div class="intro row">'+icon('reading-cat')+'<div class="stretch"><b>'+l.book+' · 研讀 '+pad(l.no)+'</b><small>'+l.kind+'　／　分段研讀</small></div></div><h1>'+title+'</h1>'+txt('旅程 '+pad(l.segment+1)+'　'+(title===seg.title?seg.label:seg.title),'muted')
 if(l.refs.length)content+=section('先讀經文',l.readings.map((r,i)=>row(scripture(r),btn('versions:'+i,'譯本對照','sm'))).join('')+txt('YouVersion · 中文標準譯本，按章開啟。')+(l.day===99?txt('本段是馬可福音的長結尾，部分早期抄本在 16:8 結束。請一併閱讀譯本註腳。','gap')+link('https://bible.usccb.org/bible/mark/16','抄本說明（英文） ↗'):'')+(l.day===98?txt('下一日會另讀長結尾 16:9–20。','gap'):''),'soft','books')
 else if(topic)content+=section('延伸對讀',scripture(topic)+txt('本日為專題，對讀經文不重複計入進度。'),'soft','books')
 else if(l.review){
  const [a,b]=l.review
  content+=section(intro?'準備閱讀':'回顧經文',txt('Day '+pad(a)+'–'+pad(b)+'　·　'+l.book,'accent')+'<details><summary>展開本段經文</summary>'+all.slice(a-1,b).filter(x=>x.book===l.book&&x.refs.length).map(entry).join('')+'</details>','soft','books')
 }
 content+=section(intro?'帶着問題出發':'閱讀提示',paras([prompt]))+section('默想與禱告',paras([intro?'主啊，求祢幫助我細心讀，明白接下來的經文。阿們。':'哪一句話讓你停下來？把它放回原來的處境，再想想今天的生活。你想怎樣向上帝回應？'])+btn('edit:'+l.id,icon('pencil')+'寫在手帳','btn gap'),'soft','quiet')
 return content+foot(l)
}
$('#symbols').innerHTML=art.defs
const icon=n=>`<svg class="ico" aria-hidden="true"><use href="#${n}"/></svg>`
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
let state=initial()
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{warning('未能讀取本機資料，請先備份筆記。')}
delete state.positions
const done=n=>!!state.done[n], count=()=>items.filter(l=>done(l.id)).length, totalDone=()=>all.filter(l=>done(l.id)).length, pending=()=>all.find(l=>!done(l.id)),focus=()=>by(state.last)&&!done(state.last)?by(state.last):pending()||by(state.last)||items[0]
const queue=()=>{const skip=new Set(state.skip);return all.slice((dayOf(state.base)||1)-1).filter(l=>!skip.has(l.id))}
const at=d=>state.start?queue()[diff(d,state.start)]:null
const dates=()=>state.start?queue().map((l,i)=>({...l,date:shift(state.start,i)})):[]
const missed=()=>dates().filter(l=>l.date<today&&!done(l.id))
function toast(s){clearTimeout(toastTimer);$('#toast').textContent=s;toastTimer=setTimeout(()=>$('#toast').textContent='',2600)}
function save(sync=true){
 try{if(sync)state.updated=Date.now();localStorage.setItem(key,JSON.stringify(state));if(sync)cloudQueue();return true}
 catch{warning('本機儲存失敗，請勿關閉此頁，請立即匯出備份。');return false}
}
function modal(title,s){dialog.innerHTML=`<div class="spread dhead"><h2 id="heading">${title}</h2>${btn('close','收起')}</div>${s}`;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
function close(){if(dialog.open)dialog.close()}
const names=['今日','旅程','聖經','手帳','背包'],pages=['today','journey','bible','notes','bag'],icons=['home','compass','books','journal','bag']
function draw(){
 const read=page==='read'
 $('#shell').classList.toggle('reader',read)
 head.className=''
 head.innerHTML=read?`${btn('return','〈 '+names[pages.indexOf(back)])}<strong>Day ${pad(dayOf(selected))}</strong><div>${btn('size','Aa')}${btn('edit:'+selected,icon('pencil'))}${btn('star:'+selected,bookmark(selected))}</div><span id="track"></span>`:`${btn('today',icon('face')+'我的讀經手帳','brand')}${btn('settings',icon('user'))}`
 if(!read)head.lastChild.setAttribute('aria-label','設定及備份')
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
 if(state.reading){state.last=n;recent(n)}
 save(false);let hash='#'+(state.reading?'read-'+n:p==='journey'&&mode===2?'plan':p==='bag'&&cat===4?'learn':p==='bible'&&lib===3?'mark':p==='bible'&&lib===4?'james':p==='bible'&&lib===5?'psalms':p==='bible'&&lib>=6?vols[lib-6].slug:p)
 if(location.hash!==hash)history[replace?'replaceState':'pushState'](null,'',hash)
 draw()
 if(state.reading)startArticle()
 else scrollTo(0,0)
}
function routing(first=false){
 let dest=location.hash.slice(1)
 if(dest==='learn'){cat=4;return go('bag',0,true)}
 if(dest==='bag'&&cat===4)cat=0
 if(dest==='mark'){lib=3;return go('bible',0,true)}
 const v=vols.find(o=>o.slug===dest);if(v){lib=v.lib;return go('bible',0,true)}
 if(dest==='psalms'){lib=5;return go('bible',0,true)}
 if(dest==='james'){lib=4;return go('bible',0,true)}
 if(dest==='bible'&&lib>=3)lib=0
 if(dest==='plan'){mode=2;return go('journey',0,true)}
 if(!dest&&first&&state.reading&&by(state.last))dest='read-'+state.last
 if(/^read-\d+$/.test(dest)&&by(dest.slice(5)))go('read',+dest.slice(5),true)
 else {if(dest==='journey'&&mode===2)mode=0;go(pages.includes(dest)?dest:'today',0,true)}
}
window.addEventListener('popstate',()=>routing())
function bookmark(n){return `<svg viewBox="0 0 18 23" class="bookmark" aria-hidden="true"><path stroke="#322e28" stroke-width="2" fill="${state.stars[n]?'#cd4b37':'none'}" d="M1 1H17V21L9 15L1 21Z"/></svg>`}
const cover=l=>`<div class="hero"><div class="cover"><span class="ribbon">${l.gen?'太初與族長 / 創世記':'第'+'一二三四'[Math.floor((l.day-1)/365)]+'年 / '+l.book}</span><h1>全本聖經<br><b>深度研讀</b></h1><img class="ico cover-kitten" src="pals/reader.webp" alt="戴着青綠領巾、趴着讀聖經的三色貓" fetchpriority="high"></div><div class="resume"><div class="row"><div class="day"><span>DAY</span>${pad(l.day)}</div><div class="stretch"><strong class="sm accent">${l.name} · ${deep(l)?studyNumber(l):'研讀 '+pad(l.no)}</strong><h2>${l.title}</h2></div></div>${pair(btn('read:'+l.id,(done(l.id)?'重溫研讀':state.last?'繼續研讀':'開始研讀')+'　→','primary'),btn('route:0',icon('books')+'四年全程','btn'))}</div></div>`
function cell(d,short){
 let l=at(d),now=d===today,actual=all.filter(x=>state.done[x.id]===d),checked=l&&done(l.id)
 return `<button class="slot ${now?'now':''}" data-a="date:${d}" aria-label="${d} ${l?.title||'沒有排程'}">${short?'<small>'+week[new Date(d).getUTCDay()]+'</small>':''}${+d.slice(-2)}<i class="${l&&!checked&&l.id===focus().id?'play':''}">${checked?icon('paw-stamp'):l&&l.id===focus().id?'▶':actual.length?'✓':l&&d<today?'補讀':now?'今日':l?'○':'·'}</i></button>`
}
function home(){
 const l=lesson(focus().id)?focus():by(data[0]?.id)||focus(),due=at(today),late=missed(),start=state.start
 const label=!start?'設定開始日期':start>today?'尚未開始':due?'日曆 Day '+pad(due.day):'日程已結束'
 return `<div class="date spread"><div>${+today.slice(5,7)} 月 ${+today.slice(8)} 日 <small>星期${week[new Date().getDay()]}</small></div>${btn('schedule',label,'tag')}</div>${cover(l)}
 <div class="spread catch">${late.length?btn('late','尚有 '+late.length+' 篇待補讀　›'):start?btn('date:'+today,due?'今日安排 · '+due.name:'查看今日'):'<span class="muted">自由進度</span>'}${btn('schedule',start?'重設日期　›':'自訂讀經日程　›')}</div>
 <section class="paper cal">${row('<h2>'+icon('cal')+(+today.slice(5,7))+' 月讀經日曆</h2>',btn('calendar:'+today.slice(0,7),'查看月曆　›','sm'))}<div class="week">${Array.from({length:7},(_,i)=>cell(shift(today,i-6),true)).join('')}</div></section>
 <section class="progress">${row('<h2>'+icon('paw')+'我的進度</h2>',btn('progress',(volume(l)?l.book+'　'+volProgress(volume(l)):isPsalmStudy(l)?'詩篇選讀　'+psalmDone()+' / 26':l.book==='雅各書'?'雅各書　'+jamesDone()+' / 11':l.book==='馬可福音'?'馬可福音　'+markDone()+' / 41':l.gen?'創世記　'+count()+' / '+items.length:l.book+'　'+all.filter(x=>x.book===l.book&&done(x.id)).length+' / '+all.filter(x=>x.book===l.book).length),'muted'))}<div class="bar"><div style="width:${100*totalDone()/all.length}%"></div></div><div class="center">${btn('progress','全程 '+totalDone()+' / 1,460 日　 ·　 已讀完 '+finishedBooks()+' 卷','muted')}</div></section>
 <div class="shelf-links">${btn('bible',icon('books')+'創世記 · 95 篇','btn')}${btn('mark',icon('books')+'馬可福音 · 41 篇','btn')}${btn('psalms',icon('books')+'詩篇選讀 · 48 篇','btn')}${btn('james',icon('books')+'雅各書 · 11 篇','btn')}${vols.map(v=>btn(v.slug,icon('books')+v.name+' · '+v.items.length+' 篇','btn')).join('')}${btn('route:0',icon('books')+'四年全程','btn')}</div><p class="small top">可選用 Google Drive 同步進度及筆記 · <a href="privacy.html">私隱說明</a></p>`
}
function schedule(){
 let next=pending()
 modal(state.start?'重設日期':'自訂開始日期',next?`<p>由下一篇未完成的研讀開始，每日安排一篇，跳過已完成的篇章。</p><div class="soft gap">Day ${pad(next.day)}　${next.title}</div><label>從哪一天讀這篇？<input id="start" type="date" value="${today}" min="1900-01-01" max="2199-01-01"></label><p class="muted">之前的完成日期、收藏及手帳都會保留。四年共 1,460 日，按實際日期順延。</p>${btn('apply','確認安排','primary wide top')}${state.start?btn('free','改用自由進度','btn wide top'):''}`:'全程已完成。')
}
function calendar(m){
 const first=m+'-01',prev=shift(first,-1).slice(0,7),next=shift(first,32).slice(0,7),span=diff(next+'-01',first)
 modal('讀經日曆',`${row(btn('calendar:'+prev,'〈 上月'),'<b>'+m.replace('-',' 年 ')+' 月</b>',btn('calendar:'+next,'下月 〉'))}<div class="week top">${[...week].map(x=>'<small>'+x+'</small>').join('')}${'<i></i>'.repeat(new Date(first).getUTCDay())}${Array.from({length:span},(_,i)=>cell(shift(first,i),false)).join('')}</div><p class="muted gap">${icon('paw-stamp')} 已完成該日安排　✓ 當日有閱讀紀錄<br>按日期查看安排及實際完成的篇章。</p>${pair(btn('schedule',state.start?'重設日期':'設定開始日期','btn'),btn('late','待補讀 '+missed().length+' 篇','primary'))}`)
}
function entry(x){
 const l=by(x.id)
 const heading=deep(l)||l.kind!=='經文'?l.title:l.name
 const desc=deep(l)?l.name+' · '+studyNumber(l)+' · '+l.minutes+' 分鐘':(heading===l.name?l.book+' · 研讀 '+pad(l.no):l.name)
 return `<button class="line ${l.id===focus().id?'focus':''}" data-a="read:${l.id}"><b><small>Day</small>${pad(l.day)}</b><span class="stretch">${heading}<small>${desc}</small></span>${done(l.id)?icon('paw-stamp'):state.stars[l.id]?bookmark(l.id):'›'}</button>`
}
function groups(){return units.map(([t,range],i)=>{let ls=unit(i);return `<details class="paper unit" ${(focus().unit??genesisFocus().unit)===i?'open':''}><summary>${pad(i+1)}　${t}<small>${ls.filter(l=>done(l.id)).length} / ${ls.length} 篇</small></summary>${ls.map(entry).join('')}</details>`}).join('')}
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
  const part=book==='雅各書'?(i===0?'Day 119–129　信心、偏待與舌頭':''):i===0?'上篇　Day 29–48':i===3?'下篇　Day 80–100':''
  return (part?'<h3 class="mark-part">'+part+'</h3>':'')+'<details class="paper unit segment" '+(open?'open':'')+'><summary><span class="stretch"><small>'+abbr+' '+range+'</small>'+t+'</span><small>'+ls.filter(l=>done(l.id)).length+' / '+ls.length+'</small></summary>'+ls.map(entry).join('')+'</details>'
 }).join('')
}
function psalmLibrary(){
 const current=isPsalmStudy(focus())?focus():psalmItems.find(l=>!done(l.id))||psalmItems[0]
 const later=route.segments.map((s,i)=>[s,all.filter(l=>l.book==='詩篇'&&l.segment===i&&!isPsalmStudy(l))]).filter(([,ls])=>ls.length)
 return `<div class="soft stack"><div class="spread"><div><h2>詩篇選讀</h2><p class="muted">Day 73–79、174–180、285–290、323–328、460–470、516–526 · 已完成 ${psalmDone()} / 48 篇</p></div>${btn('offline',psalmPinned||newPins[0]||newPins[8]||newPins[14]?'離線管理':'下載選讀','btn')}</div>
 <div class="bar"><div style="width:${100*psalmDone()/psalmItems.length}%"></div></div>
 ${btn('read:'+current.id,current.name+'　'+current.title+'　›','mark-start')}</div>
 <h3 class="mark-part">受造世界怎樣讚美？</h3>
 <div class="paper unit psalm-list">${psalmItems.slice(0,7).map(entry).join('')}</div><h3 class="mark-part">後代怎樣記述出埃及？</h3><div class="paper unit psalm-list">${psalmItems.slice(7,14).map(entry).join('')}</div>
 <h3 class="mark-part">曠野的禱告 · 詩篇 90–96</h3><div class="paper unit psalm-list">${psalmItems.slice(14,20).map(entry).join('')}</div>
 <h3 class="mark-part">把律法讀成禱告 · 詩篇 119</h3><div class="paper unit psalm-list">${psalmItems.slice(20,26).map(entry).join('')}</div>
 <h3 class="mark-part">在敵人面前向誰呼求？ · 詩篇 3–7、11–18</h3><div class="paper unit psalm-list">${psalmItems.slice(26,37).map(entry).join('')}</div>
 <h3 class="mark-part">受膏、悔罪與尋求庇護 · 詩篇 20–28、30–32、51</h3><div class="paper unit psalm-list">${psalmItems.slice(37).map(entry).join('')}</div>
 <h3 class="mark-part">四年計劃中的其他詩篇</h3>
 <p class="muted">以下日子提供經文分段、閱讀提示和手帳。</p>`+
 later.map(([s,ls])=>'<details class="paper unit segment"><summary><span class="stretch"><small>Day '+s.start+'–'+s.end+' · '+s.label+'</small>'+s.title+'</span><small>'+ls.filter(l=>done(l.id)).length+' / '+ls.length+'</small></summary>'+ls.map(entry).join('')+'</details>').join('')
}
function volumeLibrary(v){
 const current=v.items.includes(focus())?focus():v.items.find(l=>!done(l.id))||v.items[0]
 const later=all.filter(l=>l.book===v.name&&!deep(l))
 return `<div class="soft stack"><div class="spread"><div><h2>${v.name}</h2><p class="muted">全卷 · 已完成 ${volProgress(v)} 篇</p></div>${btn('offline',newPins[v.pack-4]||v.code==='LEV'&&newPins[7]?'離線管理':'下載研讀','btn')}</div>
 <div class="bar"><div style="width:${100*v.items.filter(l=>done(l.id)).length/v.items.length}%"></div></div>
 ${btn('read:'+current.id,'Day '+current.day+' · '+current.title+'　›','mark-start')}</div>`+
 v.steps.map((k,i)=>{
  const s=route.segments[k]
  const bridge=i?route.segments.slice(v.steps[i-1]+1,k).map(g=>btn('read:'+all[g.start-1].id,'穿插研讀 · Day '+g.start+'–'+g.end+'　'+g.label+'　›','wide top muted')).join(''):''
  return bridge+'<h3 class="mark-part">'+s.title+'</h3><small>Day '+s.start+'–'+s.end+' · '+s.label+'</small><div class="paper unit psalm-list gap">'+v.items.filter(l=>l.segment===k).map(entry).join('')+'</div>'
 }).join('')+(later.length?'<details class="paper unit segment top"><summary>其他經文分段與手帳</summary>'+later.map(entry).join('')+'</details>':'')
}
function library(){
 const menu='<div class="subnav shelves">'+[[0,'創世記'],[3,'馬可福音'],[5,'詩篇'],[4,'雅各書'],...vols.map(v=>[v.lib,v.name]),[1,'66 卷'],[2,'搜尋']].map(([id,t])=>btn('lib:'+id,t,'pill '+(lib===id?'active':''))).join('')+'</div>'
 return title('books','逐卷研讀')+menu+(lib>=6?volumeLibrary(vols[lib-6]):lib===5?psalmLibrary():lib===4?jamesLibrary():lib===3?markLibrary():lib===0?`<div class="soft spread"><div><h2>創世記</h2><p class="muted">50 章 · 95 篇校訂版</p></div>${btn('offline',state.pinned?'離線管理':'下載書卷','btn')}</div>${groups()}`:lib===1?booklist():`<input id="search" type="search" placeholder="搜尋書卷、人物、原文、章節或 Day" aria-label="搜尋研讀"><div id="list">${all.filter(deep).map(entry).join('')}</div>`)
}
function booklist(){return eras.map((e,i)=>`<details class="unit paper" ${!i?'open':''}><summary>${pad(i+1)}　${e.title}</summary><p class="muted">${e.focus}</p><div class="row wrap gap">${e.books.map(b=>btn('book:'+books.indexOf(b),b.name,'pill')).join('')}</div></details>`).join('')}

const lesson=n=>deep(by(n))?data.find(l=>l.id===+n):by(n)
const scripture=([name,path],id='312')=>link('https://www.bible.com/zh-TW/bible/'+id+'/'+path.replace('/','.')+(id==='312'?'.CSBT':id==='40'?'.CNV':'.'+encodeURIComponent('和合本2010 - 神版')),esc(name)+'　↗','primary')
const paras=a=>a.map(p=>'<p>'+esc(p).replace(/\[(\d+)\]/g,(_,n)=>'<sup>'+btn('ref:'+n,'〔'+n+'〕')+'</sup>')+'</p>').join('')
function section(t,s,kind='',i=''){return `<details class="${kind}" open><summary>${i?icon(i):''}${esc(t)}</summary>${s}</details>`}
const prose=([h,...p])=>section(h,paras(p))
function figure([file,alt,type,credit,url,prompt,cc]){
 const src=file.startsWith('https:')?file:'study/'+file
 return `<figure><a href="${src}" target="_blank" rel="noopener"><img decoding="async" referrerpolicy="no-referrer" src="${src}" width="540" height="320" alt="${esc(alt)}"></a><figcaption><b>${esc(type)}</b>${txt(esc(prompt),'')}${link(url,esc(credit))}${cc?link(cc,'授權條款'):''}</figcaption></figure>`
}
function source([s,url,category,pg]){
 let type=category||(/biblehub/.test(url)?'原文工具':/metmuseum|britishmuseum|art\.|museum/.test(url)?'館藏資料':/usccb|hkbs|bible.org|biblegateway/.test(url)?'經文及註釋':/map/.test(url)?'地圖':/thetorah/.test(url)?'研究文章':'參考資料')
 return '<small>'+esc(type)+(pg?' · '+esc(pg):'')+'</small>'+link(url,esc(s)+' ↗')
}
function wordNote([term,pronunciation,gloss,reference,...notes]){
 const hebrew=/[\u0590-\u05ff]/.test(term)
 return '<section class="word">'+
 '<div class="lexeme"><div class="script"><bdi lang="'+(hebrew?'he':'grc')+'" dir="'+(hebrew?'rtl':'ltr')+'">'+esc(term)+'</bdi></div>'+
 '<i class="sound" dir="ltr">'+esc(pronunciation)+'</i></div>'+
 '<div class="sense"><h3>'+esc(gloss)+'</h3><small>'+esc(reference)+'</small></div>'+
 paras(notes)+'</section>'
}
function familyTree([heading,...notes]){
 const branch=(name,relation)=>'<li><b>'+name+'</b><small>'+relation+'</small></li>'
 return section(heading,'<div class="family"><b>塔拉（他拉）</b><ul>'+branch('亞伯蘭','妻子撒萊')+branch('拿鶴','亞伯蘭的兄弟')+branch('哈蘭','兒子羅得')+'</ul></div>'+paras(notes))
}
function translationComparison(l,vbook){
 const [code,abbr]=vbook?[vbook.code,vbook.abbr]:({'詩篇':['PSA','詩'],'雅各書':['JAS','雅'],'馬可福音':['MRK','可']})[l.book]||['GEN','創']
 const refs=l.compareRefs||[l.words[0][3].match(/\d+:\d+/)[0]]
 const prompt=l.compareNote||l.comparePrompt
 const versions=[['中文標準譯本','312'],['和合本修訂版','2625'],['新譯本','40']]
 const links=refs.map(ref=>{
  const path=code+'/'+ref.split(':')[0]
  return (refs.length>1?'<h3 class="gap">'+abbr+' '+ref+'</h3>':'')+
   '<div class="row wrap gap">'+versions.map(([label,id])=>scripture([label,path],id)).join('')+'</div>'
 }).join('')
 return '<details class="compare" open><summary>三譯本對讀 · '+abbr+' '+refs.join('、')+'</summary>'+
  paras([prompt])+txt('連結按章開啟，請讀上方列出的經節。','muted')+links+'</details>'
}
function article(){
 if(!deep(by(selected)))return readingCard(by(selected))
 const l=lesson(selected),isMark=l.book==='馬可福音',isJames=l.book==='雅各書',isPs=isPsalmStudy(l),vbook=volume(l),g=l.guide,intro=g||l.kind==='書卷導論',[song,credit,id,why]=l.song
 let out=`<article><div class="intro row">${icon('reading-cat')}<div class="stretch"><b>${l.name}</b><small>${studyNumber(by(selected))} · ${l.kind}</small></div><small>${icon('clock')} ${l.minutes} 分鐘</small></div><h1>${l.title}</h1>${paras([l.lead])}${l.family?familyTree(l.family):''}`
 if(g&&vbook)out+=section(l.day>365?'讀前經文':'從卷首讀到卷末',l.readings.map((r,i)=>row(scripture(r),btn('versions:'+i,'譯本對照','sm'))).join(''),'soft','books')
 if(g)out+=txt('今天先認識這卷書，文中的經節可留待日後逐段研讀。','soft top')+[g.opening,g.names,g.authorship,g.audience,g.setting].map(prose).join('')+(l.atlas?link(l.atlas[1],'對照地圖 · '+l.atlas[0])+paras([l.atlas[2]]):'')+figure(l.image)+section('全卷閱讀地圖',paras([g.outlineNote])+l.outline.map(([r,b,p])=>'<details open><summary>'+r+'　'+b+'</summary>'+paras([p])+'</details>').join(''))
 else out+=section(intro?'讀前經文':'先讀經文',l.readings.map((r,i)=>row(scripture(r),btn('versions:'+i,'譯本對照','sm'))).join('')+txt('YouVersion · 中文標準譯本，按章開啟。')+paras([l.observe])+(l.trail?'<ol>'+l.trail.map(t=>'<li>'+t+'</li>').join('')+'</ol>':''),'soft','books')+l.sections.map((a,i)=>prose(a)+(i?'':figure(l.image))).join('')
 if(l.mapNotes)out+=prose(l.mapNotes)
 out+=articleGuides(l.id)
 out+=section(g?'從原文認出全書的線索':'原文細讀',l.words.map(wordNote).join('')+(l.comparisons||[]).map(a=>'<div class="soft">'+a.map(([t,s])=>'<p><b>'+esc(t)+'</b>　'+esc(s)+'</p>').join('')+'</div>').join(''),'words','pencil')
 out+=translationComparison(l,vbook)
 if(g)out+=prose(g.themes)+prose(g.cautions)+section('帶着問題出發',paras(g.explore))
 else out+=prose(l.study)+(l.parallel?section('經文對讀',scripture(l.parallel)+paras([l.parallel[2]])):'')
 if(g&&l.parallel)out+=section('經文對讀',scripture(l.parallel)+paras([l.parallel[2]]))
 if(l.recap)out+=prose(l.recap)
 out+=section((intro?'讀前預備':'整合靈修')+' · '+l.devotion[0],paras(l.devotion.slice(1)),'soft','paw')+section('留一點時間默想',paras(l.questions)+btn('edit:'+l.id,icon('journal')+'寫在手帳','btn'))+section(intro?'讀經前的禱告':'回應禱告',paras([l.prayer]),'soft','quiet')+section('今日實踐',paras([l.action]))
 out+=section('回應詩歌',`<h3>${esc(song)}</h3><small>${esc(credit)}</small>${l.day>=366?'<h4 class="gap">聽歌詞，回到經文</h4>':''}${paras([why])}<div id="player">${btn('play','在這裏播放','btn gap')}</div>${link('https://www.youtube.com/watch?v='+id,'前往 YouTube ↗')}`)+section('延伸閱讀',scripture(l.further)+paras([l.further[2]]))+section('註釋與參考資料','<ol class="ref">'+l.sources.map(s=>'<li>'+source(s)+'</li>').join('')+'</ol>')
 if(isPs){
  if(l.day===79&&l.recap)out+=section('回到詩篇第一篇，接着讀馬可福音',entry(psalmItems[0])+entry(all[l.day]))
  out+=btn('psalms','詩篇選讀 · 六組目錄　›','wide gap')
 }
 if(vbook){
  if(g&&vbook.code==='EXO')out+=section('從創世記到出埃及記',entry(by(95))+entry(all[155]))
  if(l.day===365)out+=section('回望第一年',entry(all[0])+entry(all[153])+entry(all[253])+btn('gift:'+legId(24),'查看第一年紀念章　›','wide gap'))
  out+=btn(vbook.slug,vbook.name+' · 全卷目錄'+'　›','wide gap')
 }
 if(isJames){
  if(g)out+=section('這十一日的前後',txt('第 118 日回顧雅各的經歷，第 130 日回到約瑟與哥哥們的故事。')+entry(by(70))+entry(by(71)))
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
 modal('我的進度',`${btn('bag','我的郵票與護照　'+albumCount()+' / 66 卷','btn wide gap')}<div class="soft stack top"><h2>創世記　${count()} / 95 篇</h2><p>創世記經文　${(gen/50*100).toFixed(2)}%</p><h2>馬可福音　${markDone()} / 41 篇</h2><p>馬可福音經文　${(mrk/16*100).toFixed(2)}%</p><h2>詩篇選讀　${psalmDone()} / 48 篇</h2><p>全卷詩篇經文　${(ps/150*100).toFixed(2)}%</p><h2>雅各書　${jamesDone()} / 11 篇</h2><p>雅各書經文　${(jas/5*100).toFixed(2)}%</p>${vols.map(v=>'<h2>'+v.name+'　'+volProgress(v)+' 篇</h2>').join('')}<p>全程　${totalDone()} / 1,460 日</p><p>全本經文進度　${(part/1189*100).toFixed(3)}%</p></div>${txt('每章按已讀經節比例計算。導論、專題、整合及總結只計入篇數。','muted gap')}${btn('route:0','查看四年全程','primary wide')}`)
}
const prompts=['今日經文有甚麼發現？','有甚麼值得繼續思考？','我的禱告','自由筆記']
const hasNote=n=>state.notes[n]?.lines.some(s=>s.trim())
function journal(){
 return title('journal','我的手帳')+tabs('notesTab',['讀經筆記','收藏','閱讀紀錄'],notetab)+btn('edit:'+focus().id,icon('pencil')+'Day '+pad(focus().day)+' · 寫筆記','primary wide')+'<input id="qnotes" type="search" class="top" aria-label="搜尋手帳" placeholder="搜尋篇名、經文或筆記"><div id="entries">'+entries('')+'</div>'+pair(btn('export','匯出筆記','btn'),btn('print','列印筆記','btn'))
}
const noteText=n=>(state.notes[n]?.lines||[]).map((s,i)=>s.trim()?prompts[i]+'\n'+s:'').filter(Boolean).join('\n\n')
function entries(q){
 let ls=all.filter(l=>([hasNote(l.id),state.stars[l.id],done(l.id)||state.history.includes(l.id)][notetab])&&[l.name,l.title,noteText(l.id)].join('').toLowerCase().includes(q.toLowerCase())).sort((a,b)=>notetab===2?(state.history.indexOf(a.id)<0?999:state.history.indexOf(a.id))-(state.history.indexOf(b.id)<0?999:state.history.indexOf(b.id)):(state.notes[b.id]?.time||0)-(state.notes[a.id]?.time||0))
 return ls.map(l=>`<section class="paper note">${row('<small>Day '+pad(l.day)+'　'+l.name+'</small>',btn('star:'+l.id,bookmark(l.id)))}<h3>${l.title}</h3>${notetab===0?txt(esc(noteText(l.id)),'notes'):txt(done(l.id)?'完成於 '+state.done[l.id]:'未完成')}${pair(btn('read:'+l.id,'研讀文章','btn'),btn('edit:'+l.id,hasNote(l.id)?'編輯筆記':'寫筆記','btn'))}</section>`).join('')||'<div class="soft gap center">'+icon('quiet')+txt(q?'沒有相符記錄。':['從研讀頁右上角的鉛筆，寫下第一則筆記。','按研讀頁右上角的書籤收藏篇章。','閱讀後可在這裏重溫。'][notetab])+'</div>'
}
let noteId=0
function edit(n){
 noteId=n
 modal('Day '+pad(dayOf(n))+' · '+by(n).name,txt(by(n).title,'gap')+tabs('write',['引導式筆記','自由筆記'],state.notes[n]?.mode||0)+prompts.map((p,i)=>`<label class="prompt" ${(state.notes[n]?.mode===1)!==(i===3)?'hidden':''}>${p}<textarea rows="3" data-note="${i}" placeholder="寫下來…">${esc(state.notes[n]?.lines[i])}</textarea></label>`).join('')+`<p class="muted" id="saved">自動儲存在這部裝置</p>${pair(btn('save','儲存筆記','primary'),btn('notes','查看手帳','btn'))}`)
}
function persistNote(){
 let prev=state.notes[noteId],lines=$$('.prompt textarea').map(e=>e.value)
 state.notes[noteId]={lines,time:Date.now(),mode:+$('.prompt').hidden}
 let ok=save();$('#saved').textContent=ok?'✓ 已儲存於本機':'儲存失敗，請複製筆記後再離開。';return ok
}
dialog.addEventListener('close',()=>{if(page==='notes'&&$('#entries'))$('#entries').innerHTML=entries($('#qnotes').value)})
function download(filename,s,type='text/plain'){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:type+';charset=utf-8'}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function notebook(){return '我的讀經手帳\n\n'+all.filter(l=>hasNote(l.id)).map(l=>'Day '+l.day+'　'+l.name+'　'+l.title+'\n\n'+noteText(l.id)).join('\n\n──────────\n\n')}

// Unlock rules are independent of reading order and earlier chapters.
const rewards=[
 ['星光印章',5,'star','讀到第四日，記下光體與時節的關係。'],
 ['庭園模型',8,'tree','細看樹蔭和水池的佈局。模型來自埃及，只供對照。'],
 ['園丁旅伴','u1','garden','樹苗與綠色領巾呼應修理、看守園子的工作。',8],
 ['洪水泥版',19,'tablet','跨文化閱讀時，先分辨兩個故事各自關注甚麼。'],
 ['巴比倫磚牆',26,'village','後世城牆的記錄可供比較建城技術，不能用來認定塔的位置。'],
 ['旅人貓咪','u3','travel','帳棚和行囊標示旅途中的停留與遷移。',30],
 ['宴飲印章',33,'seal','觀察印章上的人物與器物，回看故事中人物如何交往。'],
 ['蛙形砝碼',47,'frog','觀察砝碼的造型，想想買地時如何量出銀子的重量。'],
 ['牧羊旅伴','u5','shepherd','牧杖和羊群呼應雅各看守牲畜的歲月。',60],
 ['糧倉模型',76,'village','留意量穀、搬運與記錄，觀察不同的分工。'],
 ['糧倉書記','u7','scribe','書寫板代表記錄糧食的工作。',76],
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
 ['帳棚與星空','彼得為何不能接受耶穌將要受苦？把這個問題留到第 80 日。重讀創 11:26–27，接回他拉一家。上帝呼召一個人離開家鄉，為何又提到地上萬族？','創世記 11:27–25:18'],
 ['溪邊的歌','從曠野裏呼喊的孩子，讀到溪水旁的樹。把亞伯拉罕看過的星空帶進詩篇第八篇，這一次，仰望的人問了甚麼？','詩篇 1、2、8、19、29、33、104'],
 ['山上的聲音','重看第 48 日彼得的回答，再想起詩篇第二篇的兒子和第二十九篇的聲音。山上的門徒受吩咐要聽誰？走到十字架下，又是誰認出他？','馬可福音 9–16'],
 ['渡口重逢','耶穌曾問門徒在路上爭論甚麼。帶着他們爭論誰為大的問題，回到以撒家爭長幼的兄弟。創 25:9 的兩兄弟一起埋葬父親。到創 35:29，同一件事落在誰身上？','創世記 25:19–36:43'],
 ['聽見與行動','以撒和利百加各自偏愛一個兒子。約瑟還沒開口講夢，先讀雅各書，看看兩個穿着不同的人走進聚會時，誰可以選座位，誰只能站着。','雅各書 1–5'],
 ['糧倉與家人','帶着雅各書對舌頭的提醒，先看創 37:4，再聽約瑟講夢。到創 50:21，誰開口安慰人，又答應供養誰？','創世記 37:1–50:26'],
 ['天地、萬族與一家人','創世記以天地開始，以留在埃及的棺木作結。回望這八段，哪一次重讀，令你對一個人改了看法？把約瑟的囑咐帶到出埃及記，再聽一次雅各眾子的名字。','Day 1–154']
]
const legBase=79,legLists=route.segments.slice(0,8).map(s=>all.slice(s.start-1,s.end)).concat([all.slice(0,154)])
rewards.push(...canon.slice(1).map(b=>[b,'book','book','']),
 ...firstLegs.map(([name,note],i)=>[name,legLists[i].map(l=>l.id),'leg',note]),
 ['湖畔旅伴',markItems.slice(0,7).map(l=>l.id),'lake','藍色領巾配上漁網。再看西門和安得烈放下的是甚麼，雅各和約翰離開時還有誰留在船上。',10031],
 ['詩歌旅伴',[10073,10074],'singer','嫩綠領巾讓人想起溪邊的樹。試把詩篇第一篇開頭和第二篇結尾的「有福」連起來讀。',10073],
 ['送信旅伴',jamesItems.slice(0,3).map(l=>l.id),'letter','紅領巾和一封信。讀雅各書的上款時，想想這封信要去到哪些散居各地的人手裏。',10119],
 ['麻繩漁網',10031,'net','留意網眼和繩結。捕魚以外，誰要花時間整理這張網？'],
 ['香膏瓶',10092,'jar','這件小玻璃瓶讓人想像香料怎樣盛載。馬可記下的女人拿着玉瓶，她做了甚麼令旁觀者不滿？'],
 ['弓形豎琴',10078,'harp','沿着弧形木架找琴弦的位置。埃及館藏供比較形制，詩篇第三十三篇提到哪些樂器？'],
 ['銀鏡',10121,'mirror','看過鏡子，轉身便忘記。雅各如何用一個日常動作，說明聽道與行道的距離？'])
// Keep the first 95 rewards at their original indexes, including the Day 154 milestone.
const legId=k=>k<9?k+legBase:k<16?k+86:k+94
const legIndex=i=>i<95?i-legBase:i<110?i-86:i-94
const journeyNotes=[
 ['海邊的歌','百姓從磚窯走到海邊，才唱完又要找水。接下來七天，聽失眠的人、父母和會眾怎樣重述這條路。'],
 ['海中腳蹤','同一段歷史，詩人有時追問、有時認罪、有時一再唱出慈愛。帶着這些聲音回到曠野，看看今天的食物從哪裏來。'],
 ['西奈山下','百姓在山下答應聽從，摩西走進雲裏。先翻到希伯來書，聽見聲音的人怎樣回應？'],
 ['幔內的錨','講員說到先行者進入幔內。回到出埃及記，沿着會幕的路走一次，看看這道幔子隔開甚麼。'],
 ['雲彩停留','上帝的榮光充滿會幕，摩西不能進去。利未記開首，從會幕傳出一聲呼喚。'],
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
function unlock(){
 const newItems=[]
 units.forEach((u,i)=>{if(!state.medals.includes(i)&&unit(i).every(l=>done(l.id)))state.medals.push(i)})
 rewards.forEach((r,i)=>{
  const ids=needed(r)
  if(!ids.length||!ids.every(done))return
  if(!got(i)){state.prizes.push(i);newItems.push(i)}
  if(!dateOf(i))state.collected[i]=ids.map(n=>state.done[n]).sort().at(-1)
 })
 return newItems
}
function postage(b){
 const j=featured.indexOf(b),k=j<0?others.indexOf(b):j,size=j<0?4:2
 const sheet=j<0?'cats'+Math.floor(k/16):'companions'
 const pos=p=>100*p/(size-1)+'%'
 return '<span class="ticket '+(got(bookId(b))?'inked':'waiting')+'"><span class="portrait" style="background-image:url('+sheet+'.webp);background-size:'+size*100+'%;background-position:'+pos(k%size)+' '+pos(Math.floor(k/size)%size)+'"></span><span class="caption">'+b+'</span></span>'
}
const colors=['#96512d','#286879','#487342','#9d3f43','#624886']
function seal(name,top,bottom,color){
 const w=name.length
 return '<svg class="postmark" viewBox="0 0 148 134" aria-hidden="true" style="color:'+color+'"><g transform="rotate(-9 74 67)" text-anchor="middle" font-weight="750" fill="currentColor"><g stroke="currentColor" fill="none"><circle cx="74" cy="67" r="62" stroke-width="3"/><circle cx="74" cy="67" r="57" stroke-dasharray="5 2" stroke-width="1.5"/><path d="M19 54H129M19 80H129" stroke-width="2"/></g><g transform="translate(74 27)"><ellipse cy="5" rx="7" ry="4"/><circle cx="-8" r="2.6"/><circle cx="8" r="2.6"/><circle cx="-3" cy="-4" r="2.6"/><circle cx="3" cy="-4" r="2.6"/></g><text x="74" y="48" font-size="12">'+top+'</text><text x="74" y="74" font-size="'+Math.min(19,107/w)+'">'+name+'</text><text x="74" y="99" font-size="13">'+bottom+'</text><path d="M51 107H97" stroke="currentColor" stroke-width="2"/></g></svg>'
}
function bookSeal(b){
 const i=bookId(b),j=canon.indexOf(b)
 return seal(b,'全卷 · '+pad(j+1),got(i)?esc(dateOf(i)||'已收藏'):'待蓋章',got(i)?colors[(featured.includes(b)?featured.indexOf(b):j)%5]:'#887f73')
}
function legSeal(k){
 const i=legId(k)
 return seal(firstLegs[k][0],k===24?'365 日紀念':k===8?'154 日紀念':'旅程 · '+pad(k>24?k-1:k>8?k:k+1),got(i)?esc(dateOf(i)||'已收藏'):'待蓋章',got(i)?colors[k%5]:'#887f73')
}
function stampPair(b){return '<div class="stampPair">'+postage(b)+bookSeal(b)+'</div>'}
function stampPage(b){
 const i=bookId(b),r=rewards[i],ids=needed(r),left=missing(r),j=featured.indexOf(b)
 modal(b+' · 旅行護照',stampPair(b)+txt(got(i)?'已收藏　'+esc(dateOf(i)):'主讀經文　'+(ids.length-left.length)+' / '+ids.length+' 段','center accent gap')+
 (j<0?'':txt(scenes[j],'gap'))+(b==='詩篇'?txt('第 73–79 日可得「溪邊的歌」紀念章，第 174–180 日可得「海中腳蹤」紀念章，另有第 285–290 日「晨光之歌」及第 323–328 日「腳前的燈」。詩篇全卷共 150 篇，分為 127 段主讀經文。讀齊後可獲全卷郵票和護照章。','soft top')+btn('gift:82','查看七日紀念章','btn wide gap'):'')+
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
 (k===24?btn('edit:10365','寫下第一年回顧','btn wide top')+firstLegs.slice(0,24).map(([name],j)=>btn('gift:'+legId(j),name,'line wide')).join(''):k===8?btn('edit:95','寫下旅程回顧','btn wide top')+firstLegs.slice(0,8).map(([name],j)=>btn('gift:'+(legBase+j),name,'line wide')).join(''):ls.map(l=>entry(l)+(hasNote(l.id)?txt(esc(noteText(l.id)),'notes soft'):'')).join('')))
}
const use=(n,x,y,s=1)=>`<use href="#${n}" transform="translate(${x} ${y}) scale(${s})"/>`
const picture=s=>`<svg viewBox="0 0 140 108" class="art" aria-hidden="true">${s}</svg>`
const palDescriptions={
 "guide": "攤開地圖的三色貓",
 "garden": "戴草帽、捧着小樹苗的橘貓",
 "travel": "背着行囊和睡墊的暹羅貓",
 "shepherd": "拿着牧杖、摟着小羊的灰虎斑貓",
 "scribe": "在木板上記錄糧食的黑白貓",
 "lake": "在小船上守着漁網的橘白貓",
 "singer": "閉上眼睛彈琴唱歌的長毛貓",
 "letter": "帶着封蠟信件奔跑的銀虎斑貓",
 "trailcat": "戴着頭巾、坐在草鞋旁的三色貓"
}
const palArt=(kind,locked=false)=>'<img class="art pal pal-'+kind+(locked?' pal-locked':'')+'" src="pals/'+kind+'.webp" width="400" height="400" alt="'+palDescriptions[kind]+'">'
function drawGift(i){
 const [t,rule,kind]=rewards[i],styles='stroke="#433329" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"'
 if(rewards[i][4])return palArt(kind,!got(i))
 if(kind==='sky')return '<div class="starlit">'+palArt('guide')+'</div>'
 if(kind==='book')return stampPair(t)
 if(kind==='leg')return legSeal(legIndex(i))
 const motifs={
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
 if(motifs[kind])return picture('<g '+styles+'>'+motifs[kind]+'</g>')
 let shapes={star:`<path ${styles} fill="#f7c64b" d="M70 10L84 39L116 44L92 66L98 97L70 82L42 97L48 66L24 44L56 39Z"/>`,tablet:`<g transform="rotate(-8 70 55)" ${styles}><rect x="40" y="13" width="60" height="84" rx="11" fill="#dca271"/><path d="M50 32h35M50 44h42M50 56h37M50 68h42M50 80h28"/></g>`,frog:`<g fill="#89a46e" ${styles}><ellipse cx="70" cy="64" rx="40" ry="25"/><circle cx="50" cy="39" r="14"/><circle cx="90" cy="39" r="14"/><path d="M50 39h1M90 39h1M56 60Q70 74 84 60" fill="none"/></g>`,seal:`<g ${styles} fill="#afbbad"><rect x="45" y="23" width="50" height="68" rx="10"/><ellipse cx="70" cy="24" rx="25" ry="8"/><path d="M45 43L70 66L95 43M45 60L70 83L95 60" fill="none"/></g>`}
 return picture(shapes[kind]||use(kind,70,94,1.65))
}
function nextGift(){
 const l=focus(),visible=rewards.map((r,i)=>i).filter(i=>!got(i)&&rewards[i][1]!=='secret')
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
 ['樹苗',[10],10,'創世記 2:8–15','GEN/2','誰先動手栽種？','上帝先栽種園子，讓樹從地裏長出來，才把人安置在園中耕作、看守。樹苗讓人想起照料一個已經有生命的地方，要做些甚麼。','看看埃及庭園模型，果樹圍着池水生長。再讀第 10 節，園中的河水向哪裏流去？'],
 ['皮衣',[12,14],-2,'創世記 3:20–24','GEN/3','葉裙和皮衣，誰替誰穿上？','創 3:7 說兩個人把無花果樹葉編在一起，為自己遮身。到 3:21，做衣服和替他們穿上的都是上帝。這一節交代了皮料，沒有描述剪裁或染色。','對照下圖的亞麻衣，一幅布對摺後縫合兩側，留出臂孔。創世記提到的皮衣用料不同。回到故事裏，穿衣和離開園子，哪一件先發生？']
 ],
 travel:[
 ['帳棚',[30],30,'創世記 12:4–9','GEN/12','帳棚拆走後，甚麼留了下來？','帳棚可拆卸，讓家戶換地方停留。第 8 節把支搭帳棚和築壇寫在一起。亞伯蘭再度起行時，讀者仍能按伯特利與艾之間的位置找到這一站。','創 13:3–4 寫他沿原路回來。敘述者用哪兩樣東西讓你認出舊地？'],
 ['行囊',[30,31],30,'創世記 12:4–5','GEN/12','一個家怎樣上路？','古亞述的商人曾以驢隊長途運送錫和紡織品，也用泥版跟遠方家人通信。創世記寫亞伯蘭帶着家人、財物和在哈蘭所得的人同行，沒有列出貨物或牲畜的清單。','把鏡頭從一個背包拉遠。這一行人裏，誰有名字？誰只被一筆帶過？']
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
 ['漁網',[10031],10031,'馬可福音 1:16–20','MRK/1','同一聲呼召，打斷了哪兩種工作？','西門和安得烈正把網撒在海裏，雅各和約翰則在船上整理漁網。網線若斷了，收網時就會漏魚。維修也是捕魚的一部分。','兩對兄弟各自留下甚麼？第二艘船還有父親和僱工，這一筆讓你看見怎樣的家業？'],
 ['駱駝毛衣與皮帶',[10030],-2,'馬可福音 1:6–7','MRK/1','讀者憑衣着認得誰？','馬可寫約翰穿駱駝毛衣，腰束皮帶。王下 1:7–8 裏，王聽完使者形容那人的外貌與皮帶，就認出以利亞。兩段放在一起，約翰的裝束也成了敘事線索。','下圖這件上衣用亞麻織成，與約翰的衣料不同。馬可沒有形容衣服的顏色，卻特意提到毛料和皮帶。你讀王下 1:8 時認出哪個細節？'],
 ['鞋和內衣',[10041],-3,'馬可福音 6:7–11','MRK/6','可以穿鞋，為何不多帶一件衣服？','十二人兩個兩個出發，可以拿杖、穿鞋，卻不可帶餅、行囊、腰帶裏的錢或兩件內衣。手上的杖與腳上的鞋幫助他們走路，食宿卻牽涉沿途肯接待他們的人。','下圖的皮鞋在埃及一座兒童墓中出土，皮革染紅，鞋底上面還刻着幾何紋。這可供比較鞋的構造，門徒穿的款式則無從確定。讀第 10–11 節，兩種不同的接待會怎樣改變行程？']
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
 star:[['星光印章',[5],5,'創世記 1:14–19','GEN/1','陽光也能刻在印章上嗎？','古巴比倫印紋裏有一位手持鋸子的神明，館方據此辨認出太陽神沙瑪什。創世記稱兩個發光體為大的光和小的光，把焦點放在上帝交給它們的工作。','一邊找印紋裏的鋸，一邊數數第 14–18 節提到光體的哪些用途。']],
 tree:[['庭園模型',[8,10],8,'創世記 2:8–10','GEN/2','小小的模型也能盛水嗎？','這座埃及庭園模型的池底襯了銅，館方推測可以注水。樹幹和樹枝上還做了細小的紅果子。站到門廊的位置想像一下，眼前會先看見甚麼？','創世記說有河流出來滋潤園子。模型來自埃及墓葬，可幫助想像樹和水的距離，不能用來定位伊甸園。']],
 tablet:[['洪水泥版',[19],19,'創世記 6:5–13','GEN/6','把泥版翻過來，洪水的故事走到哪裏？','這塊巴比倫泥版正面寫到地上的喧鬧，背面已到了眾神應許不再降洪水的結尾。一件可以拿在手上的物件，讓人看見另一個群體怎樣講述洪水。','創 6:11–13 重複哪個詞來形容大地？兩個故事怎樣解釋洪水的起因？']],
 seal:[['宴飲印章',[33],33,'創世記 14:17–20','GEN/14','為何一枚小印章能印出長長一幅畫？','圓筒表面刻上圖案，沿濕泥滾一圈，整幅畫便展開了。古人可用它在封口的泥塊上留下記號，也可在交易泥版上表明身分。','上層的兩人用長管從同一器皿飲用。回到創 14:18，誰帶來餅和酒？這枚印章呈現另一場宴飲。']],
 frog:[['蛙形砝碼',[47],47,'創世記 23:14–18','GEN/23','一隻青蛙有幾重？','這隻石蛙的喉下刻了四行文字，記下它重十米那和持有人的名字。按館方估計每米那約半公斤，這隻蛙便重約五公斤。它是用來跟貨物或金屬比較重量的砝碼。','第 16 節說亞伯拉罕把銀子稱給以弗崙。試想想，雙方先要同意用哪一套重量標準？經文用舍客勒，與這件砝碼的單位有別。']],
 coffin:[['木棺',[94,95],94,'創世記 50:24–26','GEN/50','眼睛畫在木棺哪一邊？','瓦赫的木棺塗上黃色，棺蓋和箱身上緣寫有供奉文字，靠頭部的左側畫了一雙眼睛。這是埃及中王國的葬具，主人姓名可考。','約瑟的棺木外貌沒有在經文中留下記錄。創世記最後特別寫明的地點，跟他臨終前的囑咐有何關係？']],
 net:[['麻繩漁網',[10031],10031,'馬可福音 1:16–20','MRK/1','網眼太大或太小，會有甚麼分別？','這件埃及出土的漁網用亞麻繩製成。沿着一條繩追到交接的位置，便會看見一個個重複的網眼。只要其中幾個結鬆開，留下的缺口就會比原來大。','回到加利利海邊，哪一對兄弟在補網？埃及實物只供比較編織方法，不能確定他們當天用的網目大小。']],
 jar:[['香膏瓶',[10092],10092,'馬可福音 14:3–9','MRK/14','怎樣拿起一個只有八厘米高的瓶子？','這件羅馬玻璃小瓶高約 8.1 厘米，瓶身帶紅紫色，兩隻把手從肩部接到細長的瓶頸。馬可寫那女人打破的是盛着哪噠香膏的玉瓶，兩者材質不同。','試用手指比出瓶子的高度。席間的人估算了甚麼的價值？耶穌怎樣解釋她此時做的事？']],
 harp:[['弓形豎琴',[10078],10078,'詩篇 33:2–3','PSA/33','只剩木架，怎樣想像琴聲？','這件埃及弓形豎琴的共鳴箱原來覆着獸皮。撥弦時，共鳴箱隨着振動，讓琴聲傳開。今天看到的木製部分，只是當日樂器的一部分。','詩人提到十弦樂器。試找出木架的弧線，再想想單憑弦數能否確定一件樂器的外形。']],
 mirror:[['銀鏡',[10121],10121,'雅各書 1:22–25','JAS/1','鏡子正面照見人，背面也認得主人？','這面羅馬銀鏡正面微凸，經過仔細拋光就能映出面容。翻到背面，還刻有重量和主人的名字 Iris。雅各的比喻沒有指明鏡子的材質。','在鏡前的人確實看見了自己。把「看見、走開、忘記」和第 25 節的動作逐一比較，分別在哪一步出現？']],
 wall:[['巴比倫磚牆',[26],26,'創世記 11:1–9','GEN/11','磚牆的用料，為何記在圓柱上？','尼布甲尼撒二世紀念巴比倫外城牆工程的銘文，提到瀝青和燒磚，還以高山形容牆頂。下圖是記敘工程的泥圓柱。這份材料不能指認巴別塔的位置。','創 11:3–4 先寫工人怎樣做磚，再寫他們想留下甚麼。從建材到建城的理由，話題怎樣轉變？']],
 granary:[['糧倉模型',[76,77],76,'創世記 41:33–36','GEN/41','運糧的人多，還是量度和記帳的人多？','模型把儲糧和核算分在兩個區域。六個人搬運糧袋，負責量度和核算的卻有九人。把糧收進來以後，仍要知道每一批有多少，才可以安排日後分配。','找出哪裏堆糧、哪裏登記。若把第 35–36 節的建議化成一天的工作，需要安排誰站在哪裏？']]
}

const exhibits={
 "5": [
  "327455/687569",
  "古巴比倫圓筒印章與現代滾印"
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
  "古埃及出土的麻繩漁網｜羅馬時期，或為公元一世紀"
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
 scribe:'青色領巾讓你認出小書記。木板參考糧倉模型，羽毛筆是插畫中的想像。細麻衣和印戒是經文中約瑟的裝束。',
 lake:'藍領巾和漁網代表湖邊生活。駱駝毛衣屬於施洗約翰，輕裝上路的吩咐則給十二門徒。',
 singer:'綠領巾取色自溪邊的葉子。旅伴手上的琴把詩篇第一篇和第三十三篇連在一起。',
 letter:'紅領巾和封蠟信封是送信的插畫符號。雅各書沒有描寫送信人的衣着，信中的戒指和華服屬於聚會的來客。'
}
function notesFor(i){
 // The two older models share a drawing, but point to different museum records.
 return fieldNotes[i===4?'wall':i===9?'granary':rewards[i]?.[2]]
}
rewards.push(...[["曠野旅伴",[10157,10158,10169],"trailcat","比較出 12:11，那一夜眾人吃飯反而要穿上鞋。兩次指示要人準備迎接甚麼？",10158],["蒲草箱",[10157],"basket2","把創 6:14 和出 2:3 並讀，兩個容器都經過甚麼處理？"],["木磚模",[10156,10160],"mould","法老抽走了哪一道工序的供應？每天交磚的數目有沒有變？"],["米利暗的手鼓",[10171],"timbrel","一人發起，眾人應答。試把詩 136 的重複句交給另一組人朗讀。"],["約櫃",[10208,10220],"ark","讀出 37:1–9 的製作記錄，再讀出 40:20–21。誰把甚麼放進去？幔子最後遮住甚麼？"],["以弗得",[10211,10222],"ephod","再看出 39:3，工匠怎樣令金可以和線一同編織？"],["會幕的幔子",[10209,10223],"veil","在利 16:2 和來 10:19–22 各圈出一次進入的主語。誰可以走近？"],["素祭的細麵",[10225],"meal","重讀利 6:14–18，留意剩下的部分由誰、在甚麼地方吃。"]])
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
firstLegs.push(['第一年同行','由創造的第一天到示劍的立約。重讀一篇最想留下的手帳，為下一年寫一個問題。','第一年'])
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
Object.assign(fieldNotes,{"trailcat":[["草編鞋",[10158,10169],"study158","出埃及記 3:1–6","EXO/3","為甚麼要在荒野脫鞋？","古埃及的草鞋可以用紙莎草編製，鞋底和鞋帶的粗幼各有不同。摩西在何烈山被吩咐脫鞋，理由是他所站的地方是聖地。經文沒有交代他那雙鞋的用料。","比較出 12:11，那一夜眾人吃飯反而要穿上鞋。兩次指示要人準備迎接甚麼？"],["馱架",[10169],"study169","出埃及記 13:13–19","EXO/13","泥驢背上的短枝有甚麼作用？","模型用幾根小枝支撐驢背兩旁的馱物，讓人看見負重時要顧及平衡。以色列人要為頭生的驢預備代贖的羊。把驢放回運送物資的生活裏，才看得出這條吩咐有多少分量。","經文還提到摩西帶走的一份行李。作者有沒有說明用甚麼運送？"]],"basket2":[["蒲草箱",[10157],"study157","出埃及記 2:1–10","EXO/2","編好的箱子為甚麼還要抹上塗料？","編織物有縫隙。摩西的母親取來蒲草箱，又抹上防水的材料，放在河邊蘆葦間。館藏是一個放小物件的小籃，只供觀察植物纖維的編法。","把創 6:14 和出 2:3 並讀，兩個容器都經過甚麼處理？"]],"mould":[["木磚模",[10156,10160],"study160","出埃及記 5:6–14","EXO/5","同一個木框可以做多少塊磚？","木框讓工人把濕泥壓出相若的尺寸，移開框便能再用。這件來自埃及神廟地基的埋藏物，讓我們想像模具的形制。製磚還涉及備料、搬運和晾乾。","法老抽走了哪一道工序的供應？每天交磚的數目有沒有變？"]],"timbrel":[["手鼓",[10171,10180],"study171","出埃及記 15:19–21","EXO/15","手鼓一定是圓的嗎？","這幅埃及圖像有人拿着長方形的鼓。框鼓有不同形狀，經文沒有給米利暗的鼓標上尺寸和輪廓，卻記下她怎樣拿起鼓、領人起舞。","一人發起，眾人應答。試把詩 136 的重複句交給另一組人朗讀。"]],"ark":[["約櫃",[10208,10209,10220,10223,10239,10244],"study208","出埃及記 25:10–22","EXO/25","約櫃的槓為甚麼一直留在環裏？","櫃用金合歡木製成，內外包金，四個金環穿上包金的木槓，用來抬櫃。上主吩咐槓要留在環內，櫃中安放法版。上方有施恩座，兩端的基路伯展翅遮掩。經文把上主與摩西說話的位置指向兩個基路伯中間。","讀出 37:1–9 的製作記錄，再讀出 40:20–21。誰把甚麼放進去？幔子最後遮住甚麼？"]],"ephod":[["以弗得",[10211,10222,10231],"study211","出埃及記 28:6–14","EXO/28","肩帶上兩塊石頭刻了誰的名字？","以弗得是祭司穿戴的衣物。這裏的一件用金線、藍紫朱紅線和細麻織成，有兩條肩帶和織帶。兩塊寶石各刻六個名字。亞倫進到上主面前，肩上就帶着以色列眾子的名字。","再看出 39:3，工匠怎樣令金可以和線一同編織？"],["決斷的胸牌",[10211,10222,10231],"study211","出埃及記 28:15–30","EXO/28","兩肩已經有名字，心口還有甚麼？","胸牌和以弗得是兩件相連的物件。胸牌疊成方形，四行寶石，每行三塊，各有支派名字。金環和藍細帶使胸牌貼着以弗得。烏陵和土明另放在胸牌內，經文沒有留下完整的操作說明。","從第 12、29、30 節找出「肩上」與「心上」，每次亞倫帶到上主面前的是甚麼？"]],"veil":[["會幕的幔子",[10209,10223,10239,10244,10247,10254],"study209","出埃及記 26:31–37","EXO/26","入口的簾子和裏面的幔子有何不同？","兩者都用彩線和細麻。裏面的幔子繡有基路伯，掛在四根柱子上，隔開聖所和至聖所。帳幕入口的簾子則用五根柱子支撐。讀到祭司進出，要先認清他走過哪一重。","在利 16:2 和來 10:19–22 各圈出一次進入的主語。誰可以走近？"]],"meal":[["細麵與油",[10225,10229],"study168","利未記 2:1–10","LEV/2","不上祭壇的那一份去了哪裏？","細麵可以加油和乳香，另有烤、煎等做法。祭司取出作記念的部分燒在壇上，所餘的歸亞倫和他的子孫。埃及工場模型可用來分辨製餅的工序，不能用來重建以色列的祭禮。","重讀利 6:14–18，留意剩下的部分由誰、在甚麼地方吃。"]]})
Object.assign(exhibits,{"study158":["https://collectionapi.metmuseum.org/api/collection/v1/iiif/555893/1746778/main-image","紙莎草涼鞋｜埃及，約公元前 1580–1479 年","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/555893"],"study169":["https://collectionapi.metmuseum.org/api/collection/v1/iiif/544787/2188149/main-image","馱物的驢｜埃及，約公元前 1640–1450 年","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/544787"],"study157":["https://collectionapi.metmuseum.org/api/collection/v1/iiif/552485/1229286/main-image","有蓋小籃｜埃及後期，約公元前 712–525 年","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/552485"],"study160":["https://collectionapi.metmuseum.org/api/collection/v1/iiif/547576/1224776/main-image","木製磚模｜埃及新王國，約公元前 1473–1458 年","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/547576"],"study171":["https://collectionapi.metmuseum.org/api/collection/v1/iiif/549205/2474642/main-image","樂器與舞者浮雕｜埃及新王國，約公元前 1347–1330 年","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/549205"],"study208":["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Ark_des_Verbonds_L%27Arche_de_l%27Alliance_dans_le_S._des_Saints_%28titel_op_object%29%2C_RP-P-1896-A-19368-2379.jpg/960px-Ark_des_Verbonds_L%27Arche_de_l%27Alliance_dans_le_S._des_Saints_%28titel_op_object%29%2C_RP-P-1896-A-19368-2379.jpg","至聖所內的約櫃｜Jan Luyken，1705 年，版畫","Rijksmuseum · 公有領域 · Wikimedia Commons","https://commons.wikimedia.org/wiki/File%3AArk_des_Verbonds_L%27Arche_de_l%27Alliance_dans_le_S._des_Saints_%28titel_op_object%29%2C_RP-P-1896-A-19368-2379.jpg"],"study211":["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/A%C3%A4ron_draagt_het_priestergewaad_%28efod%29%2C_RP-P-OB-44.899.jpg/960px-A%C3%A4ron_draagt_het_priestergewaad_%28efod%29%2C_RP-P-OB-44.899.jpg","亞倫穿上以弗得｜Jan Luyken，1700 年，蝕刻版畫","Rijksmuseum · 公有領域 · 館藏原頁","https://www.rijksmuseum.nl/en/collection/object/Aaron-draagt-het-priestergewaad-efod--a9cc8cff224f8604011995c12986aacf"],"study209":["https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Bouw_van_de_tabernakel_Le_dehors_du_Tabernacle_%28titel_op_object%29%2C_RP-P-1896-A-19368-2389.jpg/1280px-Bouw_van_de_tabernakel_Le_dehors_du_Tabernacle_%28titel_op_object%29%2C_RP-P-1896-A-19368-2389.jpg","搭建會幕｜Jan Luyken，1705 年，版畫","Rijksmuseum · 公有領域 · Wikimedia Commons","https://commons.wikimedia.org/wiki/File%3ABouw_van_de_tabernakel_Le_dehors_du_Tabernacle_%28titel_op_object%29%2C_RP-P-1896-A-19368-2389.jpg"],"study168":["https://collectionapi.metmuseum.org/api/collection/v1/iiif/555953/1178671/main-image","食物工場模型｜埃及中王國，約公元前 2030–1640 年","The Met · 公有領域 · 館藏原頁","https://www.metmuseum.org/art/collection/search/555953"]})
Object.assign(costumes,{trailcat:'頭巾和領巾是想像中的旅裝。放在地上的草鞋，提醒人記住摩西在何烈山脫鞋的時刻。',ark:'約櫃小圖簡化了雙翼和抬槓。館藏作品是後世藝術家的想像，實物樣貌未能由畫作確定。',ephod:'圖中可見肩帶與胸牌。後世版畫是按經文繪製的想像圖，顏色和剪裁只供參考。',veil:'手帳小圖只示意幔子所在的位置。後世繪畫供比較經文，細節可有不同。'})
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
 const list=topicsByLesson.get(id)
 if(!list)return ''
 return '<aside class="lesson-guides"><b>'+icon('books')+'研讀小知識</b><div class="piece-list">'+list.map(([i,j,t])=>btn(asGuide(i,j),t,'pill')).join('')+'</div></aside>'
}
function knowledge(i,j=0){
 const r=rewards[i],cards=notesFor(i)
 if(!cards?.[j])return
 const [part,ids,key,passage,code,question,body,ask]=cards[j]
 const [path,label]=exhibits[key],obj='https://www.metmuseum.org/art/collection/search/'+path.split('/')[0]
 const file='https://collectionapi.metmuseum.org/api/collection/v1/iiif/'+path+'/main-image'
 const design=costumes[r[2]]||'小圖為手帳插畫。館藏照片來自紐約大都會藝術博物館，供比較實物。'
 const pieces=cards.length>1?'<div role="group" aria-label="逐件查看" class="piece-list">'+cards.map(([name],k)=>'<button class="pill '+(j===k?'active':'')+'" data-a="'+asGuide(i,k)+'" aria-pressed="'+(j===k)+'">'+name+'</button>').join('')+'</div>':''
 const left=missing(r)
 const museum=exhibits[key].length>2?figure([path,label,label,exhibits[key][2],exhibits[key][3],'']):figure([file,label,label,'The Met · 公有領域 · 查看館藏及出處',obj,''])
 const seeAlso=j===1&&r[2]==='lake'?scripture(['列王紀下 1:7–8','2KI/1']):''
 const linked=ids.filter(id=>page!=='read'||id!==selected)
 modal('研讀小知識', '<div class="field-guide"><div class="guide-head">'+drawGift(i)+'<div><h3>'+r[0]+'</h3><small>'+(got(i)?'已收藏　'+esc(dateOf(i)):'可先研讀 · 尚未收藏')+'</small></div></div>'+
 pieces+'<h3 class="guide-q">'+question+'</h3>'+txt(body,'guide-copy')+
 '<div class="soft gap">'+txt(ask,'guide-copy')+'<div class="piece-list">'+scripture([passage,code])+seeAlso+'</div></div>'+
 '<h3 class="top">館藏'+(exhibits[key][2]?.includes('Rijksmuseum')?'版畫':'實物')+'對照</h3>'+museum+
 '<p class="muted"><b>插畫演繹</b>　'+design+'</p>'+
 (linked.length?'<details><summary>相關研讀 · '+linked.length+' 篇</summary>'+linked.map(id=>entry(by(id))).join('')+'</details>':'')+
 (got(i)?'':'<details><summary>怎樣收藏？尚欠 '+left.length+' 篇</summary>'+txt('完成以下研讀後，圖鑑會自動上色。閱讀小知識不會變更你的進度。','muted')+left.map(n=>entry(by(n))).join('')+'</details>')+
 (page==='read'?btn('close','返回原文','btn wide top'):'')+'</div>')
}
function guideShelf(){
 return '<div class="guide-shelf">'+txt('服飾、工具與日常生活 · 點選物件，看看經文與館藏實物怎樣互相呼應。全部可隨時閱讀。','muted')+
 [true,false].map(companion=>{
  const list=guides.filter(i=>!!rewards[i][4]===companion)
  return '<h2 class="top">'+(companion?'旅伴的衣着與行裝':'歷史道具與印章')+'</h2>'+list.map(i=>{
   const r=rewards[i],cards=notesFor(i)
   return '<div class="paper top guide-row">'+btn(asGuide(i),drawGift(i)+'<span class="sr-text">'+r[0]+'小知識</span>','guide-icon')+
    '<div class="stretch"><b>'+r[0]+'</b>'+(got(i)?'<small>　✓ 已收藏</small>':'')+
    (companion?'<div class="piece-list">'+cards.map(([name],j)=>btn(asGuide(i,j),name,'pill')).join('')+'</div>':btn(asGuide(i),cards[0][5],'guide-link'))+'</div></div>'
  }).join('')
 }).join('')+'</div>'
}

function gift(i){
 const r=rewards[i]
 if(!r||r[1]==='secret'&&!got(i))return
 if(notesFor(i))return knowledge(i)
 if(r[2]==='book')return stampPage(r[0])
 if(r[2]==='leg')return legPage(legIndex(i))
 if(got(i))modal(r[0],drawGift(i)+txt(r[3],'gap')+needed(r).map(n=>entry(by(n))).join(''))
}
const albumCount=()=>bookPrizes.filter(got).length
function bag(){
 const menu=title('bag','我的背包')+tabs('cat',['全部','旅伴','道具','印章','小知識'],cat)
 if(cat===4)return menu+guideShelf()
 const ids=rewards.map((_,i)=>i).filter(i=>got(i)||rewards[i][1]!=='secret')
 const group=i=>rewards[i][4]?1:['star','sky'].includes(rewards[i][2])?3:2
 const grid=n=>{
  const list=ids.filter(i=>!['leg','book'].includes(rewards[i][2])&&group(i)===n).sort((a,b)=>Math.max(...needed(rewards[a]).map(dayOf))-Math.max(...needed(rewards[b]).map(dayOf)))
  return '<h3 class="top collection-heading">'+['','旅伴造型','歷史道具','特別印章'][n]+'　'+list.filter(got).length+' / '+list.length+'</h3><div class="rewardgrid gap'+(n===1?' pal-grid':'')+'">'+list.map(i=>btn('gift:'+i,drawGift(i)+rewards[i][0]+'<small>'+(got(i)?'✓ 已收藏':'看小知識')+'</small>','collect paper '+(got(i)?'':'unfilled'))).join('')+'</div>'
 }
 let out=menu+row('<b>已收藏 '+(state.prizes.length+state.medals.length)+' 組</b>',btn('journey','前往旅程'))
 if(!cat||cat===1||cat===2)out+=btn('cat:4',icon('books')+'研讀小知識 · 未收藏也可閱讀','btn wide top')
 if(!cat||cat===3){
  out+='<section class="passport top">'+row('<h2>貓咪郵票與護照</h2>','<b>'+albumCount()+' / 66 卷</b>')+
  txt('讀齊一卷的主讀經文，郵票便會上色。段數不包括導論、專題和回顧。輕按郵票，查看護照章或補讀。','muted gap')+
  stampGrid(featured)+'<details class="sheets"><summary>其餘 62 卷郵票</summary>'+stampGrid(others)+'</details></section>'+
  '<h3 class="top">旅程紀念章　'+legLists.filter((_,k)=>got(legId(k))).length+' / '+legLists.length+'</h3>'+txt('Day 1–544 · 按章查看每段的銜接及進度。')+
  '<div class="rewardgrid gap">'+firstLegs.map(([name],k)=>btn('gift:'+legId(k),legSeal(k)+'<span class="sr-text">'+name+'</span><span>'+(k===24?'第一年紀念':k===8?'全段紀念':'Day '+legLists[k][0].day+'–'+legLists[k].at(-1).day)+'</span>','collect paper '+(got(legId(k))?'':'unfilled'))).join('')+'</div>'
 }
 if(!cat||cat===1)out+=grid(1)
 if(!cat||cat===2)out+=grid(2)
 if(!cat||cat===3)out+=grid(3)+'<h3 class="top">創世記單元印記　'+state.medals.length+' / '+units.length+'</h3><div class="rewardgrid gap">'+units.map(([name],i)=>btn('look:'+i,unitMedal(i)+name,'paper collect '+(state.medals.includes(i)?'':'unfilled'))).join('')+'</div>'
 return out+txt('收藏依閱讀進度解鎖，可跳讀或補讀。已取得的收藏會保留。插畫為創作演繹。','preview')
}
function itinerary(){
 const l=focus(),avatar=l.gen?[null,2,2,5,5,8,8,10,10,10][l.unit]:({1:88,3:89,4:88,6:90,8:102,9:89,10:102,12:102,13:102,15:102,16:102,17:89,18:102,19:102,20:89,21:102,22:102})[l.segment]
 const seen=legLists[8].filter(x=>done(x.id)).length
 const pal=avatar?drawGift(avatar):palArt('guide')
 const name=avatar?rewards[avatar][0]:'我的旅伴'
 const action=avatar?asGuide(avatar):'cat:1'
 return '<section class="trail-cover"><div class="trail-copy"><small>Day '+l.day+' · '+l.book+'</small><h2>'+l.title+'</h2>'+btn('read:'+l.id,done(l.id)?'重溫研讀':'繼續研讀','primary')+'</div>'+
 btn(action,pal+'<span>'+name+'　›</span>','trail-pal')+'</section>'+
 nextGift()+btn('bag','我的背包　·　貓咪郵票 '+albumCount()+' / 66','wide top')+
 '<h2 class="top">天地、萬族與一家人</h2>'+txt('Day 1–154　·　已完成 '+seen+' / 154 日')+
 firstLegs.slice(0,8).map(([name,note,label],k)=>{
  const list=legLists[k],s=route.segments[k],c=list.filter(x=>done(x.id)).length
  return '<div class="route">'+btn('gift:'+legId(k),'<span class="num '+(l.segment===k?'active':'')+'">'+(got(legId(k))?'✓':pad(k+1))+'</span>')+btn('gift:'+legId(k),'<span class="stretch"><small>Day '+s.start+'–'+s.end+' · '+label+'</small>'+s.title+'</span><small>'+c+' / '+list.length+'</small>','line')+'</div>'
 }).join('')+
 btn('gift:87','154 日紀念章與回顧','btn wide gap')+
 '<h2 class="top">從埃及到營外</h2>'+txt('Day 155–254　·　已完成 '+all.slice(154,254).filter(x=>done(x.id)).length+' / 100 日')+
 journeyNotes.map(([name],j)=>{
  const k=j+9,list=legLists[k],s=route.segments[k-1],c=list.filter(x=>done(x.id)).length
  return '<div class="route">'+btn('gift:'+legId(k),'<span class="num '+(l.segment===k-1?'active':'')+'">'+(got(legId(k))?'✓':pad(k))+'</span>')+btn('gift:'+legId(k),'<span class="stretch"><small>Day '+s.start+'–'+s.end+' · '+s.label+'</small>'+s.title+'</span><small>'+c+' / '+list.length+'</small>','line')+'</div>'
 }).join('')+ '<h2 class="top">從田邊到示劍</h2>'+txt('Day 255–365　·　已完成 '+all.slice(254,365).filter(x=>done(x.id)).length+' / 111 日')+
 yearLegs.map(([name],j)=>{
  const k=j+16,list=legLists[k],s=route.segments[k-1],c=list.filter(x=>done(x.id)).length
  return '<div class="route">'+btn('gift:'+legId(k),'<span class="num '+(l.segment===k-1?'active':'')+'">'+(got(legId(k))?'✓':pad(k))+'</span>')+btn('gift:'+legId(k),'<span class="stretch"><small>Day '+s.start+'–'+s.end+' · '+s.label+'</small>'+s.title+'</span><small>'+c+' / '+list.length+'</small>','line')+'</div>'
 }).join('')+ btn('gift:'+legId(24),'第一年紀念章　'+legLists[24].filter(x=>done(x.id)).length+' / 365 日　›','wide top')+
 '<h2 class="top">誰作王？誰跟隨？</h2>'+txt('Day 366–544　·　已完成 '+all.slice(365,544).filter(x=>done(x.id)).length+' / 179 日')+
 secondLegs.map(([name],j)=>{
  const k=j+25,list=legLists[k],s=route.segments[k-2],c=list.filter(x=>done(x.id)).length
  return '<div class="route">'+btn('gift:'+legId(k),'<span class="num '+(l.segment===k-2?'active':'')+'">'+(got(legId(k))?'✓':pad(k-1))+'</span>')+btn('gift:'+legId(k),'<span class="stretch"><small>Day '+s.start+'–'+s.end+' · '+s.label+'</small>'+s.title+'</span><small>'+c+' / '+list.length+'</small>','line')+'</div>'
 }).join('')+ btn('route:'+l.id,'查看四年全程','primary wide top')+
 '<details class="paper top"><summary>按書卷與單元研讀</summary>'+volLinks()+btn('mark','馬可福音 · '+markDone()+' / 41 篇','btn wide top')+btn('psalms','詩篇選讀 · '+psalmDone()+' / 48 篇','btn wide top')+btn('james','雅各書 · '+jamesDone()+' / 11 篇','btn wide top')+
 units.map(([name,range],j)=>btn('unit:'+j,'創世記 '+range+'　'+name,'line wide')).join('')+'</details>'
}
function journey(){
 if(mode===2)return title('compass','四年旅程')+tabs('mode',['研讀路線','經文地圖','全程'],mode)+fullRoute()
 let top=title('compass',mode?'亞伯蘭在迦南':'我的旅程')+tabs('mode',['研讀路線','經文地圖','全程'],mode)
 if(mode===0)return top+itinerary()
 return top+row('<strong>創世記 12:6–9</strong>','<span class="tag">Day 50 · 第 30 篇</span>')+`<svg class="scene top${got(5)?'':' travel-locked'}" viewBox="0 0 366 425" aria-label="亞伯蘭的三個停留點">${art.scenes[station][0]}</svg><div class="paper top stack">${row('<b>第 '+(station+1)+' 站　'+art.spots[station]+'</b>','<small>'+art.refs[station]+'</small>')}${txt(art.questions[station],'')}${row('<div>'+[0,1,2].map(i=>btn('spot:'+i,i===station?'●':'○','pillSpot')).join('')+'</div>',btn('stop','停一停，細讀','primary'))}</div>`+txt('地點及路線示意 · 可按地圖上的站點','preview')
}
function unitMedal(i){
 const seal=units[i][0]
 return picture('<g transform="rotate(-8 70 54)" fill="none" stroke="#b66031"><circle cx="70" cy="54" r="47" stroke-width="3"/><circle cx="70" cy="54" r="42"/><path d="M34 44h72M34 66h72"/></g><g transform="rotate(-8 70 54)" text-anchor="middle" fill="#92411c" font-weight="700"><text x="70" y="36" font-size="11">GEN '+pad(i+1)+'</text><text x="70" y="60" font-size="13">'+seal+'</text><text x="70" y="81" font-size="11">旅程印記</text></g>')
}
function complete(n){
 if(done(n)){modal('取消完成標記？',txt('本篇會回到待讀清單，已解鎖的收藏、筆記和書籤會保留。')+btn('undo:'+n,'取消完成標記','btn wide top'));return}
 state.done[n]=today
 const firstUnit=by(n).gen&&!state.medals.includes(by(n).unit)
 const added=unlock(),l=by(n),end=firstUnit&&state.medals.includes(l.unit),next=all.find(x=>x.day>l.day&&!done(x.id))||pending()
 save();$('[data-a^="complete:"]').textContent='✓ 已完成 · 取消標記'
 modal(end?'完成單元 · '+units[l.unit][0]:'Day '+l.day+' 研讀完成',`<div class="center stamp">${icon('paw-stamp')}</div>${end?'<div class="soft sparkle">'+unitMedal(l.unit)+txt('創世記 '+units[l.unit][1]+'　·　'+unit(l.unit).length+' 篇','accent')+txt('這段旅程有哪些發現，想留在手帳裏？','')+pair(btn('look:'+l.unit,'重溫單元'),btn('edit:'+n,'寫下回顧 ›'))+'</div>':''}${added.map(i=>btn('gift:'+i,drawGift(i)+(rewards[i][2]==='book'?'郵票與護照章 · ':rewards[i][2]==='leg'?'旅程紀念章 · ':'新收藏 · ')+rewards[i][0],'paper collect wide top sparkle')).join('')}${pair(btn('today','今日到此','btn'),next?btn('read:'+next.id,'Day '+next.day+'　'+next.name,'primary'):btn('bag','查看背包','primary'))}`)
}

function settings(){
 modal('設定與備份',`<div class="stack"><div class="row"><img style="width:56px;border-radius:14px" src="icon-180.png" alt=""><div><b>我的讀經手帳</b>${txt('進度及筆記預設儲存於本機')}</div></div>${btn('schedule',state.start?'重設日期 · '+state.start:'設定開始日期','btn wide')}${btn('size','Aa　閱讀字體大小','btn wide')}${btn('offline','離線閱讀','btn wide')}<h3>進度及私人手帳</h3>${txt('切換裝置或清除瀏覽器資料前，請先下載備份。備份包括私人筆記及禱告，請妥善保存。')}${pair(btn('backup','下載備份','primary'),btn('import','匯入備份','btn'))}<input type="file" accept=".json" id="file" hidden>${cloudPanel()}<a class="small" href="privacy.html" target="_blank" rel="noopener">私隱說明及刪除資料方法</a><p class="small">全程分段已編排，第 1–365 日提供九卷完整書卷和四組詩篇的深度研讀。舊網址的進度可透過「匯入備份」合併。</p></div>`)
}
function fontSize(){
 modal('閱讀字體大小',`<p style="font-size:${18+state.font*2}px" class="soft">讀經時，留意經文中重複出現的字句。</p>${pair(btn('font:-1','字 −','btn'),btn('font:1','字 ＋','btn'))}${btn('close','完成','primary wide top')}`)
 $('[data-a="font:-1"]').disabled=state.font<=-1;$('[data-a="font:1"]').disabled=state.font>=5
}
let incoming=null
function validate(v){
 const o=initial()
 if(v?.v!==1||!v.done||!v.notes||!v.stars||!Array.isArray(v.prizes)||!Array.isArray(v.history)||!Array.isArray(v.skip))throw Error()
 const date=s=>typeof s==='string'&&/^(19|20|21)\d\d-\d\d-\d\d$/.test(s)&&shift(s,0)===s
 if(v.start!==''&&!date(v.start))throw Error()
 o.start=v.start;o.base=by(v.base)?.id||1;o.skip=v.skip.filter(n=>by(n)&&Number.isInteger(n))
 o.last=by(v.last)?.id||0;o.font=Number.isInteger(v.font)?Math.max(-1,Math.min(5,v.font)):0
 o.medals=Array.isArray(v.medals)?v.medals.filter(i=>Number.isInteger(i)&&units[i]):[];o.history=v.history.filter(n=>by(n)&&Number.isInteger(n));o.prizes=v.prizes.filter(n=>Number.isInteger(n)&&rewards[n])
 o.medals=[...new Set(o.medals)];o.prizes=[...new Set(o.prizes)]
 for(const i of o.prizes)if(date(v.collected?.[i]))o.collected[i]=v.collected[i]
 for(let {id} of all){
 if(date(v.done[id]))o.done[id]=v.done[id]
 if(v.stars[id])o.stars[id]=true
 let note=v.notes[id];if(note){
 if(!Array.isArray(note.lines)||note.lines.length!==4||!note.lines.every(s=>typeof s==='string'))throw Error()
 o.notes[id]={lines:note.lines,mode:note.mode===1?1:0,time:Number(note.time)||0}
 }

 }
 return o
}
function merge(v){
 if(!state.start&&v.start){state.start=v.start;state.base=v.base;state.skip=v.skip}
 state.medals=[...new Set([...state.medals,...v.medals])]
 state.prizes=[...new Set([...state.prizes,...v.prizes])]
 for(const [i,date] of Object.entries(v.collected||{}))if(!dateOf(i)||date<dateOf(i))state.collected[i]=date
 state.history=[...new Set([...state.history,...v.history])]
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
 state.history=[id,...state.history.filter(n=>n!==id)]
 if(!deep(by(id))||!window.caches)return
 try{const cache=await caches.open(recentCache),file=lesson(id).image[0]
 const ids=state.history.filter(n=>deep(by(n))).slice(0,7)
 const saved=await cache.match('recent.json'), old=saved?await saved.json():[]
 const recentData=ids.map(n=>lesson(n)||old.find(l=>l.id===n)).filter(Boolean)
 await cache.put('recent.json',new Response(JSON.stringify(recentData)))
 if(!file.startsWith('https:')&&!state.pinned)await cache.add('study/'+file)
 }catch{}
}
const markAssets=['study/mark.json'],jamesAssets=['study/james.json'],psalmAssets=['study/psalms.json']
const bookFiles=[assets,markAssets,jamesAssets,psalmAssets,['study/psalms2.json'],...vols.slice(0,6).map(v=>['study/'+v.slug+'.json']),['study/leviticus2.json'],['study/psalms3.json'],...vols.slice(6).map(v=>['study/'+v.slug+'.json']),['study/psalms4.json']]
const bookLists=[items,markItems,jamesItems,psalmItems.slice(0,7),psalmItems.slice(7,14),...vols.slice(0,6).map(v=>v.code==='LEV'?v.items.slice(0,16):v.items),vols[2].items.slice(16),psalmItems.slice(14,26),...vols.slice(6).map(v=>v.items),psalmItems.slice(26)]
const validBook=(list,i)=>Array.isArray(list)&&list.length===bookLists[i].length&&list.every((l,j)=>l.id===bookLists[i][j].id)
function offline(){
 const section=(m,pinned,title,n)=>'<h3>'+title+' · '+n+' 篇</h3>'+btn('pin:'+m,pinned?'移除'+title+'下載':'下載'+title,'primary wide')+txt(pinned?'✓ 已下載':'尚未下載')
 modal('離線閱讀','<div class="stack"><p>本機自動保留最近 7 篇深度研讀。以下各組研讀文字及站內圖片可分別下載，方便離線使用。</p>'+txt('YouVersion、外部館藏、註釋連結及影片需要網絡。瀏覽器可能在空間不足時清除快取。')+section(0,state.pinned,'創世記',95)+section(1,markPinned,'馬可福音',41)+section(3,psalmPinned,'詩篇選讀（一）',7)+section(4,newPins[0],'詩篇選讀（二）',7)+section(12,newPins[8],'詩篇選讀（三、四）',12)+section(18,newPins[14],'詩篇選讀（五、六）',22)+vols.map((v,j)=>section(v.pack,newPins[v.pack-4],v.name+(j===2?' 1–16 章':''),bookLists[v.pack].length)+(j===2?section(11,newPins[7],'利未記 17–27 章',12):'')).join('')+section(2,jamesPinned,'雅各書',11)+'<p id="offlineMsg" role="status" class="muted"></p></div>')
}
async function pin(iBook){
 const msg=$('#offlineMsg'),files=bookFiles[iBook],enabled=[state.pinned,markPinned,jamesPinned,psalmPinned,...newPins][iBook]
 const buttons=$$('dialog [data-a^="pin:"]')
 buttons.forEach(b=>b.disabled=true)
 try{
  const cache=await caches.open(cacheName)
  if(enabled)await Promise.all(files.map(f=>cache.delete(f)))
  else{
   msg.textContent='正在下載…'
   const responses=await Promise.all(files.map(f=>fetch(f,{cache:'no-store',redirect:'error'})))
   if(!navigator.serviceWorker?.controller||responses.some(r=>!r.ok||/html/i.test(r.headers.get('content-type')||'')))throw Error()
   const list=await responses[0].clone().json()
   if(!validBook(list,iBook))throw Error()
   await Promise.all(files.map((f,i)=>cache.put(f,responses[i])))
  }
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
 case 'exodus':case 'hebrews':case 'leviticus':case 'numbers':case 'deuteronomy':case 'joshua':case 'judges':case 'ruth':case 'matthew':case 'samuel1':case 'samuel2':lib=vols.find(v=>v.slug===a).lib;return go('bible')
 case 'psalms':lib=5;return go('bible')
 case 'james':lib=4;return go('bible')
 case 'mark':lib=3;return go('bible')
 case 'return':if(back==='journey'&&mode===2)return showRoute(selected);return go(back)
 case 'route':return showRoute(n)
 case 'year':yearIndex=n;openSegment=-1;draw();scrollTo(0,0);return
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
 case 'look':{let ls=unit(n),own=state.medals.includes(n);return modal(units[n][0],'<div class="'+(own?'':'unfilled')+'">'+unitMedal(n)+'</div>'+txt((own?'單元回顧':'完成以下各篇可蓋章')+' · 創世記 '+units[n][1],'center')+ls.map(l=>entry(l)+(hasNote(l.id)?txt(esc(noteText(l.id)),'notes soft'):'')).join(''))}
 case 'notesTab':notetab=n;return draw()
 case 'write':$$('.prompt').forEach((x,i)=>x.hidden=(i===3)!==(n===1));$$('dialog .subnav button').forEach((b,i)=>b.classList.toggle('active',i===n));return
 case 'edit':return edit(n)
 case 'save':if(persistNote()){close();toast('已儲存筆記')}return
 case 'star':if(state.stars[n])delete state.stars[n];else state.stars[n]=true
 save();if(page==='read')head.querySelector('[data-a^="star"]').innerHTML=bookmark(n);else $('#entries').innerHTML=entries($('#qnotes').value)
 return toast(state.stars[n]?'已加入收藏':'已移除收藏')
 case 'ref':return modal('註釋 〔'+n+'〕',source(lesson(selected).sources[n-1]))
 case 'versions':{const r=lesson(selected).readings[n];return modal(r[0],['中文標準譯本（繁體）','和合本修訂版（神版）','新譯本'].map((v,i)=>'<div class="gap">'+scripture([v,r[1]],['312','2625','40'][i])+'</div>').join('')+txt('在 YouVersion 按章開啟，請按所列經節閱讀。'))}
 case 'play':$('#player').innerHTML='<iframe title="回應詩歌" allowfullscreen src="https://www.youtube-nocookie.com/embed/'+lesson(selected).song[2]+'?autoplay=1"></iframe>';return
 case 'complete':return complete(n)
 case 'undo':delete state.done[n];save();close();$('[data-a^="complete:"]').textContent='完成今日研讀';return toast('已取消標記')
 case 'offline':return offline()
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
  canLeave:()=>!dialog.open&&!writing&&!waiting&&!cloudTimer&&
    !document.activeElement?.matches('input,textarea,select,[contenteditable]')&&
    !$('#player iframe')&&!$('#search')?.value&&!$('#qnotes')?.value,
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
 mode=choice(r.mode,2);yearIndex=r.yearIndex??-1;openSegment=r.openSegment??-1;station=choice(r.station,2);lib=choice(r.lib,5+vols.length);notetab=choice(r.notetab,2);cat=choice(r.cat,4)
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
  const list=await response.json()
  if(!validBook(list,i))throw Error()
  return list
 }))
 data=results.flatMap(r=>r.status==='fulfilled'?r.value:[])
 if(results.some(r=>r.status==='rejected')){
  try{
   const prior=await (await (await caches.open(recentCache)).match('recent.json')).json()
   data.push(...prior.filter(l=>!lesson(l.id)))
  }catch{}
  warning('未能載入部分書卷。現可閱讀本機已保留的篇章。')
 }
 loaded=true
 unlock()
 if(window.caches)try{
  const cache=await caches.open(cacheName)
  state.pinned=!!await cache.match(assets[0]);markPinned=!!await cache.match(markAssets[0]);jamesPinned=!!await cache.match(jamesAssets[0]);psalmPinned=!!await cache.match(psalmAssets[0]);for(let j=0;j<newPins.length;j++)newPins[j]=!!await cache.match(bookFiles[j+4][0])
 }catch{}
 if(state.reading&&!lesson(state.last))state.reading=false
 if(state.last&&data.length&&!lesson(state.last))state.last=data[0].id
 if(location.hash.startsWith('#read-')&&!lesson(location.hash.slice(6)))history.replaceState(null,'','#today')
 routing(true)
 afterRelease()
 updates.apply()
}
init()
