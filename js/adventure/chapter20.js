/* Griffinwood: The Three Crests - js/adventure/chapter20.js : the dwarves' hold, the Gate Hall and the Forge Deeps. Mixed into the scene like chapters.js. */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, M = GW.AdvChapters, K = GW.AdvKit, iso = K.iso, ring = K.ring, sfx = K.sfx, SET = M.SET, X = M.EXTRA, P = M.PLACES, prop = X.prop, flat = X.flat;
  function near(q, x, y, r) { return Math.hypot(x - q[0], y - q[1]) < r; }
  R.CHAPTERS.hold.live = true; X.first.hold = 'gatehall'; X.icon.hold = 'forgeheat'; X.lead.hold = 'Brannoc says that you may come in. Ride the Corkscrew lift, and go through the little door.'; X.doors.hold = X.doors.north; X.ACTS[X.ACTS.length - 1].push('hold');
  var JS = P.cliff.js.concat('gatehall', 'deeps'), RM = JS.concat('interior', 'interior-hold', 'interior-deeps');      // a map must never load the room files itself: they have to wait for AdvPlaces.hook
  P.gatehall = { chap: 'hold', map: 'GateHall', js: JS, t: 0.56, name: 'The Gate Hall', at: [2, 14], face: 'right', exits: [{ at: [1, 14], to: 'winch', arrive: [4, 3], label: 'The winch house' }, { at: [2, 3], to: 'lanterns', arrive: [1, 2], label: 'The lantern shop' }, { at: [16, 3], to: 'guesthouse', arrive: [1, 2], label: 'The Guest House' }, { at: [20, 3], to: 'gatelodge', arrive: [1, 2], label: 'The gate lodge' },
    { at: [12, 1], to: 'deeps', arrive: [3, 12], label: 'The Forge Deeps', need: function (s) { return !!s.got.shares; }, no: 'The great stair is dark, all the way down. Bodil would light it, if somebody could share out her lanterns.' }] };
  P.deeps = { chap: 'hold', map: 'Deeps', js: JS, t: 0.56, name: 'The Forge Deeps', at: [3, 12], face: 'right', exits: [{ at: [1, 12], to: 'gatehall', arrive: [12, 3], label: 'The Gate Hall' }, { at: [2, 5], to: 'forge', arrive: [1, 2], label: 'The forge hall' }, { at: [22, 15], to: 'minekitchen', arrive: [1, 2], label: 'The miners\' kitchen' }, { at: [16, 17], to: 'depot', arrive: [1, 2], label: 'The cart depot' }] };
  function room(id, key, name, to, arrive) { P[id] = { chap: 'hold', room: key, js: RM, t: 0.6, name: name, at: [1, 2], face: 'right', shut: [], exits: [{ at: [0, 2], to: to, arrive: arrive, label: 'Outside' }] }; }
  room('lanterns', 'hold-lanterns', 'The Lantern Shop', 'gatehall', [2, 4]); room('guesthouse', 'hold-guesthouse', 'The Guest House', 'gatehall', [16, 4]); room('gatelodge', 'hold-gatelodge', 'The Gate Lodge', 'gatehall', [20, 4]);
  room('forge', 'deeps-forge', 'The Forge Hall', 'deeps', [2, 6]); room('minekitchen', 'deeps-kitchen', 'The Miners\' Kitchen', 'deeps', [22, 16]); room('depot', 'deeps-depot', 'The Cart Depot', 'deeps', [18, 17]);
  P.winch.exits.push({ at: [5, 3], to: 'gatehall', arrive: [2, 14], label: 'The little door', need: function (s) { return !!s.done.cliff; }, no: 'The little door is shut. It looks as if it is thinking about it.' });
  M.MAPS.GateHall = { ox: 120000, wild: true, prep: function (m) { var L = m.layout; L.stalls = L.stalls.filter(function (q) { return q[2] !== 4; }); L.stalls[0] = [8.6, 1.5, 0]; [[15.6, 18.4], [4.6, 18.4], [8.4, 18.5], [12, 18.2]].forEach(function (q, i) { L.statues[i + 2] = [q[0], q[1], L.statues[i + 2][2]]; }); L.lamps[1] = [12.6, 13.6]; },
    away: function (st) { X.dwarves(st.scene, ['dorrit', 'bodil', 'ingrid']); return Object.keys(st.dw).map(function (k) { return st.dw[k].img; }).concat(st.sellers.map(function (c) { return c.img; }), [st.cart.img, st.ropeImg]); },
    lift: function (x, y) { return GW.GateHall.inWater(x, y) ? -8 : 0; },
    free: function (x, y) {
      var m = GW.GateHall, L = m.layout; if (x < 0.5 || y < 0.55 || x > 23.4 || y > 19.4 || m.inHouse(x, y, 0.04) || m.inWater(x, y) || near(L.coracle, x, y, 0.7)) return false;
      return !L.stalls.some(function (q) { return near(q, x, y, 0.85); }) && !L.statues.some(function (q) { return near(q, x, y, 0.5); }) && !L.lamps.some(function (q) { return near(q, x, y, 0.3); }) && !L.crystals.some(function (q) { return near(q, x, y, 0.55); }) && !near(L.board, x, y, 0.6) && !near(L.way, x, y, 0.5);
    } };
  M.MAPS.Deeps = { ox: 126000, wild: true, prep: function (m) { var L = m.layout; L.depot.gy = 14.7; L.lamps = L.lamps.filter(function (q) { return q[0] !== 7 && q[0] !== 12; }); },
    away: function (st) { X.dwarves(st.scene, ['pell', 'ingrid']); return st.miners.concat(st.carts).map(function (c) { return c.img; }).concat([st.ing.img, st.bucket, st.rideCart.img]); },
    free: function (x, y) {
      var m = GW.Deeps, L = m.layout; if (x < 0.5 || y < 0.55 || x > 25.4 || y > 17.5 || m.inHouse(x, y, 0.04)) return false;
      return !L.lamps.some(function (q) { return near(q, x, y, 0.3); }) && !L.crystals.some(function (q) { return near(q, x, y, 0.55); }) && !(Math.abs(x - L.platform[0]) < 1 && Math.abs(y - L.platform[1]) < 0.45) && !near(L.way, x, y, 0.5) && !near(L.flueSign, x, y, 0.45);
    } };

  // ------------------------------------------------------------------ the lantern shares
  function shelfAt(n) { return [5.4 + (n % 3) * 1.5, 6.2 + (n / 3 | 0) * 1.6]; }
  SET.gatehall = function (pl) {
    var S = this, z = S.S.pz, s = S.S, Q = R.Shares, C = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(shelfAt), HUE = ['amber', 'blue', 'rose'], g = S.add.graphics().setDepth(-851); pl.things = [];
    [0, 1, 2].forEach(function (r) { var a = shelfAt(r * 3), y = a[1], q = [[a[0] - 0.7, y - 0.45], [a[0] + 3.7, y - 0.45], [a[0] + 3.7, y + 0.45], [a[0] - 0.7, y + 0.45]].map(function (c) { return iso(c[0], c[1]); }); g.fillStyle(0x6e4828, 1).fillPoints(q, true); g.lineStyle(3, 0xe0bc54, 0.9).strokePoints(q, true); });
    pl.sw = X.swaps(S, pl, { it: 'shares', who: 'bodil', cells: C, free: true, oy: 18 / 20, get: function () { return z.shares; }, name: function (v) { return HUE[v % 3] + ' ' + Q.W[v]; }, look: function (v) { return ['adv-sharelamp' + v % 3, 'f0']; }, after: function () { if (Q.solved(z.shares)) { [330, 392, 494, 659].forEach(function (f, n) { S.time.delayedCall(n * 100, function () { ring(f, 1); }); }); S.winItem('shares', iso(6.9, 7.8).x, iso(6.9, 7.8).y); } } });
    pl.nos = pl.sw.ims.map(function (im) { return X.words(S, im.x, im.y - 15, '', 18).setDepth(im.depth + 1); }); pl.sums = [0, 1, 2].map(function (r) { var p = iso(9.6, shelfAt(r * 3)[1]); return X.words(S, p.x, p.y, '', 20).setDepth(K.depth(9.6, shelfAt(r * 3)[1]) + 2); });
    pl.refresh = function () { pl.sw.draw(); pl.nos.forEach(function (t, n) { t.setText(String(Q.W[z.shares[n]])).setY(pl.sw.ims[n].y - 15); }); pl.sums.forEach(function (t, r) { t.setText('= ' + Q.weight(z.shares, r)).setColor(Q.ok(z.shares, r) ? '#f8d850' : '#ffffff'); }); };
  };
  X.hint.shares = function (S) {                                                         // aim for the order of shelves and places that needs the fewest swaps from here
    var a = R.Shares.all()[0], z = S.S.pz.shares, best, n = -1, PM = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]; PM.forEach(function (p) { var goal = [], k = 0; p.forEach(function (r, to) { var sh = a.slice(r * 3, r * 3 + 3), now = z.slice(to * 3, to * 3 + 3), left = sh.filter(function (v) { return now.indexOf(v) < 0; }); now.forEach(function (v) { if (sh.indexOf(v) >= 0) { goal.push(v); k++; } else goal.push(left.shift()); }); }); if (k > n) { n = k; best = goal; } });
    S.place.sw.hint(best, function () { return ST.bodil.hint; }); };
  X.reset.shares = function (S) { S.S.pz.shares = R.Shares.START.slice(); if (S.place.sw) S.place.sw.hold = -1; };

  // ------------------------------------------------------------------ the carts and the forge
  var TY = [7.2, 9, 10.8], TX = 7.5, TOOL = [['adv-bellows', [3.6, 5.7], 'Pump the bellows (double)', 18 / 20], ['adv-coalheap', [4.95, 5.7], 'Shovel in coal (+7)', 16 / 18], ['adv-trough', [6.3, 5.7], 'Throw on water (\u22125)', 14 / 16]];
  function stand(r) { return [+(TX + R.Carts.CAP[r] * 1.5 - 0.1).toFixed(2), TY[r]]; }
  SET.deeps = function (pl) {
    var S = this, z = S.S.pz, s = S.S, C = R.Carts, F = R.Forge, g = S.add.graphics().setDepth(-851); pl.things = []; pl.hitch = -1;
    C.CAP.forEach(function (n, r) {
      var y = TY[r], i, a, b; for (i = -0.5; i < n * 1.5 - 0.6; i += 0.5) { a = iso(TX + i, y - 0.5); b = iso(TX + i, y + 0.5); g.lineStyle(6, 0x5a3a20, 1).lineBetween(a.x, a.y, b.x, b.y); } [-0.28, 0.28].forEach(function (o) { a = iso(TX - 0.7, y + o); b = iso(TX + n * 1.5 - 0.8, y + o); g.lineStyle(4, 0x9a9aa8, 1).lineBetween(a.x, a.y, b.x, b.y); }); a = iso(TX - 0.75, y - 0.55); b = iso(TX - 0.75, y + 0.55); g.lineStyle(10, 0xc83a3a, 1).lineBetween(a.x, a.y, b.x, b.y);
      var c = stand(r); flat(S, c[0], c[1], 'adv-goatstone', 'f0').setScale(1.5);
      pl.things.push({ x: c[0], y: c[1], max: 1.25, bias: -0.3, text: function () { var q = z.carts[r]; if (!s.met.rolf || s.got.carts) return ''; return pl.hitch < 0 ? q.length ? 'Hitch up cart ' + q[q.length - 1] : '' : pl.hitch === r ? 'Let go of the cart' : C.can(z.carts, pl.hitch, r) ? 'Push cart ' + z.carts[pl.hitch][z.carts[pl.hitch].length - 1] + ' on here' : 'This track is full'; }, fn: function () {
        S.hintRing.setVisible(false); if (pl.hitch < 0) { pl.hitch = r; sfx('pop'); return S.refresh(); } if (pl.hitch === r) { pl.hitch = -1; sfx('click'); return S.refresh(); } var t = C.move(z.carts, pl.hitch, r), im; if (!t) return sfx('click'); pl.hitch = -1; im = pl.ct[t[r][t[r].length - 1] - 1]; var x = im.x, y = im.y; z.carts = t; K.store(s); S.refresh(); var tx = im.x, ty = im.y; im.setPosition(x, y); S.lock++; sfx('scrape'); ring(147, 0.25);
        S.tweens.add({ targets: im, x: tx, y: ty, duration: 340, ease: 'Sine.easeInOut', onUpdate: function () { im.no.setPosition(im.x, im.y - 15); }, onComplete: function () { S.lock--; if (C.solved(z.carts)) S.winItem('carts', iso(10.5, 7.2).x, iso(10.5, 7.2).y); } });
      } });
    });
    pl.ct = [1, 2, 3, 4, 5].map(function (v) { var im = prop(S, TX, TY[0], 'adv-minecart', 'f0', 22 / 25); im.no = X.words(S, 0, 0, String(v), 20); return im; });
    pl.heat = X.words(S, pl.st.mouth.x, pl.st.mouth.y - 22, '', 34).setDepth(900120); pl.want = X.words(S, pl.st.mouth.x, pl.st.mouth.y + 6, '', 15).setDepth(900120); pl.tools = TOOL.map(function (q, k) { var im = prop(S, q[1][0], q[1][1], q[0], 'f0', q[3]); pl.things.push({ x: q[1][0], y: q[1][1], max: 1.15, bias: -0.3, text: function () { return !s.met.ingrid || s.got.forgeheat ? '' : F.go(z.forgeheat, k) === null ? k === 2 ? 'Too cold for more water' : 'That would be far too hot' : q[2]; }, fn: function () {
      var h = F.go(z.forgeheat, k); if (h === null) return sfx('click'); z.forgeheat = h; K.store(s); S.hintRing.setVisible(false); S.lock++; if (k) sfx(k === 1 ? 'scrape' : 'bubble'); else { sfx('pop'); im.setFrame('f1'); } ring(120 + h * 5, 0.5); S.spark(pl.st.mouth.x, pl.st.mouth.y, k === 2 ? 0x9ccdf2 : 0xffa040, 12); S.time.delayedCall(220, function () { S.lock--; im.setFrame('f0'); S.refresh(); if (F.solved(h)) S.winItem('forgeheat', pl.st.mouth.x, pl.st.mouth.y + 30); });
    } }); return im; });
    pl.refresh = function () {
      z.carts.forEach(function (q, r) { q.forEach(function (v, i) { var im = pl.ct[v - 1], c = [TX + i * 1.5, TY[r]], p = iso(c[0], c[1]), up = pl.hitch === r && i === q.length - 1; im.setPosition(p.x, p.y + 6 - (up ? 8 : 0)).setDepth(K.depth(c[0], c[1]) + 3); if (up) im.setTint(0xfff0a0); else im.clearTint(); im.no.setPosition(p.x, im.y - 15).setDepth(im.depth + 1).setColor(!r && v === i + 1 ? '#f8d850' : '#ffffff'); }); });
      var h = z.forgeheat; pl.heat.setText(s.met.ingrid ? String(h) : '').setColor(h === F.GOAL ? '#f8d850' : h > 75 ? '#ff8a6a' : '#ffffff'); pl.want.setText(s.met.ingrid && !s.got.forgeheat ? 'wants ' + F.GOAL : '');
    };
  };
  X.hint.carts = function (S) { var a = R.Carts.solve(S.S.pz.carts), c, d; S.place.hitch = -1; S.refresh(); if (!a || !a.length) return; c = stand(a[0][0]); d = iso(stand(a[0][1])[0], stand(a[0][1])[1]); S.say(ST.rolf.hint.concat([['rolf', 'And push it on to the ' + ['long', 'middle', 'short'][a[0][1]] + ' track.']]), function () { S.mark(null, c[0], c[1]); S.spark(d.x, d.y - 10, 0x9ad0ff, 18); }); };
  X.reset.carts = function (S) { S.place.hitch = -1; S.S.pz.carts = JSON.parse(JSON.stringify(R.Carts.START)); };
  X.hint.forgeheat = function (S) { var a = R.Forge.solve(S.S.pz.forgeheat), c; if (!a || !a.length) return; c = TOOL[a[0]][1]; S.say(ST.ingrid.hint, function () { S.mark(S.place.tools[a[0]], c[0], c[1]); }); };
  X.reset.forgeheat = function (S) { S.S.pz.forgeheat = R.Forge.START; };
})();
