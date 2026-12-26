/* Griffinwood: The Three Crests - js/adventure/rules4.js
 * Rules for chapter six, the Old Quarter. No drawing code, so tests/velmarrow.js can check it all. Adds to GW.AdvRules.
 */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis, R = typeof module !== 'undefined' && module.exports ? require('./rules3.js') : root.GW.AdvRules;
  var STEP = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  R.CHAPTERS.oldq = { n: 6, name: 'The Backwards Clock', where: 'the lane off the Grand Canal', items: ['water', 'books', 'hours'] };

  // Mabel's umbrellas: three of them, upside down. Pour one into another until six cups sit in each of the two big ones.
  var P = (R.Pour = { CAP: [12, 7, 5], START: [12, 0, 0], GOAL: [6, 6, 0] });
  P.pour = function (v, a, b) { var n = Math.min(v[a], P.CAP[b] - v[b]), o = v.slice(); if (a === b || n <= 0) return null; o[a] -= n; o[b] += n; return o; };
  P.solved = function (v) { return v.join() === P.GOAL.join(); };
  P.solve = function (v) {                                                             // fewest pours home -> [[from, to], ...]
    var q = [[v, null, null]], seen = {}, i, a, b; seen[v] = 1;
    for (i = 0; i < q.length; i++) { if (P.solved(q[i][0])) { var o = []; for (var e = q[i]; e[1]; e = e[1]) o.unshift(e[2]); return o; } for (a = 0; a < 3; a++) for (b = 0; b < 3; b++) { var n = P.pour(q[i][0], a, b); if (n && !seen[n]) { seen[n] = 1; q.push([n, q[i], [a, b]]); } } }
    return null;
  };

  // Quillon's book crates: on wet cobbles a pushed crate slides until something stops it. Three crates, three dry mats. Cells are numbered along the rows.
  var B = (R.Crates = { x0: 10, y0: 16, W: 7, H: 4, POSTS: [9, 8, 22], MATS: [6, 21, 12], START: [16, 24, 4] });
  B.cell = function (n) { return [B.x0 + n % B.W, B.y0 + (n / B.W | 0)]; };
  B.num = function (x, y) { return x < B.x0 || y < B.y0 || x >= B.x0 + B.W || y >= B.y0 + B.H ? -1 : (y - B.y0) * B.W + x - B.x0; };
  B.full = function (s, x, y) { var n = B.num(x, y); return n >= 0 && (s.indexOf(n) >= 0 || B.POSTS.indexOf(n) >= 0); };
  B.push = function (s, i, d) {                                                        // where crate i ends up when pushed that way, or -1 if it will not budge
    var c = B.cell(s[i]), x = c[0], y = c[1], v = STEP[d]; while (B.num(x + v[0], y + v[1]) >= 0 && !B.full(s, x + v[0], y + v[1])) { x += v[0]; y += v[1]; }
    var n = B.num(x, y); return n === s[i] ? -1 : n;
  };
  B.reach = function (s, from) {                                                       // the hero can walk the yard and one cell round it
    var q = [from], seen = {}, i, d; seen[from] = 1; for (i = 0; i < q.length; i++) for (d = 0; d < 4; d++) { var x = q[i][0] + STEP[d][0], y = q[i][1] + STEP[d][1]; if (x < B.x0 - 1 || y < B.y0 - 1 || x > B.x0 + B.W || y > B.y0 + B.H || seen[[x, y]] || B.full(s, x, y)) continue; seen[[x, y]] = 1; q.push([x, y]); }
    return seen;
  };
  B.solved = function (s) { return B.MATS.every(function (m) { return s.indexOf(m) >= 0; }); };
  B.solve = function (s, from) {                                                       // fewest pushes home -> [{ i, d, from: [x, y] to stand on }, ...]
    var q = [{ s: s.slice(), at: from || [B.x0 - 1, B.y0 - 1] }], seen = {}, i, j, d; seen[s] = 1;
    for (i = 0; i < q.length; i++) { var e = q[i]; if (B.solved(e.s)) { var o = []; for (; e.up; e = e.up) o.unshift(e.mv); return o; }
      var r = B.reach(e.s, e.at); for (j = 0; j < e.s.length; j++) for (d = 0; d < 4; d++) { var c = B.cell(e.s[j]), st = [c[0] - STEP[d][0], c[1] - STEP[d][1]]; if (!r[st]) continue; var n = B.push(e.s, j, d); if (n < 0) continue; var m = e.s.slice(); m[j] = n; if (!seen[m]) { seen[m] = 1; q.push({ s: m, at: st, up: e, mv: { i: j, d: d, from: st } }); } } }
    B.states = i; return null;
  };

  // the Hour Yard: twenty plates, each moving the clock on or back. Wind a path from the sun to the moon, over every bell, and end on twelve.
  var H = (R.Hours = { x0: 20, y0: 16, W: 5, H: 4, FROM: 0, TO: 19, BELLS: [4, 15, 8], ADD: [-2, 3, 2, 3, -4, 4, -1, -2, -1, -4, 1, -3, 1, 5, 2, -3, -3, -3, 4, 5] });
  H.near = function (a, b) { return Math.abs(a % H.W - b % H.W) + Math.abs((a / H.W | 0) - (b / H.W | 0)) === 1; };
  H.time = function (l) { var t = 0; l.forEach(function (n) { t += H.ADD[n]; }); return (t % 12 + 12) % 12 || 12; };
  H.can = function (l, n) { return l.indexOf(n) < 0 && (l.length ? l[l.length - 1] !== H.TO && H.near(l[l.length - 1], n) : n === H.FROM); };
  H.solved = function (l) { return l[l.length - 1] === H.TO && H.time(l) === 12 && H.BELLS.every(function (b) { return l.indexOf(b) >= 0; }); };
  H.all = function (l, max) { var o = []; (function go(p) { if (o.length >= max) return; if (p[p.length - 1] === H.TO) { if (H.solved(p)) o.push(p.slice()); return; } for (var n = 0; n < H.W * H.H; n++) if (H.can(p, n)) { p.push(n); go(p); p.pop(); } })(l.slice()); return o; };
  H.finish = function (l) { return H.all(l, 1)[0] || null; };

  var load = R.load, start2 = R.start2; function nums(a, len, max) { return Array.isArray(a) && a.length === len && a.every(function (v, i) { return v % 1 === 0 && v >= 0 && v < max && typeof v === 'number'; }); }
  R.start2 = function () { var z = start2(); z.pour = P.START.slice(); z.crates = B.START.slice(); z.hours = []; return z; };
  R.load = function (text) {
    var o = load(text), p; if (!o) return null; try { p = JSON.parse(text).pz || {}; } catch (e) { return o; }
    if (nums(p.pour, 3, 13) && P.solve(p.pour)) o.pz.pour = p.pour;
    if (nums(p.crates, 3, 28) && p.crates.every(function (n, i) { return p.crates.indexOf(n) === i && B.POSTS.indexOf(n) < 0; })) o.pz.crates = p.crates;
    if (Array.isArray(p.hours) && p.hours.every(function (n, i) { return H.can(p.hours.slice(0, i), n); })) o.pz.hours = p.hours; return o;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})();
