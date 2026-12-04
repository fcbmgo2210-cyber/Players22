const C="abu-ruqba-v3",F=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./icon-maskable.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,{cache:"reload"}).then(r=>{if(!r.ok)throw new Error(u);return c.put(u,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C);
  const net=fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok)c.put(r,res.clone());return res});
  try{return await Promise.race([net,new Promise((_,j)=>setTimeout(j,4000))])}
  catch(_){const hit=await c.match(r,{ignoreSearch:true});return hit||net.catch(()=>c.match("./index.html"))}
 })())});
