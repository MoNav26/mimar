/* Mimar offline service worker for the web version. The build fills in the version and files. */
const VERSION = "1.54.2";
const FILES = ["./","./assets/DrawingsView-CSwOg_9T.js","./assets/Plan3DView-hh2-IToL.js","./assets/dimStyle-CejawWZ_.js","./assets/exportPng-C5cCBuhj.js","./assets/exportSheets-D_teTaHz.js","./assets/files-CyE4VBKU.js","./assets/html2canvas-BM5yyqGY.js","./assets/ibm-plex-mono-cyrillic-400-normal-BSMlKf0J.woff2","./assets/ibm-plex-mono-cyrillic-400-normal-CEL4l2ZJ.woff","./assets/ibm-plex-mono-cyrillic-500-normal-Ael50iVv.woff","./assets/ibm-plex-mono-cyrillic-500-normal-Bq9vWWag.woff2","./assets/ibm-plex-mono-cyrillic-ext-400-normal-DMdlQ8Kv.woff","./assets/ibm-plex-mono-cyrillic-ext-400-normal-xuaO2J-f.woff2","./assets/ibm-plex-mono-cyrillic-ext-500-normal-BIfNGwUT.woff","./assets/ibm-plex-mono-cyrillic-ext-500-normal-BqneJy0T.woff2","./assets/ibm-plex-mono-latin-400-normal-CvHOgSBP.woff","./assets/ibm-plex-mono-latin-400-normal-DMJ8VG8y.woff2","./assets/ibm-plex-mono-latin-500-normal-CB9ihrfo.woff","./assets/ibm-plex-mono-latin-500-normal-DSY6xOcd.woff2","./assets/ibm-plex-mono-latin-ext-400-normal-BmRBH3aV.woff2","./assets/ibm-plex-mono-latin-ext-400-normal-D3D2R8hC.woff","./assets/ibm-plex-mono-latin-ext-500-normal-CAhNIIs5.woff2","./assets/ibm-plex-mono-latin-ext-500-normal-CZ70TYgx.woff","./assets/ibm-plex-mono-vietnamese-400-normal-BulugwFq.woff2","./assets/ibm-plex-mono-vietnamese-400-normal-DDuiU_S-.woff","./assets/ibm-plex-mono-vietnamese-500-normal-C8zxqsMH.woff","./assets/ibm-plex-mono-vietnamese-500-normal-DZ4AoWbu.woff2","./assets/index-CIkcJvCf.css","./assets/index-CNqHblCD.js","./assets/index.es-DjowoK7n.js","./assets/instrument-sans-latin-ext-wdth-normal-C5E2Gvlv.woff2","./assets/instrument-sans-latin-wdth-normal-BVScPF0l.woff2","./assets/jspdf.es.min-C3Bhr3Ce.js","./assets/layers-C0Wjrzrp.js","./assets/levels-CeCFS4yO.js","./assets/meshes-DLu3WNxX.js","./assets/picture-UnVlQOa0.js","./assets/preload-helper-uBIymjUX.js","./assets/purify.es-Bvo9QlJ8.js","./assets/react-DK6rpPfu.js","./assets/rolldown-runtime-CbXtAM7H.js","./assets/server.browser-BhRUPrMT.js","./assets/sheet-COMAlWWf.js","./assets/source-BnuXEWXp.js","./assets/sun-D3ME0LlR.js","./assets/textures/brick.png","./assets/textures/concrete.png","./assets/textures/marble.png","./assets/textures/wood.png","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./index.html","./manifest.webmanifest"];
const CACHE = `mimar-${VERSION}`;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith('mimar-') && k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

// The page asks the new version to take over when the user chooses to update.
self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  // Pages: the network first (so a reload shows the latest), the saved copy when offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match('./index.html', { ignoreSearch: true }).then((r) => r || caches.match('./')),
      ),
    );
    return;
  }
  // Everything else is named by its contents, so the saved copy is always right.
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(
      (hit) =>
        hit ||
        fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        }),
    ),
  );
});
