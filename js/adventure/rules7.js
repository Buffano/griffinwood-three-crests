/* Griffinwood: The Three Crests - js/adventure/rules7.js
 * Rules for chapters thirteen to sixteen: the rest of the Academy, its grounds, the Watch and the vault. No drawing code. Adds to GW.AdvRules.
 */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis, R = typeof module !== 'undefined' && module.exports ? require('./rules6.js') : root.GW.AdvRules, D = R.DIR4;
  R.CHAPTERS.stairs = { n: 13, name: 'The Stairs That Stopped', where: 'the big doors in the Wizard Hall', items: ['trunks', 'band', 'buckets'] };
  R.CHAPTERS.grounds = { n: 14, name: 'A Fine Day for It', where: 'the garden gate under the stairs', items: ['pots', 'duel', 'frogs'] };
  R.CHAPTERS.watch = { n: 15, name: 'The Watch Below', where: 'the barracks door in the castle wall', items: ['line', 'helmets', 'torches'] };
  R.CHAPTERS.vault = { n: 16, name: 'The Clockwork Vault', where: 'the iron door in the dungeon', items: ['mimics', 'flags', 'cogs'] };
  function perms(n, f) { (function go(a) { if (a.length === n) return f(a.slice()); for (var i = 0; i < n; i++) if (a.indexOf(i) < 0) { a.push(i); go(a); a.pop(); } })([]); }
  function same(a, b) { return a.length === b.length && a.every(function (v, i) { return v === b[i]; }); }

  // trunks in the hall: each slides only along its own length. The brass foot of the stair (number 0) has to get to the left-hand edge.
  var Tr = (R.Trunks = { x0: 2, y0: 1, N: 6, SHUT: ['3,0', '4,0', '5,0', '6,0', '7,0', '8,0'], LIST: [], START: [] });      // LIST [row or column, length, direction 0 along x, 1 along y], START how far along
  Tr.cells = function (s, i) { var t = Tr.LIST[i], o = [], k; for (k = 0; k < t[1]; k++) o.push(t[2] ? [t[0], s[i] + k] : [s[i] + k, t[0]]); return o; };
  Tr.grid = function (s) { var g = {}; s.forEach(function (v, i) { Tr.cells(s, i).forEach(function (c) { g[c] = i; }); }); return g; };
  Tr.push = function (s, i, d) { var v = s[i] + d, t = Tr.LIST[i], g = Tr.grid(s), e = d > 0 ? s[i] + t[1] : s[i] - 1; if (e < 0 || e >= Tr.N || g[t[2] ? [t[0], e] : [e, t[0]]] !== undefined) return null; var o = s.slice(); o[i] = v; return o; };
  Tr.solved = function (s) { return s[0] === 0; };
  Tr.reach = function (s, at) { var g = Tr.grid(s), q = [at], seen = {}; seen[at] = 1; function ok(x, y) { return x >= -1 && y >= -1 && x <= 6 && y <= 6 && g[[x, y]] === undefined && Tr.SHUT.indexOf((x + Tr.x0) + ',' + (y + Tr.y0)) < 0; } for (var i = 0; i < q.length; i++) D.forEach(function (d) { var c = [q[i][0] + d[0], q[i][1] + d[1]]; if (!seen[c] && ok(c[0], c[1])) { seen[c] = 1; q.push(c); } }); return q; };
  Tr.moves = function (s, at) {                                                          // every push from somewhere the hero can stand: [trunk, way, new state, where to stand]
    var q = Tr.reach(s, at), o = []; s.forEach(function (v, i) { var c = Tr.cells(s, i); [[c[0], 1], [c[c.length - 1], -1]].forEach(function (e) { var n = Tr.push(s, i, e[1]), p; if (!n) return; p = q.filter(function (w) { return Math.max(Math.abs(w[0] - e[0][0]), Math.abs(w[1] - e[0][1])) === 1; }); p.sort(function (a, b) { function k(w) { return Math.abs(w[0] - e[0][0]) + Math.abs(w[1] - e[0][1]); } return k(a) - k(b); }); if (p.length) o.push([i, e[1], n, p[0]]); }); }); return o;
  };
  Tr.solve = function (s, at, cap) {
    function key(s, at) { var q = Tr.reach(s, at).map(function (c) { return (c[1] + 1) * 8 + c[0] + 1; }); return s.join('') + ':' + Math.min.apply(0, q); }
    var q = [{ s: s, at: at }], seen = {}, i, o, r; seen[key(s, at)] = 1; for (i = 0; i < q.length && i < (cap || 60000); i++) { if (Tr.solved(q[i].s)) { r = []; for (o = q[i]; o.up; o = o.up) r.unshift(o.m); return r; } Tr.moves(q[i].s, q[i].at).forEach(function (m) { var k = key(m[2], m[3]); if (!seen[k]) { seen[k] = 1; q.push({ s: m[2], at: m[3], up: q[i], m: m }); } }); } return null;
  };

  // the school band: six instruments on six chairs. 0 drum 1 fiddle 2 flute 3 tuba 4 bells 5 harp
  var Bn = (R.Band = { N: 6, NAMES: ['drum', 'fiddle', 'flute', 'tuba', 'bells', 'harp'], START: [2, 0, 5, 1, 4, 3], CLUES: [] });
  function seat(p, i) { return p.indexOf(i); }
  Bn.CLUES = [['There are two chairs between the tuba and the drum. Any closer, and the windows rattle.', function (p) { return Math.abs(seat(p, 3) - seat(p, 0)) === 3; }],
    ['The harp has one end of the row, and the flute has the other.', function (p) { return Math.abs(seat(p, 5) - seat(p, 2)) === 5; }],
    ['The fiddle is right beside the tuba.', function (p) { return Math.abs(seat(p, 1) - seat(p, 3)) === 1; }],
    ['The drum is right beside the flute.', function (p) { return Math.abs(seat(p, 0) - seat(p, 2)) === 1; }],
    ['The bells are somewhere to the left of the drum.', function (p) { return seat(p, 4) < seat(p, 0); }]];
  Bn.bad = function (p) { return Bn.CLUES.map(function (c, i) { return c[1](p) ? -1 : i; }).filter(function (i) { return i >= 0; }); };
  Bn.solved = function (p) { return !Bn.bad(p).length; }; Bn.all = function () { var o = []; perms(6, function (p) { if (Bn.solved(p)) o.push(p); }); return o; };

  // feed buckets: one to nine in a square, every row, column and corner-to-corner line the same. Two are nailed down.
  var Bu = (R.Buckets = { x0: 7, y0: 5, N: 3, FIXED: [1, 3], START: [5, 9, 1, 3, 2, 8, 6, 4, 7], LINES: [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]] });
  Bu.sum = function (s, l) { return l.reduce(function (a, n) { return a + s[n]; }, 0); }; Bu.solved = function (s) { return Bu.LINES.every(function (l) { return Bu.sum(s, l) === 15; }); };
  Bu.all = function () { var o = []; perms(9, function (p) { p = p.map(function (v) { return v + 1; }); if (Bu.FIXED.every(function (n) { return p[n] === Bu.START[n]; }) && Bu.solved(p)) o.push(p); }); return o; };

  // singing pots: pairs of ones, twos, threes and fours. Between a pair there are exactly that many pots.
  var Po = (R.Pots = { x0: 1, y: 7, N: 8, FIXED: [0], START: [4, 2, 3, 1, 1, 4, 3, 2] });
  Po.ok = function (s, n) { var j = s.indexOf(s[n]) === n ? s.lastIndexOf(s[n]) : s.indexOf(s[n]); return Math.abs(j - n) === s[n] + 1; }; Po.solved = function (s) { return s.every(function (v, n) { return Po.ok(s, n); }); };
  Po.all = function () { var o = []; (function go(a, k) { if (!k) { if (Po.FIXED.every(function (n) { return a[n] === Po.START[n]; })) o.push(a.slice()); return; } for (var i = 0; i + k + 1 < 8; i++) if (!a[i] && !a[i + k + 1]) { a[i] = a[i + k + 1] = k; go(a, k - 1); a[i] = a[i + k + 1] = 0; } })([0, 0, 0, 0, 0, 0, 0, 0], 4); return o; };

  // the duelling lawn: seven pupils on a seven by seven lawn. Spells fly straight and cornerways, and nobody may be in the way of anybody.
  var Du = (R.Duel = { x0: 2, y0: 1, N: 7, GIVEN: [] });
  Du.full = function (s) { return Du.GIVEN.concat(s); };
  Du.bad = function (s) { var f = Du.full(s), N = Du.N; return f.filter(function (n) { return f.some(function (m) { if (m === n) return false; var dx = Math.abs(n % N - m % N), dy = Math.abs((n / N | 0) - (m / N | 0)); return !dx || !dy || dx === dy; }); }); };
  Du.solved = function (s) { return Du.full(s).length === Du.N && !Du.bad(s).length; };
  Du.all = function () { var o = []; perms(7, function (p) { var f = p.map(function (x, y) { return y * 7 + x; }), g = Du.GIVEN; if (!g.every(function (n) { return f.indexOf(n) >= 0; })) return; var s = f.filter(function (n) { return g.indexOf(n) < 0; }); if (Du.solved(s)) o.push(s); }); return o; };

  // frogs on the lily pads: green ones hop right, brown ones hop left, one pad on or over one frog
  var Fr = (R.Frogs = { x0: 6, y: 6, START: [1, 1, 1, 0, 2, 2, 2] });
  Fr.hop = function (s, i) { var d = s[i] === 1 ? 1 : -1, t, o; if (!s[i]) return null; t = s[i + d] === 0 ? i + d : s[i + d * 2] === 0 ? i + d * 2 : -1; if (t < 0) return null; o = s.slice(); o[t] = s[i]; o[i] = 0; return { s: o, to: t }; };
  Fr.solved = function (s) { return same(s, Fr.START.slice().reverse()); };
  Fr.solve = function (s) { var seen = {}; return (function go(s) { if (Fr.solved(s)) return []; if (seen[s]) return null; seen[s] = 1; for (var i = 0; i < s.length; i++) { var m = Fr.hop(s, i), r = m && go(m.s); if (r) return [i].concat(r); } return null; })(s); };

  // the Watch on parade: "about turn" flips everybody from the left up to the one you tap. The sergeant only shouts so many times.
  var Li = (R.Line = { x0: 2, y: 2, N: 7, MAX: 8, START: [] });
  Li.flip = function (s, k) { return s.slice(0, k + 1).reverse().concat(s.slice(k + 1)); }; Li.solved = function (s) { return s.every(function (v, i) { return v === i; }); };
  Li.solve = function (s) { var q = [[s, null, -1]], seen = {}, i, k, n, r, o; seen[s] = 1; for (i = 0; i < q.length; i++) { if (Li.solved(q[i][0])) { r = []; for (o = q[i]; o[1]; o = o[1]) r.unshift(o[2]); return r; } for (k = 1; k < s.length; k++) { n = Li.flip(q[i][0], k); if (!seen[n]) { seen[n] = 1; q.push([n, q[i], k]); } } } return null; };

  // helmets on three stands: a big one never goes on top of a small one. All of them on the last stand. State: which stand each is on, smallest first.
  var He = (R.Helmets = { N: 5, START: [] });
  He.top = function (s, p) { return s.indexOf(p); }; He.move = function (s, a, b) { var i = He.top(s, a), j = He.top(s, b), o; if (i < 0 || a === b || (j >= 0 && j < i)) return null; o = s.slice(); o[i] = b; return o; }; He.solved = function (s) { return s.every(function (v) { return v === 2; }); };
  He.solve = function (s) { var q = [[s, null, null]], seen = {}, i, r, o; seen[s] = 1; for (i = 0; i < q.length; i++) { if (He.solved(q[i][0])) { r = []; for (o = q[i]; o[1]; o = o[1]) r.unshift(o[2]); return r; } [[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]].forEach(function (m) { var n = He.move(q[i][0], m[0], m[1]); if (n && !seen[n]) { seen[n] = 1; q.push([n, q[i], m]); } }); } return null; };

  // torches in the dungeon: light every flagstone. Torchlight goes straight until it meets a crate, and no torch may shine on another. A number on a crate says how many torches touch it.
  var To = (R.Torches = { x0: 2, y0: 0, W: 5, H: 7, CRATES: {} });                         // CRATES cell -> number, or -1 for no number
  To.near = function (n) { var x = n % To.W, y = n / To.W | 0; return D.map(function (d) { var a = x + d[0], b = y + d[1]; return a < 0 || b < 0 || a >= To.W || b >= To.H ? -1 : b * To.W + a; }).filter(function (v) { return v >= 0; }); };
  To.shine = function (n) { var o = []; D.forEach(function (d) { var x = n % To.W + d[0], y = (n / To.W | 0) + d[1]; for (; x >= 0 && y >= 0 && x < To.W && y < To.H && To.CRATES[y * To.W + x] === undefined; x += d[0], y += d[1]) o.push(y * To.W + x); }); return o; };
  To.lit = function (s) { var l = {}; s.forEach(function (n) { l[n] = 1; To.shine(n).forEach(function (m) { l[m] = 1; }); }); return l; };
  To.bad = function (s) { return s.filter(function (n) { return To.shine(n).some(function (m) { return s.indexOf(m) >= 0; }); }); };
  To.count = function (s, c) { return To.near(+c).filter(function (n) { return s.indexOf(n) >= 0; }).length; };
  To.solved = function (s) { var l = To.lit(s), i; for (i = 0; i < To.W * To.H; i++) if (To.CRATES[i] === undefined && !l[i]) return false; return !To.bad(s).length && Object.keys(To.CRATES).every(function (c) { return To.CRATES[c] < 0 || To.CRATES[c] === To.count(s, c); }); };
  To.all = function (max) { var o = [], M = To.W * To.H; (function go(s, l) { if (o.length >= max) return; if (Object.keys(To.CRATES).some(function (c) { return To.CRATES[c] >= 0 && To.count(s, c) > To.CRATES[c]; })) return; var u = -1, i; for (i = 0; i < M; i++) if (To.CRATES[i] === undefined && !l[i]) { u = i; break; } if (u < 0) { if (To.solved(s)) { var k = s.slice().sort(function (a, b) { return a - b; }); if (!o.some(function (q) { return same(q, k); })) o.push(k); } return; } [u].concat(To.shine(u)).forEach(function (n) { if (l[n]) return; var t = s.concat(n); go(t, To.lit(t)); }); })([], {}); return o; };

  // five chests, one of them a treasure and the rest of them mimics. Labels may lie: each round says how many are true.
  var Mi = (R.Mimics = { ROUNDS: [] });
  Mi.fits = function (r, i) { return r.say.filter(function (q) { return q[1](i); }).length === r.truths; }; Mi.answer = function (r) { return r.say.map(function (q, i) { return i; }).filter(function (i) { return Mi.fits(r, i); }); };

  // loose flagstones: a number says how many of the stones round it are loose
  var Fl = (R.Flags = { x0: 0, y0: 0, W: 10, H: 3, LOOSE: [], SHOWN: [] });
  Fl.near = function (n) { var x = n % Fl.W, y = n / Fl.W | 0, o = [], a, b; for (b = y - 1; b <= y + 1; b++) for (a = x - 1; a <= x + 1; a++) if ((a !== x || b !== y) && a >= 0 && b >= 0 && a < Fl.W && b < Fl.H) o.push(b * Fl.W + a); return o; };
  Fl.count = function (s, n) { return Fl.near(n).filter(function (m) { return s.indexOf(m) >= 0; }).length; };
  Fl.solved = function (s) { return s.length === Fl.LOOSE.length && Fl.SHOWN.every(function (n) { return Fl.count(s, n) === Fl.count(Fl.LOOSE, n); }); };
  Fl.all = function (max) { var cells = [], o = [], i; for (i = 0; i < Fl.W * Fl.H; i++) if (Fl.SHOWN.indexOf(i) < 0) cells.push(i); cells.sort(function (a, b) { return a % Fl.W - b % Fl.W || a - b; }); (function go(k, s) { if (o.length >= max || s.length > Fl.LOOSE.length) return; if (Fl.SHOWN.some(function (n) { var c = Fl.count(s, n), w = Fl.count(Fl.LOOSE, n); return c > w || c + Fl.near(n).filter(function (m) { return cells.indexOf(m) >= k; }).length < w; })) return; if (k === cells.length) { if (Fl.solved(s)) o.push(s); return; } go(k + 1, s.concat(cells[k])); go(k + 1, s); })(0, []); return o; };

  // cogs on five pegs: two cogs beside each other turn if their sizes add up to the gap between the pegs. Eight cogs to choose from.
  var Co = (R.Cogs = { SIZES: [1, 2, 3, 4, 5, 6, 7, 8], GAPS: [], N: 5, START: [0, 0, 0, 0, 0] });
  Co.solved = function (s) { return s.every(Boolean) && Co.GAPS.every(function (g, i) { return s[i] + s[i + 1] === g; }); }; Co.all = function () { var o = []; Co.SIZES.forEach(function (a) { var s = [a], i; for (i = 0; i < Co.GAPS.length; i++) s.push(Co.GAPS[i] - s[i]); if (s.every(function (v, j) { return v >= 1 && v <= 8 && s.indexOf(v) === j; })) o.push(s); }); return o; };
  Du.GIVEN = [13, 23]; Li.START = [2, 0, 5, 4, 6, 3, 1]; He.START = [2, 1, 0, 0, 1]; To.CRATES = { 5: 3, 14: -1, 17: 1, 22: -1, 28: 2, 31: -1, 32: -1 }; Fl.LOOSE = [2, 3, 9, 11, 16, 21, 24, 28]; Fl.SHOWN = [5, 8, 10, 19, 20, 22, 26, 27, 29]; Co.GAPS = [6, 11, 8, 10];
  Mi.ROUNDS = [
    { truths: 1, say: [['It is me.', function (t) { return t === 0; }], ['It is not me.', function (t) { return t !== 1; }], ['It is not the first chest.', function (t) { return t !== 0; }]] },
    { truths: 3, say: [['It is the third chest.', function (t) { return t === 2; }], ['It is not me.', function (t) { return t !== 1; }], ['It is one of my neighbours.', function (t) { return t === 1 || t === 3; }], ['The first label is a lie.', function (t) { return t !== 2; }]] },
    { truths: 2, say: [['It is one of the last two.', function (t) { return t > 2; }], ['It is me, or it is the fifth.', function (t) { return t === 1 || t === 4; }], ['The first label is a lie.', function (t) { return t <= 2; }], ['It is not me, and it is not the second.', function (t) { return t !== 3 && t !== 1; }], ['It is not me.', function (t) { return t !== 4; }]] }
  ];
  Tr.LIST = [[4, 2, 0], [0, 2, 1], [0, 2, 0], [5, 3, 1], [1, 2, 1], [1, 2, 0], [5, 2, 0], [3, 2, 1], [0, 2, 1], [4, 3, 1], [2, 2, 1], [3, 2, 1], [0, 2, 0]]; Tr.START = [4, 3, 1, 0, 2, 2, 0, 2, 1, 1, 2, 4, 3];
  var load = R.load, start2 = R.start2; function ints(a, len, lo, hi) { return Array.isArray(a) && (len == null || a.length === len) && a.every(function (v) { return typeof v === 'number' && v % 1 === 0 && v >= lo && v <= hi; }); } function uniq(a) { return a.every(function (v, i) { return a.indexOf(v) === i; }); } function mix(a, b) { return same(a.slice().sort(), b.slice().sort()); }
  R.start2 = function () { var z = start2(); z.trunks = Tr.START.slice(); z.band = Bn.START.slice(); z.buckets = Bu.START.slice(); z.pots = Po.START.slice(); z.duel = []; z.frogs = Fr.START.slice(); z.line = Li.START.slice(); z.shouts = 0; z.helmets = He.START.slice(); z.torches = []; z.mimics = 0; z.flags = []; z.cogs = Co.START.slice(); return z; };
  R.load = function (text) {
    var o = load(text), p, z, T; if (!o) return null; z = o.pz; try { p = JSON.parse(text).pz || {}; } catch (e) { return o; } T = Tr.LIST;
    if (ints(p.trunks, T.length, 0, 5) && p.trunks.every(function (v, i) { return v + T[i][1] <= 6; }) && Object.keys(Tr.grid(p.trunks)).length === T.reduce(function (a, t) { return a + t[1]; }, 0)) z.trunks = p.trunks;
    if (ints(p.band, 6, 0, 5) && uniq(p.band)) z.band = p.band; if (ints(p.buckets, 9, 1, 9) && uniq(p.buckets) && Bu.FIXED.every(function (n) { return p.buckets[n] === Bu.START[n]; })) z.buckets = p.buckets;
    if (ints(p.pots, 8, 1, 4) && mix(p.pots, Po.START) && p.pots[0] === Po.START[0]) z.pots = p.pots; if (ints(p.duel, null, 0, 48) && uniq(Du.full(p.duel))) z.duel = p.duel; if (ints(p.frogs, 7, 0, 2) && mix(p.frogs, Fr.START)) z.frogs = p.frogs;
    if (ints(p.line, 7, 0, 6) && uniq(p.line) && ints([p.shouts], 1, 0, Li.MAX)) { z.line = p.line; z.shouts = p.shouts; } if (ints(p.helmets, He.N, 0, 2)) z.helmets = p.helmets; if (ints(p.torches, null, 0, To.W * To.H - 1) && uniq(p.torches) && !p.torches.some(function (n) { return To.CRATES[n] !== undefined; })) z.torches = p.torches;
    if (ints([p.mimics], 1, 0, 2)) z.mimics = p.mimics; if (ints(p.flags, null, 0, Fl.W * Fl.H - 1) && uniq(p.flags) && !p.flags.some(function (n) { return Fl.SHOWN.indexOf(n) >= 0; })) z.flags = p.flags; if (ints(p.cogs, Co.N, 0, 8) && uniq(p.cogs.filter(Boolean))) z.cogs = p.cogs; return o;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})();
