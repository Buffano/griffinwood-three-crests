/* Griffinwood: The Three Crests - js/adventure/chapter17.js : the road north, Mossback Rise. Mixed into the scene like chapters.js. */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, U = GW.AdvUI, M = GW.AdvChapters, K = GW.AdvKit, iso = K.iso, ring = K.ring, sfx = K.sfx, k2 = R.key, SET = M.SET, X = M.EXTRA, P = M.PLACES, prop = X.prop, flat = X.flat, OX = 102000;
  R.CHAPTERS.north.live = true; X.first.north = 'mossback'; X.icon.north = 'hatgoats'; X.lead.north = 'The stile in the orchard fence, on Applecross Hill, leads to the road north.'; X.doors.north = X.doors.forest; X.ACTS.push(['north']);
  P.mossback = { chap: 'north', map: 'Mossback', js: X.ART.concat('north-art', 'mossback'), t: 0.56, name: 'Mossback Rise', at: [13, 20], face: 'up', exits: [{ at: [13, 21], to: 'orchard', arrive: [14, 12], label: 'Applecross Hill' }, { at: [5, 14], to: 'lodge', arrive: [1, 3], label: 'The Lodge' }, { at: [14, 12], to: 'fishhut', arrive: [1, 1], label: 'Fishing hut' }] };
  var IN = X.ART.concat('north-art', 'mossback', 'interior', 'interior-north');
  P.lodge = { chap: 'north', room: 'north-lodge', js: IN, t: 0.6, name: 'The Bramblecoat Lodge', at: [1, 3], face: 'right', shut: [], exits: [{ at: [0, 3], to: 'mossback', arrive: [5, 15], label: 'Outside' }, { at: [7, 0], to: 'pancakes', arrive: [1, 2], label: 'Kitchen' }] };
  P.pancakes = { chap: 'north', room: 'north-kitchen', js: IN, t: 0.6, name: 'The Lodge Kitchen', at: [1, 2], face: 'right', shut: [], exits: [{ at: [0, 2], to: 'lodge', arrive: [8, 1], label: 'Lodge' }] };
  P.fishhut = { chap: 'north', room: 'north-fishhut', js: IN, t: 0.6, name: 'Ferris\'s Fishing Hut', at: [1, 1], face: 'right', shut: [], exits: [{ at: [0, 1], to: 'mossback', arrive: [14, 13], label: 'Outside' }] };
  P.orchard.exits.push({ at: [15, 10], to: 'mossback', arrive: [13, 20], label: 'The road north', need: function (s) { return !!s.done.orchard; }, no: 'A sign on the stile says "NORTH: PINES, LAKE, PANCAKES." Hopkirk would like the orchard finished first.' });
  // the places kept clear for the puzzles
  var RECTS = [[2, 14, 9, 8], [18, 13, 7, 6], [13, 5, 2, 4], [8, 21, 7, 6], [24, 19, 6, 6], [13, 18, 4, 4]], LOG = [6, 21], SHORE = [[[14.3, 6.9], [14, 6.2], [13.9, 5.5]], [[13.4, 7.2], [13.1, 6.5], [13, 5.8]]], ISLE = [[[22, 6.2], [22.5, 6.6], [23, 7]], [[22.3, 5.6], [22.8, 6], [23.3, 6.3]]], BOAT = [[17.2, 8.6], [21, 7.6]];
  function deck(x, y) { return x > 11.65 && x < 13.35 && y > 17.7 && y < 20.4; }
  function spot(im) { var a = (im.x - OX) / 64, b = im.y / 32; return [b + a, b - a]; } function cleared(q) { return RECTS.some(function (r) { return q[0] > r[0] - 0.8 && q[1] > r[1] - 0.8 && q[0] < r[0] + r[2] && q[1] < r[1] + r[3]; }); }
  M.MAPS.Mossback = { ox: OX, wild: true, prep: function (m) { var L = m.layout; L.boulders = L.boulders.filter(function (b) { return !cleared(b); }); L.goatRock = [27, 14.2]; L.hopperSpots = [[15.4, 13], [4, 7], [26, 19]]; },
    away: function (st) { var out = []; st.trees.forEach(function (t) { var q = spot(t.img); if (cleared(q) || Math.hypot(q[0] - 22.6, q[1] - 6.2) < 1.4) { out.push(t.img); t.gone = true; } }); st.goats.forEach(function (g) { out.push(g.img, g.shadow || g.sh); }); return out; },
    lift: function (x, y) { return deck(x, y) ? (5 + 5 * Math.sin(Math.max(0, Math.min(1, (y - 17.9) / 2.2)) * Math.PI)) * 2 : 0; },
    free: function (x, y) {
      var m = GW.Mossback, L = m.layout, st = m._state(); if (x < 0.5 || y < 0.6 || x > 29.4 || y > 21.5) return false; if (deck(x, y) || x > 14.3 && x < 17.75 && y > 7.35 && y < 8.65) return true; if (m.inLake(x, y) || m.inWater(x, y) || m.inHouse(x, y, 0.04)) return false; if (x > L.woodpile[0] - 0.9 && x < L.woodpile[0] + 0.7 && Math.abs(y - L.woodpile[1]) < 0.5) return false;
      if (!st._at) st._at = st.trees.filter(function (t) { return !t.gone; }).map(function (t) { return spot(t.img); }); return !st._at.some(function (q) { return Math.hypot(x - q[0], y - q[1]) < 0.42; }) && !L.boulders.some(function (q) { return Math.hypot(x - q[0], y - q[1]) < 0.75; }) && !L.lanterns.some(function (q) { return Math.hypot(x - q[0], y - q[1]) < 0.3; });
    } };

  SET.mossback = function (pl) {
    var S = this, z = S.S.pz, s = S.S, O = R.Logs, Q = R.Goat, B = R.Row, i; pl.things = [];
    // ---- the log pile, laid out on the slope so that it stands up straight on the screen
    var C = z.logpile.map(function (v, n) { var c = O.cell(n); return [LOG[0] + c[1] - c[0], LOG[1] - c[1] - 2 * c[0]]; });
    pl.sw = X.swaps(S, pl, { it: 'logpile', who: 'orvald', cells: C, fixed: O.FIXED, oy: 16 / 18, get: function () { return z.logpile; }, name: function (v) { return v + ' log'; }, look: function (v, n) { return ['adv-log', O.FIXED.indexOf(n) >= 0 ? 'f1' : 'f0']; }, after: function () { if (O.solved(z.logpile)) S.winItem('logpile', iso(6, 17).x, iso(6, 17).y); } });
    pl.nos = C.map(function (c) { var p = iso(c[0], c[1]); return X.words(S, p.x - 8, p.y, '', 17).setDepth(GW.depth(c[0], c[1]) + 4); }); pl.lines = S.add.graphics().setDepth(-851);
    C.forEach(function (c, n) { var u = O.under(n); if (u) u.forEach(function (m) { var a = iso(c[0], c[1]), b = iso(C[m][0], C[m][1]); pl.lines.lineStyle(3, 0xf0e0b0, 0.35).lineBetween(a.x, a.y, b.x, b.y); }); });
    // ---- the hat goat
    pl.stones = []; for (i = 0; i < Q.W * Q.H; i++) (function (n) { var c = X.at(Q, n), im = flat(S, c[0], c[1], 'adv-goatstone', 'f0'); pl.stones.push(im); pl.things.push({ x: c[0], y: c[1], max: 0.8, bias: -0.6, text: function () { if (!s.met.tumble || s.got.hatgoats) return ''; var g = z.hatgoats; return n === g[g.length - 1] ? g.length > 1 ? 'Send the goat back one hop' : '' : Q.next(g).indexOf(n) >= 0 ? 'Call the goat here' : ''; }, fn: function () {
      var g = z.hatgoats, back = n === g[g.length - 1], from = X.at(Q, g[g.length - 1]), to, o = { t: 0 }; z.hatgoats = back ? g.slice(0, -1) : g.concat(n); to = X.at(Q, z.hatgoats[z.hatgoats.length - 1]); K.store(s); S.lock++; S.hintRing.setVisible(false); ring(back ? 220 : 330 + z.hatgoats.length * 18, 0.3);
      S.tweens.add({ targets: o, t: 1, duration: 380, onUpdate: function () { pl.setGoat(from[0] + (to[0] - from[0]) * o.t, from[1] + (to[1] - from[1]) * o.t, Math.sin(o.t * Math.PI) * 54); }, onComplete: function () { S.lock--; sfx('click'); S.refresh(); if (Q.solved(z.hatgoats)) return S.winItem('hatgoats', pl.goat.x, pl.goat.y); if (!Q.next(z.hatgoats).length) U.toast('The goat has nowhere left to hop. Stand by him and send him back one.', 3600); } }); } }); })(i);
    var gk = pl.st.goats; pl.goat = S.add.image(0, 0, gk[0].keys['hat' + gk[0].hat][0]).setScale(2).setOrigin(0.5, 1); pl.setGoat = function (x, y, h) { var p = iso(x, y); pl.goat.setPosition(p.x, p.y + 6 - h).setDepth(GW.depth(x, y) + 5); };
    // ---- the rowing boat
    pl.crew = [0, 1].map(function (kind) { return [0, 1, 2].map(function (j) { return kind ? X.fig(S, pl, 'tumble', 13, 6) : S.add.image(0, 0, gk[j].keys['hat' + gk[j].hat][0]).setScale(2).setOrigin(0.5, 1); }); });
    pl.stand = function (im, x, y) { var p = iso(x, y); im.setPosition(p.x, p.y + 4).setDepth(GW.depth(x, y) + 4); if (im.sh) im.sh.setPosition(p.x, p.y); };
    pl.ship = function (x, y) { var p = iso(x, y), a = pl.boat0; pl.st.boat.x = a[0] + p.x - a[2]; pl.st.boatY = a[1] + p.y - a[3]; pl.st.boat.setDepth(GW.depth(x, y) - 2); }; var b0 = iso(BOAT[0][0], BOAT[0][1]); pl.boat0 = [pl.st.boat.x, pl.st.boatY, b0.x, b0.y];
    pl.crewUp = function () { [0, 1].forEach(function (kind) { pl.crew[kind].forEach(function (im, j) { var c = (j < z.rowboat[kind] ? SHORE : ISLE)[kind][j]; if (s.got.rowboat) c = ISLE[kind][j]; pl.stand(im, c[0], c[1]); }); }); var c = BOAT[s.got.rowboat ? 1 : z.rowboat[2]]; pl.ship(c[0], c[1]); };
    function names(l) { return l[0] === 2 ? 'Two goats' : l[1] === 2 ? 'Two cubs' : l[0] && l[1] ? 'A goat and a cub' : l[0] ? 'One goat' : 'One cub'; } pl.names = names;
    function row(l) {
      var n = B.go(z.rowboat, l), side = z.rowboat[2], from = BOAT[side], to = BOAT[1 - side], o = { t: 0 }, who = []; if (!n.safe) { sfx('close'); return S.say([['ferris', 'Wait, wait! That would leave more goats than cubs on one of the shores. Think of the pancakes!']]); }
      [0, 1].forEach(function (kind) { var on = pl.crew[kind].filter(function (im, j) { return side ? j >= z.rowboat[kind] : j < z.rowboat[kind]; }); who = who.concat(side ? on.slice(0, l[kind]) : on.slice(on.length - l[kind])); }); S.lock++; sfx('pop');
      S.tweens.add({ targets: o, t: 1, duration: 1500, ease: 'Sine.easeInOut', onUpdate: function () { var x = from[0] + (to[0] - from[0]) * o.t, y = from[1] + (to[1] - from[1]) * o.t; pl.ship(x, y); who.forEach(function (im, j) { pl.stand(im, x + (j ? 0.35 : -0.25), y + (j ? -0.1 : 0.1)); im.y -= 12; }); }, onComplete: function () { S.lock--; z.rowboat = n.s; K.store(s); S.refresh(); if (B.solved(z.rowboat)) S.winItem('rowboat', iso(22.5, 6.2).x, iso(22.5, 6.2).y); } });
    }
    pl.things.push({ x: 17.2, y: 8, max: 1.3, bias: -0.2, text: function () { return !s.met.ferris || s.got.rowboat ? '' : z.rowboat[2] ? 'Call the boat back' : 'Load the boat'; }, fn: function () { S.hintRing.setVisible(false); S.say([['ferris', z.rowboat[2] ? 'The boat\'s at the island. Who\'s bringing it back?' : 'The boat\'s here. Who\'s next?']], null, B.LOADS.filter(function (l) { return B.go(z.rowboat, l); }).map(function (l) { return [names(l), function () { row(l); }]; })); } });
    pl.refresh = function () {
      pl.sw.draw(); pl.nos.forEach(function (t, n) { t.setText(String(z.logpile[n])).setY(pl.sw.ims[n].y - 14).setVisible(!!s.met.orvald).setColor(O.under(n) && O.ok(z.logpile, n) ? '#f8d850' : '#fff3c8'); });
      var g = z.hatgoats, nx = s.met.tumble && !s.got.hatgoats ? Q.next(g) : [], c = X.at(Q, g[g.length - 1]); pl.stones.forEach(function (im, n) { im.setFrame(nx.indexOf(n) >= 0 ? 'f1' : 'f0'); if (g.indexOf(n) >= 0) im.setTint(0x6a7a94); else im.clearTint(); }); pl.setGoat(c[0], c[1], 0); pl.crewUp();
    };
  };
  X.hint.logpile = function (S) { S.place.sw.hint(R.Logs.all()[0], function (v, n) { var c = R.Logs.cell(n); return [['orvald', '(He points at log ' + v + ', and then at the ' + ['bottom', 'second', 'third', 'top'][c[0]] + ' row' + (c[0] < 3 ? ', number ' + (c[1] + 1) + ' from the left' : '') + '.) Hm!']]; }); };
  X.reset.logpile = function (S) { S.S.pz.logpile = R.Logs.START.slice(); S.place.sw.hold = -1; };
  X.hint.hatgoats = function (S) { var Q = R.Goat, z = S.S.pz, f = Q.finish(z.hatgoats), c; if (!f) { while (!f) { z.hatgoats = z.hatgoats.slice(0, -1); f = Q.finish(z.hatgoats); } K.store(S.S); S.refresh(); return S.say([['tumble', 'He couldn\'t get to them all from there! So I made him go back a bit. He can do it from here. My star rock says so.']]); } c = X.at(Q, f[z.hatgoats.length]); S.say(ST.tumble.hint, function () { S.mark(null, c[0], c[1]); }); };
  X.reset.hatgoats = function (S) { S.S.pz.hatgoats = R.Goat.START.slice(); };
  X.hint.rowboat = function (S) { var a = R.Row.solve(S.S.pz.rowboat), t; if (!a || !a.length) return; t = S.place.names(a[0]).toLowerCase(); S.say(ST.ferris.hint.concat([['ferris', '...I\'d send ' + t + (S.S.pz.rowboat[2] ? ' back.' : ' over next.')]]), function () { S.mark(null, 17, 8); }); };
  X.reset.rowboat = function (S) { S.S.pz.rowboat = R.Row.START.slice(); };
})();
