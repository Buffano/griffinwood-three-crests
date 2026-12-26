/* node tests/velmarrow.js : rules of the Velmarrow chapters, without a browser. Ends with FAILED []. */
var R = require('../js/adventure/rules3.js'), bad = []; function ok(n, v) { if (!v) bad.push(n); }
var S = R.Sorry, G = R.Gutter, C = R.Clouds, ans = S.SETS.map(function (s, n) { return S.answer(n); }); ok('one honest bandit ' + ans, ans.slice().sort().join() === '0,1,2');
ok('gutter goal', G.solved(G.GOAL)); ok('gutter starts wrong', !G.solved(G.START)); var t = G.START.slice(), n = 0, h; while ((h = G.hint(t)) >= 0 && n++ < 80) t[h] = G.turn(t[h]); ok('gutter hints lead home', G.solved(t)); console.log('gutter: turns', n);
G.START.forEach(function (v, i) { var a = v, m = 0; while (a !== G.GOAL[i] && m++ < 4) a = G.turn(a); ok('gutter tile ' + i, a === G.GOAL[i]); });
for (n = 0; n < C.PERIOD; n++) if (!C.wet(C.FROM[0], C.FROM[1], n)) ok('cake from ' + n, C.solve(C.FROM, n));
var w = C.solve(C.FROM, 0); ok('cake', w); console.log('cake: steps', w.length - 1); w.forEach(function (c, i) { if (i) ok('dry step ' + i, !C.hit(w[i - 1], c, i - 1)); });
var s = R.fresh({}); s.ended = true; s.crests = { flame: true, stone: true, song: true }; s.pz.sorry = 2; s.pz.gutter[3] = G.turn(s.pz.gutter[3]); s.got.key = true; s.area = 'canal'; var o = R.load(JSON.stringify(s)); ok('save', o.pz.sorry === 2 && o.pz.gutter.join() === s.pz.gutter.join() && o.got.key && o.area === 'canal');
s.pz.gutter = [99]; s.pz.sorry = 'x'; o = R.load(JSON.stringify(s)); ok('odd save', o.pz.sorry === 0 && o.pz.gutter.join() === G.START.join()); delete s.pz; ok('older save', R.load(JSON.stringify(s)).pz.gutter.length === 20);
console.log('FAILED ' + JSON.stringify(bad)); process.exit(bad.length ? 1 : 0);
