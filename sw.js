const C='backroad-1',T='backroad-tiles',MAX=700;
const F=['./','manifest.webmanifest','geo.json','leaflet.js','leaflet.css','icon-192.png','icon-512.png','apple-touch-icon.png',...['barlow','barlow-condensed'].flatMap((n,i)=>(i?[600,700]:[500,600]).flatMap(w=>['latin','latin-ext'].map(s=>`${n}-${s}-${w}-normal.woff2`)))];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('backroad-')&&x!==C&&x!==T).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Map pictures you have already seen stay for offline use, for a week before they are refreshed.
async function tile(q){const c=await caches.open(T),h=await c.match(q);if(h&&Date.now()-new Date(h.headers.get('date')||0)<6048e5)return h;
  try{const r=await fetch(q);if(r.ok){await c.put(q,r.clone());if(Math.random()<.03){const k=await c.keys();await Promise.all(k.slice(0,Math.max(0,k.length-MAX)).map(x=>c.delete(x)))}}return r}catch(x){if(h)return h;throw x}}
// The app opens instantly from the saved copy, and refreshes that copy in the background.
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;if(u.hostname==='tile.openstreetmap.org'){e.respondWith(tile(q));return}if(u.origin!==location.origin)return;
  const k=q.mode==='navigate'?'./':q;const net=fetch(q).then(async r=>{if(r.ok&&!r.redirected)(await caches.open(C)).put(k,r.clone());return r});e.respondWith(caches.match(k).then(h=>h||net));e.waitUntil(net.catch(()=>{}))});
