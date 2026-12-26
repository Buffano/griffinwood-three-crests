/* Griffinwood: The Three Crests - js/adventure/rules.js
 * The rules of the game with no drawing in them: hero choices, the three puzzles, the hint solver and the save.
 * Nothing here knows about Phaser, pixels or the page, so another engine (an HD-2D sequel) can use this file as it is.
 * Works as a plain browser script (GW.AdvRules) and in Node (require).
 */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis;
  var GW = (root.GW = root.GW || {}), R = (GW.AdvRules = {});
  function key(x, y) { return x + ',' + y; }
  R.key = key;

  // ------------------------------------------------------------------ the hero
  // Four choices for each of five features. `id`s are saved, so rename labels freely but never ids.
  R.CHOICES = {
    color: [{ id: 'fern', label: 'Fern', coat: 0x4f9a5c, hat: 0x2f6b46, accent: 0xf0c24c }, { id: 'plum', label: 'Plum', coat: 0x8a5cc0, hat: 0x573a90, accent: 0xf6d464 },
            { id: 'tide', label: 'Tide', coat: 0x3f86c4, hat: 0x2b5490, accent: 0xf4ead0 }, { id: 'ember', label: 'Ember', coat: 0xd0573f, hat: 0x8c3440, accent: 0xf6d464 }],
    hat:   [{ id: 'witch', label: 'Pointed' }, { id: 'sun', label: 'Straw' }, { id: 'beret', label: 'Feathered' }, { id: 'knit', label: 'Woolly' }],
    hair:  [{ id: 'long', label: 'Long copper', color: 0xc25a2c }, { id: 'curly', label: 'Dark curls', color: 0x33242c }, { id: 'braid', label: 'Gold braid', color: 0xe8bc50 }, { id: 'bob', label: 'Silver bob', color: 0xc4c8dc }],
    skin:  [{ id: 'a', label: 'Porcelain', color: 0xf8d6b4 }, { id: 'b', label: 'Honey', color: 0xe0ab7c }, { id: 'c', label: 'Chestnut', color: 0xb0764c }, { id: 'd', label: 'Umber', color: 0x7c4e34 }],
    tool:  [{ id: 'staff', label: 'Lantern staff', reach: 1, verb: 'Raise the staff', how: 'Lights lamps by touch. Trades places with garden stones.' },
            { id: 'bow', label: 'Ribbon bow', reach: 5, verb: 'Loose an arrow', how: 'Works from far away. Nudges garden stones back.' },
            { id: 'hammer', label: 'Oak hammer', reach: 1, verb: 'Swing the hammer', how: 'Wakes things with a thump. Knocks garden stones along.' },
            { id: 'flute', label: 'Reed flute', reach: 5, verb: 'Play the flute', how: 'Charms things from afar. Calls garden stones to you.' }]
  };
  R.FEATURES = ['color', 'hat', 'hair', 'skin', 'tool'];
  R.pick = function (feature, id) { var l = R.CHOICES[feature]; return l.filter(function (c) { return c.id === id; })[0] || l[0]; };
  R.cleanHero = function (h) {
    var o = {}; h = h || {};
    R.FEATURES.forEach(function (f) { o[f] = R.pick(f, h[f]).id; });
    o.name = String(h.name || '').replace(/\s+/g, ' ').trim().slice(0, 14) || 'Wren';
    return o;
  };

  // ------------------------------------------------------------------ puzzle 1: the five wisp lamps (Flame)
  // Lamps stand in a ring. Waking one also flips its two neighbours. Every position can be solved, in five steps or fewer.
  var L = (R.Lamps = { N: 5, START: [0, 1, 0, 0, 0] });
  L.press = function (s, i) { var o = s.slice(), n = L.N; [i, (i + 1) % n, (i + n - 1) % n].forEach(function (k) { o[k] = o[k] ? 0 : 1; }); return o; };
  L.solved = function (s) { return s.every(function (v) { return !!v; }); };
  L.solve = function (s) {
    var best = null, m, i, t, list;
    for (m = 0; m < 1 << L.N; m++) { t = s; list = []; for (i = 0; i < L.N; i++) if (m >> i & 1) { t = L.press(t, i); list.push(i); } if (L.solved(t) && (!best || list.length < best.length)) best = list; }
    return best;
  };

  // ------------------------------------------------------------------ puzzle 2: the garden stones (Stone)
  // o plate, S stone, # planter, . lawn. Stones stay on the lawn; the hero may stand anywhere walkable.
  var G = (R.Garden = { x0: 25, y0: 4, MAP: ['..##...', '....oS.', '.oS..o.', 'S......', '....##.'] });
  G.setMap = function (rows) {
    G.MAP = rows; G.lawn = {}; G.plates = []; G.start = []; G.planters = [];
    rows.forEach(function (r, y) { r.split('').forEach(function (c, x) {
      var k = key(G.x0 + x, G.y0 + y), p = [G.x0 + x, G.y0 + y];
      if (c === '#') { G.planters.push(p); return; }
      G.lawn[k] = true; if (c === 'o') G.plates.push(p); if (c === 'S') G.start.push(p);
    }); });
  };
  var DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  function at(blocks, x, y) { for (var i = 0; i < blocks.length; i++) if (blocks[i][0] === x && blocks[i][1] === y) return i; return -1; }
  /* What the tool can do from a cell. walk(x, y) says if the ground is open (stones not counted).
   * -> [{ i, dir, to: [x, y], hero: [x, y] | null }]  dir points from the hero to the stone */
  G.moves = function (tool, hx, hy, blocks, walk) {
    var out = [], reach = R.pick('tool', tool).reach;
    DIRS.forEach(function (d) {
      for (var n = 1; n <= reach; n++) {
        var x = hx + d[0] * n, y = hy + d[1] * n, i = at(blocks, x, y);
        if (i < 0) { if (!walk(x, y)) return; continue; }
        var to = tool === 'staff' ? [hx, hy] : tool === 'flute' ? [x - d[0], y - d[1]] : [x + d[0], y + d[1]];
        if (tool === 'flute' && n === 1) return;                                       // it is already beside you
        if (!G.lawn[key(to[0], to[1])] || at(blocks, to[0], to[1]) >= 0) return;
        out.push({ i: i, dir: d, to: to, hero: tool === 'staff' ? [x, y] : null }); return;
      }
    });
    return out;
  };
  G.apply = function (blocks, m) { return blocks.map(function (b, i) { return i === m.i ? m.to.slice() : b.slice(); }); };
  G.onPlate = function (b) { return at(G.plates, b[0], b[1]) >= 0; };
  G.solved = function (blocks) { return blocks.every(G.onPlate); };
  /* Shortest answer from here, or null. -> [{ from: [x, y], i, dir, to }]. Also used for hints while playing. */
  G.solve = function (tool, hero, blocks, walk, limit) {
    var ground = {}, ask = walk; walk = function (x, y) { var k = x * 64 + y, v = ground[k]; if (v === undefined) v = ground[k] = !!ask(x, y); return v; };   // the ground does not change while we think
    function flood(h, bl) {
      var seen = new Set([h[0] * 64 + h[1]]), q = [h], n = 0, i, c, x, y, k; bl.forEach(function (b) { seen.add(b[0] * 64 + b[1]); });
      while (n < q.length) { c = q[n++]; for (i = 0; i < 4; i++) { x = c[0] + DIRS[i][0]; y = c[1] + DIRS[i][1]; k = x * 64 + y; if (!seen.has(k) && walk(x, y)) { seen.add(k); q.push([x, y]); } } }
      return q;
    }
    function id(bl, cells) { var m = cells.reduce(function (a, c) { return c[1] < a[1] || (c[1] === a[1] && c[0] < a[0]) ? c : a; }); return bl.map(function (b) { return b.join('.'); }).sort().join('|') + '@' + m.join('.'); }
    if (G.solved(blocks)) return [];
    var cells = flood(hero, blocks), seen = {}, q = [{ b: blocks, c: cells, p: null, m: null }], n = 0; seen[id(blocks, cells)] = 1;
    while (n < q.length && n < (limit || 40000)) {
      var s = q[n++];
      for (var j = 0; j < s.c.length; j++) {
        var h = s.c[j], ms = G.moves(tool, h[0], h[1], s.b, walk);
        for (var k = 0; k < ms.length; k++) {
          var b2 = G.apply(s.b, ms[k]), c2 = flood(ms[k].hero || h, b2), nd = { b: b2, c: c2, p: s, m: { from: h, i: ms[k].i, dir: ms[k].dir, to: ms[k].to } };
          if (G.solved(b2)) { var path = []; for (var t = nd; t.m; t = t.p) path.unshift(t.m); return path; }
          var ky = id(b2, c2); if (!seen[ky]) { seen[ky] = 1; q.push(nd); }
        }
      }
    }
    return null;
  };

  // ------------------------------------------------------------------ puzzle 3: the bellflowers (Song)
  var T = (R.Tune = { ROUNDS: [3, 4, 5] });
  T.make = function (rnd) {                                                            // one tune that grows; no note three times in a row
    var o = [], max = T.ROUNDS[T.ROUNDS.length - 1], n; rnd = rnd || Math.random;
    while (o.length < max) { n = Math.floor(rnd() * 4); if (o.length > 1 && o[o.length - 1] === n && o[o.length - 2] === n) continue; o.push(n); }
    return o;
  };
  // -> 'wrong' | 'more' | 'round' | 'done'
  T.hear = function (tune, round, count, note) {
    if (tune[count] !== note) return 'wrong';
    if (count + 1 < T.ROUNDS[round]) return 'more';
    return round + 1 < T.ROUNDS.length ? 'round' : 'done';
  };

  // ------------------------------------------------------------------ progress and save
  R.CRESTS = ['flame', 'stone', 'song'];
  R.FEATHERS = 10;
  R.fresh = function (hero) {
    return { v: 1, hero: R.cleanHero(hero), pos: null, met: {}, crests: { flame: false, stone: false, song: false }, lamps: L.START.slice(), stones: null, feathers: [], ended: false, seconds: 0 };
  };
  R.crestCount = function (s) { return R.CRESTS.filter(function (c) { return s.crests[c]; }).length; };
  R.load = function (text) {                                                           // anything broken or foreign -> null, never an exception
    try {
      var s = JSON.parse(text); if (!s || s.v !== 1 || !s.hero) return null;
      var o = R.fresh(s.hero);
      R.CRESTS.forEach(function (c) { o.crests[c] = !!(s.crests && s.crests[c]); });
      if (Array.isArray(s.lamps) && s.lamps.length === L.N) o.lamps = s.lamps.map(function (v) { return v ? 1 : 0; });
      if (Array.isArray(s.stones) && s.stones.length === G.start.length && s.stones.every(function (b) { return Array.isArray(b) && G.lawn[key(b[0], b[1])]; })) o.stones = s.stones;
      if (Array.isArray(s.feathers)) o.feathers = s.feathers.filter(function (n, i, a) { return n >= 0 && n < R.FEATHERS && n % 1 === 0 && a.indexOf(n) === i; });
      if (Array.isArray(s.pos) && s.pos.length === 2 && s.pos.every(isFinite)) o.pos = s.pos;
      Object.keys(s.met || {}).forEach(function (k) { o.met[k] = true; });
      o.ended = !!s.ended; o.seconds = +s.seconds || 0; return o;
    } catch (e) { return null; }
  };

  G.setMap(G.MAP);
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})();
