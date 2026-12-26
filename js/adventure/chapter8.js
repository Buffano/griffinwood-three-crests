/* Griffinwood: The Three Crests - js/adventure/chapter8.js : the Crown. Mixed into the scene like chapters.js. */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, U = GW.AdvUI, M = GW.AdvChapters, K = GW.AdvKit, iso = K.iso, ring = K.ring, sfx = K.sfx, k2 = R.key, SET = M.SET, X = M.EXTRA, prop = X.prop, flat = X.flat;
  R.CHAPTERS.crown.live = true; X.first.crown = 'crown'; X.icon.crown = 'mosaic'; X.lead.crown = 'The road to the palace starts by the bell tower.'; X.doors.crown = X.doors.canal;
  M.PLACES.crown = { chap: 'crown', map: 'Crown', js: X.ART.concat('canal', 'oldquarter', 'heights', 'crown'), t: 0.42, name: 'The Crown', at: [3, 20], face: 'right', exits: [{ at: [1, 20], to: 'heights', arrive: [28, 5], label: 'Cathedral Heights' }, { at: [29, 20], to: 'sunken', arrive: [2, 18], label: 'Sunken Ward', need: function (s) { return !!s.done.crown; }, no: 'The low road to the Sunken Ward. A chain across it says "NOT TODAY, THANK YOU", in very neat writing.' }] };
  function deck(x, y) { return x > 12.02 && x < 13.38 && y > 7.55 && y < 10.05; }
  M.MAPS.Crown = { ox: 90000, prep: function (m) { m.layout.banners = [[7.0, 7.7], [18.4, 7.7]]; m.layout.teacup = { gx: 4.2, gy: 5.9 }; m.layout.lamps = m.layout.lamps.filter(function (l) { return l[0] !== 8.6 && l[0] !== 16.8; }); },
    free: (function () {
      var solid = null;
      return function (x, y) { if (!solid) { var L = GW.Crown.layout; solid = X.solid(X.keep('Crown'), [[7.2, 1.4, 11, 4.4], [19.6, 0.4, 6, 5.5], [4.4, 11, 2.4, 2.4], [1.6, 1.6, 2.2, 2.2], [26.8, 1.8, 1.2, 1.2], [4.2, 5.7, 1.4, 0.7]], L.lamps.concat(L.cones)); } if (deck(x, y)) return true; if (x < 0.1 || y < 0.1 || x > 29.9 || y > 21.9 || (y > 7.9 && y < 10)) return false; return !solid(x, y); };
    })(),
    lift: function (x, y) { return deck(x, y) ? 2 * (6 + 9 * Math.sin(Math.max(0, Math.min(1, (y - 7.6) / 2.4)) * Math.PI)) : 0; } };

  var NAMES = ['Puddle', 'Gully', 'the Corporal', 'the Chamberlain'], SIDE = [[[9, 11], [10, 11], [11, 11], [14, 11]], [[9, 6], [10, 6], [14, 6], [15, 6]]];
  SET.crown = function (pl) {
    var S = this, z = S.S.pz, s = S.S, G = R.Guard, Q = R.Mosaic, V = R.Guests, i; pl.things = [];
    // ---- the changing of the guard
    X.yard(S, 9, 14, 7, 1, 0xc8a040, 0x5a4a78, 0.45); pl.men = [0, 1, 2, 3, 4, 5].map(function (i) { var im = X.fig(S, pl, i < 3 ? 'g1' : 'g2', 9, 14); if (i > 2) im.setTint(0xffd860); return im; }); for (i = 0; i < 7; i++) pl.block.add(k2(9 + i, 14));
    pl.line = function (mv) {                                                          // who stands where; mv = [from, to] walks one of them across
      if (!pl.who) { var a = 0, b = 3; pl.who = z.guard.map(function (v) { return v === 1 ? a++ : v === 2 ? b++ : -1; }); } else if (mv) { pl.who[mv[1]] = pl.who[mv[0]]; pl.who[mv[0]] = -1; }
      pl.who.forEach(function (w, i) { if (w < 0) return; var im = pl.men[w], p = iso(9 + i, 14); if (mv && mv[1] === i) { S.lock++; var o = { t: 0 }, side = Math.abs(mv[1] - mv[0]) > 1 ? 0.8 : 0; S.tweens.add({ targets: o, t: 1, duration: side ? 620 : 360, onUpdate: function () { var x = 9 + mv[0] + (mv[1] - mv[0]) * o.t, y = 14 - Math.sin(o.t * Math.PI) * side, q = iso(x, y); im.setPosition(q.x, q.y + 4 - Math.abs(Math.sin(o.t * 12)) * 3).setDepth(GW.depth(x, y) + 4); im.sh.setPosition(q.x, q.y); }, onComplete: function () { S.lock--; sfx('click'); if (G.solved(z.guard)) S.winItem('guard', iso(12, 14).x, iso(12, 14).y); } }); } else { im.setPosition(p.x, p.y + 4).setDepth(GW.depth(9 + i, 14) + 4); im.sh.setPosition(p.x, p.y); } });
    }; pl.line();
    for (i = 0; i < 7; i++) (function (i) { pl.things.push({ x: 9 + i, y: 14, max: 1.4, bias: -0.4, text: function () { return s.met.stern && !s.got.guard && z.guard[i] ? 'Send this guard forward' : ''; }, fn: function () { var m = G.move(z.guard, i); if (!m) { sfx('close'); return U.toast('Nowhere to go. A guard steps forward one, or around one of the other colour.', 3800); } z.guard = m.s; K.store(s); S.hintRing.setVisible(false); ring(z.guard[m.to] === 1 ? 330 : 392, 0.25); pl.line([i, m.to]); } }); })(i);
    // ---- the mosaic
    X.yard(S, 7, 18, 3, 3, 0xc8a040, 0x20284a, 0.9); pl.slabs = [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { var im = flat(S, 7, 18, 'adv-slab', 'f' + (n - 1)).setDepth(-849); im.no = X.words(S, 0, 0, String(n), 13).setDepth(-848); return im; });
    pl.tiles = function (ani) { z.mosaic.forEach(function (n, i) { if (!n) return; var im = pl.slabs[n - 1], p = iso(7 + i % 3, 18 + (i / 3 | 0)); if (ani) S.tweens.add({ targets: [im, im.no], x: p.x, y: p.y, duration: 220 }); else { im.setPosition(p.x, p.y); im.no.setPosition(p.x, p.y); } im.no.setAlpha(s.got.mosaic ? 0 : 1); }); }; pl.tiles();
    for (i = 0; i < 9; i++) (function (i) { pl.things.push({ x: 7 + i % 3, y: 18 + (i / 3 | 0), max: 0.75, bias: -0.6, text: function () { return s.met.jun && !s.got.mosaic && Q.slide(z.mosaic, i) ? 'Slide this slab' : ''; }, fn: function () { z.mosaic = Q.slide(z.mosaic, i); K.store(s); S.hintRing.setVisible(false); ring(247, 0.2); sfx('click'); pl.tiles(true); if (Q.solved(z.mosaic)) S.winItem('mosaic', iso(8, 19).x, iso(8, 19).y, function () { pl.tiles(); }); } }); })(i);
    // ---- four guests, one umbrella
    pl.picks = []; pl.guests = ['puddle', 'gully', 'stilt', 'drop'].map(function (id, i) { var im = X.fig(S, pl, id, 9, 11); im.min = X.words(S, 0, 0, V.PACE[i] + ' min', 13).setDepth(900120); return im; }); SIDE[0].concat(SIDE[1]).forEach(function (c) { pl.block.add(k2(c[0], c[1])); });
    pl.racks = [[15, 11], [11, 6]].map(function (c) { pl.block.add(k2(c[0], c[1])); return prop(S, c[0], c[1], 'adv-rack', 'f0', 29 / 31); }); pl.clock = X.words(S, 0, 0, '', 14).setDepth(900120);
    function put(im, x, y) { var p = iso(x, y), up = pl.lift(x, y); im.at = [x, y]; im.setPosition(p.x, p.y + 4 - up).setDepth(GW.depth(x, y) + (up ? 12 : 4)); im.sh.setPosition(p.x, p.y - up); im.min.setPosition(p.x, p.y - 82 - up); }
    pl.spots = function () { pl.guests.forEach(function (im, i) { var c = SIDE[z.guests[i]][i]; put(im, c[0], c[1]); }); }; pl.spots();
    function send() {
      var l = pl.picks.slice(), from = z.guests[4], n = V.cross(z.guests, l), o = { t: 0 }, last = 0; if (!n) return; z.guests = n; pl.picks = []; K.store(s); S.lock++; S.refresh(); pl.racks.forEach(function (r) { r.setFrame('f0'); }); S.hintRing.setVisible(false);
      var ways = l.map(function (i) { var a = SIDE[from][i], b = SIDE[1 - from][i], ya = from ? 7 : 11, yb = from ? 11 : 7; return [a, [a[0], from ? 6.7 : 10.5], [12.7, from ? 6.9 : 10.4], [12.7, from ? 10.4 : 6.9], [b[0], from ? 10.5 : 6.7], b]; }); void 0;
      S.tweens.add({ targets: o, t: 5, duration: 900 + 130 * (n[5] - 0 > 0 ? Math.max.apply(null, l.map(function (i) { return V.PACE[i]; })) : 0) + 500, onUpdate: function () { l.forEach(function (i, j) { var t = Math.max(0, Math.min(4.999, o.t - j * 0.25 * (o.t < 4.75 ? 1 : (5 - o.t) * 4))), k = Math.floor(t), a = ways[j][k], b = ways[j][k + 1], f = t - k; put(pl.guests[i], a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); }); if (Math.floor(o.t * 3) !== last) { last = Math.floor(o.t * 3); sfx('click'); } }, onComplete: function () {
        S.lock--; pl.spots(); S.refresh(); if (V.solved(n)) return S.winItem('guests', iso(12, 7).x, iso(12, 7).y); if (n[5] > V.LIMIT || (V.over(n) && !V.solved(n))) { z.guests = V.START.slice(); K.store(s); pl.spots(); S.refresh(); S.say([['rook', V.over(n) ? 'That was ' + n[5] + ' minutes. The rain got the last of them, and the cake. Seventeen, please. Everybody back!' : 'That\'s ' + n[5] + ' minutes gone, and here comes the rain! Everybody back this side, and we\'ll have another go.']]); } } });
    }
    pl.guests.forEach(function (im, i) { var th = { max: 1.4, bias: -0.3, text: function () { th.x = im.at[0]; th.y = im.at[1]; return !s.met.rook || s.got.guests || z.guests[i] !== z.guests[4] ? '' : (pl.picks.indexOf(i) >= 0 ? 'Not ' : pl.picks.length < 2 ? 'Choose ' : 'Two is enough. Not ') + NAMES[i]; }, fn: function () { var j = pl.picks.indexOf(i); if (j >= 0) pl.picks.splice(j, 1); else if (pl.picks.length < 2) pl.picks.push(i); else return U.toast('The umbrella only covers two.'); sfx('click'); S.refresh(); } }; th.x = im.at[0]; th.y = im.at[1]; pl.things.push(th); });
    [0, 1].forEach(function (d) { pl.things.push({ x: d ? 11 : 15, y: d ? 6 : 11, max: 1.5, bias: -0.5, text: function () { return !s.met.rook || s.got.guests || z.guests[4] !== d ? '' : pl.picks.length ? 'Send ' + pl.picks.map(function (i) { return NAMES[i]; }).join(' and ') + ' over' : 'Choose one or two guests'; }, fn: function () { if (!pl.picks.length) return U.toast('First choose who goes under the umbrella: one guest, or two.', 3600); send(); } }); });
    pl.refresh = function () {
      var on = s.met.rook && !s.got.guests; pl.racks.forEach(function (r, d) { r.setFrame(z.guests[4] === d ? 'f1' : 'f0'); }); var r = pl.racks[z.guests[4]]; pl.clock.setText(z.guests[5] + ' of ' + V.LIMIT + ' min').setPosition(r.x, r.y - 74).setVisible(!!on);
      pl.guests.forEach(function (im, i) { im.min.setVisible(!!on); if (pl.picks.indexOf(i) >= 0) im.setTint(0xffe9a0); else im.clearTint(); });
    };
  };
  function say(S, it, f, l) { S.say(l || ST[ST.ITEMS[it].who].hint, f); }
  function again(S, it, l) { S.say([l], function () { S.resetFor(it); }); }
  X.hint.guard = function (S) { var m = R.Guard.solve(S.S.pz.guard); if (!m) return again(S, 'guard', ['stern', 'They\'re stuck. Nobody can move. How very embarrassing. From the beginning, I think.']); say(S, 'guard', function () { S.mark(null, 9 + m[0], 14); }); };
  X.reset.guard = function (S) { S.S.pz.guard = R.Guard.START.slice(); S.place.who = null; S.place.line(); };
  X.hint.mosaic = function (S) { var m = R.Mosaic.solve(S.S.pz.mosaic); if (m && m.length) say(S, 'mosaic', function () { S.mark(null, 7 + m[0] % 3, 18 + (m[0] / 3 | 0)); }); };
  X.reset.mosaic = function (S) { S.S.pz.mosaic = R.Mosaic.START.slice(); S.place.tiles(); };
  X.hint.guests = function (S) { var m = R.Guests.solve(S.S.pz.guests), z = S.S.pz.guests; if (!m || !m.length) return again(S, 'guests', ['rook', 'There isn\'t time for that now. I\'d start again, if I were you.']); say(S, 'guests', function () { var c = SIDE[z[4]][m[0][0]]; S.mark(null, c[0], c[1]); }, [['rook', z[5] === 0 ? 'Whoever goes over last has to be worth waiting for. I\'d start with ' + m[0].map(function (i) { return NAMES[i]; }).join(' and ') + '.' : 'Next I\'d send ' + m[0].map(function (i) { return NAMES[i]; }).join(' and ') + (z[4] ? ' back.' : ' over.')]]); };
  X.reset.guests = function (S) { S.S.pz.guests = R.Guests.START.slice(); S.place.picks = []; S.place.spots(); };
})();
