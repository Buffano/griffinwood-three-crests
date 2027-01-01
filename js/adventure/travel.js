/* Griffinwood: The Three Crests - js/adventure/travel.js
 * The map (walk back to anywhere you have been) and the travel bag (your journey as a code or a file, to keep safe or move to another device).
 * The first half has no page or drawing code, so tests can use it.
 */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis, GW = root.GW = root.GW || {}, V = {};
  // ------------------------------------------------------------------ where things are on the map, in art pixels (170 x 222), and where you arrive
  V.W = 170; V.H = 222;
  V.PINS = { village: [103, 168], castle: [98, 136], quay: [146, 146], academy: [70, 126], canal: [42, 146], oldq: [17, 162], heights: [44, 173], crown: [17, 190], sunken: [44, 201], forest: [150, 174], garden: [136, 201], orchard: [140, 116], stairs: [44, 116], grounds: [36, 90], watch: [73, 154], vault: [73, 184], north: [106, 104], meadow: [76, 84], cliff: [110, 74], hold: [86, 50], star: [86, 20] };
  V.ROADS = [['village', 'castle'], ['castle', 'quay'], ['village', 'academy'], ['village', 'canal'], ['canal', 'oldq'], ['canal', 'heights'], ['heights', 'crown'], ['crown', 'sunken'], ['quay', 'forest'], ['forest', 'garden'], ['quay', 'orchard'], ['academy', 'stairs'], ['stairs', 'grounds'], ['castle', 'watch'], ['watch', 'vault'], ['orchard', 'north'], ['north', 'meadow'], ['meadow', 'cliff'], ['cliff', 'hold'], ['hold', 'star']];
  V.DOOR = { castle: 'royal', quay: 'quay', academy: 'hall', canal: 'canal', oldq: 'oldq', heights: 'heights', crown: 'crown', sunken: 'sunken', forest: 'forest', garden: 'garden', orchard: 'orchard', stairs: 'stairs', grounds: 'court', watch: 'barracks', vault: 'vault', north: 'mossback', meadow: 'meadow', cliff: 'cliff', hold: 'gatehall', star: 'summit' };
  V.been = function (s, c) { return c === 'village' || !!(s.met['in-' + c] || s.done[c]); };
  // ------------------------------------------------------------------ the travel bag
  var TAG = 'GRIFFIN1';
  function sum(t) { var h = 7, i; for (i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 1679616; return ('000' + h.toString(36)).slice(-4); }
  function to64(t) { var b = unescape(encodeURIComponent(t)); return (typeof btoa === 'function' ? btoa(b) : Buffer.from(b, 'binary').toString('base64')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function from64(t) { t = t.replace(/-/g, '+').replace(/_/g, '/'); return decodeURIComponent(escape(typeof atob === 'function' ? atob(t) : Buffer.from(t, 'base64').toString('binary'))); }
  V.pack = function (s) { var b = to64(JSON.stringify(s)); return TAG + '.' + b + '.' + sum(b); };
  V.unpack = function (text, load) {                                                    // -> a clean save, or a word for what is wrong with the code: 'empty', 'other', 'damaged'
    var t = String(text || '').replace(/[\s\u200b]+/g, ''), m; if (!t) return 'empty'; if (t.indexOf(TAG + '.') < 0) return 'other'; m = /GRIFFIN1\.([A-Za-z0-9_-]+)\.([a-z0-9]{4})/.exec(t);
    if (!m || sum(m[1]) !== m[2]) return 'damaged'; try { return load(from64(m[1])) || 'damaged'; } catch (e) { return 'damaged'; }
  };
  GW.AdvTravel = V;
  if (typeof module !== 'undefined' && module.exports) { module.exports = V; return; }

  // ------------------------------------------------------------------ the page
  var U = GW.AdvUI, R = GW.AdvRules, ST = GW.AdvStory, A = GW.AdvArt;
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var made = null, N = 20180;
  function rnd() { N = (N * 16807) % 2147483647; return N / 2147483647; }
  function paint(cv) {
    cv.width = V.W; cv.height = V.H; var g = cv.getContext('2d'), x, y, i, P = V.PINS; N = 20180;
    function d(c, a, b, w, h) { g.fillStyle = c; g.fillRect(Math.round(a), Math.round(b), w || 1, h || 1); }
    for (y = 0; y < V.H; y++) for (x = 0; x < V.W; x++) {
      var wob = Math.sin(x / 9) * 3 + Math.sin(y / 7 + x / 17) * 3, sea = x > 158 + wob * 0.8 + (y < 110 ? 30 : 0) - (y > 134 && y < 160 ? 2 : 0) || y > 213 + wob * 0.5, high = y < 62 + wob * 1.6, hill = y < 96 + wob * 1.4, c;
      if (sea) c = (x + y * 3) % 23 === 0 && rnd() < 0.5 ? '#7fb4c8' : '#4f86a8'; else if (high) c = rnd() < 0.12 ? '#8d86a0' : '#a49db4'; else if (hill) c = rnd() < 0.14 ? '#86a06a' : '#9ab37a'; else c = rnd() < 0.1 ? '#7fae62' : '#8fbf6e'; d(c, x, y);
    }
    function peak(a, b, s) { for (var k = 0; k < s; k++) { d(k < s * 0.38 ? '#f4f0fa' : '#8a7f9c', a - k, b - s + k, k); d(k < s * 0.38 ? '#d5cfe4' : '#6d6382', a, b - s + k, k + 1); } }
    [[20, 30, 20], [46, 24, 17], [64, 38, 16], [128, 30, 22], [150, 46, 18], [108, 30, 15], [24, 62, 15], [52, 60, 15], [134, 70, 14], [158, 84, 13], [8, 84, 12]].forEach(function (p) { peak(p[0], p[1], p[2]); }); peak(86, 46, 34);
    V.ROADS.forEach(function (r) { var a = P[r[0]], b = P[r[1]], n = Math.hypot(a[0] - b[0], a[1] - b[1]), k, bend = (a[0] * 7 + b[1] * 3) % 2 ? 5 : -5; for (k = 0; k < n; k++) { if (k % 4 === 3) continue; var f = k / n, q = Math.sin(f * Math.PI) * bend, px = a[0] + (b[0] - a[0]) * f + q * (b[1] - a[1]) / n, py = a[1] + (b[1] - a[1]) * f - q * (b[0] - a[0]) / n; d('#6e5638', px, py + 1, 2); d('#ecd9a8', px, py, 2); } });
    function tree(a, b, c) { d('#4a3626', a, b, 1, 2); d(c, a - 2, b - 4, 5, 3); d(c, a - 1, b - 6, 3, 2); d('rgba(255,255,255,.22)', a - 1, b - 6, 1, 2); }
    function house(a, b, roof, w) { var i; w = w || 7; d('#efe3c8', a, b, w, 5); d('#c9b896', a + w - 2, b, 2, 5); for (i = 0; i < 4; i++) d(roof, a - 1 + i, b - 1 - i, w + 2 - i * 2); d('#5b4030', a + 2, b + 2, 2, 3); }
    function tower(a, b, h, roof) { var i; d('#cfc8d8', a, b - h, 5, h); d('#a69fb4', a + 3, b - h, 2, h); for (i = 0; i < 5; i++) d(roof, a + Math.floor(i / 2), b - h - 1 - i, 5 - Math.floor(i / 2) * 2); d('#4a4060', a + 2, b - h + 3); }
    for (i = 0; i < 46; i++) { x = 134 + rnd() * 24; y = 160 + rnd() * 46; if (x < 157) tree(x, y, rnd() < 0.5 ? '#3d7446' : '#4f8a50'); }
    for (i = 0; i < 12; i++) tree(122 + (i % 4) * 9, 122 + (i / 4 | 0) * 8, '#c25a44');
    for (i = 0; i < 14; i++) tree(112 + rnd() * 20, 180 + rnd() * 26, '#5f9a50');
    for (i = 0; i < 10; i++) { x = 58 + rnd() * 34; y = 90 + rnd() * 10; d('#f6f2ea', x, y, 3, 2); d('#5a5060', x + 3, y); }
    tower(88, 134, 15, '#b04a4a'); tower(106, 134, 15, '#b04a4a'); d('#cfc8d8', 91, 124, 16, 10); tower(97, 127, 14, '#6a4a9c');
    house(88, 176, '#4f78b0'); house(112, 174, '#b04a4a'); house(98, 182, '#c08a3c'); house(115, 160, '#5f8a4e');
    tower(58, 124, 20, '#3d5f9a'); tower(77, 122, 14, '#3d5f9a'); house(64, 117, '#3d5f9a', 10); house(28, 78, '#4e9a7a', 9);
    for (i = 0; i < 26; i++) { x = 4 + (i % 7) * 8 + (i % 2) * 2; y = 136 + (i / 7 | 0) * 19 + rnd() * 5; house(x, y, ['#5f6f9a', '#7a5f94', '#4f8f9a', '#9a5f6a'][i % 4], 6); } tower(52, 166, 22, '#4f8f9a');
    d('#4f86a8', 0, 155, 58, 2); d('#4f86a8', 28, 138, 2, 74); d('#7fb4c8', 4, 155, 9); d('#7fb4c8', 34, 156, 12);
    d('#7a5a3c', 150, 152, 14, 2); d('#7a5a3c', 153, 154, 1, 3); d('#7a5a3c', 160, 154, 1, 3);
    d('#f4e6b0', 82, 12, 9, 2); d('#ffe27a', 85, 5, 3, 7); d('#ffe27a', 83, 7, 7, 3);
    g.strokeStyle = '#6e5638'; g.lineWidth = 2; g.strokeRect(1, 1, V.W - 2, V.H - 2);
  }
  // S is the scene; go(chapter) is called when the player picks a place to walk to
  V.open = function (S, go) {
    var s = S.S, here = S.place ? S.place.chap : 'village', nx = S.EXTRA.next(s), box = $('map-pins'), pick = null; if (!made) { paint($('map-art')); made = true; } box.textContent = ''; U.show('map', true);
    function info(c) {
      pick = c; [].forEach.call(box.children, function (b) { b.classList.toggle('on', b.dataset.c === c); }); var C = R.CHAPTERS[c], been = V.been(s, c), all, got, asks;
      $('map-name').textContent = c === 'village' ? 'Griffinwood village' : been ? C.name : 'Not found yet'; var t = [];
      if (c !== 'village') { if (!been) t.push(c === nx ? 'This is where the story goes next. Look for ' + C.where + '.' : 'You haven\u2019t been here yet.'); else t.push(s.done[c] ? 'Chapter ' + C.n + ', finished.' : 'Chapter ' + C.n + ': ' + R.chapterCount(s, c) + ' of 3.'); } else t.push('Home.');
      if (been) { all = 0; got = 0; R.PENNIES.forEach(function (p, n) { if ((S.PLACES[p[0]] ? S.PLACES[p[0]].chap : 'village') === c) { all++; if (s.pen.indexOf(n) >= 0) got++; } }); if (all) t.push('Hidden moon pennies: ' + got + ' of ' + all + '.'); asks = Object.keys(R.FAVORS).some(function (k) { var w = ST.CAST[R.FAVORS[k].who]; return !s.fav[k] && w && (S.PLACES[w.area] ? S.PLACES[w.area].chap : 'village') === c && s.done[c]; }); if (asks) t.push('Somebody here could use a hand.'); }
      $('map-text').textContent = t.join(' '); var b = $('map-go'); b.hidden = !been; b.disabled = c === here; b.textContent = c === here ? 'You are here' : 'Walk there';
    }
    Object.keys(V.PINS).forEach(function (c) {
      if (c !== 'village' && !R.CHAPTERS[c].live) return; var p = V.PINS[c], been = V.been(s, c), b = el('button', 'pin' + (been ? '' : ' dim') + (c === nx ? ' next' : '') + (s.done[c] ? ' done' : '')); b.type = 'button'; b.dataset.c = c; b.style.left = p[0] / V.W * 100 + '%'; b.style.top = p[1] / V.H * 100 + '%';
      b.setAttribute('aria-label', (c === 'village' ? 'Griffinwood village' : been ? R.CHAPTERS[c].name : c === nx ? 'The next chapter' : 'Not found yet') + (c === here ? ', you are here' : '')); b.append(el('span', '', c === 'village' ? '\u2302' : been || c === nx ? R.CHAPTERS[c].n : '?'));
      if (c === here) { var f = el('canvas', 'me'); f.width = 26; f.height = 22; A.frame(f, A.hero(s.hero), { anim: 'idle', dir: 'down', f: 0 }); b.append(f); } b.onclick = function () { info(c); }; box.append(b);
    });
    $('map-go').onclick = function () { var c = pick; U.show('map', false); go(c); }; $('map-x').onclick = function () { U.show('map', false); }; info(here); var me = box.querySelector('[data-c="' + here + '"]'); if (me) me.focus({ preventScroll: true });
  };
  // the bag: S may be null (on the title screen, before there is a journey)
  V.bag = function (s, put) {
    U.show('bag', true); $('bag-out').hidden = !s; $('bag-say').textContent = ''; var code = s ? V.pack(s) : '', inp = $('bag-in'), ok = $('bag-load'), ready = null; inp.value = ''; $('bag-code').value = code; function say(t) { $('bag-say').textContent = t; }
    function reset() { ready = null; ok.textContent = 'Use this code'; } reset(); inp.oninput = reset;
    $('bag-copy').onclick = function () { function done() { say('Copied. Paste it somewhere safe, such as a note or a message to yourself.'); } function old() { $('bag-code').select(); var y = false; try { y = document.execCommand('copy'); } catch (e) { /* select it by hand */ } if (y) done(); else say('Press and hold the code to copy it.'); } if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, old); else old(); };
    $('bag-file').onclick = function () {
      var name = 'griffinwood-' + (s.hero.name || 'journey').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.txt', f = null; try { f = new File([code], name, { type: 'text/plain' }); } catch (e) { /* older browser */ }
      if (f && document.body.classList.contains('touch') && navigator.canShare && navigator.canShare({ files: [f] })) return navigator.share({ files: [f] }).then(function () { say('Saved.'); }, function () {});
      var a = el('a'); a.href = URL.createObjectURL(new Blob([code], { type: 'text/plain' })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); say('Saved as ' + name + '.');
    };
    $('bag-pick').onchange = function () { var f = this.files[0]; this.value = ''; if (!f) return; if (f.size > 200000) return say('That file isn\u2019t a Griffinwood journey.'); var r = new FileReader(); r.onload = function () { inp.value = String(r.result); reset(); look(); }; r.readAsText(f); };
    function look() {
      var q = V.unpack(inp.value, R.load), n; if (typeof q === 'string') return say({ empty: 'Paste a code first, or choose a file.', other: 'That isn\u2019t a Griffinwood code. It should start with ' + TAG + '.', damaged: 'Part of that code is missing. Copy all of it and try again.' }[q]);
      n = Object.keys(R.CHAPTERS).filter(function (c) { return q.done[c]; }).length + (q.ended ? 1 : 0); ready = q; say('Found ' + q.hero.name + ', with ' + n + (n === 1 ? ' chapter' : ' chapters') + ' finished.' + (s ? ' This will replace the journey on this device.' : '')); ok.textContent = s ? 'Replace my journey' : 'Play as ' + q.hero.name;
    }
    ok.onclick = function () { if (ready) put(ready); else look(); }; $('bag-x').onclick = function () { U.show('bag', false); }; $('bag-x').focus();
  };
})();
