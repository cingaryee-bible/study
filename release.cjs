require('./test/introductions.cjs')
// Run before packaging. Include reader content so text-only releases refresh open sessions too.
const fs=require('node:fs'),{createHash}=require('node:crypto')
const base='docs/',read=p=>fs.readFileSync(base+p,'utf8')
const sw=read('sw.js').replace(/const release='[0-9a-f]{16}'/,"const release='@release@'")
const index=read('index.html').replace(/name="journal-build" content="[0-9a-f]{16}"/,'name="journal-build" content="@release@"').replace(/\?build=[0-9a-f]{16}/g,'?build=@release@')
const hash=createHash('sha256').update(sw).update(index)
for(const name of fs.readdirSync(base,{recursive:true}).sort()){
 if(['index.html','open.html','sw.js','version.json'].includes(name)||!fs.statSync(base+name).isFile())continue
 hash.update(name).update(fs.readFileSync(base+name))
}
const build=hash.digest('hex').slice(0,16)
for(const [k,s] of [['sw.js',sw],['index.html',index]])fs.writeFileSync(base+k,s.replaceAll('@release@',build))
fs.writeFileSync(base+'version.json',JSON.stringify({build}))
console.log('Reader build',build)
// The recovery entry has its own URL and does not depend on the old worker's
// cached shell. It runs the same reader, with the same storage keys and scope.
const recovery=read('index.html')
 .replace(/<link rel="stylesheet" href="app.css[^"]+">/,()=>'<style>'+read('app.css')+'</style>')
 .replace(/<script defer src="([^?]+)\?build=[^"]+"><\/script>/g,'')
 .replace('</body>',()=>['art','plan','route','cloud','updates','app'].map(name=>{
  const body=read(name+'.js')
  if(/<\/script/i.test(body))throw Error('Cannot inline '+name)
  return '<script>'+body+'\n</script>'
 }).join('')+'</body>')
fs.writeFileSync(base+'open.html',recovery)
