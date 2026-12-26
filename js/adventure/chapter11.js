/* Griffinwood: The Three Crests - js/adventure/chapter11.js : the garden under the wood. Mixed into the scene like chapters.js. */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, U = GW.AdvUI, M = GW.AdvChapters, K = GW.AdvKit, iso = K.iso, ring = K.ring, sfx = K.sfx, k2 = R.key, SET = M.SET, X = M.EXTRA, prop = X.prop, flat = X.flat;
  R.CHAPTERS.garden.live = true; X.first.garden = 'garden'; X.icon.garden = 'beds'; X.lead.garden = 'The door at the back of the glade in the Old Wood is open.'; X.doors.garden = X.doors.forest;
  M.PLACES.garden = { chap: 'garden', map: 'Garden', js: ['island-art', 'wood-art', 'forest', 'garden'], t: 0.42, name: 'The Sunken Garden', at: [5, 12], face: 'right', exits: [{ at: [4, 12], to: 'forest', arrive: [4, 4], label: 'The Old Wood' }] };
  var PLOTS = [[4, 3, 6, 5], [7, 10, 6, 6], [12, 6, 6, 6]];
  M.MAPS.Garden = { ox: 42000, wild: true, box: { x: 41180, y: -320, w: 1640, h: 1000 }, up: function () { return -40; },
    prep: function (m) { var L = m.layout; ['pillars', 'hedges', 'rubble'].forEach(function (k) { L[k] = X.clearing(L[k], PLOTS, 1.1); }); L.hedges = L.hedges.filter(function (h) { return h[1] < 12.5 || h[1] > 15.5; }); L.stairs = { gx: 16.6, gy: 14.2 }; },
    away: function (st) { st.fill = 0; return [st.warden.img, st.warden.shadow, st.newt.img, st.newt.shadow, st.moth.img, st.moth.shadow].concat(X.weeds(st, 42000, -40, PLOTS), st.objs.filter(function (o) { return o.texture && o.texture.key === 'ga-statue'; })); },
    free: function (x, y) { var L = GW.Garden.layout; if (x < 3.25 || y < 2.55 || x > 17.75 || y > 15.4 || Math.hypot(x - 9.5, y - 8.5) < 1.05 || (x > 12.9 && x < 17.6 && y < 4.9) || Math.hypot(x - 16.6, y - 14.4) < 0.9) return false; return !L.pillars.concat(L.hedges).some(function (q) { return Math.hypot(x - q[0], y - q[1]) < 0.45; }); } };

  SET.garden = function (pl) {
    var S = this, z = S.S.pz, s = S.S, W = R.Mow, B = R.Beds, T = R.Tiles, i; pl.things = [];
    // ---- the lawn
    X.yard(S, W.x0, W.y0, W.W, W.H, 0x6a8a4a, 0x4a6a38, 0.6); pl.tufts = []; for (i = 0; i < W.W * W.H; i++) { var c = X.at(W, i); pl.tufts.push(W.ROCKS.indexOf(i) >= 0 ? prop(S, c[0], c[1], 'adv-boulder', 'f0', 10 / 12) : prop(S, c[0], c[1], 'adv-tuft', 'f0', 14 / 17)); } var sc = X.at(W, W.START), sp = iso(sc[0], sc[1]); pl.go = S.add.ellipse(sp.x, sp.y, 50, 25).setStrokeStyle(4, 0xfff0a0, 0.95).setDepth(-845);
    pl.lawn = function () { var on = X.cellIn(S, W), n, c, q; for (n = 0; n < W.W * W.H; n++) { c = X.at(W, n); q = k2(c[0], c[1]); if (W.ROCKS.indexOf(n) >= 0) pl.block.add(q); else { if (s.got.mow || n === on || (n === W.START && !z.mow.length)) pl.block.delete(q); else pl.block.add(q); pl.tufts[n].setFrame(s.got.mow || z.mow.indexOf(n) >= 0 ? 'f1' : 'f0'); } } pl.rail.forEach(function (q) { if (z.mow.length && !s.got.mow) pl.block.add(q); else pl.block.delete(q); }); pl.go.setVisible(!!s.met.warden && !s.got.mow && !z.mow.length); };
    if (!s.got.mow) z.mow = [];
    // while the grass is being cut there is a rail round the lawn, so that nobody walks off by accident and loses it all
    pl.rail = []; for (i = -1; i <= W.W; i++) [[i, -1], [i, W.H]].forEach(function (q) { pl.rail.push(k2(W.x0 + q[0], W.y0 + q[1])); }); for (i = 0; i < W.H; i++) [[-1, i], [W.W, i]].forEach(function (q) { pl.rail.push(k2(W.x0 + q[0], W.y0 + q[1])); }); pl.rail = pl.rail.filter(function (q) { return !pl.block.has(q); });
    pl.regrow = function () { if (!z.mow.length) return; z.mow = []; K.store(s); sfx('pop'); pl.lawn(); if (X.cellIn(S, W) >= 0) X.glide(S, [W.x0 + W.W, sc[1]], 420, 26, function () { pl.lawn(); }); };
    pl.things.push({ x: 0, y: 0, max: 0.9, bias: 0.6, text: function () { this.x = S.px; this.y = S.py; return z.mow.length > 1 && !s.got.mow && X.cellIn(S, W) >= 0 ? 'Start the lawn again' : ''; }, fn: function () { pl.regrow(); } });
    function cut(n) { z.mow.push(n); K.store(s); sfx('click'); pl.lawn(); if (W.solved(z.mow)) S.winItem('mow', iso(6.5, 5).x, iso(6.5, 5).y, function () { pl.lawn(); }); else if (!W.near(n).some(function (m) { return z.mow.indexOf(m) < 0; })) U.toast('Nothing left to cut from here, and ' + (W.total() - z.mow.length) + ' still standing. You can start the lawn again from where you are.', 4500); }
    function mow() {
      if (s.got.mow || !s.met.warden) return; var n = X.cellIn(S, W), last = z.mow[z.mow.length - 1], ix = U.input.x, iy = U.input.y, d, t, c;
      if (n < 0) { if (z.mow.length) { z.mow = []; K.store(s); pl.lawn(); sfx('pop'); U.toast('The grass springs up again.'); } return; } if (S.lock || U.busy()) return; if (!z.mow.length) { if (n === W.START && Math.hypot(S.px - sc[0], S.py - sc[1]) < 0.45) X.glide(S, sc, 90, 0, function () { cut(n); }); return; } if (n !== last || Math.hypot(ix, iy) < 0.3) return;
      d = X.facing(ix, iy * 2); t = R.DIR4[d]; c = X.at(W, n); c = [c[0] + t[0], c[1] + t[1]]; t = (c[1] - W.y0) * W.W + c[0] - W.x0; if (c[0] < W.x0 || c[1] < W.y0 || c[0] >= W.x0 + W.W || c[1] >= W.y0 + W.H || W.ROCKS.indexOf(t) >= 0 || z.mow.indexOf(t) >= 0) return; X.glide(S, c, 235, 0, function () { cut(t); });
    }
    // ---- the flower picture
    X.yard(S, B.x0, B.y0, B.N, B.N, 0x9a7a4a, 0x5a4030, 0.85); pl.clues = []; for (i = 0; i < B.N; i++) { var a = iso(B.x0 + i, B.y0 - 1), b = iso(B.x0 - 1, B.y0 + i); pl.clues.push([i, 1, X.words(S, a.x, a.y, B.clue(i, 1).join('\n'), 16).setDepth(-844)], [i, 0, X.words(S, b.x, b.y, B.clue(i, 0).join(' '), 16).setDepth(-844)]); }
    pl.blooms = []; for (i = 0; i < 25; i++) (function (n) { var c = X.at(B, n); pl.blooms.push(prop(S, c[0], c[1], 'adv-bloom', 'f' + (n < 10 ? (n % 3 === 1 ? 2 : 0) : n < 15 ? 0 : 1), 16 / 19, 0)); pl.things.push({ x: c[0], y: c[1], max: 0.75, bias: -0.6, text: function () { return !s.met.rosa || s.got.beds ? '' : z.beds.indexOf(n) >= 0 ? 'Lift this flower' : 'Plant a flower'; }, fn: function () { var j = z.beds.indexOf(n); if (j >= 0) z.beds.splice(j, 1); else z.beds.push(n); sfx(j >= 0 ? 'pop' : 'click'); S.hintRing.setVisible(false); K.store(s); S.refresh(); if (B.solved(z.beds)) S.winItem('beds', iso(10, 13).x, iso(10, 13).y); } }); })(i);
    // ---- the suns and moons
    X.yard(S, T.x0, T.y0, T.N, T.N, 0x8a8468, 0x4a4a40, 0.8); pl.suns = []; for (i = 0; i < 36; i++) (function (n) { var c = X.at(T, n); pl.suns.push(flat(S, c[0], c[1], 'adv-suntile', 'f0').setDepth(-847)); if (T.GIVEN[n]) return; pl.things.push({ x: c[0], y: c[1], max: 0.75, bias: -0.6, text: function () { return !s.met.moth || s.got.tiles ? '' : ['Turn up a sun', 'Turn up a moon', 'Turn it back to blank'][z.tiles[n]]; }, fn: function () { z.tiles[n] = (z.tiles[n] + 1) % 3; ring([330, 659, 440][z.tiles[n]], 0.3); S.hintRing.setVisible(false); K.store(s); S.refresh(); if (T.solved(z.tiles)) S.winItem('tiles', iso(14.5, 8.5).x, iso(14.5, 8.5).y); } }); })(i);
    pl.refresh = function () {
      pl.lawn(); pl.blooms.forEach(function (im, n) { im.setVisible(z.beds.indexOf(n) >= 0 || !!(s.got.beds && B.PICTURE.indexOf(n) >= 0)); }); pl.clues.forEach(function (q) { q[2].setColor(B.ok(z.beds, q[0], q[1]) ? '#f4d060' : '#fff3c8').setAlpha(s.got.beds ? 0 : 1); });
      var g = T.full(z.tiles), bad = T.bad(g); pl.suns.forEach(function (im, n) { im.setFrame('f' + (T.GIVEN[n] ? g[n] + 2 : g[n])); if (bad.indexOf(n) >= 0) im.setTint(0xff9a8a); else im.clearTint(); });
    };
    pl.tick = function () { mow(); if (s.done.garden || pl.splash) pl.st.fill = 1; };
  };
  function say(S, it, f, l) { S.say(l || ST[ST.ITEMS[it].who].hint, f); }
  X.hint.mow = function (S) { X.show(S, 'mow', R.Mow.solve([R.Mow.START]).map(function (n) { return X.at(R.Mow, n); })); };
  X.reset.mow = function (S) { S.place.regrow(); X.more.mow = 0; };
  X.hint.beds = function (S) { var B = R.Beds, z = S.S.pz.beds, P = B.PICTURE, bad = z.filter(function (n) { return P.indexOf(n) < 0; })[0], n = bad != null ? bad : P.filter(function (n) { return z.indexOf(n) < 0; })[0]; if (n == null) return; say(S, 'beds', function () { var c = X.at(B, n); S.mark(null, c[0], c[1]); }, bad != null ? [['rosa', 'That one doesn\'t belong there. I can feel it in my watering can.']] : null); };
  X.reset.beds = function (S) { S.S.pz.beds = []; };
  X.hint.tiles = function (S) {                                                         // a wrong tile first; otherwise one that two neighbours or a full line decide
    var T = R.Tiles, a = T.all(1)[0], g = T.full(S.S.pz.tiles), bad = g.findIndex(function (v, n) { return v && v !== a[n]; }), n = bad; if (n < 0) n = g.findIndex(function (v, n) { if (v) return false; var q = g.slice(); q[n] = 3 - a[n]; return T.bad(q).length > 0; }); if (n < 0) n = g.findIndex(function (v) { return !v; }); if (n < 0) return;
    say(S, 'tiles', function () { var c = X.at(T, n); S.mark(null, c[0], c[1]); }, [['moth', bad >= 0 ? 'Not that one! That one\'s wrong! I flew into it twice!' : 'That one! It\'s a ' + (a[n] === 1 ? 'sun' : 'moon') + '! I\'m nearly sure!']]); };
  X.reset.tiles = function (S) { S.S.pz.tiles = S.S.pz.tiles.map(function () { return 0; }); };
  X.finale.garden = function (S, pl) { S.time.delayedCall(500, function () { pl.splash = true; var p = iso(9.5, 8.5); sfx('bubble'); S.spark(p.x, p.y - 50, 0x9ccdf2, 40); ring(784, 1); }); };
})();
