var C="pilapick-v8";
var F=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-180.png","./css/styles.css","./js/config.js","./js/constants.js","./js/regions.js","./js/state.js","./js/utils.js","./js/ui.js","./js/priority.js","./js/schedule.js","./js/views.js","./js/auth.js","./js/app.js"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
/* 같은 사이트의 GET 요청만 캐시합니다. Supabase 등 외부 요청(로그인·프로필)은 건드리지 않습니다. */
self.addEventListener("fetch",function(e){var q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==self.location.origin)return;e.respondWith(fetch(q).then(function(r){var c=r.clone();caches.open(C).then(function(x){x.put(q,c)});return r}).catch(function(){return caches.match(q)}))});
