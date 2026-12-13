// Offline-Cache: Seite zuerst aus dem Netz (für Updates), alles andere zuerst aus dem Cache.
// Wird beim Build ausgefüllt (vite.config.ts): Version und Liste aller Dateien.
const CACHE = 'uno-analyzer-mxlrwegn';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', ...["./assets/index-BD3YQO2p.js","./assets/index-BBsvG9Mo.css","./assets/lilita-one-latin-400-normal-87r-Z-Re.woff2","./assets/lilita-one-latin-400-normal-DXkechA3.woff","./assets/mcWorker-DZowtqyw.js","./assets/nunito-cyrillic-700-normal-DP36NgGt.woff2","./assets/nunito-cyrillic-700-normal-DfHRUDv-.woff","./assets/nunito-cyrillic-800-normal-D3igD7Kl.woff2","./assets/nunito-cyrillic-800-normal-DymMgApb.woff","./assets/nunito-cyrillic-900-normal-CWPcV0_V.woff2","./assets/nunito-cyrillic-900-normal-Dr1fjxoU.woff","./assets/nunito-cyrillic-ext-700-normal-BuR0mlCG.woff2","./assets/nunito-cyrillic-ext-700-normal-DfoqN4Gs.woff","./assets/nunito-cyrillic-ext-800-normal-B-cvGohL.woff2","./assets/nunito-cyrillic-ext-800-normal-pjRatrRO.woff","./assets/nunito-cyrillic-ext-900-normal-BLeVovcl.woff2","./assets/nunito-cyrillic-ext-900-normal-DKFql_-q.woff","./assets/nunito-latin-700-normal-Dort48En.woff2","./assets/nunito-latin-700-normal-OcDqTBcA.woff","./assets/nunito-latin-800-normal-D-J0wlBY.woff","./assets/nunito-latin-800-normal-Dz8SOQK_.woff2","./assets/nunito-latin-900-normal-BVB1fGs6.woff2","./assets/nunito-latin-900-normal-CVn49sIn.woff","./assets/nunito-latin-ext-700-normal-BWeMsAzO.woff2","./assets/nunito-latin-ext-700-normal-D4woHhbd.woff","./assets/nunito-latin-ext-800-normal-CDcxIxx8.woff","./assets/nunito-latin-ext-800-normal-CtU8tJOV.woff2","./assets/nunito-latin-ext-900-normal-CTBZd6bf.woff","./assets/nunito-latin-ext-900-normal-Dllsvgjo.woff2","./assets/nunito-vietnamese-700-normal-C9SQsXvj.woff","./assets/nunito-vietnamese-700-normal-Ch8EUCfz.woff2","./assets/nunito-vietnamese-800-normal-D_CZYdm9.woff2","./assets/nunito-vietnamese-800-normal-Dz0hZPb5.woff","./assets/nunito-vietnamese-900-normal-D6LWQAy_.woff2","./assets/nunito-vietnamese-900-normal-WV2-fBew.woff","./assets/press-start-2p-cyrillic-400-normal-DBn7fddJ.woff2","./assets/press-start-2p-cyrillic-ext-400-normal-CIYZrvmP.woff2","./assets/press-start-2p-greek-400-normal-DQfalijU.woff2","./assets/press-start-2p-latin-400-normal-KLytu4cr.woff","./assets/press-start-2p-latin-400-normal-_wFEWmAB.woff2","./assets/press-start-2p-latin-ext-400-normal-DBgyq7ky.woff","./assets/press-start-2p-latin-ext-400-normal-DpfYvR5A.woff2","./assets/vt323-latin-400-normal-Dqn9ZSPj.woff","./assets/vt323-latin-400-normal-wDgJuOC9.woff2","./assets/vt323-latin-ext-400-normal-DqOq58ri.woff","./assets/vt323-latin-ext-400-normal-iUdYUaX4.woff2","./assets/vt323-vietnamese-400-normal-D0VnvwZ9.woff2","./assets/vt323-vietnamese-400-normal-D_5Q7Vcv.woff"]];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((r) => {
          const copy = r.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          return r;
        })
        .catch(() => caches.match('./index.html')),
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((r) => {
          if (r.ok) {
            const copy = r.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return r;
        }),
    ),
  );
});
