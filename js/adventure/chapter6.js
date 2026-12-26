/* Griffinwood: The Three Crests - js/adventure/chapter6.js : the Old Quarter. Mixed into the scene like chapters.js. */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, U = GW.AdvUI, M = GW.AdvChapters, K = GW.AdvKit, iso = K.iso, depth = K.depth, ring = K.ring, sfx = K.sfx, k2 = R.key, SET = M.SET, X = M.EXTRA, prop = X.prop, flat = X.flat;
  R.CHAPTERS.oldq.live = true; X.first.oldq = 'oldq'; X.icon.oldq = 'hours'; X.lead.oldq = 'The Old Quarter is open, past the Rainmarket.'; X.doors.oldq = X.doors.canal;
  M.PLACES.oldq = { chap: 'oldq', map: 'OldQ', js: X.ART.concat('canal', 'oldquarter'), t: 0.42, name: 'The Old Quarter', at: [27, 10], face: 'left', exits: [{ at: [29, 9], to: 'canal', arrive: [4, 12], label: 'Grand Canal' }, { at: [1, 17], to: 'heights', arrive: [6, 18], label: 'Cathedral Heights', need: function (s) { return !!s.done.oldq; }, no: 'The steps up to Cathedral Heights are being scrubbed. They\'ll be dry, or as near as it gets, once the clock is going.' }] };
  M.MAPS.OldQ = { ox: 78000, prep: function (m) { m.layout.washing = m.layout.washing.slice(1); }, gone: ['x2', 'x3', 'x4', 'x5', 'x6', 'h10'],
    free: (function () {
      var gone = ['x2', 'x3', 'x4', 'x5', 'x6', 'h10'], hs = null;
      return function (x, y) {
        var m = GW.OldQ, L = m.layout; if (!hs) { var h = m._state().houses; hs = Object.keys(h).filter(function (k) { return gone.indexOf(k) < 0; }).map(function (k) { return h[k].h; }).map(function (h) { return [h.gx, h.gy, h.o.A, h.o.B]; }).concat([[10.8, 4.6, 1.4, 1.4], [13.4, 8.3, 1.2, 1.2], [18.8, 3.4, 2.4, 0.9]]); }
        if (x > 4.6 && x < 6.4 && y > 12.55 && y < 13.45) return true; if (x < 0.1 || y < 0.1 || x > 29.9 || y > 20.35 || (x > 4.95 && x < 6.05)) return false;
        return !hs.some(function (h) { return x > h[0] - 0.04 && x < h[0] + h[2] + 0.04 && y > h[1] - 0.04 && y < h[1] + h[3] + 0.04; }) && !L.lamps.some(function (l) { return Math.hypot(l[0] - x, l[1] - y) < 0.45; });
      };
    })(),
    lift: function (x, y) { var a = x - 4.6; return a > 0 && a < 1.8 && y > 12.55 && y < 13.45 ? 2 * (6 + 6 * Math.sin(a / 1.8 * Math.PI)) : 0; } };
  function words(S, x, y, t, size) { return S.add.text(x, y, t, { fontFamily: 'Georgia, serif', fontSize: (size || 15) + 'px', fontStyle: 'bold', color: '#fff3c8', stroke: '#2a1d49', strokeThickness: 4 }).setOrigin(0.5).setResolution(2); }

  SET.oldq = function (pl) {
    var S = this, z = S.S.pz, P = R.Pour, B = R.Crates, H = R.Hours, s = S.S;
    // ---- Mabel's three umbrellas
    pl.brolly = [14, 15, 16].map(function (x, i) { pl.block.add(k2(x, 6)); var im = prop(S, x, 6, 'adv-brolly', 'f0', 26 / 28); im.say = words(S, im.x, im.y - 58, '', 13).setDepth(900120); return im; }); pl.from = -1;
    pl.things = [14, 15, 16].map(function (x, i) { return { x: x, y: 6, max: 1.35, bias: -0.7, text: function () { return !s.met.mabel || s.got.water ? '' : pl.from < 0 ? 'Pour from this one' : pl.from === i ? 'Put it back' : 'Pour into this one'; }, fn: function () {
      if (pl.from < 0) { if (!z.pour[i]) return U.toast('That one is empty.'); pl.from = i; sfx('click'); return pl.refresh(); } var n = P.pour(z.pour, pl.from, i), was = pl.from; pl.from = -1;
      if (n) { z.pour = n; [0, 1, 2].forEach(function (j) { S.time.delayedCall(j * 90, function () { ring(700 - j * 90, 0.12); }); }); S.spark(pl.brolly[i].x, pl.brolly[i].y - 40, 0x7cc4e8, 12); K.store(s); } else if (was !== i) U.toast('That one is full already.');
      S.hintRing.setVisible(false); S.refresh(); if (P.solved(z.pour)) S.winItem('water', pl.brolly[1].x, pl.brolly[1].y); } }; });
    // ---- Mister Crane's sliding crates
    var g = S.add.graphics().setDepth(-852), i, n, c;
    function yard(x0, y0, w, h, line) { var q = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]].map(function (c) { return iso(c[0] - 0.5, c[1] - 0.5); }); g.fillStyle(0x3a4870, 0.4); g.fillPoints(q, true); g.lineStyle(4, line, 0.95); g.strokePoints(q, true); }
    yard(B.x0, B.y0, B.W, B.H, 0xb4aac0); g.lineStyle(1, 0x9fb4e0, 0.25); for (i = 1; i < B.W; i++) { var a = iso(B.x0 + i - 0.5, B.y0 - 0.5), b = iso(B.x0 + i - 0.5, B.y0 + B.H - 0.5); g.lineBetween(a.x, a.y, b.x, b.y); } for (i = 1; i < B.H; i++) { a = iso(B.x0 - 0.5, B.y0 + i - 0.5); b = iso(B.x0 + B.W - 0.5, B.y0 + i - 0.5); g.lineBetween(a.x, a.y, b.x, b.y); }
    pl.mats = B.MATS.map(function (n) { var c = B.cell(n); return flat(S, c[0], c[1], 'adv-straw', 'f0'); }); B.POSTS.forEach(function (n) { var c = B.cell(n); pl.block.add(k2(c[0], c[1])); prop(S, c[0], c[1], 'adv-bollard', 'f0', 25 / 29); });
    pl.crates = z.crates.map(function (n) { return prop(S, 0, 0, 'adv-crate', 'f0', 23 / 31); });
    pl.set = function () { pl.crates.forEach(function (im, i) { if (im.cell) pl.block.delete(im.cell); }); pl.crates.forEach(function (im, i) { var c = B.cell(z.crates[i]), p = iso(c[0], c[1]); im.cell = k2(c[0], c[1]); pl.block.add(im.cell); im.setPosition(p.x, p.y).setDepth(depth(c[0], c[1]) + 3); var t = pl.things[3 + i]; if (t) { t.x = c[0]; t.y = c[1]; } }); };
    z.crates.forEach(function (n, i) { pl.things.push({ x: 0, y: 0, max: 1.4, tool: true, text: function () { return s.met.crane && !s.got.books ? 'Push this crate' : ''; }, fn: function () {
      var c = B.cell(z.crates[i]), dx = c[0] - S.px, dy = c[1] - S.py, d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0), n = B.push(z.crates, i, d), im = pl.crates[i]; if (Math.min(Math.abs(dx), Math.abs(dy)) > 0.62) return U.toast('Stand square to one side of it to push.'); if (n < 0) { sfx('close'); return U.toast('It won\'t budge that way.'); }
      var e = B.cell(n), p = iso(e[0], e[1]), far = Math.abs(e[0] - c[0]) + Math.abs(e[1] - c[1]); z.crates[i] = n; K.store(s); S.lock++; S.hintRing.setVisible(false); ring(196, 0.25); S.tweens.add({ targets: im, x: p.x, y: p.y, duration: 90 + far * 85, onUpdate: function (t) { im.setDepth(depth(c[0] + (e[0] - c[0]) * t.progress, c[1] + (e[1] - c[1]) * t.progress) + 3); }, onComplete: function () { S.lock--; sfx('close'); pl.set(); S.refresh(); if (B.MATS.indexOf(n) >= 0) { S.spark(p.x, p.y - 30, 0xf2d27a, 14); ring(587, 0.6); } if (B.solved(z.crates)) S.winItem('books', iso(13, 18).x, iso(13, 18).y); } });
    } }); }); pl.set();
    // ---- the Hour Yard
    yard(H.x0, H.y0, H.W, H.H, 0xf0c24c); function at(n) { return [H.x0 + n % H.W, H.y0 + (n / H.W | 0)]; }
    pl.plates = H.ADD.map(function (v, n) { var c = at(n), im = flat(S, c[0], c[1], 'adv-hourplate', 'f0'); im.kind = n === H.FROM ? 2 : n === H.TO ? 3 : H.BELLS.indexOf(n) >= 0 ? 1 : 0; words(S, im.x, im.y + (im.kind > 1 ? 4 : 0), (v > 0 ? '+' : '\u2212') + Math.abs(v), 14).setDepth(-845); return im; });
    pl.trail = S.add.graphics().setDepth(-846); pl.block.add(k2(22, 15)); pl.dial = prop(S, 22, 15, 'adv-dial', 'f0', 66 / 71); pl.hand = S.add.graphics().setDepth(pl.dial.depth + 0.5); pl.turn = 0; pl.now = words(S, pl.dial.x, pl.dial.y - 150, '').setDepth(900120);
    H.ADD.forEach(function (v, n) { var c = at(n); pl.things.push({ x: c[0], y: c[1], max: 0.75, bias: -0.6, tool: true, text: function () { if (!s.met.nib || s.got.hours) return ''; var j = z.hours.indexOf(n); return j < 0 ? (H.can(z.hours, n) ? 'Wind this plate' : z.hours.length ? '' : 'Start at the sun') : j === z.hours.length - 1 ? 'Unwind this plate' : 'Unwind back to here'; }, fn: function () {
      var j = z.hours.indexOf(n); S.hintRing.setVisible(false); if (j >= 0) { z.hours.length = j === z.hours.length - 1 ? j : j + 1; sfx('pop'); } else if (H.can(z.hours, n)) { z.hours.push(n); ring([392, 440, 494, 587, 659, 740, 784][z.hours.length % 7], 0.4); if (H.BELLS.indexOf(n) >= 0) ring(1175, 1.2); } else return U.toast('The path starts at the sun, by the dial.'); K.store(s); S.refresh();
      if (H.solved(z.hours)) S.winItem('hours', iso(22, 17.5).x, iso(22, 17.5).y); else if (n === H.TO && j < 0) U.toast(H.BELLS.every(function (b) { return z.hours.indexOf(b) >= 0; }) ? 'The clock says ' + H.time(z.hours) + '. It has to say twelve at the moon.' : 'The clock won\'t strike. There\'s a gold bell you haven\'t been over.', 4200); } }); });
    pl.refresh = function () {
      pl.brolly.forEach(function (im, i) { var v = z.pour[i]; im.setFrame('f' + (i * 5 + (v ? Math.max(1, Math.round(v / P.CAP[i] * 4)) : 0))); im.say.setText(v + ' / ' + P.CAP[i]).setVisible(!!s.met.mabel && !s.got.water); if (pl.from === i) im.setTint(0xffe9a0); else im.clearTint(); });
      pl.mats.forEach(function (m, i) { m.setFrame(z.crates.indexOf(B.MATS[i]) >= 0 ? 'f1' : 'f0'); });
      pl.plates.forEach(function (im, n) { im.setFrame('f' + (im.kind * 2 + (z.hours.indexOf(n) >= 0 ? 1 : 0))); }); var g = pl.trail; g.clear(); g.lineStyle(5, 0xffffff, 0.75); z.hours.forEach(function (n, i) { if (i) { var a = pl.plates[z.hours[i - 1]], b = pl.plates[n]; g.lineBetween(a.x, a.y, b.x, b.y); } });
      pl.aim = z.hours.reduce(function (t, n) { return t + H.ADD[n]; }, 0); pl.now.setText(H.time(z.hours) + ' o\'clock').setVisible(!!s.met.nib);
    };
    pl.tick = function (now, dt) { pl.turn += ((pl.aim || 0) - pl.turn) * Math.min(1, dt * 6); var a = pl.turn / 6 * Math.PI, x = pl.dial.x, y = pl.dial.y - 95, g = pl.hand; g.clear(); g.lineStyle(4, 0x3a2c50, 1); g.lineBetween(x, y, x + Math.sin(a) * 20, y - Math.cos(a) * 20); g.lineStyle(2, 0x8a3a5a, 1); g.lineBetween(x, y, x + Math.sin(a * 12) * 25, y - Math.cos(a * 12) * 25); g.fillStyle(0xb98a2a, 1); g.fillCircle(x, y, 4); };
  };
  function say(S, it, f, l) { S.say(l || ST[ST.ITEMS[it].who].hint, f); }
  X.hint.water = function (S) { var m = R.Pour.solve(S.S.pz.pour), N = ['the twelve', 'the seven', 'the five'], pl = S.place; if (m && m.length) say(S, 'water', function () { S.mark(pl.brolly[m[0][0]], 14 + m[0][0], 7); }, [['mabel', 'From here, I\'d pour ' + N[m[0][0]] + ' into ' + N[m[0][1]] + '. ' + (m.length > 1 ? 'Then it\'s about ' + (m.length - 1) + ' more.' : 'And that\'s it!')]]); };
  X.reset.water = function (S) { S.S.pz.pour = R.Pour.START.slice(); S.place.from = -1; };
  X.hint.books = function (S) { var z = S.S.pz, m = R.Crates.solve(z.crates); if (!m || !m.length) return S.say([['crane', 'Ah. I believe they are properly stuck. Let us start again.']], function () { S.resetFor('books'); }); say(S, 'books', function () { S.mark(S.place.crates[m[0].i], m[0].from[0], m[0].from[1]); }); };
  X.reset.books = function (S) { S.S.pz.crates = R.Crates.START.slice(); S.place.set(); if (!S.place.open(Math.round(S.px), Math.round(S.py))) { S.px = 9; S.py = 16; S.put(); } };
  X.hint.hours = function (S) { var H = R.Hours, l = S.S.pz.hours.slice(), f, n; while (!(f = H.finish(l))) l.pop(); n = l.length === S.S.pz.hours.length ? f[l.length] : l[l.length - 1]; if (n == null) n = H.FROM; say(S, 'hours', function () { S.mark(S.place.plates[n], H.x0 + n % H.W, H.y0 + (n / H.W | 0)); }, l.length === S.S.pz.hours.length ? null : [['nib', 'It went wrong a little way back. Unwind to there, where it\'s shining.']]); };
  X.reset.hours = function (S) { S.S.pz.hours = []; };
  X.finale.oldq = function (S, pl) { pl.t = 0.61; S.time.delayedCall(20000, function () { pl.t = pl.def.t; }); };
})();
