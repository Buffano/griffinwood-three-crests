/* Griffinwood: The Three Crests - js/adventure/rules10.js
 * Rules for chapters nineteen to twenty-one: the Corkscrew, the hold and the Star Chamber. No drawing code. Adds to GW.AdvRules.
 */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis, R = typeof module !== 'undefined' && module.exports ? require('./rules9.js') : root.GW.AdvRules;
  R.CHAPTERS.cliff = { n: 19, name: 'Up the Corkscrew', where: 'the road past Bellmeadow', items: ['lift', 'sorryrocks', 'toll'] };
  R.CHAPTERS.hold = { n: 20, name: 'The Hold Under the Mountain', where: 'the great door, up the Corkscrew lift', items: ['shares', 'carts', 'forgeheat'] };
  R.CHAPTERS.star = { n: 21, name: 'The Falling Star', where: 'the Old Flue, in the Forge Deeps', items: ['skychart', 'quilt', 'skylamps'] };
  function same(a, b) { return a.length === b.length && a.every(function (v, i) { return v === b[i]; }); }
  function bag(a, b) { return Array.isArray(a) && same(a.slice().sort(), b.slice().sort()); }
  function range(n) { var o = [], i; for (i = 0; i < n; i++) o.push(i); return o; }
  // the shortest way from s to a solved state. next(s) -> [[move, state], ...]
  function path(s, key, done, next) { var q = [{ s: s }], seen = {}, i, j, n, o, r; seen[key(s)] = 1; for (i = 0; i < q.length; i++) { if (done(q[i].s)) { r = []; for (o = q[i]; o.up; o = o.up) r.unshift(o.m); return r; } n = next(q[i].s); for (j = 0; j < n.length; j++) if (!seen[key(n[j][1])]) { seen[key(n[j][1])] = 1; q.push({ s: n[j][1], m: n[j][0], up: q[i] }); } } return null; }

  // the lift: a load of 61 in the basket, and five weights of 1, 3, 9, 27 and 81. Each can stay on the ground (0), go in the basket (1) or hang on the rope (2). Both sides must weigh the same.
  var Li = (R.Lift = { LOAD: 61, W: [1, 3, 9, 27, 81], START: [0, 0, 0, 0, 0] });
  Li.sum = function (s, side) { return s.reduce(function (t, v, i) { return t + (v === side ? Li.W[i] : 0); }, side === 1 ? Li.LOAD : 0); };
  Li.solved = function (s) { return Li.sum(s, 1) === Li.sum(s, 2); };
  Li.all = function () { var o = [], n, s, i, k; for (n = 0; n < 243; n++) { s = []; k = n; for (i = 0; i < 5; i++) { s.push(k % 3); k = k / 3 | 0; } if (Li.solved(s)) o.push(s); } return o; };

  // the sorry rocks: nine, three by three. Stand where four of them meet, and those four shuffle round one place, clockwise on the ground.
  var Sr = (R.Rocks = { START: [3, 5, 4, 9, 2, 8, 1, 7, 6], GOAL: [1, 2, 3, 4, 5, 6, 7, 8, 9], MEET: [0, 1, 3, 4] });
  Sr.turn = function (s, k) { var a = Sr.MEET[k], t = s.slice(), c = [a, a + 1, a + 4, a + 3]; c.forEach(function (n, i) { t[c[(i + 1) % 4]] = s[n]; }); return t; };
  Sr.back = function (s, k) { return Sr.turn(Sr.turn(Sr.turn(s, k), k), k); };
  Sr.solved = function (s) { return same(s, Sr.GOAL); };
  // searches from both ends at once, so it stays quick however muddled the rocks are
  Sr.solve = function (s) {
    var A = {}, B = {}, a = [s], b = [Sr.GOAL], k, n, i, m, t, r; A[s] = null; B[Sr.GOAL] = null;
    function out(k) { var o = [], x = k; while (A[x]) { o.unshift(A[x][0]); x = A[x][1]; } x = k; while (B[x]) { o.push(B[x][0]); x = B[x][1]; } return o; }
    if (Sr.solved(s)) return []; for (r = 0; r < 14; r++) {
      n = []; for (i = 0; i < a.length; i++) for (m = 0; m < 4; m++) { t = Sr.turn(a[i], m); k = String(t); if (!(k in A)) { A[k] = [m, String(a[i])]; if (k in B) return out(k); n.push(t); } } a = n;
      n = []; for (i = 0; i < b.length; i++) for (m = 0; m < 4; m++) { t = Sr.back(b[i], m); k = String(t); if (!(k in B)) { B[k] = [m, String(b[i])]; if (k in A) return out(k); n.push(t); } } b = n;
    } return null;
  };

  // the toll stones: one to eight on the great door's runes. Numbers that are next to each other when you count may not touch, not even at a corner.
  var To = (R.Toll = { AT: [[1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2], [2, 2]], START: [1, 2, 3, 4, 5, 6, 7, 8] });
  To.joins = (function () { var o = []; To.AT.forEach(function (a, i) { To.AT.forEach(function (b, j) { if (j > i && Math.abs(a[0] - b[0]) < 2 && Math.abs(a[1] - b[1]) < 2) o.push([i, j]); }); }); return o; })();
  To.clash = function (s, j) { return Math.abs(s[j[0]] - s[j[1]]) === 1; };
  To.solved = function (s) { return !To.joins.some(function (j) { return To.clash(s, j); }); };
  To.all = function () { var o = []; (function go(s) { var n = s.length, v; if (n === 8) { o.push(s); return; } for (v = 1; v < 9; v++) if (s.indexOf(v) < 0 && !To.joins.some(function (j) { return j[1] === n && Math.abs(s[j[0]] - v) === 1; })) go(s.concat(v)); })([]); return o; };

  // the lantern shares: nine lanterns on three shelves. Every shelf weighs the same and has one of each colour. A lantern is its place in W; its colour is that place modulo three.
  var Sh = (R.Shares = { W: [10, 13, 8, 6, 9, 3, 7, 11, 5], EACH: 24, START: [1, 4, 7, 0, 3, 6, 2, 5, 8] });
  Sh.shelf = function (s, r) { return s.slice(r * 3, r * 3 + 3); };
  Sh.weight = function (s, r) { return Sh.shelf(s, r).reduce(function (t, v) { return t + Sh.W[v]; }, 0); };
  Sh.ok = function (s, r) { var a = Sh.shelf(s, r).map(function (v) { return v % 3; }); return Sh.weight(s, r) === Sh.EACH && a[0] !== a[1] && a[1] !== a[2] && a[0] !== a[2]; };
  Sh.solved = function (s) { return [0, 1, 2].every(function (r) { return Sh.ok(s, r); }); };
  Sh.all = function () { var o = []; range(3).forEach(function (a) { range(3).forEach(function (b) { range(3).forEach(function (c) { range(3).forEach(function (d) { var s = [0, 1 + 3 * a, 2 + 3 * c, 3, 1 + 3 * b, 2 + 3 * d, 6, 1 + 3 * (3 - a - b), 2 + 3 * (3 - c - d)]; if (a !== b && c !== d && Sh.solved(s)) o.push(s); }); }); }); }); return o; };

  // the mine carts: three tracks that hold five, three and two. Only the cart at the open end can move. They must all end on the first track, one to five.
  var Ca = (R.Carts = { CAP: [5, 3, 2], START: [[5, 2, 4, 3, 1], [], []] });
  Ca.can = function (s, a, b) { return a !== b && s[a].length > 0 && s[b].length < Ca.CAP[b]; };
  Ca.move = function (s, a, b) { if (!Ca.can(s, a, b)) return null; var t = s.map(function (q) { return q.slice(); }); t[b].push(t[a].pop()); return t; };
  Ca.solved = function (s) { return same(s[0], [1, 2, 3, 4, 5]); };
  Ca.solve = function (s) { return path(s, JSON.stringify, Ca.solved, function (q) { var o = []; range(3).forEach(function (a) { range(3).forEach(function (b) { var t = Ca.move(q, a, b); if (t) o.push([[a, b], t]); }); }); return o; }); };

  // the forge: the bellows double the heat, a shovel of coal adds seven, a bucket of water takes off five. It must read exactly GOAL. Never below one or over a hundred.
  var Fo = (R.Forge = { START: 12, GOAL: 67 });
  Fo.go = function (h, k) { var n = k === 0 ? h * 2 : k === 1 ? h + 7 : h - 5; return n < 1 || n > 100 ? null : n; };
  Fo.solved = function (h) { return h === Fo.GOAL; };
  Fo.solve = function (h) { return path(h, String, Fo.solved, function (q) { return [0, 1, 2].map(function (k) { return [k, Fo.go(q, k)]; }).filter(function (m) { return m[1] !== null; }); }); };

  // the sky chart: six pairs of stars. Join each pair with a thread; threads never cross or share a square, and no square is left empty. The state is one list of squares for each pair.
  var Fl = (R.Chart = { x0: 15, y0: 10, N: 6, PAIRS: [[0, 3], [4, 18], [5, 13], [19, 29], [35, 30], [31, 33]], ANSWER: [[0, 1, 2, 3], [4, 10, 9, 8, 7, 6, 12, 18], [5, 11, 17, 16, 15, 14, 13], [19, 20, 21, 22, 23, 29], [35, 34, 28, 27, 26, 25, 24, 30], [31, 32, 33]] });
  Fl.START = Fl.PAIRS.map(function () { return []; });
  Fl.near = function (a, b) { return Math.abs(a % 6 - b % 6) + Math.abs((a / 6 | 0) - (b / 6 | 0)) === 1; };
  Fl.star = function (n) { var i; for (i = 0; i < 6; i++) if (Fl.PAIRS[i].indexOf(n) >= 0) return i; return -1; };
  Fl.owner = function (s, n) { var i; for (i = 0; i < 6; i++) if (s[i].indexOf(n) >= 0) return i; return -1; };
  Fl.whole = function (s, i) { var a = s[i]; return a.length > 1 && Fl.star(a[0]) === i && Fl.star(a[a.length - 1]) === i; };
  // walking on to square n with thread i in hand -> the new state, or null if the thread cannot follow
  Fl.step = function (s, i, n) { var a = s[i], k = a.indexOf(n), t = s.slice(); if (k >= 0) { t[i] = a.slice(0, k + 1); return t; } if (!a.length || Fl.whole(s, i) || !Fl.near(a[a.length - 1], n) || Fl.owner(s, n) >= 0 || Fl.star(n) >= 0 && Fl.star(n) !== i) return null; t[i] = a.concat(n); return t; };
  Fl.solved = function (s) { return range(6).every(function (i) { return Fl.whole(s, i); }) && range(36).every(function (n) { return Fl.owner(s, n) >= 0; }); };
  Fl.ok = function (s) { var seen = {}; return Array.isArray(s) && s.length === 6 && s.every(function (a, i) { return Array.isArray(a) && a.every(function (n, k) { if (n !== (n | 0) || n < 0 || n > 35 || seen[n]) return false; seen[n] = 1; var q = Fl.star(n); return k ? Fl.near(a[k - 1], n) && (q < 0 || q === i && k === a.length - 1) : q === i; }); }); };

  // the quilt: six by six. Every patch is a square or an oblong with exactly one number in it, and the number is how many squares it covers. The state is a list of patches [x, y, across, down].
  var Qu = (R.Quilt = { x0: 2, y0: 4, N: 6, NUM: '400020060800000043000000400000000203'.split('').map(Number), START: [] });
  Qu.cells = function (p) { var o = [], x, y; for (y = p[1]; y < p[1] + p[3]; y++) for (x = p[0]; x < p[0] + p[2]; x++) o.push(y * 6 + x); return o; };
  Qu.at = function (s, n) { var i; for (i = 0; i < s.length; i++) if (Qu.cells(s[i]).indexOf(n) >= 0) return i; return -1; };
  Qu.box = function (a, b) { var x = Math.min(a % 6, b % 6), y = Math.min(a / 6 | 0, b / 6 | 0); return [x, y, Math.abs(a % 6 - b % 6) + 1, Math.abs((a / 6 | 0) - (b / 6 | 0)) + 1]; };
  // '' if the patch may be sewn on, otherwise what is wrong with it
  Qu.fits = function (s, p) { var c = Qu.cells(p), n = c.filter(function (k) { return Qu.NUM[k]; }); return c.some(function (k) { return Qu.at(s, k) >= 0; }) ? 'over' : !n.length ? 'none' : n.length > 1 ? 'many' : Qu.NUM[n[0]] !== c.length ? 'size' : ''; };
  Qu.solved = function (s) { return s.reduce(function (t, p) { return t + p[2] * p[3]; }, 0) === 36; };
  Qu.all = function () { var o = []; (function go(s) { var n = 0, w, h, p; while (n < 36 && Qu.at(s, n) >= 0) n++; if (n === 36) { o.push(s); return; } for (w = 1; n % 6 + w <= 6; w++) for (h = 1; (n / 6 | 0) + h <= 6; h++) { p = [n % 6, n / 6 | 0, w, h]; if (!Qu.fits(s, p)) go(s.concat([p])); } })([]); return o; };

  // the sky lamps: eight round the nest. Carry a spark from a dark lamp, along either of its two gold lines, to another dark lamp, and that one lights. Light seven.
  var La = (R.SkyLamps = { N: 8, START: [0, 0, 0, 0, 0, 0, 0, 0], NEED: 7 });
  La.ends = function (n) { return [(n + 3) % 8, (n + 5) % 8]; };
  La.can = function (s, a, b) { return !s[a] && !s[b] && La.ends(a).indexOf(b) >= 0; };
  La.go = function (s, a, b) { if (!La.can(s, a, b)) return null; var t = s.slice(); t[b] = 1; return t; };
  La.count = function (s) { return s.reduce(function (a, b) { return a + b; }, 0); };
  La.solved = function (s) { return La.count(s) >= La.NEED; };
  La.stuck = function (s) { return !La.solved(s) && !range(8).some(function (a) { return La.ends(a).some(function (b) { return La.can(s, a, b); }); }); };
  La.solve = function (s) { return path(s, String, La.solved, function (q) { var o = []; range(8).forEach(function (a) { La.ends(a).forEach(function (b) { var t = La.go(q, a, b); if (t) o.push([[a, b], t]); }); }); return o; }); };

  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  var load = R.load, start2 = R.start2, SETS = { lift: Li, sorryrocks: Sr, toll: To, shares: Sh, carts: Ca, forgeheat: Fo, skychart: Fl, quilt: Qu, skylamps: La };
  var GOOD = {
    lift: function (a) { return Array.isArray(a) && a.length === 5 && a.every(function (v) { return v === 0 || v === 1 || v === 2; }); }, sorryrocks: function (a) { return bag(a, Sr.START); }, toll: function (a) { return bag(a, To.START); }, shares: function (a) { return bag(a, Sh.START); },
    carts: function (a) { return Array.isArray(a) && a.length === 3 && a.every(function (q, i) { return Array.isArray(q) && q.length <= Ca.CAP[i]; }) && bag(a[0].concat(a[1], a[2]), [1, 2, 3, 4, 5]); }, forgeheat: function (h) { return h === (h | 0) && h > 0 && h <= 100; }, skychart: Fl.ok,
    quilt: function (a) { return Array.isArray(a) && a.every(function (p, i) { return Array.isArray(p) && p.length === 4 && p.every(function (v) { return v === (v | 0) && v >= 0 && v <= 6; }) && p[2] && p[3] && p[0] + p[2] <= 6 && p[1] + p[3] <= 6 && !Qu.fits(a.slice(0, i), p); }); },
    skylamps: function (a) { return Array.isArray(a) && a.length === 8 && a.every(function (v) { return v === 0 || v === 1; }); }
  };
  R.start2 = function () { var z = start2(), k; for (k in SETS) z[k] = copy(SETS[k].START); return z; };
  R.load = function (text) { var s = load(text), raw, p, k; if (!s) return s; try { raw = JSON.parse(text); } catch (e) { raw = {}; } p = raw && raw.pz || {}; for (k in SETS) s.pz[k] = GOOD[k](p[k]) ? copy(p[k]) : copy(SETS[k].START); return s; };
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})();
