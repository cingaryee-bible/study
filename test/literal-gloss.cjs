// Test the actual reader markup for every word. Meaning still needs editorial review.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const mock={addEventListener(){},querySelector(){return {addEventListener(){}}},querySelectorAll(){return []}}
const ctx=vm.createContext({document:mock,history:{},window:mock,localStorage:{setItem(){},getItem(){return null}},console,setTimeout,clearTimeout})
for(const f of ['art','plan','route','cloud','app']){
 vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
}
const {wordNote,esc}=vm.runInContext('({wordNote,esc})',ctx)
const lessons=new Map()
let terms=0,folds=0
for(const file of fs.readdirSync('docs/study').filter(f=>f.endsWith('.json'))){
 for(const {day,words,wordExamples={}} of JSON.parse(fs.readFileSync('docs/study/'+file,'utf8'))){
  assert(!lessons.has(day),'重複日序 '+day)
  lessons.set(day,words)
  for(const key of Object.keys(wordExamples)){
   assert.equal(words.filter(w=>w[0]===key).length,1,'逐句對照必須連到唯一詞條 '+day)
  }
  for(const word of words){
   const [term,sound,meaning,ref,...notes]=word
   const label='第 '+day+' 日 '+term
   for(const s of [term,sound,meaning,ref,...notes])assert(typeof s==='string'&&s.trim(),label)
   assert(notes.length,label)
   assert.doesNotMatch(meaning,/否定必死的警告|車前的呼聲|一串重複的短音|本段涵蓋|這[裏裡]指|在此指|也可理解為|形容眼目的狀態|^……|……$/,label)
   const example=wordExamples[term],html=wordNote(word,example)
   assert(html.includes(esc(term)+'</bdi></div><h3><strong>'+esc(meaning)+'</strong></h3>'),label)
   assert(html.includes(esc(sound)+'</i><small>'+esc(ref)+'</small>'),label)
   assert.equal(html.includes('class="more-lines"'),!!example,label)
   if(example){
    assert(html.includes('<details class="more-lines"><summary>'),label)
    assert.equal((html.match(/<li>/g)||[]).length,example.lines.length,label)
    folds++
   }
   terms++
  }
 }
}
// Assert representative readings as well as markup. Later books are checked when present.
const examples=[
 [11,2,'這一位'],[12,3,'你們決不會死'],[17,1,'並要看守它／為要看守'],
 [46,1,'你們不記得嗎？'],[74,3,'他沒有站立／他們站立不住'],[92,2,'將要過去／決不會過去'],
 [137,1,'跪下！／讓開！'],[238,2,'痲瘋／霉斑'],[296,2,'我不能把它收回'],
 [435,2,'已經救了你'],[485,1,'祢揭開了祢僕人的耳朵'],[503,1,'公平的／我沒有虧待你'],
 [622,2,'沒有益處／有益處'],[717,1,'你們卻沒有歸向我'],[745,1,'牛認識……以色列卻不認識'],
 [862,3,'祢得勝了……我不能……我們就能勝過他……他們卻不能得勝'],
 [933,2,'我們事奉／我們不事奉'],[961,2,'得醫治／不得醫治']
]
for(const [day,n,gloss] of examples){
 if(day>730&&!lessons.has(day))continue
 assert.equal(lessons.get(day)?.[n-1]?.[2],gloss,'第 '+day+' 日字義')
}
console.log('原文細讀',lessons.size,'篇',terms,'詞條',folds,'組逐句對照')
