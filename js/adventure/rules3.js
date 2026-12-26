/* Griffinwood: The Three Crests - js/adventure/rules3.js
 * Rules for Velmarrow, chapter five on. No drawing code, so tests/velmarrow.js can check it all. Adds to GW.AdvRules.
 */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis, R = typeof module !== 'undefined' && module.exports ? require('./rules2.js') : root.GW.AdvRules, k2 = R.key;
  R.CHAPTERS.canal = { n: 5, name: 'The City of Rain', where: 'the West Gate', items: ['key', 'gutter', 'cake'] };

  // the Sorry Lot: the key is under one of three bushes, and exactly one of the three is telling the truth. A wrong guess moves the key.
  // says[i] = [bush, true if "it is under", false if "it is not under"]
  var S = (R.Sorry = { WHO: ['ned', 'ludo', 'margaret'], SETS: [{ says: [[0, true], [1, false], [0, false]] }, { says: [[2, true], [2, false], [2, false]] }, { says: [[0, false], [1, true], [1, false]] }] });
  S.truths = function (n, at) { return S.SETS[n].says.filter(function (v) { return (v[0] === at) === v[1]; }).length; };
  S.answer = function (n) { var a = [0, 1, 2].filter(function (at) { return S.truths(n, at) === 1; }); return a.length === 1 ? a[0] : -1; };

  // the Rainmarket gutters: 5 by 4 tiles. A tile is a set of open sides as bits: 1 north (y-1), 2 east (x+1), 4 south, 8 west.
  var G = (R.Gutter = { x0: 7, y0: 9, W: 5, H: 4, SRC: 0, OUT: [4, 15, 19], GOAL: [7,10,12,6,10,3,12,3,13,3,3,5,3,5,3,10,9,3,3,12], START: [11,10,3,9,5,6,9,6,11,6,3,5,3,5,3,10,12,9,9,6] });
  var STEP = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  G.turn = function (t) { return (t << 1 & 15) | (t >> 3); };
  G.wet = function (t) {                                                               // where the rain gets to from the spout, and whether it spills
    var seen = [G.SRC], leak = !(t[G.SRC] & 1), i, d; if (leak) return { on: [], leak: true };
    for (i = 0; i < seen.length; i++) { var n = seen[i], x = n % G.W, y = n / G.W | 0; for (d = 0; d < 4; d++) { if (!(t[n] >> d & 1) || (n === G.SRC && d === 0) || G.drain(n, d)) continue; var a = x + STEP[d][0], b = y + STEP[d][1], m = b * G.W + a; if (a < 0 || b < 0 || a >= G.W || b >= G.H || !(t[m] >> (d + 2) % 4 & 1)) { leak = true; continue; } if (seen.indexOf(m) < 0) seen.push(m); } }
    return { on: seen, leak: leak };
  };
  G.drain = function (n, d) { return G.OUT.indexOf(n) >= 0 && d === G.OUTD[G.OUT.indexOf(n)]; }; G.OUTD = [1, 3, 2];
  G.fed = function (t) { var w = G.wet(t); return G.OUT.map(function (n, i) { return w.on.indexOf(n) >= 0 && !!(t[n] >> G.OUTD[i] & 1); }); };
  G.solved = function (t) { return !G.wet(t).leak && G.fed(t).every(Boolean); };
  G.hint = function (t) { var w = G.wet(G.GOAL).on; for (var i = 0; i < w.length; i++) if (t[w[i]] !== G.GOAL[w[i]]) return w[i]; return -1; };

  // the dry cake: little clouds move one cell every time you do. Clouds go to and fro along a line: [x, y, dx, dy, length, first step]
  var C = (R.Clouds = { x0: 21, y0: 11, W: 6, H: 7, FROM: [21, 17], TO: [26, 11], LIST: [[21,11,1,0,6,9],[21,12,1,0,6,9],[21,17,1,0,6,3],[23,11,0,1,7,1],[24,11,0,1,7,5],[25,11,0,1,7,5],[26,11,0,1,7,1]], PERIOD: 60 });
  C.at = function (c, n) { var p = 2 * (c[4] - 1), k = ((n + c[5]) % p + p) % p; if (k >= c[4]) k = p - k; return [c[0] + c[2] * k, c[1] + c[3] * k]; };
  C.wet = function (x, y, n) { return C.LIST.some(function (c) { var a = C.at(c, n); return a[0] === x && a[1] === y; }); };
  C.hit = function (a, b, n) { return C.wet(b[0], b[1], n + 1) || C.LIST.some(function (c) { var p = C.at(c, n), q = C.at(c, n + 1); return p[0] === b[0] && p[1] === b[1] && q[0] === a[0] && q[1] === a[1]; }); };   // meeting a cloud, or walking through one
  C.inside = function (x, y) { return x >= C.x0 && y >= C.y0 && x < C.x0 + C.W && y < C.y0 + C.H; };
  C.porch = function (x, y) { return x >= 19 && x <= 21 && y >= 16 && y <= 18; };        // by the shop door, where Bettony's awning reaches
  C.solve = function (from, n) {                                                       // shortest dry walk -> the cells to step on
    var s = [from[0], from[1], n % C.PERIOD], seen = {}, q = [[s, null]], i, d; seen[s] = 1;
    for (i = 0; i < q.length; i++) { var c = q[i][0]; if (c[0] === C.TO[0] && c[1] === C.TO[1]) { var o = []; for (var e = q[i]; e; e = e[1]) o.unshift([e[0][0], e[0][1]]); return o; }
      for (d = 0; d < 4; d++) { var x = c[0] + STEP[d][0], y = c[1] + STEP[d][1]; if (!C.inside(x, y) || C.hit(c, [x, y], c[2])) continue; var m = [x, y, (c[2] + 1) % C.PERIOD]; if (!seen[m]) { seen[m] = 1; q.push([m, q[i]]); } } }
    return null;
  };

  var fresh = R.fresh, load = R.load, start2 = R.start2;
  R.start2 = function () { var z = start2(); z.sorry = 0; z.gutter = G.START.slice(); return z; };
  R.load = function (text) { var o = load(text), p; if (!o) return null; try { p = JSON.parse(text).pz || {}; } catch (e) { return o; } if (p.sorry % 1 === 0 && p.sorry >= 0 && p.sorry < S.SETS.length) o.pz.sorry = p.sorry; if (Array.isArray(p.gutter) && p.gutter.length === G.START.length && p.gutter.every(function (v, i) { return [1, 2, 3, 4].some(function () { var t = G.START[i]; for (var n = 0; n < 4; n++) { if (t === v) return true; t = G.turn(t); } return false; }); })) o.pz.gutter = p.gutter; return o; }; void fresh;
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})();
