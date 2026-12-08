/* 토마스 다국어말하기연습기 — 오프라인 캐시 */
var CACHE = 'thomas-ml-v3-6-1';
var CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './privacy.html'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function put(req, res) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); return res; }
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin === self.location.origin) {
    if (u.pathname.indexOf('/.well-known/') >= 0) return;
    /* 앱 파일: 최신 버전을 먼저, 인터넷이 없으면 저장본 */
    e.respondWith(fetch(r).then(function (res) { return res.ok ? put(r, res) : res; }).catch(function () {
      return caches.match(r).then(function (m) { return m || caches.match('./index.html'); });
    }));
    return;
  }
  /* 외부 도구(병음·번체·월핑)와 글꼴: 한 번 받으면 저장해 두고 재사용 */
  if (/cdn\.jsdelivr\.net|unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com/.test(u.host)) {
    e.respondWith(caches.match(r).then(function (m) { return m || fetch(r).then(function (res) { return put(r, res); }); }));
  }
});
