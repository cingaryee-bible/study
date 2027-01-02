// Public reader for the editorial index. Return the original, fully joined structure.
const assert=require('node:assert/strict')
const path=require('node:path')
const fs=require('node:fs')
function readTheologyIndex(dir=path.join(__dirname,'..')){
 const json=file=>JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'))
 const index=json('THEOLOGY_INDEX.json')
 if(index.schema===1)return index
 assert.equal(index.schema,2)
 assert.equal(index.sourceArchive,'THEOLOGY_SOURCES_1-3.json')
 const archive=json(index.sourceArchive)
 const pending=new Set(Object.keys(archive))
 assert.equal(pending.size,1095,'首三年來源清單數目')
 for(const [key,item] of Object.entries(index.articles)){
  assert.equal(String(item.id),key)
  if(item.day<=1095){
   assert(pending.delete(key),'欠來源清單 '+key)
   assert(!Object.hasOwn(item,'sources'),'兩份來源清單 '+key)
   assert(Array.isArray(archive[key]) && archive[key].length>0)
   assert.equal(archive[key].length,item.sourceCount,'來源數目不符 '+key)
   item.sources=archive[key]
   delete item.sourceCount
  }else{
   assert(!Object.hasOwn(item,'sourceCount') && Array.isArray(item.sources),'第四年須直接列出來源 '+key)
  }
 }
 assert.equal(pending.size,0,'未配對來源清單')
 delete index.sourceArchive
 index.schema=1
 return index
}
module.exports=readTheologyIndex
if(require.main===module)process.stdout.write(JSON.stringify(readTheologyIndex())+'\n')
