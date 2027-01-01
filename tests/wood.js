/* node tests/wood.js : the puzzles of the Old Wood, the garden and Applecross Hill can all be solved, and in the way that was meant. Ends with FAILED []. */
var R = require('../js/adventure/rules10.js'), bad = [], s, i, q; function ok(c, m) { if (!c) bad.push(m); }
q = R.Hops.solve(R.Hops.START); s = R.Hops.START; (q || []).forEach(function (d) { s = R.Hops.to(s, d); }); ok(q && s === R.Hops.END, 'hops');
s = R.Acorns.START; q = R.Acorns.solve(s); (q || []).forEach(function (m) { s = R.Acorns.hop(s, m[0], m[1]).s; }); ok(q && R.Acorns.solved(s) && q.length === R.Acorns.START.length - 1, 'acorns');
q = R.Threads.all(3); ok(q.length === 1 && R.Threads.solved(q[0]), 'threads ' + q.length);
q = R.Mow.solve([R.Mow.START]); ok(q && q.length === R.Mow.total() && R.Mow.solved(q) && new Set(q).size === q.length, 'mow');
ok(R.Beds.solved(R.Beds.PICTURE), 'beds'); q = R.Tiles.all(3); ok(q.length === 1 && R.Tiles.solved(q[0]), 'tiles ' + q.length);
ok(R.Baskets.solved(R.Baskets.SOLUTION) && !R.Baskets.bad(R.Baskets.SOLUTION).length, 'baskets');
ok(R.Crow.nim(R.Crow.START) !== 0, 'the crow can always win'); (function play(h) { if (R.Crow.empty(h)) return; var b = R.Crow.best(h), n = R.Crow.take(h, b[0], b[1]); if (R.Crow.empty(n)) return; ok(R.Crow.nim(n) === 0, 'crow ' + h); n.forEach(function (v, i) { for (var k = 1; k <= v; k++) play(R.Crow.take(n, i, k)); }); })(R.Crow.START);
R.Apples.ODD.forEach(function (o, i) { ok(o[0] >= 0 && o[0] < R.Apples.N && Math.abs(o[1]) === 1, 'apple ' + i); ok(R.Apples.weigh([o[0]], [(o[0] + 1) % 9], i) === o[1], 'weigh ' + i); });
console.log('FAILED ' + JSON.stringify(bad)); process.exit(bad.length ? 1 : 0);
