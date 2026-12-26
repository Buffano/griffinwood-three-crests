/* Griffinwood: The Three Crests - js/adventure/chapter7.js : Cathedral Heights. Mixed into the scene like chapters.js. */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, U = GW.AdvUI, M = GW.AdvChapters, K = GW.AdvKit, iso = K.iso, ring = K.ring, sfx = K.sfx, k2 = R.key, SET = M.SET, X = M.EXTRA, prop = X.prop;
  R.CHAPTERS.heights.live = true; X.first.heights = 'heights'; X.icon.heights = 'bells'; X.lead.heights = 'The steps to Cathedral Heights are open, past the Ink Canal.'; X.doors.heights = X.doors.canal;
  M.PLACES.heights = { chap: 'heights', map: 'Heights', js: X.ART.concat('canal', 'oldquarter', 'heights'), t: 0.42, name: 'Cathedral Heights', at: [6, 18], face: 'right', exits: [{ at: [5, 20], to: 'oldq', arrive: [2, 17], label: 'Old Quarter' }, { at: [29, 5], to: 'crown', arrive: [3, 20], label: 'The Crown', need: function (s) { return !!s.done.heights; }, no: 'The road over the rooftops goes to the palace. "BY INVITATION", says the sign. Folio might know somebody.' }] };
  M.MAPS.Heights = { ox: 84000, gone: ['h11', 'h8'], hide: [[13.4, 12.2], [17.0, 6.4]], prep: function (m) { var L = m.layout; L.lamps = [[4.0, 17.4], [14.6, 17.2], [16.2, 13.0], [16.0, 9.8], [9.4, 7.6], [20.4, 5.4]]; L.trough = { gx: 2.0, gy: 18.0 }; L.benches = [[3.6, 16.0]]; L.roses = L.roses.filter(function (r) { return r[0] < 8; }); L.exitW = { gx: 3.6, gy: 19.6 }; },
    up: function (x, y) { return GW.Heights.zAt(x, y) * 2; },
    free: (function () {
      var solid = null, C = [[7, 10, 11.6, 5.35], [12.5, 14, 15.6, 10.7]];
      return function (x, y) {
        if (!solid) { var L = GW.Heights.layout; solid = X.solid(X.keep('Heights', ['h11', 'h8']), [[6, 0.4, 10, 4.2], [17.6, 2.2, 2.2, 2.2], [4.4, 9.2, 1.2, 1.2], [2, 7.5, 6, 0.6], [2, 11.4, 6, 0.6], [2, 17.9, 1.4, 0.7]], L.lamps); }
        if (x < 0.1 || y < 0.1 || x > 29.9 || y > 20.35) return false;
        for (var i = 0; i < 2; i++) { var c = C[i], on = x > c[1] + 0.05 && x < c[2] - 0.05; if (Math.abs(y - c[0]) < 0.14 && !on) return false; if (y > c[3] && y < c[0] && (Math.abs(x - c[1]) < 0.1 || Math.abs(x - c[2]) < 0.1)) return false; }
        return !solid(x, y);
      };
    })() };

  SET.heights = function (pl) {
    var S = this, z = S.S.pz, s = S.S, C = R.Choir, B = R.Bells, Q = R.Roses, NOTE = [262, 294, 330, 392, 440, 523], i; pl.things = [];
    // ---- the choir
    pl.frogs = [1, 2, 3, 4, 5, 6].map(function (n) { var im = prop(S, 8, 10, 'adv-frog', 'f' + (n - 1) * 2, 24 / 26); im.no = X.words(S, 0, 0, String(n), 15).setDepth(900120); im.n = n; return im; });
    for (i = 0; i < 6; i++) pl.block.add(k2(8 + i, 10));
    function stand(ani) { z.choir.forEach(function (n, i) { var im = pl.frogs[n - 1], p = iso(8 + i, 10), d = GW.depth(8 + i, 10) + 3; if (ani && (Math.abs(im.x - p.x) > 2)) { S.tweens.add({ targets: im, x: p.x, duration: 420, ease: 'Sine.easeInOut' }); S.tweens.add({ targets: im, y: p.y - 34, duration: 210, yoyo: false, ease: 'Quad.easeOut', onComplete: function () { S.tweens.add({ targets: im, y: p.y, duration: 210, ease: 'Quad.easeIn' }); im.setDepth(d); } }); } else im.setPosition(p.x, p.y).setDepth(d); }); }
    stand();
    [0, 1, 2, 3, 4, 5].forEach(function (i) { pl.things.push({ x: 8 + i, y: 10, max: 1.4, bias: -0.4, text: function () { return s.met.viola && !s.got.choir && i ? 'Speak to this frog' : ''; }, fn: function () {
      z.choir = C.flip(z.choir, i); K.store(s); S.lock++; S.hintRing.setVisible(false); z.choir.slice(0, i + 1).forEach(function (n, j) { S.time.delayedCall(j * 70, function () { ring(NOTE[n - 1], 0.3); }); }); stand(true); S.time.delayedCall(480, function () { S.lock--; if (C.solved(z.choir)) { pl.sing = S.now + 6000; NOTE.forEach(function (f, j) { S.time.delayedCall(j * 170, function () { ring(f, 0.7); }); }); S.winItem('choir', iso(10.5, 10).x, iso(10.5, 10).y); } }); } }); });
    // ---- the bells
    pl.bells = [0, 1, 2, 3, 4].map(function (i) { pl.block.add(k2(13 + i, 5)); return prop(S, 13 + i, 5, 'adv-bigbell', 'f' + i * 2, 45 / 48); });
    pl.bells.forEach(function (im, i) { pl.things.push({ x: 13 + i, y: 5, max: 1.4, bias: -0.4, tool: true, text: function () { return s.met.toll && !s.got.bells ? 'Pull this rope' : ''; }, fn: function () {
      var n = B.pull(z.bells, i); if (!n) { sfx('close'); return U.toast('It won\'t shift. The bell just before it has to be up, and every one before that down.', 4200); } z.bells = n; K.store(s); S.hintRing.setVisible(false); ring([784, 659, 523, 392, 262][i], n[i] ? 1.6 : 0.5); S.tweens.add({ targets: im, angle: { from: -5, to: 0 }, duration: 350, ease: 'Elastic.easeOut' }); S.refresh(); if (B.solved(n)) S.winItem('bells', iso(15, 5).x, iso(15, 5).y); } }); });
    // ---- the roses
    X.yard(S, Q.x0, Q.y0, Q.N, Q.N, 0x9a6a42, 0x4a3428, 0.55); function at(n) { return [Q.x0 + n % Q.N, Q.y0 + (n / Q.N | 0)]; }
    Q.PUDDLES.forEach(function (n) { var c = at(n), p = iso(c[0], c[1]); S.add.ellipse(p.x, p.y, 44, 20, 0x6f9ad0, 0.9).setDepth(-847); S.add.ellipse(p.x - 6, p.y - 3, 16, 5, 0xd8ecff, 0.9).setDepth(-846); });
    pl.sight = S.add.graphics().setDepth(-846); pl.pots = [0, 1, 2, 3, 4, 5].map(function () { return prop(S, 6, 14, 'adv-rose', 'f0', 21 / 23); });
    for (i = 0; i < 36; i++) (function (n) { var c = at(n); pl.things.push({ x: c[0], y: c[1], max: 0.75, bias: -0.6, text: function () { return !s.met.ambrose || s.got.roses || Q.PUDDLES.indexOf(n) >= 0 ? '' : z.roses.indexOf(n) >= 0 ? 'Pick this rose up' : z.roses.length < 6 ? 'Put a rose here' : ''; }, fn: function () {
      var j = z.roses.indexOf(n); S.hintRing.setVisible(false); if (j >= 0) { z.roses.splice(j, 1); sfx('pop'); } else { z.roses.push(n); sfx('click'); } K.store(s); S.refresh(); if (Q.solved(z.roses)) S.winItem('roses', iso(10.5, 16.5).x, iso(10.5, 16.5).y); else if (z.roses.length === 6) U.toast('All six are out, but some of them can see each other.'); } }); })(i);
    pl.refresh = function () {
      pl.bells.forEach(function (im, i) { im.setFrame('f' + (i * 2 + z.bells[i])); });
      var sad = Q.sad(z.roses), g = pl.sight; g.clear(); g.lineStyle(3, 0xe0708a, 0.6); z.roses.forEach(function (a, i) { z.roses.slice(i + 1).forEach(function (b) { if (!Q.sees(a, b)) return; var c = at(a), d = at(b), p = iso(c[0], c[1]), q = iso(d[0], d[1]); g.lineBetween(p.x, p.y, q.x, q.y); }); });
      pl.pots.forEach(function (im, i) { var n = z.roses[i], c = n == null ? [7 - (i % 2) * 0.55, 14 + (i >> 1) * 0.55] : at(n), p = iso(c[0], c[1]); im.setPosition(p.x, p.y - (n == null ? 0 : 6)).setDepth(GW.depth(c[0], c[1]) + (n == null ? 3 : 1)).setFrame(n != null && sad.indexOf(n) >= 0 ? 'f1' : 'f0'); });
    };
    pl.tick = function (now) { pl.frogs.forEach(function (im, i) { im.no.setPosition(im.x, im.y - 56 + i * 2); var up = pl.sing > now ? Math.floor(now / 170) % 6 === i : Math.floor(now / 900 + i * 1.7) % 7 === 0; im.setFrame('f' + (i * 2 + (up ? 1 : 0))); }); };
  };
  function say(S, it, f, l) { S.say(l || ST[ST.ITEMS[it].who].hint, f); }
  X.hint.choir = function (S) { var m = R.Choir.solve(S.S.pz.choir); if (m && m.length) say(S, 'choir', function () { S.mark(null, 8 + m[0], 10); }); };
  X.reset.choir = function (S) { S.S.pz.choir = R.Choir.START.slice(); S.S.pz.choir.forEach(function (n, i) { var p = iso(8 + i, 10); S.place.frogs[n - 1].setPosition(p.x, p.y).setDepth(GW.depth(8 + i, 10) + 3); }); };
  X.hint.bells = function (S) { var m = R.Bells.solve(S.S.pz.bells); if (m && m.length) say(S, 'bells', function () { S.mark(S.place.bells[m[0]], 13 + m[0], 5); }); };
  X.reset.bells = function (S) { S.S.pz.bells = R.Bells.START.slice(); };
  X.hint.roses = function (S) { var Q = R.Roses, a = Q.all()[0], z = S.S.pz.roses, bad = z.filter(function (n) { return a.indexOf(n) < 0; })[0], n = bad != null ? bad : a.filter(function (n) { return z.indexOf(n) < 0; })[0]; say(S, 'roses', function () { S.mark(null, Q.x0 + n % Q.N, Q.y0 + (n / Q.N | 0)); }, bad != null ? [['ambrose', 'I don\'t think that one\'s happy there. It would never say.']] : null); };
  X.reset.roses = function (S) { S.S.pz.roses = []; };
})();
