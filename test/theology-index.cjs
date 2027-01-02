const assert=require('node:assert/strict')
const index=require('../THEOLOGY_INDEX.json')
const previous=require('../THEOLOGY_SOURCES_1-3.json')
const merged=require('../tools/theology-index.cjs')()
assert.equal(merged.schema,1)
assert.deepEqual(merged.canonical,index.canonical)
assert.deepEqual(Object.keys(merged.articles),Object.keys(index.articles))
let sources=0
for(const [id,original] of Object.entries(index.articles)){
 const item=merged.articles[id]
 if(original.day>1095){assert.deepEqual(item,original);continue}
 const {sourceCount,...other}=original
 assert.deepEqual(item,{...other,sources:previous[id]})
 assert.equal(sourceCount,item.sources.length)
 sources+=sourceCount
}
console.log('PASS: joined',Object.keys(previous).length,'fixed IDs and',sources,'archived source records')
