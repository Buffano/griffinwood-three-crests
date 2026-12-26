/* Griffinwood: The Three Crests - js/adventure/rules2.js
 * Rules for the three chapters beyond the gate: nine puzzles with solvers (used for hints and tests), and their part of the save.
 * No drawing in here either. Adds to GW.AdvRules; works in Node after rules.js. Cells are [x, y] in the room or map they belong to.
 */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis, R = typeof module !== 'undefined' && module.exports ? require('./rules.js') : root.GW.AdvRules;
  var DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]], key = R.key;
  function has(list, x, y) { for (var i = 0; i < list.length; i++) if (list[i][0] === x && list[i][1] === y) return i; return -1; }
  R.has = has;
  R.CHAPTERS = {
    castle:  { n: 2, name: 'The Cold Supper', where: 'Inside the castle', items: ['candle', 'supper', 'star'] },
    quay:    { n: 3, name: 'The Bridge to the Quay', where: 'Over the drawbridge', items: ['wheel', 'goose', 'garland'] },
    academy: { n: 4, name: 'First Day at the Academy', where: 'Behind the west doors', items: ['echo', 'rune', 'book'] }
  };
  R.chapterOf = function (item) { for (var c in R.CHAPTERS) if (R.CHAPTERS[c].items.indexOf(item) >= 0) return c; return null; };
  R.chapterCount = function (s, c) { return R.CHAPTERS[c].items.filter(function (i) { return s.got[i]; }).length; };
  R.reach = function (s, short) { return R.pick('tool', s.hero.tool).reach > 1 ? short || 3 : 1; };

  // ------------------------------------------------------------------ castle: the candle stands
  // Take a flame from the hearth or from a lit stand; it lasts STEPS cells and a draught puts it out at once.
  var C = (R.Candles = { STEPS: 8, HEARTH: [10, 0], STANDS: [[12, 3], [9, 5], [5, 6], [1, 2], [6, 1]], DRAUGHTS: [[7, 4], [7, 5], [2, 4], [2, 5], [5, 2], [5, 3]] });
  C.sources = function (lit) { return [C.HEARTH].concat(C.STANDS.filter(function (c, i) { return lit[i]; })); };
  function near(a, b, r) { return r > 1 ? Math.hypot(a[0] - b[0], a[1] - b[1]) <= r : Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) <= 1; }
  /* Which stand can be lit next, and from where -> { from, to, path } or null. walk(x, y): open floor. reach: 1 beside, more for bow and flute */
  C.next = function (lit, walk, reach) {
    var best = null; C.sources(lit).forEach(function (src) {
      var q = [], seen = {}, i = 0, x, y; for (x = src[0] - 1; x <= src[0] + 1; x++) for (y = src[1] - 1; y <= src[1] + 1; y++) if (walk(x, y) && has(C.DRAUGHTS, x, y) < 0) { q.push([x, y, 0, null]); seen[key(x, y)] = 1; }
      while (i < q.length) {
        var c = q[i++]; for (var n = 0; n < C.STANDS.length; n++) if (!lit[n] && near(c, C.STANDS[n], reach) && (!best || c[2] < best.steps)) { var p = [], t = c; for (; t; t = t[3]) p.unshift([t[0], t[1]]); best = { from: src, to: n, steps: c[2], path: p }; }
        if (c[2] >= C.STEPS - 1) continue; DIRS.forEach(function (d) { var a = c[0] + d[0], b = c[1] + d[1], k = key(a, b); if (!seen[k] && walk(a, b) && has(C.DRAUGHTS, a, b) < 0) { seen[k] = 1; q.push([a, b, c[2] + 1, c]); } });
      }
    }); return best;
  };

  // ------------------------------------------------------------------ castle: the running order for supper
  var U = (R.Supper = { DISHES: ['soup', 'bread', 'pie', 'cake', 'fish'], ORDER: ['soup', 'bread', 'pie', 'cake', 'fish'], START: ['cake', 'pie', 'fish', 'bread', 'soup'] });
  U.RULES = [function (p) { return p.pie === 2; }, function (p) { return Math.abs(p.fish - p.pie) > 1; }, function (p) { return Math.abs(p.bread - p.soup) === 1; }, function (p) { return p.soup < p.bread && p.soup < p.fish; }];
  U.check = function (row) { var p = {}; row.forEach(function (d, i) { p[d] = i; }); return U.RULES.map(function (f) { return row.indexOf(null) < 0 && f(p); }); };
  U.solved = function (row) { return U.check(row).every(Boolean); };

  // ------------------------------------------------------------------ castle: moonlight round the lookout
  // A beam leaves SRC and turns at each mirror. 0 leans one way, 1 the other. All three star glasses must be lit.
  var B = (R.Beam = { W: 8, H: 7, SRC: [0, 0], DIR: [1, 0], MIRRORS: [], STARS: [], START: [] });
  B.trace = function (s) {
    var x = B.SRC[0], y = B.SRC[1], d = B.DIR, path = [[x, y]], hit = [], used = {}, n = 0, i;
    while (n++ < 80) {
      x += d[0]; y += d[1]; if (x < 0 || y < 0 || x >= B.W || y >= B.H) { path.push([x - d[0] * 0.5, y - d[1] * 0.5]); break; } path.push([x, y]);
      if ((i = has(B.STARS, x, y)) >= 0 && hit.indexOf(i) < 0) hit.push(i);
      if ((i = has(B.MIRRORS, x, y)) >= 0) { d = s[i] ? [d[1], d[0]] : [-d[1], -d[0]]; used[i] = 1; }
    }
    return { path: path, hit: hit, used: Object.keys(used).length };
  };
  B.solved = function (s) { return B.trace(s).hit.length === B.STARS.length; };
  B.solve = function (s) { var best = null, m, i, t, l; for (m = 0; m < 1 << s.length; m++) { t = s.slice(); l = []; for (i = 0; i < s.length; i++) if (m >> i & 1) { t[i] = 1 - t[i]; l.push(i); } if ((!best || l.length < best.length) && B.solved(t)) best = l; } return best; };

  // ------------------------------------------------------------------ quay: the windlass, three wheels with four notches
  var W = (R.Wheels = { START: [1, 2, 3], TURN: [[1, 1, 0], [1, 1, 1], [0, 1, 1]] });
  W.press = function (s, i) { return s.map(function (v, n) { return (v + W.TURN[i][n]) % 4; }); };
  W.solved = function (s) { return s.every(function (v) { return v === 0; }); };
  W.solve = function (s) {
    var q = [[s, []]], seen = {}, i = 0; seen[s.join()] = 1;
    while (i < q.length) { var c = q[i++]; if (W.solved(c[0])) return c[1]; for (var n = 0; n < 3; n++) { var t = W.press(c[0], n); if (!seen[t.join()]) { seen[t.join()] = 1; q.push([t, c[1].concat(n)]); } } } return null;
  };

  // ------------------------------------------------------------------ quay: the geese
  // A startled goose runs in a straight line until something is in the way, or until it finds a nest and sits down.
  // # hay, g goose, n nest, . grass. The hero may walk anywhere on the green too.
  var O = (R.Geese = { x0: 14, y0: 17, MAP: ['.......'] });
  O.setMap = function (rows) { O.MAP = rows; O.W = rows[0].length; O.H = rows.length; O.hay = []; O.nests = []; O.start = []; rows.forEach(function (r, y) { r.split('').forEach(function (c, x) { var p = [O.x0 + x, O.y0 + y]; if (c === '#') O.hay.push(p); if (c === 'g') O.start.push(p); if (c === 'n') O.nests.push(p); }); }); };
  O.green = function (x, y) { return x >= O.x0 && y >= O.y0 && x < O.x0 + O.W && y < O.y0 + O.H && has(O.hay, x, y) < 0; };
  O.home = function (g) { return has(O.nests, g[0], g[1]) >= 0; };
  O.solved = function (gs) { return gs.every(O.home); };
  // the flute calls a goose toward you, everything else sends it off. -> [{ i, dir, to }]
  O.moves = function (tool, hx, hy, gs, walk) {
    var out = [], reach = R.pick('tool', tool).reach; DIRS.forEach(function (d) {
      for (var n = 1; n <= reach; n++) {
        var x = hx + d[0] * n, y = hy + d[1] * n, i = has(gs, x, y); if (i < 0) { if (!walk(x, y)) return; continue; }
        if (O.home(gs[i])) return; var s = tool === 'flute' ? -1 : 1, tx = x, ty = y;
        while (true) { var a = tx + d[0] * s, b = ty + d[1] * s; if (!O.green(a, b) || has(gs, a, b) >= 0 || (a === hx && b === hy)) break; tx = a; ty = b; if (O.home([tx, ty])) break; }
        if (tx !== x || ty !== y) out.push({ i: i, dir: d, to: [tx, ty] }); return;
      }
    }); return out;
  };
  O.apply = function (gs, m) { return gs.map(function (g, i) { return i === m.i ? m.to.slice() : g.slice(); }); };
  O.solve = function (tool, hero, gs, walk, limit) {
    function flood(h, bl) { var seen = {}, q = [h], n = 0; seen[key(h[0], h[1])] = 1; while (n < q.length) { var c = q[n++]; DIRS.forEach(function (d) { var x = c[0] + d[0], y = c[1] + d[1], k = key(x, y); if (!seen[k] && walk(x, y) && has(bl, x, y) < 0) { seen[k] = 1; q.push([x, y]); } }); } return q; }
    function id(g, c) { var m = c.reduce(function (a, b) { return b[1] < a[1] || (b[1] === a[1] && b[0] < a[0]) ? b : a; }); return g.map(function (p) { return p.join('.'); }).sort().join('|') + '@' + m.join('.'); }
    if (O.solved(gs)) return []; var c0 = flood(hero, gs), q = [{ g: gs, c: c0 }], seen = {}, n = 0; seen[id(gs, c0)] = 1;
    while (n < q.length && n < (limit || 6000)) {
      var s = q[n++]; for (var j = 0; j < s.c.length; j++) { var ms = O.moves(tool, s.c[j][0], s.c[j][1], s.g, walk); for (var k = 0; k < ms.length; k++) {
        var g = O.apply(s.g, ms[k]), c = flood(s.c[j], g), nd = { g: g, c: c, p: s, m: { from: s.c[j], i: ms[k].i, dir: ms[k].dir, to: ms[k].to } };
        if (O.solved(g)) { var path = []; for (var t = nd; t.m; t = t.p) path.unshift(t.m); return path; } var y = id(g, c); if (!seen[y]) { seen[y] = 1; q.push(nd); }
      } }
    } return null;
  };

  // ------------------------------------------------------------------ quay: one garland round every post, never crossing itself
  var G = (R.Garland = { x0: 15, y0: 12, MAP: ['s....'] });
  G.setMap = function (rows) { G.MAP = rows; G.posts = []; rows.forEach(function (r, y) { r.split('').forEach(function (c, x) { if (c === '#') return; G.posts.push([G.x0 + x, G.y0 + y]); if (c === 's') G.start = [G.x0 + x, G.y0 + y]; }); }); };
  // walking onto a post: tie it, or walk back over the string to undo. -> the new string (the same array when nothing changes)
  G.step = function (line, x, y) {
    if (has(G.posts, x, y) < 0) return line; if (!line.length) return x === G.start[0] && y === G.start[1] ? [[x, y]] : line;
    var i = has(line, x, y), e = line[line.length - 1]; if (i >= 0) return i === line.length - 1 ? line : line.slice(0, i + 1);
    return Math.abs(e[0] - x) + Math.abs(e[1] - y) === 1 ? line.concat([[x, y]]) : line;
  };
  G.solved = function (line) { return line.length === G.posts.length; };
  G.finish = function (line, max) {                                                    // the rest of the way from here, or null
    var out = null, n = 0, cur = line.length ? line.slice() : [G.start]; (function go() {
      if (out || n++ > (max || 200000)) return; if (cur.length === G.posts.length) { out = cur.slice(); return; }
      var e = cur[cur.length - 1]; DIRS.forEach(function (d) { var x = e[0] + d[0], y = e[1] + d[1]; if (!out && has(G.posts, x, y) >= 0 && has(cur, x, y) < 0) { cur.push([x, y]); go(); cur.pop(); } });
    })(); return out;
  };
  G.count = function () { var n = 0, cur = [G.start]; (function go() { if (cur.length === G.posts.length) { n++; return; } var e = cur[cur.length - 1]; DIRS.forEach(function (d) { var x = e[0] + d[0], y = e[1] + d[1]; if (has(G.posts, x, y) >= 0 && has(cur, x, y) < 0) { cur.push([x, y]); go(); cur.pop(); } }); })(); return n; };

  // ------------------------------------------------------------------ academy: the echo in the looking-glass
  // Your echo mirrors you left for right on the screen, which on the floor swaps x and y. Both must stand on a star at once.
  var E = (R.Echo = { x0: 0, y0: 4, MAP: ['.'] });
  E.setMap = function (rows) { E.MAP = rows; E.W = rows[0].length; E.H = rows.length; E.blocks = []; E.stars = []; rows.forEach(function (r, y) { r.split('').forEach(function (c, x) { var p = [E.x0 + x, E.y0 + y]; if (c === '#') E.blocks.push(p); if (c === 'h') E.hero = p; if (c === 'e') E.echo = p; if (c === '*') E.stars.push(p); }); }); };
  E.open = function (x, y) { return x >= E.x0 && y >= E.y0 && x < E.x0 + E.W && y < E.y0 + E.H && has(E.blocks, x, y) < 0; };
  E.solved = function (h, e) { return has(E.stars, h[0], h[1]) >= 0 && has(E.stars, e[0], e[1]) >= 0 && (h[0] !== e[0] || h[1] !== e[1]); };
  E.move = function (h, e, d) { var a = [h[0] + d[0], h[1] + d[1]], b = [e[0] + d[1], e[1] + d[0]]; return [E.open(a[0], a[1]) ? a : h, E.open(b[0], b[1]) ? b : e]; };
  E.solve = function (h, e) { var q = [[h, e, null, null]], seen = {}, i = 0; seen[h + '|' + e] = 1; while (i < q.length) { var c = q[i++]; if (E.solved(c[0], c[1])) { var o = []; for (; c[2]; c = c[2]) o.unshift(c[3]); return o; } DIRS.forEach(function (d) { var m = E.move(c[0], c[1], d), k = m[0] + '|' + m[1]; if (!seen[k]) { seen[k] = 1; q.push([m[0], m[1], c, d]); } }); } return null; };

  // ------------------------------------------------------------------ academy: riddles and the stubborn shelf
  R.Runes = { STONES: ['candle', 'river', 'shadow', 'map', 'echo', 'key'], ASK: ['candle', 'map', 'shadow', 'river', 'echo'] };
  var H = (R.Shelf = { START: [3, 1, 5, 2, 4] });                                      // tapping book i turns round everything from the first book to it
  H.press = function (s, i) { return s.slice(0, i + 1).reverse().concat(s.slice(i + 1)); };
  H.solved = function (s) { return s.every(function (v, i) { return v === i + 1; }); };
  H.solve = function (s) { var q = [[s, []]], seen = {}, i = 0; seen[s.join()] = 1; while (i < q.length) { var c = q[i++]; if (H.solved(c[0])) return c[1]; for (var n = 1; n < s.length; n++) { var t = H.press(c[0], n); if (!seen[t.join()]) { seen[t.join()] = 1; q.push([t, c[1].concat(n)]); } } } return null; };

  // ------------------------------------------------------------------ the save: older saves simply have none of this yet
  function perm(a, ref) { return Array.isArray(a) && a.length === ref.length && a.slice().sort().join() === ref.slice().sort().join(); }
  function cells(a, ok) { return Array.isArray(a) && a.every(function (c) { return Array.isArray(c) && c.length === 2 && ok(c[0], c[1]); }); }
  R.start2 = function () { return { candles: C.STANDS.map(function () { return 0; }), supper: U.START.slice(), beam: B.START.slice(), wheels: W.START.slice(), geese: O.start.map(function (g) { return g.slice(); }), garland: [], runes: 0, shelf: H.START.slice() }; };
  var fresh = R.fresh, load = R.load;
  R.fresh = function (hero) { var s = fresh(hero); s.area = 'village'; s.day = false; s.got = {}; s.done = {}; s.pz = R.start2(); return s; };
  R.load = function (text) {
    var o = load(text); if (!o) return null; try {
      var s = JSON.parse(text), p = s.pz || {}, z = o.pz; Object.keys(R.CHAPTERS).forEach(function (c) { R.CHAPTERS[c].items.forEach(function (i) { if (s.got && s.got[i]) o.got[i] = true; }); if (s.done && s.done[c] && R.chapterCount(o, c) === 3) o.done[c] = true; });
      function bits(a, n, m) { return Array.isArray(a) && a.length === n && a.every(function (v) { return v % 1 === 0 && v >= 0 && v < m; }); }
      if (bits(p.candles, z.candles.length, 2)) z.candles = p.candles; if (perm(p.supper, U.DISHES)) z.supper = p.supper; if (bits(p.beam, z.beam.length, 2)) z.beam = p.beam; if (bits(p.wheels, 3, 4)) z.wheels = p.wheels;
      if (cells(p.geese, O.green) && p.geese.length === z.geese.length) z.geese = p.geese; if (cells(p.garland, function (x, y) { return has(G.posts, x, y) >= 0; })) z.garland = p.garland; if (perm(p.shelf, H.START)) z.shelf = p.shelf; if (p.runes % 1 === 0 && p.runes >= 0 && p.runes < R.Runes.ASK.length) z.runes = p.runes;
      o.day = !!s.day; if (o.ended && typeof s.area === 'string') o.area = s.area; if (!o.ended) { o.got = {}; o.done = {}; }
    } catch (e) { /* keep the first chapter */ } return o;
  };

  // MAPS (found by search, checked by tests/rules.js)
  B.SRC = [2, 0]; B.DIR = [0, 1]; B.MIRRORS = [[6, 2], [4, 4], [4, 1], [2, 4], [6, 5], [2, 5], [2, 1]]; B.STARS = [[1, 2], [4, 2], [6, 4]]; B.START = [1, 1, 1, 1, 0, 0, 1];
  O.setMap(['#.g..n.', '.#.g...', 'g....n#', '.....n.', '#...#..']);
  G.setMap(['...#.', '.....', '.....', '...s.']);
  E.setMap(['...##.#..e', '.#....##..', '......*...', '..h....##.', '...*....#.']);
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})();
