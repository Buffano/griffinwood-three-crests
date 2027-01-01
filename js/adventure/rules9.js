/* Griffinwood: The Three Crests - js/adventure/rules9.js
 * Rules for chapter eighteen, Bellmeadow. No drawing code. Adds to GW.AdvRules.
 */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis, R = typeof module !== 'undefined' && module.exports ? require('./rules8.js') : root.GW.AdvRules;
  R.CHAPTERS.meadow = { n: 18, name: 'Counting Goats', where: 'the goats\' gate on Mossback Rise', items: ['rollcall', 'whistler', 'beedance'] };

  // the roll call: goats of four sizes, four by four, one of each size in every line. A number at the edge says how many goats can be seen from there, because a big goat hides every smaller one behind it.
  // SEEN: [top, left, bottom, right], four each, 0 where there is no number.
  var Ro = (R.Roll = { N: 4, SEEN: [[2, 0, 0, 3], [3, 0, 2, 0], [3, 0, 3, 0], [2, 3, 0, 2]], START: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] });
  Ro.line = function (s, side, i) { var a = [0, 1, 2, 3].map(function (j) { return side % 2 ? s[i * 4 + j] : s[j * 4 + i]; }); return side > 1 ? a.reverse() : a; };
  Ro.seen = function (a) { var m = 0, n = 0; a.forEach(function (v) { if (v > m) { m = v; n++; } }); return n; };
  Ro.clue = function (s, side, i) { var a = Ro.line(s, side, i); return a.indexOf(0) < 0 && Ro.seen(a) === Ro.SEEN[side][i]; };
  Ro.twin = function (s, n) { return !!s[n] && s.some(function (v, m) { return m !== n && v === s[n] && ((m >> 2) === (n >> 2) || m % 4 === n % 4); }); };
  Ro.solved = function (s) { return s.every(function (v, n) { return v && !Ro.twin(s, n); }) && Ro.SEEN.every(function (c, side) { return c.every(function (v, i) { return !v || Ro.clue(s, side, i); }); }); };
  Ro.all = function () { var o = []; (function go(s) { var n = s.length, v; if (n === 16) { if (Ro.solved(s)) o.push(s); return; } for (v = 1; v <= 4; v++) if (!Ro.twin(s.concat(v), n)) go(s.concat(v)); })([]); return o; };

  // the whistler: six burrows in a row. After every look the marmot moves exactly one burrow along. The state is every burrow it could be in (as bits), so it is only caught when there is nowhere left, never by luck.
  var Ma = (R.Marmot = { N: 6, START: [63, -1] });
  Ma.look = function (s, i) { var m = s[0] & ~(1 << i); return [((m << 1) | (m >> 1)) & 63, i]; };
  Ma.may = function (s, i) { return !!(s[0] >> i & 1); };
  Ma.solved = function (s) { return !s[0]; };
  Ma.solve = function (s) { var q = [{ m: s[0], p: [] }], seen = {}, i, k, n; seen[s[0]] = 1; for (i = 0; i < q.length; i++) { if (!q[i].m) return q[i].p; for (k = 0; k < 6; k++) { n = Ma.look([q[i].m], k)[0]; if (!seen[n]) { seen[n] = 1; q.push({ m: n, p: q[i].p.concat(k) }); } } } return null; };

  // the bees' dance: nine flowers and fourteen strings. Fly along every string once, and never along two of the same colour in a row. [from, to, colour 0 gold / 1 blue]
  var Be = (R.Bees = { AT: [[7.6, 12.6], [9.8, 12.4], [11.8, 12.8], [7.4, 15], [9.6, 14.8], [11.8, 15.2], [7.6, 17.4], [9.8, 17.4], [12, 17.4]], START: [6],
    STRINGS: [[0, 1, 0], [0, 3, 1], [1, 2, 1], [1, 3, 1], [1, 4, 0], [2, 5, 0], [3, 4, 0], [3, 6, 0], [4, 5, 1], [4, 6, 1], [5, 7, 1], [5, 8, 0], [6, 7, 0], [7, 8, 1]] });
  Be.string = function (a, b) { var i; for (i = 0; i < Be.STRINGS.length; i++) if (Be.STRINGS[i][0] === a && Be.STRINGS[i][1] === b || Be.STRINGS[i][0] === b && Be.STRINGS[i][1] === a) return i; return -1; };
  Be.used = function (s) { return s.slice(1).map(function (b, i) { return Be.string(s[i], b); }); };
  Be.next = function (s) { var u = Be.used(s), at = s[s.length - 1], last = u.length ? Be.STRINGS[u[u.length - 1]][2] : -1; return Be.AT.map(function (c, n) { return n; }).filter(function (n) { var k = Be.string(at, n); return k >= 0 && u.indexOf(k) < 0 && Be.STRINGS[k][2] !== last; }); };
  Be.solved = function (s) { return s.length === Be.STRINGS.length + 1; };
  Be.finish = function (s) { if (Be.solved(s)) return s; var a = Be.next(s), i, r; for (i = 0; i < a.length; i++) { r = Be.finish(s.concat(a[i])); if (r) return r; } return null; };

  var load = R.load, start2 = R.start2;
  R.start2 = function () { var z = start2(); z.rollcall = Ro.START.slice(); z.whistler = Ma.START.slice(); z.beedance = Be.START.slice(); return z; };
  R.load = function (text) {
    var s = load(text), raw, p, z, a; if (!s) return s; try { raw = JSON.parse(text); } catch (e) { raw = {}; } p = raw && raw.pz || {}; z = s.pz;
    a = p.rollcall; z.rollcall = Array.isArray(a) && a.length === 16 && a.every(function (v) { return [0, 1, 2, 3, 4].indexOf(v) >= 0; }) ? a.slice() : Ro.START.slice();
    a = p.whistler; z.whistler = Array.isArray(a) && a.length === 2 && a[0] === (a[0] & 63) && [-1, 0, 1, 2, 3, 4, 5].indexOf(a[1]) >= 0 ? a.slice() : Ma.START.slice();
    a = p.beedance; z.beedance = Array.isArray(a) && a[0] === Be.START[0] && a.every(function (n, i) { return !i || Be.next(a.slice(0, i)).indexOf(n) >= 0; }) ? a.slice() : Be.START.slice(); return s;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})();
