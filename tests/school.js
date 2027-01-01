/* Griffinwood: The Three Crests - tests/school.js : the puzzles of chapters thirteen to sixteen. Every one can be solved, and the logic ones in only one way. */
'use strict';
global.window = global; ['rules', 'rules2', 'rules3', 'rules4', 'rules5', 'rules6', 'rules7', 'rules8', 'rules9', 'rules10'].forEach(function (f) { require('../js/adventure/' + f + '.js'); });
var R = GW.AdvRules, bad = 0; function ok(v, t) { if (!v) { bad++; console.log('  not ok: ' + t); } }
function one(n, o) { var a = o.all(), z = a[0]; ok(a.length === 1, n + ' has ' + a.length + ' answers'); ok(o.solved(z), n + ' answer is not accepted'); if (o.START) ok(!o.solved(o.START), n + ' starts solved'); }
one('band', R.Band); one('buckets', R.Buckets); one('pots', R.Pots); one('cogs', R.Cogs); one('duel', R.Duel); one('torches', R.Torches); ok(!R.Duel.solved([]) && !R.Torches.solved([]), 'empty board counts as solved');
var s = R.Line.START.slice(), n = 0; R.Line.solve(s).forEach(function (k) { s = R.Line.flip(s, k); n++; }); ok(R.Line.solved(s) && n < R.Line.MAX, 'the parade fits inside its shouts with one to spare');
s = R.Helmets.START.slice(); R.Helmets.solve(s).forEach(function (m) { s = R.Helmets.move(s, m[0], m[1]); ok(s, 'a helmet move is legal'); }); ok(R.Helmets.solved(s), 'helmets solve');
s = R.Frogs.START.slice(); R.Frogs.solve(s).forEach(function (i) { s = R.Frogs.hop(s, i).s; }); ok(R.Frogs.solved(s), 'frogs solve');
s = R.Trunks.START.slice(); n = 0; var at = [-1, -1], a; while (!R.Trunks.solved(s) && n++ < 60) { a = R.Trunks.solve(s, at); if (!a) break; s = a[0][2]; at = a[0][3]; } ok(R.Trunks.solved(s), 'trunks solve on foot'); console.log('trunk pushes ' + n);
R.Mimics.ROUNDS.forEach(function (r, i) { ok(R.Mimics.answer(r).length === 1, 'mimic round ' + (i + 1)); }); ok(R.Flags.solved(R.Flags.LOOSE) && !R.Flags.solved([]), 'flags');
var F = R.Flags, U = [], c = 0, i; for (i = 0; i < F.W * F.H; i++) if (F.SHOWN.indexOf(i) < 0) U.push(i);
(function go(k, l) { if (l.length > F.LOOSE.length || c > 1 || F.SHOWN.some(function (q) { return F.count(l, q) > F.count(F.LOOSE, q); })) return; if (k === U.length) { if (l.length === F.LOOSE.length && F.solved(l)) c++; return; } go(k + 1, l); go(k + 1, l.concat(U[k])); })(0, []); ok(c === 1, 'the numbers allow ' + c + ' ways to flag the floor');
['stairs', 'grounds', 'watch', 'vault'].forEach(function (q) { ok(R.CHAPTERS[q].items.length === 3, q + ' has three jobs'); });
one('logs', R.Logs); s = R.Goat.finish([0]); ok(s && s.length === 20, 'the goat can reach every stone'); s = R.Row.START; n = 0; R.Row.solve(s).forEach(function (l) { s = R.Row.go(s, l); ok(s.safe, 'a crossing is safe'); s = s.s; n++; }); ok(R.Row.solved(s) && n === 11, 'the boat takes eleven trips, not ' + n);
one('roll call', R.Roll); s = R.Bees.finish([6]); ok(s && R.Bees.solved(s) && R.Bees.used(s).slice().sort(function (a, b) { return a - b; }).every(function (k, i) { return k === i; }), 'the bees can fly every string once'); s = R.Marmot.START; a = R.Marmot.solve(s); a.forEach(function (i) { ok(!R.Marmot.solved(s), 'the marmot is not caught early'); s = R.Marmot.look(s, i); }); ok(R.Marmot.solved(s) && a.length === 8, 'the marmot is cornered in eight looks');
console.log(bad ? bad + ' FAILED' : 'school FAILED []'); process.exit(bad ? 1 : 0);
