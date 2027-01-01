/* node tests/favors.js : side quests, moon pennies and their saves, without a browser. Ends with FAILED []. */
global.window = global; var R = require('../js/adventure/rules10.js'), bad = []; function ok(n, v) { if (!v) bad.push(n); }
window.GW = window.GW || {}; window.GW.AdvRules = R; ['story.js', 'story2.js', 'story3.js', 'story4.js', 'story5.js', 'story6.js', 'story7.js', 'story8.js', 'story9.js', 'story10.js', 'favors.js', 'favors2.js'].forEach(function (f) { require('../js/adventure/' + f); }); var ST = window.GW.AdvStory;
var s = R.fresh({ name: 'A' }); s.ended = true; s.crests = { flame: true, stone: true, song: true };
Object.keys(R.FAVORS).forEach(function (k) {
  var F = R.FAVORS[k], t; s.met = {}; ok(k + ' asker', !!ST.CAST[F.who]); ok(k + ' notes', F.notes.length === F.steps.length + 1); ok(k + ' first words come first', !R.favorTalk(s, F.who)); s.met[F.who] = true; var d = ST.CAST[F.who]; s.got = {}; s.done = {}; ok(k + ' waits for the puzzle', !(d.item || d.chief) || !R.favorTalk(s, F.who)); if (d.item) s.got[d.item] = true; if (d.chief) s.done[d.chief] = true;
  t = R.favorTalk(s, F.who); ok(k + ' asks', t && t.to === 1); s.fav[k] = 1; ok(k + ' waits', !R.favorTalk(s, F.who).to);
  F.steps.forEach(function (st, i) { var again = R.load(JSON.stringify(s)); ok(k + ' saved', again.fav[k] === i + 1); if (st.talk) { s.met[st.talk] = true; t = R.favorTalk(s, st.talk); ok(k + ' step', t && t.to === i + 2); } s.fav[k] = i + 2; });
  t = R.favorTalk(s, F.who); ok(k + ' ends', t && t.to === 99); s.fav[k] = 99; ok(k + ' stays done', !R.favorTalk(s, F.who) || R.favorTalk(s, F.who).k !== k);
});
s.pen = R.PENNIES.map(function (p, i) { return i; }); ok('all pennies', R.pennyCount(s) === R.pennyMax() && R.pennyMax() === 77);
var o = R.load(JSON.stringify(s)); ok('saved all', R.pennyCount(o) === 77); ok('every step is a real person', Object.keys(R.FAVORS).every(function (k) { return R.FAVORS[k].steps.every(function (q) { return q.find || ST.CAST[q.talk] || ST.PEOPLE[q.talk]; }); })); s.pen = [1, 1, 99, -1, 'x']; s.fav = { specs: 7, nope: 1 }; o = R.load(JSON.stringify(s)); ok('odd save', o.pen.join() === '1' && !o.fav.specs && !o.fav.nope);
console.log('FAILED ' + JSON.stringify(bad)); process.exit(bad.length ? 1 : 0);
