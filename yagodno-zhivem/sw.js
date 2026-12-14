const CACHE='lens';
const LIB=/^https:\/\/(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
const store=async(key,r)=>{if(r.ok||r.type==='opaque')await(await caches.open(CACHE)).put(key,r.clone());return r};
const stored=key=>caches.match(key,{ignoreVary:true});

async function install(){
  const page=await fetch('./',{cache:'no-cache'});
  if(!page.ok)throw new Error(`page: ${page.status}`);
  const html=await page.clone().text();
  const libs=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1]).filter(u=>LIB.test(u));
  await(await caches.open(CACHE)).addAll(libs);
  await store('./',page);
}
async function openPage(e){
  const fresh=fetch(e.request).then(r=>store('./',r));
  e.waitUntil(fresh.catch(()=>{}));
  const old=await stored('./');
  if(!old)return fresh;
  return Promise.race([fresh.catch(()=>old),new Promise(res=>setTimeout(res,3000,old))]);
}

addEventListener('install',e=>e.waitUntil(install()));
addEventListener('fetch',e=>{
  if(e.request.mode==='navigate')e.respondWith(openPage(e));
  else if(LIB.test(e.request.url))e.respondWith(stored(e.request.url).then(r=>r??fetch(e.request).then(x=>store(e.request.url,x))));
});
