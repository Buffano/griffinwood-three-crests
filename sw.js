/* Griffinwood: The Three Crests - sw.js : keeps a whole copy of the game on the device, so it plays without internet.
 * tools/build-site.sh fills in VERSION and FILES. Each release has a store of its own, and a page only ever gets scripts from the release it came from.
 * Other games live on this same web address, so this only ever touches stores that start with OURS.
 */
'use strict';
var VERSION = 'dev', FILES = [];
var OURS = 'griffinwood-three-crests-', MINE = OURS + VERSION;
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(MINE).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {                                       // keep this release and the one before it, for a page that is still open
  e.waitUntil(caches.keys().then(function (k) { var old = k.filter(function (n) { return n.indexOf(OURS) === 0 && n !== MINE; }); return Promise.all(old.slice(0, -1).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); }));
});
function kept(store, url) { return caches.has(store).then(function (y) { return y ? caches.open(store).then(function (c) { return c.match(url.origin + url.pathname); }) : undefined; }); }
self.addEventListener('fetch', function (e) {
  var q = e.request, url = new URL(q.url); if (q.method !== 'GET' || url.origin !== self.location.origin || VERSION === 'dev') return;
  if (q.mode === 'navigate') {                                                          // the page itself: the newest one if it comes quickly, or else the kept one
    e.respondWith(new Promise(function (done) {
      var late = setTimeout(mine, 3500, null); function mine(r) { clearTimeout(late); kept(MINE, url).then(function (k) { if (k) done(k); else if (r) done(r); else if (!net) done(Response.error()); else net.then(done, function () { done(Response.error()); }); }); }
      var net = fetch(q.url, { cache: 'no-cache' }); net.then(function (r) { clearTimeout(late); if (r.ok) done(r); else mine(r); }, function () { net = null; mine(null); });
    })); return;
  }
  var v = url.searchParams.get('v'); e.respondWith(kept(OURS + (v || VERSION), url).then(function (k) { return k || fetch(q); }));
});
