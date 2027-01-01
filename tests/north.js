/* Griffinwood: The Three Crests - tests/north.js : the puzzles of chapters nineteen to twenty-one can all be solved, and saves survive. */
'use strict';
var R = require('../js/adventure/rules10.js'), bad = [], s, n, a; function ok(v, t) { if (!v) bad.push(t); }
a = R.Lift.all(); ok(a.length === 1 && a[0].every(Boolean), 'lift has one answer, using every weight'); ok(!R.Lift.solved(R.Lift.START), 'lift starts solved');
s = R.Rocks.START; a = R.Rocks.solve(s); a.forEach(function (k) { s = R.Rocks.turn(s, k); }); ok(R.Rocks.solved(s) && a.length === 7, 'rocks take ' + a.length); ok(R.Rocks.back(R.Rocks.turn(R.Rocks.START, 2), 2).join() === R.Rocks.START.join(), 'rocks turn back');
for (s = R.Rocks.START, n = 0; n < 60; n++) s = R.Rocks.turn(s, (n * 7 + (n >> 2)) % 4); var t0 = Date.now(); a = R.Rocks.solve(s); a.forEach(function (k) { s = R.Rocks.turn(s, k); }); ok(R.Rocks.solved(s), 'muddled rocks solve'); ok(Date.now() - t0 < 1500, 'rocks hint is quick');
a = R.Toll.all(); ok(a.length === 4 && a.every(R.Toll.solved), 'toll has ' + a.length); ok(!R.Toll.solved(R.Toll.START), 'toll starts solved');
a = R.Shares.all(); ok(a.length === 1 && R.Shares.solved(a[0]), 'shares have ' + a.length); ok(![0, 1, 2].some(function (r) { return R.Shares.ok(R.Shares.START, r); }), 'a shelf starts right');
s = R.Carts.START; a = R.Carts.solve(s); a.forEach(function (m) { s = R.Carts.move(s, m[0], m[1]); }); ok(R.Carts.solved(s) && a.length === 14, 'carts take ' + a.length);
s = R.Forge.START; a = R.Forge.solve(s); a.forEach(function (k) { s = R.Forge.go(s, k); }); ok(R.Forge.solved(s) && a.length === 7, 'forge takes ' + a.length); for (n = 1; n <= 100; n++) ok(R.Forge.solve(n), 'forge stuck at ' + n);
ok(R.Chart.ok(R.Chart.ANSWER) && R.Chart.solved(R.Chart.ANSWER) && R.Chart.ok(R.Chart.START), 'chart answer'); s = R.Chart.START.slice(); R.Chart.ANSWER.forEach(function (q, i) { s[i] = [q[0]]; q.slice(1).forEach(function (c) { s = R.Chart.step(s, i, c); ok(s, 'chart step'); }); }); ok(R.Chart.solved(s), 'chart walked');
ok(R.Chart.step([[0, 1], [], [], [], [], []], 0, 8) === null, 'thread jumps');
a = R.Quilt.all(); ok(a.length === 1 && R.Quilt.solved(a[0]), 'quilt has ' + a.length);
s = R.SkyLamps.START; a = R.SkyLamps.solve(s); a.forEach(function (m) { s = R.SkyLamps.go(s, m[0], m[1]); }); ok(R.SkyLamps.solved(s) && a.length === 7, 'sky lamps'); ok(R.SkyLamps.stuck([1, 1, 1, 1, 0, 0, 0, 1]) === !R.SkyLamps.solve([1, 1, 1, 1, 0, 0, 0, 1]), 'stuck');
s = R.load(JSON.stringify({ v: 1, hero: {}, pz: { lift: [0, 1, 2, 0, 9], carts: [[1], [2], [3]], quilt: [[0, 0, 9, 9]], skychart: [[0, 8]], forgeheat: 'x', skylamps: null, toll: [1], shares: {}, sorryrocks: [1, 1] } }));
if (s) Object.keys({ lift: 1, carts: 1, quilt: 1, skychart: 1, forgeheat: 1, skylamps: 1, toll: 1, shares: 1, sorryrocks: 1 }).forEach(function (k) { ok(JSON.stringify(s.pz[k]) === JSON.stringify(R.start2()[k]), 'bad save ' + k); }); else ok(false, 'save not read');
var z = R.start2(); z.skychart = R.Chart.ANSWER; z.quilt = R.Quilt.all()[0]; z.carts = [[5, 2, 4], [1, 3], []]; z.forgeheat = 33; s = R.load(JSON.stringify({ v: 1, hero: {}, pz: z })); ok(s && R.Chart.solved(s.pz.skychart) && R.Quilt.solved(s.pz.quilt) && s.pz.forgeheat === 33 && s.pz.carts[1][1] === 3, 'good save kept');
console.log('north FAILED ' + JSON.stringify(bad)); process.exit(bad.length ? 1 : 0);
