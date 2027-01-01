/* node tests/after.js : the long table, the time of day, company for moon pennies, and their saves. Ends with FAILED []. */
global.window = global; var R = require('../js/adventure/rules10.js'), bad = [], fs = require('fs'); function ok(n, v) { if (!v) bad.push(n); }
window.GW = window.GW || {}; window.GW.AdvRules = R; ['story', 'story2', 'story3', 'story4', 'story5', 'story6', 'story7', 'story8', 'story9', 'story10', 'favors', 'favors2', 'table'].forEach(function (f) { require('../js/adventure/' + f + '.js'); }); var ST = window.GW.AdvStory, C = ST.CAST;
var ids = Object.keys(C).filter(function (k) { return C[k].area === 'table'; }); ok('guests', ids.length === 7); ids.forEach(function (k) { ok(k, C[k].look && ST[k].first.length && ST[k].again.length); });
ST.TABLE.hello.concat(ST.TABLE.sit).forEach(function (l) { ok('speaker ' + l[0], !!C[l[0]]); });
var s = R.fresh({ name: 'A' }); ok('not before the end', !R.tableSet(s)); s.ended = true; ok('not before the star', !R.tableSet(s)); s.done.star = true; ok('set', R.tableSet(s)); s.hour = 0; ok('tidied away in the morning', !R.tableSet(s)); s.hour = 2; ok('back at night', R.tableSet(s));
var o = R.load(JSON.stringify(s)); ok('hour saved', o.hour === 2); s.hour = 9; ok('odd hour', R.load(JSON.stringify(s)).hour === undefined);
s.co = 'moth'; ok('no moth yet', R.companion(s) === ''); s.pen = R.PENNIES.map(function (p, i) { return i; }).slice(0, 10); ok('moth', R.companion(s) === 'moth'); ok('moth saved', R.companion(R.load(JSON.stringify(s))) === 'moth'); s.co = 'cloud'; ok('no cloud yet', R.companion(s) === ''); s.co = 'dragon'; ok('no dragons', R.load(JSON.stringify(s)).co === undefined);
ok('all can be earned', R.COMPANY.every(function (c) { return c.at < R.pennyMax(); }));
console.log('FAILED ' + JSON.stringify(bad)); process.exit(bad.length ? 1 : 0);
