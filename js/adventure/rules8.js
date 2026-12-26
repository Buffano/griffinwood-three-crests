/* Griffinwood: The Three Crests - js/adventure/rules8.js
 * Rules for chapter seventeen, the road north. No drawing code. Adds to GW.AdvRules.
 */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis, R = typeof module !== 'undefined' && module.exports ? require('./rules7.js') : root.GW.AdvRules;
  R.CHAPTERS.north = { n: 17, name: 'Pancakes on the Mountain', where: 'the stile on Applecross Hill', items: ['logpile', 'hatgoats', 'rowboat'] };
  function same(a, b) { return a.length === b.length && a.every(function (v, i) { return v === b[i]; }); }

  // the log pile: ten logs, four at the bottom, then three, two and one. Every log is the difference between the two it lies on. Log 7 is frozen in place.
  var Lo = (R.Logs = { ROWS: [4, 3, 2, 1], FIXED: [7], START: [3, 10, 2, 5, 9, 1, 8, 7, 6, 4] });
  Lo.cell = function (n) { var r = 0; while (n >= Lo.ROWS[r]) n -= Lo.ROWS[r++]; return [r, n]; };
  Lo.under = function (n) { var c = Lo.cell(n), i, b = 0; if (!c[0]) return null; for (i = 0; i < c[0] - 1; i++) b += Lo.ROWS[i]; return [b + c[1], b + c[1] + 1]; };
  Lo.ok = function (s, n) { var u = Lo.under(n); return !u || Math.abs(s[u[0]] - s[u[1]]) === s[n]; };
  Lo.solved = function (s) { return s.every(function (v, n) { return Lo.ok(s, n); }); };
  Lo.all = function () { var o = []; (function go(p) { var s, n, u; if (p.length < 4) { for (n = 1; n <= 10; n++) if (p.indexOf(n) < 0) go(p.concat(n)); return; } s = p.slice(); for (n = 4; n < 10; n++) { u = Lo.under(n); s[n] = Math.abs(s[u[0]] - s[u[1]]); if (!s[n] || s.indexOf(s[n]) < n) return; } if (Lo.FIXED.every(function (f) { return s[f] === Lo.START[f]; })) o.push(s); })([]); return o; };

  // the hat goat: twenty stones, five by four. A goat hops two along and one across, and wants to land on every stone once. The state is the way it has come.
  var Go = (R.Goat = { x0: 19, y0: 14, W: 5, H: 4, START: [0] });
  Go.moves = function (n) { var o = []; [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].forEach(function (d) { var x = n % Go.W + d[0], y = (n / Go.W | 0) + d[1]; if (x >= 0 && y >= 0 && x < Go.W && y < Go.H) o.push(y * Go.W + x); }); return o; };
  Go.next = function (s) { return Go.moves(s[s.length - 1]).filter(function (n) { return s.indexOf(n) < 0; }); };
  Go.solved = function (s) { return s.length === Go.W * Go.H; };
  Go.finish = function (s) { if (Go.solved(s)) return s; var a = Go.next(s), i, r; for (i = 0; i < a.length; i++) { r = Go.finish(s.concat(a[i])); if (r) return r; } return null; };

  // the rowing boat: three goats and three cubs with pancakes. Two at most in the boat, somebody has to row, and goats may never outnumber the cubs beside them. [goats, cubs, boat] still on this side
  var Bo = (R.Row = { START: [3, 3, 0], LOADS: [[2, 0], [0, 2], [1, 1], [1, 0], [0, 1]] });
  Bo.safe = function (g, c) { return !c || g <= c; };
  Bo.go = function (s, l) { var d = s[2] ? 1 : -1, g = s[0] + d * l[0], c = s[1] + d * l[1]; if (g < 0 || c < 0 || g > 3 || c > 3) return null; return { s: [g, c, 1 - s[2]], safe: Bo.safe(g, c) && Bo.safe(3 - g, 3 - c) }; };
  Bo.solved = function (s) { return !s[0] && !s[1]; };
  Bo.solve = function (s) { var q = [{ s: s }], seen = {}, i, o, r; seen[s] = 1; for (i = 0; i < q.length; i++) { if (Bo.solved(q[i].s)) { r = []; for (o = q[i]; o.up; o = o.up) r.unshift(o.l); return r; } Bo.LOADS.forEach(function (l) { var n = Bo.go(q[i].s, l); if (n && n.safe && !seen[n.s]) { seen[n.s] = 1; q.push({ s: n.s, l: l, up: q[i] }); } }); } return null; };

  var load = R.load, start2 = R.start2;
  R.start2 = function () { var z = start2(); z.logpile = Lo.START.slice(); z.hatgoats = Go.START.slice(); z.rowboat = Bo.START.slice(); return z; };
  R.load = function (text) {
    var s = load(text), raw, p, z; if (!s) return s; try { raw = JSON.parse(text); } catch (e) { raw = {}; } p = raw && raw.pz || {}; z = s.pz;
    z.logpile = Array.isArray(p.logpile) && same(p.logpile.slice().sort(), Lo.START.slice().sort()) && p.logpile[7] === 7 ? p.logpile.slice() : Lo.START.slice();
    z.hatgoats = Array.isArray(p.hatgoats) && p.hatgoats[0] === 0 && p.hatgoats.every(function (n, i) { return !i || Go.next(p.hatgoats.slice(0, i)).indexOf(n) >= 0; }) ? p.hatgoats.slice() : Go.START.slice();
    var b = p.rowboat; z.rowboat = Array.isArray(b) && b.length === 3 && [0, 1, 2, 3].indexOf(b[0]) >= 0 && [0, 1, 2, 3].indexOf(b[1]) >= 0 && (b[2] === 0 || b[2] === 1) && Bo.safe(b[0], b[1]) && Bo.safe(3 - b[0], 3 - b[1]) && Bo.solve(b) ? b.slice() : Bo.START.slice(); return s;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})();
