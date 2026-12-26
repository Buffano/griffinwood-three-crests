/* Griffinwood: The Three Crests - js/adventure/chapter5.js : the west road and Velmarrow's Grand Canal. Mixed into the scene like chapters.js. */
(function () {
  'use strict';
  var GW = window.GW, R = GW.AdvRules, ST = GW.AdvStory, U = GW.AdvUI, M = GW.AdvChapters, K = GW.AdvKit, iso = K.iso, depth = K.depth, ring = K.ring, sfx = K.sfx, k2 = R.key, SET = M.SET, X = M.EXTRA;
  var NOTE = [392, 440, 493.9, 587.3, 659.3, 740, 784], ART = ['island-art', 'wood-art', 'westroad-art', 'mesa-art', 'velmarrow-art', 'roadtrip'];
  R.CHAPTERS.canal.live = true;
  function hasKey(s) { return !!s.got.key; } function sailed(s) { return !!s.met.ferry; }
  Object.assign(M.PLACES, {
    road: { chap: 'canal', map: 'Road', js: ART.concat('westroad'), t: 0.38, name: 'The West Road', at: [26, 4], face: 'left', exits: [{ at: [28, 3], to: 'village', arrive: [2, 19], label: 'Griffinwood' }, { at: [1, 15], to: 'canal', arrive: [27, 5], label: 'Velmarrow', need: hasKey, no: 'The barrier is down and locked. The Sorry Lot have the key.' }] },
    canal: { chap: 'canal', map: 'Canal', js: ART.concat('canal'), t: 0.42, name: 'The Grand Canal', at: [27, 5], face: 'left', exits: [{ at: [28, 5], to: 'road', arrive: [3, 15], label: 'West road' }, { at: [19, 21], to: 'quay', arrive: [2, 11], label: 'Rain ferry' }, { at: [1, 12], to: 'oldq', arrive: [27, 10], label: 'Old Quarter', need: function (s) { return !!s.done.canal; }, no: 'The lane to the Old Quarter is flooded. They\'re bailing it out while you help here.' }] }
  });
  M.PLACES.quay.exits.push({ at: [1, 11], to: 'canal', arrive: [19, 20], label: 'Rain ferry', need: sailed, no: 'The rain ferry sails to Velmarrow. You have to be known there first, and the west road goes all the way.' });

  function seg(p, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t); }
  function line(p, l) { var m = 99; for (var i = 1; i < l.length; i++) m = Math.min(m, seg(p, l[i - 1], l[i])); return m; }
  function box(l) { return function (x, y) { return l.some(function (b) { return x > b[0] && y > b[1] && x < b[2] && y < b[3]; }); }; }
  var MAPS = {
    Road: { ox: 54000, w: 28, h: 18, prep: function (m) { m.layout.hide = [[4, 32], [5, 33], [6, 34]]; },
      free: (function () { var ROAD = [[27.9, 3.4], [24.5, 4.8], [21.5, 6.6], [18.6, 8.6], [15.5, 9.4], [12.6, 11.05], [9.8, 11.05], [6.8, 13.4], [3.8, 14.6], [0.6, 15.6]], CREEK = [[11.6, -2], [11.3, 2], [11.9, 5], [11.1, 8], [11.25, 11], [10.7, 14], [11.3, 17], [11, 20]];
        return function (x, y) { if (x > 9.6 && x < 12.8 && y > 10.55 && y < 11.45) return true; if (line([x, y], CREEK) < 0.75) return false; return line([x, y], ROAD) < 1.45 || x > 3.4 && x < 9.6 && y > 10.4 && y < 14.6 && line([x, y], ROAD) < 2.9; }; })(),
      lift: function (x, y) { var a = x - 10.2; return a > 0 && a < 1.9 && y > 10.5 && y < 11.5 ? (6 + 3 * Math.sin(a / 1.9 * Math.PI)) * 2 : 0; } },
    Canal: { ox: 72000, w: 32, h: 22, prep: function (m) { m.layout.banners = m.layout.banners.filter(function (b) { return b[0] !== 11.2; }); },
      free: (function () {
        var solid = box([[9.6, 5.4, 11.5, 6.5], [7.7, 6.7, 9.6, 7.6], [11.2, 5.2, 13, 6.2], [28.4, -1, 32.4, 3.6], [29.4, 4.6, 32.4, 8.6], [28.2, 6.2, 29, 7], [7.6, 18.6, 10.4, 21.4], [10.2, 17.5, 11.2, 18.1]]);
        return function (x, y) { var m = GW.Canal, d = MAPS.Canal.deck(x, y); if (d) return true; if (x > 20.6 && x < 26.35 && y > 10.62 && y < 17.4) return true; if (x < 0.1 || y < 0.1 || x > 31.9 || y > 21.9) return false; return !m.inWater(x + 0.06, y + 0.06) && !m.inWater(x, y) && !m.inHouse(x, y, 0.04) && !solid(x, y) && !m.layout.lamps.some(function (l) { return Math.hypot(l[0] - x, l[1] - y) < 0.45; }); }; })(),
      deck: function (x, y) { return y > 6.6 && y < 7.45 && x > 12 && x < 18 ? ['heron', (x - 12) / 6] : y > 18.15 && y < 19.4 && x > 12 && x < 18 ? ['dry', (x - 12) / 6] : x > 5.55 && x < 6.45 && y > 13.6 && y < 16.4 ? ['second', (y - 13.6) / 2.8] : null; },
      lift: function (x, y) { var d = this.deck(x, y); return d ? 2 * (6 + (d[0] === 'heron' ? 9 : 6) * Math.sin(d[1] * Math.PI)) : 0; } }
  };
  M.MAPS = MAPS; X.ART = ART;
  // an outdoor map from the village game: its scenery stays, its own townsfolk step aside for ours
  X.map = function (S, pl) {
    var d = pl.def, m = MAPS[d.map], N = GW[d.map], st, keep = d.keep || []; if (GW.RoadTrip) GW.RoadTrip.tidySoon = function () {}; if (m.prep) m.prep(N, S); N.install(S, { getTime: function () { return pl.t; }, isFound: function () { return false; }, onEgg: function () {}, onSight: function () {}, onInfo: function () {} }); if (N._build) N._build(); st = N._state(); st.people = st.people || []; st.zones.length = 0;
    pl.org = { x: m.ox, y: 0, up: m.up }; pl.box = (N._K && N._K.BOUNDS) || m.box || { x: 53280, y: -320, w: 1760, h: 1220 }; pl.lift = m.lift && function (x, y) { return m.lift(x, y); };
    pl.ground = function (x, y, r) { return m.free(x - r, y - r) && m.free(x + r, y - r) && m.free(x - r, y + r) && m.free(x + r, y + r); };
    pl.sheet = function (id) { var a = st.people.filter(function (a) { return a.id === id; })[0]; return a ? a.key : m.sheets && m.sheets[id]; };
    function hush(fn) { if (!m.wild) return fn(); var q = GW.North, f = GW.Forest && GW.Forest.resume; GW.North = { enter: function () {}, leave: function () {} }; if (f) GW.Forest.resume = function () {}; try { fn(); } finally { GW.North = q; if (f) GW.Forest.resume = f; } }      // these maps would like to step back into the Quay themselves
    var away = []; st.people.forEach(function (a) { if (['tally', 'fenn', 'boatman'].concat(keep).indexOf(a.id) < 0) away.push(a.img, a.shadow); }); [st.pack, st.mCloud, st.mRain].concat(st.lotBushes || []).forEach(function (o) { if (o) away.push(o); }); (m.hide || []).forEach(function (c) { var q = { x: (c[0] - c[1]) * 32 + m.ox, y: (c[0] + c[1]) * 16 - (m.up ? m.up(c[0], c[1]) : 0) }; st.objs.forEach(function (o) { if (o.type === 'Image' && Math.abs(o.x - q.x) < 3 && Math.abs(o.y - q.y) < 3) away.push(o); }); }); (m.gone || []).forEach(function (h) { var o = st.houses[h]; away.push(o.img); if (o.glow) away.push(o.glow); });
    if (m.away) m.away(st).forEach(function (o) { if (o) away.push(o); }); pl.st = st;
    pl.north = { enter: function (o) { hush(function () { N.enter({ fade: o.fade }); }); }, leave: function (o) { hush(function () { N.leave(o); }); }, _state: function () { return st; }, update: function (now, dt) { N.update(now, dt); away.forEach(function (o) { o.setVisible(false); }); } };
    pl.tall = st.objs.filter(function (o) { return o.type === 'Image' && o.displayHeight > 90 && o.displayWidth < 420 && o.depth > 0 && o.depth < 800 && away.indexOf(o) < 0; }); pl.tall.forEach(function (o) { o.advA = o.alpha; });
  };
  function prop(S, x, y, key, f, oy, lift) { var p = iso(x, y); return S.add.image(p.x, p.y, key, f).setScale(2).setOrigin(0.5, oy).setDepth(depth(x, y) + (lift || 3)); }
  function flat(S, x, y, key, f) { var p = iso(x, y); return S.add.image(p.x, p.y, key, f).setScale(2).setDepth(-850); }

  X.prop = prop; X.flat = flat;
  X.words = function (S, x, y, t, size) { return S.add.text(x, y, t, { fontFamily: 'Georgia, serif', fontSize: (size || 15) + 'px', fontStyle: 'bold', color: '#fff3c8', stroke: '#2a1d49', strokeThickness: 4 }).setOrigin(0.5).setResolution(2); };
  X.yard = function (S, x0, y0, w, h, line, fill, alpha) { var g = S.add.graphics().setDepth(-852), i, a, b, q = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]].map(function (c) { return iso(c[0] - 0.5, c[1] - 0.5); }); g.fillStyle(fill, alpha); g.fillPoints(q, true); g.lineStyle(1, 0xc8d4f4, 0.25); for (i = 1; i < w; i++) { a = iso(x0 + i - 0.5, y0 - 0.5); b = iso(x0 + i - 0.5, y0 + h - 0.5); g.lineBetween(a.x, a.y, b.x, b.y); } for (i = 1; i < h; i++) { a = iso(x0 - 0.5, y0 + i - 0.5); b = iso(x0 + w - 0.5, y0 + i - 0.5); g.lineBetween(a.x, a.y, b.x, b.y); } g.lineStyle(4, line, 0.95); g.strokePoints(q, true); return g; };
  X.fig = function (S, pl, id, x, y) { var p = iso(x, y), im = S.add.image(p.x, p.y + 4, pl.sheet(id), 'idle-down-0').setScale(2).setOrigin(0.5, 1).setDepth(depth(x, y) + 4); im.sh = S.add.image(p.x, p.y, 'gw-shadow').setScale(2).setDepth(-440); return im; };
  X.solid = function (houses, extra, lamps) { var b = houses.map(function (h) { return [h.gx, h.gy, h.o.A, h.o.B]; }).concat(extra || []); return function (x, y) { return b.some(function (h) { return x > h[0] - 0.04 && x < h[0] + h[2] + 0.04 && y > h[1] - 0.04 && y < h[1] + h[3] + 0.04; }) || (lamps || []).some(function (l) { return Math.hypot(l[0] - x, l[1] - y) < 0.45; }); }; };
  // which way along the floor the hero is facing: 0 +x, 1 +y, 2 -x, 3 -y. Straight up, down, left and right lean one step round, always the same way.
  X.facing = function (fx, fy) { var a = (fx + fy) / 2, b = (fy - fx) / 2, y = Math.abs(Math.abs(a) - Math.abs(b)) < 0.12 ? a * b > 0 : Math.abs(b) > Math.abs(a); return y ? (b > 0 ? 1 : 3) : a > 0 ? 0 : 2; };
  X.cellIn = function (S, Q) { var W = Q.W || Q.N, H = Q.H || Q.N, x = Math.round(S.px) - Q.x0, y = Math.round(S.py) - Q.y0; return x < 0 || y < 0 || x >= W || y >= H ? -1 : y * W + x; };
  X.at = function (Q, n) { var W = Q.W || Q.N; return [Q.x0 + n % W, Q.y0 + (n / W | 0)]; };
  X.glide = function (S, c, ms, arc, done) { var o = { t: 0 }, x = S.px, y = S.py; S.lock++; S.tweens.add({ targets: o, t: 1, duration: ms, onUpdate: function () { S.px = x + (c[0] - x) * o.t; S.py = y + (c[1] - y) * o.t; S.put(); if (arc) S.hero.y -= Math.sin(o.t * Math.PI) * arc; }, onComplete: function () { S.px = c[0]; S.py = c[1]; S.put(); S.lock--; done(); } }); };
  X.clearing = function (list, rects, m) { return list.filter(function (q) { return !rects.some(function (r) { return q[0] > r[0] - m && q[0] < r[0] + r[2] - 1 + m && q[1] > r[1] - m && q[1] < r[1] + r[3] - 1 + m; }); }); };
  X.weeds = function (st, ox, up, rects) { return st.leafy.filter(function (o) { if (o.displayHeight > 90) return false; var a = (o.x - ox) / 64, b = (o.y + up) / 32, x = b + a, y = b - a; return rects.some(function (r) { return x > r[0] - 0.8 && y > r[1] - 0.8 && x < r[0] + r[2] - 0.2 && y < r[1] + r[3] - 0.2; }); }); };      // small plants growing where a puzzle goes
  X.keep = function (map, gone) { var h = GW[map]._state().houses; return Object.keys(h).filter(function (k) { return (gone || []).indexOf(k) < 0; }).map(function (k) { return h[k].h; }); };
  // ------------------------------------------------------------------ the Sorry Lot
  SET.road = function (pl) {
    var S = this, z = S.S.pz, AT = [[5, 12], [7, 11], [9, 10]], WHO = R.Sorry.WHO; AT.forEach(function (c) { pl.block.add(k2(c[0], c[1])); }); pl.bushes = AT.map(function (c) { return prop(S, c[0], c[1], 'adv-gorse', 'f0', 11 / 15); });
    function line(i) { var v = R.Sorry.SETS[z.sorry].says[i]; return [WHO[i], (v[1] ? 'It\'s under ' : 'It isn\'t under ') + (v[0] === i ? 'my bush.' : ST.CAST[WHO[v[0]]].name + '\'s bush.')]; }
    pl.talk = function (id) {
      var i = WHO.indexOf(id), s = S.S; if (i < 0 || s.got.key || !s.met.margaret) return false;
      S.say(ST[id].again.concat([line(i)]), null, id === 'margaret' ? [['Give me a hint', function () { S.say(ST.margaret.hint); }], ['Say it all again, please', function () { S.say([line(0), line(1), line(2)]); }], ['I\'ll have a think', null]] : null); return true;
    };
    pl.things = AT.map(function (c, i) { return { x: c[0], y: c[1], bias: 0.1, text: function () { return S.S.met.margaret && !S.S.got.key ? 'Look under ' + ST.CAST[WHO[i]].name + '\'s bush' : ''; }, fn: function () {
      S.spark(pl.bushes[i].x, pl.bushes[i].y - 14, 0x8fd078, 14); if (R.Sorry.answer(z.sorry) === i) return S.winItem('key', pl.bushes[i].x, pl.bushes[i].y, function () { U.toast('The barrier at the end of the road will open for you now.', 5000); });
      sfx('close'); z.sorry = (z.sorry + 1) % R.Sorry.SETS.length; K.store(S.S); S.say([['ludo', 'Sorry! Not that one.'], ['margaret', 'We\'ve hidden it again. You\'ll have to ask us all over again. Sorry.']]); } }; });
  };

  // ------------------------------------------------------------------ the Grand Canal: gutters and clouds
  SET.canal = function (pl) {
    var S = this, z = S.S.pz, G = R.Gutter, C = R.Clouds, i, n; function cell(n) { return [G.x0 + n % G.W, G.y0 + (n / G.W | 0)]; }
    pl.tiles = z.gutter.map(function (v, n) { var c = cell(n); return flat(S, c[0], c[1], 'adv-gut', 'f0'); }); flat(S, G.x0, G.y0 - 1, 'adv-gut', 'f' + (5 * 2 + 1)).setDepth(-851); pl.drains = G.OUT.map(function (n, i) { var c = cell(n), d = [[1, 0], [-1, 0], [0, 1]][i]; return flat(S, c[0] + d[0], c[1] + d[1], 'adv-drain', 'f0'); });
    pl.things = z.gutter.map(function (v, n) { var c = cell(n); return { x: c[0], y: c[1], max: 0.75, bias: -0.6, tool: true, text: function () { return S.S.met.hesketh && !S.S.got.gutter ? 'Turn this gutter' : ''; }, fn: function () { z.gutter[n] = G.turn(z.gutter[n]); ring(NOTE[n % 7], 0.35); S.hintRing.setVisible(false); S.refresh(); K.store(S.S); if (G.solved(z.gutter)) S.winItem('gutter', iso(9, 10.5).x, iso(9, 10.5).y); } }; });
    // the dry cake
    var g = S.add.graphics().setDepth(-849), q = [[C.x0 - 0.5, C.y0 - 0.5], [C.x0 + C.W - 0.5, C.y0 - 0.5], [C.x0 + C.W - 0.5, C.y0 + C.H - 0.5], [C.x0 - 0.5, C.y0 + C.H - 0.5]].map(function (c) { return iso(c[0], c[1]); });
    for (var y = C.y0; y < C.y0 + C.H; y++) for (var x = C.x0; x < C.x0 + C.W; x++) { var p = iso(x, y); g.fillStyle((x + y) & 1 ? 0x2a2440 : 0xc8c0e0, (x + y) & 1 ? 0.22 : 0.1); g.fillPoints([{ x: p.x, y: p.y - 16 }, { x: p.x + 32, y: p.y }, { x: p.x, y: p.y + 16 }, { x: p.x - 32, y: p.y }], true); }
    g.lineStyle(3, 0xf0c24c, 0.9); g.strokePoints(q, true); pl.step = 0; pl.next = S.add.graphics().setDepth(-848);
    pl.clouds = C.LIST.map(function (c) { var a = C.at(c, 0), p = iso(a[0], a[1]), o = { c: c, x: a[0], y: a[1], im: S.add.image(p.x, p.y, 'adv-cloud', 'f0').setScale(2).setOrigin(0.5, 1), sh: S.add.image(p.x, p.y, 'gw-shadow').setScale(2.4).setDepth(-440) }; return o; });
    var a0 = iso(C.x0, C.y0 + C.H), a1 = iso(C.x0 + C.W, C.y0), top = iso(C.x0, C.y0).y, low = iso(C.x0 + C.W, C.y0 + C.H).y, front = pl.tall.filter(function (o) { var b = o.getBounds(); return o.depth > (C.x0 + C.y0) * 10 && b.right > a0.x && b.x < a1.x && b.bottom > top + 60 && b.y < low; });   // the houses between us and the square
    pl.rings = function () { var g = pl.next; g.clear(); front.forEach(function (o) { o.advA = S.cake ? 0.22 : 1; o.setAlpha(o.advA); }); if (!S.cake) return; C.LIST.forEach(function (c) { var a = C.at(c, S.cake.n + 1), p = iso(a[0], a[1]); g.lineStyle(3, 0xcfe4ff, 0.8); g.strokeEllipse(p.x, p.y, 40, 20); }); };
    pl.talk = function (id) { if (id !== 'bettony' || S.S.got.cake || !S.S.met.bettony) return false; S.say(ST.bettony.again, null, [[S.cake ? 'I need a fresh one' : 'Hand me the cake', function () { S.takeCake(); }], ['Show me a dry way', function () { S.hintFor('cake'); }], ['Not just yet', null]]); return true; };
    pl.refresh = function () { var w = G.wet(z.gutter), won = S.S.got.gutter, fed = G.fed(z.gutter); pl.tiles.forEach(function (t, n) { t.setFrame('f' + (z.gutter[n] * 2 + (won || w.on.indexOf(n) >= 0 ? (z.gutter[n] && w.on.indexOf(n) >= 0 ? 1 : 0) : 0))); }); pl.drains.forEach(function (d, i) { d.setFrame(fed[i] ? 'f1' : 'f0'); }); pl.clouds.forEach(function (o) { o.im.setVisible(!S.S.got.cake); o.sh.setVisible(!S.S.got.cake); }); };
    pl.tick = function (now, dt) {
      var k = S.cake, f = 'f' + (Math.floor(now / 130) % 3), v = Math.min(1, dt * 9); pl.clouds.forEach(function (o) { var a = C.at(o.c, k ? k.n : pl.step); o.x += (a[0] - o.x) * v; o.y += (a[1] - o.y) * v; var p = iso(o.x, o.y); o.im.setFrame(f).setPosition(p.x, p.y + 2 + Math.sin(now / 500 + o.c[5]) * 2).setDepth(depth(o.x, o.y) + 6).setAlpha(k ? 0.95 : 0.7); o.sh.setPosition(p.x, p.y); });
      if (!k) return; k.im.setPosition(S.hero.x, S.hero.y - 84 + Math.sin(now / 250) * 2); var c = [Math.round(S.px), Math.round(S.py)]; if (S.lock || (c[0] === k.at[0] && c[1] === k.at[1])) return;
      var wet = C.hit(k.at, c, k.n); k.n = (k.n + 1) % C.PERIOD; pl.step = k.n; k.at = c; ring(330 + (k.n % 4) * 40, 0.12); pl.rings();
      if (wet) return S.dropCake('Soggy! A cloud got it. Bettony has more.'); if (!C.inside(c[0], c[1]) && !C.porch(c[0], c[1])) return S.dropCake('Soggy! The rain outside the gold line means business.');
      if (c[0] === C.TO[0] && c[1] === C.TO[1]) { S.dropCake(); S.winItem('cake', iso(27, 11).x, iso(27, 11).y); }
    };
  };
  M.takeCake = function () { var S = this, pl = S.place; if (S.cake) S.dropCake(); S.cake = { n: 0, at: [Math.round(S.px), Math.round(S.py)], im: S.add.image(0, 0, 'adv-dish-cake').setScale(2).setDepth(900135) }; pl.step = 0; pl.rings(); sfx('click'); U.toast('Carry it to Lord Mantle. The clouds move when you do.', 4000); };
  M.dropCake = function (why) { var S = this, k = S.cake; if (!k) return; S.cake = null; k.im.destroy(); if (S.place && S.place.next) { S.place.rings(); S.place.way = null; } if (why) { sfx('pop'); S.spark(S.hero.x, S.hero.y - 60, 0x9ccdf2, 16); U.toast(why, 3600); } };

  var say = function (S, id, f) { S.say(ST[ST.ITEMS[id].who].hint, f); };
  X.hint.gutter = function (S) { say(S, 'gutter', function () { var G = R.Gutter, n = G.hint(S.S.pz.gutter), x = G.x0 + n % G.W, y = G.y0 + (n / G.W | 0); if (n >= 0) S.mark(S.place.tiles[n], x, y); }); };
  X.reset.gutter = function (S) { S.S.pz.gutter = R.Gutter.START.slice(); };
  X.hint.cake = function (S) { say(S, 'cake', function () { var C = R.Clouds, k, here = [Math.round(S.px), Math.round(S.py)], a, pre = []; if (!S.cake) S.takeCake(); k = S.cake;
    if (!C.inside(here[0], here[1])) { var p = here.slice(), n = k.n; while (p[1] !== C.FROM[1]) { p = [p[0], p[1] + Math.sign(C.FROM[1] - p[1])]; pre.push(p); n++; } while (p[0] !== C.FROM[0]) { p = [p[0] + Math.sign(C.FROM[0] - p[0]), p[1]]; pre.push(p); n++; } a = C.solve(C.FROM, n); if (a) a = pre.slice(0, -1).concat(a); } else a = C.solve(here, k.n);
    if (!a) return U.toast('No dry way from there. Ask Bettony for a fresh cake.', 4000); S.place.way = { cells: a, until: S.now + 60000 }; }); };
  X.leave = function (S) { if (S.cake) S.dropCake(); };
  X.finale.canal = function (S, pl) { pl.t = 0.61; S.time.delayedCall(16000, function () { pl.t = pl.def.t; }); };
  X.outside = function (S) { S.things.push({ x: 0.2, y: 19, max: 1.6, bias: -0.3, text: function () { return S.S.ended ? 'Take the west road' : ''; }, fn: function () { sfx('door'); S.goTo('road'); } }); };
  X.arrive = function (S, id) { if (X.arrives[id]) X.arrives[id](S); if (id === 'canal') S.S.met.ferry = true; };
})();
