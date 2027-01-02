/*
 * PECTAA Smart Practice Portal — offline-first service worker.
 * Pre-caches the complete split portal so all 16 data parts are available offline.
 * v173 fastload: cached index served instantly (background refresh), precache skips
 * files already cached and downloads the rest in small batches so it does not
 * compete with the page load. Cache name/part version kept so the ~7MB parts
 * and data already on phones are reused instead of re-downloaded.
 */
const APP_CACHE = 'pectaa-mcqs-v172-classsubject';
const FONT_CACHE = 'pectaa-fonts-v1';
const PART_VERSION = '20261227-classsubject-v172';
const PARTS = Array.from({length:16}, (_,i) =>
  `./.portal-deploy-parts/part-${String(i+1).padStart(3,'0')}.txt?v=${PART_VERSION}`
);
const CLASS3_BANK_PARTS = Array.from({length:10}, (_,i) =>
  `./data/class3-final-v25-part-${String(i+1).padStart(2,'0')}.json?v=20261127-class3-v27`
);
const CLASS8_BANK_PARTS = [];
const CLASS8_SLO_REGISTRY = './data/class8-slo-300-staging-20261201.json?v=20261201-class8';
const DATA_PARTS=[1,2,4,5,6,7,8].flatMap(c=>Array.from({length:10},(_,i)=>`./data/class${c}-final-v${c===4?3:1}-part-${String(i+1).padStart(2,'0')}.json?v=20261220-urdu143`));
const APP_SHELL = ['./','./index.html','./manifest.webmanifest','./icon.svg','./Classes_1_to_8_Portal_Ready_MCQ_Data%20(3).json?v=20261122-data85','./Classes_1_to_8_Portal_Ready_MCQ_Data%20(4).json?v=20261122-data85','./data/mcq-update-part-01.txt?v=20261122-data85',...CLASS3_BANK_PARTS,...DATA_PARTS,...PARTS];
const FONT_HOSTS = new Set(['fonts.googleapis.com','fonts.gstatic.com']);

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil((async () => {
    const cache = await caches.open(APP_CACHE);
    const missing = [];
    for (const path of APP_SHELL) {
      if (path === './' || path === './index.html' || !(await cache.match(path))) missing.push(path);
    }
    // Small batches: first visit/update precache must not starve the page load.
    for (let i = 0; i < missing.length; i += 4) {
      await Promise.all(missing.slice(i, i + 4).map(async path => {
        try {
          const response = await fetch(path, (path === './' || path === './index.html') ? {cache:'reload'} : undefined);
          if (response.ok) await cache.put(path, response);
        } catch (_) { /* runtime caching will fill gaps on next online visit */ }
      }));
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('pectaa-mcqs-') && key !== APP_CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const googleFont = FONT_HOSTS.has(url.hostname);
  if (!sameOrigin && !googleFont) return;

  if (googleFont) {
    event.respondWith((async () => {
      const cache = await caches.open(FONT_CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok || response.type === 'opaque') cache.put(request,response.clone()).catch(()=>{});
        return response;
      } catch (_) {
        return new Response('',{status:503,statusText:'Font unavailable offline'});
      }
    })());
    return;
  }

  if (request.mode === 'navigate') {
    // v174: network-first (2.5s timeout) taake header/footer jaisi tabdeeli
    // foran nazar aaye; slow/offline par cached portal fallback hai.
    event.respondWith((async () => {
      const cache = await caches.open(APP_CACHE);
      const cached = (await cache.match('./index.html')) || (await cache.match('./'));
      const network = fetch(request, {cache:'no-cache'}).then(async response => {
        if (response.ok) await cache.put('./index.html', response.clone());
        return response;
      }).catch(() => null);
      if (!cached) {
        const fresh = await network;
        return fresh || new Response('Portal is not available offline yet. Please connect to the internet once and reload.', {status:503, headers:{'Content-Type':'text/plain'}});
      }
      const fresh = await Promise.race([
        network,
        new Promise(resolve => setTimeout(() => resolve(null), 2500))
      ]);
      if (fresh) return fresh;
      event.waitUntil(network);
      return cached;
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(APP_CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok) cache.put(request,response.clone()).catch(()=>{});
      return response;
    } catch (_) {
      return new Response('This portal resource is not available offline yet. Please connect to the internet once and reload the portal.',{
        status:503,statusText:'Offline resource not cached',headers:{'Content-Type':'text/plain; charset=utf-8'}
      });
    }
  })());
});
