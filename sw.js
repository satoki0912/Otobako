// おとばこ:オフライン用サービスワーカー
// ネットにつながっているときは必ず最新のファイルを取りに行き、つながらないときだけ保存しておいた版を使う
const VERSION = '2.4';
const CACHE = 'otobako-' + VERSION;
const FILES = ['./', './index.html', './app.js', './i18n.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  // cache:'reload' で、ブラウザに残っている古いファイルを使わず、サーバーから取り直す
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(u => new Request(u, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = () => cache.match(req, {ignoreSearch: true}).then(r => r || cache.match('./index.html'));
    try {
      // 4秒以内に返ってこなければ保存版を使う(電波の弱いリンクでもすぐ開けるように)
      const net = fetch(req.url, {cache: 'no-cache'}).then(res => {
        if (res.ok) cache.put(req, res.clone()).catch(() => {});
        return res;
      });
      const timeout = new Promise(r => setTimeout(() => r(null), 4000));
      const res = await Promise.race([net, timeout]);
      if (res) return res;
      return (await cached()) || await net;
    } catch {
      return (await cached()) || Response.error();
    }
  })());
});
