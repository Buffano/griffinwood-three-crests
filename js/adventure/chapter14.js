/* Griffinwood: The Three Crests - js/adventure/chapter14.js : the Academy grounds. Mixed into the scene like chapters.js. */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, U = GW.AdvUI, M = GW.AdvChapters, K = GW.AdvKit, iso = K.iso, ring = K.ring, sfx = K.sfx, k2 = R.key, SET = M.SET, X = M.EXTRA, P = M.PLACES, prop = X.prop, flat = X.flat;
  R.CHAPTERS.grounds.live = true; X.first.grounds = 'court'; X.icon.grounds = 'frogs'; X.lead.grounds = 'The garden gate under the Great Staircase is open.'; X.doors.grounds = X.doors.stairs;
  var G = ['interior', 'interior-greenhouse'], F = ['interior', 'interior-grounds'];
  P.court = { chap: 'grounds', room: 'courtyard', js: ['interior', 'interior-courtyard', 'interior-greenhouse'], t: 0.42, name: 'The Academy Courtyard', at: [1, 6], face: 'right', shut: [], exits: [{ at: [0, 6], to: 'stairs', arrive: [1, 3], label: 'Stairs' }, { at: [6, 0], to: 'glass', arrive: [1, 6], label: 'Glasshouse' }, { at: [11, 0], to: 'practice', arrive: [1, 7], label: 'Practice grounds' }] };
  P.glass = { chap: 'grounds', room: 'greenhouse', js: G, t: 0.42, name: 'The Glasshouse', at: [1, 6], face: 'right', shut: [], exits: [{ at: [0, 6], to: 'court', arrive: [6, 1], label: 'Courtyard' }, { at: [10, 0], to: 'maze', arrive: [2, 6.5], label: 'Hedge maze' }] };
  P.maze = { chap: 'grounds', room: 'hedge-maze', js: G, t: 0.42, name: 'The Hedge Maze', at: [2, 6.5], face: 'right', shut: [], exits: [{ at: [0, 6], to: 'glass', arrive: [10, 1], label: 'Glasshouse' }] };
  P.practice = { chap: 'grounds', room: 'practice-grounds', js: F, t: 0.42, name: 'The Practice Grounds', at: [1, 7], face: 'right', shut: [], exits: [{ at: [0, 7], to: 'court', arrive: [11, 1], label: 'Courtyard' }, { at: [11, 0], to: 'lake', arrive: [1, 7], label: 'The lake' }] };
  P.lake = { chap: 'grounds', room: 'student-lake', js: F, t: 0.42, name: 'The Student Lake', at: [1, 7], face: 'right', shut: [], exits: [{ at: [0, 7], to: 'practice', arrive: [11, 1], label: 'Practice grounds' }, { at: [0, 2], to: 'boats', arrive: [1, 6], label: 'Boathouse' }] };
  P.boats = { chap: 'grounds', room: 'boathouse', js: F, t: 0.42, name: 'The Boathouse', at: [1, 6], face: 'right', shut: [], exits: [{ at: [0, 6], to: 'lake', arrive: [1, 2], label: 'The lake' }] };

  SET.glass = function (pl) {
    var S = this, z = S.S.pz, s = S.S, Q = R.Pots, C = z.pots.map(function (v, i) { return [Q.x0 + i, Q.y]; }); pl.things = [];
    pl.sw = X.swaps(S, pl, { it: 'pots', who: 'holly', cells: C, oy: 23 / 25, fixed: Q.FIXED, get: function () { return z.pots; }, name: function (v) { return ['one', 'two', 'three', 'four'][v - 1]; }, look: function (v) { return ['adv-singpot', 'f' + (v - 1)]; }, after: function () { if (Q.solved(z.pots)) { z.pots.forEach(function (v, i) { S.time.delayedCall(i * 170, function () { ring([392, 494, 587, 784][v - 1], 0.9); }); }); S.winItem('pots', iso(4.5, 7).x, iso(4.5, 7).y); } } });
    pl.nos = C.map(function (c) { var p = iso(c[0], c[1]); return X.words(S, p.x, p.y - 4, '', 17).setDepth(GW.depth(c[0], c[1]) + 4); });
    pl.refresh = function () { pl.sw.draw(); pl.nos.forEach(function (t, i) { t.setText(String(z.pots[i])).setY(pl.sw.ims[i].y - 6).setColor(Q.ok(z.pots, i) ? '#f8d850' : '#fff3c8').setVisible(!!s.met.holly); }); };
  };
  SET.practice = function (pl) {
    var S = this, z = S.S.pz, s = S.S, D = R.Duel, i; pl.things = []; X.yard(S, D.x0, D.y0, D.N, D.N, 0xf2f2dc, 0x4a8a3c, 0.35); pl.pupils = [];
    for (i = 0; i < D.N * D.N; i++) (function (n) { var c = X.at(D, n), g = D.GIVEN.indexOf(n) >= 0; pl.pupils.push(prop(S, c[0], c[1], 'adv-pupil', 'f' + (g ? 2 : n % 2), 21 / 23)); if (g) return pl.block.add(k2(c[0], c[1])); pl.things.push({ x: c[0], y: c[1], max: 0.75, bias: -0.6, text: function () { return !s.met.thump || s.got.duel ? '' : z.duel.indexOf(n) >= 0 ? 'Send this duellist off' : D.full(z.duel).length >= D.N ? '' : 'Stand a duellist here'; }, fn: function () { var j = z.duel.indexOf(n); if (j >= 0) z.duel.splice(j, 1); else z.duel.push(n); sfx(j >= 0 ? 'pop' : 'click'); S.hintRing.setVisible(false); K.store(s); S.refresh(); if (D.solved(z.duel)) S.winItem('duel', iso(5, 4).x, iso(5, 4).y); } }); })(i);
    pl.refresh = function () { var f = D.full(z.duel), bad = D.bad(z.duel); pl.pupils.forEach(function (im, n) { im.setVisible(f.indexOf(n) >= 0); if (bad.indexOf(n) >= 0) im.setTint(0xff8a7a); else im.clearTint(); }); };
  };
  SET.lake = function (pl) {
    var S = this, z = S.S.pz, s = S.S, Q = R.Frogs, g = pl.ground; pl.things = []; pl.ground = function (x, y, r) { return g(x, y, r) && !(x > 3.4 && y < 6.6); };
    pl.pads = Q.START.map(function (v, i) { return flat(S, Q.x0 + i, Q.y, 'adv-lily', 'f0'); }); pl.frogs = Q.START.map(function (v, i) { return prop(S, Q.x0 + i, Q.y, 'adv-padfrog', 'f0', 10 / 12); });
    pl.sit = function () { pl.frogs.forEach(function (im, i) { var p = iso(Q.x0 + i, Q.y), v = z.frogs[i]; im.setPosition(p.x, p.y).setVisible(!!v).setFrame('f' + (v === 2 ? 1 : 0)); }); };
    Q.START.forEach(function (v, i) { pl.things.push({ x: Q.x0 + i, y: Q.y, max: 1.35, bias: -0.3, text: function () { return s.met.nessa && !s.got.frogs && Q.hop(z.frogs, i) ? 'Tap for this frog' : ''; }, fn: function () { var m = Q.hop(z.frogs, i), im = pl.frogs[i], a = iso(Q.x0 + i, Q.y), b, o = { t: 0 }; if (!m) return; b = iso(Q.x0 + m.to, Q.y); S.lock++; S.hintRing.setVisible(false); ring(z.frogs[i] === 1 ? 392 : 294, 0.25);
      S.tweens.add({ targets: o, t: 1, duration: 320, onUpdate: function () { im.setPosition(a.x + (b.x - a.x) * o.t, a.y + (b.y - a.y) * o.t - Math.sin(o.t * Math.PI) * 40); }, onComplete: function () { S.lock--; z.frogs = m.s; K.store(s); sfx('pop'); S.refresh(); if (Q.solved(z.frogs)) S.winItem('frogs', iso(9, 6).x, iso(9, 6).y); else if (!z.frogs.some(function (q, n) { return Q.hop(z.frogs, n); })) U.toast('Everybody is stuck. Ask Nessa to blow the whistle.', 4200); } }); } }); });
    pl.refresh = pl.sit;
  };
  SET.maze = function (pl) {                                                            // the hedges are thin and the paths are narrow, so the hero walks a little slimmer here
    var S = this, rm = pl.room; pl.things = []; pl.block.clear(); pl.ground = function (x, y) { return rm.floor(x, y, 0.17); }; pl.open = function (x, y) { return rm.floor(x, y, 0.17); }; pl.fits = function (x, y) { return rm.floor(x, y, 0.17); };
    pl.things.push({ x: 5.9, y: 3.8, max: 1.5, text: function () { return 'Read the sundial'; }, fn: function () { ring(659, 0.8); S.spark(iso(5.9, 3.8).x, iso(5.9, 3.8).y - 40, 0xf8d850, 26); U.banner('The middle of the maze', 'It is exactly now', 2400); } });
  };
  X.hint.pots = function (S) { S.place.sw.hint(R.Pots.all()[0], function (v, i) { return [['holly', 'See that ' + ['one', 'two', 'three', 'four'][v - 1] + '? Its mouth\'s open. It wants to be pot number ' + (i + 1) + ', counting from the door.']]; }); };
  X.reset.pots = function (S) { S.S.pz.pots = R.Pots.START.slice(); S.place.sw.hold = -1; };
  X.hint.duel = function (S) { var D = R.Duel, z = S.S.pz.duel, a = D.all()[0], bad = z.filter(function (n) { return a.indexOf(n) < 0; })[0], n = bad != null ? bad : a.filter(function (n) { return z.indexOf(n) < 0; })[0], c; if (n == null) return; c = X.at(D, n); S.say(bad != null ? [['thump', 'THAT ONE! They\'ll be soup! Move them!']] : ST.thump.hint, function () { S.mark(null, c[0], c[1]); }); };
  X.reset.duel = function (S) { S.S.pz.duel = []; };
  X.hint.frogs = function (S) { var Q = R.Frogs, a = Q.solve(S.S.pz.frogs); if (!a) return S.say([['nessa', 'They\'re stuck, or they\'re about to be. No shame in it. Peep! Back to the start.']], function () { S.resetFor('frogs'); }); S.say(ST.nessa.hint, function () { S.mark(S.place.frogs[a[0]], Q.x0 + a[0], Q.y + 1); }); };
  X.reset.frogs = function (S) { S.S.pz.frogs = R.Frogs.START.slice(); };
})();
