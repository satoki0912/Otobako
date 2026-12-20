// おとばこ(Otobaco):オフライン用サービスワーカー
// ネットにつながっているときは必ず最新のファイルを取りに行き、つながらないときだけ保存しておいた版を使う
// 版を上げるときは、この VERSION と app.js の VERSION と index.html の otobaco-ver と i18n.js の OTOBACO_I18N_VER を同じ値にする
const VERSION = '4.6.0';
const CACHE = 'otobaco-' + VERSION;
// 変換部品(大きいので別の入れ物に入れ、版を上げても消さない)
const FF_CACHE = 'otobako-ff';
const FF_RE = /\/(ffworker\.js|ffmpeg-\d\.wasm)$/;
const FILES = ['./', './index.html', './app.js', './i18n.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './otobako-link.js', './code.html', './otobaco-optical.js', './liquid-glass.css', './liquid-glass.js'];

self.addEventListener('install', e => {
  // cache:'reload' で、ブラウザに残っている古いファイルを使わず、サーバーから取り直す。1つでも取れなければ全体をやり直す(版が混ざらない)
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(u => new Request(u, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE && k !== FF_CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (FF_RE.test(new URL(req.url).pathname)) {
    e.respondWith(caches.open(FF_CACHE).then(c => c.match(req.url)).then(r => r || fetch(req)));
    return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = () => cache.match(req, {ignoreSearch: true}).then(r => r || (req.mode === 'navigate' ? cache.match('./index.html') : undefined));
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
