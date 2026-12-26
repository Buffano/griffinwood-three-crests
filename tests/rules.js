/* node tests/rules.js : The Three Crests, puzzle rules without a browser. Ends with FAILED []. */
var R = require('../js/adventure/rules.js'), G = R.Garden, bad = [], m, i;
function ok(n, v) { if (!v) bad.push(n); }
for (m = 0; m < 32; m++) { var s = [0, 1, 2, 3, 4].map(function (k) { return m >> k & 1; }), a = R.Lamps.solve(s); ok('lamps ' + m, a && a.reduce(R.Lamps.press, s).every(Boolean)); }
ok('lamps start unsolved', !R.Lamps.solved(R.Lamps.START));
var pl = {}; G.planters.forEach(function (p) { pl[p] = 1; });
function walk(x, y) { return x >= 23 && x <= 34 && y >= 4 && y <= 11 && !pl[[x, y]] && !(y === 9 && x > 24 && x < 28) && !(x === 32 && y === 10); }
['staff', 'bow', 'hammer', 'flute'].forEach(function (t) {
  var a = G.solve(t, [31, 9], G.start, walk), b = G.start; ok(t + ' solves', !!a); (a || []).forEach(function (k) { var mv = G.moves(t, k.from[0], k.from[1], b, walk).filter(function (q) { return q.i === k.i && q.dir === k.dir; })[0]; ok(t + ' legal', mv); b = G.apply(b, mv); }); ok(t + ' finishes', G.solved(b)); console.log(t, a && a.length, 'moves');
  var t0 = Date.now(); G.solve(t, [31, 9], [[25, 4], [31, 4], [25, 8]], walk, 6000); console.log('  tangled hint', Date.now() - t0, 'ms');
});
for (i = 0; i < 200; i++) { var q = R.Tune.make(); ok('tune', q.length === 5 && q.every(function (n) { return n >= 0 && n < 4; })); }
ok('tune end', R.Tune.hear([0, 1, 2, 3, 0], 2, 4, 0) === 'done' && R.Tune.hear([0, 1, 2, 3, 0], 0, 2, 2) === 'round' && R.Tune.hear([0, 1], 0, 0, 3) === 'wrong');
['', 'null', '{}', '{"v":1}', '[1', '{"v":2,"hero":{}}'].forEach(function (x) { ok('bad save ' + x, R.load(x) === null); });
var f = R.fresh({ name: '  A  very long name indeed ', tool: 'nope' }); ok('clean hero', f.hero.tool === 'staff' && f.hero.name.length <= 14); ok('round trip', JSON.stringify(R.load(JSON.stringify(f))) === JSON.stringify(f));
var w = R.load(JSON.stringify(Object.assign({}, f, { feathers: [1, 1, 99, 'x'], stones: [[0, 0]], pos: ['a'] }))); ok('odd save tidied', w.feathers.length === 1 && w.stones === null && w.pos === null);
console.log('FAILED ' + JSON.stringify(bad)); process.exit(bad.length ? 1 : 0);
