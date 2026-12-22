const release='fd7ed6afd4cb0730'
const version='journal-shell-'+release,pin='study-genesis-pinned-1',recent='study-recent-1'
const shell=['pals/reader.webp','pals/guide.webp','pals/garden.webp','pals/travel.webp','pals/shepherd.webp','pals/scribe.webp','pals/lake.webp','pals/singer.webp','pals/letter.webp','pals/trailcat.webp','pals/priestcat.webp','pals/scoutcat.webp','pals/scrollcat.webp','pals/horncat.webp','pals/valorcat.webp','pals/gleanercat.webp','pals/boycat.webp','pals/courtcat.webp','pals/taxcat.webp','pals/disciplecat.webp','pals/gatecat.webp','pals/craftcat.webp','pals/marketcat.webp','pals/vinecat.webp','pals/seedcat.webp','pals/prophetcat.webp','pals/starcat.webp','pals/deercat.webp','pals/oilcat.webp','pals/figcat.webp','pals/lilycat.webp','pals/sailcat.webp','companions.webp','cats0.webp','cats1.webp','cats2.webp','cats3.webp','./index.html','app.css','app.js','art.js','plan.js','route.js','cloud.js','updates.js','app.webmanifest','icon-180.png','icon-192.png','icon-512.png']
const entry=new URL('./index.html',self.registration.scope).href
async function install(){
 // Stage a whole build. Never promote a cached sign-in page or a partial download.
 const cache=await caches.open(version)
 await Promise.all(shell.map(async p=>{
  // Static hosting canonicalizes /index.html to /. Fetch the canonical URL directly.
  const u=new URL(p==='./index.html'?'./':p,self.registration.scope)
  u.searchParams.set('build',release)
  const r=await fetch(u,{cache:'no-store',redirect:'error'})
  if(!r.ok)throw Error('Unavailable '+p)
  const type=r.headers.get('Content-Type')||''
  if(p.endsWith('.html')){
   if(!(await r.clone().text()).includes('name="journal-build" content="'+release+'"'))throw Error('Mismatched release')
  }else if(/text\/html/i.test(type))throw Error('Invalid asset '+p)
  await cache.put(new URL(p,self.registration.scope),r)
 }))
 await self.skipWaiting()
}
self.addEventListener('install',e=>e.waitUntil(install()))
// Migrate only cached reading data. Never clear a pinned book or the recent list.
async function cleanReadings(name){
 const cache=await caches.open(name)
 for(const key of await cache.keys()){
  const path=new URL(key.url).pathname
  if(!(name===recent?path.endsWith('/recent.json'):/[/]study[/][^/]+[.]json$/.test(path)))continue
  try{
   const saved=await cache.match(key)
   if(!saved?.ok)continue
   const rows=await saved.json()
   if(!Array.isArray(rows)||!rows.some(row=>row?.song))continue
   for(const row of rows)if(row)delete row.song
   await cache.put(key,new Response(JSON.stringify(rows),{headers:{'Content-Type':'application/json; charset=utf-8'}}))
  }catch{ /* Keep the original offline copy if it cannot be migrated. */ }
 }
}
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.allSettled([cleanReadings(pin),cleanReadings(recent)])
 await self.clients.claim()
 const clients=await self.clients.matchAll({type:'window'})
 for(const client of clients)client.postMessage({type:'journal:version',version:release})
 for(const k of await caches.keys())if(k.startsWith('journal-shell-')&&k!==version)await caches.delete(k)
})()))
self.addEventListener('message',e=>{
 if(e.data?.type==='journal:version?')e.source?.postMessage({type:'journal:version',version:release})
})
async function reading(r){
 try{
  const res=await fetch(r,{cache:'no-cache'})
  if(!res.ok||res.redirected||/text\/html/i.test(res.headers.get('Content-Type')||''))throw Error()
  const cache=await caches.open(pin)
  if(await cache.match(r))await cache.put(r,res.clone())
  return res
 }catch{return await(await caches.open(pin)).match(r)||await(await caches.open(recent)).match(r)||Response.error()}
}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 const path=u.href.slice(self.registration.scope.length).split(/[?#]/)[0]
 if(path.startsWith('study/')){e.respondWith(reading(r));return}
 if(!path||path==='index.html'||shell.includes(path)){
  e.respondWith((async()=>{
   const cached=await (await caches.open(version)).match(!path?entry:r,{ignoreSearch:true})
   return cached||fetch(r,{cache:'reload'})
  })())
 }
})
