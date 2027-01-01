/* Griffinwood: The Three Crests - js/adventure/chapter19.js : the foot of the great cliff, the Corkscrew. Mixed into the scene like chapters.js. */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, U = GW.AdvUI, M = GW.AdvChapters, K = GW.AdvKit, iso = K.iso, ring = K.ring, sfx = K.sfx, k2 = R.key, SET = M.SET, X = M.EXTRA, P = M.PLACES, prop = X.prop, flat = X.flat, OX = 114000;
  R.CHAPTERS.cliff.live = true; X.first.cliff = 'cliff'; X.icon.cliff = 'lift'; X.lead.cliff = 'Hale says that the road goes on, past Bellmeadow, to the cliff they call the Corkscrew.'; X.doors.cliff = X.doors.north; X.ACTS[X.ACTS.length - 1].push('cliff');
  // dwarves: drawn by the village's own art, kept under names of ours
  X.copyTex = function (S, key, c) { if (!S.textures.exists(key)) S.textures.addCanvas(key, c).setFilter(window.Phaser.Textures.FilterMode.NEAREST); return key; };
  X.dwarves = function (S, ids) { var HA = GW.HoldArt; ids.forEach(function (id) { var F = HA.dwarf(id === 'runa' ? { coat: 0x4a8a6a, beard: 0xf0c860, helm: 0x8a8a96, crest: 0x6ad8c8, trim: 0xe0bc54, skin: 0xd8a070 } : HA.FOLK[id]).frames.idle; [0, 1].forEach(function (f) { X.copyTex(S, 'adv-dw-' + id + f, F[f].c); }); }); };
  P.cliff = { chap: 'cliff', map: 'Corkscrew', js: X.ART.concat('north-art', 'north-art2', 'hold-art', 'mossback', 'corkscrew'), t: 0.56, name: 'The Corkscrew', at: [13, 18], face: 'up', exits: [{ at: [14, 19], to: 'meadow', arrive: [15, 3], label: 'Bellmeadow' }, { at: [9, 5], to: 'shelter', arrive: [2, 2], label: 'The cliff shelter' },
    { at: [13, 1], to: 'winch', arrive: [1, 2], label: 'Ride the lift up', need: function (s) { return !!s.done.cliff; }, no: 'The lift stays down here until the doorwarden says "hm" in the right way.' }] };
  P.shelter = { chap: 'cliff', room: 'cork-shelter', js: P.cliff.js.concat('interior', 'interior-north2'), t: 0.6, name: 'The Cliff Shelter', at: [1, 2], face: 'right', shut: [], exits: [{ at: [0, 1], to: 'cliff', arrive: [9, 6], label: 'Outside' }] };
  P.winch = { chap: 'cliff', room: 'cork-winch', js: P.shelter.js, t: 0.6, name: 'The Winch House', at: [1, 2], face: 'right', shut: [], exits: [{ at: [0, 2], to: 'cliff', arrive: [13, 3], label: 'Ride the lift down' }] };
  P.meadow.exits.push({ at: [16, 1], to: 'cliff', arrive: [13, 18], label: 'The Corkscrew', need: function (s) { return !!s.done.meadow; }, no: 'The road north is full of goats. Hale could whistle them down, if the meadow were in order.' });
  var LANE = [11.2, 12.8, 14.4], ROW = function (i) { return 4.5 + i; }, RX = 2, RY = 11.8, TX = 11.5, TY = 10, RECTS = [[1, 10.6, 7.6, 6.2], [10, 2, 5.6, 7.6], [10.4, 8.8, 7, 5.4]];
  function spot(im) { var a = (im.x - OX) / 64, b = im.y / 32; return [b + a, b - a]; } function cleared(q) { return RECTS.some(function (r) { return q[0] > r[0] && q[1] > r[1] && q[0] < r[0] + r[2] && q[1] < r[1] + r[3]; }); }
  M.MAPS.Corkscrew = { ox: OX, wild: true, sheets: {}, prep: function (m) { m.layout.boulders = m.layout.boulders.filter(function (b) { return !cleared(b); }); m.layout.lizards = m.layout.lizards.map(function (q) { return cleared(q) ? [18.6, 16.4, q[2]] : q; }); },
    away: function (st) { var out = [], i; M.MAPS.Corkscrew.sheets.gussie = GW.Corkscrew._K.personTex('gussie', { style: 'knit', hat: 0xc85a3a, coat: 0x4a6a8a, skin: 0xe0aa80, hair: 0xb8b0a8, accent: 0xf0c24c, sleeve: 0x4a6a8a, pants: 0x4a4038, shoe: 0x3a2414 }); st.trees.forEach(function (t) { if (cleared(spot(t.img))) { out.push(t.img); t.gone = true; } }); st.objs.forEach(function (o) { if (o.type === 'Image' && /bridge/.test(o.texture.key)) o.setDepth(-5); }); st.rocks.concat(st.sorry).forEach(function (o) { out.push(o); }); X.dwarves(st.scene, ['brannoc', 'runa']); for (i = 0; i < 3; i++) X.copyTex(st.scene, 'adv-sorry' + i, GW.NorthArt.sorryRock(i).c); [0, 1].forEach(function (i) { X.copyTex(st.scene, 'adv-rocky' + i, GW.NorthArt.sorryRock(1).c); }); return out; },
    lift: function (x, y) { var q = GW.Corkscrew; return Math.abs(y - 14.3) < 0.62 && x > 20.7 && x < 23.2 ? 4 : q.inWater(x, y) ? -10 : 0; },
    free: function (x, y) {
      var m = GW.Corkscrew, L = m.layout, st = m._state(); if (x < 0.8 || y < 0.55 || x > 25.5 || y > 19.5 || m.inHouse(x, y, 0.04)) return false; if (m.inWater(x, y) && !(y > 13.68 && y < 14.9 && x > 20.2 && x < 23.5)) return false;
      if (!st._at) st._at = st.trees.filter(function (t) { return !t.gone; }).map(function (t) { return spot(t.img); }); return !st._at.some(function (q) { return Math.hypot(x - q[0], y - q[1]) < 0.42; }) && !L.boulders.some(function (q) { return Math.hypot(x - q[0], y - q[1]) < 0.75; }) && Math.hypot(x - L.sign[0], y - L.sign[1]) > 0.4;
    } };
  function rockAt(n) { return [RX + (n % 3) * 1.8, RY + (n / 3 | 0) * 1.8]; } function meet(k) { return [RX + 0.9 + (k % 2) * 1.8, RY + 0.9 + (k >> 1) * 1.8]; } function tollAt(i) { var c = R.Toll.AT[i]; return [TX + c[0] * 1.5, TY + c[1] * 1.5]; }

  SET.cliff = function (pl) {
    var S = this, z = S.S.pz, s = S.S, Li = R.Lift, Sr = R.Rocks, To = R.Toll, i; pl.things = [];
    // ---- the lift: three lanes, five weights
    for (i = 0; i < 15; i++) flat(S, LANE[i % 3], ROW(i / 3 | 0), 'adv-lane', i % 3 === 1 ? 'f1' : 'f0').setAlpha(i % 3 ? 0.9 : 0.35);
    pl.heads = LANE.map(function (x) { var p = iso(x, 3.5); return X.words(S, p.x, p.y, '', 16).setDepth(K.depth(x, 3.5) + 2); });
    pl.wt = Li.W.map(function (w, n) { var im = prop(S, LANE[0], ROW(n), 'adv-weight', 'f0', 17 / 19).setScale([1.3, 1.55, 1.8, 2.05, 2.3][n]), t = X.words(S, 0, 0, String(w), 16); im.no = t; var th = { x: LANE[z.lift[n]], y: ROW(n), max: 1.2, bias: -0.3, text: function () { return !s.met.gussie || s.got.lift ? '' : ['Put this in the basket', 'Hang this on the rope', 'Put this on the grass'][z.lift[n]]; }, fn: function () {
      var v = z.lift[n] = (z.lift[n] + 1) % 3; K.store(s); S.hintRing.setVisible(false); S.lock++; sfx('scrape'); ring(330 - n * 45, 0.35); th.x = LANE[v]; var p = iso(LANE[v], ROW(n)); S.tweens.add({ targets: im, x: p.x, y: p.y, duration: 260, onUpdate: function () { t.setPosition(im.x, im.y - 13); }, onComplete: function () { S.lock--; S.refresh(); if (Li.solved(z.lift)) S.winItem('lift', iso(12.8, 6.5).x, iso(12.8, 6.5).y); } });
    } }; im.th = th; pl.things.push(th); return im; });
    // ---- the sorry rocks
    pl.spots = Sr.GOAL.map(function (v, n) { var c = rockAt(n), p = iso(c[0], c[1]); return X.words(S, p.x, p.y + 18, String(v), 15).setDepth(-430).setAlpha(0.85); });
    pl.rk = Sr.GOAL.map(function (v) { var im = prop(S, RX, RY, 'adv-sorry' + v % 3, undefined, 19 / 20); im.no = X.words(S, 0, 0, String(v), 20); im.v = v; return im; });
    function layRocks() { pl.rk.forEach(function (im) { var n = z.sorryrocks.indexOf(im.v), c = rockAt(n), p = iso(c[0], c[1]); im.setPosition(p.x, p.y + 6).setDepth(K.depth(c[0], c[1]) + 3); im.no.setPosition(p.x, p.y - 30).setDepth(im.depth + 1).setColor(n === im.v - 1 ? '#f8d850' : '#ffffff'); }); }
    [0, 1, 2, 3].forEach(function (k) { var c = meet(k); flat(S, c[0], c[1], 'adv-goatstone', 'f0').setScale(1.3).setAlpha(0.9); pl.things.push({ x: c[0], y: c[1], max: 0.95, bias: -0.3, text: function () { return !s.met.rocky || s.got.sorryrocks ? '' : 'Say "excuse me"'; }, fn: function () {
      var old = pl.rk.map(function (im) { return [im.x, im.y]; }); z.sorryrocks = Sr.turn(z.sorryrocks, k); K.store(s); S.hintRing.setVisible(false); layRocks(); S.lock++; sfx('scrape'); ring(196, 0.3); ring(247, 0.3);
      pl.rk.forEach(function (im, j) { var x = im.x, y = im.y; im.setPosition(old[j][0], old[j][1]); S.tweens.add({ targets: im, x: x, y: y, duration: 300, ease: 'Sine.easeInOut', onUpdate: function () { im.no.setPosition(im.x, im.y - 36); } }); }); S.time.delayedCall(330, function () { S.lock--; S.refresh(); if (Sr.solved(z.sorryrocks)) S.winItem('sorryrocks', iso(3.8, 13.6).x, iso(3.8, 13.6).y); });
    } }); });
    // ---- the toll stones
    pl.lines = S.add.graphics().setDepth(-851); pl.sw = X.swaps(S, pl, { it: 'toll', who: 'runa', cells: To.AT.map(function (c, n) { return tollAt(n); }), free: true, oy: 17 / 21, get: function () { return z.toll; }, name: function (v) { return 'number ' + v; }, look: function () { return ['adv-runestone', 'f0']; }, after: function () { if (To.solved(z.toll)) { [392, 494, 587, 784].forEach(function (f, n) { S.time.delayedCall(n * 90, function () { ring(f, 1); }); }); S.winItem('toll', iso(13.75, 11.5).x, iso(13.75, 11.5).y); } } });
    pl.tn = pl.sw.ims.map(function (im) { return X.words(S, im.x, im.y - 14, '', 20).setDepth(im.depth + 1); });
    // the door, once it is open: a little light in it
    pl.refresh = function () {
      pl.wt.forEach(function (im, n) { var c = [LANE[z.lift[n]], ROW(n)], p = iso(c[0], c[1]); im.th.x = c[0]; im.setPosition(p.x, p.y).setDepth(K.depth(c[0], c[1]) + 3); im.no.setPosition(p.x, p.y - 13).setDepth(im.depth + 1); });
      var a = Li.sum(z.lift, 1), b = Li.sum(z.lift, 2); pl.heads[0].setText('grass'); pl.heads[1].setText('basket ' + a).setColor(a === b ? '#f8d850' : '#fff3c8'); pl.heads[2].setText('rope ' + b).setColor(a === b ? '#f8d850' : '#fff3c8'); layRocks();
      pl.sw.draw(); pl.tn.forEach(function (t, n) { t.setText(String(z.toll[n])).setY(pl.sw.ims[n].y - 14); }); var g = pl.lines.clear(); To.joins.forEach(function (j) { var bad = To.clash(z.toll, j), a = tollAt(j[0]), b = tollAt(j[1]); a = iso(a[0], a[1]); b = iso(b[0], b[1]); g.lineStyle(7, 0x2a1d49, 0.5).lineBetween(a.x, a.y, b.x, b.y); g.lineStyle(bad ? 5 : 3, bad ? 0xff5a4a : 0x8adcc8, bad ? 1 : 0.7).lineBetween(a.x, a.y, b.x, b.y); });
    };
  };
  X.hint.lift = function (S) { var g = S.S.pz.lift, a = R.Lift.all()[0], n; for (n = 4; n >= 0 && g[n] === a[n]; n--); if (n < 0) return; S.say(ST.gussie.hint.concat([['gussie', 'The ' + ['one', 'three', 'nine', 'twenty-seven', 'eighty-one'][n] + ' wants to be ' + ['on the grass', 'in the basket', 'on the rope'][a[n]] + '.']]), function () { S.mark(S.place.wt[n], LANE[g[n]], ROW(n)); }); };
  X.reset.lift = function (S) { S.S.pz.lift = R.Lift.START.slice(); };
  X.hint.sorryrocks = function (S) { var a = R.Rocks.solve(S.S.pz.sorryrocks), c; if (!a || !a.length) return; c = meet(a[0]); S.say(ST.rocky.hint, function () { S.mark(null, c[0], c[1]); }); };
  X.reset.sorryrocks = function (S) { S.S.pz.sorryrocks = R.Rocks.START.slice(); };
  X.hint.toll = function (S) { var z = S.S.pz.toll, best = null, n = -1; R.Toll.all().forEach(function (a) { var c = a.filter(function (v, i) { return v === z[i]; }).length; if (c > n) { n = c; best = a; } }); S.place.sw.hint(best, function () { return ST.runa.hint; }); };
  X.reset.toll = function (S) { S.S.pz.toll = R.Toll.START.slice(); if (S.place.sw) S.place.sw.hold = -1; };
  void U; void k2;
})();
