// SPIRA · service worker: zapamiętuje apkę, żeby działała bez internetu.
// Przy każdej nowej wersji zmienia się VERSION, a telefon pobiera pliki od nowa.
const VERSION="spira-v7.1";
const FILES=["./", "index.html", "manifest.json", "mp4-muxer.js", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "jetbrains-mono-latin-500-normal.woff2", "jetbrains-mono-latin-ext-500-normal.woff2", "outfit-latin-300-normal.woff2", "outfit-latin-400-normal.woff2", "outfit-latin-600-normal.woff2", "outfit-latin-700-normal.woff2", "outfit-latin-ext-300-normal.woff2", "outfit-latin-ext-400-normal.woff2", "outfit-latin-ext-600-normal.woff2", "outfit-latin-ext-700-normal.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
