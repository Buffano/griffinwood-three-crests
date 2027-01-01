/* Griffinwood: The Three Crests - js/adventure/chapter18.js : the road north, Bellmeadow. Mixed into the scene like chapters.js. */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, U = GW.AdvUI, M = GW.AdvChapters, K = GW.AdvKit, iso = K.iso, ring = K.ring, sfx = K.sfx, SET = M.SET, X = M.EXTRA, P = M.PLACES, prop = X.prop, flat = X.flat, OX = 108000;
  R.CHAPTERS.meadow.live = true; X.first.meadow = 'meadow'; X.icon.meadow = 'rollcall'; X.lead.meadow = 'The goats have opened the gate at the top of Mossback Rise. The road goes on to Bellmeadow.'; X.doors.meadow = X.doors.north; X.ACTS[X.ACTS.length - 1].push('meadow');
  P.meadow = { chap: 'meadow', map: 'Bellmeadow', js: X.ART.concat('north-art', 'north-art2', 'mossback', 'bellmeadow'), t: 0.56, name: 'Bellmeadow', at: [14, 20], face: 'up', exits: [{ at: [14, 21], to: 'mossback', arrive: [9, 2], label: 'Mossback Rise' }, { at: [9, 6], to: 'bothy', arrive: [1, 2], label: 'The bothy' }] };
  P.bothy = { chap: 'meadow', room: 'bell-bothy', js: P.meadow.js.concat('interior', 'interior-north2'), t: 0.6, name: 'The Shepherd\'s Bothy', at: [1, 2], face: 'right', shut: [], exits: [{ at: [0, 2], to: 'meadow', arrive: [9, 7], label: 'Outside' }] };
  P.mossback.exits.push({ at: [9, 1], to: 'meadow', arrive: [14, 20], label: 'Bellmeadow', need: function (s) { return !!s.done.north; }, no: 'The goats have shut the gate, and one of them is leaning on it. Hazel might know how to cheer them up.' });
  var SIZE = [0, 1.15, 1.65, 2.15, 2.75], CALL = ['', 'the kid', 'the small goat', 'the big goat', 'the enormous goat'], HOLE = [[6.6, 9.6], [8.2, 9.6], [9.8, 9.6], [11.4, 9.6], [13, 9.6], [14.6, 9.6]], RECTS = [[17, 6.6, 11, 12], [5.6, 8, 10, 3], [6, 11, 8, 8]];
  function stone(n) { return [20 + (n % 4) * 1.5, 8.5 + (n >> 2) * 1.5]; }
  function edge(side, i) { return side === 0 ? [20 + i * 1.5, 7.2] : side === 1 ? [18.7, 8.5 + i * 1.5] : side === 2 ? [20 + i * 1.5, 14.3] : [25.8, 8.5 + i * 1.5]; }
  function spot(im) { var a = (im.x - OX) / 64, b = im.y / 32; return [b + a, b - a]; } function cleared(q) { return RECTS.some(function (r) { return q[0] > r[0] && q[1] > r[1] && q[0] < r[0] + r[2] && q[1] < r[1] + r[3]; }); }
  M.MAPS.Bellmeadow = { ox: OX, wild: true, sheets: {}, prep: function (m) { m.layout.beePatch = [2.4, 12]; m.layout.sign = [16.6, 20.4]; m.layout.boulders = m.layout.boulders.filter(function (b) { return !cleared(b); }); },
    away: function (st) {
      var out = [], k = GW.Bellmeadow._K, me = M.MAPS.Bellmeadow; st.trees.concat(st.flw).forEach(function (t) { if (cleared(spot(t.img))) { out.push(t.img); t.gone = true; } }); st.flock.concat(st.hatGoats, [st.marmot]).forEach(function (g) { out.push(g.img, g.shadow || g.sh); });
      [['nell', { style: 'knit', hat: 0xc85a7a, coat: 0x5a8a9a, skin: 0xe8b890, hair: 0x8a4a2a, accent: 0xf0e0b0, sleeve: 0x5a8a9a, pants: 0x4a4a5a, shoe: 0x3a2414 }], ['jory', { style: 'cap', hat: 0x4a7ab8, coat: 0xd8a040, skin: 0xa87850, hair: 0x2a1a14, accent: 0xffffff, sleeve: 0xd8a040, pants: 0x5a4a3a, shoe: 0x3a2414 }], ['posy', { style: 'sun', hat: 0xf0e0a0, coat: 0x7a5aa8, skin: 0xa8a4a0, hair: 0xe8e4dc, accent: 0xf8d850, sleeve: 0x7a5aa8, pants: 0x4a3a5a, shoe: 0x3a2414, animal: 'badger' }]].forEach(function (q) { me.sheets[q[0]] = k.personTex(q[0], q[1]); });
      return out;
    },
    lift: function (x, y) { return GW.Bellmeadow.inBrook(x, y) ? -10 : 0; },
    free: function (x, y) {
      var m = GW.Bellmeadow, L = m.layout, st = m._state(); if (x < 0.5 || y < 0.6 || x > 27.4 || y > 21.5 || m.inHouse(x, y, 0.04) || x > 18.6 && Math.abs(y - 5.6) < 0.3) return false;
      if (!st._at) st._at = st.trees.filter(function (t) { return !t.gone; }).map(function (t) { return spot(t.img); }); return !st._at.some(function (q) { return Math.hypot(x - q[0], y - q[1]) < 0.42; }) && !L.boulders.some(function (q) { return Math.hypot(x - q[0], y - q[1]) < 0.75; });
    } };

  SET.meadow = function (pl) {
    var S = this, z = S.S.pz, s = S.S, O = R.Roll, Q = R.Marmot, B = R.Bees, i; pl.things = [];
    // ---- the roll call
    var gk = pl.st.flock[0].keys; pl.slabs = []; pl.herd = []; pl.size = []; for (i = 0; i < 16; i++) (function (n) {
      var c = stone(n), p = iso(c[0], c[1]); pl.slabs.push(flat(S, c[0], c[1], 'adv-goatstone', 'f0').setScale(2.6)); pl.herd.push(S.add.image(p.x, p.y + 6, gk.graze[0]).setOrigin(0.5, 0.94).setDepth(K.depth(c[0], c[1]) + 3)); pl.size.push(X.words(S, p.x, p.y + 15, '', 17).setDepth(K.depth(c[0], c[1]) + 34));
      pl.things.push({ x: c[0], y: c[1], max: 1.2, bias: -0.3, text: function () { var v = z.rollcall[n]; return !s.met.nell || s.got.rollcall ? '' : v === 4 ? 'Send ' + CALL[4] + ' off' : 'Call ' + CALL[v + 1]; }, fn: function () { var v = z.rollcall[n] = (z.rollcall[n] + 1) % 5; K.store(s); S.hintRing.setVisible(false); if (v) { ring(740 - v * 110, 0.35); S.tweens.add({ targets: pl.herd[n], y: p.y - 12, yoyo: true, duration: 110 }); } else sfx('pop'); S.refresh(); if (O.solved(z.rollcall)) S.winItem('rollcall', iso(22.2, 10.7).x, iso(22.2, 10.7).y); } });
    })(i);
    pl.signs = []; O.SEEN.forEach(function (a, side) { a.forEach(function (v, j) { if (!v) return; var c = edge(side, j), p = iso(c[0], c[1]); flat(S, c[0], c[1], 'adv-goatstone', 'f0').setTint(0x8a7ab8); var t = X.words(S, p.x, p.y - 2, String(v), 22).setDepth(-430); t.q = [side, j]; pl.signs.push(t); }); });
    // ---- the burrows
    pl.holes = HOLE.map(function (c, n) { pl.things.push({ x: c[0], y: c[1], max: 1.2, bias: -0.3, text: function () { return !s.met.jory || s.got.whistler ? '' : 'Look in this burrow'; }, fn: function () {
      var w = Q.look(z.whistler, n), e = Q.solved(w); z.whistler = w; K.store(s); S.hintRing.setVisible(false); S.lock++; sfx('pop'); var h = pl.holes[n]; S.tweens.add({ targets: h, scaleY: 1.7, yoyo: true, duration: 120, onComplete: function () { S.time.delayedCall(e ? 100 : 260, function () { S.lock--; if (!e) { ring(1320, 0.25); ring(1560, 0.25); } S.refresh(); if (e) S.winItem('whistler', h.x, h.y); }); } });
    } }); return flat(S, c[0], c[1], 'adv-burrow', 'f0'); });
    pl.imp = S.add.image(0, 0, pl.st.marmot.keys.innocent[0]).setScale(2).setOrigin(0.5, 1);
    // ---- the bees
    pl.lines = S.add.graphics().setDepth(-851); pl.blooms = B.AT.map(function (c, n) { pl.things.push({ x: c[0], y: c[1], max: 1.2, bias: -0.3, text: function () { if (!s.met.posy || s.got.beedance) return ''; var g = z.beedance; return n === g[g.length - 1] ? g.length > 1 ? 'Send the bees back one' : '' : B.next(g).indexOf(n) >= 0 ? 'Call the bees here' : ''; }, fn: function () {
      var g = z.beedance, back = n === g[g.length - 1], a = B.AT[g[g.length - 1]], b, o = { t: 0 }; z.beedance = back ? g.slice(0, -1) : g.concat(n); b = B.AT[z.beedance[z.beedance.length - 1]]; K.store(s); S.lock++; S.hintRing.setVisible(false); ring(back ? 300 : [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568][n], 0.6);
      S.tweens.add({ targets: o, t: 1, duration: 520, ease: 'Sine.easeInOut', onUpdate: function () { pl.hum = [a[0] + (b[0] - a[0]) * o.t, a[1] + (b[1] - a[1]) * o.t]; }, onComplete: function () { S.lock--; S.refresh(); if (B.solved(z.beedance)) return S.winItem('beedance', iso(b[0], b[1]).x, iso(b[0], b[1]).y); if (!B.next(z.beedance).length) U.toast('The bees have run out of strings they like. Stand by their flower and send them back one.', 3600); } });
    } }); return prop(S, c[0], c[1], 'adv-beebloom', 'f0', 21 / 24); });
    pl.bees = [0, 1, 2].map(function () { return S.add.image(0, 0, S.textures.exists('bm-bee') ? 'bm-bee' : 'adv-beebloom').setScale(3); });
    var tick = pl.tick; pl.tick = function (dt) { if (tick) tick.call(this, dt); var h = pl.hum, p = iso(h[0], h[1]), t = S.now / 300; pl.bees.forEach(function (b, j) { b.setPosition(p.x + Math.cos(t + j * 2.1) * 17, p.y - 50 + Math.sin(t * 1.3 + j * 2.1) * 9).setDepth(K.depth(h[0], h[1]) + 9).setFlipX(Math.sin(t + j * 2.1) > 0); }); };
    pl.refresh = function () {
      var g = z.rollcall, n; pl.herd.forEach(function (im, n) { var v = g[n]; im.setVisible(!!v); if (v) im.setTexture(v % 2 ? gk.grazeB[0] : gk.graze[0]).setScale(SIZE[v]); pl.size[n].setText(v ? String(v) : '').setColor(O.twin(g, n) ? '#ff9a8a' : '#fff3c8'); }); pl.signs.forEach(function (t) { t.setColor(O.clue(g, t.q[0], t.q[1]) ? '#f8d850' : '#ffffff'); });
      var w = z.whistler, won = s.got.whistler; pl.holes.forEach(function (h, n) { h.setFrame(!won && s.met.jory && Q.may(w, n) ? 'f1' : 'f0'); }); n = won ? Math.max(0, w[1]) : 0; var p = iso(HOLE[n][0], HOLE[n][1]); pl.imp.setVisible(!!won).setPosition(p.x, p.y + 6).setDepth(K.depth(HOLE[n][0], HOLE[n][1]));
      var f = z.beedance, used = s.got.beedance ? B.STRINGS.map(function (q, n) { return n; }) : B.used(f), nx = s.met.posy && !s.got.beedance ? B.next(f) : [], gr = pl.lines.clear(); pl.hum = B.AT[f[f.length - 1]].slice();
      B.STRINGS.forEach(function (q, n) { var a = iso(B.AT[q[0]][0], B.AT[q[0]][1]), b = iso(B.AT[q[1]][0], B.AT[q[1]][1]), on = used.indexOf(n) >= 0, c = q[2] ? 0x8adcff : 0xffd24a, j; gr.lineStyle(8, 0x2a1d49, on ? 0.15 : 0.6).lineBetween(a.x, a.y, b.x, b.y); gr.lineStyle(4, c, on ? 0.22 : 1).lineBetween(a.x, a.y, b.x, b.y); if (q[2]) for (j = 1; j < 8; j++) gr.fillStyle(c, on ? 0.22 : 1).fillCircle(a.x + (b.x - a.x) * j / 8, a.y + (b.y - a.y) * j / 8, 5); });
      pl.blooms.forEach(function (im, n) { im.setFrame(nx.indexOf(n) >= 0 || s.got.beedance ? 'f1' : 'f0'); });
    };
  };
  X.hint.rollcall = function (S) { var g = S.S.pz.rollcall, a = R.Roll.all()[0], n, c; for (n = 0; n < 16; n++) if (g[n] && g[n] !== a[n]) break; if (n === 16) n = g.indexOf(0); if (n < 0) return; c = stone(n); S.say(ST.nell.hint.concat([['nell', 'It wants ' + CALL[a[n]] + ', over there.']]), function () { S.mark(null, c[0], c[1]); }); };
  X.reset.rollcall = function (S) { S.S.pz.rollcall = R.Roll.START.slice(); };
  X.hint.whistler = function (S) { var a = R.Marmot.solve(S.S.pz.whistler), c; if (!a || !a.length) return; c = HOLE[a[0]]; S.say(ST.jory.hint, function () { S.mark(null, c[0], c[1]); }); };
  X.reset.whistler = function (S) { S.S.pz.whistler = R.Marmot.START.slice(); };
  X.hint.beedance = function (S) { var Q = R.Bees, z = S.S.pz, f = Q.finish(z.beedance), c; if (!f) { while (!f) { z.beedance = z.beedance.slice(0, -1); f = Q.finish(z.beedance); } K.store(S.S); S.refresh(); return S.say([['posy', 'They\'d never have got round from there, dear. I\'ve called them back a little way. It can be done from here.']]); } c = Q.AT[f[z.beedance.length]]; S.say(ST.posy.hint, function () { S.mark(null, c[0], c[1]); }); };
  X.reset.beedance = function (S) { S.S.pz.beedance = R.Bees.START.slice(); };
})();
