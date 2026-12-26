/* Griffinwood: The Three Crests - js/adventure/rules6.js
 * Rules for chapters ten to twelve: the Old Wood, the Sunken Garden and Applecross Hill. No drawing code. Adds to GW.AdvRules.
 */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis, R = typeof module !== 'undefined' && module.exports ? require('./rules5.js') : root.GW.AdvRules, bfs = R.bfs;
  R.CHAPTERS.forest = { n: 10, name: 'The Quiet Wood', where: 'the woodland trail on the Quay', items: ['hops', 'acorns', 'threads'] };
  R.CHAPTERS.garden = { n: 11, name: 'The Garden Under the Wood', where: 'the stone door in the glade', items: ['mow', 'beds', 'tiles'] };
  R.CHAPTERS.orchard = { n: 12, name: 'Applecross Hill', where: 'the apple cart on the Quay', items: ['baskets', 'crow', 'apples'] };
  var DIR = (R.DIR4 = [[1, 0], [0, 1], [-1, 0], [0, -1]]);

  // the hopping stones: five by five. The number on a stone is how far you must hop from it, in a straight line. Start in one corner, finish in the other.
  var Ho = (R.Hops = { x0: 17, y0: 4, N: 5, GRID: [4, 2, 2, 2, 0, 4, 4, 3, 2, 3, 4, 1, 4, 4, 1, 4, 1, 3, 3, 4, 2, 1, 3, 1, 1], START: 20, END: 4 });
  Ho.to = function (n, d) { var x = n % Ho.N + DIR[d][0] * Ho.GRID[n], y = (n / Ho.N | 0) + DIR[d][1] * Ho.GRID[n]; return x < 0 || y < 0 || x >= Ho.N || y >= Ho.N ? -1 : y * Ho.N + x; };
  Ho.solve = function (n) { return bfs(n, function (s) { return s === Ho.END; }, function (s) { return s === Ho.END ? [] : [0, 1, 2, 3].map(function (d) { return [d, Ho.to(s, d)]; }).filter(function (m) { return m[1] >= 0; }); }); };

  // the acorns: hop one over its neighbour into a gap and the one underneath goes in the basket. Finish with one.
  var Ac = (R.Acorns = { x0: 5, y0: 15, N: 5, START: [1, 2, 3, 6, 7, 8, 11, 14, 16, 18, 19, 23] });
  Ac.hop = function (s, n, d) {
    var x = n % Ac.N, y = n / Ac.N | 0, x2 = x + DIR[d][0] * 2, y2 = y + DIR[d][1] * 2, over = (y + DIR[d][1]) * Ac.N + x + DIR[d][0], to = y2 * Ac.N + x2; if (x2 < 0 || y2 < 0 || x2 >= Ac.N || y2 >= Ac.N || s.indexOf(n) < 0 || s.indexOf(over) < 0 || s.indexOf(to) >= 0) return null;
    return { to: to, over: over, s: s.filter(function (v) { return v !== n && v !== over; }).concat([to]).sort(function (a, b) { return a - b; }) };
  };
  Ac.moves = function (s) { var o = []; s.forEach(function (n) { [0, 1, 2, 3].forEach(function (d) { var m = Ac.hop(s, n, d); if (m) o.push([[n, d], m.s]); }); }); return o; };
  Ac.solved = function (s) { return s.length === 1; };
  Ac.solve = function (s) { var dead = {}; function go(s) { if (s.length === 1) return []; if (dead[s]) return null; var l = Ac.moves(s), i, r; for (i = 0; i < l.length; i++) { r = go(l[i][1]); if (r) return [l[i][0]].concat(r); } dead[s] = 1; return null; } return go(s); };

  // the firefly threads: lantern posts, each wanting its own number of threads. Threads run straight to the next post, one or two at a time, never cross, and join every post together.
  var Th = (R.Threads = { x0: 15, y0: 14, N: 6, POSTS: [[1, 4, 1], [0, 3, 6], [4, 4, 3], [0, 0, 4], [1, 2, 2], [4, 0, 2], [2, 5, 2], [2, 3, 2], [4, 2, 5], [0, 5, 4], [2, 0, 3]] });                            // [x, y, how many]
  Th.links = function () {                                                              // every pair of posts with nothing in between: [a, b, middle x, middle y, along]
    var P = Th.POSTS, o = []; P.forEach(function (a, i) { P.forEach(function (b, j) { if (i >= j || (a[0] !== b[0] && a[1] !== b[1])) return; var al = a[1] === b[1] ? 0 : 1, lo = Math.min(a[al], b[al]), hi = Math.max(a[al], b[al]); if (hi - lo < 2 || P.some(function (c) { return c[1 - al] === a[1 - al] && c[al] > lo && c[al] < hi; })) return; o.push([i, j, al ? a[0] : (lo + hi) / 2, al ? (lo + hi) / 2 : a[1], al, lo, hi]); }); }); return o;
  };
  Th.cross = function (a, b) { if (a[4] === b[4]) return false; var h = a[4] ? b : a, v = a[4] ? a : b; return v[2] > h[5] && v[2] < h[6] && h[3] > v[5] && h[3] < v[6]; };
  Th.count = function (s) { var c = Th.POSTS.map(function () { return 0; }); Th.links().forEach(function (l, i) { c[l[0]] += s[i]; c[l[1]] += s[i]; }); return c; };
  Th.blocked = function (s, i) { var L = Th.links(); return L.some(function (l, j) { return s[j] && Th.cross(L[i], l); }); };
  Th.joined = function (s) { var L = Th.links(), seen = { 0: 1 }, q = [0], i; for (i = 0; i < q.length; i++) L.forEach(function (l, k) { if (!s[k]) return; var o = l[0] === q[i] ? l[1] : l[1] === q[i] ? l[0] : -1; if (o >= 0 && !seen[o]) { seen[o] = 1; q.push(o); } }); return q.length === Th.POSTS.length; };
  Th.solved = function (s) { return Th.count(s).every(function (v, i) { return v === Th.POSTS[i][2]; }) && Th.joined(s); };
  Th.all = function (cap) {
    var L = Th.links(), P = Th.POSTS, out = [], s = L.map(function () { return 0; }), left = P.map(function (p) { return p[2]; }), last = P.map(function (p, i) { var m = -1; L.forEach(function (l, k) { if (l[0] === i || l[1] === i) m = k; }); return m; });
    (function go(k) { if (out.length >= (cap || 5)) return; if (k === L.length) { if (Th.joined(s)) out.push(s.slice()); return; } var l = L[k], v; for (v = 0; v < 3; v++) { if (v > left[l[0]] || v > left[l[1]]) break; if (v && L.some(function (m, j) { return j < k && s[j] && Th.cross(l, m); })) break; s[k] = v; left[l[0]] -= v; left[l[1]] -= v; if (!((last[l[0]] === k && left[l[0]]) || (last[l[1]] === k && left[l[1]]))) go(k + 1); left[l[0]] += v; left[l[1]] += v; s[k] = 0; } })(0); return out;
  };

  // the long grass: walk over every tuft exactly once. A tuft you have cut is short, and the Warden will not have it trodden on twice.
  var Mw = (R.Mow = { x0: 4, y0: 3, W: 6, H: 5, ROCKS: [12, 26, 27], START: 29 });
  Mw.near = function (n) { var x = n % Mw.W, y = n / Mw.W | 0; return DIR.map(function (d) { var a = x + d[0], b = y + d[1]; return a < 0 || b < 0 || a >= Mw.W || b >= Mw.H ? -1 : b * Mw.W + a; }).filter(function (m) { return m >= 0 && Mw.ROCKS.indexOf(m) < 0; }); };
  Mw.total = function () { return Mw.W * Mw.H - Mw.ROCKS.length; };
  Mw.solved = function (s) { return s.length === Mw.total(); };
  Mw.solve = function (s) {
    var cut = {}, T = Mw.total(), path = s.slice(), steps = 0; path.forEach(function (n) { cut[n] = 1; });
    return (function go(n) { if (path.length === T) return path.slice(); if (steps++ > 300000) return null; var l = Mw.near(n).filter(function (m) { return !cut[m]; }), i, r, ends = 0, k; for (k = 0; k < Mw.W * Mw.H; k++) if (!cut[k] && Mw.ROCKS.indexOf(k) < 0) { var f = Mw.near(k).filter(function (m) { return !cut[m] || m === n; }).length; if (!f) return null; if (f === 1) ends++; } if (ends > 1) return null;
      for (i = 0; i < l.length; i++) { cut[l[i]] = 1; path.push(l[i]); r = go(l[i]); if (r) return r; path.pop(); delete cut[l[i]]; } return null; })(path[path.length - 1]);
  };

  // the flower beds: the numbers along the top and the side say how many flowers stand together, in order, in that line.
  var Bd = (R.Beds = { x0: 8, y0: 11, N: 5, PICTURE: [1, 2, 3, 5, 7, 9, 10, 11, 12, 13, 14, 17, 21, 22, 23] });
  Bd.runs = function (l) { var o = [], c = 0; l.concat([0]).forEach(function (v) { if (v) c++; else if (c) { o.push(c); c = 0; } }); return o.length ? o : [0]; };
  Bd.line = function (s, i, col) { var o = [], k; for (k = 0; k < Bd.N; k++) o.push(s.indexOf(col ? k * Bd.N + i : i * Bd.N + k) >= 0 ? 1 : 0); return o; };
  Bd.clue = function (i, col) { return Bd.runs(Bd.line(Bd.PICTURE, i, col)); };
  Bd.ok = function (s, i, col) { return Bd.runs(Bd.line(s, i, col)).join() === Bd.clue(i, col).join(); };
  Bd.solved = function (s) { for (var i = 0; i < Bd.N; i++) if (!Bd.ok(s, i, 0) || !Bd.ok(s, i, 1)) return false; return true; };
  Bd.all = function () { var N = Bd.N, rows = [], out = [], i, m; for (i = 0; i < N; i++) { rows.push([]); for (m = 0; m < 1 << N; m++) { var l = []; for (var k = 0; k < N; k++) l.push(m >> k & 1); if (Bd.runs(l).join() === Bd.clue(i, 0).join()) rows[i].push(l); } } (function go(i, s) { if (out.length > 3) return; if (i === N) { if (Bd.solved(s)) out.push(s); return; } rows[i].forEach(function (l) { go(i + 1, s.concat(l.map(function (v, k) { return v ? i * N + k : -1; }).filter(function (v) { return v >= 0; }))); }); })(0, []); return out; };

  // the sun and moon tiles: as many suns as moons in every line, and never three of a kind side by side. 0 blank, 1 sun, 2 moon.
  var Ti = (R.Tiles = { x0: 12, y0: 6, N: 6, GIVEN: { 1: 1, 3: 1, 8: 1, 9: 1, 12: 1, 19: 1, 22: 1, 29: 2, 31: 1, 35: 2 } });
  Ti.full = function (z) { var o = [], n; for (n = 0; n < Ti.N * Ti.N; n++) o.push(Ti.GIVEN[n] || z[n] || 0); return o; };
  Ti.line = function (i, col) { var o = [], k; for (k = 0; k < Ti.N; k++) o.push(col ? k * Ti.N + i : i * Ti.N + k); return o; };
  Ti.bad = function (g) {                                                               // tiles that break a rule just now
    var b = {}, c, i, v; for (c = 0; c < 2; c++) for (i = 0; i < Ti.N; i++) { var l = Ti.line(i, c); for (v = 0; v + 2 < Ti.N; v++) if (g[l[v]] && g[l[v]] === g[l[v + 1]] && g[l[v]] === g[l[v + 2]]) b[l[v]] = b[l[v + 1]] = b[l[v + 2]] = 1; [1, 2].forEach(function (k) { var m = l.filter(function (n) { return g[n] === k; }); if (m.length > Ti.N / 2) m.forEach(function (n) { b[n] = 1; }); }); } return Object.keys(b).map(Number);
  };
  Ti.solved = function (z) { var g = Ti.full(z); return g.every(Boolean) && !Ti.bad(g).length; };
  Ti.all = function (cap) { var g = Ti.full([]), out = []; (function go(n) { if (out.length >= (cap || 2)) return; while (n < g.length && g[n]) n++; if (n === g.length) { out.push(g.slice()); return; } [1, 2].forEach(function (v) { g[n] = v; if (!Ti.bad(g).length) go(n + 1); g[n] = 0; }); })(0); return out; };

  // the picking baskets: one for every apple tree, right beside it, and no basket touching another, not even at a corner. The numbers count the baskets in each line.
  var Ba = (R.Baskets = { x0: 14, y0: 13, N: 6, TREES: [3, 4, 12, 14, 19, 22, 29, 33], SOLUTION: [2, 5, 6, 15, 23, 25, 27, 35] });
  Ba.sum = function (s, i, col) { return s.filter(function (n) { return (col ? n % Ba.N : n / Ba.N | 0) === i; }).length; };
  Ba.beside = function (n) { var x = n % Ba.N, y = n / Ba.N | 0; return DIR.map(function (d) { var a = x + d[0], b = y + d[1]; return a < 0 || b < 0 || a >= Ba.N || b >= Ba.N ? -1 : b * Ba.N + a; }).filter(function (m) { return m >= 0; }); };
  Ba.touch = function (a, b) { return a !== b && Math.abs(a % Ba.N - b % Ba.N) < 2 && Math.abs((a / Ba.N | 0) - (b / Ba.N | 0)) < 2; };
  Ba.pairs = function (s) { if (s.length !== Ba.TREES.length) return false; var used = {}; return (function go(i) { if (i === Ba.TREES.length) return true; return Ba.beside(Ba.TREES[i]).some(function (n) { if (used[n] || s.indexOf(n) < 0) return false; used[n] = 1; var r = go(i + 1); delete used[n]; return r; }); })(0); };
  Ba.bad = function (s) { return s.filter(function (n) { return !Ba.beside(n).some(function (m) { return Ba.TREES.indexOf(m) >= 0; }) || s.some(function (m) { return Ba.touch(n, m); }); }); };
  Ba.solved = function (s) { if (Ba.bad(s).length || !Ba.pairs(s)) return false; for (var i = 0; i < Ba.N; i++) if (Ba.sum(s, i, 0) !== Ba.sum(Ba.SOLUTION, i, 0) || Ba.sum(s, i, 1) !== Ba.sum(Ba.SOLUTION, i, 1)) return false; return true; };
  Ba.all = function (cap) { var out = []; (function go(i, s) { if (out.length >= (cap || 2)) return; if (i === Ba.TREES.length) { var k = s.slice().sort(function (a, b) { return a - b; }); if (Ba.solved(k) && !out.some(function (o) { return o.join() === k.join(); })) out.push(k); return; } Ba.beside(Ba.TREES[i]).forEach(function (n) { if (Ba.TREES.indexOf(n) >= 0 || s.indexOf(n) >= 0 || s.some(function (m) { return Ba.touch(n, m); })) return; go(i + 1, s.concat([n])); }); })(0, []); return out; };

  // the crow's game: three heaps of apples. Take as many as you like from one heap, then the crow does. Whoever takes the last apple wins, and the crow does not make mistakes.
  var Cw = (R.Crow = { START: [3, 5, 7] });
  Cw.nim = function (s) { return s.reduce(function (a, v) { return a ^ v; }, 0); };
  Cw.best = function (s) { var x = Cw.nim(s), i, big = 0; if (x) for (i = 0; i < s.length; i++) if ((s[i] ^ x) < s[i]) return [i, s[i] - (s[i] ^ x)]; s.forEach(function (v, i) { if (v > s[big]) big = i; }); return [big, 1]; };
  Cw.take = function (s, i, n) { var o = s.slice(); o[i] = Math.max(0, o[i] - n); return o; };
  Cw.empty = function (s) { return !s.some(Boolean); };

  // the golden apple: nine apples, one of them a little too heavy or a little too light. Three weighings to say which.
  var Ap = (R.Apples = { N: 9, MAX: 3, ODD: [[4, 1], [7, -1], [2, 1], [0, -1], [8, 1], [5, -1]] });
  Ap.weigh = function (l, r, odd) { var o = Ap.ODD[odd % Ap.ODD.length]; return l.indexOf(o[0]) >= 0 ? o[1] : r.indexOf(o[0]) >= 0 ? -o[1] : 0; };      // 1 left pan down, -1 right pan down
  Ap.left = function (log) { var o = []; for (var i = 0; i < Ap.N; i++) [1, -1].forEach(function (w) { if (log.every(function (t) { return (t[0].indexOf(i) >= 0 ? w : t[1].indexOf(i) >= 0 ? -w : 0) === t[2]; })) o.push([i, w]); }); return o; };      // which apple it could still be, and heavy or light

  var load = R.load, start2 = R.start2; function ints(a, len, lo, hi) { return Array.isArray(a) && (len == null || a.length === len) && a.every(function (v) { return typeof v === 'number' && v % 1 === 0 && v >= lo && v <= hi; }); } function uniq(a) { return a.every(function (v, i) { return a.indexOf(v) === i; }); }
  R.start2 = function () { var z = start2(); z.acorns = Ac.START.slice(); z.threads = Th.links().map(function () { return 0; }); z.mow = []; z.beds = []; z.tiles = Ti.full([]).map(function () { return 0; }); z.baskets = []; z.crow = Cw.START.slice(); z.apples = { odd: 0, log: [] }; return z; };
  R.load = function (text) {
    var o = load(text), p, z; if (!o) return null; z = o.pz; try { p = JSON.parse(text).pz || {}; } catch (e) { return o; }
    if (ints(p.acorns, null, 0, 24) && p.acorns.length && p.acorns.length <= Ac.START.length && uniq(p.acorns)) z.acorns = p.acorns; if (ints(p.threads, Th.links().length, 0, 2) && !p.threads.some(function (v, i) { return v && Th.blocked(p.threads, i); })) z.threads = p.threads;
    if (ints(p.mow, null, 0, Mw.W * Mw.H - 1) && uniq(p.mow) && p.mow.every(function (n, i) { return i ? Mw.near(p.mow[i - 1]).indexOf(n) >= 0 : n === Mw.START; })) z.mow = p.mow;
    if (ints(p.beds, null, 0, 24) && uniq(p.beds)) z.beds = p.beds; if (ints(p.tiles, 36, 0, 2)) z.tiles = p.tiles; if (ints(p.baskets, null, 0, 35) && uniq(p.baskets) && !p.baskets.some(function (n) { return Ba.TREES.indexOf(n) >= 0; })) z.baskets = p.baskets;
    if (ints(p.crow, 3, 0, 9) && !Cw.empty(p.crow)) z.crow = p.crow; if (p.apples && ints([p.apples.odd], 1, 0, 99999) && Array.isArray(p.apples.log) && p.apples.log.length <= 3 && p.apples.log.every(function (t) { return Array.isArray(t) && ints(t[0], null, 0, 8) && ints(t[1], null, 0, 8) && ints([t[2]], 1, -1, 1); })) z.apples = { odd: p.apples.odd, log: p.apples.log }; return o;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})();
