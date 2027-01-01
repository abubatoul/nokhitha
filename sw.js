// ملف التشغيل بدون نت. غيّر رقم النسخة مع كل تحديث.
const V='nokhitha-40';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "tawash-0.webp", "tawash-1.webp", "tawash-2.webp", "nas-1.webp", "nokh-1.webp", "gharib-1.webp", "q1-1.webp", "q2-1.webp", "q3-1.webp", "q4-1.webp", "q5-1.webp", "q6-1.webp", "nhy-1.webp", "khsm-1.webp", "flq-1.webp", "bhr-1.webp", "aref-ruqaa-arabic-700-normal.woff2", "tajawal-arabic-500-normal.woff2", "tajawal-arabic-700-normal.woff2", "tajawal-arabic-800-normal.woff2", "tajawal-latin-500-normal.woff2", "tajawal-latin-700-normal.woff2", "tajawal-latin-800-normal.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)))});
// يمسح نسخ اللعبة القديمة بس، وما يلمس ملفات أي تطبيق ثاني على نفس الموقع
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('nokhitha-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 const put=r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(q,c)))}return r};
 if(q.mode==='navigate')e.respondWith(fetch(q).then(put).catch(()=>caches.open(V).then(async c=>await c.match(q,{ignoreSearch:true})||c.match('./'))));
 else e.respondWith(caches.open(V).then(c=>c.match(q)).then(r=>r||fetch(q).then(put)))});
