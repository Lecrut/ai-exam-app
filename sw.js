// pliki czytane z pamięci telefonu; nowa wersja wchodzi przy następnym otwarciu
const W='trener-4ff490b547',P=["./", "app.css", "app.js", "droga.js", "f/e4.woff2", "f/e6.woff2", "f/e7.woff2", "f/e8.woff2", "f/l4.woff2", "f/l6.woff2", "f/l7.woff2", "f/l8.woff2", "fachowo.js", "i/180.png", "i/192.png", "i/512.png", "index.html", "manifest.webmanifest", "nowe.js", "opisy.js", "przypadki.js", "qrcode.js", "sceny1.js", "sceny2.js", "sceny3.js", "slownik.js", "tresc.js", "wnioski.js", "zajecia.js", "zakres.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(W).then(c=>c.addAll(P.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trener-')&&x!==W).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(W).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
