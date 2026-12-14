// 파도서재 서비스 워커: 홈 화면 앱이 인터넷이 없어도 열리게 화면 파일을 보관한다.
// 이 파일은 틀이다. `npm run build`가 끝날 때 vite.config.js가 버전과 보관 목록을 채워 sw.js로 내보낸다.
const VERSION = 'd55e180aea13';
const CORE = `padoseojae-core-${VERSION}`;   // 화면을 그리는 데 꼭 필요한 파일(버전마다 새로)
const RUNTIME = 'padoseojae-runtime';         // 소리·글꼴 등 쓰면서 모으는 파일(버전이 바뀌어도 유지)
const PRECACHE = [
  "./",
  "./assets/index-Bd6fMgnc.js",
  "./assets/index-Djwm43tp.css",
  "./bg/sand.webp",
  "./bg/sea.webp",
  "./bg/sky.webp",
  "./bg/waves.webp",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CORE).then((c) => c.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('padoseojae-core-') && k !== CORE) await caches.delete(k);
    await self.clients.claim();
  })());
});

// 화면(index.html): 새 버전을 먼저 받아 보고, 인터넷이 없거나 느리면 보관본을 연다
async function page(req) {
  const cache = await caches.open(CORE);
  try {
    const res = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 4000))]);
    if (res.ok && req.mode === 'navigate') cache.put('./index.html', res.clone());
    return res;
  } catch (err) {
    return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
  }
}

// 이름에 버전이 붙은 파일(assets/index-xxxx.js 등): 보관본이 있으면 그대로
async function hashed(req) {
  const cache = await caches.open(CORE);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}

// 그 밖의 파일(소리·그림·글꼴): 보관본을 바로 쓰고, 뒤에서 새것으로 바꿔 둔다
async function swr(req, e) {
  const core = await caches.match(req, { cacheName: CORE });
  if (core) return core;
  const cache = await caches.open(RUNTIME);
  const hit = await cache.match(req);
  const fresh = fetch(req).then((res) => { if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; });
  if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
  return fresh;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (!url.pathname.startsWith(new URL('./', location).pathname)) return;
    if (req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname)) return e.respondWith(page(req));
    if (url.pathname.endsWith('/sw.js')) return;
    if (url.pathname.includes('/assets/')) return e.respondWith(hashed(req));
    return e.respondWith(swr(req, e));
  }
  if (FONT_HOSTS.includes(url.hostname)) return e.respondWith(swr(req, e));
  // 유튜브·함께 쓰는 글(서버) 등은 손대지 않는다
});
