/* 인터넷이 없어도 열리게 한다. 새 파일이 있으면 받아 두고 다음에 열 때 쓴다 */
const V='village-eac791d1b5',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('village-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request).then(r=>r||fetch(e.request))))});
