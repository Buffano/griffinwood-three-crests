/* Griffinwood: The Three Crests - js/adventure/rules5.js
 * Rules for chapters seven to nine: Cathedral Heights, the Crown and the Sunken Ward. No drawing code. Adds to GW.AdvRules.
 */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis, R = typeof module !== 'undefined' && module.exports ? require('./rules4.js') : root.GW.AdvRules;
  R.CHAPTERS.heights = { n: 7, name: 'The Damp Choir', where: 'the steps past the Ink Canal', items: ['choir', 'bells', 'roses'] };
  R.CHAPTERS.crown = { n: 8, name: 'The Keyhole Crown', where: 'the road over the rooftops', items: ['guard', 'mosaic', 'guests'] };
  R.CHAPTERS.sunken = { n: 9, name: 'Why the Water Never Rises', where: 'the low road from the palace', items: ['rafts', 'crabs', 'door'] };

  // shortest way from a state to a solved one. next(s) -> [[move, state], ...]
  function bfs(s, done, next, cap) {
    var q = [[s, null, null]], seen = {}, i; seen[s] = 1;
    for (i = 0; i < q.length && i < (cap || 400000); i++) { if (done(q[i][0])) { var o = []; for (var e = q[i]; e[1]; e = e[1]) o.unshift(e[2]); return o; } next(q[i][0]).forEach(function (m) { if (!seen[m[1]]) { seen[m[1]] = 1; q.push([m[1], q[i], m[0]]); } }); }
    return null;
  }
  R.bfs = bfs; function sorted(l) { return l.every(function (v, i) { return !i || v > l[i - 1]; }); }

  // the choir: six frogs in a row. Speak to one and everybody from the left end up to that frog turns round as one.
  var Ch = (R.Choir = { START: [4, 6, 2, 5, 1, 3] });
  Ch.flip = function (l, n) { return l.slice(0, n + 1).reverse().concat(l.slice(n + 1)); };
  Ch.solved = sorted; Ch.solve = function (l) { return bfs(l, sorted, function (s) { return [1, 2, 3, 4, 5].map(function (n) { return [n, Ch.flip(s, n)]; }); }); };

  // the bells: rope one always pulls. Any other rope pulls only when the bell just before it is up and every bell before that is down.
  var Be = (R.Bells = { START: [1, 0, 1, 0, 0] });
  Be.can = function (s, n) { return n === 0 || (s[n - 1] === 1 && s.slice(0, n - 1).every(function (v) { return !v; })); };
  Be.pull = function (s, n) { if (!Be.can(s, n)) return null; var o = s.slice(); o[n] = 1 - o[n]; return o; };
  Be.solved = function (s) { return s.every(Boolean); };
  Be.solve = function (s) { return bfs(s, Be.solved, function (s) { return s.map(function (v, n) { return [n, Be.pull(s, n)]; }).filter(function (m) { return m[1]; }); }); };

  // the roses: six by six, one in every row and column, and none may see another, corner to corner either. PUDDLES cannot be planted.
  var Ro = (R.Roses = { x0: 8, y0: 14, N: 6, PUDDLES: [16, 34, 4] });
  Ro.sees = function (a, b) { var N = Ro.N, ax = a % N, ay = a / N | 0, bx = b % N, by = b / N | 0; return a !== b && (ax === bx || ay === by || Math.abs(ax - bx) === Math.abs(ay - by)); };
  Ro.sad = function (l) { return l.filter(function (a) { return l.some(function (b) { return Ro.sees(a, b); }); }); };
  Ro.solved = function (l) { return l.length === Ro.N && !Ro.sad(l).length; };
  Ro.all = function () { var o = []; (function go(l) { var y = l.length; if (y === Ro.N) { o.push(l.slice()); return; } for (var x = 0; x < Ro.N; x++) { var c = y * Ro.N + x; if (Ro.PUDDLES.indexOf(c) < 0 && !l.some(function (b) { return Ro.sees(c, b); })) go(l.concat(c)); } })([]); return o; };

  // the changing of the guard: three purple, a gap, three gold. Purple only steps right, gold only left; one step, or over one of the others.
  var Gu = (R.Guard = { START: [1, 1, 1, 0, 2, 2, 2], GOAL: [2, 2, 2, 0, 1, 1, 1] });
  Gu.move = function (s, i) { var v = s[i], d = v === 1 ? 1 : -1, t = -1; if (!v) return null; if (s[i + d] === 0) t = i + d; else if (s[i + d] && s[i + d] !== v && s[i + 2 * d] === 0) t = i + 2 * d; if (t < 0) return null; var o = s.slice(); o[t] = v; o[i] = 0; return { s: o, to: t }; };
  Gu.solved = function (s) { return s.join() === Gu.GOAL.join(); };
  Gu.solve = function (s) { return bfs(s, Gu.solved, function (s) { return s.map(function (v, i) { var m = Gu.move(s, i); return m && [i, m.s]; }).filter(Boolean); }); };

  // the mosaic: eight slabs and a gap, three by three. Tread on a slab beside the gap and it slides across.
  var Mo = (R.Mosaic = { GOAL: [1, 2, 3, 4, 5, 6, 7, 8, 0], START: [4, 7, 3, 2, 1, 6, 5, 8, 0] });
  Mo.slide = function (s, i) { var g = s.indexOf(0); if (Math.abs(i % 3 - g % 3) + Math.abs((i / 3 | 0) - (g / 3 | 0)) !== 1) return null; var o = s.slice(); o[g] = s[i]; o[i] = 0; return o; };
  Mo.solved = function (s) { return s.join() === Mo.GOAL.join(); };
  Mo.solve = function (s) { return bfs(s, Mo.solved, function (s) { var g = s.indexOf(0), o = []; [-3, -1, 1, 3].forEach(function (d) { var i = g + d; if (i < 0 || i > 8) return; var m = Mo.slide(s, i); if (m) o.push([i, m]); }); return o; }); };
  Mo.fair = function (s) { var n = 0, l = s.filter(Boolean); l.forEach(function (v, i) { l.slice(i + 1).forEach(function (w) { if (w < v) n++; }); }); return n % 2 === 0; };

  // four guests, one umbrella, one bridge: two at most go under it, at the pace of the slower, and it has to come back. State: [side x4, umbrella side, minutes].
  var Gs = (R.Guests = { PACE: [1, 2, 5, 10], LIMIT: 17, START: [0, 0, 0, 0, 0, 0] });
  Gs.cross = function (s, l) { if (!l.length || l.length > 2 || l.some(function (i) { return s[i] !== s[4]; })) return null; var o = s.slice(); l.forEach(function (i) { o[i] = 1 - o[i]; }); o[4] = 1 - o[4]; o[5] += Math.max.apply(null, l.map(function (i) { return Gs.PACE[i]; })); return o; };
  Gs.over = function (s) { return s.slice(0, 4).every(Boolean); };
  Gs.solved = function (s) { return Gs.over(s) && s[5] <= Gs.LIMIT; };
  Gs.solve = function (s) { return bfs(s, Gs.solved, function (s) { var o = [], i, j; for (i = 0; i < 4; i++) for (j = i; j < 4; j++) { var l = i === j ? [i] : [i, j], n = Gs.cross(s, l); if (n && n[5] <= Gs.LIMIT) o.push([l, n]); } return o; }); };

  // the rafts: six by six of shallow water. A raft goes only along its own length. RAFTS: [x, y, length, 0 along x / 1 along y]; the first is the ferry, and must reach the east side.
  var Ra = (R.Rafts = { x0: 21, y0: 7, N: 6, RAFTS: [[0, 2, 2, 0], [3, 1, 3, 1], [0, 5, 2, 0], [4, 4, 2, 0], [0, 2, 2, 1], [0, 0, 2, 0], [4, 1, 3, 1], [5, 2, 2, 1], [2, 3, 3, 1]], START: [1, 1, 0, 4, 2, 0, 1, 2, 3] });
  Ra.cells = function (s, i) { var r = Ra.RAFTS[i], o = [], n; for (n = 0; n < r[2]; n++) o.push(r[3] ? [r[0], s[i] + n] : [s[i] + n, r[1]]); return o; };
  Ra.at = function (s, x, y) { for (var i = 0; i < s.length; i++) if (Ra.cells(s, i).some(function (c) { return c[0] === x && c[1] === y; })) return i; return -1; };
  Ra.move = function (s, i, d) { var r = Ra.RAFTS[i], a = d > 0 ? s[i] + r[2] : s[i] - 1; if (a < 0 || a >= Ra.N || Ra.at(s, r[3] ? r[0] : a, r[3] ? a : r[1]) >= 0) return null; var o = s.slice(); o[i] += d; return o; };
  Ra.solved = function (s) { return s[0] === Ra.N - Ra.RAFTS[0][2]; };
  Ra.solve = function (s) { return bfs(s, Ra.solved, function (s) { var o = []; s.forEach(function (v, i) { [-1, 1].forEach(function (d) { var n = Ra.move(s, i, d); if (n) o.push([[i, d], n]); }); }); return o; }, 60000); };

  // the crab field: numbers say how many of the (up to eight) flags round about have a crab asleep underneath. Cross from the west side to the east.
  var Cr = (R.Crabs = { x0: 7, y0: 17, W: 6, H: 6, CRABS: [5, 11, 13, 15, 16, 17, 19, 25, 26, 27, 29, 33], OPEN: [0, 6, 12, 18, 24, 30] });
  Cr.near = function (n) { var x = n % Cr.W, y = n / Cr.W | 0, o = [], a, b; for (a = -1; a < 2; a++) for (b = -1; b < 2; b++) if ((a || b) && x + a >= 0 && y + b >= 0 && x + a < Cr.W && y + b < Cr.H) o.push((y + b) * Cr.W + x + a); return o; };
  Cr.count = function (n) { return Cr.near(n).filter(function (m) { return Cr.CRABS.indexOf(m) >= 0; }).length; };
  Cr.logic = function (open) {                                                         // everything that can be worked out from what is showing: { safe, crab }
    var known = {}, ch = true; open.forEach(function (n) { known[n] = 0; });
    while (ch) { ch = false; var cons = []; Object.keys(known).forEach(function (k) { k = +k; if (known[k] || open.indexOf(k) < 0) return; var un = Cr.near(k).filter(function (m) { return known[m] === undefined; }), left = Cr.count(k) - Cr.near(k).filter(function (m) { return known[m] === 1; }).length; if (un.length) cons.push([un, left]); });
      cons.forEach(function (a) { function put(l, v) { l.forEach(function (m) { if (known[m] === undefined) { known[m] = v; ch = true; } }); } if (a[1] === 0) put(a[0], 0); else if (a[1] === a[0].length) put(a[0], 1); else cons.forEach(function (b) { if (a === b || !a[0].every(function (m) { return b[0].indexOf(m) >= 0; }) || a[0].length === b[0].length) return; var rest = b[0].filter(function (m) { return a[0].indexOf(m) < 0; }), n = b[1] - a[1]; if (n === 0) put(rest, 0); else if (n === rest.length) put(rest, 1); }); }); }
    return { safe: Object.keys(known).map(Number).filter(function (m) { return !known[m]; }), crab: Object.keys(known).map(Number).filter(function (m) { return known[m]; }) };
  };
  Cr.linked = function (open) { return function (n) { return n % Cr.W === 0 || [n - 1, n + 1, n - Cr.W, n + Cr.W].some(function (m) { return open.indexOf(m) >= 0 && Math.abs(m % Cr.W - n % Cr.W) <= 1; }); }; };
  Cr.next = function (open) { var l = Cr.logic(open).safe.filter(function (n) { return open.indexOf(n) < 0; }), go = Cr.linked(open); l = l.filter(go).sort(function (a, b) { return b % Cr.W - a % Cr.W; }); return l.length ? l[0] : -1; };
  Cr.solved = function (open) { return open.some(function (n) { return n % Cr.W === Cr.W - 1; }); };

  // the sea door: four lights, five colours, a secret order. The door answers with bright rings (right light, right place) and pale ones (right light, wrong place).
  var Do = (R.Door = { CODE: [3, 0, 4, 1], START: [0, 0, 0, 0], COLORS: 5 });
  Do.mark = function (g, code) { var c = code || Do.CODE, hit = 0, all = 0, i; for (i = 0; i < 4; i++) if (g[i] === c[i]) hit++; for (i = 0; i < 5; i++) all += Math.min(g.filter(function (v) { return v === i; }).length, c.filter(function (v) { return v === i; }).length); return [hit, all - hit]; };
  Do.fits = function (tries) { var o = [], n; for (n = 0; n < 625; n++) { var c = [n % 5, (n / 5 | 0) % 5, (n / 25 | 0) % 5, n / 125 | 0]; if (tries.every(function (t) { return Do.mark(t, c).join() === Do.mark(t).join(); })) o.push(c); } return o; };

  var load = R.load, start2 = R.start2; function ints(a, len, lo, hi) { return Array.isArray(a) && (len == null || a.length === len) && a.every(function (v) { return typeof v === 'number' && v % 1 === 0 && v >= lo && v <= hi; }); }
  function same(a, b) { return a.slice().sort().join() === b.slice().sort().join(); } function uniq(a) { return a.every(function (v, i) { return a.indexOf(v) === i; }); }
  R.start2 = function () { var z = start2(); z.choir = Ch.START.slice(); z.bells = Be.START.slice(); z.roses = []; z.guard = Gu.START.slice(); z.mosaic = Mo.START.slice(); z.guests = Gs.START.slice(); z.rafts = Ra.START.slice(); z.crabs = []; z.flags = []; z.door = Do.START.slice(); z.tries = []; return z; };
  R.load = function (text) {
    var o = load(text), p, z; if (!o) return null; z = o.pz; try { p = JSON.parse(text).pz || {}; } catch (e) { return o; }
    if (ints(p.choir, 6, 1, 6) && uniq(p.choir)) z.choir = p.choir; if (ints(p.bells, 5, 0, 1)) z.bells = p.bells; if (ints(p.roses, null, 0, 35) && p.roses.length <= 6 && uniq(p.roses) && !p.roses.some(function (n) { return Ro.PUDDLES.indexOf(n) >= 0; })) z.roses = p.roses;
    if (ints(p.guard, 7, 0, 2) && same(p.guard, Gu.START)) z.guard = p.guard; if (ints(p.mosaic, 9, 0, 8) && uniq(p.mosaic) && Mo.fair(p.mosaic)) z.mosaic = p.mosaic; if (ints(p.guests, 6, 0, 99) && p.guests.slice(0, 5).every(function (v) { return v < 2; })) z.guests = p.guests;
    if (ints(p.rafts, Ra.RAFTS.length, 0, 5)) { var c = {}, ok = true; p.rafts.forEach(function (v, i) { Ra.cells(p.rafts, i).forEach(function (q) { if (c[q] || q[0] > 5 || q[1] > 5) ok = false; c[q] = 1; }); }); if (ok) z.rafts = p.rafts; }
    if (ints(p.crabs, null, 0, 35) && !p.crabs.some(function (n) { return Cr.CRABS.indexOf(n) >= 0; })) z.crabs = p.crabs; if (ints(p.flags, null, 0, 35)) z.flags = p.flags; if (ints(p.door, 4, 0, 4)) z.door = p.door; if (Array.isArray(p.tries) && p.tries.length < 40 && p.tries.every(function (t) { return ints(t, 4, 0, 4); })) z.tries = p.tries; return o;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})();
