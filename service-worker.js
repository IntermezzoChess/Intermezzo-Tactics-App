const CACHE = 'imz-v1.0.11-20261205-2320';
// Bump CACHE on every release. Same-origin app files are fetched network-first so an edited
// styles.css/app.js is picked up on the next reload while online; the cache is the offline fallback.
const LOCAL = [
  './','./index.html','./styles.css','./app.js','./candidate_bank.js','./stockfish_engine.js','./manifest.webmanifest',
  './favicon.ico','./assets/app-icon.ico','./assets/app-icon-header.png','./assets/app-icon-64.png','./assets/app-icon-192.png','./assets/app-icon-256.png','./assets/app-icon-512.png',
  './assets/pieces/modern/bB.svg',
  './assets/pieces/modern/bK.svg',
  './assets/pieces/modern/bN.svg',
  './assets/pieces/modern/bP.svg',
  './assets/pieces/modern/bQ.svg',
  './assets/pieces/modern/bR.svg',
  './assets/pieces/modern/wB.svg',
  './assets/pieces/modern/wK.svg',
  './assets/pieces/modern/wN.svg',
  './assets/pieces/modern/wP.svg',
  './assets/pieces/modern/wQ.svg',
  './assets/pieces/modern/wR.svg',
  './assets/pieces/outline/bB.svg',
  './assets/pieces/outline/bK.svg',
  './assets/pieces/outline/bN.svg',
  './assets/pieces/outline/bP.svg',
  './assets/pieces/outline/bQ.svg',
  './assets/pieces/outline/bR.svg',
  './assets/pieces/outline/wB.svg',
  './assets/pieces/outline/wK.svg',
  './assets/pieces/outline/wN.svg',
  './assets/pieces/outline/wP.svg',
  './assets/pieces/outline/wQ.svg',
  './assets/pieces/outline/wR.svg'
];
const REMOTE = [
  'https://cdn.jsdelivr.net/npm/@lichess-org/chessground@10.1.1/assets/chessground.base.css',
  'https://cdn.jsdelivr.net/npm/@lichess-org/chessground@10.1.1/assets/chessground.brown.css',
  'https://cdn.jsdelivr.net/npm/@lichess-org/chessground@10.1.1/assets/chessground.cburnett.css',
  'https://cdn.jsdelivr.net/npm/@lichess-org/chessground@10.1.1/dist/chessground.min.js',
  'https://cdn.jsdelivr.net/npm/chess.js@1.4.0/dist/esm/chess.js'
];
self.addEventListener('install', event => {
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(LOCAL);
    await Promise.allSettled(REMOTE.map(async url=>{const r=await fetch(url,{mode:'cors'});if(r.ok)await cache.put(url,r.clone());}));
    self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{for(const key of await caches.keys())if(key!==CACHE&&key.startsWith('imz-'))await caches.delete(key);await self.clients.claim();})());
});
self.addEventListener('fetch', event => {
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  const sameOrigin=url.origin===self.location.origin;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(sameOrigin){
      // Network-first for the app shell: always current when online, cached copy when offline.
      try{
        const response=await fetch(event.request,{cache:'no-cache'});
        if(response&&response.ok)cache.put(event.request,response.clone()).catch(()=>{});
        return response;
      }catch(err){
        const cached=await caches.match(event.request);
        if(cached)return cached;
        if(event.request.mode==='navigate'){const fallback=await caches.match('./index.html');if(fallback)return fallback;}
        throw err;
      }
    }
    // Versioned CDN dependencies never change: cache-first.
    const cached=await caches.match(event.request);
    if(cached)return cached;
    const response=await fetch(event.request);
    if(response&&(response.ok||response.type==='opaque'))cache.put(event.request,response.clone()).catch(()=>{});
    return response;
  })());
});
